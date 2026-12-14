import { CONFIG } from './config.js';

/* ---------- Buy buttons → checkout links ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 3200);
}

document.querySelectorAll('[data-buy]').forEach((btn) => {
  const url = CONFIG.checkout[btn.dataset.buy];
  if (url) btn.href = url;
  btn.addEventListener('click', (e) => {
    window.dataLayer?.push({ event: 'begin_checkout', program: btn.dataset.buy });
    if (!url) {
      e.preventDefault();
      showToast('Checkout link not set yet. Add it in src/config.js.');
    }
  });
});

/* ---------- Mobile buy bar: visible after the hero, hidden while programs are on screen ---------- */
const bar = document.getElementById('bar');
const hero = document.querySelector('.hero');
const programs = document.getElementById('programs');
const final = document.querySelector('.final');
if (bar && 'IntersectionObserver' in window) {
  const seen = new Map();
  const update = () => {
    const show = !seen.get(hero) && !seen.get(programs) && !seen.get(final);
    bar.hidden = false;
    bar.classList.toggle('is-off', !show);
  };
  bar.classList.add('is-off');
  new IntersectionObserver((entries) => {
    entries.forEach((en) => seen.set(en.target, en.isIntersecting));
    update();
  }).observe(hero);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => seen.set(en.target, en.isIntersecting));
    update();
  });
  io.observe(programs);
  io.observe(final);
}

/* ---------- FAQ: one open at a time ---------- */
const items = document.querySelectorAll('.faq details');
items.forEach((d) => d.addEventListener('toggle', () => {
  if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
}));
