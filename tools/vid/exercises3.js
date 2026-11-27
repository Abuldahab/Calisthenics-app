// Batch 2: remaining skill-ladder steps. Same conventions as exercises.js.
export default function (E) {
  const FL = { floor: 0, cx: 0 };
  const BAR = { pullbar: [0, 2.30] };
  const grip = { t: [0, 2.29, 0.30], zmirror: 1, pole: [0.35, -1, 0.6] };
  const S = rows => rows.map(([t, p, cue, ph, hot]) => ({ t, p, cue: cue ?? undefined, ph, hot }));
  const L = (flex, knee = 0, abd = 0, plantar = 30) => ({ flex, knee, abd, plantar });
  const hang = { pelvis: [0.03, 1.195, 0], pitch: -4, lock: 1, arm: grip, leg: L(8, 15) };

  /* ---------- hangs ---------- */
  E.activehang = {
    name: 'Active Hang', sub: 'Pull the shoulders down · arms stay straight', musclesAr: 'لاتس · ترابيس سفلي',
    muscles: ['torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 }, props: [FL, BAR], phases: ['مرتخي', 'نشط'],
    poses: { passive: { ...hang, dep: -0.05 }, active: { ...hang, dep: 0.06 } },
    seq: S([[0, 'passive', 'تعليقة عادية وكتفك عند ودنك', 0], [1.0, 'passive', 'شد كتفك لتحت بعيد عن ودنك', 0, 1], [1.9, 'active', 'ثبّت ودراعك مفرود', 1, 1], [4.4, 'active', 'ارجع بالراحة', 0], [5.3, 'passive'], [5.6, 'passive']]),
  };
  E.scappull = {
    name: 'Scapula Pull-ups', sub: 'Small move from the shoulders only', musclesAr: 'لاتس · ترابيس سفلي',
    muscles: ['torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 }, props: [FL, BAR], phases: ['شد', 'رجوع'],
    poses: { passive: { ...hang, dep: -0.05 }, active: { ...hang, dep: 0.07 } },
    seq: S([[0, 'passive', 'ادفع العقلة لتحت بكتفك', 0, 1], [0.8, 'active', 'كوعك مايتثنيش', 0, 1], [1.2, 'active', 'ارجع ببطء', 1], [2.1, 'passive', 'كرر', 0, 1], [2.9, 'active', 'كوعك مايتثنيش', 0, 1], [3.3, 'active', 'ارجع ببطء', 1], [4.2, 'passive'], [4.4, 'passive']]),
  };

  E.hollow = {
    name: 'Hollow Body Hold', sub: 'Lower back glued to the floor', musclesAr: 'بطن',
    muscles: ['torso'], cam: { yaw: 25, el: 18, orbit: 6 }, props: [FL], phases: ['دخول', 'ثبات', 'راحة'],
    poses: {
      flat: { pelvis: [0, 0.11, 0], pitch: -90, head: 0, arm: { flex: 170, abd: 0, elbow: 0 }, leg: L(0, 0, 0, 20) },
      hold: { pelvis: [0, 0.11, 0], pitch: -76, head: 28, arm: { flex: 158, abd: 0, elbow: 0 }, leg: L(22, 0, 0, 40) },
    },
    seq: S([[0, 'flat', 'ضهرك لازق في الأرض', 0], [0.6, 'flat', 'ارفع كتفك ورجلك سنة', 0, 1], [1.6, 'hold', 'ثبّت وجسمك شكل الموزة', 1, 1], [4.6, 'hold', 'نزّل بالراحة', 2], [5.5, 'flat'], [5.8, 'flat']]),
  };

  /* ---------- front lever family ---------- */
  const flPose = (legs, pitch = -90) => ({ lock: 1, pelvis: [0.35, 1.67, 0], pitch, head: -6, arm: grip, leg: legs });
  const tuckIn = { lock: 1, pelvis: [0.05, 1.40, 0], pitch: -40, arm: grip, leg: L(120, 130) };
  const FLV = {
    tuck: { L: L(125, 140), R: L(125, 140) }, adv: { L: L(85, 100), R: L(85, 100) },
    one: { L: L(115, 130), R: L(0, 0) }, strad: { L: L(0, 0, 32), R: L(0, 0, 32) }, full: { L: L(0, 0), R: L(0, 0) },
  };
  const tuckLR = { L: L(120, 130), R: L(120, 130) };
  const hangLR = { L: L(8, 15), R: L(8, 15) };
  const lever = (id, name, sub, legs, cueHold) => {
    E[id] = {
      name, sub, musclesAr: 'لاتس · بطن · كتف خلفي', muscles: ['torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 },
      props: [FL, BAR], phases: ['طلوع', 'ثبات', 'نزول'],
      poses: { hang: { ...hang, leg: hangLR }, tin: { ...tuckIn, leg: tuckLR }, lt: flPose(tuckLR), lf: flPose(legs) },
      seq: S([[0, 'hang', 'شد كتفك لتحت', 0], [0.4, 'hang', 'ارفع ركبك ودراعك مفرود', 0, 1], [1.3, 'tin', null, 0, 1], [2.3, 'lt', 'جسمك أفقي', 0, 1],
        [3.4, 'lf', cueHold, 1, 1], [6.1, 'lf', 'انزل بالراحة', 2], [7.1, 'lt', null, 2], [8.0, 'tin', null, 2], [8.9, 'hang'], [9.2, 'hang']]),
    };
  };
  lever('tuckfl', 'Tuck Front Lever', 'Knees to chest · hips at shoulder level', FLV.tuck, 'وسطك في مستوى كتفك');
  lever('advtuckfl', 'Advanced Tuck Front Lever', 'Back flat · knees at 90°', FLV.adv, 'ضهرك مفرود وركبك 90');
  lever('onelegfl', 'One-leg Front Lever', 'One leg straight · switch legs each set', FLV.one, 'رجل مفرودة والتانية مكوّرة');
  lever('straddlefl', 'Straddle Front Lever', 'Legs wide and straight', FLV.strad, 'رجلك مفتوحة ومفرودة');
  lever('fullfl', 'Front Lever', 'Straight line from head to toes', FLV.full, 'جسمك خط واحد');
  E.tuckflneg = {
    name: 'Tuck Front Lever Negatives', sub: 'From inverted hang · lower in 5 seconds', musclesAr: 'لاتس · بطن',
    muscles: ['torso', 'shoulder'], cam: { yaw: 30, el: 4, orbit: 6 }, props: [FL, BAR], phases: ['قلب', 'نزول بطيء', 'رجوع'],
    poses: {
      hang: { ...hang, leg: hangLR }, tin: { ...tuckIn, leg: tuckLR },
      half: { lock: 1, pelvis: [-0.15, 1.75, 0], pitch: -110, arm: grip, leg: tuckLR },
      inv: { lock: 1, pelvis: [0.0, 2.10, 0], pitch: -178, arm: grip, leg: tuckLR },
      lt: flPose(tuckLR),
    },
    seq: S([[0, 'hang', 'اتقلب لفوق', 0, 1], [0.9, 'tin', null, 0, 1], [1.8, 'half', null, 0, 1], [2.7, 'inv', 'من التعليقة المقلوبة', 0], [3.1, 'inv', 'انزل ببطء ودراعك مفرود', 1, 1],
      [6.4, 'lt', 'وقّف في الأفقي لو تقدر', 1, 1], [7.2, 'lt', 'انزل خالص', 2], [8.1, 'tin', null, 2], [9.0, 'hang'], [9.3, 'hang']]),
  };

  /* ---------- back lever family ---------- */
  const blArm = { ...grip, pole: [1, 0.2, 0.4] };
  const blPose = legs => ({ lock: 1, pelvis: [-0.12, 1.77, 0], pitch: -270, head: 18, arm: blArm, leg: legs });
  const blBase = {
    hang: { ...hang, leg: hangLR }, tin: { ...tuckIn, leg: tuckLR },
    half: { lock: 1, pelvis: [-0.15, 1.75, 0], pitch: -110, arm: grip, leg: tuckLR },
    inv: { lock: 1, pelvis: [0.0, 2.10, 0], pitch: -178, arm: grip, leg: tuckLR },
    bt: blPose(tuckLR),
  };
  const blv = (id, name, sub, legs, cue) => {
    E[id] = {
      name, sub, musclesAr: 'كتف أمامي · باي · ضهر سفلي', muscles: ['shoulder', 'upperarm', 'torso'], cam: { yaw: 30, el: 4, orbit: 6 },
      props: [FL, BAR], phases: ['قلب', 'نزول', 'ثبات', 'رجوع'],
      poses: { ...blBase, bf: blPose(legs) },
      seq: S([[0, 'hang', 'ارفع ركبك واتقلب', 0, 1], [0.9, 'tin', null, 0, 1], [1.8, 'half', null, 0], [2.7, 'inv', 'انزل لورا ببطء', 1], [4.0, 'bt', null, 1, 1],
        [5.0, 'bf', cue, 2, 1], [7.6, 'bf', 'ارجع لفوق بالراحة', 3], [8.6, 'bt', null, 3], [9.8, 'inv', null, 3], [10.7, 'half', null, 3], [11.6, 'tin', null, 3], [12.5, 'hang'], [12.8, 'hang']]),
    };
  };
  blv('tuckbl', 'Tuck Back Lever', 'From inverted · lower to horizontal', FLV.tuck, 'وسطك في مستوى كتفك ووشك للأرض');
  blv('advtuckbl', 'Advanced Tuck Back Lever', 'Back flat · knees at 90°', FLV.adv, 'ضهرك مفرود');
  blv('onelegbl', 'One-leg Back Lever', 'One leg straight', FLV.one, 'رجل مفرودة والتانية مكوّرة');
  blv('straddlebl', 'Straddle Back Lever', 'Legs wide · glutes tight', FLV.strad, 'رجلك مفتوحة واعصر الجلوتس');
  blv('fullbl', 'Back Lever', 'Straight line · face down', FLV.full, 'جسمك خط واحد');

  /* ---------- human flag family (roll: head points to the pole) ---------- */
  const POLE = { pole: [0, 0.27, 3.0] };
  const flagArms = () => ({ L: { t: [0.02, 0.47, 0.25], pole: [0.3, -0.2, -1] }, R: { t: [0.02, 1.82, 0.25], pole: [0.3, 1, -0.2] } });
  const flagPose = (roll, legs, pel = [0, 1.2, -0.55]) => ({ pelvis: pel, roll, pitch: 0, arm: flagArms(), leg: legs });
  const vertTuck = { L: L(110, 120), R: L(110, 120) };
  const flagv = (id, name, sub, legs, cue, roll = 90) => {
    E[id] = {
      name, sub, musclesAr: 'جوانب · لاتس · كتف', muscles: ['torso', 'shoulder', 'upperarm'], cam: { yaw: 45, el: 8, orbit: 6, zoom: 1.35 },
      props: [FL, POLE], phases: ['تحضير', 'نزول للأفقي', 'ثبات', 'رجوع'],
      poses: { up: flagPose(120, vertTuck, [0, 1.40, -0.49]), ft: flagPose(roll, vertTuck), ff: flagPose(roll, legs) },
      seq: S([[0, 'up', 'الإيد اللي تحت بتزق واللي فوق بتشد', 0, 1], [0.8, 'up', 'نزّل جسمك للأفقي', 1, 1], [2.2, 'ft', null, 1, 1], [3.3, 'ff', cue, 2, 1],
        [5.9, 'ff', 'ارجع بالراحة', 3], [6.9, 'ft', null, 3], [8.1, 'up'], [8.4, 'up']]),
    };
  };
  flagv('tuckflag', 'Tuck Flag', 'Knees tucked · body sideways', vertTuck, 'ركبك لصدرك وجسمك أفقي');
  flagv('onelegflag', 'One-leg Flag', 'One leg straight', { L: L(110, 120), R: L(0, 0) }, 'رجل مفرودة والتانية مكوّرة');
  flagv('straddleflag', 'Straddle Flag', 'Legs wide · bottom arm locked', { L: L(0, 0, 30), R: L(0, 0, 30) }, 'رجلك مفتوحة ودراعك اللي تحت مفرود');
  flagv('fullflag', 'Human Flag', 'Straight line beside the pole', { L: L(0, 0), R: L(0, 0) }, 'جسمك خط واحد');
  E.vflagneg = {
    name: 'Vertical Flag Negatives', sub: 'From vertical · lower slowly toward horizontal', musclesAr: 'جوانب · لاتس · كتف',
    muscles: ['torso', 'shoulder', 'upperarm'], cam: { yaw: 45, el: 8, orbit: 6, zoom: 1.35 }, props: [FL, POLE], phases: ['عمودي', 'نزول بطيء', 'رجوع'],
    poses: { v: flagPose(135, { L: L(30, 60), R: L(30, 60) }, [0, 1.48, -0.28]), low: flagPose(100, { L: L(60, 90), R: L(60, 90) }, [0, 1.23, -0.54]) },
    seq: S([[0, 'v', 'ابدأ وجسمك عمودي', 0], [0.6, 'v', 'نزّل ببطء ناحية الأفقي', 1, 1], [4.6, 'low', 'لحد أوطى نقطة تتحكم فيها', 1, 1], [5.2, 'low', 'ارجع لفوق', 2], [6.6, 'v'], [6.9, 'v']]),
  };
  E.sideplank = {
    name: 'Side Plank', sub: 'Elbow under shoulder · straight line', musclesAr: 'جوانب · بطن',
    muscles: ['torso', 'hips'], cam: { yaw: 40, el: 15, orbit: 6, zoom: 1.6 }, props: [FL], phases: ['رفع', 'ثبات', 'نزول'],
    poses: {
      down: { pelvis: [0, 0.34, -0.05], roll: 77, pitch: 0, arm: { L: { t: [0.30, 0.04, 0.47], pole: [-1, -1, 0] }, R: { flex: 0, abd: 6, elbow: 0 } }, leg: L(0, 0, 0, 10) },
      up: { pelvis: [0, 0.39, -0.05], roll: 74, pitch: 0, arm: { L: { t: [0.30, 0.04, 0.47], pole: [-1, -1, 0] }, R: { flex: 0, abd: 6, elbow: 0 } }, leg: L(0, 0, 0, 10) },
    },
    seq: S([[0, 'down', 'كوعك تحت كتفك', 0], [0.5, 'down', 'ارفع وسطك', 0, 1], [1.4, 'up', 'جسمك خط مستقيم', 1, 1], [4.4, 'up', 'نزّل بالراحة', 2], [5.3, 'down'], [5.6, 'down']]),
  };

  /* ---------- muscle-up family ---------- */
  const mu = E.mutech;
  const sbdArm = { t: [0, 2.29, 0.27], zmirror: 1, pole: [-1, 0, 0.2] };
  E.sbdips = {
    name: 'Straight-bar Dips', sub: 'On top of the bar · lean over it', musclesAr: 'صدر · تراي',
    muscles: ['torso', 'upperarm'], cam: { yaw: 32, el: 4, orbit: 6 }, props: [FL, BAR], phases: ['نزول', 'تحت', 'دفع', 'فوق'],
    poses: {
      top: { lock: 1, pelvis: [-0.04, 2.40, 0], pitch: 10, arm: sbdArm, leg: L(18, 15) },
      bottom: { lock: 0, pelvis: [-0.16, 2.02, 0], pitch: 36, head: -8, arm: sbdArm, leg: L(28, 25) },
    },
    seq: S([[0, 'top', 'انزل وميل فوق العقلة', 0], [1.6, 'bottom', 'العقلة تقرب من صدرك', 1], [1.9, 'bottom', 'ادفع لحد ما تتفرد', 2, 1], [2.8, 'top', null, 3], [3.2, 'top']]),
  };
  const muVariant = (id, name, sub, extra, cues) => {
    E[id] = { ...mu, name, sub, props: [...mu.props, ...extra], seq: mu.seq.map((k, i) => ({ ...k, cue: cues && cues[i] !== undefined ? cues[i] : k.cue })) };
  };
  muVariant('bandmu', 'Band-assisted Muscle-up', 'Band under the feet', [{ band: 1 }], ['الأستك تحت رجلك واسحب عالي']);
  muVariant('firstmu', 'First Muscle-up', 'One clean rep · kip is OK at first', [], ['سحبة عالية وسريعة']);
  muVariant('cleanmu', 'Clean Muscle-ups', 'No swing · both arms together', [], ['من غير مرجحة']);
  muVariant('weightedmu', 'Weighted Muscle-up', 'Small weight on a belt', [{ belt: 1 }], ['وزن خفيف وفورم نضيف']);
  E.muneg = {
    ...mu, name: 'Muscle-up Negatives', sub: 'Start on top · lower in 5 seconds',
    seq: S([[0, 'sup', 'ابدأ فوق العقلة', 3], [0.5, 'sup', 'انزل ببطء جدًا', 2, 1], [2.3, 'over', 'عدّي الانتقال بالراحة', 1, 1], [4.3, 'pull', 'كمّل لحد ما تتفرد', 0, 1], [5.7, 'hang'], [6.2, 'hang']]),
  };

  /* ---------- handstand family ---------- */
  const H = E.handstand.poses;
  const plankPose = { lock: 1, pelvis: [-0.43, 0.48, 0], pitch: 66, head: 10, arm: { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0, 0.4] }, leg: { t: [-1.25, 0.12, 0.1], zmirror: 1, pole: [0, 1, 0], toe: [0.94, -0.33, 0] } };
  E.highplank = {
    name: 'High Plank', sub: 'Push the floor away · body in one line', musclesAr: 'بطن · كتف · سيراتس',
    muscles: ['torso', 'shoulder'], cam: { yaw: 25, el: 8, orbit: 6 }, props: [FL], phases: ['ثبات'],
    poses: { a: { ...plankPose, protract: 0 }, b: { ...plankPose, protract: 0.035 } },
    seq: S([[0, 'a', 'دراعك مفرود تحت كتفك', 0], [1.2, 'b', 'زق الأرض وجسمك خط واحد', 0, 1], [3.6, 'b', 'اتنفس وثبّت', 0, 1], [4.6, 'a'], [5.0, 'a']]),
  };
  const pkHands = { t: [0.80, 0.03, 0.20], zmirror: 1, pole: [-1, 0.2, 0.5] };
  const pkLeg = { t: [0.11, 0.07, 0.10], zmirror: 1, pole: [1, 0.3, 0], toe: [1, 0, 0] };
  E.pikehold = {
    name: 'Pike Hold', sub: 'Hips high · push tall through the shoulders', musclesAr: 'كتف · تراي',
    muscles: ['shoulder'], cam: { yaw: 60, el: 8, orbit: 6, zoom: 1.3 }, props: [FL], phases: ['ثبات'],
    poses: { a: { lock: 1, pelvis: [0.47, 0.98, 0], pitch: 132, head: 12, arm: pkHands, leg: pkLeg }, b: { lock: 1, pelvis: [0.47, 0.98, 0], pitch: 138, head: 14, protract: 0.02, arm: pkHands, leg: pkLeg } },
    seq: S([[0, 'a', 'وسطك لفوق', 0], [1.4, 'b', 'زق الأرض وكتفك لودنك', 0, 1], [4.0, 'b', 'ثبّت', 0, 1], [5.2, 'a'], [5.5, 'a']]),
  };
  const boxLeg = { t: [0.02, 0.60, 0.10], zmirror: 1, pole: [0.3, -1, 0], toe: [-1, -0.25, 0] };
  const BOX = { pad: [-0.10, 0.27, 0, 0.42, 0.54, 0.5, 0], dark: 1 };
  const epHands = { t: [0.62, 0.03, 0.20], zmirror: 1, pole: [-1, 0.2, 0.5] };
  E.elevpikehold = {
    name: 'Elevated Pike Hold', sub: 'Feet on a box · hips over the shoulders', musclesAr: 'كتف · تراي',
    muscles: ['shoulder'], cam: { yaw: 60, el: 8, orbit: 6, zoom: 1.5 }, props: [FL, BOX], phases: ['ثبات'],
    poses: { a: { lock: 1, pelvis: [0.50, 1.08, 0], pitch: 160, head: 12, arm: epHands, leg: boxLeg }, b: { lock: 1, pelvis: [0.52, 1.08, 0], pitch: 168, head: 14, protract: 0.02, arm: epHands, leg: boxLeg } },
    seq: S([[0, 'a', 'رجلك على البوكس', 0], [1.4, 'b', 'وسطك فوق كتفك وضهرك عمودي', 0, 1], [4.0, 'b', 'ثبّت', 0, 1], [5.2, 'a'], [5.5, 'a']]),
  };
  E.elevpikepu = {
    name: 'Elevated Pike Push-up', sub: 'Feet on a box · head to the floor', musclesAr: 'كتف · تراي',
    muscles: ['shoulder', 'upperarm'], cam: { yaw: 60, el: 8, orbit: 6, zoom: 1.5 }, props: [FL, BOX], phases: ['نزول', 'تحت', 'دفع'],
    poses: { top: { lock: 1, pelvis: [0.50, 1.08, 0], pitch: 164, head: 12, arm: epHands, leg: boxLeg }, bottom: { lock: 0, pelvis: [0.56, 0.84, 0], pitch: 172, head: 25, arm: epHands, leg: boxLeg } },
    seq: S([[0, 'top', 'نزّل راسك قدام إيدك', 0], [1.8, 'bottom', 'كوعك لورا', 1], [2.1, 'bottom', 'ادفع لحد ما تتفرد', 2, 1], [3.0, 'top'], [3.4, 'top']]),
  };
  E.halfwallwalk = {
    ...E.handstand, name: 'Half Wall Walk', sub: 'Walk up halfway · hold · walk down',
    seq: S([[0, 'plank', 'إيدك في الأرض ورجلك على الحيطة', 0], [0.5, 'plank', 'امشي لنص الطريق بس', 0, 1], [2.1, 'pike', 'ثبّت هنا', 1, 1], [4.4, 'pike', 'انزل بالراحة', 2], [6.0, 'plank'], [6.3, 'plank']]),
  };
  E.toepulls = {
    ...E.handstand, name: 'Toe Pulls', sub: 'Chest to wall · lift toes off for a moment',
    phases: ['ثبات', 'شيل', 'رجوع'],
    poses: { ...H, off: { ...H.hs, pelvis: [0.30, 1.12, 0], pitch: 180, leg: { rel: 1, t: [0.0, 0.87, 0.10], zmirror: 1, pole: [1, 0, 0], toe: [0, 1, 0] } } },
    seq: S([[0, 'hs', 'جسمك على الحيطة', 0], [0.8, 'hs', 'شيل صوابعك من الحيطة', 1, 1], [1.6, 'off', 'ثبّت بإيدك', 1, 1], [3.0, 'off', 'رجّع صوابعك', 2], [3.8, 'hs'], [4.4, 'hs']]),
  };
  const hsFree = { lock: 1, pelvis: [0.0, 1.12, 0], pitch: 180, head: 14, arm: { t: [0.0, 0.03, 0.20], zmirror: 1, pole: [-1, 0, 0.3] }, leg: { rel: 1, t: [0.0, 0.87, 0.10], zmirror: 1, pole: [1, 0, 0], toe: [0, 1, 0] } };
  E.freehs = {
    name: 'Freestanding Handstand', sub: 'Balance with the fingers', musclesAr: 'كتف · رسغ · بطن',
    muscles: ['shoulder', 'torso', 'forearm'], cam: { yaw: 50, el: 6, orbit: 6 }, props: [FL], phases: ['ثبات'],
    poses: { a: { ...hsFree, pitch: 178 }, b: { ...hsFree, pitch: 182 } },
    seq: S([[0, 'a', 'جسمك خط واحد', 0, 1], [1.2, 'b', 'اتحكم بصوابعك وكعب إيدك', 0, 1], [2.4, 'a', null, 0, 1], [3.6, 'b', null, 0, 1], [4.8, 'a']]),
  };
  // kick-up: everything as targets so poses interpolate cleanly
  const ku = (pel, pitch, hl, hr, ll, lr, head = 0) => ({ lock: 0, pelvis: pel, pitch, head,
    arm: { L: { t: hl, pole: [-1, 0, 0.3] }, R: { t: hr, pole: [-1, 0, -0.3] } },
    leg: { L: { rel: 1, t: ll, pole: [1, 0.2, 0], toe: [1, -0.2, 0.1] }, R: { rel: 1, t: lr, pole: [1, 0.2, 0], toe: [1, -0.2, -0.1] } } });
  E.kickup = {
    name: 'Kick-up to Freestanding', sub: 'Lunge · hands down · kick the back leg', musclesAr: 'كتف · بطن',
    muscles: ['shoulder', 'torso'], cam: { yaw: 60, el: 6, orbit: 6 }, props: [FL], phases: ['لانج', 'إيد', 'ركلة', 'ثبات'],
    poses: {
      stand: ku([-0.55, 0.92, 0], 0, [-0.50, 2.02, 0.2], [-0.50, 2.02, -0.2], [0.25, -0.85, 0.12], [-0.30, -0.80, -0.12]),
      reach: { ...ku([-0.42, 0.78, 0], 70, [0.0, 0.03, 0.2], [0.0, 0.03, -0.2], [0.30, -0.71, 0.12], [-0.55, -0.42, -0.12], 25), lock: 1 },
      kick: { ...ku([-0.12, 0.95, 0], 140, [0.0, 0.03, 0.2], [0.0, 0.03, -0.2], [-0.10, -0.80, 0.12], [-0.70, 0.30, -0.12], 15), lock: 1 },
      hs: { ...ku([0.0, 1.12, 0], 180, [0.0, 0.03, 0.2], [0.0, 0.03, -0.2], [0.0, 0.87, 0.10], [0.0, 0.87, -0.10], 14), lock: 1 },
    },
    seq: S([[0, 'stand', 'رجل قدام ودراعك لفوق', 0], [0.5, 'stand', 'انزل بإيدك للأرض', 1], [1.4, 'reach', 'اركل بالرجل اللي ورا', 2, 1], [2.1, 'kick', 'لمّ الرجلين فوق', 2, 1], [2.9, 'hs', 'ثبّت', 3, 1], [4.7, 'hs', 'انزل برجل واحدة', 3], [5.5, 'kick'], [6.2, 'reach'], [7.0, 'stand'], [7.3, 'stand']]),
  };
  // fix kick-up legs to the same order of keys (all targets)
  for (const k of ['stand', 'reach', 'kick', 'hs']) { const P = E.kickup.poses[k]; P.lock = k === 'stand' ? 0 : 1; }

  /* ---------- L-sit family ---------- */
  const pbHand = { t: [0, 1.38, 0.27], zmirror: 1, pole: [-1, 0, 0.15] };
  const pbar = { pbars: [1.38, 0.27, -0.5, 0.6] };
  E.supporthold = {
    name: 'Support Hold', sub: 'Arms locked · shoulders down', musclesAr: 'تراي · كتف سفلي',
    muscles: ['upperarm', 'shoulder'], cam: { yaw: 35, el: 6, orbit: 6 }, props: [FL, pbar], phases: ['ثبات'],
    poses: { a: { lock: 1, pelvis: [-0.02, 1.55, 0], pitch: 2, dep: -0.03, arm: pbHand, leg: L(4, 8) }, b: { lock: 1, pelvis: [-0.02, 1.55, 0], pitch: 2, dep: 0.05, arm: pbHand, leg: L(4, 8) } },
    seq: S([[0, 'a', 'دراعك مفرود', 0], [1.0, 'b', 'كتفك لتحت بعيد عن ودنك', 0, 1], [4.0, 'b', 'ثبّت', 0, 1], [4.8, 'a'], [5.1, 'a']]),
  };
  E.kneeraise = {
    name: 'Knee Raises in Support', sub: 'From support · knees to chest', musclesAr: 'بطن · تراي',
    muscles: ['torso'], cam: { yaw: 35, el: 6, orbit: 6 }, props: [FL, pbar], phases: ['رفع', 'نزول'],
    poses: { down: { lock: 1, pelvis: [-0.02, 1.55, 0], pitch: 2, dep: 0.04, arm: pbHand, leg: L(4, 8) }, up: { lock: 1, pelvis: [-0.02, 1.55, 0], pitch: 8, dep: 0.04, arm: pbHand, leg: L(115, 125) } },
    seq: S([[0, 'down', 'ارفع ركبك لصدرك', 0, 1], [0.9, 'up', null, 0, 1], [1.3, 'up', 'نزّل بالراحة', 1], [2.4, 'down', 'كرر', 0, 1], [3.3, 'up', null, 0, 1], [3.7, 'up', 'نزّل بالراحة', 1], [4.8, 'down'], [5.1, 'down']]),
  };
  const pltHand = { t: [0, 0.19, 0.25], zmirror: 1, pole: [-1, 0, 0.2] };
  const lsitv = (id, name, sub, legs, cue) => {
    E[id] = {
      name, sub, musclesAr: 'بطن · فخد أمامي · تراي', muscles: ['torso', 'thigh'], cam: { yaw: 40, el: 6, orbit: 6, zoom: 1.3 },
      props: [FL, { plt: [0.17, 0.25, 0] }], phases: ['دخول', 'ثبات', 'نزول'],
      poses: {
        sup: { lock: 1, pelvis: [-0.02, 0.39, 0], pitch: 0, arm: pltHand, leg: { L: L(72, 0, 0, 0), R: L(72, 0, 0, 0) } },
        hold: { lock: 1, pelvis: [-0.02, 0.39, 0], pitch: -4, dep: 0.03, arm: pltHand, leg: legs },
      },
      seq: S([[0, 'sup', 'زق المتوازي', 0], [0.8, 'sup', 'ارفع رجلك', 0, 1], [1.8, 'hold', cue, 1, 1], [4.8, 'hold', 'نزّل بالراحة', 2], [5.8, 'sup'], [6.1, 'sup']]),
    };
  };
  lsitv('oneleglsit', 'One-leg L-sit', 'One leg straight · switch each set', { L: L(92, 0, 0, 40), R: L(125, 140, 0, 0) }, 'رجل مفرودة والتانية مكوّرة');
  lsitv('lsit', 'L-sit', 'Legs straight and level with the hips', { L: L(92, 0, 0, 40), R: L(92, 0, 0, 40) }, 'رجلك مفرودة في مستوى وسطك');

  /* ---------- HSPU family (chest to wall) ---------- */
  const hspuBottom = { ...H.hs, lock: 0, pelvis: [0.30, 0.82, 0], pitch: 172, head: 20, arm: { t: [0.30, 0.03, 0.20], zmirror: 1, pole: [-1, 0, 0.8] } };
  const hsTop = { ...H.hs, arm: { t: [0.30, 0.03, 0.20], zmirror: 1, pole: [-1, 0, 0.8] } };
  E.wallhspuneg = {
    ...E.handstand, name: 'Wall HSPU Negatives', sub: 'Lower in 4-5 seconds · come down off the wall',
    phases: ['ثبات', 'نزول بطيء', 'تحت'], poses: { top: hsTop, bottom: hspuBottom },
    seq: S([[0, 'top', 'من الوقفة على الحيطة', 0], [0.5, 'top', 'انزل ببطء', 1, 1], [5.0, 'bottom', 'راسك تقرب من الأرض', 2, 1], [5.6, 'bottom'], [6.6, 'top'], [6.9, 'top']]),
  };
  E.wallhspu = {
    ...E.handstand, name: 'Wall HSPU', sub: 'Head to the floor · press back up', musclesAr: 'كتف · تراي',
    phases: ['نزول', 'تحت', 'دفع'], poses: { top: hsTop, bottom: hspuBottom },
    seq: S([[0, 'top', 'انزل بتحكم', 0], [1.8, 'bottom', 'راسك قدام إيدك سنة', 1], [2.1, 'bottom', 'ادفع لحد ما تتفرد', 2, 1], [3.1, 'top'], [3.5, 'top']]),
  };
  E.wallhspuvol = {
    ...E.wallhspu, name: 'Wall HSPU Volume', sub: 'More sets of clean reps',
    seq: S([[0, 'top', 'عدات نضيفة', 0], [1.4, 'bottom', null, 1], [1.6, 'bottom', 'ادفع', 2, 1], [2.4, 'top', 'تاني', 0], [3.8, 'bottom', null, 1], [4.0, 'bottom', 'ادفع', 2, 1], [4.8, 'top'], [5.1, 'top']]),
  };

  /* ---------- planche family ---------- */
  const PL = E.planche.poses;
  const lean = { lock: 1, pelvis: [-0.24, 0.45, 0], pitch: 72, head: 18, protract: 0.03, arm: { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0, 0.4] }, leg: { t: [-1.07, 0.14, 0.1], zmirror: 1, pole: [0, 1, 0], toe: [0.85, -0.45, 0] } };
  E.pseudopu = {
    name: 'Pseudo Planche Push-ups', sub: 'Hands by the waist · shoulders forward', musclesAr: 'صدر · كتف أمامي · تراي',
    muscles: ['torso', 'shoulder', 'upperarm'], cam: { yaw: 25, el: 8, orbit: 6 }, props: [FL], phases: ['نزول', 'تحت', 'دفع'],
    poses: { top: lean, bottom: { ...lean, lock: 0, pelvis: [-0.20, 0.25, 0], pitch: 78, protract: 0, arm: { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0.5, 0.4] }, leg: { ...lean.leg, t: [-1.07, 0.12, 0.1], toe: [0.94, -0.33, 0] } } },
    seq: S([[0, 'top', 'كتفك قدام إيدك', 0], [1.6, 'bottom', 'كوعك لورا جنب جسمك', 1], [1.9, 'bottom', 'ادفع وانت مايل', 2, 1], [2.8, 'top'], [3.2, 'top']]),
  };
  E.frog = {
    name: 'Frog Stand', sub: 'Knees on the elbows · lean until the feet float', musclesAr: 'كتف · رسغ · بطن',
    muscles: ['shoulder', 'forearm'], cam: { yaw: 24, el: 6, orbit: 6, zoom: 1.6 }, props: [FL], phases: ['تحضير', 'ميل', 'ثبات'],
    poses: {
      crouch: { lock: 0, pelvis: [-0.40, 0.46, 0], pitch: 68, head: 25, arm: { t: [0, 0.03, 0.22], zmirror: 1, pole: [-1, 0.4, 0.9] }, leg: { t: [-0.36, 0.07, 0.17], zmirror: 1, pole: [1, 0.2, 0.9], toe: [1, 0, 0.3] } },
      float: { lock: 0, pelvis: [-0.22, 0.52, 0], pitch: 84, head: 25, arm: { t: [0, 0.03, 0.22], zmirror: 1, pole: [-1, 0.4, 0.9] }, leg: { t: [-0.38, 0.30, 0.17], zmirror: 1, pole: [1, 0.2, 0.9], toe: [-1, 0, 0.2] } },
    },
    seq: S([[0, 'crouch', 'ركبك على كوعك', 0], [0.6, 'crouch', 'ميل لقدام', 1, 1], [1.8, 'float', 'لحد ما رجلك تطير', 2, 1], [4.4, 'float', 'نزّل بالراحة', 2], [5.4, 'crouch'], [5.7, 'crouch']]),
  };
  const plHands = { t: [0, 0.03, 0.21], zmirror: 1, pole: [-1, 0, 0.4] };
  const plPose = (legs, x = -0.28, pitch = 90, prot = 0.045) => ({ lock: 1, pelvis: [x, 0.62, 0], pitch, protract: prot, head: 25, arm: plHands, leg: legs });
  const plTuck = { L: L(125, 140, 0, 30), R: L(125, 140, 0, 30) };
  const plv = (id, name, sub, legs, x, cue) => {
    E[id] = {
      name, sub, musclesAr: 'كتف أمامي · سيراتس · بطن', muscles: ['shoulder', 'upperarm', 'torso'], cam: { yaw: 40, el: 12, orbit: 6, zoom: 1.05 },
      props: [FL], phases: ['تكويرة', 'فرد', 'ثبات', 'رجوع'],
      poses: { t: plPose(plTuck), f: plPose(legs, x, 92, 0.05) },
      seq: S([[0, 't', 'ابدأ من التكويرة', 0, 1], [0.8, 't', 'افرد رجلك لورا وميل أكتر', 1, 1], [2.2, 'f', cue, 2, 1], [4.8, 'f', 'ارجع للتكويرة', 3], [6.0, 't'], [6.4, 't']]),
    };
  };
  plv('advtuckpl', 'Advanced Tuck Planche', 'Back flat · knees behind the hips', { L: L(70, 95, 0, 30), R: L(70, 95, 0, 30) }, -0.32, 'ضهرك مفرود');
  plv('straddlepl', 'Straddle Planche', 'Legs wide · lean further', { L: L(0, 0, 32, 40), R: L(0, 0, 32, 40) }, -0.36, 'رجلك مفتوحة وكتفك قدام');
  plv('fullpl', 'Full Planche', 'Legs together · straight line', { L: L(0, 0, 0, 40), R: L(0, 0, 0, 40) }, -0.40, 'جسمك خط واحد');
}
