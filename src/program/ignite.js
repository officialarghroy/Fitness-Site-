/* IGNITE: lose fat, keep your muscle. 4 strength sessions with short cardio finishers, plus a weekly step goal. */
const finisher = (week, isDeload, version) => {
  const how = version === 'gym' ? 'on a bike or rower' : 'marching on the spot with high knees, or fast step-ups on a stair';
  if (isDeload) return `Finisher: 10 minutes easy ${how}.`;
  const mins = week <= 3 ? 6 : week <= 7 ? 8 : 10;
  return `Finisher: ${mins} minutes ${how}: 30 seconds hard, 30 seconds easy.`;
};

export default {
  id: 'ignite',
  name: 'IGNITE',
  goal: 'Lose fat, keep your muscle',
  nutrition: 'fatloss',
  schedule: '4 sessions a week, for example Monday, Tuesday, Thursday and Friday. Walk on the other days to hit your step goal.',
  deloads: [4, 8],
  weekNote: (week) => `Step goal this week: ${(Math.min(6000 + 500 * (week - 1), 10000)).toLocaleString('en-US')} steps a day on average.`,
  days: [
    { title: 'Lower body A', extra: finisher,
      gym: [['back-squat', 3, '8–10'], ['rdl', 3, '10–12'], ['walking-lunge', 3, '10 each leg'], ['leg-curl', 3, '12–15'], ['plank', 3, '30–45 s']],
      home: [['goblet-squat', 3, '10–12'], ['db-rdl', 3, '10–12'], ['walking-lunge', 3, '10 each leg'], ['hip-thrust', 3, '12–15'], ['plank', 3, '30–45 s']] },
    { title: 'Upper body A', extra: finisher,
      gym: [['bench-press', 3, '8–10'], ['lat-pulldown', 3, '10–12'], ['seated-db-press', 3, '10–12'], ['cable-row', 3, '10–12'], ['curl-pushdown', 2, '12–15']],
      home: [['db-floor-press', 3, '10–12'], ['band-pulldown', 3, '12–15'], ['seated-db-press', 3, '10–12'], ['db-row', 3, '10–12'], ['curl-band-pushdown', 2, '12–15']] },
    { title: 'Lower body B', extra: finisher,
      gym: [['deadlift', 3, '6–8'], ['split-squat', 3, '10 each leg'], ['leg-press', 3, '12–15'], ['calf-raise', 3, '12–15'], ['dead-bug', 3, '10 each side']],
      home: [['db-sumo-deadlift', 3, '10–12'], ['split-squat', 3, '10 each leg'], ['step-up', 3, '10 each leg'], ['single-leg-calf-raise', 3, '12 each leg'], ['dead-bug', 3, '10 each side']] },
    { title: 'Upper body B', extra: finisher,
      gym: [['incline-db-press', 3, '10–12'], ['one-arm-db-row', 3, '10–12 each arm'], ['lateral-raise', 3, '12–15'], ['face-pull', 3, '15'], ['farmer-carry', 3, '40 m']],
      home: [['push-up', 3, '8–15'], ['one-arm-db-row', 3, '10–12 each arm'], ['lateral-raise', 3, '12–15'], ['band-face-pull', 3, '15'], ['farmer-carry', 3, '40 steps']] },
  ],
};
