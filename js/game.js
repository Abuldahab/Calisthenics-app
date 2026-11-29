'use strict';
/* Tara game layer: XP, gold, levels, track ranks, streak, quests, achievements, shop, journey map, celebrations.
   Everything is recomputed from logs and events (see docs/spec-game.md); only spending and claims are stored. */
const TIERS = [['برونز', '#c07a43'], ['فضة', '#b9c3cf'], ['دهب', '#e9bd2f'], ['بلاتينيوم', '#4fd1c5'], ['دايموند', '#8fd8ff']];
const DIVS = ['III', 'II', 'I'];
const TRACKS = { bars: ['البارات', 'كاليستانكس ومهارات'], iron: ['الحديد', 'أوزان الجيم'], road: ['الطريق', 'جري وكارديو'] };
const DIVCOST = Array.from({ length: 15 }, (_, k) => Math.round(250 * Math.pow(1.3, k)));
const MAIN_LADS = ['mu', 'fl', 'bl', 'hf', 'hs', 'ls', 'hspu', 'pl'];
const CALI_GEAR = ['pullup', 'highbar', 'dipbars', 'smith', 'rings', 'parallettes', 'pole', 'wall'];

function gameState() {
  const g = ST.game = ST.game || {};
  g.spent = g.spent || 0; g.shieldsBought = g.shieldsBought || 0; g.claims = g.claims || {}; g.owned = g.owned || { bronze: 1 }; g.frame = g.frame || 'bronze';
  g.manual = g.manual || {}; g.flags = g.flags || {}; g.seen = g.seen || null;
  if (g.placement == null) g.placement = MAIN_LADS.reduce((a, k) => a + (ST.lad[k] || 0), 0) * 120;
  ST.events = ST.events || [];
  return g;
}
const dayKeyOf = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function trackOfKey(key, set) {
  if (/^\w+:\d+$/.test(key)) return 'bars';
  const e = LIBX[key];
  if (e && e.m.includes('cardio')) return 'road';
  if (e && (e.eq.some(g => CALI_GEAR.includes(g)) || !e.w)) return 'bars';
  if (!e && !(+set.w)) return 'bars';
  return 'iron';
}
function setXP(key, s, u) {
  const tr = trackOfKey(key, s);
  if (tr === 'road') { const n = +s.r || 0; return [tr, /جولة/.test(u || '') ? n * 25 : Math.round(n * 3)]; }
  if (s.type === 'W') return [tr, 2];
  const base = /^\w+:\d+$/.test(key) ? 15 : 10;
  return [tr, base + Math.min(20, Math.round((+s.w || 0) * (+s.r || 0) / 100))];
}
function levelOf(xp) { let L = 1; let need = 140; while (xp >= need) { xp -= need; L++; need = 100 + 40 * L; } return { L, into: xp, need }; }
function trackRank(xp) { let i = 0, left = xp; while (i < 15 && left >= DIVCOST[i]) { left -= DIVCOST[i]; i++; } const capped = i >= 15; const idx = Math.min(i, 14); return { idx: i, tier: Math.floor(idx / 3), div: DIVS[idx % 3], into: capped ? left : left, need: capped ? 0 : DIVCOST[i], capped }; }

/* ---- the big computation ---- */
function computeGame() {
  const g = gameState();
  const tracks = { bars: g.placement, iron: 0, road: 0 };
  let xp = g.placement, prs = 0, workSets = 0;
  for (const l of ST.logs) {
    xp += 50; const per = { bars: 0, iron: 0, road: 0 };
    for (const x of l.items) for (const s of x.sets) { const [tr, v] = setXP(x.key, s, x.u); per[tr] += v; if (s.type !== 'W') workSets++; }
    for (const k in per) { tracks[k] += per[k]; xp += per[k]; }
    const np = (l.prs || []).length; prs += np; xp += np * 40;
  }
  let adv = 0, mastered = 0;
  for (const e of ST.events) if (e.type === 'advance') { adv++; xp += 150; tracks.bars += 150; if (LAD[e.lad] && e.i >= LAD[e.lad].steps.length) { mastered++; xp += 600; } }
  let claimGold = 0;
  for (const c of Object.values(g.claims)) { xp += c.xp || 0; claimGold += c.gold || 0; }
  const st = streakInfo();
  const lv = levelOf(xp);
  const tr = {}; let rankGold = 0;
  for (const k in tracks) { tr[k] = { xp: tracks[k], ...trackRank(tracks[k]) }; for (let i = 1; i <= Math.min(tr[k].idx, 15); i++) rankGold += i % 3 === 0 ? 400 : 120; }
  const earned = (lv.L - 1) * 50 + rankGold + st.milestones * 200 + claimGold + adv * 100;
  const out = { xp, ...lv, tracks: tr, gold: earned - g.spent, earned, streak: st, prs, workSets, workouts: ST.logs.length, adv, mastered };
  out.ach = ACH.filter(a => a.ok(out)).map(a => a.id);
  return out;
}

/* ---- streak over planned training days ---- */
function streakInfo() {
  const g = gameState();
  const done = new Set(ST.logs.map(l => dayKeyOf(l.start)));
  const first = ST.logs.length ? Math.min(...ST.logs.map(l => l.start)) : null;
  if (!first) return { n: 0, best: 0, shields: g.shieldsBought, used: 0, milestones: 0 };
  let n = 0, best = 0, used = 0, milestones = 0, maxN = 0;
  const d = new Date(first); d.setHours(12, 0, 0, 0); const today = new Date(); today.setHours(12, 0, 0, 0);
  for (; d < today; d.setDate(d.getDate() + 1)) {
    const planned = !!DAYS[DOW[d.getDay()]]; const did = done.has(dayKeyOf(d));
    if (did) { n++; if (n > maxN) { maxN = n; if (n % 5 === 0) milestones++; } }
    else if (planned) { if (g.shieldsBought - used > 0) used++; else n = 0; }
    best = Math.max(best, n);
  }
  if (done.has(dayKeyOf(today))) { n++; if (n > maxN && n % 5 === 0) milestones++; }
  best = Math.max(best, n);
  return { n, best, shields: g.shieldsBought - used, used, milestones };
}

/* ---- quests ---- */
const todayLogs = () => ST.logs.filter(l => dayKeyOf(l.start) === dayKeyOf(Date.now()));
function questsToday() {
  const g = gameState(); const k = todayKey(); const date = dayKeyOf(Date.now()); const L = todayLogs();
  const sets = L.reduce((a, l) => a + l.items.reduce((b, x) => b + x.sets.filter(s => s.type !== 'W').length, 0), 0);
  const D = DAYS[k]; let qs;
  if (D && D.cardio) {
    const mins = L.reduce((a, l) => a + l.items.reduce((b, x) => b + x.sets.reduce((c, s) => c + (+s.r || 0), 0), 0), 0);
    qs = [['finish', 'خلّص كارديو النهارده', L.length ? 1 : 0, 1], ['cardio', 'سجّل 20 دقيقة أو 6 جولات على الأقل', Math.min(mins, 20), 20], ['weigh', 'سجّل وزنك', ST.body.some(b => dayKeyOf(b.t) === date) ? 1 : 0, 1]];
  } else if (D) {
    qs = [['finish', 'خلّص تمرينة النهارده', L.length ? 1 : 0, 1], ['sets', 'سجّل 12 مجموعة شغل', Math.min(sets, 12), 12], ['pr', 'اعمل رقم قياسي واحد', L.some(l => (l.prs || []).length) ? 1 : 0, 1]];
  } else {
    qs = [['weigh', 'سجّل وزنك', ST.body.some(b => dayKeyOf(b.t) === date) ? 1 : 0, 1], ['walk', 'امشي 30 دقيقة (علّم بنفسك)', g.manual[date + ':walk'] ? 1 : 0, 1, 'manual'], ['peek', 'بُص على تمرينة بكرة', g.flags[date + ':peek'] ? 1 : 0, 1, 'peek']];
  }
  return qs.map(([id, t, v, of, kind]) => ({ id: date + ':' + id, t, v, of, kind, done: v >= of, claimed: !!g.claims[date + ':' + id] }));
}
function weeklyNow() {
  const ws = weekStart(); const wi = Math.floor(ws / (7 * 864e5)) % 4; const L = ST.logs.filter(l => l.start >= ws);
  const sets = L.reduce((a, l) => a + l.items.reduce((b, x) => b + x.sets.filter(s => s.type !== 'W').length, 0), 0);
  const prs = L.reduce((a, l) => a + (l.prs || []).length, 0);
  const ladSlots = ORDER.reduce((a, k) => a + DAYS[k].items.filter(i => i.kind === 'ladder').length, 0);
  const ladDone = L.reduce((a, l) => a + l.items.filter(x => /^\w+:\d+$/.test(x.key)).length, 0);
  const C = [['تمرّن 4 مرات الأسبوع ده', L.length, 4], ['سجّل 60 مجموعة شغل', sets, 60], ['اعمل رقمين قياسيين', prs, 2], ['خلّص كل سلالم المهارات المكتوبة', ladDone, ladSlots]][wi];
  const id = 'W' + ws; return { id, t: C[0], v: Math.min(C[1], C[2]), of: C[2], done: C[1] >= C[2], claimed: !!gameState().claims[id] };
}
function claim(id) {
  const g = gameState(); if (g.claims[id]) return;
  const weekly = id.startsWith('W'); const q = weekly ? weeklyNow() : questsToday().find(x => x.id === id);
  if (!q || !q.done) { toast('لسه مخلصتش الكويست ده.'); return; }
  g.claims[id] = weekly ? { xp: 200, gold: 150 } : { xp: 30, gold: 20 };
  save(true); vib([15, 30, 15]); toast(weekly ? '🏆 +200 XP · +150 ذهب' : '✅ +30 XP · +20 ذهب', true); render();
}
function manualQuest(kind) { const g = gameState(); const date = dayKeyOf(Date.now()); if (kind === 'manual') { g.manual[date + ':walk'] = 1; save(true); render(); } if (kind === 'peek') { const t = new Date(); t.setDate(t.getDate() + 1); let k = DOW[t.getDay()]; if (!DAYS[k]) { t.setDate(t.getDate() + 1); k = DOW[t.getDay()]; } g.flags[date + ':peek'] = 1; save(true); go('day-' + k); } }

/* ---- achievements ---- */
const bestE1 = en => { const r = records(en); return r.e1; };
const bwKg = () => (ST.body.length ? ST.body[ST.body.length - 1].kg : 82);
const ACH = [
  { id: 'w1', ic: '🎬', t: 'أول تمرينة', ok: o => o.workouts >= 1 },
  { id: 'w10', ic: '🔟', t: '10 تمرينات', ok: o => o.workouts >= 10 },
  { id: 'w25', ic: '💪', t: '25 تمرينة', ok: o => o.workouts >= 25 },
  { id: 'w50', ic: '🛡️', t: '50 تمرينة', ok: o => o.workouts >= 50 },
  { id: 'w100', ic: '👑', t: '100 تمرينة', ok: o => o.workouts >= 100 },
  { id: 'pr1', ic: '🏆', t: 'أول رقم قياسي', ok: o => o.prs >= 1 },
  { id: 'pr10', ic: '📈', t: '10 أرقام قياسية', ok: o => o.prs >= 10 },
  { id: 's5', ic: '🔥', t: 'ستريك 5', ok: o => o.streak.best >= 5 },
  { id: 's10', ic: '🔥', t: 'ستريك 10', ok: o => o.streak.best >= 10 },
  { id: 's20', ic: '☄️', t: 'ستريك 20', ok: o => o.streak.best >= 20 },
  { id: 'adv1', ic: '🪜', t: 'أول درجة في سلّم', ok: o => o.adv >= 1 },
  { id: 'boss1', ic: '🐉', t: 'هزمت أول بوس', ok: o => o.mastered >= 1 },
  { id: 'boss3', ic: '⚔️', t: 'تلات بوسات', ok: o => o.mastered >= 3 },
  { id: 'l10', ic: '⭐', t: 'ليفل 10', ok: o => o.L >= 10 },
  { id: 'l25', ic: '🌟', t: 'ليفل 25', ok: o => o.L >= 25 },
  { id: 'gold', ic: '🥇', t: 'مسار وصل دهب', ok: o => Object.values(o.tracks).some(t => t.tier >= 2) },
  { id: 'dia', ic: '💎', t: 'مسار وصل دايموند', ok: o => Object.values(o.tracks).some(t => t.tier >= 4) },
  { id: 'bench1', ic: '🏋️', t: 'بنش بوزن جسمك', ok: () => bestE1('Bench Press') >= bwKg() },
  { id: 'sq15', ic: '🦵', t: 'سكوات 1.5 من وزنك', ok: () => bestE1('Back Squat') >= bwKg() * 1.5 },
];

/* ---- shop ---- */
const FRAMES = { bronze: ['برونز', '#c07a43', 0], ember: ['جمرة', '#ff7a45', 500], steel: ['صلب', '#8ea3b8', 800], gold: ['دهب', '#e9bd2f', 1500, 'l10'], diamond: ['دايموند', '#8fd8ff', 3000, 'dia'] };
function buy(id) {
  const g = gameState(), o = computeGame();
  if (id === 'shield') { if (o.streak.shields >= 2) { toast('معاك درعين، ده الحد الأقصى.'); return; } if (o.gold < 300) { toast(`محتاج 300 ذهب، معاك ${o.gold}.`); return; } g.spent += 300; g.shieldsBought++; save(true); toast('🛡️ اشتريت درع للستريك'); render(); return; }
  const F = FRAMES[id]; if (!F) return;
  if (g.owned[id]) { g.frame = id; save(true); render(); return; }
  if (F[3] && !o.ach.includes(F[3])) { toast('الإطار ده بيتفتح بإنجاز: ' + ACH.find(a => a.id === F[3]).t); return; }
  if (o.gold < F[2]) { toast(`محتاج ${F[2]} ذهب، معاك ${o.gold}.`); return; }
  g.spent += F[2]; g.owned[id] = 1; g.frame = id; save(true); toast('اشتريت إطار ' + F[0]); render();
}

/* ---- visuals ---- */
function emblem(t, size = 56) {
  const [name, c] = TIERS[t.tier];
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-label="${name} ${t.div}"><defs><linearGradient id="eg${t.tier}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#11161d"/></linearGradient></defs><path d="M32 3l24 10v19c0 15-11 25-24 29C19 57 8 47 8 32V13z" fill="url(#eg${t.tier})" stroke="${c}" stroke-width="2.5"/><path d="M32 12l15 6v13c0 9-6 16-15 19-9-3-15-10-15-19V18z" fill="rgba(0,0,0,.35)"/><text x="32" y="38" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Cairo">${t.capped ? '★' : t.div}</text></svg>`;
}
function avatar(size = 64) {
  const g = gameState(); const c = (FRAMES[g.frame] || FRAMES.bronze)[1];
  return `<div class="ava" style="--fc:${c};width:${size}px;height:${size}px"><svg viewBox="0 0 40 40" width="${size * .62}" height="${size * .62}" fill="none" stroke="#ece7de" stroke-width="3" stroke-linecap="round"><circle cx="20" cy="9" r="5" fill="#ece7de" stroke="none"/><path d="M20 15v12M20 18l-9 5M20 18l9-6M20 27l-6 10M20 27l7 9"/></svg></div>`;
}
const bar = (v, of, col = 'var(--ember)') => `<div class="bar"><i style="width:${Math.max(3, Math.min(100, v / Math.max(1, of) * 100))}%;background:${col}"></i></div>`;
function playerCard(o, compact) {
  return `<button class="pcard" onclick="go('rank')" aria-label="الرانك والمستوى">${avatar(compact ? 54 : 72)}<div class="grow" style="text-align:start"><div class="row" style="gap:8px;justify-content:space-between"><b style="font-size:${compact ? 18 : 22}px">ليفل ${o.L}</b><span class="chip">🪙 ${o.gold}</span></div>${bar(o.into, o.need)}<div class="row" style="justify-content:space-between;font-size:12px" ><span class="muted" dir="ltr">${o.into} / ${o.need} XP</span><span>🔥 ${o.streak.n}${o.streak.shields ? ' · 🛡️' + o.streak.shields : ''}</span></div></div></button>`;
}
function questCard() {
  const qs = questsToday(), w = weeklyNow();
  const row = q => `<div class="quest ${q.done ? 'done' : ''}"><div class="grow"><div>${q.t}</div>${bar(q.v, q.of, q.done ? 'var(--ok)' : 'var(--ember)')}</div>${q.claimed ? '<span class="chip">✓</span>' : q.done ? `<button class="key sm ok" onclick="claim('${q.id}')">خد الجايزة</button>` : q.kind ? `<button class="key sm ghost" onclick="manualQuest('${q.kind}')">${q.kind === 'peek' ? 'بُص' : 'عملتها'}</button>` : `<span class="muted num" style="font-size:13px">${q.v}/${q.of}</span>`}</div>`;
  return `<h2>كويستات النهارده</h2><div class="card stack">${qs.map(row).join('')}</div><h2>تحدي الأسبوع</h2><div class="card">${row(w)}<p class="muted" style="font-size:12px;margin-top:6px">الجايزة: 200 XP و150 ذهب.</p></div>`;
}
function vRank() {
  const o = computeGame(); const g = gameState();
  const tr = Object.keys(TRACKS).map(k => { const t = o.tracks[k]; const [tn, tc] = TIERS[t.tier]; return `<div class="track">${emblem(t)}<div class="grow"><div class="row" style="justify-content:space-between"><b>${TRACKS[k][0]}</b><span style="color:${tc};font-weight:900">${tn} ${t.capped ? 'ماكس' : t.div}</span></div><div class="muted" style="font-size:12px">${TRACKS[k][1]}</div>${bar(t.into, t.need || 1, tc)}<div class="muted" style="font-size:12px">${t.capped ? '<span dir="ltr">+' + t.into + ' XP</span> بعد الماكس' : 'للي بعده: <span dir="ltr">' + t.into + ' / ' + t.need + ' XP</span>'}</div></div></div>`; }).join('');
  const ach = ACH.map(a => { const on = o.ach.includes(a.id); return `<div class="ach ${on ? 'on' : ''}" title="${a.t}"><span>${on ? a.ic : '🔒'}</span><small>${a.t}</small></div>`; }).join('');
  const frames = Object.entries(FRAMES).map(([id, F]) => { const own = g.owned[id]; const sel = g.frame === id; return `<button class="opt row" style="justify-content:space-between" onclick="buy('${id}')"><span class="row" style="gap:10px"><i style="width:22px;height:22px;border-radius:50%;border:4px solid ${F[1]};display:inline-block"></i>إطار ${F[0]}</span><small style="display:inline">${sel ? 'مستخدم ✓' : own ? 'استخدمه' : (F[3] ? '🔒 ' : '') + F[2] + ' 🪙'}</small></button>`; }).join('');
  return `<h1>الرانك</h1><div style="margin-top:12px">${playerCard(o)}</div>
  <div class="stats" style="margin-top:12px"><div class="stat"><b class="num">${o.xp}</b><span>XP كلها</span></div><div class="stat"><b class="num">${o.streak.best}</b><span>أطول ستريك</span></div><div class="stat"><b class="num">${o.ach.length}/${ACH.length}</b><span>إنجاز</span></div></div>
  <h2>المسارات</h2><div class="stack">${tr}</div>
  <button class="key go block" style="margin-top:14px" onclick="shareCard()">شارك كارت الرانك</button>
  <h2>الإنجازات</h2><div class="achs">${ach}</div>
  <h2>المحل</h2><div class="card stack"><button class="opt row" style="justify-content:space-between" onclick="buy('shield')"><span>🛡️ درع للستريك: بيحمي يوم تدريب فاتك</span><small style="display:inline">300 🪙 · معاك ${o.streak.shields}/2</small></button>${frames}<p class="muted" style="font-size:12px">الذهب بييجي من الليفلات، والرانكات، والكويستات، وكل 5 أيام ستريك، وكل درجة بتطلعها في السلالم.</p></div>
  <h2>إزاي بتكسب XP</h2><div class="card stack" style="font-size:14px"><div>مجموعة شغل: 10، ومجموعة في سلّم مهارة: 15، وبونص على الوزن لحد 20.</div><div>كارديو: 3 لكل دقيقة، أو 25 لكل جولة انترفال.</div><div>تمرينة كاملة: 50. رقم قياسي: 40. درجة في سلّم: 150. هزيمة البوس: 600.</div></div>`;
}

/* ---- journey map ---- */
function vJourney() {
  const wk = weekInfo();
  const chapters = Array.from({ length: 12 }, (_, i) => { const n = i + 1; const st = n < wk.cyc ? 'done' : n === wk.cyc ? 'cur' : ''; const boss = n === 6 || n === 12; return `<div class="chap ${st} ${boss ? 'boss' : ''}"><b>${boss ? '⚔️' : n}</b><small>${boss ? 'اختبار' : 'أسبوع'}</small></div>`; }).join('');
  const seen = new Set(); const worlds = [];
  for (const k of ORDER) for (const it of DAYS[k].items) if (it.kind === 'ladder' && !seen.has(it.lad)) { seen.add(it.lad); worlds.push({ lad: effLad(it.lad), from: it.lad, day: k }); }
  for (const k of MAIN_LADS) if (!seen.has(k)) { seen.add(k); worlds.push({ lad: effLad(k), from: k }); }
  const W = worlds.map((w, wi) => {
    const L = LAD[w.lad], cur = ST.lad[w.lad] || 0;
    const nodes = L.steps.map((s, i) => { const last = i === L.steps.length - 1; const st = i < cur ? 'done' : i === cur ? 'cur' : 'lock'; const off = Math.round(Math.sin(i * 1.1 + wi) * 70);
      return `<button class="node ${st} ${last ? 'boss' : ''}" style="--x:${off}px" onclick="openStep={lad:'${w.lad}',i:${i}};go('skill-${w.lad}')" aria-label="${esc(s.en)}"><span class="disc">${st === 'done' ? '👑' : st === 'lock' ? '🔒' : last ? '🐉' : i + 1}</span><span class="lbl en">${esc(s.en)}</span>${st === 'cur' ? '<span class="here">إنت هنا</span>' : ''}</button>`; }).join('');
    const pct = Math.round(Math.min(cur, L.steps.length) / L.steps.length * 100);
    return `<section class="world"><div class="whead"><div class="grow"><small class="muted">العالم ${wi + 1}${w.day ? ' · ' + DAYNAME[w.day] : ''}</small><h2 class="en" style="margin:0;text-align:start">${esc(L.name)}</h2>${w.from !== w.lad ? `<small style="color:var(--ember)">بدل ${esc(LAD[w.from].name)} عشان الأدوات</small>` : ''}</div><div class="wpct num">${pct}%</div></div><div class="path">${nodes}</div></section>`;
  }).join('');
  return `<h1>الرحلة</h1><p class="muted">كل سلّم عالم، وكل درجة ليفل، وآخر درجة هي البوس. دوس على أي ليفل تشوف شرحه.</p>
  <h2>فصول البلوك</h2><div class="chaps">${chapters}</div>${W}`;
}

/* ---- celebrations ---- */
let celebQ = [], celebOn = false;
function checkCelebrations() {
  const g = gameState(); const o = computeGame();
  const snap = { L: o.L, tr: Object.fromEntries(Object.entries(o.tracks).map(([k, t]) => [k, t.idx])), ach: o.ach, adv: o.adv };
  if (!g.seen) { g.seen = snap; save(); return; }
  const s = g.seen;
  if (o.L > s.L) celebQ.push({ ic: '⭐', h: 'ليفل ' + o.L, p: 'طلعت ليفل جديد · +' + (o.L - s.L) * 50 + ' ذهب' });
  for (const k in snap.tr) if (snap.tr[k] > (s.tr[k] || 0)) { const t = o.tracks[k]; celebQ.push({ em: t, h: TRACKS[k][0] + ': ' + TIERS[t.tier][0] + ' ' + t.div, p: Math.floor(snap.tr[k] / 3) > Math.floor((s.tr[k] || 0) / 3) ? 'رانك جديد!' : 'طلعت درجة في الرانك' }); }
  if (o.adv > (s.adv || 0)) celebQ.push({ ic: '🪜', h: 'ليفل جديد في الرحلة', p: '+150 XP · +100 ذهب' });
  for (const a of o.ach) if (!s.ach.includes(a)) { const A = ACH.find(x => x.id === a); celebQ.push({ ic: A.ic, h: 'إنجاز: ' + A.t, p: 'اتفتح في صفحة الرانك' }); }
  g.seen = snap; save();
  if (celebQ.length && !celebOn) nextCeleb();
}
function nextCeleb() {
  const c = celebQ.shift(); if (!c) { celebOn = false; return; } celebOn = true;
  const el = document.createElement('div'); el.className = 'celeb'; el.setAttribute('role', 'dialog');
  setH(el, `<div class="cbox"><div class="cic">${c.em ? emblem(c.em, 110) : c.ic}</div><h1>${c.h}</h1><p>${c.p}</p><button class="key go">كمّل</button></div>`);
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on')); vib([20, 40, 60]); beep();
  const r = el.querySelector('.cic').getBoundingClientRect(); setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 2), 250);
  const close = () => { el.classList.remove('on'); setTimeout(() => { el.remove(); nextCeleb(); }, 350); };
  el.querySelector('button').onclick = close; el.onclick = e => { if (e.target === el) close(); };
}

/* ---- share card ---- */
async function shareCard() {
  const o = computeGame(); const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d');
  const gr = c.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#1d2430'); gr.addColorStop(1, '#0f1319'); c.fillStyle = gr; c.fillRect(0, 0, 1080, 1920);
  c.direction = 'rtl'; c.textAlign = 'center'; c.fillStyle = '#ece7de';
  c.font = '900 64px Cairo, sans-serif'; c.fillText('يوسف', 540, 300);
  c.font = '900 200px Cairo, sans-serif'; c.fillStyle = '#ff7a45'; c.fillText(String(o.L), 540, 560);
  c.font = '700 54px Cairo, sans-serif'; c.fillStyle = '#ece7de'; c.fillText('ليفل', 540, 640);
  let y = 820;
  for (const k of Object.keys(TRACKS)) { const t = o.tracks[k]; const [tn, tc] = TIERS[t.tier];
    c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.roundRect(120, y - 80, 840, 160, 36); c.fill();
    c.fillStyle = tc; c.font = '900 62px Cairo, sans-serif'; c.textAlign = 'right'; c.fillText(TRACKS[k][0], 900, y + 20);
    c.textAlign = 'left'; c.fillText(tn + ' ' + (t.capped ? '★' : t.div), 180, y + 20); c.textAlign = 'center'; y += 210; }
  c.fillStyle = '#ece7de'; c.font = '700 52px Cairo, sans-serif'; c.fillText(`🔥 ستريك ${o.streak.n}  ·  🏆 ${o.prs} رقم قياسي`, 540, y + 40);
  c.fillStyle = '#8c96a4'; c.font = '700 40px Cairo, sans-serif'; c.fillText('Tara', 540, 1820);
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')); const file = new File([blob], 'tara-rank.png', { type: 'image/png' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Tara' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tara-rank.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('اتحفظ كارت الرانك');
}
