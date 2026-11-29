// Batch 3: every library exercise and alternative-ladder step that had no motion yet.
// Many are built from earlier specs, changing only the props, the cues or a single limb.
export default function (E) {
  const FL = { floor: 0, cx: 0 };
  const S = rows => rows.map(([t, p, cue, ph, hot]) => ({ t, p, cue: cue ?? undefined, ph, hot }));
  const L = (flex, knee = 0, abd = 0, plantar = 30) => ({ flex, knee, abd, plantar });
  const STAND = (x = 0, z = 0.14) => ({ t: [x, 0.07, z], zmirror: 1, pole: [1, 0, 0.2], toe: [1, 0, 0.15] });
  const noProp = (ex, key) => ex.props.filter(p => !(key in p));
  const reps = (a, b, cueA, cueB, d1 = 1.0, hold = 0.4, d2 = 1.8) => S([[0, a, cueA, 0, 1], [d1, b, null, 1, 1], [d1 + hold, b, cueB, 2], [d1 + hold + d2, a], [d1 + hold + d2 + 0.3, a]]);
  const mk = (name, sub, musclesAr, muscles, cam, props, poses, seq, phases = ['شغل', 'فوق', 'رجوع']) => ({ name, sub, musclesAr, muscles, cam, props, poses, seq, phases });

  /* ---------- chest and pushing ---------- */
  E.dbbench = { ...E.bench, name: 'DB Bench Press', sub: 'Dumbbells · elbows ~45°', props: [...noProp(E.bench, 'barbell'), { db: 'both', ax: 'z' }] };
  E.inclinebb = { ...E.incdb, name: 'Incline Barbell Press', sub: 'Bar to upper chest', props: [...noProp(E.incdb, 'db'), { barbell: 'hands' }] };
  const puHands = (z = 0.21, pole = [-1, 0.6, 0.45]) => ({ t: [0, 0.03, z], zmirror: 1, pole });
  const puLeg = { t: [-1.25, 0.12, 0.1], zmirror: 1, pole: [0, 1, 0], toe: [0.94, -0.33, 0] };
  const pushPoses = (z, pole) => ({
    top: { lock: 1, pelvis: [-0.43, 0.48, 0], pitch: 66, head: 10, arm: puHands(z, pole), leg: puLeg },
    bottom: { lock: 0, pelvis: [-0.47, 0.22, 0], pitch: 82, head: 12, arm: puHands(z, pole), leg: puLeg },
  });
  const pushCam = { yaw: 30, el: 8, orbit: 6 };
  E.pushups = mk('Push-ups', 'Body in one line · chest to the floor', 'صدر · تراي · كتف أمامي', ['torso', 'upperarm', 'shoulder'], pushCam, [FL], pushPoses(0.21, [-1, 0.6, 0.45]),
    reps('top', 'bottom', 'انزل وجسمك خط واحد', 'ادفع الأرض', 1.4, 0.2, 0.9), ['نزول', 'تحت', 'دفع']);
  E.wpushups = { ...E.pushups, name: 'Weighted Push-ups', sub: 'Plate on the back', props: [FL, { hipplate: 1 }] };
  E.cgpushups = mk('Close-grip Push-ups', 'Hands narrow · elbows by the ribs', 'تراي · صدر', ['upperarm', 'torso'], pushCam, [FL], pushPoses(0.12, [-1, 0.5, 0.05]),
    reps('top', 'bottom', 'كوعك جنب ضلوعك', 'ادفع لحد ما تتفرد', 1.4, 0.2, 0.9), ['نزول', 'تحت', 'دفع']);
  const flyLeg = STAND(-0.05, 0.17);
  const fly = (yA, yB, anchorY, name, sub) => mk(name, sub, 'صدر', ['torso', 'shoulder'], { yaw: 60, el: 10, orbit: 6 },
    [FL, { cable: [-0.15, anchorY, 1.2], from: 'L', tower: [0, 0.1] }, { cable: [-0.15, anchorY, -1.2], from: 'R', tower: [0, -0.1] }],
    { open: { pelvis: [0, 0.92, 0], pitch: 10, arm: { t: [0.05, yA, 0.72], zmirror: 1, pole: [0, -0.4, 1] }, leg: flyLeg },
      close: { pelvis: [0, 0.92, 0], pitch: 10, arm: { t: [0.52, yB, 0.06], zmirror: 1, pole: [0, -0.4, 1] }, leg: flyLeg } },
    reps('open', 'close', 'ضم إيدك قدام صدرك', 'افتح بالراحة لحد ما تحس بالشد', 1.0, 0.5, 1.8));
  E.cablefly = fly(1.38, 1.28, 1.9, 'Cable Fly', 'Arms slightly bent · hug a tree');
  E.lowhighfly = fly(0.85, 1.42, 0.3, 'Low-to-High Cable Fly', 'From the hips up to chin height');
  E.ringdips = { ...E.dips, name: 'Ring Dips', sub: 'Turn the rings out at the top', props: [FL, { rings: 2.8 }] };
  E.pikepushups = { ...E.pikepu, name: 'Pike Push-ups' };

  /* ---------- pulling ---------- */
  E.bandpullups = { ...E.wpull, name: 'Band-assisted Pull-ups', sub: 'Band under the feet', props: [...noProp(E.wpull, 'belt'), { band: 1 }] };
  const W = E.wpull.poses;
  const gripW = (zl, zr, pole) => ({ L: { t: [0, 2.29, zl], pole: pole || [0.35, -1, 0.6] }, R: { t: [0, 2.29, zr], pole: pole ? [pole[0], pole[1], -pole[2]] : [0.35, -1, -0.6] } });
  E.archer = mk('Archer Pull-up', 'Pull to one hand · other arm straight', 'لاتس · باي', ['upperarm', 'torso'], { yaw: 20, el: 4, orbit: 6 }, [FL, { pullbar: [0, 2.30] }],
    { hang: { ...W.hang, arm: gripW(0.62, -0.62) },
      L: { lock: 0, pelvis: [0.05, 1.70, 0.28], pitch: -12, roll: -8, arm: { L: { t: [0, 2.29, 0.62], pole: [0.2, -1, 0.5] }, R: { t: [0, 2.29, -0.62], pole: [0.2, -1, -0.6] } }, leg: L(15, 30) },
      R: { lock: 0, pelvis: [0.05, 1.70, -0.28], pitch: -12, roll: 8, arm: { L: { t: [0, 2.29, 0.62], pole: [0.2, -1, 0.6] }, R: { t: [0, 2.29, -0.62], pole: [0.2, -1, -0.5] } }, leg: L(15, 30) } },
    S([[0, 'hang', 'اسحب ناحية إيد واحدة', 0, 1], [1.1, 'L', 'الدراع التاني مفرود', 1, 1], [1.5, 'L', 'انزل بالراحة', 2], [3.0, 'hang', 'الناحية التانية', 0, 1], [4.1, 'R', null, 1, 1], [4.5, 'R', 'انزل بالراحة', 2], [6.0, 'hang'], [6.3, 'hang']]), ['سحب', 'فوق', 'نزول']);
  E.typewriter = { ...E.archer, name: 'Typewriter Pull-ups', sub: 'Up · slide side to side · down',
    poses: { ...E.archer.poses, mid: { lock: 0, pelvis: [0.05, 1.72, 0], pitch: -12, arm: gripW(0.62, -0.62, [0.2, -1, 0.6]), leg: L(15, 30) } },
    seq: S([[0, 'hang', 'اطلع فوق في النص', 0, 1], [1.1, 'mid', null, 1, 1], [1.4, 'mid', 'اتحرك ناحية إيد', 1, 1], [2.4, 'L', 'وبعدين التانية', 1, 1], [3.6, 'R', null, 1, 1], [4.6, 'mid', 'انزل بالراحة', 2], [6.2, 'hang'], [6.5, 'hang']]) };
  E.sapulldown = mk('Straight-arm Pulldown', 'Arms straight · bar to the hips', 'لاتس · بطن', ['torso', 'shoulder'], { yaw: 40, el: 6, orbit: 6 }, [FL, { cable: [1.15, 2.25, 0], tower: [0.12, 0] }, { hbar: 0.32 }],
    { up: { pelvis: [-0.05, 0.9, 0], pitch: 28, arm: { t: [0.55, 1.68, 0.24], zmirror: 1, pole: [0, 1, 0.3] }, leg: STAND(0, 0.15) },
      down: { pelvis: [-0.05, 0.9, 0], pitch: 28, arm: { t: [0.32, 0.86, 0.24], zmirror: 1, pole: [0, 1, 0.3] }, leg: STAND(0, 0.15) } },
    reps('up', 'down', 'اسحب لتحت ودراعك مفرود', 'ارجع بالراحة لفوق', 1.0, 0.5, 1.8));
  const scrLeg = { t: [0.66, 0.20, 0.13], zmirror: 1, pole: [0, 1, 0.3], toe: [0.35, 1, 0.05] };
  E.cablerow = mk('Seated Cable Row', 'Chest up · handle to the belly', 'ضهر · لاتس · باي', ['torso', 'upperarm'], { yaw: 30, el: 8, orbit: 6 },
    [FL, { pad: [-0.02, 0.38, 0, 0.5, 0.08, 0.36, 0] }, { pad: [0.0, 0.17, 0, 0.12, 0.34, 0.26, 0], dark: 1, nofit: 1 }, { pad: [0.74, 0.22, 0, 0.06, 0.34, 0.5, -20] }, { cable: [1.55, 0.62, 0] }, { hbar: 0.06 }],
    { out: { pelvis: [0, 0.48, 0], pitch: 8, arm: { t: [0.66, 0.74, 0.05], zmirror: 1, pole: [0, -1, 0.6] }, leg: scrLeg },
      in: { pelvis: [0, 0.48, 0], pitch: -6, arm: { t: [0.20, 0.72, 0.09], zmirror: 1, pole: [-1, 0, 0.6] }, leg: scrLeg } },
    reps('out', 'in', 'اسحب لوسطك وصدرك لفوق', 'ارجع لحد ما ضهرك يتمد', 1.0, 0.5, 1.8));
  E.dbrow = mk('One-arm DB Row', 'Hand on the bench · elbow to the hip', 'لاتس · ضهر', ['torso', 'upperarm'], { yaw: 20, el: 10, orbit: 6 },
    [FL, { pad: [0.58, 0.48, -0.18, 0.7, 0.08, 0.3, 0] }, { pad: [0.58, 0.24, -0.18, 0.1, 0.44, 0.24, 0], dark: 1, nofit: 1 }, { db: 'both', side: 'L' }],
    { down: { pelvis: [-0.08, 0.86, 0], pitch: 72, head: 20, arm: { L: { t: [0.42, 0.24, 0.22], pole: [-1, 0, 0.3] }, R: { t: [0.62, 0.54, -0.2], pole: [-1, 0, -0.3] } }, leg: { L: { t: [-0.1, 0.07, 0.2], pole: [1, 0, 0.2], toe: [1, 0, 0.1] }, R: { t: [-0.15, 0.07, -0.2], pole: [1, 0, -0.2], toe: [1, 0, -0.1] } } },
      up: { pelvis: [-0.08, 0.86, 0], pitch: 72, head: 20, arm: { L: { t: [0.10, 0.62, 0.22], pole: [-1, 0.6, 0.3] }, R: { t: [0.62, 0.54, -0.2], pole: [-1, 0, -0.3] } }, leg: { L: { t: [-0.1, 0.07, 0.2], pole: [1, 0, 0.2], toe: [1, 0, 0.1] }, R: { t: [-0.15, 0.07, -0.2], pole: [1, 0, -0.2], toe: [1, 0, -0.1] } } } },
    reps('down', 'up', 'اسحب كوعك لوسطك', 'انزل لحد ما دراعك يتفرد', 1.0, 0.4, 1.6));
  const irLeg = { t: [1.32, 0.11, 0.12], zmirror: 1, pole: [0, 1, 0], toe: [0.4, 1, 0] };
  E.invrow = mk('Inverted Row', 'Body straight · chest to the bar', 'ضهر علوي · لاتس · باي', ['torso', 'upperarm'], { yaw: 25, el: 10, orbit: 6 }, [FL, { pullbar: [0, 0.95] }],
    { down: { lock: 1, pelvis: [0.45, 0.22, 0], pitch: -75, arm: { t: [0, 0.95, 0.30], zmirror: 1, pole: [0.4, -1, 0.6] }, leg: irLeg },
      up: { lock: 0, pelvis: [0.43, 0.57, 0], pitch: -60, head: 10, arm: { t: [0, 0.95, 0.30], zmirror: 1, pole: [0.4, -1, 0.6] }, leg: irLeg } },
    reps('down', 'up', 'اسحب صدرك للبار', 'انزل بتحكم', 1.0, 0.4, 1.6));

  /* ---------- shoulders and arms ---------- */
  E.reardelt = mk('Rear-delt Fly', 'Hinge · open the arms wide', 'كتف خلفي', ['shoulder'], { yaw: 60, el: 14, orbit: 6 }, [FL, { db: 'both' }],
    { down: { pelvis: [-0.12, 0.86, 0], pitch: 60, head: 15, arm: { flex: 58, abd: 6, elbow: 12 }, leg: STAND(0, 0.15) },
      up: { pelvis: [-0.12, 0.86, 0], pitch: 60, head: 15, arm: { flex: 58, abd: 82, elbow: 14 }, leg: STAND(0, 0.15) } },
    reps('down', 'up', 'افتح دراعك للجنب', 'نزّل بالراحة', 1.0, 0.4, 1.8));
  E.pullaparts = mk('Band Pull-aparts', 'Arms straight · band to the chest', 'كتف خلفي · ضهر علوي', ['shoulder'], { yaw: 70, el: 8, orbit: 6 }, [FL, { bandh: 1 }],
    { in: { pelvis: [0, 0.93, 0], pitch: 0, arm: { flex: 88, abd: 8, elbow: 2 }, leg: STAND() }, out: { pelvis: [0, 0.93, 0], pitch: 0, arm: { flex: 84, abd: 86, elbow: 2 }, leg: STAND() } },
    reps('in', 'out', 'افتح لحد صدرك', 'ارجع بالراحة', 0.9, 0.4, 1.4));
  E.arnold = { ...E.sdbpress, name: 'Arnold Press', sub: 'Palms in at the bottom · rotate as you press' };
  E.cablelat = { ...E.latraise, name: 'Cable Lateral Raise', sub: 'Constant tension the whole way', props: [FL, { cable: [0.0, 0.2, -0.75], from: 'L' }] };
  E.dbcurl = { ...E.hammer, name: 'DB Curl', sub: 'Turn the palm up as you lift', props: [FL, { db: 'both', ax: 'z' }] };
  E.ropecurl = { ...E.hammer, name: 'Rope Cable Curl', sub: 'Elbows still at the sides', props: [FL, { cable: [0.45, 0.15, 0], tower: [0.15, 0] }, { rope: 1 }] };
  E.pushdown = mk('Rope Pushdown', 'Elbows pinned · spread the rope at the bottom', 'تراي', ['upperarm'], { yaw: 40, el: 8, orbit: 6 }, [FL, { cable: [0.42, 2.25, 0], tower: [0.15, 0] }, { rope: 1 }],
    { up: { pelvis: [0, 0.92, 0], pitch: 10, arm: { t: [0.30, 1.22, 0.08], zmirror: 1, pole: [-1, -0.3, 0.2] }, leg: STAND(-0.05) }, down: { pelvis: [0, 0.92, 0], pitch: 10, arm: { t: [0.20, 0.80, 0.16], zmirror: 1, pole: [-1, -0.3, 0.2] }, leg: STAND(-0.05) } },
    reps('up', 'down', 'ادفع لتحت وافتح الحبل', 'ارجع لحد زاوية 90', 0.9, 0.4, 1.6));

  /* ---------- core ---------- */
  const hangLR = L(8, 15);
  E.hlr = mk('Hanging Leg Raises', 'No swing · legs to hip height or higher', 'بطن', ['torso', 'thigh'], { yaw: 35, el: 4, orbit: 6 }, [FL, { pullbar: [0, 2.30] }],
    { down: { ...W.hang, leg: L(4, 6) }, up: { ...W.hang, pitch: -10, leg: L(100, 4, 0, 40) } },
    reps('down', 'up', 'ارفع رجلك من غير مرجحة', 'نزّل بالراحة', 1.2, 0.4, 1.8));
  E.wipers = mk('Hanging Windshield Wipers', 'Legs up · sweep side to side', 'جوانب · بطن', ['torso'], { yaw: 70, el: 6, orbit: 6 }, [FL, { pullbar: [0, 2.30] }],
    { up: { ...W.hang, pitch: -14, leg: L(95, 4, 0, 40) }, l: { ...W.hang, pitch: -14, leg: { L: L(95, 4, 40, 40), R: L(95, 4, -40, 40) } }, r: { ...W.hang, pitch: -14, leg: { L: L(95, 4, -40, 40), R: L(95, 4, 40, 40) } }, down: { ...W.hang, leg: L(4, 6) } },
    S([[0, 'down', 'ارفع رجلك لفوق', 0, 1], [1.2, 'up', 'لف رجلك ناحية', 1, 1], [2.3, 'l', 'والناحية التانية', 1, 1], [3.6, 'r', null, 1, 1], [4.7, 'up', 'نزّل', 2], [6.0, 'down'], [6.3, 'down']]), ['رفع', 'لف', 'نزول']);
  const capArm = { t: [0.20, 1.27, 0.26], zmirror: 1, pole: [-1, -1, 0.2] };
  E.captain = mk('Captain Chair Knee Raises', 'Back on the pad · knees to the chest', 'بطن', ['torso', 'thigh'], { yaw: 40, el: 6, orbit: 6 },
    [FL, { pad: [-0.14, 1.3, 0, 0.08, 0.7, 0.4, 0] }, { pad: [0.12, 1.28, 0.3, 0.42, 0.06, 0.1, 0] }, { pad: [0.12, 1.28, -0.3, 0.42, 0.06, 0.1, 0] }],
    { down: { pelvis: [0.0, 1.0, 0], pitch: 0, dep: -0.04, arm: capArm, leg: L(4, 8) }, up: { pelvis: [0.0, 1.0, 0], pitch: -4, dep: -0.04, arm: capArm, leg: L(105, 110) } },
    reps('down', 'up', 'ارفع ركبك لصدرك', 'نزّل بالراحة', 1.0, 0.4, 1.6));
  const lyArms = { flex: 8, abd: 14, elbow: 0 };
  E.lyinglr = mk('Lying Leg Raises', 'Lower back stays down', 'بطن', ['torso', 'thigh'], { yaw: 30, el: 20, orbit: 6 }, [FL],
    { down: { pelvis: [0, 0.11, 0], pitch: -90, arm: lyArms, leg: L(10, 0, 0, 30) }, up: { pelvis: [0, 0.11, 0], pitch: -90, arm: lyArms, leg: L(88, 0, 0, 30) } },
    reps('down', 'up', 'ارفع رجلك مفرودة', 'نزّل من غير ما تلمس الأرض', 1.1, 0.3, 1.8));
  E.bandpallof = { ...E.pallof, name: 'Band Pallof Press' };
  const SP = E.sideplank.poses;
  E.splegraise = { ...E.sideplank, name: 'Side Plank Leg Raise', sub: 'Hips stay up · lift the top leg',
    poses: { a: { ...SP.up, leg: { L: L(0, 0, 0, 10), R: L(0, 0, 0, 10) } }, b: { ...SP.up, leg: { L: L(0, 0, 0, 10), R: L(0, 0, 38, 10) } }, down: { ...SP.down, leg: { L: L(0, 0, 0, 10), R: L(0, 0, 0, 10) } } },
    seq: S([[0, 'down', 'ارفع وسطك', 0, 1], [0.9, 'a', 'ارفع الرجل اللي فوق', 1, 1], [1.8, 'b', null, 1, 1], [2.6, 'a', 'تاني', 1, 1], [3.5, 'b', null, 1, 1], [4.3, 'a', 'نزّل بالراحة', 2], [5.2, 'down'], [5.5, 'down']]) };
  E.copenhagen = { ...E.sideplank, name: 'Copenhagen Plank', sub: 'Top leg on the bench · bottom leg free',
    props: [FL, { pad: [0.0, 0.14, -0.78, 0.4, 0.28, 0.62, 0], dark: 1 }],
    poses: { down: { ...SP.down, leg: { L: L(8, 40, 0, 10), R: L(0, 0, 0, 10) } }, up: { ...SP.up, leg: { L: L(8, 40, 0, 10), R: L(0, 0, 0, 10) } } } };
  E.wsideplank = { ...E.sideplank, name: 'Weighted Side Plank', sub: 'Plate on the top hip', props: [FL, { hipplate: 1 }] };
  E.woodchop = mk('Cable Woodchop', 'Turn from the hips and shoulders together', 'جوانب · بطن', ['torso'], { yaw: 55, el: 8, orbit: 6 }, [FL, { cable: [0.25, 2.1, 1.0], tower: [0, 0.12] }],
    { hi: { pelvis: [0, 0.9, 0], pitch: 0, yaw: 25, arm: { L: { t: [0.32, 1.72, 0.48], pole: [0, -1, 0] }, R: { t: [0.32, 1.72, 0.40], pole: [0, -1, 0] } }, leg: STAND(0, 0.2) },
      lo: { pelvis: [0, 0.84, 0], pitch: 15, yaw: -30, arm: { L: { t: [0.50, 0.78, -0.30], pole: [0, -1, 0] }, R: { t: [0.50, 0.78, -0.38], pole: [0, -1, 0] } }, leg: STAND(0, 0.2) } },
    reps('hi', 'lo', 'اسحب بالعرض لتحت', 'ارجع بتحكم', 1.0, 0.3, 1.6));
  const awLeg = { t: [-0.55, 0.07, 0.12], zmirror: 1, pole: [0, -1, 0.2], toe: [-1, 0.05, 0] };
  E.abwheel = mk('Ab Wheel Rollout', 'From the knees · back stays flat', 'بطن · لاتس', ['torso'], { yaw: 25, el: 10, orbit: 6 }, [FL, { wheel: 1 }],
    { in: { lock: 1, pelvis: [-0.12, 0.58, 0], pitch: 38, head: 15, arm: { t: [0.22, 0.10, 0.14], zmirror: 1, pole: [-1, 0, 0.3] }, leg: awLeg },
      out: { lock: 1, pelvis: [0.12, 0.36, 0], pitch: 78, head: 20, arm: { t: [0.95, 0.10, 0.14], zmirror: 1, pole: [-1, 0, 0.3] }, leg: awLeg } },
    reps('in', 'out', 'اطلع لقدام وضهرك مفرود', 'ارجع بقوة البطن', 1.6, 0.3, 1.4));
  const dfArm = { t: [-0.84, 0.50, 0.14], zmirror: 1, pole: [0, 1, 0.5] };
  const dfShoulder = [-0.58, 0.55];
  const dfPel = p => { const r = p * Math.PI / 180; return [dfShoulder[0] - 0.47 * Math.sin(r), dfShoulder[1] - 0.47 * Math.cos(r), 0]; };
  E.dragonneg = mk('Dragon Flag Negatives', 'Body straight · lower in 5 seconds', 'بطن · لاتس', ['torso'], { yaw: 25, el: 10, orbit: 6 },
    [FL, { pad: [-0.2, 0.42, 0, 1.4, 0.08, 0.32, 0] }, { pad: [-0.2, 0.2, 0, 0.1, 0.4, 0.26, 0], dark: 1, nofit: 1 }],
    { top: { pelvis: dfPel(-170), pitch: -170, arm: dfArm, leg: L(0, 0, 0, 40) }, mid: { pelvis: dfPel(-130), pitch: -130, arm: dfArm, leg: L(0, 0, 0, 40) }, low: { pelvis: dfPel(-100), pitch: -100, arm: dfArm, leg: L(0, 0, 0, 40) } },
    S([[0, 'top', 'جسمك مفرود لفوق', 0, 1], [0.6, 'top', 'انزل في 5 ثواني', 1, 1], [3.2, 'mid', null, 1, 1], [5.6, 'low', 'من غير ما وسطك يتثني', 1, 1], [6.2, 'low', 'ارجع لفوق', 2], [7.6, 'top'], [7.9, 'top']]), ['فوق', 'نزول', 'رجوع']);

  /* ---------- legs ---------- */
  const SQ = E.squat.poses;
  E.goblet = { ...E.squat, name: 'Goblet Squat', sub: 'Dumbbell at the chest · chest up', props: [FL, { db: 'mid' }],
    poses: { top: { ...SQ.top, pitch: 4, arm: { t: [0.20, 1.22, 0.05], zmirror: 1, pole: [0.2, -1, 0.6] } }, bottom: { ...SQ.bottom, pitch: 30, arm: { t: [0.30, 0.68, 0.05], zmirror: 1, pole: [0.2, -1, 0.6] } } } };
  E.frontsq = { ...E.squat, name: 'Front Squat (light)', sub: 'Bar on the front shoulders · elbows high', props: [FL, { barbell: 'hands' }],
    poses: { top: { ...SQ.top, pitch: 3, arm: { t: [0.17, 1.40, 0.2], zmirror: 1, pole: [1, -0.2, 0.3] } }, bottom: { ...SQ.bottom, pelvis: [-0.14, 0.38, 0], pitch: 30, arm: { t: [0.30, 0.83, 0.2], zmirror: 1, pole: [1, -0.2, 0.3] } } } };
  const lpArm = { t: [-0.05, 0.42, 0.30], zmirror: 1, pole: [0, -1, 0.3] };
  const lpBase = { pelvis: [0, 0.45, 0], pitch: -58, head: 18, arm: lpArm };
  const lpPlat = { pad: [0.78, 0.98, 0, 0.06, 0.62, 0.62, -45] };
  E.legpress = mk('Leg Press', 'Lower back stays on the pad', 'فخد أمامي · جلوتس', ['thigh', 'hips'], { yaw: 25, el: 8, orbit: 6 },
    [FL, { pad: [-0.32, 0.62, 0, 0.08, 0.7, 0.4, -32] }, { pad: [0.0, 0.36, 0, 0.42, 0.08, 0.4, 0] }, { pad: [0.0, 0.17, 0, 0.12, 0.34, 0.3, 0], dark: 1, nofit: 1 }],
    { out: { ...lpBase, leg: { t: [0.78, 1.0, 0.14], zmirror: 1, pole: [0, 1, 0.3], toe: [0.7, 0.7, 0.1] } }, in: { ...lpBase, leg: { t: [0.42, 0.74, 0.14], zmirror: 1, pole: [0, 1, 0.3], toe: [0.7, 0.7, 0.1] } } },
    reps('out', 'in', 'انزل لحد 90 وضهرك لازق', 'ادفع بنص رجلك', 1.6, 0.2, 1.0));
  E.legpress.poses.out.leg.t = [0.80, 1.02, 0.14];
  E.legpress.props.push({ pad: [0.86, 1.02, 0, 0.05, 0.55, 0.62, -45] });
  E.sllegpress = { ...E.legpress, name: 'Single-leg Leg Press', sub: 'One leg · keep the hips square',
    poses: { out: { ...E.legpress.poses.out, leg: { L: { t: [0.80, 1.02, 0.12], pole: [0, 1, 0.3], toe: [0.7, 0.7, 0.1] }, R: L(70, 95, 0, 20) } }, in: { ...E.legpress.poses.in, leg: { L: { t: [0.42, 0.74, 0.12], pole: [0, 1, 0.3], toe: [0.7, 0.7, 0.1] }, R: L(70, 95, 0, 20) } } } };
  E.lpcalf = { ...E.legpress, name: 'Leg Press Calf Raise', sub: 'Legs straight · push with the toes',
    poses: { a: { ...lpBase, leg: { t: [0.80, 1.02, 0.14], zmirror: 1, pole: [0, 1, 0.3], toe: [0.7, 0.7, 0.1] } }, b: { ...lpBase, leg: { t: [0.84, 1.07, 0.14], zmirror: 1, pole: [0, 1, 0.3], toe: [0.95, 0.3, 0.1] } } },
    seq: reps('a', 'b', 'ادفع بصوابعك', 'ارجع لآخر الشد', 0.8, 0.5, 1.4), muscles: ['shank'], musclesAr: 'سمانة' };
  const hkArm = { t: [0.12, 1.30, 0.26], zmirror: 1, pole: [0, -1, 0.5] };
  E.hack = mk('Hack Squat', 'Back on the pad · knees forward', 'فخد أمامي', ['thigh', 'hips'], { yaw: 25, el: 6, orbit: 6 },
    [FL, { pad: [-0.24, 1.05, 0, 0.08, 1.2, 0.4, -16] }],
    { top: { pelvis: [-0.10, 0.92, 0], pitch: -14, arm: hkArm, leg: { t: [0.22, 0.07, 0.17], zmirror: 1, pole: [1, 0.1, 0.4], toe: [1, 0, 0.2] } },
      bottom: { pelvis: [-0.17, 0.50, 0], pitch: -14, arm: { ...hkArm, t: [0.05, 0.88, 0.26] }, leg: { t: [0.22, 0.07, 0.17], zmirror: 1, pole: [1, 0.1, 0.4], toe: [1, 0, 0.2] } } },
    reps('top', 'bottom', 'انزل لحد 90 أو أكتر', 'ادفع بنص رجلك', 1.6, 0.2, 1.0), ['نزول', 'تحت', 'طلوع']);
  const lunge = (f) => ({ L: { t: [f * 0.36, f > 0 ? 0.07 : 0.14, 0.12], pole: [1, 0.1, 0.1], toe: f > 0 ? [1, 0, 0.1] : [0.85, -0.45, 0] }, R: { t: [-f * 0.36, f < 0 ? 0.07 : 0.14, -0.12], pole: [1, 0.1, -0.1], toe: f < 0 ? [1, 0, -0.1] : [0.85, -0.45, 0] } });
  E.lunges = mk('Walking Lunges', 'Long step · back knee near the floor', 'فخد أمامي · جلوتس', ['thigh', 'hips'], { yaw: 30, el: 8, orbit: 6 }, [FL, { db: 'both' }],
    { aUp: { pelvis: [0, 0.84, 0], pitch: 6, arm: { flex: 4, abd: 7, elbow: 6 }, leg: lunge(1) }, aDn: { pelvis: [0, 0.50, 0], pitch: 8, arm: { flex: 4, abd: 7, elbow: 6 }, leg: lunge(1) },
      bUp: { pelvis: [0, 0.84, 0], pitch: 6, arm: { flex: 4, abd: 7, elbow: 6 }, leg: lunge(-1) }, bDn: { pelvis: [0, 0.50, 0], pitch: 8, arm: { flex: 4, abd: 7, elbow: 6 }, leg: lunge(-1) } },
    S([[0, 'aUp', 'خطوة طويلة', 0, 1], [1.0, 'aDn', 'الركبة اللي ورا تقرب من الأرض', 1, 1], [1.3, 'aDn', null, 1], [2.2, 'aUp', 'بدّل الرجل', 2], [2.6, 'bUp', null, 0, 1], [3.6, 'bDn', null, 1, 1], [3.9, 'bDn', null, 1], [4.8, 'bUp'], [5.2, 'aUp']]), ['خطوة', 'تحت', 'طلوع']);
  E.sissy = mk('Sissy Squat', 'Knees forward · lean back · up on the toes', 'فخد أمامي', ['thigh'], { yaw: 30, el: 6, orbit: 6 }, [FL, { pole: [0.45, 0.4, 1.2] }],
    { top: { pelvis: [0, 0.93, 0], pitch: 0, arm: { L: { t: [0.42, 1.0, 0.38], pole: [0, -1, 0.3] }, R: { flex: 20, abd: 10, elbow: 30 } }, leg: { t: [0.05, 0.14, 0.13], zmirror: 1, pole: [1, 0, 0.1], toe: [0.85, -0.5, 0.1] } },
      bottom: { pelvis: [-0.02, 0.58, 0], pitch: -32, arm: { L: { t: [0.42, 0.85, 0.38], pole: [0, -1, 0.3] }, R: { flex: 40, abd: 10, elbow: 40 } }, leg: { t: [0.05, 0.15, 0.13], zmirror: 1, pole: [1, 0, 0.1], toe: [0.85, -0.5, 0.1] } } },
    reps('top', 'bottom', 'ركبك لقدام وميل لورا', 'ارجع بقوة الفخد', 1.6, 0.2, 1.2), ['نزول', 'تحت', 'طلوع']);
  const rdlLeg = { t: [0, 0.07, 0.13], zmirror: 1, pole: [1, 0, 0.2], toe: [1, 0, 0.15] };
  E.rdl = mk('Romanian Deadlift', 'Hips back · bar close · slight knee bend', 'خلفية · جلوتس', ['thigh', 'hips'], { yaw: 35, el: 8, orbit: 6 }, [FL, { barbell: 'hands' }],
    { top: { lock: 1, pelvis: [0, 0.92, 0], pitch: 3, arm: { t: [0.04, 0.74, 0.24], zmirror: 1, pole: [-1, 0, 0.2] }, leg: rdlLeg },
      bottom: { lock: 1, pelvis: [-0.22, 0.84, 0], pitch: 70, head: -15, arm: { t: [0.14, 0.42, 0.24], zmirror: 1, pole: [-1, 0, 0.2] }, leg: rdlLeg } },
    reps('top', 'bottom', 'وسطك لورا والبار لازق في رجلك', 'اطلع بالجلوتس', 1.8, 0.2, 1.2), ['نزول', 'تحت', 'طلوع']);
  const htLeg = { t: [0.38, 0.07, 0.17], zmirror: 1, pole: [1, 0.5, 0.3], toe: [1, 0, 0.2] };
  E.hipthrust = mk('Hip Thrust', 'Upper back on the bench · squeeze at the top', 'جلوتس · خلفية', ['hips', 'thigh'], { yaw: 25, el: 10, orbit: 6 },
    [FL, { pad: [-0.72, 0.40, 0, 0.36, 0.08, 1.0, 0] }, { pad: [-0.72, 0.19, 0, 0.3, 0.38, 0.8, 0], dark: 1, nofit: 1 }, { barbell: 'hip' }],
    { down: { pelvis: [-0.21, 0.22, 0], pitch: -45, head: 30, arm: { t: [-0.12, 0.34, 0.36], zmirror: 1, pole: [0, 1, 0.3] }, leg: htLeg },
      up: { pelvis: [-0.08, 0.50, 0], pitch: -80, head: 40, arm: { t: [-0.06, 0.64, 0.36], zmirror: 1, pole: [0, 1, 0.3] }, leg: htLeg } },
    reps('down', 'up', 'ارفع وسطك لحد ما يبقى مستقيم', 'نزّل بالراحة', 1.0, 0.6, 1.4), ['رفع', 'فوق', 'نزول']);
  const bxLeg = { t: [-0.46, 0.42, 0.12], zmirror: 1, pole: [0, -1, 0], toe: [0.4, -1, 0] };
  E.backext = mk('45° Back Extension', 'Back flat · up to a straight line', 'ضهر سفلي · جلوتس', ['torso', 'hips'], { yaw: 25, el: 8, orbit: 6 },
    [FL, { pad: [0.06, 0.86, 0, 0.36, 0.1, 0.4, 45] }, { pad: [-0.42, 0.36, 0, 0.12, 0.14, 0.5, 45] }, { pad: [-0.1, 0.4, 0, 0.12, 0.8, 0.3, 45], dark: 1, nofit: 1 }],
    { up: { pelvis: [-0.04, 0.96, 0], pitch: 45, arm: { flex: 40, abd: -15, elbow: 120 }, leg: bxLeg }, down: { pelvis: [-0.04, 0.96, 0], pitch: 125, head: -10, arm: { flex: 40, abd: -15, elbow: 120 }, leg: bxLeg } },
    reps('up', 'down', 'انزل وضهرك مفرود', 'اطلع لحد ما جسمك يبقى مستقيم', 1.5, 0.2, 1.2), ['نزول', 'تحت', 'طلوع']);
  E.seatedcurl = { ...E.legext, name: 'Seated Leg Curl', sub: 'Pad on the shins · curl down fully', musclesAr: 'خلفية',
    poses: { up: E.legext.poses.up, down: { ...E.legext.poses.down, leg: { flex: 92, knee: 100, plantar: 5 } } },
    props: E.legext.props.map(p => p.roller ? { roller: [0.02, 0.10, 0] } : p),
    seq: reps('up', 'down', 'اثني لتحت للآخر', 'ارجع بالراحة', 1.0, 0.4, 1.8) };
  const ndLeg = { t: [-0.43, 0.08, 0.12], zmirror: 1, pole: [0, -1, 0], toe: [-1, -0.2, 0] };
  E.nordic = mk('Nordic Curl Negative', 'Ankles fixed · fall forward slowly', 'خلفية', ['thigh'], { yaw: 25, el: 8, orbit: 6 }, [FL, { pad: [-0.1, 0.03, 0, 0.6, 0.06, 0.5, 0] }, { roller: [0.0, 0.07, 0] }],
    { up: { pelvis: [0, 0.52, 0], pitch: 0, arm: { flex: 30, abd: 10, elbow: 70 }, leg: ndLeg }, down: { pelvis: [0.38, 0.26, 0], pitch: 62, head: 10, arm: { flex: 70, abd: 10, elbow: 50 }, leg: ndLeg } },
    S([[0, 'up', 'جسمك مفرود من الركبة للراس', 0], [0.4, 'up', 'انزل لقدام ببطء', 1, 1], [4.4, 'down', 'اسند بإيدك', 1, 1], [4.8, 'down', 'ارجع', 2], [6.2, 'up'], [6.5, 'up']]), ['فوق', 'نزول', 'رجوع']);
  const scLeg = (y, toe) => ({ t: [0.02, y, 0.13], zmirror: 1, pole: [1, 0.4, 0.1], toe });
  E.seatedcalf = mk('Seated Calf Raise', 'Pad on the knees · full stretch', 'سمانة (السوليس)', ['shank'], { yaw: 30, el: 8, orbit: 6 },
    [FL, { pad: [-0.42, 0.42, 0, 0.42, 0.08, 0.38, 0] }, { pad: [-0.42, 0.2, 0, 0.12, 0.4, 0.28, 0], dark: 1, nofit: 1 }, { pad: [0.0, 0.03, 0, 0.3, 0.06, 0.4, 0] }],
    { down: { pelvis: [-0.44, 0.52, 0], pitch: 0, arm: { t: [0.0, 0.62, 0.22], zmirror: 1, pole: [0, -1, 0.5] }, leg: scLeg(0.10, [1, 0.25, 0.1]) },
      up: { pelvis: [-0.44, 0.58, 0], pitch: 0, arm: { t: [0.0, 0.68, 0.22], zmirror: 1, pole: [0, -1, 0.5] }, leg: scLeg(0.17, [0.8, -0.6, 0.1]) } },
    reps('down', 'up', 'اطلع على صوابعك', 'انزل لآخر الشد', 0.8, 0.6, 1.4));

  /* ---------- cardio machines ---------- */
  const bikePoses = () => {
    const c = [0.16, 0.30], r = 0.17, P = {};
    const base = { pelvis: [-0.16, 0.96, 0], pitch: 32, head: -20, arm: { t: [0.52, 1.08, 0.22], zmirror: 1, pole: [-0.5, -1, 0.6] } };
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2, b = a + Math.PI;
      P['p' + k] = { ...base, leg: { L: { t: [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), 0.12], pole: [1, 0.4, 0.1], toe: [1, -0.1, 0.05] }, R: { t: [c[0] + r * Math.cos(b), c[1] + r * Math.sin(b), -0.12], pole: [1, 0.4, -0.1], toe: [1, -0.1, -0.05] } } };
    }
    return P;
  };
  const bikeSeq = (dur, cue) => { const out = []; let t = 0; for (let n = 0; n < 6; n++) for (let k = 0; k < 4; k++) { out.push({ t, p: 'p' + k, cue: n === 0 && k === 0 ? cue : undefined, ph: 0, hot: 1 }); t += dur / 4; } out.push({ t, p: 'p0' }); return out; };
  const bikeProps = [FL, { crank: [0.16, 0.30, 0] }, { pad: [-0.2, 0.86, 0, 0.26, 0.06, 0.2, 0] }, { pad: [0.0, 0.46, 0, 0.08, 0.86, 0.12, 30], dark: 1, nofit: 1 }, { pad: [0.5, 1.03, 0, 0.06, 0.06, 0.55, 0] }, { pad: [0.42, 0.62, 0, 0.08, 0.8, 0.1, -12], dark: 1, nofit: 1 }];
  E.bike = mk('Bike Zone 2', 'Easy steady pace · you can still talk', 'رجل · قلب ورئة', ['thigh', 'shank'], { yaw: 20, el: 6, orbit: 4 }, bikeProps, bikePoses(), bikeSeq(1.0, 'رتم هادي وثابت'), ['بدال']);
  E.bikeint = { ...E.bike, name: 'Bike Intervals', sub: 'Hard rounds · easy recovery', seq: bikeSeq(0.6, 'بدال سريع وقوي') };
  const rowLeg = (x) => ({ t: [0.62, 0.30, 0.12], zmirror: 1, pole: [0, 1, 0.3], toe: [0.5, 0.85, 0] });
  E.rower = mk('Rower Intervals', 'Legs · back · arms, then back again', 'رجل · ضهر · قلب ورئة', ['thigh', 'torso', 'upperarm'], { yaw: 25, el: 8, orbit: 4 },
    [FL, { pad: [0.1, 0.12, 0, 1.9, 0.06, 0.2, 0], dark: 1 }, { seat: 'pel' }, { cable: [1.0, 0.42, 0] }, { hbar: 0.25 }, { pad: [0.66, 0.30, 0, 0.06, 0.3, 0.4, -30] }],
    { catch: { pelvis: [0.05, 0.30, 0], pitch: 25, head: -10, arm: { t: [0.62, 0.48, 0.12], zmirror: 1, pole: [0, -1, 0.5] }, leg: rowLeg() },
      drive: { pelvis: [-0.38, 0.30, 0], pitch: 5, arm: { t: [0.25, 0.50, 0.12], zmirror: 1, pole: [0, -1, 0.5] }, leg: rowLeg() },
      finish: { pelvis: [-0.40, 0.30, 0], pitch: -20, arm: { t: [-0.12, 0.62, 0.14], zmirror: 1, pole: [-1, 0, 0.6] }, leg: rowLeg() } },
    S([[0, 'catch', 'ادفع برجلك الأول', 0, 1], [0.55, 'drive', 'وبعدين ضهرك ودراعك', 0, 1], [0.95, 'finish', null, 0, 1], [1.2, 'finish', 'ارجع بالعكس', 1], [2.0, 'catch', null, 0, 1], [2.55, 'drive'], [2.95, 'finish'], [3.2, 'finish'], [4.0, 'catch']]), ['سحب', 'رجوع']);
  E.walk = { ...E.run, name: 'Incline Walk', sub: 'Brisk walk on an incline' };
  E.walk.seq = E.run.seq.map(k => ({ ...k, t: k.t * 1.7, cue: k.cue ? 'مشي سريع على ميل' : undefined }));
  E.carry = { ...E.run, name: 'Suitcase Carry', sub: 'Heavy dumbbell in one hand · stay tall', props: [FL, { db: 'both', side: 'L' }], musclesAr: 'جوانب · ساعد', muscles: ['torso', 'forearm'] };
  E.carry.poses = Object.fromEntries(Object.entries(E.run.poses).map(([k, P]) => [k, { ...P, pelvis: [0, 0.95, 0], pitch: 0, head: 0, arm: { L: { flex: 2, abd: 4, elbow: 4 }, R: { flex: 15, abd: 30, elbow: 10 } }, leg: { L: { ...P.leg.L, flex: P.leg.L.flex * 0.6, knee: P.leg.L.knee * 0.5, plantar: 8 }, R: { ...P.leg.R, flex: P.leg.R.flex * 0.6, knee: P.leg.R.knee * 0.5, plantar: 8 } } }]));
  E.carry.seq = E.run.seq.map(k => ({ ...k, t: k.t * 1.8, cue: k.cue ? 'امشي ومتميلش' : undefined }));
  E.carry.cam = { yaw: 70, el: 6, orbit: 4 };

  /* ---------- low-bar muscle-up ladder (Smith bar) ---------- */
  const SB = 1.30, sg = { t: [0, SB - 0.01, 0.28], zmirror: 1, pole: [0.35, -1, 0.6] };
  E.smithdips = { ...E.sbdips, name: 'Smith Straight-bar Dips', sub: 'Bar at hip height · lean over it', props: [FL, { pullbar: [0, SB] }],
    poses: { top: { ...E.sbdips.poses.top, pelvis: [-0.04, 1.40, 0], arm: { ...E.sbdips.poses.top.arm, t: [0, SB - 0.01, 0.27] } }, bottom: { ...E.sbdips.poses.bottom, pelvis: [-0.16, 1.02, 0], arm: { ...E.sbdips.poses.bottom.arm, t: [0, SB - 0.01, 0.27] } } } };
  const rl = (x, y) => ({ rel: 1, t: [x, y, 0.12], zmirror: 1, pole: [1, 0.3, 0], toe: [1, -0.2, 0.1] });
  const lowmu = {
    lean: { lock: 0, pelvis: [0.22, 0.52, 0], pitch: -32, arm: sg, leg: rl(0.30, -0.45) },
    pull: { lock: 0, pelvis: [0.14, 0.86, 0], pitch: -12, arm: { ...sg, pole: [0.2, -1, 0.7] }, leg: rl(0.18, -0.78) },
    over: { lock: 0, pelvis: [-0.07, 1.03, 0], pitch: 34, head: -8, arm: { ...sg, pole: [-1, -0.5, 0.4] }, leg: rl(-0.05, -0.80) },
    sup: { lock: 1, pelvis: [-0.04, 1.40, 0], pitch: 10, arm: { ...sg, pole: [-1, 0, 0.3] }, leg: rl(-0.12, -0.80) },
  };
  const lmuCam = { yaw: 30, el: 6, orbit: 6 };
  E.lowmutech = mk('Low-bar MU Technique (Smith)', 'Feet help a little · flip the chest over', 'لاتس · صدر · تراي', ['upperarm', 'torso', 'shoulder'], lmuCam, [FL, { pullbar: [0, SB] }], lowmu,
    S([[0, 'lean', 'ميل لورا تحت البار', 0], [0.6, 'lean', 'اسحب جامد ورجلك بتساعد سنة', 0, 1], [1.4, 'pull', null, 0, 1], [2.0, 'over', 'اقلب صدرك فوق البار', 1, 1], [2.8, 'sup', 'ادفع لحد ما تتفرد', 2, 1], [3.4, 'sup', 'انزل بالراحة', 3], [4.3, 'over'], [5.0, 'pull'], [5.7, 'lean'], [6.0, 'lean']]), ['سحب', 'انتقال', 'دفع', 'رجوع']);
  E.lowmuneg = { ...E.lowmutech, name: 'Low-bar MU Negatives', sub: 'Start on top · lower in 5 seconds',
    seq: S([[0, 'sup', 'ابدأ فوق البار', 0], [0.4, 'sup', 'انزل ببطء جدًا', 1, 1], [2.4, 'over', 'عدّي الانتقال بالراحة', 1, 1], [4.4, 'pull', null, 1, 1], [5.4, 'lean', 'ارجع فوق تاني', 2], [6.6, 'sup'], [6.9, 'sup']]) };
  E.jumpmu = { ...E.lowmutech, name: 'Jumping Low-bar Muscle-up', sub: 'Jump and pull at the same moment',
    poses: { ...lowmu, crouch: { lock: 0, pelvis: [0.05, 0.62, 0], pitch: 20, arm: { ...sg, pole: [0.2, -1, 0.7] }, leg: rl(0.08, -0.55) } },
    seq: S([[0, 'crouch', 'انزل سنة وانت ماسك البار', 0], [0.5, 'crouch', 'نط واسحب مع بعض', 0, 1], [0.9, 'pull', null, 0, 1], [1.3, 'over', 'اقلب فوق البار', 1, 1], [1.9, 'sup', 'ادفع', 2, 1], [2.5, 'sup', 'انزل بالراحة', 3], [3.4, 'over'], [4.1, 'pull'], [4.8, 'crouch'], [5.1, 'crouch']]) };
  E.rackflag = { ...E.fullflag, name: 'Rack-upright Flag' };
}
