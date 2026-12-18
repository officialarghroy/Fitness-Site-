/* ENGINE: strong and fit at the same time. 3 strength + 2 conditioning sessions. Fitness tests in weeks 1, 6 and 12. */
const TESTS = [1, 6, 12];
const intervals = (week, isDeload) => {
  if (TESTS.includes(week)) return 'Fitness test: warm up for 5 minutes, then cover as much distance as you can in 12 minutes. Write down your distance below and compare it in weeks 6 and 12.';
  if (isDeload) return '20 minutes at an easy pace.';
  if (week <= 3) return 'Warm up 5 minutes, then 6 rounds of 1 minute hard and 2 minutes easy. Cool down 5 minutes.';
  if (week <= 7) return 'Warm up 5 minutes, then 8 rounds of 1 minute hard and 90 seconds easy. Cool down 5 minutes.';
  return 'Warm up 5 minutes, then 6 rounds of 2 minutes hard and 2 minutes easy. Cool down 5 minutes.';
};
const steady = (week, isDeload) => {
  const mins = isDeload ? 15 : week <= 3 ? 20 : week <= 7 ? 25 : 30;
  return `${mins} minutes at an easy, steady pace: you should still be able to talk in full sentences.`;
};

export default {
  id: 'engine',
  name: 'ENGINE',
  goal: 'Strong and fit at the same time',
  nutrition: 'maintain',
  schedule: '5 sessions a week, for example strength on Monday, Wednesday and Friday, conditioning on Tuesday and Saturday.',
  deloads: [4, 8],
  cardioNote: 'Conditioning: run, row or bike, your choice. At home, run or walk briskly outside, or use any bike or rower you have.',
  days: [
    { title: 'Strength A',
      gym: [['back-squat', 3, '5–6'], ['bench-press', 3, '6–8'], ['chest-supported-row', 3, '8–10'], ['rdl', 3, '8–10'], ['plank', 3, '30–45 s']],
      home: [['goblet-squat', 3, '8–12'], ['db-floor-press', 3, '8–12'], ['db-row', 3, '10–12'], ['db-rdl', 3, '10–12'], ['plank', 3, '30–45 s']] },
    { title: 'Conditioning: intervals', cardio: intervals, logLabel: 'Distance or notes' },
    { title: 'Strength B',
      gym: [['deadlift', 3, '5'], ['seated-db-press', 3, '8–10'], ['pull-up', 3, '6–10'], ['split-squat', 3, '8 each leg'], ['side-plank', 3, '20–30 s each side']],
      home: [['db-sumo-deadlift', 3, '10–12'], ['seated-db-press', 3, '8–10'], ['band-pulldown', 3, '12–15'], ['split-squat', 3, '8 each leg'], ['side-plank', 3, '20–30 s each side']] },
    { title: 'Conditioning: steady', cardio: steady, logLabel: 'Distance or notes' },
    { title: 'Strength C',
      gym: [['goblet-squat', 3, '10–12'], ['incline-db-press', 3, '8–10'], ['one-arm-db-row', 3, '10 each arm'], ['hip-thrust', 3, '10–12'], ['farmer-carry', 3, '40 m']],
      home: [['step-up', 3, '10 each leg'], ['push-up', 3, '8–15'], ['one-arm-db-row', 3, '10 each arm'], ['hip-thrust', 3, '10–12'], ['farmer-carry', 3, '40 steps']] },
  ],
};
