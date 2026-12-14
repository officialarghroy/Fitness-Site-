/* Program content for the detail sheet and quiz results. */
export const PROGRAMS = {
  ignite: {
    name: 'IGNITE',
    hue: 'var(--ember)',
    tag: 'Fat loss',
    promise: 'Lose fat. Keep the muscle.',
    specs: '12 weeks · 3–5 days · 35–45 min · Gym or home',
    phases: [
      ['Weeks 1–4', 'Foundation', 'Learn the lifts, set your baselines, build the habit.', 'var(--ember)'],
      ['Weeks 5–8', 'Build', 'Heavier strength work, denser finishers, steps go up.', 'var(--molten)'],
      ['Weeks 9–12', 'Peak', 'Strength holds while the cut deepens. Test week to finish.', 'var(--straw)'],
    ],
    day: [['Goblet squat', '4 × 8'], ['Dumbbell bench press', '3 × 10'], ['Chest-supported row', '3 × 10'], ['Walking lunge', '3 × 12'], ['Finisher: bike intervals', '8 min']],
    equipment: 'Gym, or at home with a pair of adjustable dumbbells and a bench. A bodyweight-only edition is included.',
    forWho: 'You want to lose fat and look athletic, not skinny. You have 35–45 minutes, 3–5 times a week.',
    notFor: 'You want to compete in powerlifting or bodybuilding, or you want a crash diet.',
    why: (exp, days) => `${exp} and you want to drop fat without losing the strength you've built. IGNITE pairs strength work that protects your muscle with short conditioning finishers, ${days} sessions a week.`,
  },
  forge: {
    name: 'FORGE',
    hue: 'var(--straw)',
    tag: 'Muscle',
    promise: 'Build muscle you can see.',
    specs: '12 weeks · 3–5 days · 45–60 min · Gym (home edition)',
    phases: [
      ['Weeks 1–4', 'Foundation', 'Volume landmarks, technique, starting loads calibrated to you.', 'var(--straw)'],
      ['Weeks 5–8', 'Build', 'Progressive overload with auto-adjusted weights. Weak-point week.', 'var(--bronze)'],
      ['Weeks 9–12', 'Peak', 'Highest-volume block, then a deload and physique check-in.', 'var(--violet)'],
    ],
    day: [['Incline dumbbell press', '4 × 8–10'], ['Weighted pull-up', '4 × 6–8'], ['Cable fly', '3 × 12–15'], ['Lateral raise', '4 × 15'], ['EZ-bar curl / Triceps pushdown', '3 × 12']],
    equipment: 'Full gym. Home edition: adjustable dumbbells, a bench and a pull-up bar.',
    forWho: 'You want visible size and shape, and you like lifting. You can train 3–5 days a week.',
    notFor: 'Your main goal is endurance, or you have under 40 minutes per session.',
    why: (exp, days) => `${exp} and you want visible muscle. FORGE runs hypertrophy blocks where the weights progress themselves, ${days} sessions a week, calibrated to your current strength.`,
  },
  engine: {
    name: 'ENGINE',
    hue: 'var(--temper-blue)',
    tag: 'Hybrid',
    promise: 'Strong and fit. Not one or the other.',
    specs: '16 weeks · 4–5 days · 45–60 min · Gym + run',
    phases: [
      ['Weeks 1–5', 'Base', 'Aerobic base and strength foundations, sequenced so they don\'t clash.', 'var(--temper-blue)'],
      ['Weeks 6–11', 'Build', 'Threshold runs, heavier lifts, engine test every 4 weeks.', 'var(--violet)'],
      ['Weeks 12–16', 'Race', 'Race-specific work, taper, and a 5K, 10K or hybrid race.', 'var(--ice)'],
    ],
    n: 3,
    day: [['Trap-bar deadlift', '4 × 5'], ['Push press', '4 × 6'], ['Tempo run', '20 min'], ['Sled push', '6 × 20 m'], ['Core circuit', '8 min']],
    equipment: 'A gym and somewhere to run (track, road or treadmill).',
    forWho: 'You have at least a few months of training, and you want to be strong and fit at the same time, maybe with a race on the calendar.',
    notFor: 'You are brand new to training, or you can only train 3 days a week. Start with IGNITE.',
    why: (exp, days) => `${exp} and you want to be strong and fit at once. ENGINE sequences strength and running so they build each other, ${days} sessions a week.`,
  },
};

export const LEVELS = ['Level 1 · Foundation', 'Level 2 · Build', 'Level 3 · Advanced'];
export const EXPERIENCE = ["You're just getting started", "You've got a few months in", "You've trained for a while", "You're an experienced lifter"];
