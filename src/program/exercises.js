/* Written how-to for every exercise in the programs: what it is and how to do it well. */
export const EXERCISES = {
  /* ---------- legs and hips ---------- */
  'back-squat': { name: 'Back squat', steps: [
    'Set the bar in a rack at chest height. Step under it so it rests across your upper back, not your neck.',
    'Stand with feet about shoulder-width apart, toes turned out slightly. Brace your stomach.',
    'Sit down and back until your thighs are at least parallel to the floor, keeping your chest up and knees in line with your toes.',
    'Drive up through your whole foot to standing. Use the safety bars set just below your lowest point.',
  ] },
  'goblet-squat': { name: 'Goblet squat', steps: [
    'Hold one dumbbell upright against your chest with both hands.',
    'Stand with feet a little wider than hip-width, toes turned out slightly.',
    'Sit down between your heels, keeping your chest up and elbows inside your knees.',
    'Push through your whole foot to stand back up.',
  ] },
  'rdl': { name: 'Romanian deadlift', steps: [
    'Stand holding a barbell at hip height, hands just outside your thighs.',
    'With a slight bend in your knees, push your hips back and slide the bar down your thighs.',
    'Stop when you feel a strong stretch in your hamstrings, usually just below the knee. Keep your back flat.',
    'Squeeze your glutes to bring your hips forward and stand tall.',
  ] },
  'db-rdl': { name: 'Dumbbell Romanian deadlift', steps: [
    'Stand holding a dumbbell in each hand in front of your thighs.',
    'Keep a slight bend in your knees and push your hips back, sliding the dumbbells down your legs.',
    'Stop at a strong hamstring stretch with your back flat.',
    'Drive your hips forward to stand tall.',
  ] },
  'deadlift': { name: 'Deadlift', steps: [
    'Stand with the bar over the middle of your feet, feet hip-width apart.',
    'Hinge down and grip the bar just outside your legs. Pull your shoulders back and your chest up so your back is flat.',
    'Push the floor away and stand up, keeping the bar close to your legs.',
    'Lower it the same way, hips back first. Reset before each rep.',
  ] },
  'db-sumo-deadlift': { name: 'Dumbbell sumo deadlift', steps: [
    'Stand with feet wide and toes turned out, one dumbbell held by one end between your legs.',
    'Push your hips back and bend your knees to lower the dumbbell toward the floor, chest up and back flat.',
    'Push through your heels and stand tall, squeezing your glutes.',
  ] },
  'leg-press': { name: 'Leg press', steps: [
    'Sit with your back flat on the pad and feet hip-width on the platform.',
    'Release the safety handles and lower the platform until your knees are bent to about 90 degrees.',
    'Press back up without locking your knees hard.',
  ] },
  'reverse-lunge': { name: 'Dumbbell reverse lunge', steps: [
    'Stand holding a dumbbell in each hand.',
    'Step one foot back and lower until your back knee nearly touches the floor.',
    'Push through your front foot to return. Do all reps on one side, then switch.',
  ] },
  'walking-lunge': { name: 'Walking lunge', steps: [
    'Hold a dumbbell in each hand (or none at first).',
    'Step forward and lower until your back knee nearly touches the floor, front knee over your foot.',
    'Push through your front foot and step straight into the next lunge. Count each leg as one rep.',
  ] },
  'split-squat': { name: 'Bulgarian split squat', steps: [
    'Stand a big step in front of a bench or sturdy chair and rest the top of your back foot on it.',
    'Holding dumbbells at your sides, lower straight down until your front thigh is about parallel to the floor.',
    'Push through your front foot to stand. Do all reps on one side, then switch.',
  ] },
  'step-up': { name: 'Dumbbell step-up', steps: [
    'Stand facing a sturdy box, bench or step at about knee height, a dumbbell in each hand.',
    'Place one whole foot on it and stand up through that leg without pushing off the back foot.',
    'Step down slowly. Do all reps on one side, then switch.',
  ] },
  'leg-curl': { name: 'Leg curl (machine)', steps: [
    'Set the pad so it sits just above your heels.',
    'Curl your heels toward your glutes, pause, then lower slowly.',
    'Keep your hips down on the pad the whole time.',
  ] },
  'leg-extension': { name: 'Leg extension (machine)', steps: [
    'Sit with the pad on your lower shins and your knees in line with the machine’s pivot.',
    'Straighten your legs, squeeze your thighs for a moment, then lower slowly.',
  ] },
  'hip-thrust': { name: 'Dumbbell hip thrust', steps: [
    'Sit on the floor with your upper back against a bench or sofa and a dumbbell across your hips.',
    'Plant your feet hip-width apart and drive your hips up until your body is straight from shoulders to knees.',
    'Squeeze your glutes at the top, then lower with control.',
  ] },
  'calf-raise': { name: 'Standing calf raise', steps: [
    'Stand on the edge of a step or calf machine with your heels hanging off.',
    'Rise as high as you can onto your toes, pause, then lower until you feel a stretch.',
  ] },
  'single-leg-calf-raise': { name: 'Single-leg calf raise', steps: [
    'Stand on one foot on the edge of a step, holding a dumbbell on the same side and a wall for balance.',
    'Rise onto your toes, pause, then lower slowly into a stretch. Do all reps, then switch.',
  ] },

  /* ---------- push ---------- */
  'bench-press': { name: 'Bench press', steps: [
    'Lie on the bench with your eyes under the bar and feet flat on the floor.',
    'Grip a little wider than shoulder-width, pull your shoulder blades together and unrack.',
    'Lower the bar to your lower chest with elbows at about 45 degrees from your body.',
    'Press back up. Use a spotter or safety arms on heavy sets.',
  ] },
  'db-floor-press': { name: 'Dumbbell floor press', steps: [
    'Lie on the floor with knees bent, a dumbbell in each hand above your chest.',
    'Lower until your upper arms touch the floor, elbows at about 45 degrees.',
    'Press back up until your arms are straight.',
  ] },
  'incline-db-press': { name: 'Incline dumbbell press', steps: [
    'Set a bench to a low incline (about 30 degrees) and lie back with a dumbbell in each hand.',
    'Lower the dumbbells to the sides of your upper chest.',
    'Press up and slightly together until your arms are straight.',
  ] },
  'push-up': { name: 'Push-up', steps: [
    'Place hands just wider than your shoulders, body in a straight line from head to heels.',
    'Lower your chest to just above the floor, elbows at about 45 degrees.',
    'Push back up. Too hard? Put your hands on a bench or sofa. Too easy? Slow down the lowering.',
  ] },
  'seated-db-press': { name: 'Seated dumbbell shoulder press', steps: [
    'Sit on a bench or chair with back support, a dumbbell in each hand at shoulder height.',
    'Press straight up until your arms are straight, without arching your lower back.',
    'Lower back to shoulder height with control.',
  ] },
  'cable-fly': { name: 'Cable fly', steps: [
    'Set both pulleys at chest height and stand in the middle with a slight forward lean.',
    'With a soft bend in your elbows, bring your hands together in front of your chest.',
    'Open back out slowly until you feel a stretch across your chest.',
  ] },
  'db-floor-fly': { name: 'Dumbbell floor fly', steps: [
    'Lie on the floor with knees bent, light dumbbells above your chest, palms facing each other.',
    'With a soft bend in your elbows, open your arms until your upper arms touch the floor.',
    'Bring the dumbbells back together over your chest.',
  ] },
  'lateral-raise': { name: 'Lateral raise', steps: [
    'Stand holding light dumbbells at your sides.',
    'Raise your arms out to the sides to shoulder height, leading with your elbows.',
    'Lower slowly. Use a weight you can control without swinging.',
  ] },

  /* ---------- pull ---------- */
  'chest-supported-row': { name: 'Chest-supported row', steps: [
    'Lie face down on an incline bench (or use a chest-supported row machine), a dumbbell in each hand.',
    'Pull your elbows back toward your hips, squeezing your shoulder blades together.',
    'Lower until your arms are straight.',
  ] },
  'db-row': { name: 'Bent-over dumbbell row', steps: [
    'Hold a dumbbell in each hand, hinge at the hips until your back is at about 45 degrees, back flat.',
    'Pull the dumbbells toward your hips, squeezing your shoulder blades together.',
    'Lower until your arms are straight.',
  ] },
  'one-arm-db-row': { name: 'One-arm dumbbell row', steps: [
    'Put one hand and the same-side knee on a bench (or one hand on a chair), back flat.',
    'Pull the dumbbell toward your hip, elbow close to your body.',
    'Lower until your arm is straight. Do all reps, then switch sides.',
  ] },
  'cable-row': { name: 'Seated cable row', steps: [
    'Sit with feet on the platform, knees soft, holding the handle with arms straight.',
    'Sit tall and pull the handle to your lower ribs, squeezing your shoulder blades together.',
    'Let your arms straighten slowly without rounding forward.',
  ] },
  'band-row': { name: 'Band row', steps: [
    'Anchor a band at chest height (door anchor or a sturdy post) and hold an end in each hand.',
    'Step back until the band is tight, stand tall and pull your hands to your lower ribs.',
    'Return slowly until your arms are straight.',
  ] },
  'lat-pulldown': { name: 'Lat pulldown', steps: [
    'Sit with your thighs under the pad and grip the bar a little wider than shoulder-width.',
    'Pull the bar to your upper chest, driving your elbows down toward your ribs.',
    'Let the bar rise slowly until your arms are straight.',
  ] },
  'band-pulldown': { name: 'Band lat pulldown', steps: [
    'Anchor a band high (top of a door or a beam) and kneel facing it, an end in each hand.',
    'Pull your elbows down toward your ribs until your hands reach your shoulders.',
    'Return slowly until your arms are straight overhead.',
  ] },
  'pull-up': { name: 'Pull-up (assisted if needed)', steps: [
    'Hang from the bar with hands just wider than your shoulders. Use the assisted machine or a band if you can’t yet do the reps.',
    'Pull until your chin is over the bar, driving your elbows down.',
    'Lower all the way down with control.',
  ] },
  'face-pull': { name: 'Face pull (cable)', steps: [
    'Set a rope on a cable at head height and hold an end in each hand, thumbs toward you.',
    'Pull the rope toward your face, splitting the ends apart and pulling your elbows high and back.',
    'Return slowly.',
  ] },
  'band-face-pull': { name: 'Band face pull', steps: [
    'Anchor a band at head height and hold an end in each hand.',
    'Pull toward your face with elbows high, spreading your hands apart.',
    'Return slowly.',
  ] },
  'band-pull-apart': { name: 'Band pull-apart', steps: [
    'Hold a band at shoulder height in front of you, hands shoulder-width apart.',
    'Pull the band apart until it touches your chest, squeezing your shoulder blades together.',
    'Return slowly.',
  ] },

  /* ---------- arms ---------- */
  'curl-pushdown': { name: 'Biceps curl + triceps pushdown', steps: [
    'Do these as a pair: one set of curls, then one set of pushdowns, then rest.',
    'Curl: hold dumbbells at your sides, palms forward, and curl them up without swinging. Lower slowly.',
    'Pushdown: at a high cable, hold the rope with elbows pinned to your sides and push down until your arms are straight.',
  ] },
  'curl-band-pushdown': { name: 'Dumbbell curl + band pushdown', steps: [
    'Do these as a pair: one set of curls, then one set of pushdowns, then rest.',
    'Curl: hold dumbbells at your sides, palms forward, and curl them up without swinging. Lower slowly.',
    'Pushdown: anchor a band high, hold it with elbows pinned to your sides and push down until your arms are straight.',
  ] },
  'hammer-overhead': { name: 'Hammer curl + overhead triceps extension', steps: [
    'Do these as a pair: one set of each, then rest.',
    'Hammer curl: palms facing each other, curl the dumbbells up without swinging.',
    'Overhead extension: hold one dumbbell with both hands overhead, lower it behind your head by bending your elbows, then straighten.',
  ] },

  /* ---------- core and carries ---------- */
  'plank': { name: 'Plank', steps: [
    'Rest on your forearms and toes, elbows under your shoulders.',
    'Keep a straight line from head to heels: squeeze your glutes and brace your stomach.',
    'Hold for the time given. Drop to your knees if your hips start to sag.',
  ] },
  'side-plank': { name: 'Side plank', steps: [
    'Lie on your side and rest on one forearm, elbow under your shoulder, feet stacked.',
    'Lift your hips so your body is straight. Hold for the time given, then switch sides.',
  ] },
  'dead-bug': { name: 'Dead bug', steps: [
    'Lie on your back with arms pointing at the ceiling and knees bent at 90 degrees over your hips.',
    'Press your lower back into the floor, then slowly lower one arm and the opposite leg toward the floor.',
    'Return and switch sides. Count each side as one rep.',
  ] },
  'knee-raise': { name: 'Hanging knee raise', steps: [
    'Hang from a bar (or use a captain’s chair) with your body still.',
    'Raise your knees toward your chest, curling your hips up slightly.',
    'Lower slowly without swinging.',
  ] },
  'farmer-carry': { name: 'Farmer carry', steps: [
    'Pick up a heavy dumbbell in each hand.',
    'Stand tall and walk with short, steady steps for the distance or time given.',
    'Set the weights down with a flat back.',
  ] },
};
