/* FORGE: build muscle and strength. 4 sessions a week, upper/lower split, deloads in weeks 4 and 8. */
export default {
  id: 'forge',
  name: 'FORGE',
  goal: 'Build muscle and strength',
  nutrition: 'muscle',
  schedule: '4 sessions a week, for example Monday, Tuesday, Thursday and Friday.',
  deloads: [4, 8],
  days: [
    { title: 'Lower body A',
      gym: [['back-squat', 4, '6–8'], ['rdl', 3, '8–10'], ['leg-press', 3, '10–12'], ['leg-curl', 3, '10–12'], ['calf-raise', 3, '12–15'], ['plank', 3, '30–45 s']],
      home: [['goblet-squat', 4, '8–12'], ['db-rdl', 3, '10–12'], ['reverse-lunge', 3, '10 each leg'], ['hip-thrust', 3, '12–15'], ['single-leg-calf-raise', 3, '12 each leg'], ['plank', 3, '30–45 s']] },
    { title: 'Upper body A',
      gym: [['bench-press', 4, '6–8'], ['chest-supported-row', 4, '8–10'], ['seated-db-press', 3, '8–10'], ['lat-pulldown', 3, '10–12'], ['cable-fly', 3, '12–15'], ['curl-pushdown', 3, '12']],
      home: [['db-floor-press', 4, '8–12'], ['db-row', 4, '10–12'], ['seated-db-press', 3, '8–10'], ['band-pulldown', 3, '12–15'], ['db-floor-fly', 3, '12–15'], ['curl-band-pushdown', 3, '12']] },
    { title: 'Lower body B',
      gym: [['deadlift', 3, '5'], ['split-squat', 3, '8–10 each leg'], ['leg-extension', 3, '12–15'], ['leg-curl', 3, '10–12'], ['calf-raise', 3, '12–15'], ['knee-raise', 3, '10–12']],
      home: [['db-sumo-deadlift', 3, '10–12'], ['split-squat', 3, '8–10 each leg'], ['step-up', 3, '10 each leg'], ['hip-thrust', 3, '12–15'], ['single-leg-calf-raise', 3, '12 each leg'], ['dead-bug', 3, '10 each side']] },
    { title: 'Upper body B',
      gym: [['incline-db-press', 4, '8–10'], ['one-arm-db-row', 4, '8–10 each arm'], ['pull-up', 3, '6–10'], ['lateral-raise', 3, '12–15'], ['face-pull', 3, '15'], ['hammer-overhead', 3, '12']],
      home: [['push-up', 4, '8–15'], ['one-arm-db-row', 4, '10–12 each arm'], ['band-row', 3, '12–15'], ['lateral-raise', 3, '12–15'], ['band-face-pull', 3, '15'], ['hammer-overhead', 3, '12']] },
  ],
};
