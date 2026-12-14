/* =========================================================================
   Molten steel shader — one fragment shader, reused for hero, method bar and
   final CTA. Settings (temperature, pointer heat, bias) change per instance.
   Raw WebGL1: no library, ~3 KB gz.
   ========================================================================= */

const VERT = `
attribute vec2 a;
varying vec2 vUv;
void main(){ vUv = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uHeat;
uniform float uTemp;
uniform float uIntensity;
uniform vec2 uBias;
uniform float uScale;
varying vec2 vUv;

vec3 mod289(vec3 x){ return x - floor(x * (1. / 289.)) * 289.; }
vec2 mod289(vec2 x){ return x - floor(x * (1. / 289.)) * 289.; }
vec3 permute(vec3 x){ return mod289(((x * 34.) + 1.) * x); }
float snoise(vec2 v){
  const vec4 C = vec4(.211324865405187, .366025403784439, -.577350269189626, .024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1., 0.) : vec2(0., 1.);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0., i1.y, 1.)) + i.x + vec3(0., i1.x, 1.));
  vec3 m = max(.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.);
  m = m * m; m = m * m;
  vec3 x = 2. * fract(p * C.www) - 1.;
  vec3 h = abs(x) - .5;
  vec3 ox = floor(x + .5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - .85373472095314 * (a0 * a0 + h * h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130. * dot(m, g);
}
float fbm(vec2 p){
  float f = 0., a = .5;
  for (int i = 0; i < 4; i++){ f += a * snoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; }
  return f;
}

void main(){
  vec2 uv = vUv;
  float ar = uRes.x / uRes.y;
  vec2 p = (uv - .5) * vec2(ar, 1.) * uScale;
  float t = uTime * .045;

  vec2 pp = (uPointer - .5) * vec2(ar, 1.) * uScale;
  float d = length(p - pp);
  float heat = exp(-d * d * 2.6) * uHeat;

  vec2 q = vec2(fbm(p + vec2(0., t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 2.4 * q + vec2(1.7, 9.2) + t * 1.4 + heat * .5),
                fbm(p + 2.4 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p + 2.2 * r) * .5 + .5;
  f += dot(uv - .5, uBias);
  f += heat * .32;

  float ridge = pow(1. - abs(snoise(p * 1.25 + r * 2. + t)), 7.);

  // HOT: forge ramp
  vec3 hot = mix(vec3(.015, .008, .008), vec3(.32, .035, .01), smoothstep(.22, .5, f));
  hot = mix(hot, vec3(1., .30, .10), smoothstep(.5, .7, f));
  hot = mix(hot, vec3(1., .71, .28), smoothstep(.68, .86, f));
  hot = mix(hot, vec3(1., .94, .80), smoothstep(.87, 1.02, f));
  hot += vec3(1., .42, .12) * ridge * .16 * smoothstep(.38, .7, f);

  // COLD: steel with temper-oxide bands (straw, bronze, violet, blue)
  float band = f + .035 * sin(f * 46. + t * 4.);
  vec3 cold = mix(vec3(.018, .018, .022), vec3(.06, .075, .12), smoothstep(.2, .52, f));
  cold = mix(cold, vec3(.18, .39, .84), smoothstep(.56, .72, band) * .75);
  cold = mix(cold, vec3(.43, .29, .65), smoothstep(.69, .8, band) * .8);
  cold = mix(cold, vec3(.72, .46, .23), smoothstep(.79, .89, band) * .85);
  cold = mix(cold, vec3(.91, .77, .42), smoothstep(.88, .99, band) * .9);
  cold += vec3(.55, .65, .9) * ridge * .1;

  vec3 col = mix(cold, hot, clamp(uTemp + heat * .55, 0., 1.));
  float vig = smoothstep(1.35, .15, length((uv - .5) * vec2(1.1, 1.25)));
  col *= mix(.4, 1., vig) * uIntensity;
  gl_FragColor = vec4(col, 1.);
}`;

const instances = new Set();
let raf = 0;
let last = 0;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

export function createShader(canvas, opts = {}) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  if (!gl) return null;
  /* Software GL (SwiftShader, llvmpipe…) would burn the CPU: keep the CSS poster instead. */
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) { console.info('[temper] software GL detected, shader skipped'); return null; }

  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) {
    console.warn('[temper] shader failed, keeping poster', e);
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  ['uRes', 'uTime', 'uPointer', 'uHeat', 'uTemp', 'uIntensity', 'uBias', 'uScale'].forEach((n) => (u[n] = gl.getUniformLocation(prog, n)));

  const inst = {
    canvas, gl, u,
    renderScale: opts.renderScale ?? 0.6,
    fps: opts.fps ?? 60,
    visible: false,
    time: Math.random() * 100,
    lastDraw: 0,
    // targets (set from outside) and current (eased) values
    target: { temp: opts.temp ?? 1, heat: 0, px: 0.68, py: 0.55, intensity: opts.intensity ?? 1 },
    cur: { temp: opts.temp ?? 1, heat: 0, px: 0.68, py: 0.55, intensity: 0 },
    bias: opts.bias ?? [0, 0],
    scale: opts.scale ?? 1.6,
    slowFrames: 0,
    frames: 0,
    set(key, val) { this.target[key] = val; },
    destroy() { instances.delete(this); io.disconnect(); ro.disconnect(); },
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(2, Math.round(r.width * inst.renderScale));
    const h = Math.max(2, Math.round(r.height * inst.renderScale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const io = new IntersectionObserver(([e]) => { inst.visible = e.isIntersecting; if (inst.visible) start(); }, { rootMargin: '100px' });
  io.observe(canvas);

  instances.add(inst);
  draw(inst, 0);
  requestAnimationFrame(() => canvas.classList.add('is-ready'));
  start();
  return inst;
}

function draw(i, dt) {
  const { gl, u, cur, target } = i;
  const k = 1 - Math.pow(0.001, dt); // frame-rate independent easing
  cur.temp += (target.temp - cur.temp) * Math.min(1, k * 1.6);
  cur.heat += (target.heat - cur.heat) * Math.min(1, k * 2.2);
  cur.px += (target.px - cur.px) * Math.min(1, k * 3);
  cur.py += (target.py - cur.py) * Math.min(1, k * 3);
  cur.intensity += (target.intensity - cur.intensity) * Math.min(1, k * 1.2);
  i.time += dt;

  gl.uniform2f(u.uRes, i.canvas.width, i.canvas.height);
  gl.uniform1f(u.uTime, i.time);
  gl.uniform2f(u.uPointer, cur.px, cur.py);
  gl.uniform1f(u.uHeat, cur.heat);
  gl.uniform1f(u.uTemp, cur.temp);
  gl.uniform1f(u.uIntensity, cur.intensity);
  gl.uniform2f(u.uBias, i.bias[0], i.bias[1]);
  gl.uniform1f(u.uScale, i.scale);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function loop(now) {
  raf = 0;
  if (document.hidden) return;
  const dtMs = last ? Math.min(now - last, 100) : 16;
  last = now;
  let any = false;
  for (const i of instances) {
    if (!i.visible) continue;
    any = true;
    const minGap = 1000 / i.fps - 2;
    if (now - i.lastDraw < minGap) continue;
    const dt = i.lastDraw ? Math.min((now - i.lastDraw) / 1000, 0.1) : 0.016;
    i.lastDraw = now;
    draw(i, dt);
    watchdog(i, dtMs);
  }
  if (any) raf = requestAnimationFrame(loop);
  else last = 0;
}

/* If the device can't keep up, lower resolution; if it still can't, fade out
   and leave the CSS poster (tier C fallback, decided at runtime). */
function watchdog(i, dtMs) {
  i.frames++;
  if (i.frames < 30) return;
  if (dtMs > 26) i.slowFrames++; else i.slowFrames = Math.max(0, i.slowFrames - 1);
  if (i.slowFrames > 40) {
    i.slowFrames = 0;
    if (i.renderScale > 0.3) {
      i.renderScale *= 0.7;
      const r = i.canvas.getBoundingClientRect();
      i.canvas.width = Math.round(r.width * i.renderScale);
      i.canvas.height = Math.round(r.height * i.renderScale);
      i.gl.viewport(0, 0, i.canvas.width, i.canvas.height);
    } else {
      i.canvas.classList.remove('is-ready');
      i.destroy();
    }
  }
}

function start() {
  if (!raf && !document.hidden) raf = requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { last = 0; start(); });
