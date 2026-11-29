// Exercise motion definitions. Units: meters, floor at y=0, figure faces +X at rest, +Z is the figure's left.
// Each pose = pelvis position + trunk pitch (deg forward from vertical) + hand/foot targets with bend (pole) hints.
// Key angles are derived from the biomechanics notes in motion-spec.md and checked by validate.py.
export default function (E) {
  const TOE20 = [0.94, 0, 0.34];

  E.squat = {
    name: 'Back Squat', sub: 'High-bar · 2s down · 1s up', musclesAr: 'فخد أمامي · جلوتس · أسفل الضهر',
    muscles: ['thigh', 'hips'], cam: { yaw: 38, el: 9, orbit: 6 },
    props: [{ floor: 0, cx: 0 }, { barbell: 'back' }],
    phases: ['نزول', 'تحت', 'طلوع', 'فوق'],
    poses: {
      top: { pelvis: [0.05, 0.93, 0], pitch: 6, arm: { at: 'backbar', w: 0.42, pole: [-0.6, -1, 0.35] },
        leg: { t: [0, 0.07, 0.17], zmirror: 1, pole: [1, 0.1, 0.45], toe: TOE20 } },
      bottom: { pelvis: [-0.19, 0.36, 0], pitch: 43, arm: { at: 'backbar', w: 0.42, pole: [-0.6, -1, 0.35] },
        leg: { t: [0, 0.07, 0.17], zmirror: 1, pole: [1, 0.1, 0.45], toe: TOE20 } },
    },
    seq: [
      { t: 0, p: 'top', cue: 'انزل ببطء والكعب في الأرض', ph: 0 },
      { t: 2.0, p: 'bottom', cue: 'ركبتك ماشية مع صوابع رجلك', ph: 1 },
      { t: 2.3, p: 'bottom', cue: 'ادفع الأرض واطلع', ph: 2, hot: 1 },
      { t: 3.3, p: 'top', cue: 'اقفل وسطك فوق', ph: 3 },
      { t: 3.9, p: 'top' },
    ],
  };

  const benchArm = (x, y) => ({ t: [x, y, 0.40], zmirror: 1, pole: [0.45, -1, 0.85] });
  const benchBase = { pelvis: [0.25, 0.53, 0], pitch: -84, head: -8,
    leg: { t: [0.62, 0.07, 0.28], zmirror: 1, pole: [0.2, 1, 0.3], toe: [1, 0, 0.15] } };
  E.bench = {
    name: 'Bench Press', sub: 'Bar path: shoulders → lower chest → shoulders', musclesAr: 'صدر · كتف أمامي · تراي',
    muscles: ['torso', 'upperarm', 'shoulder'], cam: { yaw: 62, el: 30, orbit: 6, zoom: 1.25 },
    props: [{ floor: 0, cx: 0 }, { bench: [-0.75, 0.45, 0.47], rack: -0.36 }, { barbell: 'hands' }],
    phases: ['نزول', 'لمسة', 'طلوع', 'فوق'],
    poses: {
      lock: { ...benchBase, arm: benchArm(-0.20, 1.20) },
      midD: { ...benchBase, arm: benchArm(-0.12, 0.94) },
      bottom: { ...benchBase, arm: benchArm(-0.02, 0.71) },
      midU: { ...benchBase, arm: benchArm(-0.10, 0.94) },
    },
    seq: [
      { t: 0, p: 'lock', cue: 'كتفك لورا ولتحت', ph: 3 },
      { t: 0.5, p: 'lock', cue: 'انزل على أسفل صدرك', ph: 0 },
      { t: 1.3, p: 'midD', ph: 0 },
      { t: 2.1, p: 'bottom', cue: 'الساعد عمودي تحت البار', ph: 1 },
      { t: 2.4, p: 'bottom', cue: 'ادفع لفوق ولورا ناحية كتفك', ph: 2, hot: 1 },
      { t: 3.0, p: 'midU', ph: 2, hot: 1 },
      { t: 3.5, p: 'lock' },
    ],
  };

  const grip = { t: [0, 2.29, 0.30], zmirror: 1, pole: [0.35, -1, 0.6] };
  E.wpull = {
    name: 'Weighted Pull-up', sub: 'Dead hang → chin over bar', musclesAr: 'لاتس · باي · ضهر علوي',
    muscles: ['upperarm', 'torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 },
    props: [{ floor: 0, cx: 0 }, { pullbar: [0, 2.30] }, { belt: 1 }],
    phases: ['طلوع', 'فوق', 'نزول', 'تحت'],
    poses: {
      hang: { pelvis: [0.03, 1.195, 0], pitch: -4, lock: 1, arm: grip, leg: { flex: 10, knee: 25, plantar: 30 } },
      top: { lock: 0, pelvis: [0.054, 1.724, 0], pitch: -14, head: 6, arm: grip, leg: { flex: 18, knee: 30, plantar: 30 } },
    },
    seq: [
      { t: 0, p: 'hang', cue: 'اسحب كوعك لتحت ناحية جنبك', ph: 0, hot: 1 },
      { t: 1.1, p: 'top', cue: 'دقنك فوق البار', ph: 1, hot: 1 },
      { t: 1.5, p: 'top', cue: 'انزل ببطء لحد ما دراعك يتفرد', ph: 2 },
      { t: 3.5, p: 'hang', cue: 'كتفك لتحت قبل العدة الجاية', ph: 3 },
      { t: 4.0, p: 'hang' },
    ],
  };

  const hsHands = x => ({ t: [x, 0.03, 0.20], zmirror: 1, pole: [-1, 0, 0.3] });
  E.handstand = {
    name: 'Chest-to-Wall Handstand', sub: 'Wall walk entry → straight-line hold', musclesAr: 'كتف · تراي · بطن',
    muscles: ['shoulder', 'upperarm', 'torso'], cam: { yaw: 58, el: 8, orbit: 6 },
    props: [{ floor: 0, cx: 0.7 }, { wall: 0 }],
    phases: ['طلوع', 'ثبات', 'نزول'],
    poses: {
      plank: { lock: 1, pelvis: [0.981, 0.675, 0], pitch: 93, head: 10, arm: hsHands(1.45),
        leg: { rel: 1, t: [-0.871, 0.045, 0.10], zmirror: 1, pole: [0, 1, 0], toe: [-1, -0.6, 0] } },
      pike: { lock: 1, pelvis: [0.47, 0.98, 0], pitch: 135, head: 12, arm: hsHands(0.80),
        leg: { rel: 1, t: [-0.36, 0.79, 0.10], zmirror: 1, pole: [1, 0.3, 0], toe: [-1, 0.4, 0] } },
      hs: { lock: 1, pelvis: [0.28, 1.12, 0], pitch: 176.3, head: 14, arm: hsHands(0.30),
        leg: { rel: 1, t: [-0.12, 0.86, 0.10], zmirror: 1, pole: [1, 0, 0], toe: [-0.6, 1, 0] } },
    },
    seq: [
      { t: 0, p: 'plank', cue: 'إيدك في الأرض ورجلك على الحيطة', ph: 0 },
      { t: 0.5, p: 'plank', cue: 'امشي برجلك لفوق وإيدك للحيطة', ph: 0 },
      { t: 2.1, p: 'pike', ph: 0 },
      { t: 3.7, p: 'hs', cue: 'جسمك خط واحد وصدرك للحيطة', ph: 1, hot: 1 },
      { t: 5.9, p: 'hs', cue: 'انزل بنفس الطريقة بالراحة', ph: 2 },
      { t: 7.3, p: 'pike', ph: 2 },
      { t: 8.7, p: 'plank' },
      { t: 9.0, p: 'plank' },
    ],
  };

  const plHands = { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0, 0.4] };
  E.planche = {
    name: 'Tuck Planche', sub: 'Crouch → lean → lift', musclesAr: 'كتف أمامي · سيراتس · بطن',
    muscles: ['shoulder', 'upperarm', 'torso'], cam: { yaw: 24, el: 6, orbit: 6, zoom: 1.75 },
    props: [{ floor: 0, cx: -0.1 }],
    phases: ['ميل', 'رفع', 'ثبات', 'نزول'],
    poses: {
      crouch: { lock: 1, pelvis: [-0.42, 0.48, 0], pitch: 70, head: 25, arm: plHands,
        leg: { t: [-0.38, 0.07, 0.13], zmirror: 1, pole: [1, -0.3, 0.45], toe: [1, 0, 0.2] } },
      lean: { lock: 1, pelvis: [-0.295, 0.545, 0], pitch: 82, protract: 0.03, head: 25, arm: plHands,
        leg: { t: [-0.38, 0.09, 0.12], zmirror: 1, pole: [1, -0.3, 0.4], toe: [1, -0.17, 0.1] } },
      tuck: { lock: 1, pelvis: [-0.28, 0.60, 0], pitch: 90, protract: 0.045, head: 25, arm: plHands,
        leg: { t: [-0.37, 0.35, 0.09], zmirror: 1, pole: [1, -0.3, 0.15], toe: [-1, 0.1, 0] } },
    },
    seq: [
      { t: 0, p: 'crouch', cue: 'إيدك في الأرض وصوابعك لبرّه شوية', ph: 0 },
      { t: 0.4, p: 'crouch', cue: 'ميل بكتفك لقدام إيدك', ph: 0 },
      { t: 1.6, p: 'lean', cue: 'ارفع رجلك وضهرك مدوّر سنة', ph: 1, hot: 1 },
      { t: 2.6, p: 'tuck', cue: 'دراعك مفرود وزق الأرض', ph: 2, hot: 1 },
      { t: 4.6, p: 'tuck', cue: 'نزّل رجلك بالراحة', ph: 3 },
      { t: 5.4, p: 'lean', ph: 3 },
      { t: 6.3, p: 'crouch' },
      { t: 6.6, p: 'crouch' },
    ],
  };
}
