'use strict';
/* Muscle map: each muscle ranks from its own logged work (main muscle = full credit, helping = half). */
const MDIV = DIVCOST.map(c => Math.round(c * 0.45));
function muscleRank(xp) { let i = 0, left = xp; while (i < 15 && left >= MDIV[i]) { left -= MDIV[i]; i++; } const idx = Math.min(i, 14); return { idx: i, tier: Math.floor(idx / 3), div: DIVS[idx % 3], into: left, need: i >= 15 ? 0 : MDIV[i], capped: i >= 15 }; }
function musclesOfKey(key) {
  const m = key.match(/^(\w+):\d+$/); if (m && LADM[m[1]]) return LADM[m[1]];
  const e = LIBX[key]; if (e) return [e.m, e.s];
  return [[], []];
}
function muscleStats() {
  const out = {}; for (const id of MUSCLE_ORDER) if (id !== 'cardio') out[id] = { xp: 0, week: 0, last: 0, ex: {} };
  const ws = weekStart();
  for (const l of ST.logs) for (const x of l.items) {
    const [main, help] = musclesOfKey(x.key);
    for (const s of x.sets) {
      const [, v] = setXP(x.key, s, x.u); const work = s.type !== 'W';
      for (const [ids, f] of [[main, 1], [help, 0.5]]) for (const id of ids) { const o = out[id]; if (!o) continue; o.xp += v * f; if (work) { if (l.start >= ws) o.week += f; o.last = Math.max(o.last, l.start); o.ex[x.label || x.key] = (o.ex[x.label || x.key] || 0) + f; } }
    }
  }
  for (const id in out) { out[id].xp = Math.round(out[id].xp); out[id].rank = muscleRank(out[id].xp); }
  return out;
}
const MCOL = (st) => st.xp <= 0 ? '#2b3442' : TIERS[st.rank.tier][1];
/* stylised anatomy, 200 x 400, each muscle is a group of shapes; the right side is mirrored */
const SHAPES = {
  front: {
    upperback: ['M88,52 L70,70 L86,68 Z'],
    fdelt: ['E66,80,11,14,-15'], sdelt: ['E56,86,6,13,-10'],
    chest: ['M99,70 L74,72 Q66,90 75,103 Q90,110 99,104 Z'],
    biceps: ['E59,120,8,19,8'], forearm: ['E52,162,7,23,10'],
    abs: ['R91,108,8,13', 'R91,124,8,13', 'R91,140,8,13', 'R91,156,8,15'],
    obliques: ['M88,108 L76,112 Q73,145 82,176 L89,174 Z'],
    quads: ['E83,238,15,48,-5', 'E93,262,6,20,6'],
    calves: ['E80,330,8,30,-3'],
  },
  back: {
    upperback: ['M100,50 L72,74 L86,96 L100,128 Z'],
    rdelt: ['E64,82,11,13,15'],
    lats: ['M74,92 Q66,124 84,160 L99,150 L99,118 L86,100 Z'],
    lowback: ['R89,150,10,34'],
    triceps: ['E57,120,8,20,6'], forearm: ['E52,162,7,23,10'],
    glutes: ['E86,204,15,19,0'],
    hams: ['E83,256,13,42,-4'],
    calves: ['E80,326,11,28,-3'],
  },
};
function shapeSvg(sh, fill, id) {
  const [k, ...rest] = [sh[0], sh.slice(1)];
  if (k === 'E') { const [cx, cy, rx, ry, rot] = sh.slice(1).split(',').map(Number); return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${fill}" data-m="${id}"/>`; }
  if (k === 'R') { const [x, y, w, h] = sh.slice(1).split(',').map(Number); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" data-m="${id}"/>`; }
  return `<path d="${sh}" fill="${fill}" data-m="${id}"/>`;
}
function bodySvgMap(side, stats) {
  let g = '';
  for (const [id, list] of Object.entries(SHAPES[side])) { const st = stats[id]; const fill = MCOL(st); const glow = st.week >= 6 ? ' class="mhot"' : '';
    const r = st.rank; const op = st.xp <= 0 ? 1 : (0.4 + 0.6 * Math.min(1, ((r.idx % 3) + (r.need ? r.into / r.need : 1)) / 3)).toFixed(2);
    g += `<g${glow} style="cursor:pointer;fill-opacity:${op}" onclick="muscleSheet('${id}')">${list.map(s => shapeSvg(s, fill, id)).join('')}<g transform="translate(200,0) scale(-1,1)">${list.map(s => shapeSvg(s, fill, id)).join('')}</g></g>`; }
  const sil = `<g fill="#1a2029" stroke="#3a4453" stroke-width="1.2"><circle cx="100" cy="28" r="17"/><rect x="92" y="42" width="16" height="14" rx="4"/>
    <path d="M100,52 C80,54 62,62 54,76 C46,96 46,140 44,180 C42,196 50,198 54,186 C58,160 62,130 66,112 C70,140 74,170 76,190 C70,240 70,300 74,360 C74,378 70,384 82,384 C90,384 90,376 90,360 C92,320 94,260 98,214 L102,214 C106,260 108,320 110,360 C110,376 110,384 118,384 C130,384 126,378 126,360 C130,300 130,240 124,190 C126,170 130,140 134,112 C138,130 142,160 146,186 C150,198 158,196 156,180 C154,140 154,96 146,76 C138,62 120,54 100,52 Z"/></g>`;
  return `<svg viewBox="30 4 140 386" class="bodymap" role="img" aria-label="${side === 'front' ? 'العضلات من قدام' : 'العضلات من ورا'}">${sil}${g}</svg>`;
}
let mapSide = 'front';
function bodyMapCard() {
  const st = muscleStats();
  const ranked = Object.entries(st).filter(([, s]) => s.xp > 0);
  const avg = ranked.length ? ranked.reduce((a, [, s]) => a + s.rank.idx, 0) / ranked.length : 0;
  const weak = Object.entries(st).sort((a, b) => (a[1].rank.idx - b[1].rank.idx) || (a[1].week - b[1].week)).slice(0, 3);
  const legend = TIERS.map(([n, c]) => `<span class="row" style="gap:4px;font-size:11px"><i style="width:10px;height:10px;border-radius:3px;background:${c};display:inline-block"></i>${n}</span>`).join('');
  return `<h2>خريطة العضلات</h2><div class="card">
  <div class="row" style="justify-content:center;gap:8px;margin-bottom:6px"><button class="key sm ${mapSide === 'front' ? '' : 'ghost'}" onclick="mapSide='front';render()">من قدام</button><button class="key sm ${mapSide === 'back' ? '' : 'ghost'}" onclick="mapSide='back';render()">من ورا</button></div>
  <div class="bm-wrap">${bodySvgMap(mapSide, st)}</div>
  <div class="row" style="flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px">${legend}<span class="row" style="gap:4px;font-size:11px"><i style="width:10px;height:10px;border-radius:3px;background:#2b3442;display:inline-block"></i>لسه</span></div>
  <p class="muted" style="font-size:12px;text-align:center;margin-top:4px">اللون هو الرانك، وكل ما اللون يبقى أوضح تبقى أقرب للرانك اللي بعده. العضلة اللي بتنور اشتغلت 6 مجموعات أو أكتر الأسبوع ده. دوس على أي عضلة تشوف تفاصيلها.</p></div>
  <h2>نقط الضعف</h2><div class="card stack">${weak.map(([id, s]) => `<button class="opt row" style="justify-content:space-between;margin:0" onclick="muscleSheet('${id}')"><span><b>${MUSCLES[id]}</b><br><small style="display:inline">${s.xp ? TIERS[s.rank.tier][0] + ' ' + s.rank.div : 'لسه مشتغلتش'}، والأسبوع ده ${fmt(s.week)} مجموعة</small></span>${ICON.chev}</button>`).join('')}
  <p class="muted" style="font-size:12px">الترتيب حسب الرانك وبعدين مجموعات الأسبوع. ${ranked.length ? 'متوسط رانك عضلاتك: ' + TIERS[Math.floor(Math.min(avg, 14) / 3)][0] + '.' : ''}</p></div>`;
}
function muscleSheet(id) {
  const st = muscleStats()[id]; const r = st.rank; const [tn, tc] = TIERS[r.tier];
  const top = Object.entries(st.ex).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const picks = LIB.filter(e => e.m.includes(id) && hasGear(e.eq) && !e.m.includes('cardio')).slice(0, 6);
  const days = st.last ? Math.floor((Date.now() - st.last) / 864e5) : null;
  const tip = st.week >= 10 ? 'الحجم الأسبوعي كويس (10 مجموعات أو أكتر). كمّل وزوّد الأوزان.' : st.week >= 4 ? `ناقصها ${fmt(10 - st.week)} مجموعة عشان توصل لـ 10 الأسبوع ده.` : 'محتاجة شغل أكتر: ضيف 2-3 مجموعات من تمرين تحت في تمرينتين الأسبوع ده.';
  sheet(`<div class="row" style="gap:12px;margin-bottom:10px">${emblem(r, 54)}<div><h3>${MUSCLES[id]}</h3><div style="color:${tc};font-weight:900">${st.xp ? tn + ' ' + (r.capped ? 'ماكس' : r.div) : 'لسه مشتغلتش'}</div></div></div>
  ${bar(r.into, r.need || 1, tc)}<p class="muted" style="font-size:12px;margin:4px 0 10px">${r.capped ? 'وصلت للماكس' : 'للي بعده: <span dir="ltr">' + r.into + ' / ' + r.need + ' XP</span>'}</p>
  <div class="stats" style="margin-bottom:10px"><div class="stat"><b class="num">${fmt(st.week)}</b><span>مجموعة الأسبوع ده</span></div><div class="stat"><b class="num">${days === null ? '—' : days}</b><span>${days === null ? 'لسه' : 'يوم من آخر مرة'}</span></div></div>
  <div class="banner"><span>🎯</span><div>${tip}</div></div>
  ${top.length ? `<h3 style="margin:12px 0 6px">أكتر تمارين شغّلتها</h3>${top.map(([n, v]) => `<div class="row" style="justify-content:space-between;font-size:14px"><span class="en">${esc(n)}</span><span class="muted">${fmt(v)} مجموعة</span></div>`).join('')}` : ''}
  <h3 style="margin:12px 0 6px">تمارين بتكبّرها</h3>${picks.map(e => `<button class="opt" data-act="ex:${encodeURIComponent(e.en)}"><span class="en">${esc(e.en)}</span><small>${esc(e.ar)}</small></button>`).join('')}`,
    a => { if (a.startsWith('ex:')) go('ex-' + a.slice(3)); });
}
