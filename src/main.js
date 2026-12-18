import { CONFIG } from './config.js';

/* ---------- Buy buttons → Stripe Payment Links.
   Until a program's link is set in src/config.js, its button opens the program for free (CONFIG.preview).
   With no link and no preview address, it shows "Coming soon" and does nothing. ---------- */
document.querySelectorAll('[data-buy]').forEach((btn) => {
  const url = CONFIG.checkout[btn.dataset.buy];
  const preview = CONFIG.preview?.[btn.dataset.buy];
  if (url) {
    btn.href = url;
  } else if (preview) {
    btn.href = preview;
    btn.textContent = `View ${btn.dataset.buy.toUpperCase()}`;
  } else {
    btn.removeAttribute('href');
    btn.setAttribute('aria-disabled', 'true');
    btn.classList.add('is-soon');
    btn.textContent = 'Coming soon';
  }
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
