/* =========================================================================
   TEMPER — core: works on every tier, with or without the motion layer.
   ========================================================================= */
import './styles.css';
import { CONFIG } from './config.js';
import { PROGRAMS, LEVELS, EXPERIENCE } from './programs.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const tier = root.dataset.tier || 'a';

const state = { program: null, period: 'annual' };

/* ---------- analytics ---------- */
export function track(event, props = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...props });
  window.posthog?.capture?.(event, props);
  if (CONFIG.debugEvents) console.log('[track]', event, props);
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-track]');
  if (!el) return;
  track(el.dataset.track, { location: el.dataset.location, tier: el.dataset.tier, program: state.program });
});

/* ---------- placeholder audit mode (?placeholders) ---------- */
if (new URLSearchParams(location.search).has('placeholders')) {
  root.classList.add('show-ph');
  console.table($$('[data-ph]').map((el) => ({ text: el.textContent.trim(), section: el.closest('[data-section]')?.dataset.section })));
}

/* ---------- nav: solid after scroll, hide on scroll down ---------- */
const nav = $('[data-nav]');
const rail = $('.rail');
const railFill = $('.rail__fill');
let lastY = scrollY;
let ticking = false;
function onScroll() {
  const y = scrollY;
  nav.classList.toggle('is-solid', y > 40);
  nav.classList.toggle('is-hidden', y > lastY && y > 400 && !nav.matches(':focus-within'));
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  railFill.style.setProperty('--p', (y / max).toFixed(4));
  rail.classList.toggle('is-on', y > innerHeight * 0.6);
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* rail ticks: one per section */
function buildTicks() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ticks = $('.rail__ticks');
  ticks.innerHTML = '';
  $$('main [data-section]').forEach((s) => {
    const t = document.createElement('span');
    t.style.top = `${Math.min(100, (s.offsetTop / max) * 100)}%`;
    ticks.append(t);
  });
}
addEventListener('load', buildTicks);
addEventListener('resize', debounce(buildTicks, 300));

/* ---------- sticky mobile CTA ---------- */
const sticky = $('[data-sticky-cta]');
const stickyState = { heroOut: false, blocked: new Set() };
const stickyIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const id = e.target.dataset.section;
    if (id === 'hero') stickyState.heroOut = !e.isIntersecting;
    else e.isIntersecting ? stickyState.blocked.add(id) : stickyState.blocked.delete(id);
  }
  sticky.classList.toggle('is-visible', stickyState.heroOut && stickyState.blocked.size === 0);
}, { threshold: 0 });
['hero', 'quiz', 'pricing', 'final'].forEach((id) => stickyIO.observe($(`[data-section="${id}"]`)));

/* ---------- quiz ---------- */
const quiz = $('[data-quiz]');
const form = $('[data-quiz-form]', quiz);
const steps = $$('.q', form);
const back = $('[data-quiz-back]', quiz);
const resultEl = $('[data-quiz-result]', quiz);
let step = 0;
let quizStarted = false;

function showStep(n) {
  steps.forEach((s, i) => {
    s.hidden = i !== n;
    s.classList.toggle('is-active', i === n);
    s.classList.remove('is-entering');
  });
  void steps[n].offsetWidth;
  steps[n].classList.add('is-entering');
  step = n;
  back.hidden = n === 0;
  $('[data-quiz-count]', quiz).textContent = `Question ${n + 1} of ${steps.length}`;
  quiz.style.setProperty('--qp', (n + 1) / (steps.length + 1));
  $('[data-quiz-progress]', quiz).style.transform = `scaleX(${(n + 1) / (steps.length + 1)})`;
}

form.addEventListener('change', (e) => {
  if (!quizStarted) { quizStarted = true; track('quiz_start'); }
  track('quiz_step', { n: step + 1, answer: e.target.value });
  setTimeout(() => {
    const first = steps[step + 1]?.querySelector('input');
    if (step < steps.length - 1) { showStep(step + 1); first?.focus({ preventScroll: true }); }
    else showResult();
  }, 280);
});
back.addEventListener('click', () => showStep(Math.max(0, step - 1)));
$('[data-quiz-restart]', quiz).addEventListener('click', () => {
  form.reset();
  form.hidden = false;
  resultEl.hidden = true;
  $('.quiz__count', quiz).hidden = false;
  showStep(0);
  steps[0].querySelector('input').focus();
});

export function recommend({ goal, exp, days, where }) {
  exp = +exp; days = +days;
  let level = exp <= 1 ? 0 : exp === 2 ? 1 : 2;
  let program = goal === 'fat' ? 'ignite' : goal === 'muscle' ? 'forge' : goal === 'hybrid' ? 'engine' : days === 3 ? 'ignite' : 'engine';
  let note = '';
  if (program === 'engine' && (where !== 'gym' || level === 0 || days === 3)) {
    program = 'ignite';
    note = "ENGINE unlocks once you've built your base.";
  }
  if (where === 'bw') { program = 'ignite'; level = 0; }
  const edition = where === 'gym' ? 'Gym' : where === 'home' ? 'Home edition' : 'Bodyweight edition';
  return { program, level, days, edition, note, exp };
}

function showResult() {
  const data = Object.fromEntries(new FormData(form));
  const r = recommend(data);
  const p = PROGRAMS[r.program];
  state.program = r.program;
  form.hidden = true;
  back.hidden = true;
  $('.quiz__count', quiz).hidden = true;
  $('[data-quiz-progress]', quiz).style.transform = 'scaleX(1)';
  $('[data-result-name]', quiz).textContent = p.name;
  $('[data-result-meta]', quiz).textContent = `${LEVELS[r.level]} · ${r.days === 5 ? '5' : r.days} days a week · ${r.edition}`;
  $('[data-result-why]', quiz).textContent = p.why(EXPERIENCE[r.exp], r.days === 5 ? 'five' : r.days === 4 ? 'four' : 'three') + (r.note ? ` ${r.note}` : '');
  $('[data-result-cta] .btn__label', quiz).textContent = `Start ${p.name} free for 7 days`;
  resultEl.hidden = false;
  resultEl.style.animation = 'none'; void resultEl.offsetWidth; resultEl.style.animation = '';
  resultEl.focus({ preventScroll: true });
  scramble($('[data-result-name]', quiz), p.name);
  setFeaturedLabel();
  track('quiz_complete', { program: r.program, level: r.level + 1 });
}

/* scramble: mono glyphs resolve into the program name */
function scramble(el, text) {
  if (tier === 'c') return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
  let frame = 0;
  const total = 22;
  const id = setInterval(() => {
    frame++;
    el.textContent = [...text].map((c, i) => (frame / total > i / text.length ? c : chars[(Math.random() * chars.length) | 0])).join('');
    if (frame >= total) { clearInterval(id); el.textContent = text; }
  }, 38);
}

/* quiz email */
$('[data-email-form]').addEventListener('submit', (e) => submitEmail(e, 'quiz', $('[data-email-status]')));
$('[data-newsletter]').addEventListener('submit', (e) => submitEmail(e, 'newsletter', $('[data-nl-status]')));
async function submitEmail(e, source, status) {
  e.preventDefault();
  const f = e.currentTarget;
  const email = f.email.value.trim();
  if (!f.email.checkValidity()) { status.textContent = 'Enter a valid email address.'; f.email.focus(); return; }
  status.textContent = 'Sending…';
  try {
    if (CONFIG.emailEndpoint) {
      const res = await fetch(CONFIG.emailEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, source, quiz: state.program }) });
      if (!res.ok) throw new Error(res.status);
    }
    status.textContent = source === 'quiz' ? 'Sent. Check your inbox for week 1.' : "You're in. First email lands this week.";
    f.reset();
    track(source === 'quiz' ? 'quiz_email_submit' : 'newsletter_submit');
  } catch {
    status.textContent = 'Something went wrong. Please try again.';
  }
}

/* ---------- program picks + detail sheet ---------- */
$$('[data-plan-pick]').forEach((a) => a.addEventListener('click', () => { state.program = a.dataset.planPick; setFeaturedLabel(); }));

const sheet = $('[data-sheet]');
const sheetContent = $('[data-sheet-content]');
function renderSheet(id) {
  const p = PROGRAMS[id];
  sheet.style.setProperty('--hue', p.hue);
  sheetContent.innerHTML = `
    <span class="chip chip--tag" style="--hue:${p.hue}">${p.tag}</span>
    <h2 class="display sd__name" id="sheet-title">${p.name}</h2>
    <p class="sd__promise">${p.promise}</p>
    <p class="specs mono">${p.specs}</p>
    <p class="sd__h">The ${p.name === 'ENGINE' ? '16' : '12'}-week arc</p>
    <div class="timeline">${p.phases.map(([w, t, d, c]) => `<div style="--c:${c}"><span class="mono">${w}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div>
    <p class="sd__h">A sample day</p>
    <ul class="sample-day">${p.day.map(([n, s]) => `<li><span>${n}</span><span>${s}</span></li>`).join('')}</ul>
    <p class="sd__h">Equipment</p>
    <p class="text-ash">${p.equipment}</p>
    <p class="sd__h">Is it for you?</p>
    <div class="fit"><div><p class="mono" style="color:var(--straw)">For you if</p><p>${p.forWho}</p></div><div><p class="mono">Not for you if</p><p>${p.notFor}</p></div></div>
    <a class="btn btn--primary btn--lg btn--block" href="#pricing" data-sheet-cta data-track="cta_click" data-location="sheet_${id}"><span class="btn__label">Start ${p.name} free for 7 days</span><svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5"/></svg></a>`;
  $('[data-sheet-cta]', sheetContent).addEventListener('click', () => { state.program = id; setFeaturedLabel(); sheet.close(); });
}
$$('[data-detail]').forEach((b) => b.addEventListener('click', () => {
  renderSheet(b.dataset.detail);
  sheet.showModal();
  window.__lenis?.stop();
  track('program_detail_open', { program: b.dataset.detail });
}));
$('[data-sheet-close]').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => window.__lenis?.start());

/* ---------- pricing ---------- */
const billing = $('[data-billing]');
const priceAmt = $('[data-price-amt]');
const priceNote = $('[data-price-note]');
const terms = $('[data-terms]');
billing.dataset.period = 'annual';
$$('button', billing).forEach((b) => b.addEventListener('click', () => setPeriod(b.dataset.period)));
billing.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    setPeriod(state.period === 'annual' ? 'monthly' : 'annual');
    $(`[data-period="${state.period}"]`, billing).focus();
  }
});
function setPeriod(period) {
  if (period === state.period) return;
  state.period = period;
  billing.dataset.period = period;
  $$('button', billing).forEach((b) => { const on = b.dataset.period === period; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  $('.pricing').classList.toggle('is-monthly', period === 'monthly');
  priceAmt.classList.remove('is-rolling'); void priceAmt.offsetWidth; priceAmt.classList.add('is-rolling');
  setTimeout(() => { priceAmt.textContent = period === 'annual' ? '24' : '39'; }, 230);
  priceNote.textContent = period === 'annual' ? 'Billed annually · $288/yr' : 'Billed monthly · switch to annual anytime';
  terms.textContent = period === 'annual' ? 'After 7 days, $288/year until you cancel. Cancel anytime in the app or online.' : 'After 7 days, $39/month until you cancel. Cancel anytime in the app or online.';
  track('pricing_toggle', { period });
}
$$('button', billing).forEach((b) => (b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1));

function setFeaturedLabel() {
  if (!state.program) return;
  $('[data-checkout="all-access"] .btn__label').textContent = `Start ${PROGRAMS[state.program].name} free for 7 days`;
}

$$('[data-checkout]').forEach((a) => a.addEventListener('click', (e) => {
  const kind = a.dataset.checkout;
  const key = kind === 'all-access' ? (state.period === 'annual' ? 'allAccessAnnual' : 'allAccessMonthly') : kind;
  const url = CONFIG.checkout[key];
  track('checkout_start', { tier: kind, period: state.period, program: state.program });
  e.preventDefault();
  if (!url) {
    const label = $('.btn__label', a);
    const old = label.textContent;
    label.textContent = 'Checkout link not set (src/config.js)';
    console.warn(`[temper] Set CONFIG.checkout.${key} in src/config.js`);
    setTimeout(() => (label.textContent = old), 2200);
    return;
  }
  const u = new URL(url);
  if (state.program) u.searchParams.set('client_reference_id', state.program);
  location.href = u.toString();
}));

/* ---------- before / after ---------- */
const ba = $('[data-ba]');
$('[data-ba-range]').addEventListener('input', (e) => ba.style.setProperty('--pos', `${e.target.value}%`));

/* ---------- app feature → phone screen ---------- */
const features = $$('[data-feature]');
const screens = $$('[data-screen]');
let screenIdx = 0;
export function setScreen(i) {
  if (i === screenIdx) return;
  screenIdx = i;
  features.forEach((f, n) => f.classList.toggle('is-active', n === i));
  screens.forEach((s, n) => s.classList.toggle('is-active', n === i));
}
features.forEach((f, i) => $('button', f).addEventListener('click', () => { setScreen(i); stopAuto(); }));
/* small screens: auto-advance while the phone is visible */
let auto = 0;
const stopAuto = () => { clearInterval(auto); auto = 0; };
const mqMobile = matchMedia('(max-width: 900px)');
new IntersectionObserver(([e]) => {
  stopAuto();
  if (e.isIntersecting && mqMobile.matches && tier !== 'c') auto = setInterval(() => setScreen((screenIdx + 1) % screens.length), 3200);
}, { threshold: 0.4 }).observe($('.phone'));

/* rest timer in the phone */
const timer = $('[data-timer]');
let secs = 90;
setInterval(() => { if (!screens[0].classList.contains('is-active')) return; secs = secs <= 0 ? 90 : secs - 1; timer.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`; }, 1000);

/* ---------- guarantee seal stamp ---------- */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $('[data-seal]').classList.add('is-stamped'); o.disconnect(); } }, { threshold: 0.6 }).observe($('[data-seal]'));

/* ---------- FAQ tracking ---------- */
$$('[data-faq] details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) track('faq_open', { q: $('summary', d).textContent.trim() }); }));

/* ---------- reduce-motion toggle ---------- */
const motionBtn = $('[data-motion-toggle]');
$('[data-motion-state]').textContent = localStorage.getItem('temper-reduce-motion') === '1' ? 'on' : 'off';
motionBtn.addEventListener('click', () => {
  const on = localStorage.getItem('temper-reduce-motion') === '1';
  localStorage.setItem('temper-reduce-motion', on ? '0' : '1');
  location.reload();
});

/* ---------- section views + scroll depth ---------- */
const seen = new Set();
const sectionIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  const id = e.target.dataset.section;
  if (e.isIntersecting && !seen.has(id)) { seen.add(id); track('section_view', { id }); }
}), { threshold: 0.35 });
$$('[data-section]').forEach((s) => sectionIO.observe(s));
const depths = new Set();
addEventListener('scroll', debounce(() => {
  const pct = (scrollY + innerHeight) / document.documentElement.scrollHeight * 100;
  [25, 50, 75, 100].forEach((d) => { if (pct >= d - 1 && !depths.has(d)) { depths.add(d); track('scroll_depth', { depth: d }); } });
}, 200), { passive: true });

/* ---------- motion layer (lazy) ---------- */
const startMotion = () => import('./motion.js').then((m) => m.init({ tier, setScreen })).catch((err) => console.warn('[temper] motion layer failed', err));
if (tier !== 'c') {
  if (document.readyState === 'complete') idle(startMotion);
  else addEventListener('load', () => idle(startMotion), { once: true });
}

function idle(fn) { ('requestIdleCallback' in window) ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 200); }
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
