/* =========================================================================
   TEMPER — motion layer. Loaded lazily after first paint, tiers A and B only.
   Everything here is enhancement: the page is complete without it.
   ========================================================================= */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const EASE = 'expo.out';
const shaders = {};

export async function init({ tier, setScreen }) {
  const isA = tier === 'a';

  if (isA) await smoothScroll();
  reveals();
  heroCooling();
  marqueeVelocity();
  illuminate();
  method(isA);
  features(setScreen);
  counters();
  compare();
  parallax();
  finale();
  if (isA) { cards(); magnetic(); cursor(); }

  if (isA) loadShaders(tier);
  else {
    let started = false;
    const go = () => { if (started) return; started = true; loadShaders(tier); };
    ['scroll', 'touchstart', 'pointerdown'].forEach((ev) => addEventListener(ev, go, { once: true, passive: true }));
    setTimeout(go, 3500);
  }
  ScrollTrigger.refresh();
}

/* ---------- Lenis smooth scroll (desktop pointer only) ---------- */
async function smoothScroll() {
  const { default: Lenis } = await import('lenis');
  const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: a.getAttribute('href') === '#top' ? 0 : -64, duration: 1.6 });
    history.replaceState(null, '', a.getAttribute('href'));
  });
}

/* ---------- generic reveals ---------- */
function reveals() {
  gsap.set('.rv', { opacity: 0, y: 48 });
  ScrollTrigger.batch('.rv', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true, clearProps: 'transform' }),
  });

  /* headlines: rise + the variable width axis "stretches" in */
  $$('.rv-title').forEach((el) => {
    gsap.fromTo(el,
      { yPercent: 18, opacity: 0, fontStretch: '62%' },
      { yPercent: 0, opacity: 1, fontStretch: getComputedStyle(el).fontStretch || '72%', duration: 1.3, ease: EASE, clearProps: 'fontStretch,transform',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
}

/* ---------- hero: media shrinks into a card and cools ---------- */
function heroCooling() {
  const media = $('[data-hero-media]');
  const hero = $('.hero');
  gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
    onUpdate: (s) => shaders.hero?.set('temp', 1 - s.progress * 0.9) } })
    .to(media, { scale: 0.86, borderRadius: 24, ease: 'none' }, 0)
    .to('[data-hero-title]', { yPercent: -30, ease: 'none' }, 0)
    .to('.hero__content', { opacity: 0.2, ease: 'power1.in' }, 0);

  /* the product card bumps its load figure, like the real app */
  const load = $('[data-hc-load]');
  if (load) {
    const vals = ['145', '147.5', '150'];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % vals.length;
      gsap.to(load, { yPercent: -60, opacity: 0, duration: 0.25, ease: 'power2.in', onComplete: () => { load.textContent = vals[i]; gsap.fromTo(load, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: EASE }); } });
    }, 3600);
  }
}

/* ---------- marquees skew with scroll velocity ---------- */
function marqueeVelocity() {
  const els = $$('.marquee');
  const proxy = { skew: 0 };
  const set = (v) => els.forEach((m) => m.style.setProperty('--skew', `${v}deg`));
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = gsap.utils.clamp(-6, 6, self.getVelocity() / -400);
      if (Math.abs(v) > Math.abs(proxy.skew)) {
        proxy.skew = v;
        gsap.to(proxy, { skew: 0, duration: 0.9, ease: 'power3', overwrite: true, onUpdate: () => set(proxy.skew.toFixed(2)) });
      }
    },
  });
}

/* ---------- problem copy lights up word by word ---------- */
function illuminate() {
  const wrap = $('[data-illuminate]');
  const walker = document.createTreeWalker(wrap, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((n) => {
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(part); return; }
      const s = document.createElement('span');
      s.className = 'w';
      s.textContent = part;
      frag.append(s);
    });
    n.replaceWith(frag);
  });
  const words = $$('.w', wrap);
  let lit = -1;
  ScrollTrigger.create({
    trigger: wrap, start: 'top 78%', end: 'bottom 50%', scrub: true,
    onUpdate: (s) => {
      const n = Math.round(s.progress * words.length);
      if (n === lit) return;
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
      lit = n;
    },
  });
}

/* ---------- Temper Method: pinned 3-phase sequence ---------- */
const PHASES = [
  { temp: 1.0, c: 1200, glow: 'rgba(255, 77, 26, .65)' },
  { temp: 0.5, c: 560, glow: 'rgba(232, 196, 106, .45)' },
  { temp: 0.02, c: 300, glow: 'rgba(47, 99, 214, .55)' },
];
function method(isA) {
  const section = $('.method');
  const phases = $$('[data-phase]');
  const visual = $('.method__visual');
  const bar = $('.method__bar');
  const tempEl = $('[data-method-temp]');
  const prog = $('[data-method-progress]');
  let current = -1;

  const setPhase = (i) => {
    if (i === current) return;
    current = i;
    phases.forEach((p, n) => p.classList.toggle('is-active', n === i));
    visual.style.setProperty('--phase', i);
    bar.style.setProperty('--glow', PHASES[i].glow);
    shaders.method?.set('temp', PHASES[i].temp);
  };
  const setTemp = (p) => {
    const seg = p * 2;
    const a = PHASES[Math.min(2, Math.floor(seg))], b = PHASES[Math.min(2, Math.floor(seg) + 1)];
    const c = Math.round(gsap.utils.interpolate(a.c, b.c, seg % 1) / 10) * 10;
    tempEl.textContent = c.toLocaleString('en-US');
  };

  const stacked = () => phases.forEach((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 65%', end: 'bottom 35%', onToggle: (s) => { if (s.isActive) { setPhase(i); setTemp(i / 2); } } }));
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (min-height: 680px)', () => {
      if (!isA) { stacked(); return; }
      section.classList.add('method--pinned');
      ScrollTrigger.create({
        trigger: '.method__pin', start: 'top top', end: '+=220%', pin: true, scrub: true,
        snap: { snapTo: [0, 0.5, 1], duration: { min: 0.3, max: 0.8 }, ease: 'power2.inOut', delay: 0.15 },
        onUpdate: (s) => {
          const p = s.progress;
          setPhase(p < 0.25 ? 0 : p < 0.75 ? 1 : 2);
          setTemp(p);
          prog.style.setProperty('--mp', p.toFixed(3));
          shaders.method?.set('temp', gsap.utils.interpolate(1, 0.02, p));
        },
      });
      setPhase(0);
      return () => section.classList.remove('method--pinned');
  });
  mm.add('(max-width: 900px), (max-height: 679px)', stacked);
}

/* ---------- app: features drive the pinned phone ---------- */
function features(setScreen) {
  gsap.matchMedia().add('(min-width: 901px)', () => {
    $$('[data-feature]').forEach((f, i) => ScrollTrigger.create({ trigger: f, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setScreen(i) }));
  });
}

/* ---------- odometer-style stat counters ---------- */
function counters() {
  $$('[data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count);
    const dec = +(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    const o = { v: 0 };
    const render = () => (el.textContent = `${pre}${o.v.toFixed(dec)}${suf}`);
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(o, { v: to, duration: 2, ease: 'expo.out', onUpdate: render }),
    });
    if (el.getBoundingClientRect().top > innerHeight) render();
  });
}

/* ---------- comparison checkmarks draw in ---------- */
function compare() {
  const oks = $$('.table .ok');
  gsap.set(oks, { '--ck': 0 });
  ScrollTrigger.create({ trigger: '.table', start: 'top 75%', once: true, onEnter: () => gsap.to(oks, { '--ck': 1, duration: 0.5, stagger: 0.06, ease: 'back.out(2.4)' }) });
}

/* ---------- parallax ---------- */
function parallax() {
  $$('[data-parallax]').forEach((el) => gsap.fromTo(el, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.fromTo('[data-wordmark]', { yPercent: 45 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* ---------- final CTA: lines rise, shader reheats ---------- */
function finale() {
  const lines = $$('[data-final-title] .line__in');
  gsap.set(lines, { yPercent: 105 });
  ScrollTrigger.create({
    trigger: '.final', start: 'top 60%', once: true,
    onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.4, ease: EASE, stagger: 0.12 }),
  });
  gsap.fromTo('[data-final-title]', { scale: 0.92 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
}

/* ---------- program cards: spotlight + tilt (tier A) ---------- */
function cards() {
  $$('[data-program]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 4}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 4}deg`);
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });
}

/* ---------- magnetic CTAs (tier A) ---------- */
function magnetic() {
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo(gsap.utils.clamp(-12, 12, (e.clientX - (r.left + r.width / 2)) * 0.3));
      yTo(gsap.utils.clamp(-12, 12, (e.clientY - (r.top + r.height / 2)) * 0.4));
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- contextual cursor (tier A) ---------- */
function cursor() {
  const c = $('.cursor');
  const label = $('.cursor__label', c);
  const xTo = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    c.classList.add('is-on');
    xTo(e.clientX); yTo(e.clientY);
    const t = e.target;
    const lab = t.closest?.('[data-ba]') ? 'Drag' : '';
    c.classList.toggle('is-label', !!lab);
    label.textContent = lab;
    c.classList.toggle('is-hover', !lab && !!t.closest?.('a, button, label, summary'));
    if (t.closest?.('input[type="email"], textarea')) c.classList.remove('is-on');
  }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
}

/* ---------- molten shader instances ---------- */
async function loadShaders(tier) {
  const { createShader } = await import('./shader.js');
  const mobile = tier !== 'a';
  const common = { renderScale: mobile ? 0.35 : 0.55, fps: mobile ? 30 : 60 };

  const hero = $('[data-shader="hero"]');
  shaders.hero = createShader(hero, { ...common, temp: 1, intensity: 0.82, bias: [0.34, 0.1], scale: 0.85 });
  shaders.method = createShader($('[data-shader="method"]'), { ...common, renderScale: mobile ? 0.75 : 0.8, temp: 1, intensity: 1.15, bias: [0, 0.15], scale: 0.6 });

  /* final CTA shader is created only when the visitor gets close */
  ScrollTrigger.create({
    trigger: '.final', start: 'top 180%', once: true,
    onEnter: () => {
      shaders.final = createShader($('[data-shader="final"]'), { ...common, temp: 0.2, intensity: 0.75, bias: [0, -0.24], scale: 0.85 });
      ScrollTrigger.create({ trigger: '.final', start: 'top 80%', end: 'center center', scrub: true, onUpdate: (s) => shaders.final?.set('temp', 0.2 + s.progress * 0.8) });
    },
  });

  /* pointer heat on hero + final (wanders on its own when there's no pointer) */
  [['hero', '.hero'], ['final', '.final']].forEach(([key, sel]) => {
    const el = $(sel);
    let active = false;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      active = true;
      shaders[key]?.set('px', (e.clientX - r.left) / r.width);
      shaders[key]?.set('py', 1 - (e.clientY - r.top) / r.height);
      shaders[key]?.set('heat', 0.9);
    });
    el.addEventListener('pointerleave', () => { active = false; shaders[key]?.set('heat', 0.2); });
    gsap.ticker.add((t) => {
      if (active || !shaders[key]) return;
      shaders[key].set('px', 0.62 + Math.sin(t * 0.21) * 0.18);
      shaders[key].set('py', 0.55 + Math.cos(t * 0.17) * 0.15);
      shaders[key].set('heat', 0.3);
    });
  });
}
