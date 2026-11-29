'use strict';
/* Exercise library: every exercise the app knows, grouped by muscle, with the gear it needs.
   m = main muscles, s = helping muscles, eq = calisthenics gear it needs (barbells, dumbbells, cables and machines are assumed). */
const MUSCLES = {
  chest: 'صدر', lats: 'لاتس', upperback: 'ضهر علوي', lowback: 'ضهر سفلي', fdelt: 'كتف أمامي', sdelt: 'كتف جانبي', rdelt: 'كتف خلفي',
  biceps: 'باي', triceps: 'تراي', forearm: 'ساعد', abs: 'بطن', obliques: 'جوانب', glutes: 'جلوتس', quads: 'فخد أمامي', hams: 'خلفية', calves: 'سمانة', cardio: 'قلب ورئة',
};
const MUSCLE_ORDER = ['chest', 'lats', 'upperback', 'fdelt', 'sdelt', 'rdelt', 'biceps', 'triceps', 'forearm', 'abs', 'obliques', 'lowback', 'glutes', 'quads', 'hams', 'calves', 'cardio'];
const GEAR = {
  pullup: ['عقلة للسحب', 'أي عقلة أو مقابض تتعلق فيها'],
  highbar: ['عقلة عالية فاضية فوقها', 'للمسل أب: لازم تطلع فوق العقلة'],
  pole: ['عمود ثابت في الأرض', 'للهيومن فلاج'],
  dipbars: ['متوازي', 'للديبس والـ Support Hold'],
  parallettes: ['باراليتس أو دمبلز تمسكها', 'للـ L-sit'],
  wall: ['حيطة فاضية', 'للهاندستاند'],
  smith: ['ماكينة سميث', 'بار تقدر تثبته على أي ارتفاع'],
  rings: ['حلق جمباز', 'للديبس والمسل أب على الحلق'],
};
const GEAR_DEFAULT = { pullup: true, highbar: false, pole: false, dipbars: true, parallettes: true, wall: true, smith: true, rings: false };

const LX = (en, ar, m, s, o = {}) => ({ en, ar, m, s, eq: o.eq || [], w: o.w ?? true, u: o.u || 'عدة', tg: o.tg || '8-12', n: o.n || 3, rir: o.rir ?? '2', rest: o.rest || '2 دقيقة', how: o.how || [], tip: o.tip });
const LT = { w: false, u: 'ث', rir: null, rest: '90 ثانية' };
const LBW = { w: false };
const LIB = [
  /* chest */
  LX('Bench Press', 'بنش بريس', ['chest'], ['triceps', 'fdelt'], { tg: '4-6', rest: '3 دقايق' }),
  LX('DB Bench Press', 'بنش بالدمبلز', ['chest'], ['triceps', 'fdelt'], { how: ['نام على البنش والدمبلز فوق صدرك.', 'انزل لحد جنب صدرك وكوعك 45 درجة من جسمك.', 'ادفع لفوق.'] }),
  LX('Incline DB Press', 'دمبل مائل', ['chest', 'fdelt'], ['triceps']),
  LX('Incline Barbell Press', 'بار مائل', ['chest', 'fdelt'], ['triceps'], { tg: '6-10', how: ['البنش على 30 درجة.', 'نزّل البار لأعلى صدرك.', 'ادفع لفوق.'] }),
  LX('Weighted Push-ups', 'ضغط بوزن', ['chest'], ['triceps', 'fdelt', 'abs'], { how: ['طارة على ضهرك أو شنطة فيها وزن.', 'جسمك خط واحد.', 'صدرك يقرب من الأرض وادفع.'] }),
  LX('Push-ups', 'ضغط', ['chest'], ['triceps', 'fdelt', 'abs'], { ...LBW, tg: '15-25', how: ['إيدك تحت كتفك.', 'جسمك خط واحد.', 'صدرك يقرب من الأرض وادفع.'] }),
  LX('Cable Fly', 'كابل فلاي', ['chest'], ['fdelt'], { tg: '12-15', rest: '90 ثانية' }),
  LX('Low-to-High Cable Fly', 'كابل من تحت لفوق', ['chest'], ['fdelt'], { tg: '12-15', rest: '90 ثانية', how: ['الكابل تحت عند ركبتك.', 'اسحب لفوق وقدام لحد مستوى كتفك.', 'ارجع بالراحة.'] }),
  LX('Weighted Dips', 'ديبس بوزن', ['chest', 'triceps'], ['fdelt'], { eq: ['dipbars'], tg: '6-8' }),
  LX('Ring Dips', 'ديبس على الحلق', ['chest', 'triceps'], ['fdelt'], { eq: ['rings'], w: false, tg: '6-10', how: ['اثبت فوق الحلق ودراعك مفرود.', 'انزل لحد كتفك في مستوى كوعك.', 'ادفع ولف الحلق لبرّه فوق.'] }),
  LX('Pseudo Planche Push-ups', 'ضغط بلانش', ['chest', 'fdelt'], ['triceps', 'abs'], { ...LBW, tg: '8-10' }),
  /* back */
  LX('Weighted Pull-up', 'عقلة بوزن', ['lats'], ['biceps', 'upperback'], { eq: ['pullup'], tg: '4-6', rest: '3 دقايق' }),
  LX('Pull-ups', 'عقلة', ['lats'], ['biceps', 'upperback'], { eq: ['pullup'], ...LBW, tg: '8-12', how: ['امسك العقلة أعرض من كتفك سنة.', 'اسحب لحد دقنك فوق العقلة.', 'انزل لحد ما تتفرد.'] }),
  LX('Band-assisted Pull-ups', 'عقلة بالأستك', ['lats'], ['biceps'], { eq: ['pullup'], ...LBW, tg: '8-12', how: ['اربط أستك في العقلة وحط رجلك فيه.', 'اسحب لحد دقنك فوق العقلة.', 'انزل بالراحة.'] }),
  LX('Archer Pull-up', 'عقلة آرتشر', ['lats'], ['biceps', 'upperback'], { eq: ['pullup'], ...LBW, tg: '4-6' }),
  LX('Typewriter Pull-ups', 'عقلة تايب رايتر', ['lats'], ['biceps'], { eq: ['pullup'], ...LBW, tg: '3-5', how: ['اطلع فوق في نص العقلة.', 'اتحرك ناحية إيد وبعدين التانية وإنت فوق.', 'انزل بالراحة.'] }),
  LX('Lat Pulldown', 'سحب أمامي', ['lats'], ['biceps']),
  LX('Straight-arm Pulldown', 'سحب ودراعك مفرود', ['lats'], ['abs', 'triceps'], { tg: '10-12', how: ['قدام الكابل والبار فوق.', 'اسحب لتحت لحد وسطك ودراعك مفرود.', 'ارجع بالراحة.'], tip: 'بيقوّي نفس عضلات الفرونت ليفر لو مفيش عقلة.' }),
  LX('Chest-supported Row', 'تجديف وصدرك مسنود', ['upperback', 'lats'], ['rdelt', 'biceps']),
  LX('Seated Cable Row', 'تجديف بالكابل', ['upperback', 'lats'], ['biceps', 'rdelt'], { how: ['اقعد وضهرك مفرود.', 'اسحب المقبض لوسطك.', 'ارجع لحد ما دراعك يتفرد.'] }),
  LX('One-arm DB Row', 'تجديف بإيد واحدة', ['lats', 'upperback'], ['biceps'], { how: ['إيد وركبة على البنش.', 'اسحب الدمبل لوسطك.', 'انزل لحد ما دراعك يتفرد.'] }),
  LX('Inverted Row', 'تجديف مقلوب', ['upperback', 'lats'], ['biceps', 'abs'], { eq: ['smith'], ...LBW, tg: '8-12', how: ['بار السميث عند وسطك ونام تحته.', 'جسمك خط واحد وكعبك على الأرض.', 'اسحب صدرك للبار.'] }),
  LX('Face Pull', 'فيس بول', ['rdelt', 'upperback'], [], { tg: '12-15', rest: '90 ثانية' }),
  LX('Rear-delt Fly', 'كتف خلفي بالدمبل', ['rdelt'], ['upperback'], { tg: '12-15', rest: '90 ثانية', how: ['اميل لقدام وضهرك مفرود.', 'افتح دراعك للجنب.', 'نزّل بالراحة.'] }),
  LX('Band Pull-aparts', 'فتح الأستك', ['rdelt', 'upperback'], [], { ...LBW, tg: '15-20', how: ['امسك الأستك قدامك ودراعك مفرود.', 'افتح لحد صدرك.', 'ارجع بالراحة.'] }),
  /* shoulders */
  LX('Seated DB Shoulder Press', 'كتف أمامي بالدمبل', ['fdelt'], ['triceps', 'sdelt']),
  LX('Arnold Press', 'أرنولد بريس', ['fdelt', 'sdelt'], ['triceps'], { how: ['ابدأ والكف ناحيتك.', 'لف كفك وإنت بتدفع لفوق.', 'ارجع بنفس الطريق.'] }),
  LX('Pike Push-ups', 'ضغط V مقلوب', ['fdelt'], ['triceps'], { ...LBW, tg: '8-12' }),
  LX('Lateral Raise', 'رفرفة جانبي', ['sdelt'], [], { tg: '12-15', rest: '90 ثانية' }),
  LX('Cable Lateral Raise', 'جانبي بالكابل', ['sdelt'], [], { tg: '12-15', rest: '90 ثانية', how: ['الكابل تحت والمقبض في الإيد البعيدة.', 'ارفع للجنب لحد كتفك.', 'نزّل بالراحة.'] }),
  /* arms */
  LX('Hammer Curl', 'هامر', ['biceps', 'forearm'], [], { rest: '90 ثانية' }),
  LX('DB Curl', 'باي بالدمبل', ['biceps'], ['forearm'], { rest: '90 ثانية', how: ['كوعك ثابت جنبك.', 'ارفع ولف كفك لفوق.', 'نزّل للآخر.'] }),
  LX('Rope Cable Curl', 'باي بالحبل', ['biceps', 'forearm'], [], { rest: '90 ثانية', how: ['الحبل تحت.', 'اسحب لفوق وكوعك ثابت.', 'نزّل بالراحة.'] }),
  LX('Overhead Triceps Extension', 'تراي خلف الراس', ['triceps'], [], { rest: '90 ثانية' }),
  LX('Rope Pushdown', 'تراي بالحبل', ['triceps'], [], { rest: '90 ثانية', how: ['كوعك ثابت جنبك.', 'ادفع لتحت وافتح الحبل.', 'ارجع لحد زاوية 90.'] }),
  LX('Close-grip Push-ups', 'ضغط إيد ضيقة', ['triceps'], ['chest'], { ...LBW, tg: '10-15', how: ['إيدك تحت كتفك أو أضيق.', 'كوعك جنبك.', 'انزل وادفع.'] }),
  /* core */
  LX('Hanging Leg Raises', 'رفع رجل وإنت متعلق', ['abs'], ['forearm'], { eq: ['pullup'], ...LBW, tg: '8-12' }),
  LX('Lying Leg Raises', 'رفع رجل على الأرض', ['abs'], [], { ...LBW, tg: '10-15', how: ['ضهرك لازق في الأرض.', 'ارفع رجلك مفرودة لحد 90.', 'نزّل من غير ما تلمس الأرض.'] }),
  LX('Captain Chair Knee Raises', 'رفع ركب على الجهاز', ['abs'], [], { ...LBW, tg: '10-15', how: ['ساند على كوعك وضهرك على المخدة.', 'ارفع ركبك لصدرك.', 'نزّل بالراحة.'] }),
  LX('Pallof Press', 'بالوف بريس', ['obliques', 'abs'], [], { tg: '10 كل جنب', rest: '60 ثانية' }),
  LX('Band Pallof Press', 'بالوف بالأستك', ['obliques', 'abs'], [], { ...LBW, tg: '10 كل جنب', rest: '60 ثانية', how: ['الأستك مربوط جنبك.', 'ادفع لقدام ومتتلفش.', 'ارجع بالراحة.'] }),
  LX('Dead Bug', 'ديد باج', ['abs'], [], { ...LBW, tg: '8 كل جنب', rest: '60 ثانية' }),
  LX('Hollow Body Hold', 'هولو', ['abs'], [], { ...LT, tg: '20-30' }),
  LX('Side Plank', 'بلانك جانبي', ['obliques'], ['abs', 'glutes'], { ...LT, tg: '30' }),
  LX('Side Plank Leg Raise', 'بلانك جانبي ورفع رجل', ['obliques'], ['glutes'], { ...LBW, tg: '8 كل جنب', rest: '60 ثانية', how: ['من البلانك الجانبي.', 'ارفع الرجل اللي فوق وانزل بالراحة.', 'وسطك ثابت ميقعش.'] }),
  LX('Copenhagen Plank', 'كوبنهاجن بلانك', ['obliques'], ['glutes', 'abs'], { ...LT, tg: '15-20', how: ['ركبة الرجل اللي فوق على البنش.', 'ارفع وسطك وجسمك خط واحد.', 'الرجل اللي تحت حرة.'], tip: 'أقرب تمرين أرضي لشدّة الجنب في الهيومن فلاج.' }),
  LX('Weighted Side Plank', 'بلانك جانبي بوزن', ['obliques'], ['abs'], { ...LT, w: true, tg: '20-30', how: ['طارة على جنبك اللي فوق.', 'جسمك خط واحد.', 'ثبّت.'] }),
  LX('Suitcase Carry', 'شيلة الشنطة', ['obliques', 'forearm'], ['upperback'], { u: 'متر', tg: '30-40', rest: '90 ثانية', how: ['دمبل تقيل في إيد واحدة.', 'امشي وجسمك مفرود ومتميلش.', 'بدّل الإيد.'] }),
  LX('Cable Woodchop', 'وود تشوب', ['obliques'], ['abs'], { tg: '10 كل جنب', rest: '60 ثانية', how: ['الكابل فوق جنبك.', 'اسحب بالعرض لتحت ناحية الركبة التانية.', 'اللف من وسطك وكتفك مع بعض.'] }),
  LX('Ab Wheel Rollout', 'عجلة البطن', ['abs'], ['lats'], { ...LBW, tg: '8-12', how: ['على ركبك والعجلة تحت كتفك.', 'اطلع لقدام وضهرك مش مقوّس.', 'ارجع بقوة البطن.'] }),
  LX('Hanging Windshield Wipers', 'مساحات وإنت متعلق', ['obliques', 'abs'], ['lats'], { eq: ['pullup'], ...LBW, tg: '6 كل جنب' }),
  LX('Dragon Flag Negatives', 'نزول دراجون فلاج', ['abs'], ['lats', 'obliques'], { ...LBW, tg: '3-5', how: ['نام على البنش وامسك ورا راسك.', 'اطلع لفوق وجسمك مفرود.', 'انزل في 5 ثواني.'] }),
  /* legs */
  LX('Back Squat', 'سكوات', ['quads', 'glutes'], ['lowback'], { tg: '4-6', rest: '3 دقايق' }),
  LX('Goblet Squat', 'جوبلت سكوات', ['quads', 'glutes'], ['abs'], { how: ['دمبل قدام صدرك.', 'انزل وصدرك لفوق.', 'اطلع بكعبك.'] }),
  LX('Leg Press', 'ليج برس', ['quads', 'glutes'], []),
  LX('Hack Squat', 'هاك سكوات', ['quads'], ['glutes'], { how: ['ضهرك على المخدة.', 'انزل لحد 90 أو أكتر.', 'ادفع بنص رجلك.'] }),
  LX('Front Squat (light)', 'سكوات أمامي', ['quads'], ['glutes', 'abs'], { how: ['البار على كتفك من قدام.', 'كوعك لفوق.', 'انزل وجسمك عمودي.'] }),
  LX('Bulgarian Split Squat', 'بلغاري', ['quads', 'glutes'], []),
  LX('Walking Lunges', 'لانجز ماشي', ['quads', 'glutes'], [], { how: ['دمبل في كل إيد.', 'خطوة واسعة والركبة اللي ورا تقرب من الأرض.', 'كمّل بالرجل التانية.'] }),
  LX('Single-leg Leg Press', 'ليج برس برجل واحدة', ['quads', 'glutes'], []),
  LX('Leg Extension', 'رفرفة أمامي', ['quads'], [], { tg: '10-15', rest: '90 ثانية' }),
  LX('Sissy Squat', 'سيسي سكوات', ['quads'], [], { ...LBW, tg: '8-12', how: ['امسك حاجة ثابتة.', 'اطلع على صوابعك وميل لورا وركبك لقدام.', 'ارجع بقوة الفخد.'] }),
  LX('Trap-bar Deadlift', 'ديدلفت تراب بار', ['glutes', 'hams', 'quads'], ['lowback', 'upperback', 'forearm'], { tg: '4-6', rest: '3 دقايق' }),
  LX('Romanian Deadlift', 'رومانيان ديدلفت', ['hams', 'glutes'], ['lowback'], { how: ['البار قدام فخدك.', 'وسطك لورا وركبك سنة مثنية.', 'انزل لحد نص الساق وارجع.'] }),
  LX('Hip Thrust', 'هيب ثرست', ['glutes'], ['hams'], { how: ['ضهرك على البنش والبار على وسطك.', 'ارفع وسطك لحد ما جسمك يبقى مستقيم.', 'اعصر الجلوتس فوق.'] }),
  LX('45° Back Extension', 'ضهر 45', ['lowback', 'glutes'], ['hams'], { w: false, tg: '10-15', how: ['وسطك على المخدة.', 'انزل وضهرك مفرود.', 'اطلع لحد ما جسمك يبقى مستقيم.'] }),
  LX('Lying Leg Curl', 'خلفية نايم', ['hams'], ['calves']),
  LX('Seated Leg Curl', 'خلفية قاعد', ['hams'], [], { how: ['المخدة فوق ركبتك.', 'اثني لتحت للآخر.', 'ارجع بالراحة.'] }),
  LX('Nordic Curl Negative', 'نورديك', ['hams'], [], { ...LBW, tg: '3-5', how: ['رجلك متثبتة تحت حاجة.', 'انزل لقدام ببطء وجسمك مفرود.', 'اسند بإيدك تحت.'] }),
  LX('Standing Calf Raise', 'سمانة واقف', ['calves'], [], { tg: '10-15', rest: '90 ثانية' }),
  LX('Seated Calf Raise', 'سمانة قاعد', ['calves'], [], { tg: '12-15', rest: '60 ثانية' }),
  LX('Leg Press Calf Raise', 'سمانة على الليج برس', ['calves'], [], { tg: '12-15', rest: '60 ثانية' }),
  /* cardio */
  LX('Zone 2 Run', 'جري هادي', ['cardio'], ['calves', 'quads'], { w: false, u: 'دقيقة', tg: '30-40', n: 1, rir: null, rest: '—' }),
  LX('Bike Zone 2', 'عجلة هادية', ['cardio'], ['quads'], { w: false, u: 'دقيقة', tg: '30-40', n: 1, rir: null, rest: '—' }),
  LX('Incline Walk', 'مشي مايل', ['cardio'], ['calves', 'glutes'], { w: false, u: 'دقيقة', tg: '30-40', n: 1, rir: null, rest: '—' }),
  LX('Intervals', 'انترفال', ['cardio'], ['quads'], { w: false, u: 'جولة', tg: '6', n: 1, rir: null, rest: '—' }),
  LX('Bike Intervals', 'انترفال عجلة', ['cardio'], ['quads'], { w: false, u: 'جولة', tg: '6', n: 1, rir: null, rest: '—' }),
  LX('Rower Intervals', 'انترفال تجديف', ['cardio'], ['lats', 'quads'], { w: false, u: 'جولة', tg: '6', n: 1, rir: null, rest: '—' }),
  /* skill work without the special gear */
  LX('Muscle-up Technique', 'تكنيك المسل أب', ['lats', 'triceps'], ['chest'], { eq: ['highbar'], ...LBW, tg: '3-5' }),
  LX('Low-bar MU Technique (Smith)', 'تكنيك مسل أب على السميث', ['lats', 'triceps'], ['chest'], { eq: ['smith'], ...LBW, tg: '3-5', how: ['بار السميث عند صدرك وإنت واقف.', 'اسحب جامد ورجلك بتساعد سنة، واقلب صدرك فوق البار.', 'ادفع لحد ما دراعك يتفرد.'], tip: 'بيعلّمك الانتقال من غير ما تحتاج عقلة عالية.' }),
  LX('Smith Straight-bar Dips', 'متوازي على بار السميث', ['chest', 'triceps'], [], { eq: ['smith'], ...LBW, tg: '6-10', how: ['بار السميث عند وسطك.', 'اطلع فوقه ودراعك مفرود.', 'انزل لحد ما البار يقرب من صدرك وادفع.'] }),
  LX('Rack-upright Flag', 'علم على عمود الراك', ['obliques', 'lats'], ['fdelt'], { eq: ['pole'], ...LT, tg: '5-10' }),
];
const LIBX = Object.fromEntries(LIB.map(e => [e.en, e]));

/* muscles for each skill ladder (main, helping) */
const LADM = {
  fl: [['lats', 'abs'], ['rdelt', 'upperback']], bl: [['fdelt', 'biceps'], ['chest', 'lowback']], hf: [['obliques', 'lats'], ['fdelt', 'sdelt']],
  mu: [['lats', 'triceps'], ['chest', 'biceps']], hs: [['fdelt'], ['triceps', 'abs', 'forearm']], ls: [['abs', 'triceps'], ['quads']],
  hspu: [['fdelt', 'triceps'], ['upperback']], pl: [['fdelt', 'chest'], ['triceps', 'abs', 'forearm']],
  sd: [['obliques'], ['abs', 'glutes']], lmu: [['lats', 'triceps'], ['chest', 'biceps']],
};

/* ladders used when the gym is missing the gear for the original one */
LAD.sd = {
  name: 'Side Strength', ar: 'قوة الجنب (بدل الهيومن فلاج)', rest: '90 ثانية', steps: [
    { en: 'Side Plank', ar: 'بلانك جانبي', sets: 3, tg: '30', u: 'ث كل جنب', fig: 'sidePlank', how: ['نام على جنبك وساند على كوعك.', 'ارفع وسطك لحد ما جسمك يبقى خط مستقيم.', 'بدّل الجنب.'] },
    { en: 'Side Plank Leg Raise', ar: 'بلانك جانبي ورفع رجل', sets: 3, tg: '10', u: 'عدة كل جنب', fig: 'sidePlank', how: ['من البلانك الجانبي.', 'ارفع الرجل اللي فوق وانزل بالراحة.', 'وسطك ثابت ميقعش.'] },
    { en: 'Copenhagen Plank', ar: 'كوبنهاجن بلانك', sets: 3, tg: '20', u: 'ث كل جنب', fig: 'sidePlank', how: ['ركبة الرجل اللي فوق على البنش.', 'ارفع وسطك وجسمك خط واحد.', 'لما تبقى سهلة حط الرجل كلها على البنش مش الركبة بس.'] },
    { en: 'Weighted Side Plank', ar: 'بلانك جانبي بوزن', sets: 3, tg: '30', u: 'ث كل جنب', fig: 'sidePlank', how: ['طارة 10 كيلو على جنبك اللي فوق.', 'جسمك خط واحد.', 'زوّد الوزن لما تثبت 30 ثانية بسهولة.'] },
    { en: 'Suitcase Carry', ar: 'شيلة الشنطة', sets: 4, tg: '40', u: 'متر كل إيد', fig: 'sidePlank', how: ['دمبل تقيل في إيد واحدة، ابدأ بنص وزنك تقريبًا.', 'امشي وجسمك مفرود ومتميلش.', 'بدّل الإيد.'] },
  ], harder: [['وزن أتقل', 'زوّد الوزن في البلانك والشيلة.'], ['Copenhagen رجل مفرودة', 'الرجل كلها على البنش.']],
  next: 'لما تلاقي عمود ثابت، ارجع لسلّم الهيومن فلاج من الـ Vertical Flag. القوة دي هتختصر عليك كتير.',
};
LAD.lmu = {
  name: 'Low-bar Muscle-up', ar: 'مسل أب على بار السميث (بدل العقلة العالية)', rest: '2 لـ 3 دقايق', steps: [
    { en: 'Explosive Chest-to-bar Pull-ups', ar: 'عقلة انفجارية لحد الصدر', sets: 5, tg: '3', u: 'عدة', fig: 'g_pullc2b', how: ['امسك العقلة بعرض كتفك ودراعك مفرود.', 'اسحب بأقصى سرعة لحد ما صدرك يلمس العقلة.', 'انزل بتحكم وكرر من تعليقة ثابتة.'] },
    { en: 'Smith Straight-bar Dips', ar: 'متوازي على بار السميث', sets: 4, tg: '8', u: 'عدة', fig: 'dips', how: ['بار السميث عند وسطك.', 'اطلع فوقه ودراعك مفرود.', 'انزل لحد ما البار يقرب من صدرك وادفع.'] },
    { en: 'Low-bar MU Technique (Smith)', ar: 'انتقال المسل أب ورجلك بتساعد', sets: 4, tg: '5', u: 'عدة', fig: 'mu', how: ['بار السميث عند صدرك وإنت واقف.', 'اسحب جامد ورجلك بتساعد سنة، واقلب صدرك فوق البار.', 'ادفع لحد ما دراعك يتفرد. قلّل مساعدة رجلك كل أسبوع.'] },
    { en: 'Low-bar MU Negatives', ar: 'نزول بطيء من فوق بار السميث', sets: 4, tg: '3', u: 'عدة', fig: 'mu', how: ['اطلع فوق البار.', 'انزل في 5 ثواني وعدّي الانتقال ببطء.', 'كمّل لحد ما دراعك يتفرد ورجلك على الأرض.'] },
    { en: 'Jumping Low-bar Muscle-up', ar: 'مسل أب بنطة على السميث', sets: 5, tg: '3', u: 'عدة', fig: 'mu', how: ['البار أعلى من راسك بشوية.', 'نط واسحب في نفس اللحظة واقلب فوق البار.', 'قلّل النطة لحد ما السحب يعمل الشغل كله.'] },
  ], harder: [['ارفع البار', 'كل ما البار يعلى، الحركة تقرب من المسل أب الحقيقي.']],
  next: 'لما تلاقي عقلة عالية، ابدأ سلّم المسل أب الأصلي من الـ Band-assisted. الانتقال هيبقى عندك جاهز.',
};
/* gear each ladder step needs; when missing, the alternative ladder takes over */
const LADEQ = {
  fl: () => ['pullup'], bl: () => ['pullup'], hf: i => i >= 1 ? ['pole'] : [], mu: i => i === 0 ? ['pullup'] : ['highbar'],
  hs: i => i >= 3 ? ['wall'] : [], ls: i => i <= 1 ? ['dipbars'] : [], hspu: i => i >= 2 ? ['wall'] : [], pl: () => [],
  sd: () => [], lmu: i => i === 0 ? ['pullup'] : ['smith'],
};
const LADALT = { hf: 'sd', mu: 'lmu' };
