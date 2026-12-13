/* Home Reps — exercise library (30 exercises across 7 movement categories)
 *
 * Fixed data (not stored). Each exercise has its category, rep range, How To text,
 * level notes and two stick-figure poses (start / end) that crossfade in a loop.
 *
 * Pose format (side view, viewBox 0 -6 120 100, floor at y = 90):
 *   h: head centre, n: neck/shoulder, p: hip,
 *   l1/l2: [knee, ankle], a1/a2: [elbow, wrist],
 *   db: [[x, y, angle°], …] dumbbells, band: [[x, y], …] band line, x: extra props (chair)
 */
(function () {
  'use strict';

  var STAND = { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[61, 70], [61, 89]], l2: [[59, 70], [59, 89]] };
  function pose(base, extra) { var o = {}, k; for (k in base) o[k] = base[k]; for (k in extra) o[k] = extra[k]; return o; }
  var CHAIR = [[[68, 62], [96, 62]], [[70, 62], [70, 90]], [[94, 62], [94, 90]], [[94, 62], [94, 36]]];
  var CHAIR_L = [[[20, 62], [48, 62]], [[22, 62], [22, 90]], [[46, 62], [46, 90]], [[22, 62], [22, 36]]];

  var CATS = {
    legs: 'Legs (Quads)',
    hinge: 'Hinge & Glutes',
    push: 'Chest (Push)',
    pull: 'Back (Pull)',
    shoulders: 'Shoulders',
    arms: 'Arms',
    core: 'Core'
  };

  var EX = {
    /* ==================== LEGS (QUADS) ==================== */
    goblet_squat: {
      cat: 'legs',
      name: 'Goblet Squat', sets: 3, min: 12, max: 15,
      muscles: ['Quads', 'Glutes', 'Core'],
      steps: ['Hold one dumbbell upright against your chest, feet shoulder-width apart.',
        'Sit your hips back and down until your thighs are level with the floor.',
        'Push through your whole foot to stand up tall.'],
      avoid: 'Knees caving in. Push them out over your toes.',
      easier: 'Squat to the chair: sit down lightly, then stand up.',
      pauseAt: 'the bottom', band: 'Stand on the band and hook the loop behind your shoulders.',
      poses: [
        pose(STAND, { a1: [[66, 36], [64, 30]], a2: [[64, 36], [62, 30]], db: [[65, 30, 90]] }),
        { h: [58, 34], n: [56, 43], p: [46, 66], l1: [[66, 64], [64, 89]], l2: [[64, 66], [62, 89]],
          a1: [[62, 54], [63, 47]], a2: [[60, 54], [61, 47]], db: [[64, 47, 90]] }
      ],
      arrow: [88, 30, 88, 60]
    },
    reverse_lunge: {
      cat: 'legs',
      name: 'Dumbbell Reverse Lunge', sets: 3, min: 8, max: 12, perSide: 'leg',
      muscles: ['Quads', 'Glutes', 'Balance'],
      steps: ['Stand tall, a dumbbell in each hand at your sides.',
        'Step one foot back and lower until both knees are at about 90°.',
        'Push through the front heel to stand up. Alternate legs.'],
      avoid: 'Front knee caving in. Keep it over your middle toes.',
      easier: 'No weights, and hold the chair for balance.',
      pauseAt: 'the bottom', band: 'Stand on the band with your front foot and hold it with the dumbbells.',
      poses: [
        pose(STAND, { a1: [[60, 38], [60, 51]], a2: [[60, 38], [60, 51]], db: [[60, 53, 0]] }),
        { h: [58, 27], n: [58, 37], p: [56, 63], l1: [[72, 66], [72, 89]], l2: [[48, 84], [36, 88]],
          a1: [[58, 50], [58, 62]], a2: [[58, 50], [58, 62]], db: [[58, 64, 0]] }
      ],
      arrow: [92, 34, 92, 58]
    },
    bulgarian_split_squat: {
      cat: 'legs',
      name: 'Bulgarian Split Squat', sets: 3, min: 8, max: 12, perSide: 'leg',
      muscles: ['Quads', 'Glutes', 'Balance'],
      steps: ['Stand two feet in front of the chair, one dumbbell in each hand (or one at chest).',
        'Rest the top of your back foot on the chair seat and lower straight down.',
        'Drive through your front heel to stand. Finish all reps, then switch legs.'],
      avoid: 'Leaning too far forward or letting the front knee cave in.',
      easier: 'Do it with bodyweight first, or hold just one dumbbell.',
      pauseAt: 'the bottom', band: 'Stand on the band with your front foot and loop it behind your shoulders.',
      poses: [
        { h: [64, 16], n: [64, 26], p: [62, 52], l1: [[70, 70], [72, 89]], l2: [[48, 66], [36, 61]],
          a1: [[64, 39], [64, 52]], a2: [[62, 39], [62, 52]], db: [[64, 54, 0]], x: CHAIR_L },
        { h: [66, 30], n: [66, 40], p: [62, 66], l1: [[78, 67], [74, 89]], l2: [[48, 76], [36, 61]],
          a1: [[66, 53], [66, 66]], a2: [[64, 53], [64, 66]], db: [[66, 68, 0]], x: CHAIR_L }
      ],
      arrow: [94, 32, 94, 58]
    },
    sumo_squat: {
      cat: 'legs',
      name: 'Dumbbell Sumo Squat', sets: 3, min: 12, max: 16,
      muscles: ['Inner thighs', 'Glutes', 'Quads'],
      steps: ['Stand wide with toes pointed out 45°, holding one dumbbell hanging straight down between your legs.',
        'Keep your chest tall and drop your hips straight down until thighs are parallel.',
        'Squeeze your glutes as you push through your heels to stand.'],
      avoid: 'Rounding your back to let the dumbbell touch the floor.',
      easier: 'Go down only halfway, or do it without weight.',
      pauseAt: 'the bottom', band: 'Loop the band under both feet and hold it with the dumbbell.',
      front: true,
      poses: [
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[47, 70], [42, 89]], l2: [[73, 70], [78, 89]],
          a1: [[56, 39], [58, 54]], a2: [[64, 39], [62, 54]], db: [[60, 56, 90]] },
        { h: [60, 32], n: [60, 41], p: [60, 66], l1: [[41, 67], [42, 89]], l2: [[79, 67], [78, 89]],
          a1: [[56, 55], [58, 70]], a2: [[64, 55], [62, 70]], db: [[60, 72, 90]] }
      ],
      arrow: [96, 30, 96, 58]
    },
    chair_step_up: {
      cat: 'legs',
      name: 'Chair Step-Up', sets: 3, min: 8, max: 12, perSide: 'leg',
      muscles: ['Quads', 'Glutes', 'Core'],
      steps: ['Place a sturdy chair against a wall. Hold dumbbells at your sides and place one full foot on the seat.',
        'Drive through the top heel to stand tall on the chair without pushing off the back foot.',
        'Lower back down slowly with control. Finish all reps, then switch legs.'],
      avoid: 'Bouncing off your bottom foot. Make the top leg do the work.',
      easier: 'Do it with bodyweight only.',
      pauseAt: 'the top (standing tall)', band: 'Loop the band under the top foot and hold it with the dumbbells.',
      poses: [
        { h: [50, 20], n: [52, 30], p: [50, 54], l1: [[66, 52], [74, 61]], l2: [[48, 72], [46, 89]],
          a1: [[52, 43], [52, 55]], a2: [[50, 43], [50, 55]], db: [[52, 57, 0]], x: CHAIR },
        { h: [76, 4], n: [76, 13], p: [76, 36], l1: [[76, 49], [76, 61]], l2: [[72, 49], [70, 60]],
          a1: [[76, 26], [76, 38]], a2: [[74, 26], [74, 38]], db: [[76, 40, 0]], x: CHAIR }
      ],
      arrow: [34, 54, 34, 24]
    },

    /* ==================== HINGE & GLUTES ==================== */
    rdl: {
      cat: 'hinge',
      name: 'Dumbbell Romanian Deadlift', sets: 3, min: 12, max: 15,
      muscles: ['Hamstrings', 'Glutes', 'Lower back'],
      steps: ['Stand tall, a dumbbell in each hand in front of your thighs.',
        'Push your hips back and slide the dumbbells down your legs, knees soft.',
        'Stop when you feel a stretch in your hamstrings, then drive your hips forward.'],
      avoid: 'Rounding your back. Keep it flat and your chest proud.',
      easier: 'Go down only to knee height, or do it without weights.',
      pauseAt: 'the bottom (the stretch)', band: 'Stand on the band and hold it together with the dumbbells.',
      poses: [
        pose(STAND, { a1: [[61, 38], [62, 51]], a2: [[60, 38], [61, 51]], db: [[62, 53, 0]] }),
        { h: [84, 36], n: [76, 40], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[76, 53], [75, 66]], a2: [[75, 53], [74, 66]], db: [[75, 68, 0]] }
      ],
      arrow: [100, 40, 100, 66]
    },
    glute_bridge: {
      cat: 'hinge',
      name: 'Weighted Glute Bridge', sets: 3, min: 12, max: 18,
      muscles: ['Glutes', 'Hamstrings', 'Core'],
      steps: ['Lie on your back, knees bent, feet flat. Rest one dumbbell across your hips and hold it steady.',
        'Drive through your heels to lift your hips until knees, hips and shoulders form a straight line.',
        'Squeeze your glutes hard at the top, then lower slowly.'],
      avoid: 'Over-arching your lower back at the top. Tuck your ribs slightly.',
      easier: 'Do it without the dumbbell.',
      pauseAt: 'the top (glute squeeze)', band: 'Loop the band around your thighs just above your knees and push knees out.',
      poses: [
        { h: [18, 82], n: [27, 85], p: [52, 86], l1: [[68, 69], [78, 88]], l2: [[68, 69], [78, 88]],
          a1: [[40, 86], [52, 82]], a2: [[40, 86], [52, 82]], db: [[52, 80, 0]] },
        { h: [18, 82], n: [27, 85], p: [54, 66], l1: [[70, 64], [78, 88]], l2: [[70, 64], [78, 88]],
          a1: [[40, 76], [54, 64]], a2: [[40, 76], [54, 64]], db: [[54, 61, 0]] }
      ],
      arrow: [54, 54, 54, 34]
    },
    single_leg_rdl: {
      cat: 'hinge',
      name: 'Single-Leg RDL', sets: 3, min: 8, max: 12, perSide: 'leg',
      muscles: ['Hamstrings', 'Glutes', 'Balance'],
      steps: ['Hold one dumbbell in the opposite hand to your standing leg (keep the other hand near a chair for balance if needed).',
        'Hinge at the hips and extend the free leg straight back, keeping your back flat.',
        'Squeeze your glute to stand back up tall. Finish all reps, then switch legs.'],
      avoid: 'Opening your hips to the side. Keep both hip bones pointing at the floor.',
      easier: 'Keep your back toes lightly resting on the floor behind you (kickstand stance).',
      pauseAt: 'the bottom (parallel to floor)', band: 'Stand on the band with your front foot and hold it with the dumbbell.',
      poses: [
        pose(STAND, { a1: [[61, 38], [62, 51]], a2: [[59, 38], [58, 51]], db: [[62, 53, 0]] }),
        { h: [88, 42], n: [79, 45], p: [54, 50], l1: [[56, 70], [56, 89]], l2: [[36, 49], [18, 48]],
          a1: [[79, 59], [78, 72]], a2: [[76, 56], [74, 65]], db: [[78, 74, 0]] }
      ],
      arrow: [98, 48, 98, 72]
    },
    band_good_morning: {
      cat: 'hinge',
      name: 'Band Good Morning', sets: 3, min: 12, max: 18,
      muscles: ['Hamstrings', 'Glutes', 'Lower back'],
      steps: ['Stand on the band with feet shoulder-width apart and loop the other end behind your shoulders.',
        'Keep your knees soft and back flat as you push your hips back until your torso is near parallel.',
        'Drive your hips forward to stand tall and squeeze your glutes.'],
      avoid: 'Pulling on your neck. Rest the band across your upper back/shoulders, not your neck.',
      easier: 'Stand with feet closer together for less band tension.',
      pauseAt: 'the bottom', level4: 'Stand wider on the band and pause 2 s at the bottom.',
      poses: [
        pose(STAND, { a1: [[66, 31], [63, 27]], a2: [[64, 31], [61, 27]], band: [[60, 27], [60, 89]] }),
        { h: [86, 38], n: [77, 42], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[80, 48], [77, 44]], a2: [[78, 48], [75, 44]], band: [[77, 44], [56, 89]] }
      ],
      arrow: [96, 26, 96, 50]
    },

    /* ==================== CHEST (PUSH) ==================== */
    push_up: {
      cat: 'push',
      name: 'Push-up', sets: 3, min: 8, max: 15,
      muscles: ['Chest', 'Shoulders', 'Triceps'],
      steps: ['Hands under your shoulders, body straight from head to heels.',
        'Lower your chest to a fist above the floor, elbows at about 45°.',
        'Push the floor away until your arms are straight.'],
      avoid: 'Hips sagging. Squeeze your glutes and brace your stomach.',
      easier: 'Hands on the edge of the chair (incline push-up), or knees on the floor.',
      pauseAt: 'the bottom', band: 'Band across your upper back, ends pinned under your hands.',
      poses: [
        { h: [90, 61], n: [82, 66], p: [54, 74], l1: [[38, 80], [20, 87]], l2: [[38, 80], [20, 87]],
          a1: [[82, 77], [82, 88]], a2: [[82, 77], [82, 88]] },
        { h: [91, 75], n: [82, 79], p: [54, 81], l1: [[38, 84], [20, 87]], l2: [[38, 84], [20, 87]],
          a1: [[72, 77], [80, 88]], a2: [[72, 77], [80, 88]] }
      ],
      arrow: [104, 56, 104, 78]
    },
    floor_press: {
      cat: 'push',
      name: 'Dumbbell Floor Press', sets: 3, min: 10, max: 15,
      muscles: ['Chest', 'Triceps', 'Front shoulders'],
      steps: ['Lie on your back, knees bent, a dumbbell in each hand above your chest.',
        'Lower until your upper arms touch the floor, elbows at about 45°.',
        'Press straight up until your arms are straight.'],
      avoid: 'Bouncing your elbows off the floor. Touch down lightly.',
      easier: 'Press one arm at a time.',
      pauseAt: 'the bottom (elbows on the floor)', band: 'Band across your upper back, ends held with the dumbbells.',
      poses: [
        { h: [19, 82], n: [28, 84], p: [56, 85], l1: [[72, 70], [86, 88]], l2: [[72, 70], [86, 88]],
          a1: [[30, 72], [30, 60]], a2: [[30, 72], [30, 60]], db: [[30, 58, 0]] },
        { h: [19, 82], n: [28, 84], p: [56, 85], l1: [[72, 70], [86, 88]], l2: [[72, 70], [86, 88]],
          a1: [[40, 87], [40, 75]], a2: [[40, 87], [40, 75]], db: [[40, 73, 0]] }
      ],
      arrow: [52, 74, 52, 54]
    },
    decline_push_up: {
      cat: 'push',
      name: 'Decline Push-up', sets: 3, min: 8, max: 14,
      muscles: ['Upper chest', 'Shoulders', 'Triceps'],
      steps: ['Place your toes on the edge of the chair and hands on the floor under your shoulders.',
        'Keep your body straight and lower your chest toward the floor, elbows at 45°.',
        'Press back up until your arms are straight.'],
      avoid: 'Letting your lower back dip. Brace your core tightly.',
      easier: 'Regular push-up on the floor, or hands on the chair.',
      pauseAt: 'the bottom', band: 'Band across your upper back, ends pinned under your hands.',
      poses: [
        { h: [94, 65], n: [86, 68], p: [58, 63], l1: [[44, 61], [32, 61]], l2: [[44, 61], [32, 61]],
          a1: [[86, 78], [86, 88]], a2: [[86, 78], [86, 88]], x: CHAIR_L },
        { h: [94, 78], n: [86, 80], p: [60, 71], l1: [[46, 66], [32, 61]], l2: [[46, 66], [32, 61]],
          a1: [[76, 78], [84, 88]], a2: [[76, 78], [84, 88]], x: CHAIR_L }
      ],
      arrow: [106, 62, 106, 82]
    },
    squeeze_press: {
      cat: 'push',
      name: 'Dumbbell Squeeze Press', sets: 3, min: 10, max: 15,
      muscles: ['Inner chest', 'Triceps', 'Shoulders'],
      steps: ['Lie on your back, knees bent. Press both dumbbells firmly together over your chest, palms facing each other.',
        'Keep pushing them together as you lower them to touch your chest.',
        'Press straight back up while maintaining the inward squeeze.'],
      avoid: 'Letting the dumbbells drift apart. Keep constant pressure inward.',
      easier: 'Use a single dumbbell held with both hands.',
      pauseAt: 'the bottom (on your chest)', band: 'Band across your upper back, ends held with the dumbbells.',
      poses: [
        { h: [19, 82], n: [28, 84], p: [56, 85], l1: [[72, 70], [86, 88]], l2: [[72, 70], [86, 88]],
          a1: [[33, 72], [33, 60]], a2: [[31, 72], [31, 60]], db: [[32, 58, 90]] },
        { h: [19, 82], n: [28, 84], p: [56, 85], l1: [[72, 70], [86, 88]], l2: [[72, 70], [86, 88]],
          a1: [[41, 86], [33, 76]], a2: [[39, 86], [31, 76]], db: [[32, 74, 90]] }
      ],
      arrow: [48, 76, 48, 56]
    },
    floor_fly: {
      cat: 'push',
      name: 'Dumbbell Floor Fly', sets: 3, min: 10, max: 15,
      muscles: ['Chest', 'Front shoulders'],
      steps: ['Lie on your back, knees bent, dumbbells above your chest with palms facing in and a slight bend in elbows.',
        'Open your arms wide in an arc until the backs of your upper arms lightly touch the floor.',
        'Squeeze your chest to bring the dumbbells back together above you.'],
      avoid: 'Bending your elbows into a press. Keep the same slight arm arc.',
      easier: 'Keep elbows bent a bit more to shorten the lever.',
      pauseAt: 'the bottom (arms wide)', band: 'Band across your upper back, ends held with the dumbbells.',
      front: true,
      poses: [
        { h: [60, 44], n: [60, 56], p: [60, 74], l1: [[54, 82], [52, 89]], l2: [[66, 82], [68, 89]],
          a1: [[52, 46], [56, 36]], a2: [[68, 46], [64, 36]], db: [[55, 34, 90], [65, 34, 90]] },
        { h: [60, 44], n: [60, 56], p: [60, 74], l1: [[54, 82], [52, 89]], l2: [[66, 82], [68, 89]],
          a1: [[44, 60], [30, 58]], a2: [[76, 60], [90, 58]], db: [[28, 58, 90], [92, 58, 90]] }
      ],
      arrow: [34, 46, 50, 32]
    },

    /* ==================== BACK (PULL) ==================== */
    seated_band_row: {
      cat: 'pull',
      name: 'Seated Band Row', sets: 3, min: 12, max: 15,
      muscles: ['Upper back', 'Lats', 'Biceps'],
      steps: ['Sit tall, legs straight, band looped around the soles of your feet.',
        'Pull the band to your stomach, elbows close to your sides.',
        'Squeeze your shoulder blades together, then return slowly.'],
      avoid: 'Leaning back to pull. Keep your chest up and your body still.',
      easier: 'Bend your knees a little so the band is looser.',
      pauseAt: 'the squeeze (hands at your stomach)',
      level4: 'Hold the band shorter (hands closer to your feet) and squeeze for 2 s.',
      poses: [
        { h: [43, 47], n: [43, 57], p: [40, 83], l1: [[60, 83], [82, 86]], l2: [[60, 83], [82, 86]],
          a1: [[56, 63], [70, 68]], a2: [[56, 63], [70, 68]], band: [[70, 68], [88, 86]] },
        { h: [41, 47], n: [42, 57], p: [40, 83], l1: [[60, 83], [82, 86]], l2: [[60, 83], [82, 86]],
          a1: [[30, 64], [44, 66]], a2: [[30, 64], [44, 66]], band: [[44, 66], [88, 86]] }
      ],
      arrow: [102, 56, 82, 56]
    },
    one_arm_row: {
      cat: 'pull',
      name: 'One-arm Dumbbell Row', sets: 3, min: 10, max: 15, perSide: 'arm',
      muscles: ['Lats', 'Upper back', 'Biceps'],
      steps: ['Put one hand and the same-side knee on the chair seat, back flat.',
        'Pull the dumbbell to your hip, elbow close to your body.',
        'Lower until your arm is straight. Do all reps, then switch sides.'],
      avoid: 'Twisting your body. Keep your shoulders square to the floor.',
      easier: 'Stand on the band and row it instead of the dumbbell.',
      pauseAt: 'the top (dumbbell at your hip)', band: 'Stand on the band and hold it together with the dumbbell.',
      poses: [
        { h: [83, 44], n: [75, 48], p: [50, 54], l1: [[46, 72], [44, 89]], l2: [[72, 60], [88, 60]],
          a1: [[78, 55], [80, 61]], a2: [[74, 60], [74, 72]], db: [[74, 74, 0]], x: CHAIR },
        { h: [83, 44], n: [75, 48], p: [50, 54], l1: [[46, 72], [44, 89]], l2: [[72, 60], [88, 60]],
          a1: [[78, 55], [80, 61]], a2: [[62, 40], [65, 53]], db: [[65, 55, 0]], x: CHAIR }
      ],
      arrow: [58, 84, 58, 64]
    },
    bent_over_row: {
      cat: 'pull',
      name: 'Bent-Over Dumbbell Row', sets: 3, min: 10, max: 15,
      muscles: ['Lats', 'Mid back', 'Biceps'],
      steps: ['Hold a dumbbell in each hand, knees soft, and hinge forward at the hips about 45° with a flat back.',
        'Pull both dumbbells toward your hips, driving your elbows back.',
        'Squeeze your shoulder blades, then lower under control.'],
      avoid: 'Rounding your lower back or jerking your torso upward.',
      easier: 'Do One-arm Row supported on the chair instead.',
      pauseAt: 'the top (elbows back)', band: 'Stand on the band and hold it together with the dumbbells.',
      poses: [
        { h: [82, 30], n: [74, 36], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[74, 50], [74, 64]], a2: [[72, 50], [72, 64]], db: [[74, 66, 0]] },
        { h: [82, 30], n: [74, 36], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[60, 32], [65, 46]], a2: [[58, 32], [63, 46]], db: [[65, 48, 0]] }
      ],
      arrow: [92, 64, 92, 42]
    },
    band_pull_apart: {
      cat: 'pull',
      name: 'Band Pull-Apart', sets: 3, min: 15, max: 20,
      muscles: ['Upper back', 'Rear shoulders', 'Posture'],
      steps: ['Stand tall holding a single strand of the band in front of your chest, arms straight, hands shoulder-width apart.',
        'Pull the band apart until your arms open wide and the band touches your chest.',
        'Squeeze your shoulder blades together, then return slowly.'],
      avoid: 'Shrugging your shoulders up toward your ears.',
      easier: 'Hold the band wider apart for lighter tension.',
      pauseAt: 'the squeeze (band at chest)', level4: 'Double up the band or hold hands closer together.',
      front: true,
      poses: [
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[53, 30], [50, 30]], a2: [[67, 30], [70, 30]], band: [[50, 30], [70, 30]] },
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[46, 28], [32, 28]], a2: [[74, 28], [88, 28]], band: [[32, 28], [88, 28]] }
      ],
      arrow: [74, 18, 92, 18]
    },

    /* ==================== SHOULDERS ==================== */
    lateral_raise: {
      cat: 'shoulders',
      name: 'Dumbbell Lateral Raise', sets: 2, min: 12, max: 20, perSide: 'arm',
      muscles: ['Side shoulders'],
      steps: ['Stand tall with one dumbbell in one hand, elbow slightly bent. Hold the chair with the other hand.',
        'Raise the arm out to the side, up to shoulder height.',
        'Lower slowly. Do all reps, then switch arms.'],
      avoid: 'Swinging or shrugging. Lead with the elbow, keep your shoulders down.',
      easier: 'Bend the elbow to 90° (shorter lever), or do it with no weight.',
      pauseAt: 'the top', band: 'Stand on the band and hold it together with the dumbbell.',
      front: true,
      poses: [
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[54, 37], [52, 49]], a2: [[66, 37], [69, 48]], db: [[69, 50, 90]] },
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[54, 37], [52, 49]], a2: [[73, 26], [85, 25]], db: [[86, 25, 90]] }
      ],
      arrow: [98, 50, 98, 26]
    },
    overhead_press: {
      cat: 'shoulders',
      name: 'Dumbbell Overhead Press', sets: 3, min: 8, max: 12,
      muscles: ['Shoulders', 'Triceps', 'Core'],
      steps: ['Stand tall, dumbbells at shoulder height, palms forward.',
        'Brace your stomach and press straight up overhead.',
        'Lower back to your shoulders under control.'],
      avoid: 'Arching your lower back. Squeeze your glutes, ribs down.',
      easier: 'Sit on the chair, or press one arm at a time.',
      pauseAt: 'the bottom (at your shoulders)', band: 'Stand on the band and hold it together with the dumbbells.',
      poses: [
        pose(STAND, { a1: [[68, 34], [67, 24]], a2: [[66, 34], [65, 24]], db: [[67, 22, 0]] }),
        pose(STAND, { a1: [[63, 12], [62, 0]], a2: [[61, 12], [60, 0]], db: [[62, -2, 0]] })
      ],
      arrow: [86, 26, 86, 4]
    },
    arnold_press: {
      cat: 'shoulders',
      name: 'Arnold Press', sets: 3, min: 8, max: 12,
      muscles: ['Front shoulders', 'Side shoulders', 'Triceps'],
      steps: ['Sit tall on the chair (or stand), dumbbells in front of your face with palms facing you.',
        'Rotate your palms outward as you press the dumbbells smoothly overhead.',
        'Reverse the rotation on the way down back to your chest.'],
      avoid: 'Flaring your ribs or using momentum. Move smoothly.',
      easier: 'Press one arm at a time.',
      pauseAt: 'the bottom (palms facing you)', band: 'Sit on the band and hold it together with the dumbbells.',
      front: true,
      poses: [
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[52, 34], [55, 24]], a2: [[68, 34], [65, 24]], db: [[55, 22, 0], [65, 22, 0]] },
        { h: [60, 15], n: [60, 25], p: [60, 51], l1: [[56, 70], [54, 89]], l2: [[64, 70], [66, 89]],
          a1: [[50, 14], [54, 2]], a2: [[70, 14], [66, 2]], db: [[54, 0, 0], [66, 0, 0]] }
      ],
      arrow: [86, 26, 86, 4]
    },
    rear_delt_fly: {
      cat: 'shoulders',
      name: 'Bent-Over Rear Delt Fly', sets: 2, min: 12, max: 18,
      muscles: ['Rear shoulders', 'Upper back'],
      steps: ['Hinge forward at the hips with a flat back, holding the band (or dumbbells with bent elbows) below your chest.',
        'Raise your arms out to the sides until level with your shoulders, leading with your elbows.',
        'Squeeze your upper back, then lower slowly.'],
      avoid: 'Swinging your torso up to lift the weight.',
      easier: 'Use the orange band instead of 10 kg dumbbells for smooth control.',
      pauseAt: 'the top', band: 'Stand on the band and cross the ends in your hands.',
      poses: [
        { h: [84, 34], n: [76, 40], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[76, 54], [76, 66]], a2: [[74, 54], [74, 66]], db: [[76, 68, 90]] },
        { h: [84, 34], n: [76, 40], p: [52, 52], l1: [[56, 70], [56, 89]], l2: [[54, 70], [54, 89]],
          a1: [[68, 30], [62, 22]], a2: [[66, 30], [60, 22]], db: [[62, 20, 90]] }
      ],
      arrow: [94, 60, 94, 34]
    },

    /* ==================== ARMS ==================== */
    hammer_curl: {
      cat: 'arms',
      name: 'Hammer Curl', sets: 2, min: 12, max: 15,
      muscles: ['Biceps', 'Forearms'],
      steps: ['Stand tall, dumbbells at your sides, palms facing in.',
        'Curl them up, keeping your elbows pinned to your sides.',
        'Lower slowly to straight arms.'],
      avoid: 'Swinging your body. Stand still, elbows fixed.',
      easier: 'One arm at a time, or sit on the chair.',
      pauseAt: 'the top', band: 'Stand on the band and hold it together with the dumbbells.',
      poses: [
        pose(STAND, { a1: [[60, 38], [61, 51]], a2: [[60, 38], [61, 51]], db: [[61, 52, 90]] }),
        pose(STAND, { a1: [[60, 38], [70, 30]], a2: [[60, 38], [70, 30]], db: [[71, 29, 90]] })
      ],
      arrow: [84, 52, 84, 30]
    },
    tricep_ext: {
      cat: 'arms',
      name: 'Overhead Tricep Extension', sets: 2, min: 10, max: 15,
      muscles: ['Triceps'],
      steps: ['Stand or sit tall, holding one dumbbell with both hands straight overhead.',
        'Keep your elbows pointing up and close to your head as you lower the dumbbell behind your neck.',
        'Extend your arms straight back up, squeezing the back of your arms.'],
      avoid: 'Flaring your elbows wide or arching your lower back.',
      easier: 'Sit on the chair for extra stability, or use the resistance band.',
      pauseAt: 'the bottom (full stretch)', band: 'Stand on the band and hold it overhead with the dumbbell.',
      poses: [
        pose(STAND, { a1: [[60, 12], [58, 2]], a2: [[58, 12], [56, 2]], db: [[57, 0, 90]] }),
        pose(STAND, { a1: [[60, 13], [52, 23]], a2: [[58, 13], [50, 23]], db: [[51, 25, 90]] })
      ],
      arrow: [40, 26, 40, 4]
    },
    chair_dips: {
      cat: 'arms',
      name: 'Chair Tricep Dips', sets: 2, min: 10, max: 15,
      muscles: ['Triceps', 'Front shoulders', 'Chest'],
      steps: ['Place your hands on the front edge of a sturdy chair, fingers forward, legs extended in front.',
        'Lower your hips straight down along the chair until your elbows reach 90°.',
        'Press through your palms to lock out your arms.'],
      avoid: 'Dropping too low or shrugging your shoulders forward.',
      easier: 'Bend your knees and bring your feet closer to the chair.',
      pauseAt: 'the bottom', level4: 'Rest one dumbbell carefully across your thighs.',
      poses: [
        { h: [58, 36], n: [56, 45], p: [62, 66], l1: [[78, 72], [92, 88]], l2: [[78, 72], [92, 88]],
          a1: [[48, 53], [44, 62]], a2: [[46, 53], [42, 62]], x: CHAIR_L },
        { h: [58, 48], n: [56, 57], p: [62, 78], l1: [[78, 78], [92, 88]], l2: [[78, 78], [92, 88]],
          a1: [[42, 54], [44, 62]], a2: [[40, 54], [42, 62]], x: CHAIR_L }
      ],
      arrow: [82, 42, 82, 64]
    },
    concentration_curl: {
      cat: 'arms',
      name: 'Concentration Curl', sets: 2, min: 10, max: 15, perSide: 'arm',
      muscles: ['Biceps'],
      steps: ['Sit on the chair with legs wide, lean slightly forward and brace your elbow against your inner thigh.',
        'Curl the dumbbell up toward your shoulder without moving your upper arm.',
        'Lower all the way down slowly. Finish all reps, then switch arms.'],
      avoid: 'Using your shoulder or back to swing the dumbbell up.',
      easier: 'Assist slightly on the last 1–2 reps with your free hand, or use the band.',
      pauseAt: 'the top (bicep squeeze)', band: 'Loop the band under your foot and hold it with the dumbbell.',
      poses: [
        { h: [64, 34], n: [60, 42], p: [48, 62], l1: [[66, 64], [66, 89]], l2: [[62, 64], [62, 89]],
          a1: [[64, 58], [64, 74]], a2: [[54, 52], [62, 60]], db: [[64, 76, 0]], x: CHAIR_L },
        { h: [64, 34], n: [60, 42], p: [48, 62], l1: [[66, 64], [66, 89]], l2: [[62, 64], [62, 89]],
          a1: [[64, 58], [62, 45]], a2: [[54, 52], [62, 60]], db: [[62, 43, 0]], x: CHAIR_L }
      ],
      arrow: [82, 72, 82, 46]
    },

    /* ==================== CORE ==================== */
    sit_up: {
      cat: 'core',
      name: 'Sit-up', sets: 2, min: 12, max: 20,
      muscles: ['Abs', 'Hip flexors'],
      steps: ['Lie on your back, knees bent, feet flat (hook them under the chair).',
        'Cross your arms on your chest and curl up, chin tucked.',
        'Sit all the way up, then roll down slowly.'],
      avoid: 'Pulling on your neck. Keep your arms crossed on your chest.',
      easier: 'Crunch: lift only your shoulders off the floor.',
      pauseAt: 'the top', level4: 'Hold one dumbbell on your chest.',
      poses: [
        { h: [12, 82], n: [21, 85], p: [46, 85], l1: [[62, 70], [76, 88]], l2: [[62, 70], [76, 88]],
          a1: [[31, 79], [26, 80]], a2: [[31, 79], [26, 80]] },
        { h: [34, 51], n: [38, 60], p: [46, 85], l1: [[62, 70], [76, 88]], l2: [[62, 70], [76, 88]],
          a1: [[45, 66], [40, 63]], a2: [[45, 66], [40, 63]] }
      ],
      arrow: [16, 70, 26, 50]
    },
    plank: {
      cat: 'core',
      name: 'Plank', sets: 2, min: 30, max: 60, unit: 'sec', step: 5,
      muscles: ['Core', 'Shoulders', 'Glutes'],
      steps: ['Forearms on the floor, elbows under your shoulders.',
        'Body straight from head to heels, squeeze your glutes.',
        'Breathe steadily and hold until the timer ends.'],
      avoid: 'Hips too high or sagging. Keep one straight line.',
      easier: 'Knees on the floor.',
      levelNames: { 1: 'Forearm plank', 2: 'Long lever', 3: 'Leg lift', 4: '+ Band' },
      levelText: { 1: 'Forearms on the floor, body straight.', 2: 'Place your elbows 10 cm ahead of your shoulders.',
        3: 'Lift one foot a little, switch every 5 s.', 4: 'High plank, band around your wrists, slow shoulder taps.' },
      poses: [
        { h: [88, 70], n: [80, 74], p: [52, 79], l1: [[36, 83], [20, 87]], l2: [[36, 83], [20, 87]],
          a1: [[80, 87], [92, 88]], a2: [[80, 87], [92, 88]] },
        { h: [88, 70], n: [80, 74], p: [52, 77], l1: [[36, 82], [20, 87]], l2: [[36, 82], [20, 87]],
          a1: [[80, 87], [92, 88]], a2: [[80, 87], [92, 88]] }
      ],
      arrow: null
    },
    dead_bug: {
      cat: 'core',
      name: 'Dead Bug', sets: 2, min: 10, max: 16, perSide: 'side',
      muscles: ['Deep core', 'Abs', 'Lower back'],
      steps: ['Lie on your back, arms straight up over shoulders, knees bent at 90° above hips.',
        'Press your lower back flat into the floor. Slowly extend one leg and the opposite arm toward the floor.',
        'Return to the start and switch sides.'],
      avoid: 'Letting your lower back arch off the floor. Keep it glued down.',
      easier: 'Move only your legs while keeping arms up.',
      pauseAt: 'full extension (hovering above floor)', level4: 'Loop the band around your feet for resistance.',
      poses: [
        { h: [18, 82], n: [27, 85], p: [54, 86], l1: [[54, 68], [70, 68]], l2: [[56, 68], [72, 68]],
          a1: [[27, 71], [27, 58]], a2: [[29, 71], [29, 58]] },
        { h: [18, 82], n: [27, 85], p: [54, 86], l1: [[54, 68], [70, 68]], l2: [[74, 83], [92, 84]],
          a1: [[27, 71], [27, 58]], a2: [[16, 82], [6, 83]] }
      ],
      arrow: [74, 66, 92, 78]
    },
    russian_twist: {
      cat: 'core',
      name: 'Dumbbell Russian Twist', sets: 2, min: 12, max: 20, perSide: 'side',
      muscles: ['Obliques', 'Abs', 'Core'],
      steps: ['Sit on the floor with knees bent, lean back slightly until your core engages, holding one dumbbell at your chest.',
        'Rotate your torso to tap the dumbbell beside one hip, then smoothly twist to the other side.',
        'Keep your chest tall and breathe steadily throughout.'],
      avoid: 'Moving only your arms. Turn your whole ribcage and shoulders.',
      easier: 'Keep your heels on the floor, or do it without weight.',
      pauseAt: 'each side', level4: 'Lift your feet off the floor and pause 1 s on each side.',
      poses: [
        { h: [36, 48], n: [40, 58], p: [48, 84], l1: [[66, 68], [80, 86]], l2: [[64, 68], [78, 86]],
          a1: [[48, 68], [56, 66]], a2: [[46, 68], [54, 66]], db: [[57, 66, 90]] },
        { h: [36, 48], n: [40, 58], p: [48, 84], l1: [[66, 68], [80, 86]], l2: [[64, 68], [78, 86]],
          a1: [[42, 70], [34, 74]], a2: [[44, 70], [36, 74]], db: [[33, 74, 90]] }
      ],
      arrow: [58, 56, 36, 56]
    }
  };

  var PROGRAM = {
    A: ['goblet_squat', 'push_up', 'seated_band_row', 'rdl', 'lateral_raise', 'sit_up'],
    B: ['reverse_lunge', 'floor_press', 'one_arm_row', 'overhead_press', 'hammer_curl', 'plank']
  };

  var MODES = {
    A:       { label: 'Session A', short: 'A',       mins: 30, kind: 'fixed', setsCap: null, restCap: null, list: PROGRAM.A },
    B:       { label: 'Session B', short: 'B',       mins: 30, kind: 'fixed', setsCap: null, restCap: null, list: PROGRAM.B },
    Mix:     { label: 'Fresh Mix', short: 'Mix',     mins: 30, kind: 'gen',   setsCap: null, restCap: null, slots: ['legs', 'push', 'pull', 'hinge', ['shoulders', 'arms'], 'core'] },
    Express: { label: 'Express',   short: '15 min',  mins: 15, kind: 'gen',   setsCap: 2,    restCap: 45,   slots: ['legs', 'push', 'pull', 'core'] },
    Upper:   { label: 'Upper Body',short: 'Upper',   mins: 28, kind: 'gen',   setsCap: null, restCap: null, slots: ['push', 'pull', 'shoulders', 'push', 'arms', 'core'] },
    Lower:   { label: 'Lower + Core', short: 'Lower',mins: 28, kind: 'gen',   setsCap: null, restCap: null, slots: ['legs', 'hinge', 'legs', 'hinge', 'core', 'core'] }
  };
  var MODE_ORDER = ['A', 'B', 'Mix', 'Express', 'Upper', 'Lower'];

  Object.keys(EX).forEach(function (id) {
    var e = EX[id];
    e.id = id;
    e.unit = e.unit || 'reps';
    e.step = e.step || 1;
    e.session = PROGRAM.A.indexOf(id) >= 0 ? 'A' : (PROGRAM.B.indexOf(id) >= 0 ? 'B' : null);
  });

  function byCat(cat) {
    var cats = Array.isArray(cat) ? cat : [cat];
    return Object.keys(EX).filter(function (id) { return cats.indexOf(EX[id].cat) >= 0; });
  }

  var LEVEL_NAMES = { 1: 'Normal', 2: 'Tempo', 3: 'Pause', 4: '+ Band', 5: 'Max' };

  function levelName(ex, lvl) {
    if (lvl >= 5) return 'Max';
    return (ex.levelNames && ex.levelNames[lvl]) || LEVEL_NAMES[lvl];
  }
  function levelText(ex, lvl) {
    if (ex.levelText) return lvl >= 5 ? ex.levelText[4] + ' Rest is now 45 s.' : ex.levelText[lvl];
    var t = {
      1: 'Smooth, controlled reps.',
      2: 'Lower for 3 seconds on every rep.',
      3: 'Lower for 3 s, then pause 1 s at ' + ex.pauseAt + '.',
      4: (ex.level4 || ex.band) + ' Keep the 3 s lowering and the pause.'
    };
    return lvl >= 5 ? t[4] + ' Rest is now 45 s.' : t[lvl];
  }

  /* ---------- Smooth 60fps Athletic SVG Animator ---------- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpPt(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  function lerpLimb(a, b, t) { return [lerpPt(a[0], b[0], t), lerpPt(a[1], b[1], t)]; }
  function smoothStep(t) { return t * t * (3 - 2 * t); }
  function repPhase(ms, isHold) {
    if (isHold) return 0.5 - 0.5 * Math.cos((ms / 2400) * Math.PI * 2);
    var u = (ms % 2600) / 2600;
    if (u < 0.10) return 0;
    if (u < 0.48) return smoothStep((u - 0.10) / 0.38);
    if (u < 0.60) return 1;
    if (u < 0.94) return 1 - smoothStep((u - 0.60) / 0.34);
    return 0;
  }
  function interpPose(a, b, t) {
    var o = {
      h: lerpPt(a.h, b.h, t),
      n: lerpPt(a.n, b.n, t),
      p: lerpPt(a.p, b.p, t),
      l1: lerpLimb(a.l1, b.l1, t),
      l2: lerpLimb(a.l2, b.l2, t),
      a1: lerpLimb(a.a1, b.a1, t),
      a2: lerpLimb(a.a2, b.a2, t),
      x: a.x || null
    };
    if (a.db && b.db) {
      o.db = a.db.map(function (d, i) {
        var d2 = b.db[i] || d;
        return [lerp(d[0], d2[0], t), lerp(d[1], d2[1], t), lerp(d[2], d2[2], t)];
      });
    }
    if (a.band && b.band) {
      o.band = a.band.map(function (pt, i) { return lerpPt(pt, b.band[i] || pt, t); });
    }
    return o;
  }
  function f1(n) { return n.toFixed(1); }
  function segLine(a, b, cls, w) {
    return '<line class="' + cls + '" x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" stroke-width="' + w + '"/>';
  }
  function torsoPoly(n, p, front) {
    var dx = p[0] - n[0], dy = p[1] - n[1], len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var sw = front ? 7.2 : 5.4, hw = front ? 5.6 : 4.4;
    var pts = [
      [n[0] + nx * sw, n[1] + ny * sw],
      [n[0] - nx * sw, n[1] - ny * sw],
      [p[0] - nx * hw, p[1] - ny * hw],
      [p[0] + nx * hw, p[1] + ny * hw]
    ];
    return '<polygon class="fig-torso" points="' + pts.map(function (q) { return f1(q[0]) + ',' + f1(q[1]); }).join(' ') + '"/>' +
      segLine(n, p, 'fig-torso-cap', front ? 11.2 : 8.6);
  }
  function footSVG(ankle, knee, cls, front) {
    if (front) {
      return '<ellipse class="' + cls + '" cx="' + f1(ankle[0]) + '" cy="' + f1(ankle[1] + 1) + '" rx="4.2" ry="2.2"/>';
    }
    var dir = ankle[0] >= knee[0] - 2 ? 1 : -1;
    return '<line class="' + cls + '" x1="' + f1(ankle[0]) + '" y1="' + f1(ankle[1]) + '" x2="' + f1(ankle[0] + dir * 5.2) + '" y2="' + f1(ankle[1] + 0.6) + '" stroke-width="4.2"/>';
  }
  function limbLeg(hip, limb, clsThigh, clsShin, clsShoe, front) {
    return segLine(hip, limb[0], clsThigh, 6.8) +
      segLine(limb[0], limb[1], clsShin, 5.0) +
      footSVG(limb[1], limb[0], clsShoe, front);
  }
  function limbArm(sh, limb, clsUpper, clsFore, clsHand) {
    return segLine(sh, limb[0], clsUpper, 5.4) +
      segLine(limb[0], limb[1], clsFore, 4.4) +
      '<circle class="' + clsHand + '" cx="' + f1(limb[1][0]) + '" cy="' + f1(limb[1][1]) + '" r="2.5"/>';
  }
  function chairSVG(segs) {
    var seat = segs[0], legs = segs.slice(1);
    var s = legs.map(function (seg) {
      return '<line class="fig-prop-leg" x1="' + seg[0][0] + '" y1="' + seg[0][1] + '" x2="' + seg[1][0] + '" y2="' + seg[1][1] + '"/>';
    }).join('');
    s += '<line class="fig-prop-seat" x1="' + seat[0][0] + '" y1="' + seat[0][1] + '" x2="' + seat[1][0] + '" y2="' + seat[1][1] + '"/>';
    return s;
  }
  function dbSVG(d) {
    return '<g class="fig-db" transform="translate(' + f1(d[0]) + ' ' + f1(d[1]) + ') rotate(' + f1(d[2]) + ')">' +
      '<line class="fig-db-bar" x1="-5.5" y1="0" x2="5.5" y2="0"/>' +
      '<rect class="fig-db-plate" x="-9.5" y="-4.6" width="4.4" height="9.2" rx="1.4"/>' +
      '<rect class="fig-db-plate" x="5.1" y="-4.6" width="4.4" height="9.2" rx="1.4"/>' +
      '<rect class="fig-db-hi" x="-8.6" y="-3.2" width="1.2" height="6.4" rx="0.6"/>' +
      '<rect class="fig-db-hi" x="6.0" y="-3.2" width="1.2" height="6.4" rx="0.6"/></g>';
  }
  function poseMarkup(p, front) {
    var s = '';
    // Soft dynamic ground shadow
    var sx = (p.p[0] + p.l1[1][0] + p.l2[1][0]) / 3;
    var spread = Math.max(14, Math.min(34, Math.abs(p.l1[1][0] - p.l2[1][0]) * 0.65 + 14));
    s += '<ellipse class="fig-shadow" cx="' + f1(sx) + '" cy="91.2" rx="' + f1(spread) + '" ry="2.6"/>';
    if (p.x) s += chairSVG(p.x);
    if (p.band) {
      var bpts = p.band.map(function (q) { return f1(q[0]) + ',' + f1(q[1]); }).join(' ');
      s += '<polyline class="fig-band-glow" points="' + bpts + '"/><polyline class="fig-band" points="' + bpts + '"/>';
    }
    var backCls = front ? 'fig-front' : 'fig-back';
    // Back limbs first for 3D depth
    s += limbLeg(p.p, p.l2, backCls + '-pants', backCls + '-skin', backCls + '-shoe', front);
    s += limbArm(p.n, p.a2, backCls + '-skin', backCls + '-skin', backCls + '-skin');
    // Neck, torso, head
    s += segLine(p.n, p.h, 'fig-front-skin', 4.2);
    s += torsoPoly(p.n, p.p, front);
    s += '<circle class="fig-head" cx="' + f1(p.h[0]) + '" cy="' + f1(p.h[1]) + '" r="6.4"/>';
    // Front leg
    s += limbLeg(p.p, p.l1, 'fig-front-pants', 'fig-front-skin', 'fig-front-shoe', front);
    // Dumbbells (behind or in front of hand)
    (p.db || []).forEach(function (d) { s += dbSVG(d); });
    // Front arm
    s += limbArm(p.n, p.a1, 'fig-front-skin', 'fig-front-skin', 'fig-front-skin');
    return s;
  }
  function arrowSVG(a) {
    if (!a) return '';
    var dx = a[2] - a[0], dy = a[3] - a[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
    var bx = a[2] - ux * 6, by = a[3] - uy * 6;
    var p1 = [bx - uy * 3.5, by + ux * 3.5], p2 = [bx + uy * 3.5, by - ux * 3.5];
    return '<g class="fig-arrow"><line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + f1(bx) + '" y2="' + f1(by) + '"/>' +
      '<polygon points="' + a[2] + ',' + a[3] + ' ' + f1(p1[0]) + ',' + f1(p1[1]) + ' ' + f1(p2[0]) + ',' + f1(p2[1]) + '"/></g>';
  }
  function demoSVG(id) {
    var e = EX[id];
    return '<svg class="demo" data-ex="' + id + '" viewBox="0 -8 120 104" role="img" aria-label="' + e.name + ' demo">' +
      '<line class="fig-floor" x1="6" y1="91.5" x2="114" y2="91.5"/>' +
      '<g class="fig-stage">' + poseMarkup(e.poses[0], !!e.front) + '</g>' +
      arrowSVG(e.arrow) + '</svg>';
  }

  /* 60fps animation driver — only animates SVGs inside the active screen */
  if (typeof window !== 'undefined' && typeof document !== 'undefined' && window.requestAnimationFrame) {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var animLoop = function (now) {
      var svgs = document.querySelectorAll('.screen.active svg.demo[data-ex], .sheet svg.demo[data-ex]');
      if (svgs.length) {
        var speed = reduced ? 0.5 : 1;
        for (var i = 0; i < svgs.length; i++) {
          var svg = svgs[i], id = svg.getAttribute('data-ex'), e = EX[id];
          if (!e) continue;
          var stage = svg.querySelector('.fig-stage');
          if (!stage) continue;
          var t = repPhase(now * speed, e.unit === 'sec');
          stage.innerHTML = poseMarkup(interpPose(e.poses[0], e.poses[1], t), !!e.front);
        }
      }
      window.requestAnimationFrame(animLoop);
    };
    window.requestAnimationFrame(animLoop);
  }

  window.HR_EX = EX;
  window.HR_CATS = CATS;
  window.HR_BYCAT = byCat;
  window.HR_PROGRAM = PROGRAM;
  window.HR_MODES = MODES;
  window.HR_MODE_ORDER = MODE_ORDER;
  window.HR_LEVEL = { name: levelName, text: levelText };
  window.HR_DEMO = demoSVG;
})();
