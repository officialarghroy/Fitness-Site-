import { EXERCISES } from './exercises.js';

/* Builds a program page: week-by-week plan (gym or home), a tracker saved on this device,
   the exercise how-to guide and the nutrition guide. */

const WEEKS = 12;
const RESERVE = { 1: 3, 2: 3, 3: 2, 4: 2, 5: 2, 6: 2, 7: 1, 8: 1, 9: 2, 10: 1, 11: 1, 12: 1 }; // reps left in the tank, by week (deload weeks use their own note)

const load = (key) => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
const save = (key, data) => { try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* storage full or blocked */ } };

export function render(program) {
  const key = `temper.${program.id}`;
  const state = { version: 'gym', week: 1, log: {}, bw: '', unit: 'lb', goal: program.nutrition, ...load(key) };
  const persist = () => save(key, state);
  const app = document.getElementById('app');

  const isDeload = (w) => program.deloads.includes(w);
  const sets = (n, w) => (isDeload(w) ? Math.max(2, n - 1) : n);
  const effort = (w) => isDeload(w)
    ? 'Deload week: use about 80% of last week’s weights and stop well short of failure. This lets your body recover so you keep progressing.'
    : `Effort: stop each set when you have about ${RESERVE[w]} good ${RESERVE[w] === 1 ? 'rep' : 'reps'} left in the tank.`;
  const logKey = (w, d, ex) => `${state.version}|w${w}|d${d}|${ex}`;

  function exercisesInUse() {
    const ids = new Set();
    program.days.forEach((d) => (d[state.version] || []).forEach(([id]) => ids.add(id)));
    return [...ids];
  }

  function dayCard(day, d) {
    const w = state.week;
    if (day.cardio) {
      return `<article class="pday">
        <h3><span>Day ${d + 1}</span>${day.title}</h3>
        <p class="pday__text">${day.cardio(w, isDeload(w))}</p>
        <label class="pday__cardio">${day.logLabel}<input type="text" data-log="${logKey(w, d, 'cardio')}" data-f="n" autocomplete="off" /></label>
      </article>`;
    }
    const rows = day[state.version].map(([id, n, reps]) => `
      <tr>
        <th scope="row"><a href="#ex-${id}">${EXERCISES[id].name}</a></th>
        <td class="pday__sets">${sets(n, w)} × ${reps}</td>
        <td><input type="text" inputmode="decimal" aria-label="${EXERCISES[id].name}: weight used" placeholder="Weight" data-log="${logKey(w, d, id)}" data-f="w" autocomplete="off" /></td>
        <td><input type="text" inputmode="numeric" aria-label="${EXERCISES[id].name}: reps done" placeholder="Reps" data-log="${logKey(w, d, id)}" data-f="r" autocomplete="off" /></td>
      </tr>`).join('');
    const extra = day.extra ? `<p class="pday__extra">${day.extra(w, isDeload(w), state.version)}</p>` : '';
    return `<article class="pday">
      <h3><span>Day ${d + 1}</span>${day.title}</h3>
      <div class="pday__scroll"><table>
        <thead><tr><th scope="col">Exercise</th><th scope="col">Sets × reps</th><th scope="col">Weight</th><th scope="col">Reps</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      ${extra}
    </article>`;
  }

  function progressTable() {
    const lifts = program.days.map((day, d) => (day[state.version] ? [d, day[state.version][0][0]] : null)).filter(Boolean);
    const cardio = program.days.findIndex((day) => day.cardio && day.title.includes('intervals'));
    const head = Array.from({ length: WEEKS }, (_, i) => `<th scope="col">${i + 1}</th>`).join('');
    const cell = (v) => `<td>${v ? String(v).replace(/[<>&"]/g, '') : '–'}</td>`;
    const rows = lifts.map(([d, id]) => `<tr><th scope="row">${EXERCISES[id].name}</th>${
      Array.from({ length: WEEKS }, (_, i) => cell(state.log[logKey(i + 1, d, id)]?.w)).join('')}</tr>`).join('');
    const tests = cardio >= 0 ? `<tr><th scope="row">12-minute test</th>${
      Array.from({ length: WEEKS }, (_, i) => cell([1, 6, 12].includes(i + 1) ? state.log[logKey(i + 1, cardio, 'cardio')]?.n : '')).join('')}</tr>` : '';
    return `<div class="pday__scroll"><table class="pprog"><thead><tr><th scope="col">Week</th>${head}</tr></thead><tbody>${rows}${tests}</tbody></table></div>`;
  }

  function nutrition() {
    const lb = state.unit === 'kg' ? Number(state.bw) * 2.2046 : Number(state.bw);
    let out = '<p class="pnote">Enter your bodyweight to see your starting targets.</p>';
    if (lb >= 80 && lb <= 600) {
      const r50 = (x) => Math.round(x / 50) * 50;
      const shift = { fatloss: [-500, -300], maintain: [0, 0], muscle: [200, 300] }[state.goal];
      const lo = Math.max(1200, r50(lb * 14 + shift[0]));
      const hi = Math.max(1200, r50(lb * 16 + shift[1]));
      const p = (x) => Math.round(x / 5) * 5;
      out = `<div class="ptargets">
        <div><span>Calories a day</span><strong>${lo.toLocaleString('en-US')}–${hi.toLocaleString('en-US')}</strong></div>
        <div><span>Protein a day</span><strong>${p(lb * 0.7)}–${p(lb * 1.0)} g</strong></div>
      </div>`;
    }
    return out;
  }

  function draw() {
    const w = state.week;
    const weekBtns = Array.from({ length: WEEKS }, (_, i) => `<button type="button" data-week="${i + 1}" aria-pressed="${i + 1 === w}">${i + 1}</button>`).join('');
    const guide = exercisesInUse().map((id) => `<li id="ex-${id}"><h3>${EXERCISES[id].name}</h3><ol>${EXERCISES[id].steps.map((s) => `<li>${s}</li>`).join('')}</ol></li>`).join('');

    app.innerHTML = `
      <header class="legal__head">
        <p class="eyebrow">Your program</p>
        <h1>${program.name}</h1>
        <p class="lead">${program.goal}. 12 weeks. ${program.schedule}</p>
        <p class="pnote"><strong>Bookmark this page.</strong> It’s your link to the program. Lost it? Email <a href="mailto:michael@sentinelautomations.com">michael@sentinelautomations.com</a> with the email you used at checkout.</p>
      </header>

      <nav class="pjump" aria-label="On this page">
        <a href="#plan">Plan</a><a href="#progress">Progress</a><a href="#guide">Exercise guide</a><a href="#nutrition">Nutrition</a><a href="#safety">Safety</a>
      </nav>

      <section id="plan" class="psec">
        <div class="pcontrols">
          <div class="pseg" role="group" aria-label="Version">
            <button type="button" data-version="gym" aria-pressed="${state.version === 'gym'}">Gym</button>
            <button type="button" data-version="home" aria-pressed="${state.version === 'home'}">Home</button>
          </div>
          <div class="pweeks" role="group" aria-label="Week">${weekBtns}</div>
        </div>
        <div class="pweek">
          <h2>Week ${w} of 12${isDeload(w) ? ' · Deload' : ''}</h2>
          <p>${effort(w)}</p>
          ${program.weekNote ? `<p>${program.weekNote(w)}</p>` : ''}
          ${program.cardioNote ? `<p>${program.cardioNote}</p>` : ''}
          <p>${state.version === 'gym' ? 'Gym version: standard gym equipment.' : 'Home version: a pair of adjustable dumbbells and a resistance band.'} Each session takes about 45 minutes. Warm up first (see Safety).</p>
        </div>
        ${program.days.map(dayCard).join('')}
        <div class="pbox">
          <h3>How to progress</h3>
          <p>When you hit the top of the rep range on every set with good form, add the smallest weight step next time (usually 2.5–5 lb or 1–2.5 kg).</p>
          <p>At home: add reps first, then slow the lowering to 3 seconds, then move to heavier dumbbells or a stronger band.</p>
        </div>
      </section>

      <section id="progress" class="psec">
        <h2>Your progress</h2>
        <p class="pnote">The weight you logged on the first lift of each session, week by week (${state.version} version). Your logs are saved in this browser on this device only. Clearing your browser data deletes them.</p>
        ${progressTable()}
      </section>

      <section id="guide" class="psec">
        <h2>Exercise guide</h2>
        <p class="pnote">How to do every exercise in the ${state.version} version. Start light and learn the movement before adding weight.</p>
        <ul class="pguide">${guide}</ul>
      </section>

      <section id="nutrition" class="psec">
        <h2>Nutrition guide</h2>
        <p>No strict diet. Two simple targets: calories and protein. Hit them most days and eat foods you enjoy.</p>
        <div class="pcalc">
          <label>Bodyweight<input type="text" inputmode="decimal" id="bw" autocomplete="off" /></label>
          <label>Unit<select id="unit"><option value="lb">lb</option><option value="kg">kg</option></select></label>
          <label>Goal<select id="goal"><option value="fatloss">Lose fat</option><option value="maintain">Stay the same weight</option><option value="muscle">Build muscle</option></select></label>
        </div>
        <div id="targets">${nutrition()}</div>
        <p class="pnote">These are rough starting estimates, not medical advice. Weigh yourself a few mornings a week. If your weekly average isn’t moving the way you want after 2 weeks, adjust by about 200 calories a day. If you are pregnant or breastfeeding, under 18, have a medical condition or have a history of disordered eating, talk to a doctor or registered dietitian before changing how you eat.</p>
        <h3>Easy meal ideas</h3>
        <ul class="plist">
          <li>Greek yogurt with berries and oats</li>
          <li>Eggs with whole-grain toast and fruit</li>
          <li>Chicken, rice and vegetables</li>
          <li>Salmon, potatoes and a big salad</li>
          <li>Turkey or lean beef chili with beans</li>
          <li>Tofu stir-fry with vegetables and noodles</li>
          <li>Tuna or chicken wrap with salad</li>
          <li>Snacks: cottage cheese and fruit, a protein shake, or a handful of nuts</li>
        </ul>
        <h3>Simple habits</h3>
        <ul class="plist">
          <li>Eat some protein at every meal.</li>
          <li>Fill half your plate with vegetables or fruit.</li>
          <li>Drink water through the day.</li>
          <li>No food is banned. Fit treats into your calories.</li>
        </ul>
      </section>

      <section id="safety" class="psec">
        <h2>Safety and warm-up</h2>
        <ul class="plist">
          <li>Talk to a doctor before starting, especially if you have a medical condition or an injury, are pregnant, or haven’t exercised in a while.</li>
          <li>Warm up before every session: 5 minutes of easy cardio, then 1–2 light sets of the first exercise.</li>
          <li>Use weights you can lift with good form. Leave reps in the tank as shown each week.</li>
          <li>Stop and get medical help if you feel chest pain, dizziness, faintness or unusual shortness of breath. Stop any exercise that causes sharp or joint pain.</li>
        </ul>
        <p class="pnote">Results vary based on your starting point, effort, nutrition and health. This is general fitness information, not medical advice.</p>
      </section>`;

    app.querySelectorAll('[data-log]').forEach((el) => {
      el.value = state.log[el.dataset.log]?.[el.dataset.f] ?? '';
      el.addEventListener('input', () => {
        const entry = (state.log[el.dataset.log] ||= {});
        entry[el.dataset.f] = el.value.slice(0, 40);
        persist();
      });
      el.addEventListener('change', () => { document.querySelector('#progress .pday__scroll').outerHTML = progressTable(); });
    });
    app.querySelectorAll('[data-week]').forEach((b) => b.addEventListener('click', () => {
      state.week = Number(b.dataset.week); persist(); draw();
      document.getElementById('plan').scrollIntoView({ behavior: 'instant' });
    }));
    app.querySelectorAll('[data-version]').forEach((b) => b.addEventListener('click', () => { state.version = b.dataset.version; persist(); draw(); }));

    const bw = app.querySelector('#bw'); const unit = app.querySelector('#unit'); const goal = app.querySelector('#goal');
    bw.value = state.bw; unit.value = state.unit; goal.value = state.goal;
    const update = () => { state.bw = bw.value.slice(0, 6); state.unit = unit.value; state.goal = goal.value; persist(); app.querySelector('#targets').innerHTML = nutrition(); };
    bw.addEventListener('input', update); unit.addEventListener('change', update); goal.addEventListener('change', update);
  }

  draw();
}
