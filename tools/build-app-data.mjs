#!/usr/bin/env node
// Generates app/assets/data/*.json from the Tara web app (the source of truth):
//   js/data.js (LAD, COACH, GO, DAYS, ORDER), js/library.js (LIB, MUSCLES, GEAR, LADM, LADEQ, LADALT),
//   js/game.js (TIERS, ACH, FRAMES) and the VIDEO / ALT maps from js/app.js.
// Usage: node tools/build-app-data.mjs   (run from the repo root or anywhere)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'app/assets/data');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

// ---- evaluate the web data files in a sandbox (browser globals are not touched at load time)
const ctx = vm.createContext({ console, window: {}, document: {} });
for (const f of ['js/data.js', 'js/library.js', 'js/game.js']) vm.runInContext(read(f), ctx, { filename: f });
const appSrc = read('js/app.js');
const grab = (name) => {
  const m = appSrc.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n\\});`));
  if (!m) throw new Error('cannot find ' + name + ' in js/app.js');
  return vm.runInContext('(' + m[1] + ')', ctx);
};
const VIDEO = grab('VIDEO');
const ALT = grab('ALT');
const W = vm.runInContext(
  '({LAD, COACH, GO, DAYS, ORDER, LIB, MUSCLES, MUSCLE_ORDER, GEAR, GEAR_DEFAULT, LADM, LADALT, TIERS, ACH: ACH.map(a=>({id:a.id,ic:a.ic,t:a.t})), FRAMES, MAIN_LADS,' +
    ' LADEQ: Object.fromEntries(Object.entries(LADEQ).map(([k,f])=>[k, LAD[k].steps.map((_,i)=>f(i))]))})',
  ctx,
);

// ---- 3D motion ids available in js/p3d
const P3D_IDS = new Set();
for (const f of fs.readdirSync(path.join(ROOT, 'js/p3d')).filter((f) => /^exercises\d*\.js$/.test(f)))
  for (const m of read('js/p3d/' + f).matchAll(/E(?:\.([A-Za-z0-9_]+)|\[['"]([^'"]+)['"]\]) *=/g)) P3D_IDS.add(m[1] || m[2]);
const p3dFor = (en) => (VIDEO[en] && P3D_IDS.has(VIDEO[en]) ? VIDEO[en] : null);

// ---- English labels (the web app is Arabic-first; the Android UI is English, SPEC §8)
const MUSCLE_EN = {
  chest: 'Chest', lats: 'Lats', upperback: 'Upper Back', lowback: 'Lower Back', fdelt: 'Front Delts', sdelt: 'Side Delts', rdelt: 'Rear Delts',
  biceps: 'Biceps', triceps: 'Triceps', forearm: 'Forearms', abs: 'Abdominals', obliques: 'Obliques', glutes: 'Glutes', quads: 'Quadriceps',
  hams: 'Hamstrings', calves: 'Calves', cardio: 'Cardio', neck: 'Neck', hips: 'Hips', wrists: 'Wrists',
};
const GEAR_EN = { pullup: 'Pull-up Bar', highbar: 'High Bar', pole: 'Fixed Pole', dipbars: 'Dip Bars', parallettes: 'Parallettes', wall: 'Wall', smith: 'Smith Machine', rings: 'Rings' };
function equipmentOf(en, eq, weighted) {
  if (eq && eq.length) return GEAR_EN[eq[0]];
  const rules = [
    [/Trap-bar/, 'Trap Bar'], [/Smith/, 'Smith Machine'], [/Band/, 'Bands'], [/Cable|Rope|Face Pull|Pallof Press$|Woodchop|Pulldown/, 'Cable'],
    [/Leg Press|Hack|Leg Extension|Leg Curl|Calf Raise|Captain/, 'Machine'], [/Bench Press$|Squat$|Barbell|Romanian|Hip Thrust|Front Squat/, 'Barbell'],
    [/DB|Arnold|Lateral Raise|Hammer|Curl|Goblet|Lunges|Rear-delt|Overhead Triceps|Suitcase|Bulgarian|Row$/, 'Dumbbells'],
    [/Weighted/, 'Weight Plate'], [/Run|Walk|Intervals$/, 'Body Only'], [/Bike/, 'Bike'], [/Rower/, 'Rower'], [/Ab Wheel/, 'Ab Wheel'],
  ];
  for (const [re, name] of rules) if (re.test(en)) return name;
  return weighted ? 'Dumbbells' : 'Body Only';
}
// SPEC §5: every exercise carries exactly one class
const EXPLOSIVE = /Explosive|Jumping|Intervals|Sprint|Burpee|Jump/;
function classOf(en, m, eq, weighted, isLadder) {
  if (/Zone 2 Run|^Bike Zone 2/.test(en)) return 'pacer';
  if (/Incline Walk|Walk$/.test(en) && m.includes('cardio')) return 'roamer';
  if (EXPLOSIVE.test(en)) return 'berserker';
  if (isLadder) return 'monk';
  if (eq.length || !weighted) return 'monk';
  return 'warrior';
}
const DIFF = ['Beginner', 'Intermediate', 'Advanced'];
const isTimeUnit = (u) => /ث|دقيقة/.test(u || '') && !/عدة/.test(u || '');

const exercises = [];
const seen = new Map();
function push(e) {
  if (seen.has(e.id)) return;
  const clip=VIDEO[e.name];
  e.clip=clip && fs.existsSync(path.join(ROOT,'videos','v_'+clip+'.mp4')) ? clip : null;
  seen.set(e.id, e);
  exercises.push(e);
}
function describe(en, m, s, cls) {
  const main = m.map((x) => MUSCLE_EN[x]).filter(Boolean).join(' and ').toLowerCase();
  const help = s.map((x) => MUSCLE_EN[x]).filter(Boolean).join(', ').toLowerCase();
  const what = { warrior: 'A strength lift', monk: 'A bodyweight control drill', berserker: 'An explosive conditioning move', pacer: 'A steady running session', roamer: 'A walking session' }[cls];
  return `${what} for the ${main || 'whole body'}${help ? `, with the ${help} helping` : ''}.`;
}

// 1) library entries
for (const e of W.LIB) {
  const cls = classOf(e.en, e.m, e.eq, e.w, false);
  const c = W.COACH[e.en];
  push({
    id: e.en, name: e.en, ar: e.ar, main: e.m, help: e.s, equipment: equipmentOf(e.en, e.eq, e.w), gear: e.eq, cls,
    difficulty: e.eq.length || /Weighted|Archer|Typewriter|Nordic|Dragon|Sissy/.test(e.en) ? 'Advanced' : e.w ? 'Intermediate' : 'Beginner',
    weighted: e.w, mode: isTimeUnit(e.u) ? 'hold' : 'reps', unit: e.u, target: e.tg, sets: e.n, rir: e.rir, rest: e.rest,
    how: e.how || [], tip: e.tip || null, focus: c ? c.f : [], mistakes: c ? c.m : [], why: c ? c.y : null, alternatives: (ALT[e.en] || []).map(([en, why]) => ({ id: en, why })),
    description: describe(e.en, e.m, e.s, cls), p3d: p3dFor(e.en), source: 'library',
  });
}
// 2) every ladder step (id = "<lad>:<i>", same key the web logs use)
for (const [lad, L] of Object.entries(W.LAD)) {
  const mus = W.LADM[lad] || [[], []];
  L.steps.forEach((s, i) => {
    const cls = EXPLOSIVE.test(s.en) ? 'berserker' : 'monk';
    const c = W.COACH[s.en];
    const frac = L.steps.length > 1 ? i / (L.steps.length - 1) : 0;
    push({
      id: `${lad}:${i}`, name: s.en, ar: s.ar, main: mus[0], help: mus[1], equipment: (W.LADEQ[lad][i] || []).map((g) => GEAR_EN[g])[0] || 'Body Only',
      gear: W.LADEQ[lad][i] || [], cls, difficulty: DIFF[Math.min(2, Math.floor(frac * 3))], weighted: /Weighted/.test(s.en), mode: isTimeUnit(s.u) ? 'hold' : 'reps',
      unit: s.u, target: s.tg, sets: s.sets, rir: null, rest: L.rest, how: s.how || [], tip: s.tip || null, focus: c ? c.f : [], mistakes: c ? c.m : [], why: c ? c.y : null,
      alternatives: [], description: `Step ${i + 1} of ${L.steps.length} on the ${L.name} ladder. ${describe(s.en, mus[0], mus[1], cls)}`,
      p3d: p3dFor(s.en), source: 'ladder', ladder: lad, step: i, boss: i === L.steps.length - 1, goLine: W.GO[`${lad}:${i}`] || null,
    });
  });
}
// 3) mobility and stretch moves named in the program's warm-ups (Tara's own short English cues)
const MOB = [
  ['Seated Pike Stretch', ['hams'], ['lowback'], 'hold', '45', ['Sit tall with legs straight together.', 'Hinge forward from the hips, chest toward the knees.', 'Breathe out and sink a little deeper each breath.']],
  ['Doorway Chest Stretch', ['chest'], ['fdelt'], 'hold', '30', ['Forearm on the door frame, elbow at shoulder height.', 'Step through until the chest opens.', 'Keep the ribs down; switch sides.']],
  ['Wrist Stretch', ['forearm'], ['wrists'], 'hold', '30', ['On hands and knees, fingers pointing back.', 'Shift weight back gently until you feel the stretch.', 'Turn the palms over and repeat.']],
  ['Dead Hang', ['lats'], ['forearm', 'upperback'], 'hold', '30', ['Hang from a bar with straight arms.', 'Let the shoulders rise and the spine lengthen.', 'Breathe slowly; step down before the grip fails.']],
  ['Bird Dog', ['lowback', 'abs'], ['glutes'], 'reps', '6', ['On hands and knees, back flat.', 'Reach one arm and the opposite leg long.', 'Pause, return slowly, switch sides.']],
  ['Glute Bridge', ['glutes'], ['hams'], 'reps', '10', ['Lie on your back, knees bent, feet flat.', 'Drive the hips up until knees, hips and shoulders line up.', 'Squeeze for a second and lower slowly.']],
  ['Arm Circles', ['fdelt', 'sdelt'], ['rdelt'], 'reps', '20', ['Stand tall with arms out to the sides.', 'Draw small circles, growing bigger.', 'Reverse the direction halfway.']],
  ['Wrist Circles', ['forearm'], ['wrists'], 'reps', '20', ['Interlace the fingers in front of you.', 'Roll the wrists in slow circles.', 'Change direction halfway.']],
  ['German Hang Stretch', ['fdelt', 'chest'], ['biceps'], 'hold', '20', ['From a hang, tuck and rotate the legs through the arms.', 'Lower the hips until the shoulders stretch.', 'Stay relaxed; no sharp pain.']],
  ['Cat-Cow', ['lowback', 'upperback'], ['abs'], 'reps', '10', ['On hands and knees.', 'Round the back up, then let the belly drop and look forward.', 'Move with the breath.']],
  ['Hip Flexor Lunge Stretch', ['hips', 'quads'], ['glutes'], 'hold', '40', ['Half-kneel with the back knee on a pad.', 'Squeeze the back glute and shift the hips forward.', 'Keep the torso tall; switch sides.']],
  ['Thoracic Rotation', ['upperback'], ['obliques'], 'reps', '8', ['On hands and knees, one hand behind the head.', 'Rotate the elbow down, then up toward the ceiling.', 'Follow the elbow with your eyes; switch sides.']],
];
for (const [en, m, s, mode, tg, how] of MOB) {
  push({
    id: en, name: en, ar: null, main: m, help: s, equipment: /Dead Hang|German/.test(en) ? 'Pull-up Bar' : 'Body Only', gear: /Dead Hang|German/.test(en) ? ['pullup'] : [],
    cls: 'monk', difficulty: 'Beginner', weighted: false, mode, unit: mode === 'hold' ? 'ث' : 'عدة', target: tg, sets: 2, rir: null, rest: '30 ثانية', how, tip: null,
    focus: [], mistakes: [], why: null, alternatives: [], description: `A mobility move for the ${m.map((x) => MUSCLE_EN[x].toLowerCase()).join(' and ')}.`, p3d: p3dFor(en), source: 'mobility', lang: 'en',
  });
}

// ---- program (the weekly split) with items resolved to exercise ids
const program = W.ORDER.map((k) => {
  const D = W.DAYS[k];
  return {
    key: k, nameAr: D.name, title: D.title, tag: D.tag, sub: D.sub, cardio: !!D.cardio,
    items: D.items.map((it) => (it.kind === 'ladder' ? { kind: 'ladder', ladder: it.lad, alt: W.LADALT[it.lad] || null }
      : it.kind === 'warm' ? { kind: 'warm', name: it.en, ar: it.ar, duration: it.sets, how: it.how }
        : { kind: 'exercise', id: it.en, sets: it.n, target: it.tg, unit: it.u, weighted: !!it.w, main: !!it.main, rir: it.rir || null, rest: it.rest, how: it.how, tip: it.tip || null })),
  };
});
const ladders = Object.fromEntries(Object.entries(W.LAD).map(([k, L]) => [k, {
  name: L.name, ar: L.ar, rest: L.rest, steps: L.steps.map((_, i) => `${k}:${i}`), harder: L.harder || [], next: L.next || null, alt: W.LADALT[k] || null, main: W.MAIN_LADS.includes(k),
}]));
const game = {
  classes: {
    warrior: { name: 'Warrior', blurb: 'Strength & gym lifts' }, monk: { name: 'Monk', blurb: 'Calisthenics, mobility & control' },
    berserker: { name: 'Berserker', blurb: 'Explosive & conditioning work' }, pacer: { name: 'Pacer', blurb: 'Running' }, roamer: { name: 'Roamer', blurb: 'Walking & steps' },
  },
  tiers: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
  webTiers: W.TIERS, achievements: W.ACH, frames: W.FRAMES,
};
const meta = {
  generated: new Date().toISOString(), muscles: MUSCLE_EN, muscleOrder: W.MUSCLE_ORDER, musclesAr: W.MUSCLES,
  gear: Object.fromEntries(Object.entries(W.GEAR).map(([k, v]) => [k, { en: GEAR_EN[k], ar: v[0], note: v[1] }])), gearDefault: W.GEAR_DEFAULT,
  equipment: [...new Set(exercises.map((e) => e.equipment))].sort(), p3dIds: [...P3D_IDS].sort(),
};

fs.mkdirSync(OUT, { recursive: true });
const write = (n, d) => fs.writeFileSync(path.join(OUT, n), JSON.stringify(d));
write('exercises.json', exercises);
write('ladders.json', ladders);
write('program.json', program);
write('game.json', game);
write('meta.json', meta);
const by = (k) => exercises.reduce((a, e) => ((a[e[k]] = (a[e[k]] || 0) + 1), a), {});
console.log(`exercises: ${exercises.length}`, by('source'), by('cls'));
console.log(`with 3D: ${exercises.filter((e) => e.p3d).length}, ladders: ${Object.keys(ladders).length}, program days: ${program.length}`);
