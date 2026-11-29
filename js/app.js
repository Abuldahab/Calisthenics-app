'use strict';
/* Tara app. Data: js/data.js (LAD, DAYS, ORDER, COACH, GO, goLine). Figures: js/fig.js (FIG, mountFigs). */
const $ = s => document.querySelector(s);
const setH = (el, h) => { const r = document.createRange(); r.selectNodeContents(el); el.replaceChildren(r.createContextualFragment(h)); };
const WEEK = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
const DOW = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAYNAME = { sat: 'السبت', sun: 'الحد', mon: 'الاتنين', tue: 'التلات', wed: 'الأربع', thu: 'الخميس', fri: 'الجمعة' };
const DAYCOL = { sat: '#d6403f', sun: '#3f73d8', mon: '#7c8794', tue: '#e2b62e', wed: '#2fa160', thu: '#4a5363', fri: '#7c8794' };
const VIDEO = {
  'Back Squat': 'squat', 'Bench Press': 'bench', 'Weighted Pull-up': 'wpull', 'Chest-to-Wall Handstand': 'handstand', 'Tuck Planche': 'planche',
  'Trap-bar Deadlift': 'trapdl', 'Bulgarian Split Squat': 'bss', 'Lying Leg Curl': 'legcurl', 'Leg Extension': 'legext', 'Standing Calf Raise': 'calf',
  'Pallof Press': 'pallof', 'Dead Bug': 'deadbug', 'Incline DB Press': 'incdb', 'Chest-supported Row': 'csrow', 'Lat Pulldown': 'pulldown',
  'Seated DB Shoulder Press': 'sdbpress', 'Lateral Raise': 'latraise', 'Face Pull': 'facepull', 'Hammer Curl': 'hammer', 'Overhead Triceps Extension': 'ohtri',
  'Weighted Dips': 'dips', 'Explosive Chest-to-bar Pull-ups': 'c2b', 'Muscle-up Technique': 'mutech', 'Tuck Inverted Hang': 'invhang',
  'German Hang': 'germanhang', 'Skin the Cat': 'germanhang', 'Vertical Flag': 'vflag', 'Tuck L-sit': 'tuckl', 'Pike Push-up': 'pikepu',
  'Planche Leans': 'pllean', 'Zone 2 Run': 'run', 'Intervals': 'intervals',
  'Active Hang': 'activehang', 'Scapula Pull-ups': 'scappull', 'Hollow Body Hold': 'hollow', 'Tuck Front Lever Negatives': 'tuckflneg',
  'Tuck Front Lever': 'tuckfl', 'Advanced Tuck Front Lever': 'advtuckfl', 'One-leg Front Lever': 'onelegfl', 'Straddle Front Lever': 'straddlefl', 'Front Lever': 'fullfl',
  'Tuck Back Lever': 'tuckbl', 'Advanced Tuck Back Lever': 'advtuckbl', 'One-leg Back Lever': 'onelegbl', 'Straddle Back Lever': 'straddlebl', 'Back Lever': 'fullbl',
  'Side Plank': 'sideplank', 'Vertical Flag Negatives': 'vflagneg', 'Tuck Flag': 'tuckflag', 'One-leg Flag': 'onelegflag', 'Straddle Flag': 'straddleflag', 'Human Flag': 'fullflag',
  'Straight-bar Dips': 'sbdips', 'Band-assisted Muscle-ups': 'bandmu', 'Muscle-up Negatives': 'muneg', 'First Muscle-up': 'firstmu', 'Clean Muscle-ups': 'cleanmu', 'Weighted Muscle-up': 'weightedmu',
  'High Plank': 'highplank', 'Pike Hold': 'pikehold', 'Elevated Pike Hold': 'elevpikehold', 'Half Wall Walk': 'halfwallwalk', 'Toe Pulls': 'toepulls',
  'Kick-up to Freestanding': 'kickup', 'Freestanding Handstand': 'freehs', 'Support Hold': 'supporthold', 'Knee Raises in Support': 'kneeraise',
  'One-leg L-sit': 'oneleglsit', 'L-sit': 'lsit', 'Elevated Pike Push-up': 'elevpikepu', 'Wall HSPU Negatives': 'wallhspuneg', 'Wall HSPU': 'wallhspu',
  'Wall HSPU Volume': 'wallhspuvol', 'Pseudo Planche Push-ups': 'pseudopu', 'Frog Stand': 'frog', 'Advanced Tuck Planche': 'advtuckpl',
  'Straddle Planche': 'straddlepl', 'Full Planche': 'fullpl', 'Pull-ups': 'c2b', 'Side Plank progression': 'sideplank',
  'DB Bench Press': 'dbbench', 'Incline Barbell Press': 'inclinebb', 'Weighted Push-ups': 'wpushups', 'Push-ups': 'pushups', 'Cable Fly': 'cablefly',
  'Low-to-High Cable Fly': 'lowhighfly', 'Ring Dips': 'ringdips', 'Band-assisted Pull-ups': 'bandpullups', 'Archer Pull-up': 'archer', 'Typewriter Pull-ups': 'typewriter',
  'Straight-arm Pulldown': 'sapulldown', 'Seated Cable Row': 'cablerow', 'One-arm DB Row': 'dbrow', 'Inverted Row': 'invrow', 'Rear-delt Fly': 'reardelt',
  'Band Pull-aparts': 'pullaparts', 'Arnold Press': 'arnold', 'Pike Push-ups': 'pikepushups', 'Cable Lateral Raise': 'cablelat', 'DB Curl': 'dbcurl',
  'Rope Cable Curl': 'ropecurl', 'Rope Pushdown': 'pushdown', 'Close-grip Push-ups': 'cgpushups', 'Hanging Leg Raises': 'hlr', 'Lying Leg Raises': 'lyinglr',
  'Captain Chair Knee Raises': 'captain', 'Band Pallof Press': 'bandpallof', 'Side Plank Leg Raise': 'splegraise', 'Copenhagen Plank': 'copenhagen',
  'Weighted Side Plank': 'wsideplank', 'Suitcase Carry': 'carry', 'Cable Woodchop': 'woodchop', 'Ab Wheel Rollout': 'abwheel', 'Hanging Windshield Wipers': 'wipers',
  'Dragon Flag Negatives': 'dragonneg', 'Goblet Squat': 'goblet', 'Leg Press': 'legpress', 'Hack Squat': 'hack', 'Front Squat (light)': 'frontsq', 'Walking Lunges': 'lunges',
  'Single-leg Leg Press': 'sllegpress', 'Sissy Squat': 'sissy', 'Romanian Deadlift': 'rdl', 'Hip Thrust': 'hipthrust', '45° Back Extension': 'backext',
  'Seated Leg Curl': 'seatedcurl', 'Nordic Curl Negative': 'nordic', 'Seated Calf Raise': 'seatedcalf', 'Leg Press Calf Raise': 'lpcalf', 'Bike Zone 2': 'bike',
  'Incline Walk': 'walk', 'Bike Intervals': 'bikeint', 'Rower Intervals': 'rower', 'Low-bar MU Technique (Smith)': 'lowmutech', 'Smith Straight-bar Dips': 'smithdips',
  'Low-bar MU Negatives': 'lowmuneg', 'Jumping Low-bar Muscle-up': 'jumpmu', 'Rack-upright Flag': 'rackflag',
};

/* muscles worked (for weekly sets per muscle) */
const MUS = {
  'Weighted Pull-up': ['ضهر', 'باي'], 'Chest-supported Row': ['ضهر'], 'Lat Pulldown': ['ضهر', 'باي'], 'Archer Pull-up': ['ضهر', 'باي'],
  'Face Pull': ['كتف خلفي'], 'Rear-delt Fly': ['كتف خلفي'], 'Hammer Curl': ['باي'], 'Hanging Leg Raises': ['بطن'],
  'Back Squat': ['فخد أمامي', 'جلوتس'], 'Trap-bar Deadlift': ['خلفية', 'جلوتس', 'ضهر'], 'Bulgarian Split Squat': ['فخد أمامي', 'جلوتس'],
  'Lying Leg Curl': ['خلفية'], 'Leg Extension': ['فخد أمامي'], 'Standing Calf Raise': ['سمانة'], 'Pallof Press': ['بطن'], 'Dead Bug': ['بطن'],
  'Bench Press': ['صدر', 'تراي', 'كتف أمامي'], 'Incline DB Press': ['صدر', 'كتف أمامي'], 'Weighted Dips': ['صدر', 'تراي'],
  'Seated DB Shoulder Press': ['كتف أمامي', 'تراي'], 'Lateral Raise': ['كتف جانبي'], 'Overhead Triceps Extension': ['تراي'], 'Cable Fly': ['صدر'],
  'Muscle-up Technique': ['ضهر', 'تراي'], 'Pike Compression Lifts': ['بطن'],
};
const LADMUS = { fl: ['ضهر', 'بطن'], bl: ['ضهر', 'كتف أمامي'], hf: ['بطن', 'كتف جانبي'], mu: ['ضهر', 'تراي'], hs: ['كتف أمامي'], ls: ['بطن'], hspu: ['كتف أمامي', 'تراي'], pl: ['كتف أمامي', 'صدر'] };

/* replacements: equipment- or pain-based */
const ALT = {
  'Back Squat': [['Leg Press', 'لو الضهر بيوجعك أو الرف مشغول'], ['Goblet Squat', 'أخف على الضهر، دمبل قدام صدرك'], ['Hack Squat', 'ماكينة، الضهر مسنود']],
  'Trap-bar Deadlift': [['Hip Thrust', 'لو الضهر وجعك، نفس الجلوتس من غير ضغط'], ['Romanian Deadlift', 'بوزن أخف و RIR 3'], ['45° Back Extension', 'لو مفيش تراب بار وعايز حاجة خفيفة']],
  'Bulgarian Split Squat': [['Walking Lunges', 'لو مفيش بنش فاضي'], ['Single-leg Leg Press', 'ثبات أكتر']],
  'Lying Leg Curl': [['Seated Leg Curl', 'لو الماكينة مشغولة'], ['Nordic Curl Negative', 'من غير ماكينة']],
  'Leg Extension': [['Sissy Squat', 'من غير ماكينة'], ['Front Squat (light)', 'لو الماكينة مش موجودة']],
  'Standing Calf Raise': [['Seated Calf Raise', 'ماكينة قاعد'], ['Leg Press Calf Raise', 'على الليج برس']],
  'Pallof Press': [['Side Plank', 'من غير كابل'], ['Band Pallof Press', 'بالأستك']],
  'Dead Bug': [['Hollow Body Hold', 'نفس الشغل على البطن']],
  'Bench Press': [['DB Bench Press', 'لو البنش مشغول أو الكتف بيوجعك'], ['Weighted Push-ups', 'من غير بنش']],
  'Incline DB Press': [['Incline Barbell Press', 'بالبار'], ['Low-to-High Cable Fly', 'لو الكتف تعبان']],
  'Chest-supported Row': [['Seated Cable Row', 'بالكابل'], ['One-arm DB Row', 'إيدك على البنش']],
  'Lat Pulldown': [['Pull-ups', 'من غير ماكينة'], ['Band-assisted Pull-ups', 'لو مفيش ماكينة وعايز عدد']],
  'Seated DB Shoulder Press': [['Arnold Press', 'تنويعة'], ['Pike Push-ups', 'من غير دمبلز']],
  'Lateral Raise': [['Cable Lateral Raise', 'شد ثابت طول الحركة']],
  'Face Pull': [['Band Pull-aparts', 'بالأستك'], ['Rear-delt Fly', 'بالدمبلز']],
  'Hammer Curl': [['DB Curl', 'قبضة عادية'], ['Rope Cable Curl', 'بالكابل']],
  'Overhead Triceps Extension': [['Rope Pushdown', 'بالكابل'], ['Close-grip Push-ups', 'من غير أدوات']],
  'Weighted Pull-up': [['Lat Pulldown', 'لو مفيش حزام أوزان'], ['Pull-ups', 'من غير وزن، عدد أكتر']],
  'Weighted Dips': [['Ring Dips', 'لو فيه حلق'], ['DB Bench Press', 'لو الكتف بيوجعك في الديبس']],
  'Archer Pull-up': [['Typewriter Pull-ups', 'تنويعة'], ['Weighted Pull-up', 'بوزن خفيف']],
  'Hanging Leg Raises': [['Lying Leg Raises', 'لو المسكة تعبت'], ['Captain Chair Knee Raises', 'على الجهاز']],
  'Zone 2 Run': [['Bike Zone 2', 'لو الضهر أو الركبة تعبانة'], ['Incline Walk', 'مشاية مايلة']],
  'Intervals': [['Bike Intervals', 'نفس الجولات على العجلة'], ['Rower Intervals', 'على التجديف']],
  'Human Flag': [['Copenhagen Plank', 'أقرب تمرين أرضي لشدّة الجنب'], ['Side Plank Leg Raise', 'أسهل، على الأرض'], ['Suitcase Carry', 'قوة الجنب وإنت ماشي'], ['Rack-upright Flag', 'لو فيه عمود ثابت في الأرض']],
  'Muscle-up Technique': [['Low-bar MU Technique (Smith)', 'لو مفيش عقلة عالية'], ['Smith Straight-bar Dips', 'الزقة فوق البار بس']],
};

/* ---------- state ---------- */
const KEY = 'tara-v1';
const blank = () => ({ v: 1, lad: { fl: 3, bl: 0, hf: 1, mu: 0, hs: 4, ls: 2, hspu: 0, pl: 0, sd: 0, lmu: 0 }, session: null, logs: [], start: null, body: [], settings: { rest: 120, sound: true, vib: true }, swaps: {}, gear: { ...GEAR_DEFAULT }, events: [], game: null });
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v) { const b = blank(); s.lad = Object.assign(b.lad, s.lad); s.settings = Object.assign(b.settings, s.settings); s.gear = Object.assign(b.gear, s.gear); s.swaps = s.swaps || {}; return Object.assign(b, s); } } catch (e) { } return blank(); }
let ST = load();
let saveT = null;
function save(now) { clearTimeout(saveT); const f = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { toast('مفيش مساحة تخزين كفاية. صدّر نسخة احتياطية.'); } }; now ? f() : (saveT = setTimeout(f, 300)); }

/* ---------- helpers ---------- */
const range = tg => { const m = String(tg).match(/[\d.]+/g) || ['0']; const a = +m[0], b = +(m[1] || m[0]); return [a, b]; };
const rirOf = r => r == null || r === '—' ? null : range(r)[0];
const isTime = u => /ث|دقيقة|min|s$/.test(u || '') && !/عدة/.test(u || '');
const restSec = s => { if (!s || s === '—') return 0; const n = (String(s).match(/[\d.]+/g) || ['2']).map(Number); const avg = n.reduce((a, b) => a + b, 0) / n.length; return /ثانية|ث\b/.test(s) && !/دق/.test(s) ? Math.round(avg) : Math.round(avg * 60); };
const e1 = (w, r, rir) => w * (1 + (r + (rir || 0)) / 30);
const loadFor = (E, r, rir) => E / (1 + (r + (rir || 0)) / 30);
const rnd = (x, s = 2.5) => Math.round(x / s) * s;
/* lifters under-predict reps left by ~1, more when far from failure (Halperin 2022): a reported RIR of 3+ is read as one more */
const rirAdj = (r, def) => { const v = r === '' || r == null ? def : +r; return v >= 3 ? v + 1 : v; };
const fmt = n => (Math.round(n * 100) / 100).toString();
const rr = (lo, hi) => lo === hi ? String(hi) : `${lo}-${hi}`;
const isBW = en => /Pull-up|Dips|Muscle-up|Chin-up/.test(en || '');
const bodyKg = () => (ST.body.length ? ST.body[ST.body.length - 1].kg : 82);
const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const hms = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : mmss(s); };
const fmtDate = ts => new Date(ts).toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/></svg>',
  prog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  skill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V14h4v-4h4V6h4V3"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-6 4 3 7-9"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/></svg>',
};

/* ---------- program model ---------- */
function weekInfo() {
  if (!ST.start) return { cyc: 1, deload: false, txt: 'الأسبوع 1 بيبدأ من أول تمرينة تسجّلها.' };
  const wk = Math.floor((Date.now() - ST.start) / (7 * 864e5)) + 1, cyc = ((wk - 1) % 12) + 1, deload = cyc === 6 || cyc === 12;
  const txt = cyc <= 5 ? `الأسبوع ${cyc} من 12: بلوك بناء. الأساسيين 4 × 4-6.` : cyc === 6 ? 'الأسبوع 6: تخفيف واختبار. نص المجموعات بنفس الأوزان، واختبر أقصى 3 عدات.' : cyc <= 11 ? `الأسبوع ${cyc} من 12: بلوك قوة. الأساسيين 5 × 3-5.` : 'الأسبوع 12: تخفيف واختبار نهائي.';
  return { wk, cyc, deload, txt };
}
function stepOf(lad) { const L = LAD[lad]; const i = Math.min(ST.lad[lad] || 0, L.steps.length - 1); return { i, s: L.steps[i], mastered: (ST.lad[lad] || 0) >= L.steps.length }; }
const hasGear = eq => (eq || []).every(g => ST.gear[g] !== false);
const missingGear = eq => (eq || []).filter(g => ST.gear[g] === false).map(g => GEAR[g][0]);
/* the ladder actually trained: switches to the alternative ladder when the gym lacks the gear */
function effLad(lad) { const { i } = stepOf(lad); const need = LADEQ[lad] ? LADEQ[lad](i) : []; const alt = !hasGear(need) && LADALT[lad] ? LADALT[lad] : lad;
  if (alt === 'lmu' && (ST.lad.lmu || 0) === 0 && ST.lad.mu >= 1) ST.lad.lmu = 1; /* explosive pulls already done */
  return alt; }
const musAr = ids => ids.map(id => MUSCLES[id]).filter(Boolean);
function musOf(en, lad) { if (lad && LADM[lad]) return musAr(LADM[lad][0].concat(LADM[lad][1])); const e = LIBX[en]; return e ? musAr(e.m.concat(e.s)) : (MUS[en] || []); }
function ladInfo(lad, i, from) {
  const L = LAD[lad], s = L.steps[i];
  return { kind: 'ladder', lad, from, stepI: i, key: lad + ':' + i, en: s.en, ar: s.ar, ladName: L.name, fig: s.fig, n: s.sets, tg: s.tg, u: s.u, rest: L.rest, how: s.how, tip: s.tip, w: false, muscles: musOf(s.en, lad), mid: LADM[lad] };
}
/* pick the exercise for a program slot: permanent swap first, then a gear-based swap */
function slotEn(en) {
  if (ST.swaps[en]) return { en: ST.swaps[en], why: 'swap' };
  const e = LIBX[en];
  if (e && !hasGear(e.eq)) { const alt = (ALT[en] || []).map(a => a[0]).find(a => !LIBX[a] || hasGear(LIBX[a].eq)); if (alt) return { en: alt, why: 'gear', miss: missingGear(e.eq) }; }
  return { en };
}
/* resolve a program item to what is done today */
function info(it) {
  const wk = weekInfo();
  if (it.kind === 'ladder') {
    const lad = effLad(it.lad), { i, mastered } = stepOf(lad);
    return { ...ladInfo(lad, i, lad !== it.lad ? it.lad : null), mastered };
  }
  if (it.kind === 'warm') return { kind: 'warm', key: 'warm:' + it.en, en: it.en, ar: it.ar, fig: it.fig, how: it.how, sets: it.sets };
  let n = it.n, tg = it.tg;
  if (it.main && wk.cyc >= 7 && wk.cyc <= 11) { n = 5; tg = '3-5'; }
  if (wk.deload) n = Math.max(1, Math.ceil(n / 2));
  const pick = slotEn(it.en);
  if (pick.en !== it.en) {
    const e = LIBX[pick.en] || {}; const sameUnit = (e.u || it.u) === it.u;
    return { kind: 'ex', key: pick.en, en: pick.en, ar: e.ar || '', fig: it.fig, n, tg: sameUnit ? tg : e.tg, u: e.u || it.u, w: e.w ?? !!it.w, rir: e.rir === null ? null : (it.rir ?? e.rir), rest: it.rest, how: e.how && e.how.length ? e.how : it.how, tip: e.tip, main: it.main, muscles: musOf(pick.en), orig: it.en, why: pick.why, miss: pick.miss };
  }
  return { kind: 'ex', key: it.en, en: it.en, ar: it.ar, fig: it.fig, n, tg, u: it.u, w: !!it.w, rir: it.rir, rest: it.rest, how: it.how, tip: it.tip, main: it.main, muscles: musOf(it.en) };
}
/* library: every exercise and ladder step by key */
function lib(key) {
  for (const k of ORDER) for (const it of DAYS[k].items) if (!it.kind && info(it).en === key) return { ...info(it), day: k, item: it };
  const m = key.match(/^(\w+):(\d+)$/);
  if (m && LAD[m[1]] && LAD[m[1]].steps[+m[2]]) return ladInfo(m[1], +m[2]);
  if (LIBX[key]) return libEntry(key);
  for (const k of ORDER) for (const it of DAYS[k].items) if (!it.kind && it.en === key) return { kind: 'ex', key, en: key, ar: it.ar, fig: it.fig, n: it.n, tg: it.tg, u: it.u, w: !!it.w, rir: it.rir, rest: it.rest, how: it.how, tip: it.tip, muscles: musOf(key), day: k };
  return { kind: 'custom', key, en: key, ar: '', n: 3, tg: '8-12', u: 'عدة', w: true, rir: '2', rest: '2 دقيقة', how: [], muscles: [] };
}
function libEntry(en) { const e = LIBX[en]; return { kind: 'ex', key: en, en, ar: e.ar, fig: '', n: e.n, tg: e.tg, u: e.u, w: e.w, rir: e.rir, rest: e.rest, how: e.how, tip: e.tip, muscles: musOf(en), eq: e.eq }; }

/* ---------- logs, records, suggestions ---------- */
const doneSets = log => log.items.flatMap(x => x.sets);
function setsFor(key) { const out = []; for (const l of ST.logs) for (const x of l.items) if (x.key === key) out.push({ log: l, x }); return out; }
function lastFor(key) { for (let i = ST.logs.length - 1; i >= 0; i--) { const x = ST.logs[i].items.find(y => y.key === key); if (x) return { log: ST.logs[i], x }; } return null; }
function records(key, extra = []) {
  const r = { heavy: 0, e1: 0, setVol: 0, sessVol: 0, reps: 0, hold: 0 };
  const scan = (sets) => { let sv = 0; for (const s of sets) { const w = +s.w || 0, n = +s.r || 0; if (s.type === 'W') continue; r.heavy = Math.max(r.heavy, w); if (w && n && n <= 12) r.e1 = Math.max(r.e1, e1(w, n, 0)); r.setVol = Math.max(r.setVol, w * n); r.reps = Math.max(r.reps, n); sv += w * n; } r.sessVol = Math.max(r.sessVol, sv); };
  for (const { x } of setsFor(key)) scan(x.sets);
  if (extra.length) scan(extra);
  return r;
}
function suggestToday(I) {
  if (I.kind === 'warm') return null;
  const last = lastFor(I.key); const [lo, hi] = range(I.tg); const rirT = rirOf(I.rir) ?? 2;
  if (!last) return I.w ? { txt: `أول مرة: اختار وزن يخليك تعمل ${hi} وفاضلك ${rirT}.` } : null;
  const sets = last.x.sets.filter(s => s.type !== 'W');
  if (I.w) {
    const bw = isBW(I.en) ? bodyKg() : 0;
    let best = 0; for (const s of sets) { const w = +s.w, n = +s.r; if ((w || bw) && n) best = Math.max(best, e1(w + bw, n, rirAdj(s.rir, rirT))); }
    if (!best) return null;
    const step = bw ? 1.25 : 2.5;
    const w = Math.max(0, rnd(loadFor(best, hi, rirT) - bw, step));
    const allTop = sets.length && sets.every(s => +s.r >= hi);
    return { w, txt: allTop ? `خلّصت كل المجموعات المرة اللي فاتت: العب ${fmt(w)} كجم × ${rr(lo, hi)}.` : `اقتراح النهارده: ${fmt(w)} كجم × ${hi} (من أدائك آخر مرة).` };
  }
  const reps = sets.map(s => +s.r || 0);
  if (I.kind === 'ladder') {
    const hitsLast = reps.length >= I.n && reps.every(v => v >= hi);
    const prev = ST.logs.slice(0, ST.logs.indexOf(last.log)).reverse().map(l => l.items.find(y => y.key === I.key)).find(Boolean);
    const hitsPrev = prev && prev.sets.filter(s => s.type !== 'W').length >= I.n && prev.sets.every(s => s.type === 'W' || +s.r >= hi);
    if (hitsLast && hitsPrev) return { ok: true, advance: I.lad, txt: 'وصلت للهدف مرتين ورا بعض. جاهز تطلع الدرجة الجاية.' };
    if (hitsLast) return { ok: true, txt: 'وصلت للهدف المرة اللي فاتت. لو وصلته النهارده تطلع درجة.' };
    if (reps.length && isTime(I.u)) { const best = Math.max(...reps); return { txt: `آخر مرة أحسن ثبات ${best} ث. حاول توصل ${Math.min(hi, best + 3)} ث النهارده (2-3 ثواني زيادة كل تمرينة).` }; }
    if (reps.length) { const best = Math.max(...reps); return { txt: `آخر مرة أحسن مجموعة ${best}. حاول تزوّد عدة واحدة في أول مجموعة.` }; }
    return null;
  }
  if (reps.length && Math.min(...reps) >= hi + 2) return { txt: `المجموعات بقت سهلة (${Math.min(...reps)}+). زوّد 1.25-2.5 كجم أو صعّب التمرين.` };
  return null;
}
function afterSet(I, s) {
  const [lo, hi] = range(I.tg); const rirT = rirOf(I.rir) ?? 2; const n = +s.r;
  if (!n) return null;
  const bw = isBW(I.en) ? bodyKg() : 0;
  if (I.w && (+s.w || bw)) {
    const rir = rirAdj(s.rir, rirT);
    const step = bw ? 1.25 : 2.5;
    const nx = Math.max(0, rnd(loadFor(e1((+s.w || 0) + bw, n, rir), hi, rirT) - bw, step));
    if (n >= hi + 2 || rir >= rirT + 2) return { w: nx, txt: `سهلة عليك. المجموعة الجاية: ${fmt(nx)} كجم × ${hi}.` };
    if (n < lo - 1 || rir < Math.max(0, rirT - 1)) return { w: nx, txt: `تقيلة شوية. المجموعة الجاية: ${fmt(nx)} كجم × ${rr(lo, hi)}.` };
    return { w: +s.w || 0, ok: true, txt: `مظبوط. كمّل بنفس الوزن ${fmt(+s.w || 0)} كجم.` };
  }
  if (n >= hi + 2) return { txt: isTime(I.u) ? 'ثبات أطول من الهدف. المرة الجاية جرّب الدرجة الأصعب أو زوّد الوقت.' : 'عدات أكتر من الهدف بكتير. زوّد وزن في الحزام أو صعّب الدرجة.' };
  if (n < lo - 1) return { txt: 'أقل من الهدف. خد راحة أطول قبل المجموعة الجاية، ومتضحيش بالفورم.' };
  return { ok: true, txt: 'على الهدف بالظبط.' };
}

/* ---------- toast, burst, sheet ---------- */
function toast(t, pr) { const d = document.createElement('div'); d.className = 'toast' + (pr ? ' pr' : ''); d.textContent = t; document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('on')); setTimeout(() => { d.classList.remove('on'); setTimeout(() => d.remove(), 500); }, 2600); }
function burst(x, y) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#e2b62e', '#ff7a45', '#4cc38a', '#ece7de'];
  for (let i = 0; i < 14; i++) { const b = document.createElement('i'); b.className = 'burst'; b.style.background = cols[i % 4]; b.style.left = x + 'px'; b.style.top = y + 'px'; document.body.appendChild(b); const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70; b.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.3)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => b.remove(); }
}
function sheet(html, onClick) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; const sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'dialog');
  setH(sh, '<div class="grab"></div>' + html); document.body.append(bg, sh);
  requestAnimationFrame(() => { bg.classList.add('on'); sh.classList.add('on'); });
  const close = () => { bg.classList.remove('on'); sh.classList.remove('on'); setTimeout(() => { bg.remove(); sh.remove(); }, 450); };
  bg.onclick = close; sh.onclick = e => { const b = e.target.closest('[data-act]'); if (b) { onClick && onClick(b.dataset.act, b); close(); } };
  return close;
}
const vib = p => { if (ST.settings.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };
let AC = null;
function beep() { if (!ST.settings.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime; [0, .22, .44].forEach((d, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = i === 2 ? 1180 : 880; g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.35, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .18); o.connect(g).connect(AC.destination); o.start(t + d); o.stop(t + d + .2); }); } catch (e) { } }

/* ---------- media ---------- */
function stage(I, big) {
  const v = VIDEO[I.en];
  if (v) return `<div class="stage" ${big ? `data-p3d="${v}"` : ''}><video src="videos/v_${v}.mp4" autoplay muted loop playsinline preload="${big ? 'auto' : 'metadata'}" aria-label="${esc(I.en)}"></video></div>`;
  return `<div class="stage fig" data-fig="${I.fig}"></div>`;
}
function thumb(I) { const v = VIDEO[I.en]; return v ? `<div class="thumb"><video src="videos/v_${v}.mp4#t=1.2" muted playsinline preload="metadata"></video></div>` : `<div class="thumb" data-fig="${I.fig || ''}" data-still="1"></div>`; }

/* ---------- views ---------- */
const topbar = (to, crumb) => `<div class="top"><button class="back" aria-label="رجوع" onclick="go('${to}')">${ICON.back}</button><span class="crumb">${crumb}</span></div>`;
const go = h => { location.hash = h; };
const todayKey = () => DOW[new Date().getDay()];
function weekStart() { const d = new Date(); d.setHours(0, 0, 0, 0); const idx = (d.getDay() + 1) % 7; d.setDate(d.getDate() - idx); return d.getTime(); }

function vHome() {
  const k = todayKey(), D = DAYS[k], wk = weekInfo();
  document.documentElement.style.setProperty('--day', DAYCOL[k]);
  const ws = weekStart(); const thisWeek = ST.logs.filter(l => l.start >= ws);
  const doneDays = new Set(thisWeek.map(l => l.day));
  const strip = WEEK.map(d => `<button class="wd ${doneDays.has(d) ? 'done' : ''} ${d === k ? 'now' : ''}" style="--c:${DAYS[d] || d === 'thu' ? DAYCOL[d] : ''}" ${DAYS[d] ? `onclick="go('day-${d}')"` : ''}><i></i>${DAYNAME[d].replace('ال', '')}</button>`).join('');
  const sets = thisWeek.reduce((a, l) => a + doneSets(l).filter(s => s.type !== 'W').length, 0);
  let streak = 0; for (let w = 0; w < 52; w++) { const a = ws - w * 7 * 864e5, b = a + 7 * 864e5; const c = ST.logs.filter(l => l.start >= a && l.start < b).length; if (c >= 3) streak++; else if (w > 0) break; }
  let hero;
  if (ST.session) { const S = ST.session; hero = `<div class="today" style="--day:${DAYCOL[S.day]}"><div class="row"><div class="plate"></div><div class="grow"><h1>تمرينة شغالة</h1><p class="muted">${DAYNAME[S.day]}: ${DAYS[S.day].title}</p></div></div><div class="meta"><span class="chip ember">⏱ <span data-clock>${hms((Date.now() - S.start) / 1000)}</span></span></div><button class="key go block" onclick="go('live')">كمّل التمرينة</button></div>`; }
  else if (!D) hero = `<div class="today" style="--day:${DAYCOL.thu}"><div class="row"><div class="plate"></div><div class="grow"><h1>النهارده راحة</h1><p class="muted">امشي 8-10 آلاف خطوة، ونام 7-9 ساعات.</p></div></div><div class="meta"><span class="chip">بكرة: ${DAYNAME.fri} · ${DAYS.fri.title}</span></div><button class="key ghost block" onclick="go('program')">اختار تمرينة تانية</button></div>`;
  else { const items = D.items.filter(i => i.kind !== 'warm'); hero = `<div class="today"><div class="row"><div class="plate big"></div><div class="grow"><p class="muted">النهارده ${DAYNAME[k]}</p><h1>${D.title}</h1></div></div><div class="fig" data-fig="${D.fig}"></div><div class="meta"><span class="chip day">${D.tag}</span><span class="chip">${D.cardio ? (D.dur || D.items[0].tg + ' ' + D.items[0].u) : items.length + ' تمارين'}</span>${items.filter(i => i.kind === 'ladder').map(i => `<span class="chip ember en">${LAD[i.lad].name}</span>`).join('')}</div><div class="row"><button class="key go grow" onclick="startSession('${k}')">ابدأ التمرينة</button><button class="key ghost" onclick="go('day-${k}')">شوف التمارين</button></div></div>`; }
  const coach = coachNotes();
  const G = computeGame();
  return `${playerCard(G, true)}<div style="height:12px"></div>${hero}
  <div class="week">${strip}</div>
  <div class="banner" style="margin-top:12px"><span>📅</span><div>${wk.txt}</div></div>
  ${coach}
  ${questCard()}
  <h2>الأسبوع ده</h2>
  <div class="stats"><div class="stat"><b class="num">${thisWeek.length}</b><span>تمرينة</span></div><div class="stat"><b class="num">${sets}</b><span>مجموعة شغل</span></div><div class="stat"><b class="num">${streak}</b><span>أسابيع ورا بعض</span></div></div>
  <h2>آخر تمرينات</h2>
  <div class="list">${ST.logs.slice(-3).reverse().map(l => `<button class="item" onclick="go('log-${l.id}')"><div class="plate" style="--c:${DAYCOL[l.day]}"></div><div class="grow"><div class="t">${DAYNAME[l.day]}: ${DAYS[l.day]?.title || ''}</div><div class="s">${fmtDate(l.start)} · ${hms(l.dur)} · ${doneSets(l).length} مجموعة</div></div>${ICON.chev}</button>`).join('') || '<div class="card muted">لسه مفيش تمرينات. ابدأ أول واحدة وأرقامك هتظهر هنا.</div>'}</div>`;
}
function coachNotes() {
  const out = [];
  for (const k of ORDER) for (const it of DAYS[k].items) if (it.kind === 'ladder') { const I = info(it); const s = suggestToday(I); if (s && s.advance) out.push(`<div class="banner ok"><span>⬆️</span><div><b class="en">${LAD[I.lad].name}</b>: ${s.txt} <button class="key sm ok" onclick="advance('${I.lad}');render()">اطلع درجة</button></div></div>`); }
  /* deload check: main lifts dropping 2 sessions in a row */
  const mains = []; for (const k of ORDER) for (const it of DAYS[k].items) if (it.main) mains.push(it.en);
  let dropping = 0;
  for (const m of mains) { const h = setsFor(m).slice(-3).map(({ x }) => Math.max(0, ...x.sets.filter(s => s.type !== 'W').map(s => e1(+s.w || 0, +s.r || 0, 0)))); if (h.length === 3 && h[2] < h[1] && h[1] < h[0]) dropping++; }
  /* stall: a weighted lift whose estimated max hasn't gone up in its last 3 sessions */
  const seenSlots = new Set();
  for (const k of ORDER) for (const it of DAYS[k].items) if (!it.kind && it.w) { const I = info(it); if (seenSlots.has(I.key)) continue; seenSlots.add(I.key);
    const h = setsFor(I.key).slice(-4).map(({ x }) => Math.max(0, ...x.sets.filter(s => s.type !== 'W').map(s => e1(+s.w || 0, +s.r || 0, 0))));
    if (h.length === 4 && Math.max(h[1], h[2], h[3]) <= h[0] + 0.01) out.push(`<div class="banner ember"><span>⏸️</span><div><b class="en">${esc(I.en)}</b> واقف من 3 تمرينات. جرّب أسبوعين بعدات أكتر (6-8) بوزن أخف، أو بدّله ببديل من قايمة التمرين، وبعدين ارجعله.</div></div>`); }
  /* weekly volume: from Tuesday on, flag muscles far under ~10 sets; warn above ~22 */
  if (typeof muscleStats === 'function' && ST.logs.length) {
    const ms = muscleStats(); const dayIdx = (new Date().getDay() + 1) % 7;
    if (dayIdx >= 3) { const low = Object.entries(ms).filter(([, v]) => v.week < 4).sort((a, b) => a[1].week - b[1].week).slice(0, 2);
      if (low.length) out.push(`<div class="banner"><span>📉</span><div>الأسبوع ده لسه قليل على: ${low.map(([id, v]) => `<a href="#progress" onclick="setTimeout(()=>muscleSheet('${id}'),300)">${MUSCLES[id]}</a> (${fmt(v.week)})`).join('، ')}. الهدف حوالي 10 مجموعات للعضلة في الأسبوع.</div></div>`); }
    const high = Object.entries(ms).filter(([, v]) => v.week > 22);
    if (high.length) out.push(`<div class="banner ember"><span>⚠️</span><div>${high.map(([id]) => MUSCLES[id]).join('، ')} عدّت 22 مجموعة الأسبوع ده. زيادة كده مش بتضيف كتير وبتأخر الاستشفا.</div></div>`); }
  if (dropping >= 2) out.push('<div class="banner ember"><span>🔻</span><div>أرقامك في الأساسيين بتنزل تمرينتين ورا بعض. الكوتش بيقترح أسبوع تخفيف: نص المجموعات بنفس الأوزان.</div></div>');
  return out.length ? '<div class="stack" style="margin-top:12px">' + out.join('') + '</div>' : '';
}
function vProgram() {
  const card = k => { const D = DAYS[k]; const n = D.items.filter(i => i.kind !== 'warm').length; return `<button class="item" onclick="go('day-${k}')" style="--day:${DAYCOL[k]}"><div class="plate" style="--c:${DAYCOL[k]}"></div><div class="grow"><div class="t">${DAYNAME[k]}: ${D.title}</div><div class="s">${D.tag} · ${D.cardio ? (D.dur || D.items[0].tg + ' ' + D.items[0].u) : n + ' تمارين'}</div></div>${ICON.chev}</button>`; };
  return `<h1>البرنامج</h1><p class="muted">يومين كاليستانكس، ويومين جيم، ويومين كارديو. الخميس راحة.</p><h2>الأيام</h2><div class="list">${ORDER.map(card).join('')}</div>
  <h2>نظام الـ 12 أسبوع</h2><div class="card stack"><div><b>1-5:</b> بلوك بناء، الأساسيين 4 × 4-6.</div><div><b>6:</b> تخفيف واختبار.</div><div><b>7-11:</b> بلوك قوة، الأساسيين 5 × 3-5. التطبيق بيغيّرها لوحده.</div><div><b>12:</b> تخفيف واختبار نهائي.</div></div>
  <h2>قاعدة الضهر</h2><div class="banner ember"><span>⚠️</span><div>وجع 3 من 10 أو أقل ويروح في 24 ساعة يبقى تمام. أقوى من كده، بدّل التمرين من قايمة البدائل. لو كمّل أكتر من أسبوعين أو نزل في الرجل، روح لدكتور.</div></div>
  <div class="row" style="margin-top:16px"><button class="key ghost grow" onclick="go('history')">كل التمرينات اللي فاتت</button></div>`;
}
function vDay(k) {
  const D = DAYS[k]; document.documentElement.style.setProperty('--day', DAYCOL[k]);
  const rows = D.items.map(it => { const I = info(it); const tgt = I.kind === 'warm' ? I.sets : `${I.n} × ${I.tg} ${I.u}`; const to = I.kind === 'ladder' ? `skill-${I.lad}` : `ex-${encodeURIComponent(I.key)}`;
    return `<button class="item ${I.kind === 'ladder' ? 'skill' : ''}" onclick="go('${I.kind === 'warm' ? 'day-' + k : to}')">${thumb(I)}<div class="grow"><div class="t en" style="text-align:start">${esc(I.kind === 'ladder' ? I.ladName : I.en)}</div><div class="s">${I.kind === 'ladder' ? 'إنت في: <span class="en">' + esc(I.en) + '</span> · ' : ''}${esc(tgt)}${I.rir ? ' · RIR ' + I.rir : ''}</div>${I.orig ? `<div class="s" style="color:var(--ember)">بدل <span class="en">${esc(I.orig)}</span>${I.why === 'gear' ? ' (مفيش ' + esc(I.miss.join('، ')) + ')' : ''}</div>` : ''}${I.from ? `<div class="s" style="color:var(--ember)">بدل سلّم <span class="en">${esc(LAD[I.from].name)}</span> عشان الأدوات</div>` : ''}</div>${I.kind === 'warm' ? '' : ICON.chev}</button>`; }).join('');
  return topbar('program', 'البرنامج') + `<div class="row"><div class="plate big"></div><div><h1>${DAYNAME[k]}: ${D.title}</h1><p class="muted en" style="text-align:start">${D.sub}</p></div></div>
  <div style="margin:16px 0">${ST.session ? `<button class="key ghost block" onclick="go('live')">عندك تمرينة شغالة، كمّلها</button>` : `<button class="key go block" onclick="startSession('${k}')">ابدأ التمرينة</button>`}</div>
  <div class="list">${rows}</div>`;
}
function vEx(key) {
  const I = lib(key); const r = records(key); const hist = setsFor(key).slice(-12);
  const c = COACH[I.en];
  const alts = altsFor(I).map(a => [a.en, a.ok ? a.why : 'محتاج ' + a.miss.join('، ')]);
  const isW = I.w; const unit = isTime(I.u) ? 'ث' : 'عدة';
  const pts = hist.map(({ log, x }) => { const ss = x.sets.filter(s => s.type !== 'W'); return { d: log.start, y: isW ? Math.max(0, ...ss.map(s => +s.r <= 12 ? e1(+s.w || 0, +s.r || 0, 0) : 0)) : Math.max(0, ...ss.map(s => +s.r || 0)) }; });
  return topbar(I.day ? 'day-' + I.day : (I.lad ? 'skill-' + I.lad : 'program'), I.day ? DAYNAME[I.day] : 'رجوع') + `<div class="stack">
  ${stage(I, true)}
  <div><h1 class="en" style="text-align:start">${esc(I.en)}</h1><p class="muted">${esc(I.ar || '')}</p></div>
  ${I.orig && I.why === 'swap' ? `<div class="banner ember"><span>🔁</span><div>ده بديل ثابت لـ <span class="en">${esc(I.orig)}</span> في البرنامج. <button class="key sm ghost" onclick="unswap('${esc(I.orig)}')">رجّع الأصلي</button></div></div>` : ''}
  ${I.orig && I.why === 'gear' ? `<div class="banner ember"><span>🏗️</span><div>اتبدل لوحده بدل <span class="en">${esc(I.orig)}</span> عشان مفيش ${esc(I.miss.join('، '))}. تقدر تغيّر ده من الإعدادات.</div></div>` : ''}
  ${I.eq && missingGear(I.eq).length ? `<div class="banner ember"><span>🏗️</span><div>التمرين ده محتاج ${esc(missingGear(I.eq).join('، '))}، ومش متعلّم إنها موجودة عندك.</div></div>` : ''}
  ${I.day && I.kind === 'ex' ? `<button class="key ghost block" onclick="swapSlot('${esc(I.orig || I.en)}')">🔁 بدّل التمرين ده في البرنامج</button>` : ''}
  <div class="kv"><div><small>المجموعات</small><b class="num">${I.n}</b></div><div><small>الهدف</small><b class="num">${esc(I.tg)} ${esc(I.u)}</b></div><div><small>الراحة</small><b>${esc(I.rest || '—')}</b></div></div>
  ${I.kind === 'ladder' && isTime(I.u) ? `<div class="banner"><span>📐</span><div>الثبات بيقوّي أكتر قريب من الزاوية اللي بتثبت فيها، فكمّله بتمرين بحركة كاملة لنفس العضلة. زوّد 2-3 ثواني كل تمرينة لحد الهدف.</div></div>` : ''}
  ${I.rir ? `<div class="banner"><span>🎚️</span><div><b>RIR ${I.rir}:</b> وقّف وفاضلك ${I.rir} عدة تقريبًا كنت تقدر تعملها.</div></div>` : ''}
  ${I.muscles.length ? `<div class="row" style="flex-wrap:wrap;gap:6px">${I.muscles.map(m => `<span class="chip day">${m}</span>`).join('')}</div>` : ''}
  ${I.how && I.how.length ? `<div class="card"><h3 style="margin-bottom:8px">إزاي تعمله</h3><ol class="how">${I.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol></div>` : ''}
  ${c ? `<details class="fold"><summary>🎯 ركّز على</summary><div><ul class="plain">${c.f.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></details><details class="fold"><summary>⚠️ غلطات شائعة</summary><div><ul class="plain">${c.m.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></details><details class="fold"><summary>💡 ليه التمرين ده</summary><div><p>${esc(c.y)}</p></div></details>` : ''}
  ${I.tip ? `<div class="banner"><span>💡</span><div>${esc(I.tip)}</div></div>` : ''}
  ${alts.length ? `<div class="card"><h3 style="margin-bottom:8px">بدايل</h3><div class="alts">${alts.map(a => `<div class="alt"><div><b class="en">${esc(a[0])}</b><div class="muted" style="font-size:13px">${esc(a[1])}</div></div></div>`).join('')}</div></div>` : ''}
  <div class="card"><h3 style="margin-bottom:8px">أرقامك</h3>${hist.length ? `<table class="t">${isW ? `<tr><td>أتقل وزن</td><td class="n">${fmt(r.heavy)} كجم</td></tr><tr><td>الوزن الأقصى المتوقع (1RM)</td><td class="n">${fmt(r.e1)} كجم</td></tr><tr><td>أحسن مجموعة (وزن × عدات)</td><td class="n">${fmt(r.setVol)} كجم</td></tr><tr><td>أحسن حجم في تمرينة</td><td class="n">${fmt(r.sessVol)} كجم</td></tr>` : `<tr><td>${unit === 'ث' ? 'أطول ثبات' : 'أكتر عدات في مجموعة'}</td><td class="n">${r.reps} ${unit}</td></tr>`}</table>` : '<p class="muted">لسه مسجلتش التمرين ده.</p>'}</div>
  ${pts.length > 1 ? `<div class="card chart"><h3 style="margin-bottom:6px">${isW ? 'الوزن الأقصى المتوقع' : 'أحسن مجموعة'}</h3>${chart(pts)}</div>` : ''}
  ${isW ? repTable(key) : ''}
  ${hist.length ? `<div class="card"><h3 style="margin-bottom:6px">التاريخ</h3><table class="t">${hist.slice().reverse().map(({ log, x }) => `<tr><td>${fmtDate(log.start)}</td><td class="n en">${x.sets.map(s => (s.type !== 'N' ? s.type + ' ' : '') + (s.w ? s.w + '×' : '') + s.r).join(' / ')}</td></tr>`).join('')}</table></div>` : ''}
  <div class="links"><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(I.en + ' form')}" target="_blank" rel="noopener">فيديو حقيقي على يوتيوب</a></div>
  </div>`;
}
function vSkills() {
  const altActive = new Set(Object.keys(LADALT).filter(k => effLad(k) !== k).map(k => LADALT[k]));
  const cards = Object.keys(LAD).filter(k => !Object.values(LADALT).includes(k) || altActive.has(k)).map(k => { const L = LAD[k], { i, s, mastered } = stepOf(k); const pct = Math.round(Math.min(ST.lad[k] || 0, L.steps.length) / L.steps.length * 100);
    return `<button class="skillcard" onclick="go('skill-${k}')"><b class="en" style="text-align:start">${L.name}</b>${LADALT[k] && effLad(k) !== k ? '<span class="chip ember">متوقف: مفيش أدوات</span>' : altActive.has(k) ? '<span class="chip ember">بديل شغال</span>' : ''}<span class="cur">${mastered ? '✅ وصلت' : 'إنت في: <span class="en">' + esc(s.en) + '</span>'}</span><div class="bar"><i style="width:${pct}%"></i></div><span class="muted" style="font-size:12px">الدرجة ${Math.min(i + 1, L.steps.length)} من ${L.steps.length}</span></button>`; }).join('');
  return `<h1>المهارات</h1><p class="muted">كل مهارة سلّم. لما توصل لهدف الدرجة مرتين ورا بعض، الكوتش هيقولك تطلع.</p><div class="skills" style="margin-top:14px">${cards}</div>`;
}
let openStep = null;
function vSkill(lad) {
  const L = LAD[lad]; const cur = ST.lad[lad]; const mastered = cur >= L.steps.length;
  if (!openStep || openStep.lad !== lad) openStep = { lad, i: Math.min(cur, L.steps.length - 1) };
  const pct = Math.round(Math.min(cur, L.steps.length) / L.steps.length * 100);
  const steps = L.steps.map((s, i) => { const st = i < cur ? 'done' : i === cur ? 'cur' : ''; const open = openStep.i === i; const key = lad + ':' + i; const I = lib(key);
    return `<div class="step ${st}"><button class="stephead" onclick="toggleStep('${lad}',${i})" aria-expanded="${open}"><span class="badge">${i < cur ? '✓' : i + 1}</span><span class="grow"><span class="en" style="display:block;font-weight:700">${esc(s.en)}</span><span class="muted" style="font-size:13px">${esc(s.ar)} · ${s.sets} × ${esc(s.tg)} ${esc(s.u)}</span></span></button>
    ${open ? `<div class="stepbody">${stage(I, true)}${goLine(lad, i).replace(/class="muted"/g, 'class="muted" style="display:block"')}<ol class="how">${s.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>${s.tip ? `<div class="banner"><span>💡</span><div>${esc(s.tip)}</div></div>` : ''}
      <div class="row" style="flex-wrap:wrap"><button class="key sm ghost" onclick="go('ex-${encodeURIComponent(key)}')">أرقامك والشرح</button>${i === cur ? `<button class="key sm ok" onclick="advance('${lad}')">وصلت للهدف، انقلني</button>${cur > 0 ? `<button class="key sm ghost" onclick="backStep('${lad}')">رجّعني درجة</button>` : ''}` : ''}${i < cur ? `<button class="key sm ghost" onclick="setStep('${lad}',${i})">رجّعني للدرجة دي</button>` : ''}</div></div>` : ''}</div>`; }).join('');
  const altOf = Object.keys(LADALT).find(k => LADALT[k] === lad);
  const alts = LADALT[lad] && effLad(lad) !== lad ? `<div class="banner ember"><span>🏗️</span><div>الجيم مفيهوش ${esc(missingGear(LADEQ[lad](stepOf(lad).i)).join('، '))}، فالبرنامج شغال دلوقتي على سلّم <a href="#skill-${LADALT[lad]}" class="en">${esc(LAD[LADALT[lad]].name)}</a>. لما الأداة تبقى موجودة علّم عليها في الإعدادات.</div></div>`
    : altOf ? `<div class="banner"><span>🔁</span><div>ده بديل لسلّم <a href="#skill-${altOf}" class="en">${esc(LAD[altOf].name)}</a> لحد ما الأدوات تبقى موجودة.</div></div>` : '';
  return topbar('skills', 'المهارات') + `<div class="stack"><div><h1 class="en" style="text-align:start">${L.name}</h1><p class="muted">${L.ar}</p></div>
  <div class="bar"><i style="width:${pct}%"></i></div><p class="muted" style="font-size:14px">${mastered ? 'خلصت السلّم كله 🎉' : `الدرجة ${cur + 1} من ${L.steps.length}`}</p>${alts}
  <div class="steps">${steps}</div>
  <h2>بعد ما توصل</h2><div class="card stack">${L.harder.map(h => `<div><b class="en">${esc(h[0])}</b> <span class="muted">${esc(h[1])}</span></div>`).join('')}</div><div class="banner"><span>⏭️</span><div>${esc(L.next)}</div></div></div>`;
}
function vHistory() {
  return topbar('program', 'البرنامج') + `<h1>التمرينات</h1><div class="list" style="margin-top:12px">${ST.logs.slice().reverse().map(l => `<button class="item" onclick="go('log-${l.id}')"><div class="plate" style="--c:${DAYCOL[l.day]}"></div><div class="grow"><div class="t">${DAYNAME[l.day]}: ${DAYS[l.day]?.title || ''}</div><div class="s">${fmtDate(l.start)} · ${hms(l.dur)} · ${doneSets(l).length} مجموعة · ${fmt(l.vol || 0)} كجم</div></div>${ICON.chev}</button>`).join('') || '<div class="card muted">لسه مفيش تمرينات متسجلة.</div>'}</div>`;
}
function vLog(id) {
  const l = ST.logs.find(x => String(x.id) === String(id)); if (!l) return vHistory();
  return topbar('history', 'التمرينات') + `<h1>${DAYNAME[l.day]}: ${DAYS[l.day]?.title || ''}</h1><p class="muted">${fmtDate(l.start)}</p>
  <div class="stats" style="margin:14px 0"><div class="stat"><b class="num">${hms(l.dur)}</b><span>المدة</span></div><div class="stat"><b class="num">${doneSets(l).length}</b><span>مجموعة</span></div><div class="stat"><b class="num">${fmt(l.vol || 0)}</b><span>كجم حجم</span></div></div>
  ${(l.prs || []).length ? `<div class="banner ok"><span>🏆</span><div>أرقام قياسية: ${l.prs.map(p => `<span class="en">${esc(p)}</span>`).join('، ')}</div></div>` : ''}
  <div class="list" style="margin-top:12px">${l.items.map(x => `<div class="card"><b class="en">${esc(x.label)}</b><table class="t">${x.sets.map((s, i) => `<tr><td>${s.type === 'N' ? i + 1 : s.type}</td><td class="n">${s.w ? s.w + ' كجم × ' : ''}${s.r} ${isTime(x.u) ? 'ث' : ''}</td><td class="n">${s.rir !== '' && s.rir != null ? 'RIR ' + s.rir : ''}</td></tr>`).join('')}</table>${x.note ? `<p class="muted" style="margin-top:6px">${esc(x.note)}</p>` : ''}</div>`).join('')}</div>
  <button class="key ghost block" style="margin-top:16px" onclick="delLog('${l.id}')">امسح التمرينة دي</button>`;
}
function vProgress() {
  const keys = {}; ST.logs.forEach(l => l.items.forEach(x => { keys[x.key] = x.label; }));
  const ks = Object.keys(keys);
  const ws = weekStart(); const per = {};
  ST.logs.filter(l => l.start >= ws).forEach(l => l.items.forEach(x => { const m = lib(x.key).muscles || []; const n = x.sets.filter(s => s.type !== 'W').length; m.forEach(mm => per[mm] = (per[mm] || 0) + n); }));
  const mx = Math.max(10, ...Object.values(per));
  const bars = Object.entries(per).sort((a, b) => b[1] - a[1]).map(([m, n]) => `<div style="display:grid;grid-template-columns:7.5em 1fr 2.5em;gap:8px;align-items:center;margin:6px 0"><span>${m}</span><div class="bar"><i style="width:${n / mx * 100}%;background:${n >= 10 ? 'var(--ok)' : 'var(--ember)'}"></i></div><b class="num" style="text-align:end">${n}</b></div>`).join('');
  const sel = window._pk && keys[window._pk] ? window._pk : ks[0]; window._pk = sel;
  const I = sel ? lib(sel) : null;
  const pts = sel ? setsFor(sel).map(({ log, x }) => { const ss = x.sets.filter(s => s.type !== 'W'); return { d: log.start, y: I.w ? Math.max(0, ...ss.map(s => +s.r <= 12 ? e1(+s.w || 0, +s.r || 0, 0) : 0)) : Math.max(0, ...ss.map(s => +s.r || 0)) }; }) : [];
  const bw = ST.body.slice(-8);
  return `<h1>التقدم</h1>
  ${bodyMapCard()}
  ${heatmap()}
  <h2>مجموعات كل عضلة الأسبوع ده</h2><div class="card">${bars || '<p class="muted">سجّل تمرينة وهتظهر هنا. الهدف حوالي 10 مجموعات لكل عضلة في الأسبوع.</p>'}</div>
  <h2>تمرين معين</h2>${ks.length ? `<select id="pk" aria-label="اختار تمرين" onchange="window._pk=this.value;render()">${ks.map(k => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(keys[k])}</option>`).join('')}</select>${pts.length > 1 ? `<div class="card chart" style="margin-top:10px">${chart(pts)}<p class="muted" style="font-size:13px">${I.w ? 'الوزن الأقصى المتوقع لكل تمرينة' : 'أحسن مجموعة في كل تمرينة'}</p></div>` : '<p class="muted" style="margin-top:8px">محتاج تمرينتين على الأقل عشان يظهر الرسم.</p>'}<button class="key ghost block" style="margin-top:10px" onclick="go('ex-${encodeURIComponent(sel)}')">كل أرقام التمرين</button>` : '<div class="card muted">لسه مفيش أرقام.</div>'}
  <h2>وزنك</h2><div class="card"><div class="row"><input class="field num" id="bw" inputmode="decimal" placeholder="الوزن بالكيلو" aria-label="وزنك بالكيلو"><button class="key go" onclick="addBW()">سجّل</button></div>${bw.length ? `<table class="t" style="margin-top:10px">${bw.slice().reverse().map(b => `<tr><td>${fmtDate(b.t)}</td><td class="n">${b.kg} كجم</td></tr>`).join('')}</table>` : ''}${ST.body.length > 1 ? chart(ST.body.map(b => ({ d: b.t, y: b.kg }))) : ''}</div>
  <div class="row" style="margin-top:16px"><button class="key ghost grow" onclick="go('history')">كل التمرينات</button></div>`;
}
function vSettings() {
  const s = ST.settings;
  return `<h1>الإعدادات</h1>
  <div class="stack" style="margin-top:14px">
  <div class="card stack"><div><label class="lab" for="rest">الراحة الافتراضية للتمارين الجديدة</label><select id="rest" onchange="ST.settings.rest=+this.value;save()">${[60, 90, 120, 150, 180, 240].map(v => `<option value="${v}" ${v === s.rest ? 'selected' : ''}>${mmss(v)}</option>`).join('')}</select></div>
  <label class="row"><input type="checkbox" ${s.sound ? 'checked' : ''} onchange="ST.settings.sound=this.checked;save()" style="width:22px;height:22px"><span>صوت لما الراحة تخلص</span></label>
  <label class="row"><input type="checkbox" ${s.vib ? 'checked' : ''} onchange="ST.settings.vib=this.checked;save()" style="width:22px;height:22px"><span>اهتزاز (أندرويد)</span></label></div>
  <div class="card stack"><h3>الأدوات اللي في الجيم</h3><p class="muted" style="font-size:14px">لو أداة مش موجودة، التمرين اللي محتاجها يتبدل لوحده ببديل مناسب.</p>${Object.keys(GEAR).map(g => `<label class="row" style="align-items:flex-start"><input type="checkbox" ${ST.gear[g] !== false ? 'checked' : ''} onchange="ST.gear['${g}']=this.checked;save(true)" style="width:22px;height:22px;flex:none;margin-top:3px"><span><b>${GEAR[g][0]}</b><br><span class="muted" style="font-size:13px">${GEAR[g][1]}</span></span></label>`).join('')}</div>
  ${Object.keys(ST.swaps).length ? `<div class="card stack"><h3>تمارين متبدلة في البرنامج</h3>${Object.entries(ST.swaps).map(([a, b]) => `<div class="row" style="justify-content:space-between"><span><span class="en">${esc(b)}</span> <span class="muted">بدل <span class="en">${esc(a)}</span></span></span><button class="key sm ghost" onclick="delete ST.swaps['${esc(a)}'];save(true);render()">رجّع</button></div>`).join('')}</div>` : ''}
  <div class="card stack"><h3>نسخة احتياطية</h3><p class="muted" style="font-size:14px">الداتا محفوظة على الموبايل ده بس. صدّر نسخة كل كام أسبوع، أو قبل ما تغيّر الموبايل.</p>
  <button class="key block" onclick="exportData()">صدّر كل الداتا</button><button class="key ghost block" onclick="exportCSV()">صدّر المجموعات CSV</button><label class="key ghost block" for="imp">استورد نسخة</label><input id="imp" type="file" accept="application/json,.json" hidden onchange="importData(this.files[0])"></div>
  <div class="card stack"><h3>ابدأ من الأول</h3><button class="key ghost block" onclick="resetAll()">امسح كل الداتا</button></div>
  <p class="muted" style="font-size:13px">Tara · برنامج يوسف. الحركات توضيح، والتفاصيل في لينك الفيديو الحقيقي.</p></div>`;
}

/* ---------- live workout ---------- */
function startSession(day) {
  if (ST.session) { go('live'); return; }
  const items = DAYS[day].items.map(it => { const I = info(it); if (I.kind === 'warm') return { key: I.key, warm: true, done: false };
    const sug = suggestToday(I); const last = lastFor(I.key);
    const sets = Array.from({ length: I.n }, (_, j) => ({ type: 'N', w: '', r: '', rir: '', done: false, sw: sug && sug.w ? sug.w : (last && last.x.sets[j] ? last.x.sets[j].w : '') }));
    return { key: I.key, src: it, sets, note: '', rest: restSec(I.rest) || ST.settings.rest }; });
  ST.session = { day, start: Date.now(), items, restEnd: null, restTotal: 0 };
  save(true); vib(15); go('live');
}
function itemI(x) { if (x.swap) return { ...lib(x.swap), key: x.swap }; return info(x.src); }
function vLive() {
  const S = ST.session; if (!S) return vHome();
  document.documentElement.style.setProperty('--day', DAYCOL[S.day]);
  const cards = S.items.map((x, xi) => {
    if (x.warm) { const it = DAYS[S.day].items.find(i => 'warm:' + i.en === x.key) || {}; return `<div class="ex"><div class="ex-h"><div class="thumb" data-fig="${it.fig}" data-still="1"></div><div class="grow"><div class="t en" style="text-align:start">${esc(it.en || '')}</div><div class="s">${esc(it.ar || '')} · ${esc(it.sets || '')}</div></div><button class="tick ${x.done ? 'on' : ''}" aria-label="خلصت" onclick="warmDone(${xi})">${ICON.tick}</button></div><details class="fold"><summary>الخطوات</summary><div><ul class="plain">${(it.how || []).map(h => `<li>${esc(h)}</li>`).join('')}</ul></div></details></div>`; }
    const I = itemI(x); const time = isTime(I.u); const last = lastFor(I.key); const sug = suggestToday(I);
    const [lo, hi] = range(I.tg);
    const rows = x.sets.map((s, j) => { const p = last && last.x.sets.filter(q => q.type === s.type)[x.sets.slice(0, j).filter(q => q.type === s.type).length];
      return `<tr class="${s.done ? 'done' : ''}"><td><button class="stype ${s.type}" aria-label="نوع المجموعة" onclick="setType(${xi},${j})">${s.type === 'N' ? x.sets.slice(0, j + 1).filter(q => q.type === 'N').length : s.type}</button></td>
      <td class="prev en">${p ? (p.w ? p.w + '×' : '') + p.r : '—'}</td>
      ${I.w ? `<td class="cell"><input inputmode="decimal" aria-label="الوزن" data-x="${xi}" data-j="${j}" data-f="w" value="${esc(s.w)}" placeholder="${esc(s.sw || '')}"></td>` : ''}
      <td class="cell"><input inputmode="numeric" aria-label="${time ? 'الثواني' : 'العدات'}" data-x="${xi}" data-j="${j}" data-f="r" value="${esc(s.r)}" placeholder="${esc(p ? p.r : hi)}"></td>
      <td class="cell"><input inputmode="numeric" aria-label="RIR" data-x="${xi}" data-j="${j}" data-f="rir" value="${esc(s.rir)}" placeholder="${esc(rirOf(I.rir) ?? '')}" style="max-width:50px"></td>
      <td><button class="tick ${s.done ? 'on' : ''}" aria-label="خلّصت المجموعة" onclick="tickSet(event,${xi},${j})">${ICON.tick}</button></td></tr>`; }).join('');
    const hint = x.hint ? `<div class="suggest ${x.hint.ok ? 'ok' : ''}">${x.hint.txt}</div>` : (sug ? `<div class="suggest ${sug.ok ? 'ok' : ''}">💡 ${sug.txt}</div>` : '');
    return `<div class="ex" id="ex${xi}"><div class="ex-h">${thumb(I)}<button class="grow" style="background:none;border:0;text-align:start;padding:0;cursor:pointer" onclick="go('ex-${encodeURIComponent(I.key)}')"><div class="t en" style="text-align:start">${esc(I.kind === 'ladder' ? I.en : I.en)}</div><div class="s">${I.kind === 'ladder' ? '<span class="en">' + esc(I.ladName) + '</span> · ' : ''}الهدف ${esc(I.tg)} ${esc(I.u)}${I.rir ? ' · RIR ' + I.rir : ''}</div></button><button class="menu" aria-label="خيارات" onclick="exMenu(${xi})">⋯</button></div>
    ${hint}
    <table class="sets"><tr><th>#</th><th>آخر مرة</th>${I.w ? '<th>كجم</th>' : ''}<th>${time ? 'ثانية' : 'عدات'}</th><th>RIR</th><th></th></tr>${rows}</table>
    <div class="ex-foot"><button class="key sm ghost" onclick="addSet(${xi})">+ مجموعة</button><button class="key sm ghost" onclick="restMenu(${xi})">⏱ راحة ${x.rest ? mmss(x.rest) : 'مقفولة'}</button></div>
    <textarea class="note" rows="1" placeholder="ملاحظة" aria-label="ملاحظة" data-note="${xi}">${esc(x.note || '')}</textarea></div>`;
  }).join('');
  return `<div class="live-head"><div class="plate" style="width:34px;height:34px"></div><div class="grow"><div style="font-weight:900">${DAYNAME[S.day]}: ${DAYS[S.day].title}</div><div class="clock" data-clock>${hms((Date.now() - S.start) / 1000)}</div></div><button class="key ok sm" onclick="finish()">خلّصت</button></div>
  ${cards}<button class="key ghost block" onclick="addExercise()">+ ضيف تمرين</button><button class="key ghost block" style="margin-top:10px" onclick="askDiscard()">الغي التمرينة</button>`;
}
function rerenderEx(xi) { const el = document.getElementById('ex' + xi); if (!el) return render(); const tmp = document.createElement('div'); setH(tmp, vLive()); const n = tmp.querySelector('#ex' + xi); if (n) { el.replaceWith(n); mountMedia(n); } }
document.addEventListener('input', e => {
  const t = e.target; const S = ST.session; if (!S) return;
  if (t.dataset.f) { const s = S.items[+t.dataset.x].sets[+t.dataset.j]; s[t.dataset.f] = t.value.trim(); save(); }
  if (t.dataset.note) { S.items[+t.dataset.note].note = t.value; save(); }
});
function tickSet(ev, xi, j) {
  const S = ST.session, x = S.items[xi], s = x.sets[j], I = itemI(x);
  if (!s.done) {
    if (!s.r) { const inp = document.querySelector(`input[data-x="${xi}"][data-j="${j}"][data-f="r"]`); s.r = inp ? inp.placeholder : ''; }
    if (I.w && !s.w) s.w = s.sw || '';
    if (!s.r) { toast('اكتب العدات الأول.'); return; }
    s.done = true; vib(12);
    const before = records(I.key, S.items.filter((y, k) => y.key === x.key && k !== xi).flatMap(y => y.sets.filter(z => z.done)).concat(x.sets.filter((z, k) => z.done && k !== j)));
    const hadHistory = setsFor(I.key).length > 0;
    const w = +s.w || 0, n = +s.r || 0;
    const prs = [];
    if (hadHistory && s.type !== 'W') {
      if (I.w && w > before.heavy) prs.push('أتقل وزن');
      if (I.w && n <= 12 && e1(w, n, 0) > before.e1 + .01) prs.push('1RM متوقع');
      if (I.w && w * n > before.setVol) prs.push('أحسن مجموعة');
      if (!I.w && n > before.reps) prs.push(isTime(I.u) ? 'أطول ثبات' : 'أكتر عدات');
    }
    if (prs.length) { toast('🏆 رقم قياسي جديد: ' + prs.join('، '), true); const r = ev.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); x.pr = (x.pr || []).concat(prs); }
    const h = afterSet(I, s); x.hint = h ? { txt: (h.ok ? '✅ ' : '💡 ') + h.txt, ok: h.ok } : null;
    if (h && h.w) for (let k = j + 1; k < x.sets.length; k++) if (!x.sets[k].done && x.sets[k].type !== 'W') x.sets[k].sw = h.w;
    const next = x.sets[j + 1];
    if (x.rest && !(next && next.type === 'D')) startRest(x.rest);
  } else { s.done = false; }
  save(true); rerenderEx(xi);
}
function warmDone(xi) { const x = ST.session.items[xi]; x.done = !x.done; vib(10); save(); rerenderEx(xi); }
function setType(xi, j) { const T = ['N', 'W', 'D', 'F']; const s = ST.session.items[xi].sets[j]; s.type = T[(T.indexOf(s.type) + 1) % 4]; save(); rerenderEx(xi); toast({ N: 'مجموعة عادية', W: 'مجموعة تسخين', D: 'Drop set: التايمر مش هيشتغل قبلها', F: 'لحد الفيلير' }[s.type]); }
function addSet(xi) { const x = ST.session.items[xi]; const l = x.sets[x.sets.length - 1] || { type: 'N', sw: '' }; x.sets.push({ type: 'N', w: '', r: '', rir: '', done: false, sw: l.w || l.sw || '' }); save(); rerenderEx(xi); }
function altsFor(I) {
  const base = I.kind === 'ladder' ? ((I.lad === 'hf' || I.lad === 'sd' || I.from === 'hf') ? ALT['Human Flag'] : (I.lad === 'mu' || I.lad === 'lmu') ? ALT['Muscle-up Technique'] : []) : (ALT[I.orig || I.en] || []);
  return base.filter(a => a[0] !== I.en).map(a => ({ en: a[0], why: a[1], ok: !LIBX[a[0]] || hasGear(LIBX[a[0]].eq), miss: LIBX[a[0]] ? missingGear(LIBX[a[0]].eq) : [] }));
}
function exMenu(xi) {
  const x = ST.session.items[xi], I = itemI(x);
  const alts = altsFor(I);
  const canRevert = x.swap || (x.src && ST.swaps[x.src.en]);
  sheet(`<h3 style="margin-bottom:10px" class="en">${esc(I.en)}</h3>${alts.length ? '<p class="muted" style="margin-bottom:8px">بدايل مقترحة:</p>' + alts.map((a, i) => `<button class="opt" data-act="swap:${i}" ${a.ok ? '' : 'style="opacity:.55"'}><span class="en">${esc(a.en)}</span><small>${esc(a.ok ? a.why : 'محتاج ' + a.miss.join('، '))}</small></button>`).join('') : ''}
  <button class="opt" data-act="search">🔎 دوّر على بديل في كل التمارين</button>${canRevert ? '<button class="opt" data-act="revert">↩️ رجّع التمرين الأصلي</button>' : ''}
  <button class="opt" data-act="warm">ضيف مجموعتين تسخين</button>${BARBELL[I.en] ? '<button class="opt" data-act="plates">حاسبة الأطباق</button>' : ''}<button class="opt" data-act="view">شوف الشرح والأرقام</button><button class="opt" data-act="del">شيل التمرين من التمرينة دي</button>`, act => {
    if (act.startsWith('swap:')) setTimeout(() => chooseSwap(xi, alts[+act.split(':')[1]].en), 60);
    if (act === 'search') setTimeout(() => libPicker('بدّل بـ', en => setTimeout(() => chooseSwap(xi, en), 60), musIds(I)), 60);
    if (act === 'revert') { if (x.src && ST.swaps[x.src.en]) delete ST.swaps[x.src.en]; delete x.swap; x.key = itemI(x).key; x.hint = { txt: 'رجع التمرين الأصلي.', ok: true }; x.sets.forEach(q => { q.sw = ''; }); save(true); render(); }
    if (act === 'warm') { const w = +(x.sets[0].sw || 0); x.sets.unshift({ type: 'W', w: '', r: '', rir: '', done: false, sw: w ? rnd(w * .5) : '' }, { type: 'W', w: '', r: '', rir: '', done: false, sw: w ? rnd(w * .7) : '' }); save(); render(); }
    if (act === 'plates') { const w = parseFloat(String((x.sets.find(q => q.type !== 'W' && (q.w || q.sw)) || {}).w || (x.sets.find(q => q.type !== 'W') || {}).sw || '').replace(',', '.')) || 0; setTimeout(() => plateSheet(w, BARBELL[I.en]), 50); }
    if (act === 'view') go('ex-' + encodeURIComponent(I.key));
    if (act === 'del') { ST.session.items.splice(xi, 1); save(); render(); }
  });
}
const musIds = I => (I.mid ? I.mid[0] : (LIBX[I.orig || I.en] || LIBX[I.en] || { m: [] }).m);
/* after picking a replacement: ask whether it is for today only or for the program */
function chooseSwap(xi, en) {
  const x = ST.session.items[xi];
  const apply = () => { x.swap = en; x.key = en; x.hint = { txt: `اتبدل بـ ${en}. سجّل الوزن والعدات زي العادي.`, ok: true }; x.sets.forEach(q => { q.sw = ''; }); save(true); render(); };
  const slot = x.src && !x.src.kind ? x.src.en : null;
  if (!slot) { apply(); return; }
  sheet(`<h3 style="margin-bottom:6px">تثبّت <span class="en">${esc(en)}</span>؟</h3><p class="muted" style="margin-bottom:12px">بدل <span class="en">${esc(slot)}</span>.</p>
  <button class="opt" data-act="once">للتمرينة دي بس<small>المرة الجاية يرجع <span class="en">${esc(slot)}</span></small></button>
  <button class="opt" data-act="perm">ثبّته في البرنامج<small>يظهر بداله في كل تمرينة لحد ما ترجّعه</small></button>`, a => {
    if (a === 'perm') { ST.swaps[slot] = en; toast('اتثبّت في البرنامج ✓'); }
    apply();
  });
}
/* the library: search by name or muscle, grouped by main muscle */
function libPicker(title, cb, pre = []) {
  let mus = pre && pre.length ? pre[0] : null;
  sheet(`<h3 style="margin-bottom:10px">${title}</h3><input class="field" id="libq" placeholder="اكتب اسم التمرين أو العضلة" aria-label="بحث" autocomplete="off">
  <div id="libchips" style="display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px">${['all'].concat(MUSCLE_ORDER).map(m => `<button class="chip" data-mus="${m}" style="border:0;cursor:pointer;flex:none;padding:7px 13px">${m === 'all' ? 'الكل' : MUSCLES[m]}</button>`).join('')}</div><div id="libres"></div>`,
    a => { if (a.startsWith('pick:')) cb(decodeURIComponent(a.slice(5))); });
  const sh = [...document.querySelectorAll('.sheet')].pop(); const q = sh.querySelector('#libq'), res = sh.querySelector('#libres');
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    sh.querySelectorAll('[data-mus]').forEach(c => { const on = (c.dataset.mus === 'all' && !mus) || c.dataset.mus === mus; c.style.background = on ? 'var(--ember)' : ''; c.style.color = on ? '#1b120c' : ''; });
    const hit = LIB.filter(e => (!mus || e.m.includes(mus) || e.s.includes(mus)) && (!t || e.en.toLowerCase().includes(t) || e.ar.includes(t) || e.m.concat(e.s).some(id => MUSCLES[id].includes(t))));
    const groups = {}; for (const e of hit) { const g = mus && e.m.includes(mus) ? mus : mus ? 'help' : e.m[0]; (groups[g] = groups[g] || []).push(e); }
    const order = (mus ? [mus, 'help'] : MUSCLE_ORDER).filter(g => groups[g]);
    let h = order.map(g => `<h3 style="margin:12px 0 6px;font-size:15px">${g === 'help' ? 'بيشتغل عليها كمان' : MUSCLES[g]}</h3>` + groups[g].map(e => { const miss = missingGear(e.eq); return `<button class="opt" data-act="pick:${encodeURIComponent(e.en)}" ${miss.length ? 'style="opacity:.55"' : ''}><span class="en">${esc(e.en)}</span><small>${esc(e.ar)} · ${musAr(e.m).join('، ')}${miss.length ? ' · محتاج ' + esc(miss.join('، ')) : ''}</small></button>`; }).join('')).join('');
    if (t && !LIB.some(e => e.en.toLowerCase() === t)) h += `<button class="opt" data-act="pick:${encodeURIComponent(q.value.trim())}">➕ ضيف «${esc(q.value.trim())}» كتمرين جديد</button>`;
    setH(res, h || '<p class="muted">مفيش نتايج.</p>');
  };
  q.addEventListener('input', draw);
  sh.querySelector('#libchips').addEventListener('click', e => { const c = e.target.closest('[data-mus]'); if (!c) return; mus = c.dataset.mus === 'all' ? null : c.dataset.mus; draw(); });
  draw();
}
/* change an exercise in the program from its page */
function swapSlot(slot) { libPicker('بديل ثابت لـ ' + slot, en => { if (en === slot) delete ST.swaps[slot]; else ST.swaps[slot] = en; save(true); toast('اتغيّر في البرنامج ✓'); go('ex-' + encodeURIComponent(en)); }, (LIBX[slot] || { m: [] }).m); }
function unswap(slot) { delete ST.swaps[slot]; save(true); toast('رجع التمرين الأصلي ✓'); go('ex-' + encodeURIComponent(slot)); }
function restMenu(xi) { const x = ST.session.items[xi]; sheet(`<h3 style="margin-bottom:10px">الراحة بين المجموعات</h3>${[0, 45, 60, 90, 120, 150, 180, 240, 300].map(v => `<button class="opt" data-act="${v}">${v ? mmss(v) : 'من غير تايمر'}${v === x.rest ? ' ✓' : ''}</button>`).join('')}`, a => { x.rest = +a; save(); rerenderEx(xi); }); }
function addExercise() {
  libPicker('ضيف تمرين', en => { const I = lib(en); ST.session.items.push({ key: en, swap: en, sets: Array.from({ length: I.n || 3 }, () => ({ type: 'N', w: '', r: '', rir: '', done: false, sw: '' })), note: '', rest: restSec(I.rest) || ST.settings.rest }); save(); render(); setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 50); });
}
function askDiscard() { sheet(`<h3 style="margin-bottom:6px">تلغي التمرينة؟</h3><p class="muted" style="margin-bottom:12px">كل الأرقام اللي كتبتها فيها هتتمسح.</p><button class="opt" data-act="yes" style="color:#ff9a9a">أيوة، الغيها</button><button class="opt" data-act="no">لأ، كمّل</button>`, a => { if (a === 'yes') { ST.session = null; stopRest(); save(true); go('home'); } }); }
function finish() {
  const S = ST.session; if (!S) return;
  const items = S.items.filter(x => !x.warm).map(x => { const I = itemI(x); return { key: I.key, label: I.en, u: I.u, note: x.note || '', sets: x.sets.filter(s => s.done).map(({ type, w, r, rir }) => ({ type, w, r, rir })), pr: x.pr || [] }; }).filter(x => x.sets.length);
  if (!items.length) { sheet(`<h3 style="margin-bottom:6px">مفيش ولا مجموعة متعلّم عليها</h3><p class="muted" style="margin-bottom:12px">علّم ✓ على المجموعات اللي خلصتها الأول، أو الغي التمرينة.</p><button class="opt" data-act="ok">تمام</button>`); return; }
  const end = Date.now(); const vol = items.reduce((a, x) => a + x.sets.reduce((b, s) => b + (s.type !== 'W' ? (+s.w || 0) * (+s.r || 0) : 0), 0), 0);
  const log = { id: end, day: S.day, start: S.start, end, dur: (end - S.start) / 1000, vol, items, prs: [...new Set(items.filter(x => x.pr.length).map(x => x.label))] };
  ST.logs.push(log); if (!ST.start) ST.start = S.start; ST.session = null; stopRest(); save(true);
  vib([20, 40, 20]); toast('اتسجلت التمرينة ✓'); go('log-' + log.id);
}
function delLog(id) { sheet(`<h3 style="margin-bottom:6px">تمسح التمرينة دي؟</h3><button class="opt" data-act="yes" style="color:#ff9a9a">امسحها</button><button class="opt" data-act="no">لأ</button>`, a => { if (a === 'yes') { ST.logs = ST.logs.filter(l => String(l.id) !== String(id)); save(true); go('history'); } }); }

/* ---------- rest timer ---------- */
let restEl = null, restIv = null, restZero = false;
function startRest(sec) { ST.session.restEnd = Date.now() + sec * 1000; ST.session.restTotal = sec; restZero = false; save(true); showRest(); }
function stopRest() { if (ST.session) ST.session.restEnd = null; if (restEl) restEl.classList.remove('on', 'zero'); clearInterval(restIv); restIv = null; }
function showRest() {
  if (!restEl) { restEl = document.createElement('div'); restEl.className = 'rest'; document.body.appendChild(restEl); restEl.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b || !ST.session) return; const v = b.dataset.r; if (v === 'skip') { stopRest(); save(); return; } ST.session.restEnd += (+v) * 1000; ST.session.restTotal += +v; save(); upd(); }); }
  setH(restEl, `<div class="pill" role="timer" aria-live="polite"><div class="ring"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="#283140" stroke-width="7"/><circle id="rr" cx="32" cy="32" r="27" fill="none" stroke="var(--day)" stroke-width="7" stroke-linecap="round" stroke-dasharray="169.6" stroke-dashoffset="0"/><circle cx="32" cy="32" r="7" fill="#0f1319"/></svg><b id="rt">0:00</b></div><button class="key sm ghost" data-r="-15">-15</button><button class="key sm ghost" data-r="15">+15</button><button class="key sm" data-r="skip">تخطّى</button></div>`);
  restEl.classList.add('on');
  const upd = () => { const S = ST.session; if (!S || !S.restEnd) { stopRest(); return; } const left = (S.restEnd - Date.now()) / 1000; const t = restEl.querySelector('#rt'), r = restEl.querySelector('#rr'); if (t) t.textContent = mmss(Math.max(0, left)); if (r) r.setAttribute('stroke-dashoffset', String(169.6 * (1 - Math.max(0, left) / Math.max(1, S.restTotal))));
    if (left <= 0 && !restZero) { restZero = true; restEl.classList.add('zero'); beep(); vib([250, 120, 250]); if (document.hidden && 'Notification' in window && Notification.permission === 'granted') try { new Notification('الراحة خلصت', { body: 'يلا المجموعة الجاية', tag: 'rest' }); } catch (e) { } }
    if (left < -8) stopRest(); };
  clearInterval(restIv); restIv = setInterval(upd, 250); upd();
  if ('Notification' in window && Notification.permission === 'default') try { Notification.requestPermission(); } catch (e) { }
}

/* ---------- ladders ---------- */
function advance(lad) { const before = ST.lad[lad] || 0; ST.lad[lad] = Math.min(before + 1, LAD[lad].steps.length); if (ST.lad[lad] > before) (ST.events = ST.events || []).push({ t: Date.now(), type: 'advance', lad, i: ST.lad[lad] }); openStep = { lad, i: Math.min(ST.lad[lad], LAD[lad].steps.length - 1) }; save(true); vib([15, 30, 15]); toast('⬆️ طلعت درجة في ' + LAD[lad].name); render(); }
const dropEvents = (lad, keepUpTo) => { ST.events = (ST.events || []).filter(e => !(e.type === 'advance' && e.lad === lad && e.i > keepUpTo)); };
function backStep(lad) { ST.lad[lad] = Math.max(ST.lad[lad] - 1, 0); dropEvents(lad, ST.lad[lad]); openStep = { lad, i: ST.lad[lad] }; save(true); render(); }
function setStep(lad, i) { ST.lad[lad] = i; dropEvents(lad, i); openStep = { lad, i }; save(true); render(); }
function toggleStep(lad, i) { openStep = { lad, i: openStep && openStep.i === i ? -1 : i }; render(); }

/* ---------- body weight, backup ---------- */
function addBW() { const v = parseFloat(($('#bw').value || '').replace(',', '.')); if (!v || v < 30 || v > 250) { toast('اكتب وزنك بالكيلو، زي 82.4'); return; } ST.body.push({ t: Date.now(), kg: v }); save(true); render(); }
function exportData() { const blob = new Blob([JSON.stringify(ST, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tara-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتصدرت النسخة ✓'); }
function importData(f) { if (!f) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d || !Array.isArray(d.logs)) throw 0; const ids = new Set(ST.logs.map(l => l.id)); d.logs.forEach(l => { if (!ids.has(l.id)) ST.logs.push(l); }); ST.logs.sort((a, b) => a.start - b.start); ST.lad = Object.assign(ST.lad, d.lad || {}); ST.body = (ST.body || []).concat((d.body || []).filter(b => !ST.body.some(x => x.t === b.t))); if (!ST.start || (d.start && d.start < ST.start)) ST.start = d.start || ST.start; save(true); toast('اتستوردت النسخة ✓'); render(); } catch (e) { toast('الملف ده مش نسخة من Tara.'); } }; r.readAsText(f); }
function resetAll() { sheet(`<h3 style="margin-bottom:6px">تمسح كل الداتا؟</h3><p class="muted" style="margin-bottom:12px">كل التمرينات والأرقام والمهارات هتتمسح من الموبايل ده. صدّر نسخة الأول لو عايزها.</p><button class="opt" data-act="yes" style="color:#ff9a9a">امسح كل حاجة</button><button class="opt" data-act="no">لأ</button>`, a => { if (a === 'yes') { ST = blank(); save(true); go('home'); } }); }

/* ---------- chart ---------- */
function chart(pts) {
  const W = 340, H = 170, pl = 36, pr = 14, pt = 18, pb = 26; if (!pts.length) return '';
  const ys = pts.map(p => p.y), mx = Math.max(...ys), mn = Math.min(...ys) * 0.9;
  const sx = i => pts.length === 1 ? (pl + W - pr) / 2 : pl + i * (W - pl - pr) / (pts.length - 1);
  const sy = y => pt + (H - pt - pb) * (1 - (y - mn) / ((mx - mn) || 1));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="رسم بياني">`;
  [mn, (mn + mx) / 2, mx].forEach(t => { s += `<line x1="${pl}" x2="${W - pr}" y1="${sy(t)}" y2="${sy(t)}" stroke="#2b3442"/><text x="${pl - 6}" y="${sy(t) + 4}" fill="#8c96a4" font-size="10" text-anchor="end">${Math.round(t)}</text>`; });
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
  s += `<path d="${path}" stroke="var(--day)" stroke-width="2.6" fill="none" stroke-linejoin="round"/>`;
  pts.forEach((p, i) => { s += `<circle cx="${sx(i)}" cy="${sy(p.y)}" r="${i === pts.length - 1 ? 5 : 3.2}" fill="${i === pts.length - 1 ? 'var(--day)' : '#1f2630'}" stroke="var(--day)" stroke-width="2"/>`; });
  const lp = pts[pts.length - 1]; s += `<text x="${sx(pts.length - 1)}" y="${sy(lp.y) - 10}" fill="#ece7de" font-size="12" font-weight="700" text-anchor="middle">${fmt(lp.y)}</text>`;
  return s + '</svg>';
}

/* ---------- router ---------- */
function tabs(cur) {
  const live = !!ST.session;
  const t = [['home', live ? 'التمرينة' : 'النهارده', ICON.today], ['program', 'البرنامج', ICON.prog], ['journey', 'الرحلة', ICON.skill], ['progress', 'التقدم', ICON.chart], ['settings', 'الإعدادات', ICON.gear]];
  return `<nav aria-label="القايمة">${t.map(([h, l, i]) => `<button class="tab ${cur === h ? 'on' : ''} ${h === 'home' && live ? 'live' : ''}" onclick="go('${live && h === 'home' ? 'live' : h}')" aria-current="${cur === h}">${i}<span>${l}</span></button>`).join('')}</nav>`;
}
function mount3d(root) { const el = root.querySelector('[data-p3d]'); if (!el || !window.P3D || !P3D.has(el.dataset.p3d)) return; P3D.mount(el, el.dataset.p3d); }
addEventListener('p3d-ready', () => mount3d(document.getElementById('app')));
function mountMedia(root) { if (typeof mountFigs === 'function') mountFigs(root); mount3d(root); root.querySelectorAll('video').forEach(v => { v.muted = true; const p = v.play && v.play(); if (p && p.catch) p.catch(() => { }); }); }
function render() {
  const h = decodeURIComponent((location.hash || '#home').slice(1));
  const app = $('#app'); let html, cur = 'home';
  document.documentElement.style.setProperty('--day', DAYCOL[todayKey()] || '#ff7a45');
  if (h === 'live') html = vLive();
  else if (h === 'program') { html = vProgram(); cur = 'program'; }
  else if (h.startsWith('day-') && DAYS[h.slice(4)]) { html = vDay(h.slice(4)); cur = 'program'; }
  else if (h.startsWith('ex-')) { html = vEx(h.slice(3)); cur = 'program'; }
  else if (h === 'skills') { html = vSkills(); cur = 'journey'; }
  else if (h === 'journey') { html = vJourney(); cur = 'journey'; }
  else if (h === 'rank') { html = vRank(); cur = 'progress'; }
  else if (h.startsWith('skill-') && LAD[h.slice(6)]) { html = vSkill(h.slice(6)); cur = 'journey'; }
  else if (h === 'history') { html = vHistory(); cur = 'progress'; }
  else if (h.startsWith('log-')) { html = vLog(h.slice(4)); cur = 'progress'; }
  else if (h === 'progress') { html = vProgress(); cur = 'progress'; }
  else if (h === 'settings') { html = vSettings(); cur = 'settings'; }
  else html = vHome();
  if (window.P3D) P3D.stopAll();
  setH(app, html); setH($('#tabs'), tabs(cur)); mountMedia(app);
  if (typeof checkCelebrations === 'function') setTimeout(checkCelebrations, 300);
  if (ST.session && ST.session.restEnd && ST.session.restEnd > Date.now() - 8000) showRest();
}
let prevH = location.hash;
addEventListener('hashchange', () => { if (!location.hash.startsWith('#skill-')) openStep = null; render(); if (!(prevH === '#live' && location.hash === '#live')) window.scrollTo(0, 0); prevH = location.hash; });
setInterval(() => { if (!ST.session) return; document.querySelectorAll('[data-clock]').forEach(c => c.textContent = hms((Date.now() - ST.session.start) / 1000)); }, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && ST.session && ST.session.restEnd) showRest(); });
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
render();

/* ---------- extras: CSV export, rep records, plate calculator, consistency heatmap ---------- */
function exportCSV() {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const rows = [['date', 'workout', 'exercise', 'set', 'type', 'weight_kg', 'reps_or_seconds', 'rir']];
  for (const l of ST.logs) for (const x of l.items) x.sets.forEach((st, i) => rows.push([new Date(l.start).toISOString(), (DAYS[l.day] && DAYS[l.day].title) || l.day, x.label || x.key, i + 1, st.type, st.w, st.r, st.rir]));
  const blob = new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tara-sets-' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتصدّر ملف CSV');
}
function repTable(key) {
  const best = {};
  for (const { x } of setsFor(key)) for (const s of x.sets) { if (s.type === 'W') continue; const w = +s.w || 0, n = Math.round(+s.r || 0); if (!w || n < 1 || n > 15) continue; if (!best[n] || w > best[n]) best[n] = w; }
  const ks = Object.keys(best).map(Number).sort((a, b) => a - b); if (!ks.length) return '';
  return `<div class="card"><h3 style="margin-bottom:6px">أحسن وزن لكل عدد عدات</h3><table class="t">${ks.map(n => `<tr><td>${n} ${n === 1 ? 'عدة' : 'عدات'}</td><td class="n">${fmt(best[n])} كجم</td></tr>`).join('')}</table></div>`;
}
const BARBELL = { 'Back Squat': 20, 'Bench Press': 20, 'Trap-bar Deadlift': 25, 'Romanian Deadlift': 20, 'Incline Barbell Press': 20, 'Front Squat (light)': 20 };
function plateSheet(target, bar = 20) {
  const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
  const calc = t => { if (!(t >= bar)) return null; let side = (t - bar) / 2; const out = []; for (const p of plates) { const n = Math.floor(side / p + 1e-9); if (n) { out.push([p, n]); side -= n * p; } } return { out, left: Math.round(side * 2 * 100) / 100 }; };
  const r = calc(target);
  const body = !target ? '<p class="muted">اكتب الوزن في أول مجموعة وافتح الحاسبة تاني.</p>' : !r ? `<p class="muted">${fmt(target)} كجم أقل من البار (${bar} كجم).</p>` : `<p style="margin-bottom:8px">الوزن <b class="num">${fmt(target)}</b> كجم، بار ${bar} كجم. على كل جنب:</p>${r.out.length ? r.out.map(([p, n]) => `<div class="card row" style="justify-content:space-between"><b class="num">${p} كجم</b><b class="num">× ${n}</b></div>`).join('') : '<p class="muted">البار فاضي.</p>'}${r.left ? `<p class="muted" style="margin-top:8px">فاضل ${fmt(r.left)} كجم مش هتتغطى بالأطباق دي.</p>` : ''}`;
  sheet(`<h3 style="margin-bottom:10px">حاسبة الأطباق</h3>${body}<p class="muted" style="margin:10px 0 6px">وزن البار:</p><div class="row" style="gap:8px">${[15, 20, 25].map(b => `<button class="key sm ${b === bar ? '' : 'ghost'}" data-act="bar:${b}">${b} كجم</button>`).join('')}</div><button class="opt" data-act="x" style="margin-top:10px">تمام</button>`, a => { if (a.startsWith('bar:')) setTimeout(() => plateSheet(target, +a.slice(4)), 50); });
}
function heatmap() {
  const day = 864e5, ws = weekStart(), W = 12; const cnt = {};
  for (const l of ST.logs) { const d = new Date(l.start); d.setHours(0, 0, 0, 0); cnt[d.getTime()] = (cnt[d.getTime()] || 0) + 1; }
  let cells = '', weeks = [];
  for (let w = W - 1; w >= 0; w--) { const w0 = new Date(ws); const st = new Date(w0.getFullYear(), w0.getMonth(), w0.getDate() - w * 7).getTime(); let n = 0; let col = ''; for (let i = 0; i < 7; i++) { const b0 = new Date(st); const t = new Date(b0.getFullYear(), b0.getMonth(), b0.getDate() + i); const c = cnt[t.getTime()] || 0; n += c; const fut = t.getTime() > Date.now(); col += `<i style="display:block;width:100%;aspect-ratio:1;border-radius:4px;background:${fut ? 'transparent' : c ? 'var(--ok)' : '#2b3442'}"></i>`; } weeks.push(n); cells += `<div style="display:grid;gap:3px;flex:1">${col}</div>`; }
  let streak = 0; for (let i = weeks.length - 1; i >= 0; i--) { if (weeks[i] > 0) streak++; else if (i !== weeks.length - 1) break; }
  const tot = weeks.reduce((a, b) => a + b, 0);
  return `<h2>الانتظام (آخر ${W} أسبوع)</h2><div class="card"><div style="display:flex;gap:3px" aria-label="خريطة الانتظام">${cells}</div><p class="muted" style="font-size:13px;margin-top:8px">${tot} تمرينة، متوسط ${(tot / W).toFixed(1)} في الأسبوع، ${streak} أسبوع ورا بعض فيهم تمرين.</p></div>`;
}
