// Batch 1: gym program + current ladder steps. Same conventions as exercises.js.
export default function (E) {
  const FL = { floor: 0, cx: 0 };
  const STAND = (x = 0, z = 0.14) => ({ t: [x, 0.07, z], zmirror: 1, pole: [1, 0, 0.2], toe: [1, 0, 0.15] });
  const HANG_ARM = { flex: 4, abd: 7, elbow: 6 };
  const grip = { t: [0, 2.29, 0.30], zmirror: 1, pole: [0.35, -1, 0.6] };

  /* ---------------- legs day ---------------- */
  const tbArm = y => ({ t: [0.03, y, 0.25], zmirror: 1, pole: [-1, 0, 0.2] });
  E.trapdl = {
    name: 'Trap-bar Deadlift', sub: 'Hips and knees together · bar close', musclesAr: 'جلوتس · خلفية · فخد · ضهر',
    muscles: ['hips', 'thigh', 'torso'], cam: { yaw: 40, el: 10, orbit: 6 },
    props: [FL, { trapbar: 1 }],
    phases: ['شد', 'فوق', 'نزول', 'تحت'],
    poses: {
      bottom: { lock: 1, pelvis: [-0.16, 0.58, 0], pitch: 44, head: -20, arm: tbArm(0.27), leg: { t: [0, 0.07, 0.15], zmirror: 1, pole: [1, 0.1, 0.35], toe: [1, 0, 0.18] } },
      mid: { lock: 1, pelvis: [-0.08, 0.80, 0], pitch: 25, head: -10, arm: tbArm(0.50), leg: { t: [0, 0.07, 0.15], zmirror: 1, pole: [1, 0.1, 0.35], toe: [1, 0, 0.18] } },
      top: { lock: 1, pelvis: [0.0, 0.93, 0], pitch: 2, arm: tbArm(0.76), leg: { t: [0, 0.07, 0.15], zmirror: 1, pole: [1, 0.1, 0.35], toe: [1, 0, 0.18] } },
    },
    seq: [
      { t: 0, p: 'bottom', cue: 'صدرك لفوق وضهرك مفرود', ph: 3 },
      { t: 0.5, p: 'bottom', cue: 'ادفع الأرض برجلك', ph: 0, hot: 1 },
      { t: 1.1, p: 'mid', ph: 0, hot: 1 },
      { t: 1.7, p: 'top', cue: 'اقفل وسطك من غير ما تميل لورا', ph: 1, hot: 1 },
      { t: 2.3, p: 'top', cue: 'انزل بنفس الطريق', ph: 2 },
      { t: 3.0, p: 'mid', ph: 2 },
      { t: 3.6, p: 'bottom' },
    ],
  };

  const bssArm = HANG_ARM;
  const bssLeg = (py) => ({
    L: { t: [0.36, 0.07, 0.11], pole: [1, 0.1, 0.1], toe: [1, 0, 0.1] },
    R: { t: [-0.52, 0.52, -0.10], pole: [0.2, -1, 0], toe: [-1, -0.15, 0] },
  });
  E.bss = {
    name: 'Bulgarian Split Squat', sub: 'Rear foot on bench · front knee over toes', musclesAr: 'فخد أمامي · جلوتس',
    muscles: ['thigh', 'hips'], cam: { yaw: 28, el: 8, orbit: 6 },
    props: [FL, { pad: [-0.62, 0.43, 0, 0.6, 0.08, 0.32, 0] }, { pad: [-0.62, 0.2, 0, 0.08, 0.4, 0.24, 0], dark: 1, nofit: 1 }, { db: 'both' }],
    phases: ['نزول', 'تحت', 'طلوع', 'فوق'],
    poses: {
      top: { pelvis: [0.02, 0.86, 0], pitch: 12, arm: bssArm, leg: bssLeg() },
      bottom: { pelvis: [-0.04, 0.50, 0], pitch: 20, arm: bssArm, leg: bssLeg() },
    },
    seq: [
      { t: 0, p: 'top', cue: 'معظم وزنك على الرجل اللي قدام', ph: 0 },
      { t: 1.8, p: 'bottom', cue: 'انزل لحد ما الركبة اللي ورا تقرب من الأرض', ph: 1 },
      { t: 2.1, p: 'bottom', cue: 'ادفع بكعب الرجل اللي قدام', ph: 2, hot: 1 },
      { t: 3.1, p: 'top', ph: 3 },
      { t: 3.6, p: 'top' },
    ],
  };

  const lcBase = { pelvis: [0, 0.64, 0], pitch: 90, head: -30, arm: { t: [0.62, 0.42, 0.24], zmirror: 1, pole: [-0.2, 1, 0.8] } };
  E.legcurl = {
    name: 'Lying Leg Curl', sub: 'Hips pressed down · slow on the way back', musclesAr: 'خلفية',
    muscles: ['thigh'], cam: { yaw: 22, el: 16, orbit: 6 },
    props: [FL, { pad: [0.18, 0.53, 0, 1.25, 0.08, 0.34, 0] }, { pad: [0.18, 0.26, 0, 0.1, 0.5, 0.26, 0], dark: 1, nofit: 1 }, { roller: [0.0, 0.0, 0] }],
    phases: ['ثني', 'فوق', 'رجوع'],
    poses: {
      out: { ...lcBase, leg: { flex: 4, knee: 6, plantar: 0 } },
      in: { ...lcBase, leg: { flex: 4, knee: 118, plantar: 0 } },
    },
    seq: [
      { t: 0, p: 'out', cue: 'وسطك لازق في المخدة', ph: 0, hot: 1 },
      { t: 1.0, p: 'in', cue: 'اثني لحد آخرك', ph: 1, hot: 1 },
      { t: 1.4, p: 'in', cue: 'ارجع في تلات ثواني', ph: 2 },
      { t: 4.0, p: 'out' },
      { t: 4.3, p: 'out' },
    ],
  };

  const leBase = { pelvis: [0, 0.56, 0], pitch: -12, arm: { t: [0.05, 0.50, 0.29], zmirror: 1, pole: [-1, 0, 0.3] } };
  E.legext = {
    name: 'Leg Extension', sub: 'Squeeze at the top · 2s down', musclesAr: 'فخد أمامي',
    muscles: ['thigh'], cam: { yaw: 35, el: 10, orbit: 6 },
    props: [FL, { pad: [0.12, 0.45, 0, 0.5, 0.08, 0.4, 0] }, { pad: [-0.2, 0.86, 0, 0.08, 0.62, 0.38, 12] }, { pad: [0.0, 0.22, 0, 0.12, 0.42, 0.26, 0], dark: 1, nofit: 1 }, { roller: [0.04, 0.0, 0] }],
    phases: ['فرد', 'فوق', 'نزول'],
    poses: {
      down: { ...leBase, leg: { flex: 90, knee: 88, plantar: 5 } },
      up: { ...leBase, leg: { flex: 92, knee: 4, plantar: 5 } },
    },
    seq: [
      { t: 0, p: 'down', cue: 'افرد رجلك للآخر', ph: 0, hot: 1 },
      { t: 1.0, p: 'up', cue: 'اعصر الفخد ثانية', ph: 1, hot: 1 },
      { t: 1.6, p: 'up', cue: 'انزل بالراحة', ph: 2 },
      { t: 3.6, p: 'down' },
      { t: 3.9, p: 'down' },
    ],
  };

  E.calf = {
    name: 'Standing Calf Raise', sub: 'Full stretch · pause on top', musclesAr: 'سمانة',
    muscles: ['shank'], cam: { yaw: 30, el: 6, orbit: 6, zoom: 1.0 },
    props: [FL, { db: 'both' }],
    phases: ['طلوع', 'فوق', 'نزول'],
    poses: {
      down: { pelvis: [0, 0.93, 0], pitch: 2, arm: HANG_ARM, leg: { t: [0, 0.07, 0.12], zmirror: 1, pole: [1, 0, 0.2], toe: [1, 0, 0.1] } },
      up: { pelvis: [0.03, 1.04, 0], pitch: 2, arm: HANG_ARM, leg: { t: [0.03, 0.18, 0.12], zmirror: 1, pole: [1, 0, 0.2], toe: [0.86, -0.5, 0.1] } },
    },
    seq: [
      { t: 0, p: 'down', cue: 'اطلع على أطراف صوابعك', ph: 0, hot: 1 },
      { t: 0.9, p: 'up', cue: 'ثبّت ثانية فوق', ph: 1, hot: 1 },
      { t: 1.9, p: 'up', cue: 'انزل لآخر الحركة', ph: 2 },
      { t: 3.2, p: 'down' },
      { t: 3.5, p: 'down' },
    ],
  };

  const pallofLeg = { t: [0, 0.07, 0.24], zmirror: 1, pole: [1, 0, 0.4], toe: [1, 0, 0.2] };
  E.pallof = {
    name: 'Pallof Press', sub: 'Cable pulls sideways · do not let it turn you', musclesAr: 'بطن · جوانب',
    muscles: ['torso'], cam: { yaw: 50, el: 10, orbit: 5 },
    props: [FL, { cable: [0.32, 1.18, 1.5], tower: [0, 0.1] }, { hbar: 0.06 }],
    phases: ['زق', 'ثبات', 'رجوع'],
    poses: {
      in: { pelvis: [0, 0.89, 0], pitch: 3, arm: { t: [0.16, 1.17, 0.035], zmirror: 1, pole: [0, -1, 0.3] }, leg: pallofLeg },
      out: { pelvis: [0, 0.89, 0], pitch: 3, arm: { t: [0.62, 1.18, 0.035], zmirror: 1, pole: [0, -1, 0.3] }, leg: pallofLeg },
    },
    seq: [
      { t: 0, p: 'in', cue: 'زق لقدام وجسمك ثابت', ph: 0, hot: 1 },
      { t: 1.0, p: 'out', cue: 'متلفّش مع الكابل', ph: 1, hot: 1 },
      { t: 2.6, p: 'out', cue: 'ارجع بالراحة', ph: 2 },
      { t: 3.6, p: 'in' },
      { t: 3.9, p: 'in' },
    ],
  };

  const dbBase = { pelvis: [0, 0.11, 0], pitch: -90, head: 0 };
  const armUp = { flex: 90, abd: 0, elbow: 0 }, armOver = { flex: 165, abd: 0, elbow: 0 };
  const legTT = { flex: 90, knee: 90, plantar: 10 }, legOut = { flex: 15, knee: 0, plantar: 20 };
  E.deadbug = {
    name: 'Dead Bug', sub: 'Lower back stays on the floor', musclesAr: 'بطن',
    muscles: ['torso'], cam: { yaw: 30, el: 22, orbit: 6 },
    props: [FL],
    phases: ['يمين', 'وسط', 'شمال'],
    poses: {
      mid: { ...dbBase, arm: { L: armUp, R: armUp }, leg: { L: legTT, R: legTT } },
      a: { ...dbBase, arm: { L: armOver, R: armUp }, leg: { L: legTT, R: legOut } },
      b: { ...dbBase, arm: { L: armUp, R: armOver }, leg: { L: legOut, R: legTT } },
    },
    seq: [
      { t: 0, p: 'mid', cue: 'ضهرك لازق في الأرض', ph: 1 },
      { t: 0.4, p: 'mid', cue: 'افرد إيد ورجل عكس بعض ببطء', ph: 0, hot: 1 },
      { t: 1.8, p: 'a', ph: 0, hot: 1 },
      { t: 2.2, p: 'a', ph: 0 },
      { t: 3.4, p: 'mid', cue: 'بدّل الجنب', ph: 1 },
      { t: 4.8, p: 'b', ph: 2, hot: 1 },
      { t: 5.2, p: 'b', ph: 2 },
      { t: 6.4, p: 'mid' },
    ],
  };

  /* ---------------- upper gym ---------------- */
  const seatLeg = { t: [0.48, 0.07, 0.2], zmirror: 1, pole: [1, 1, 0.3], toe: [1, 0, 0.15] };
  const incBase = { pelvis: [0, 0.56, 0], pitch: -48, head: 8, leg: seatLeg };
  E.incdb = {
    name: 'Incline DB Press', sub: '30-45° bench · elbows ~45° from body', musclesAr: 'صدر علوي · كتف أمامي · تراي',
    muscles: ['torso', 'shoulder', 'upperarm'], cam: { yaw: 70, el: 22, orbit: 6 },
    props: [FL, { pad: [0.1, 0.45, 0, 0.42, 0.08, 0.34, 0] }, { pad: [-0.34, 0.82, 0, 0.8, 0.08, 0.32, 132] }, { pad: [-0.1, 0.22, 0, 0.12, 0.42, 0.26, 0], dark: 1, nofit: 1 }, { db: 'both', ax: 'z' }],
    phases: ['نزول', 'تحت', 'طلوع', 'فوق'],
    poses: {
      top: { ...incBase, arm: { t: [-0.22, 1.46, 0.15], zmirror: 1, pole: [0.2, -1, 1] } },
      bottom: { ...incBase, arm: { t: [-0.24, 0.98, 0.36], zmirror: 1, pole: [0.2, -1, 1] } },
    },
    seq: [
      { t: 0, p: 'top', cue: 'انزل لحد جنب صدرك', ph: 0 },
      { t: 1.8, p: 'bottom', cue: 'الساعد عمودي', ph: 1 },
      { t: 2.1, p: 'bottom', cue: 'ادفع لفوق', ph: 2, hot: 1 },
      { t: 3.0, p: 'top', ph: 3 },
      { t: 3.5, p: 'top' },
    ],
  };

  const csrBase = { pelvis: [-0.06, 0.86, 0], pitch: 50, head: 15, leg: { t: [-0.36, 0.07, 0.17], zmirror: 1, pole: [1, 0.3, 0.2], toe: [1, 0, 0.15] } };
  E.csrow = {
    name: 'Chest-supported Row', sub: 'Chest on pad · pull elbows to hips', musclesAr: 'ضهر · كتف خلفي · باي',
    muscles: ['torso', 'upperarm', 'shoulder'], cam: { yaw: 18, el: 10, orbit: 6 },
    props: [FL, { pad: [0.29, 0.92, 0, 0.75, 0.08, 0.34, 40] }, { pad: [0.05, 0.4, 0, 0.1, 0.8, 0.26, 0], dark: 1, nofit: 1 }, { db: 'both' }],
    phases: ['سحب', 'فوق', 'نزول'],
    poses: {
      down: { ...csrBase, arm: { t: [0.35, 0.53, 0.22], zmirror: 1, pole: [-1, 0.6, 0.5] } },
      up: { ...csrBase, arm: { t: [0.13, 0.90, 0.25], zmirror: 1, pole: [-1, 0.6, 0.5] } },
    },
    seq: [
      { t: 0, p: 'down', cue: 'اسحب كوعك لورا ناحية وسطك', ph: 0, hot: 1 },
      { t: 0.9, p: 'up', cue: 'اعصر ضهرك ثانية', ph: 1, hot: 1 },
      { t: 1.5, p: 'up', cue: 'انزل لحد ما دراعك يتفرد', ph: 2 },
      { t: 3.2, p: 'down' },
      { t: 3.5, p: 'down' },
    ],
  };

  const lpBase = { pelvis: [0, 0.52, 0], pitch: -14, head: 10, leg: { flex: 88, knee: 85, plantar: 5 } };
  E.pulldown = {
    name: 'Lat Pulldown', sub: 'Bar to upper chest · lean back slightly', musclesAr: 'لاتس · باي',
    muscles: ['torso', 'upperarm'], cam: { yaw: 40, el: 6, orbit: 6, zoom: 0.72, dy: -0.25 },
    props: [FL, { pad: [0, 0.42, 0, 0.42, 0.08, 0.38, 0] }, { pad: [0.27, 0.70, 0, 0.12, 0.09, 0.5, 0] }, { pad: [0.0, 0.2, 0, 0.12, 0.38, 0.26, 0], dark: 1, nofit: 1 }, { hbar: 0.62 }, { cable: [-0.05, 2.45, 0] }],
    phases: ['سحب', 'تحت', 'طلوع'],
    poses: {
      up: { ...lpBase, arm: { t: [0.03, 1.53, 0.44], zmirror: 1, pole: [0, -1, 1] } },
      down: { ...lpBase, arm: { t: [0.07, 1.14, 0.42], zmirror: 1, pole: [0, -1, 1] } },
    },
    seq: [
      { t: 0, p: 'up', cue: 'كتفك لتحت الأول', ph: 0, hot: 1 },
      { t: 1.0, p: 'down', cue: 'البار لأعلى صدرك', ph: 1, hot: 1 },
      { t: 1.4, p: 'down', cue: 'اطلع بالراحة لحد ما تتفرد', ph: 2 },
      { t: 3.2, p: 'up' },
      { t: 3.5, p: 'up' },
    ],
  };

  const sdBase = { pelvis: [0, 0.55, 0], pitch: -6, leg: seatLeg };
  E.sdbpress = {
    name: 'Seated DB Shoulder Press', sub: 'Back on pad · press up and slightly in', musclesAr: 'كتف أمامي · تراي',
    muscles: ['shoulder', 'upperarm'], cam: { yaw: 52, el: 8, orbit: 6 },
    props: [FL, { pad: [0.1, 0.45, 0, 0.42, 0.08, 0.34, 0] }, { pad: [-0.17, 0.93, 0, 0.08, 0.8, 0.32, 6] }, { pad: [-0.05, 0.22, 0, 0.12, 0.42, 0.26, 0], dark: 1, nofit: 1 }, { db: 'both', ax: 'z' }],
    phases: ['دفع', 'فوق', 'نزول'],
    poses: {
      down: { ...sdBase, arm: { t: [0.02, 1.13, 0.36], zmirror: 1, pole: [0.2, -1, 1] } },
      up: { ...sdBase, arm: { t: [0.0, 1.58, 0.17], zmirror: 1, pole: [0.2, -1, 1] } },
    },
    seq: [
      { t: 0, p: 'down', cue: 'ادفع لفوق وضلوعك لتحت', ph: 0, hot: 1 },
      { t: 1.0, p: 'up', ph: 1, hot: 1 },
      { t: 1.3, p: 'up', cue: 'انزل لحد مستوى ودنك', ph: 2 },
      { t: 3.0, p: 'down' },
      { t: 3.3, p: 'down' },
    ],
  };

  const latLeg = STAND(0, 0.13);
  E.latraise = {
    name: 'Lateral Raise', sub: 'Lead with the elbows · stop at shoulder height', musclesAr: 'كتف جانبي',
    muscles: ['shoulder'], cam: { yaw: 70, el: 6, orbit: 6 },
    props: [FL, { db: 'both' }],
    phases: ['رفع', 'فوق', 'نزول'],
    poses: {
      down: { pelvis: [0, 0.93, 0], pitch: 4, arm: { flex: 8, abd: 8, elbow: 12 }, leg: latLeg },
      up: { pelvis: [0, 0.93, 0], pitch: 4, arm: { flex: 12, abd: 84, elbow: 14 }, leg: latLeg },
    },
    seq: [
      { t: 0, p: 'down', cue: 'ارفع بكوعك مش بإيدك', ph: 0, hot: 1 },
      { t: 1.0, p: 'up', cue: 'لحد مستوى كتفك بس', ph: 1, hot: 1 },
      { t: 1.4, p: 'up', cue: 'انزل في تلات ثواني', ph: 2 },
      { t: 3.6, p: 'down' },
      { t: 3.9, p: 'down' },
    ],
  };

  E.facepull = {
    name: 'Face Pull', sub: 'Rope to the face · elbows high and wide', musclesAr: 'كتف خلفي · ضهر علوي',
    muscles: ['shoulder', 'torso'], cam: { yaw: 52, el: 10, orbit: 6 },
    props: [FL, { cable: [1.45, 1.6, 0], tower: [0.12, 0] }, { rope: 1 }],
    phases: ['سحب', 'ثبات', 'رجوع'],
    poses: {
      out: { pelvis: [0, 0.92, 0], pitch: -6, arm: { t: [0.56, 1.50, 0.07], zmirror: 1, pole: [-0.2, 0.5, 1] }, leg: STAND(-0.05, 0.15) },
      in: { pelvis: [0, 0.92, 0], pitch: -6, arm: { t: [0.10, 1.56, 0.30], zmirror: 1, pole: [-0.6, 0.6, 1] }, leg: STAND(-0.05, 0.15) },
    },
    seq: [
      { t: 0, p: 'out', cue: 'اسحب الحبل لوشك', ph: 0, hot: 1 },
      { t: 1.0, p: 'in', cue: 'كوعك عالي وإيدك لبرّه', ph: 1, hot: 1 },
      { t: 1.6, p: 'in', cue: 'ارجع بالراحة', ph: 2 },
      { t: 3.2, p: 'out' },
      { t: 3.5, p: 'out' },
    ],
  };

  E.hammer = {
    name: 'Hammer Curl', sub: 'Palms facing each other · elbows still', musclesAr: 'باي · براكياليس · ساعد',
    muscles: ['upperarm', 'forearm'], cam: { yaw: 40, el: 6, orbit: 6 },
    props: [FL, { db: 'both' }],
    phases: ['رفع', 'فوق', 'نزول'],
    poses: {
      down: { pelvis: [0, 0.93, 0], pitch: 2, arm: { flex: 3, abd: 7, elbow: 6 }, leg: STAND() },
      up: { pelvis: [0, 0.93, 0], pitch: 2, arm: { flex: 10, abd: 7, elbow: 135 }, leg: STAND() },
    },
    seq: [
      { t: 0, p: 'down', cue: 'كوعك ثابت جنبك', ph: 0, hot: 1 },
      { t: 1.0, p: 'up', ph: 1, hot: 1 },
      { t: 1.3, p: 'up', cue: 'انزل بالراحة للآخر', ph: 2 },
      { t: 3.2, p: 'down' },
      { t: 3.5, p: 'down' },
    ],
  };

  E.ohtri = {
    name: 'Overhead Triceps Extension', sub: 'One dumbbell · elbows point up', musclesAr: 'تراي (الراس الطويلة)',
    muscles: ['upperarm'], cam: { yaw: 40, el: 6, orbit: 6 },
    props: [FL, { db: 'mid' }],
    phases: ['نزول', 'تحت', 'فرد'],
    poses: {
      up: { pelvis: [0, 0.93, 0], pitch: 0, arm: { flex: 168, abd: -12, elbow: 4 }, leg: STAND() },
      down: { pelvis: [0, 0.93, 0], pitch: 0, arm: { flex: 160, abd: -12, elbow: 128 }, leg: STAND() },
    },
    seq: [
      { t: 0, p: 'up', cue: 'نزّل الدمبل ورا راسك', ph: 0 },
      { t: 1.8, p: 'down', cue: 'حس بالشد في التراي', ph: 1 },
      { t: 2.1, p: 'down', cue: 'افرد لفوق وكوعك ثابت', ph: 2, hot: 1 },
      { t: 3.0, p: 'up' },
      { t: 3.4, p: 'up' },
    ],
  };

  /* ---------------- calisthenics ---------------- */
  const dipHand = { t: [0, 1.38, 0.27], zmirror: 1, pole: [-1, 0, 0.15] };
  E.dips = {
    name: 'Weighted Dips', sub: 'Shoulders to elbow height · lean forward a little', musclesAr: 'صدر سفلي · تراي · كتف أمامي',
    muscles: ['torso', 'upperarm', 'shoulder'], cam: { yaw: 35, el: 6, orbit: 6 },
    props: [FL, { pbars: [1.38, 0.27, -0.5, 0.6] }, { belt: 1 }],
    phases: ['نزول', 'تحت', 'طلوع', 'فوق'],
    poses: {
      top: { lock: 1, pelvis: [-0.03, 1.55, 0], pitch: 6, arm: dipHand, leg: { flex: 12, knee: 70, plantar: 30 } },
      bottom: { lock: 0, pelvis: [-0.17, 1.22, 0], pitch: 24, head: -8, arm: dipHand, leg: { flex: 18, knee: 75, plantar: 30 } },
    },
    seq: [
      { t: 0, p: 'top', cue: 'انزل ببطء وميل لقدام سنة', ph: 0 },
      { t: 1.8, p: 'bottom', cue: 'كتفك في مستوى كوعك', ph: 1 },
      { t: 2.1, p: 'bottom', cue: 'ادفع لحد ما تتفرد', ph: 2, hot: 1 },
      { t: 3.0, p: 'top', ph: 3 },
      { t: 3.4, p: 'top' },
    ],
  };

  const muHang = { pelvis: [0.03, 1.195, 0], pitch: -4, lock: 1, arm: grip, leg: { flex: 10, knee: 25, plantar: 30 } };
  E.c2b = {
    name: 'Explosive Chest-to-bar Pull-up', sub: 'Pull fast · chest touches the bar', musclesAr: 'لاتس · باي · ضهر علوي',
    muscles: ['upperarm', 'torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 },
    props: [FL, { pullbar: [0, 2.30] }],
    phases: ['سحب', 'صدر', 'نزول'],
    poses: {
      hang: muHang,
      top: { lock: 0, pelvis: [0.17, 1.86, 0], pitch: -24, head: 4, arm: { ...grip, pole: [0.2, -1, 0.7] }, leg: { flex: 25, knee: 35, plantar: 30 } },
    },
    seq: [
      { t: 0, p: 'hang', cue: 'اسحب بأقصى سرعة', ph: 0, hot: 1 },
      { t: 0.7, p: 'top', cue: 'صدرك يلمس العقلة', ph: 1, hot: 1 },
      { t: 1.1, p: 'top', cue: 'انزل بتحكم', ph: 2 },
      { t: 2.9, p: 'hang' },
      { t: 3.4, p: 'hang' },
    ],
  };

  E.mutech = {
    name: 'Muscle-up Technique', sub: 'High pull → lean over → press out', musclesAr: 'لاتس · صدر · تراي',
    muscles: ['upperarm', 'torso', 'shoulder'], cam: { yaw: 32, el: 4, orbit: 6 },
    props: [FL, { pullbar: [0, 2.30] }],
    phases: ['سحب', 'انتقال', 'دفع', 'فوق'],
    poses: {
      hang: { ...muHang, pitch: 4 },
      pull: { lock: 0, pelvis: [0.18, 1.84, 0], pitch: -28, head: 0, arm: { ...grip, pole: [0.2, -1, 0.7] }, leg: { flex: 35, knee: 30, plantar: 30 } },
      over: { lock: 0, pelvis: [-0.07, 2.03, 0], pitch: 34, head: -8, arm: { ...grip, pole: [-1, -0.5, 0.4] }, leg: { flex: 30, knee: 25, plantar: 30 } },
      sup: { lock: 1, pelvis: [-0.04, 2.40, 0], pitch: 10, head: 0, arm: { ...grip, pole: [-1, 0, 0.3] }, leg: { flex: 18, knee: 15, plantar: 30 } },
    },
    seq: [
      { t: 0, p: 'hang', cue: 'اسحب عالي وجسمك بعيد سنة عن العقلة', ph: 0, hot: 1 },
      { t: 0.8, p: 'pull', ph: 0, hot: 1 },
      { t: 1.4, p: 'over', cue: 'اقلب صدرك فوق العقلة بسرعة', ph: 1, hot: 1 },
      { t: 2.3, p: 'sup', cue: 'ادفع لحد ما دراعك يتفرد', ph: 2, hot: 1 },
      { t: 2.8, p: 'sup', ph: 3 },
      { t: 3.5, p: 'over', cue: 'انزل بالراحة', ph: 3 },
      { t: 4.3, p: 'hang' },
      { t: 4.7, p: 'hang' },
    ],
  };

  const tuckLeg = { flex: 125, knee: 140, plantar: 30 };
  E.invhang = {
    name: 'Tuck Inverted Hang', sub: 'Arms straight · hips up to bar level', musclesAr: 'لاتس · بطن',
    muscles: ['torso', 'shoulder'], cam: { yaw: 35, el: 2, orbit: 6 },
    props: [FL, { pullbar: [0, 2.30] }],
    phases: ['طلوع', 'ثبات', 'نزول'],
    poses: {
      hang: { ...muHang },
      tuck: { lock: 1, pelvis: [0.05, 1.40, 0], pitch: -40, arm: grip, leg: { flex: 120, knee: 130, plantar: 30 } },
      half: { lock: 1, pelvis: [-0.15, 1.75, 0], pitch: -110, arm: grip, leg: tuckLeg },
      inv: { lock: 1, pelvis: [0.0, 2.10, 0], pitch: -178, head: -10, arm: grip, leg: tuckLeg },
    },
    seq: [
      { t: 0, p: 'hang', cue: 'ارفع ركبك لصدرك', ph: 0, hot: 1 },
      { t: 0.9, p: 'tuck', ph: 0, hot: 1 },
      { t: 1.9, p: 'half', cue: 'كمّل لحد ما تتقلب', ph: 0, hot: 1 },
      { t: 2.9, p: 'inv', cue: 'وسطك في مستوى العقلة ودراعك مفرود', ph: 1, hot: 1 },
      { t: 5.4, p: 'inv', cue: 'انزل بالراحة من غير مرجحة', ph: 2 },
      { t: 6.4, p: 'half', ph: 2 },
      { t: 7.4, p: 'tuck', ph: 2 },
      { t: 8.3, p: 'hang' },
      { t: 8.6, p: 'hang' },
    ],
  };

  E.germanhang = {
    name: 'German Hang', sub: 'Skin the cat → hang behind · gentle stretch', musclesAr: 'كتف أمامي · صدر · باي (إطالة)',
    muscles: ['shoulder', 'torso'], cam: { yaw: 35, el: 2, orbit: 6 },
    props: [FL, { pullbar: [0, 2.30] }],
    phases: ['قلب', 'نزول ورا', 'ثبات', 'رجوع'],
    poses: {
      hang: { ...muHang },
      tuck: { lock: 1, pelvis: [0.05, 1.40, 0], pitch: -40, arm: grip, leg: { flex: 120, knee: 130, plantar: 30 } },
      half: { lock: 1, pelvis: [-0.15, 1.75, 0], pitch: -110, arm: grip, leg: tuckLeg },
      inv: { lock: 1, pelvis: [0.0, 2.10, 0], pitch: -178, arm: grip, leg: tuckLeg },
      past: { lock: 1, pelvis: [0.2, 1.95, 0], pitch: -245, head: 10, arm: { ...grip, pole: [1, 0.2, 0.4] }, leg: { flex: 80, knee: 90, plantar: 30 } },
      german: { lock: 1, pelvis: [0.3, 1.55, 0], pitch: -312, head: 20, arm: { ...grip, pole: [1, 0.2, 0.4] }, leg: { flex: 10, knee: 20, plantar: 30 } },
    },
    seq: [
      { t: 0, p: 'hang', cue: 'ارفع رجلك ولفّها من بين دراعك', ph: 0, hot: 1 },
      { t: 0.9, p: 'tuck', ph: 0 },
      { t: 1.9, p: 'half', ph: 0 },
      { t: 2.9, p: 'inv', ph: 0 },
      { t: 4.0, p: 'past', cue: 'نزّل رجلك ورا ضهرك ببطء', ph: 1 },
      { t: 5.2, p: 'german', cue: 'ثبّت لما تحس بشد خفيف', ph: 2, hot: 1 },
      { t: 7.4, p: 'german', cue: 'ارجع بنفس الطريق', ph: 3 },
      { t: 8.5, p: 'past', ph: 3 },
      { t: 9.6, p: 'inv', ph: 3 },
      { t: 10.6, p: 'half', ph: 3 },
      { t: 11.5, p: 'tuck', ph: 3 },
      { t: 12.4, p: 'hang' },
      { t: 12.7, p: 'hang' },
    ],
  };

  // vertical flag: inverted beside the pole; R (far) arm pushes from below, L (near) arm pulls at hip level
  const vfArms = { L: { t: [0.0, 1.80, 0.24], pole: [0, 0, -1] }, R: { t: [0.0, 0.79, 0.22], pole: [1, 0, -0.2] } };
  E.vflag = {
    name: 'Vertical Flag', sub: 'Bottom arm pushes · top arm pulls', musclesAr: 'جوانب · كتف · لاتس',
    muscles: ['torso', 'shoulder', 'upperarm'], cam: { yaw: 55, el: 12, orbit: 8 },
    props: [FL, { pole: [0, 0.27, 3.0] }],
    phases: ['طلوع', 'ثبات', 'نزول'],
    poses: {
      tuck: { pelvis: [0.0, 1.66, 0], pitch: 180, head: 0, arm: vfArms, leg: { flex: 110, knee: 120, plantar: 30 } },
      vert: { pelvis: [0.0, 1.72, 0], pitch: 180, head: 0, arm: vfArms, leg: { flex: 2, knee: 4, plantar: 40 } },
    },
    seq: [
      { t: 0, p: 'tuck', cue: 'الإيد اللي تحت بتزق', ph: 0 },
      { t: 0.4, p: 'tuck', cue: 'افرد رجلك لفوق جنب العمود', ph: 0, hot: 1 },
      { t: 1.6, p: 'vert', cue: 'جسمك عمودي ودراعك اللي تحت مفرود', ph: 1, hot: 1 },
      { t: 4.0, p: 'vert', cue: 'رجّع ركبك بالراحة', ph: 2 },
      { t: 5.2, p: 'tuck' },
      { t: 5.5, p: 'tuck' },
    ],
  };

  const pltHand = { t: [0, 0.19, 0.25], zmirror: 1, pole: [-1, 0, 0.2] };
  E.tuckl = {
    name: 'Tuck L-sit', sub: 'Push down · knees to chest', musclesAr: 'بطن · تراي · كتف سفلي',
    muscles: ['torso', 'upperarm'], cam: { yaw: 40, el: 6, orbit: 6, zoom: 1.3 },
    props: [FL, { plt: [0.17, 0.25, 0] }],
    phases: ['ثبات', 'رفع', 'شيل', 'نزول'],
    poses: {
      sup: { lock: 1, pelvis: [-0.02, 0.39, 0], pitch: 0, arm: pltHand, leg: { flex: 72, knee: 0, plantar: 0 } },
      lift: { lock: 1, pelvis: [-0.02, 0.39, 0], pitch: 4, arm: pltHand, leg: { flex: 105, knee: 70, plantar: 0 } },
      tuck: { lock: 1, pelvis: [-0.02, 0.39, 0], pitch: 8, arm: pltHand, leg: { flex: 135, knee: 150, plantar: 0 } },
    },
    seq: [
      { t: 0, p: 'sup', cue: 'زق المتوازي وكتفك لتحت', ph: 0 },
      { t: 0.8, p: 'sup', cue: 'ارفع ركبك لصدرك', ph: 1, hot: 1 },
      { t: 1.4, p: 'lift', ph: 1, hot: 1 },
      { t: 2.1, p: 'tuck', cue: 'ثبّت ورجلك مش لامسة الأرض', ph: 2, hot: 1 },
      { t: 5.1, p: 'tuck', cue: 'نزّل رجلك بالراحة', ph: 3 },
      { t: 5.8, p: 'lift', ph: 3 },
      { t: 6.4, p: 'sup' },
      { t: 6.7, p: 'sup' },
    ],
  };

  const pkHands = { t: [0.80, 0.03, 0.20], zmirror: 1, pole: [-1, 0.2, 0.5] };
  const pkLeg = { t: [0.11, 0.07, 0.10], zmirror: 1, pole: [1, 0.3, 0], toe: [1, 0, 0] };
  E.pikepu = {
    name: 'Pike Push-up', sub: 'Hips high · head goes in front of the hands', musclesAr: 'كتف أمامي · تراي',
    muscles: ['shoulder', 'upperarm'], cam: { yaw: 60, el: 8, orbit: 6, zoom: 1.3 },
    props: [FL],
    phases: ['نزول', 'تحت', 'دفع', 'فوق'],
    poses: {
      top: { lock: 1, pelvis: [0.47, 0.98, 0], pitch: 135, head: 12, arm: pkHands, leg: pkLeg },
      bottom: { lock: 0, pelvis: [0.52, 0.78, 0], pitch: 152, head: 25, arm: pkHands, leg: pkLeg },
    },
    seq: [
      { t: 0, p: 'top', cue: 'وسطك عالي وجسمك V مقلوب', ph: 3 },
      { t: 0.3, p: 'top', cue: 'نزّل راسك قدام إيدك', ph: 0 },
      { t: 1.9, p: 'bottom', cue: 'كوعك لورا مش للجنب', ph: 1 },
      { t: 2.2, p: 'bottom', cue: 'ادفع لحد ما تتفرد', ph: 2, hot: 1 },
      { t: 3.1, p: 'top', ph: 3 },
      { t: 3.4, p: 'top' },
    ],
  };

  const leanHands = { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0, 0.4] };
  E.pllean = {
    name: 'Planche Leans', sub: 'Shoulders past the hands · arms locked', musclesAr: 'كتف أمامي · سيراتس · رسغ',
    muscles: ['shoulder', 'torso'], cam: { yaw: 25, el: 8, orbit: 6 },
    props: [FL],
    phases: ['ميل', 'ثبات', 'رجوع'],
    poses: {
      plank: { lock: 1, pelvis: [-0.43, 0.48, 0], pitch: 66, head: 10, arm: leanHands, leg: { t: [-1.25, 0.12, 0.1], zmirror: 1, pole: [0, 1, 0], toe: [0.94, -0.33, 0] } },
      lean: { lock: 1, pelvis: [-0.24, 0.45, 0], pitch: 72, head: 18, protract: 0.03, arm: leanHands, leg: { t: [-1.07, 0.14, 0.1], zmirror: 1, pole: [0, 1, 0], toe: [0.85, -0.45, 0] } },
    },
    seq: [
      { t: 0, p: 'plank', cue: 'وضع الضغط ودراعك مفرود', ph: 0 },
      { t: 0.4, p: 'plank', cue: 'ميل بكتفك لقدام إيدك', ph: 0, hot: 1 },
      { t: 1.8, p: 'lean', cue: 'زق الأرض وضهرك مدوّر سنة', ph: 1, hot: 1 },
      { t: 4.2, p: 'lean', cue: 'ارجع بالراحة', ph: 2 },
      { t: 5.3, p: 'plank' },
      { t: 5.6, p: 'plank' },
    ],
  };

  /* ---------------- running (treadmill) ---------------- */
  const run = (lean, k, dur, cueA, sub) => {
    const Y = 0.08; // treadmill deck
    const A = { pelvis: [0, 0.885 + Y, 0], pitch: lean, head: -lean * 0.6,
      arm: { L: { flex: -35 * k, abd: 8, elbow: 95 }, R: { flex: 35 * k, abd: 8, elbow: 80 } },
      leg: { L: { flex: 25 * k, knee: 12, plantar: 0 }, R: { flex: -15 * k, knee: 70 * k, plantar: 45 } } };
    const Bp = { pelvis: [0, 0.905 + Y, 0], pitch: lean, head: -lean * 0.6,
      arm: { L: { flex: 0, abd: 8, elbow: 90 }, R: { flex: 0, abd: 8, elbow: 90 } },
      leg: { L: { flex: 2, knee: 22, plantar: 10 }, R: { flex: 30 * k, knee: 100 * k, plantar: 30 } } };
    const mirror = P => ({ ...P, arm: { L: P.arm.R, R: P.arm.L }, leg: { L: P.leg.R, R: P.leg.L } });
    const seq = []; let t = 0;
    for (let c = 0; c < 4; c++) {
      seq.push({ t, p: 'a', cue: c < 2 ? cueA[0] : cueA[1], ph: 0, hot: 1 }); t += dur / 2;
      seq.push({ t, p: 'b', ph: 0, hot: 1 }); t += dur / 2;
      seq.push({ t, p: 'c', ph: 1, hot: 1 }); t += dur / 2;
      seq.push({ t, p: 'd', ph: 1, hot: 1 }); t += dur / 2;
    }
    seq.push({ t, p: 'a' });
    return { sub, muscles: ['thigh', 'shank', 'hips'], cam: { yaw: 18, el: 6, orbit: 4 },
      props: [FL, { tread: 1 }], phases: ['شمال', 'يمين'],
      poses: { a: A, b: Bp, c: mirror(A), d: mirror(Bp) }, seq };
  };
  E.run = { name: 'Zone 2 Run', musclesAr: 'رجل · قلب ورئة', ...run(6, 0.8, 0.36, ['خطوات قصيرة وسريعة', 'تقدر تتكلم وإنت بتجري'], 'Easy pace · you can still talk') };
  E.intervals = { name: 'Intervals', musclesAr: 'رجل · قلب ورئة', ...run(12, 1.15, 0.3, ['جري سريع وقوي', 'دراعك بتشتغل معاك'], 'Hard pace · then walk to recover') };
}
