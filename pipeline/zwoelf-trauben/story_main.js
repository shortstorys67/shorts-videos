// Die 12 Glückstrauben. Nur generische Bohnenkopf-Figuren (keine realen Personen), keine Marken/Logos.
// ---------- hats ----------
const _hatGT = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'beret') { X.beginPath(); X.ellipse(-.05 * hw, top + .1 * HH, .58 * hw, .2 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
    rect(-.02 * hw, top - .14 * HH, .05 * hw, .1 * HH); X.fill(); X.restore(); return; }
  if (t === 'mantilla') { X.beginPath(); X.ellipse(0, top + .3 * HH, .62 * hw, .56 * HH, 0, PI * .88, PI * 2.12); X.fillStyle = 'rgba(30,20,34,.85)'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, top - .02 * HH); X.lineTo(0, top - .5 * HH); X.lineTo(.3 * hw, top - .02 * HH); X.closePath(); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatGT(t, hy, HH, hw, f, lift);
};
// ---------- Trauben ----------
function grapeBunch(x, y, z, s, k = 1, c = '#a8d05a') { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, -.05); X.quadraticCurveTo(.03, -.18, .1, -.22); X.strokeStyle = col('#6a4a2a', 0, 0); X.lineWidth = .04; X.stroke();
  X.beginPath(); X.ellipse(.12, -.2, .09, .04, -.5, 0, 2 * PI); X.fillStyle = col('#4a9a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const rows = [4, 4, 3, 3, 2, 1]; for (let r = 0; r < rows.length; r++) for (let i = 0; i < rows[r]; i++) { const gx = (i - (rows[r] - 1) / 2) * .09, gy = r * .075;
    ell(gx, gy, .055, .055); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .014; X.stroke(); ell(gx - .015, gy - .018, .014, .014); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  X.restore(); }
function grape(x, y, z, r, c = '#a8d05a', k = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); ell(x, y, r * k, r * k); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  ell(x - r * .3 * k, y - r * .35 * k, r * .25 * k, r * .25 * k); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
const _itemGT = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'bunch') { grapeBunch(r[0] + .02, r[1] - .02, null, .9, 1); return; }
  if (t === 'grape') { grape(r[0] + .03, r[1] - .04, null, .05); return; }
  if (t === 'bunch2') { grapeBunch((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .1, null, 1.1, 1); return; }
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .2; rect(cx - .26, cy - .3, .52, .4); X.fillStyle = '#f2ecdc'; X.fill(); X.stroke();
    rect(cx - .2, cy - .25, .4, .07); X.fillStyle = '#3a2a2a'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .2, cy - .14 + i * .055, .4 - (i % 2) * .12, .02); X.fillStyle = '#8a7a6a'; X.fill(); } return; }
  if (t === 'bag') { const cx = r[0] + .03, cy = r[1] - .12; X.beginPath(); X.moveTo(cx - .17, cy - .26); X.lineTo(cx + .17, cy - .26); X.lineTo(cx + .22, cy + .22); X.lineTo(cx - .22, cy + .22); X.closePath(); X.fillStyle = '#efe6cf'; X.fill(); X.stroke(); return; }
  if (t === 'phone') { const cx = r[0] + .02, cy = r[1] - .14; rect(cx - .07, cy - .13, .14, .26); X.fillStyle = '#1e1b24'; X.fill(); X.stroke(); rect(cx - .055, cy - .11, .11, .2); X.fillStyle = '#6ac8ff'; X.fill(); return; }
  if (t === 'flute') { X.save(); X.translate(r[0] + .02, r[1] - .14); X.beginPath(); X.moveTo(-.04, -.16); X.lineTo(.04, -.16); X.lineTo(.015, .04); X.lineTo(-.015, .04); X.closePath(); X.fillStyle = 'rgba(255,225,130,.95)'; X.fill(); X.stroke();
    rect(-.006, .04, .012, .1); X.fillStyle = '#e8eef4'; X.fill(); ell(0, .14, .04, .012); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { ell(-.01 + i * .01, -.05 - ((T * .6 + i * .3) % 1) * .1, .006, .006); X.fillStyle = '#ffffff'; X.fill(); } X.restore(); return; }
  return _itemGT(t, hands, h, p);
};
// Gesichts-Overlays: volle Backen, Tränen
function headPos(p) { const h = p.h || 1.75, HH = h / (p.kid ? 3 : 3.5), hw = HH / .94, hy = (p.y || 0) + (p.jump || 0) + (p.kid ? -2.0 * HH : -2.5 * HH) - HH * .5 + .02; return { x: p.x, y: hy, HH, hw, f: p.face || 1 }; }
function cheeks(p, k = 1) { if (k <= 0) return; const q = headPos(p); setLayer(p.z, 0); const pf = 1 + .06 * Math.sin(T * 18);
  for (const sd of [-1, 1]) { ell(q.x + q.f * (.03 * q.hw + sd * .33 * q.hw), q.y + .26 * q.HH, .2 * q.hw * k * pf, .17 * q.HH * k * pf); X.fillStyle = 'rgba(255,150,150,.65)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); } }
function tears(p, t0) { if (T < t0) return; const q = headPos(p); setLayer(p.z, 0);
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.6 + i * .5 + (sd > 0 ? .25 : 0)) % 1, ex = q.x + q.f * (.05 * q.hw + sd * .2 * q.hw), ey = q.y + .02 * q.HH + u * .5 * q.HH;
    X.beginPath(); X.moveTo(ex, ey - .03); X.quadraticCurveTo(ex + .025, ey + .01, ex, ey + .025); X.quadraticCurveTo(ex - .025, ey + .01, ex, ey - .03); X.fillStyle = `rgba(110,200,255,${1 - u * .6})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.4 / S; X.stroke(); } }
// ---------- Figuren ----------
const richM = o => Object.assign({ c: '#26222e', hat: 'tophat', must: '#3a2620', belt: null, shoe: '#111', seed: 911, h: 1.8, expr: 'smile' }, o);
const richW = o => Object.assign({ c: '#8a2a5a', hat: 'mantilla', belt: '#c89a3a', shoe: '#2a1e18', seed: 913, h: 1.68, expr: 'smile' }, o);
const pueblo = o => Object.assign({ c: '#7a5a3a', hat: 'beret', belt: '#4a3020', shoe: '#3a2a20', seed: 915, h: 1.74, expr: 'grin' }, o);
const puebla = o => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#3a2a20', seed: 917, h: 1.64, expr: 'grin' }, o);
const winzer = o => Object.assign({ c: '#3a6a9a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 919, h: 1.74, expr: 'grin', must: '#3a2a22' }, o);
const newsboy = o => Object.assign({ c: '#6a6a7a', hat: 'cap', belt: '#4a3020', shoe: '#2a1e18', seed: 921, h: 1.25, kid: true, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c85a8a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.66, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const pal = o => Object.assign({ c: '#6a8a4a', hat: 'party', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); if (p.full) cheeks(p, p.full); if (p.cry !== undefined) tears(p, p.cry); return p; };
const EAT = [-.22, 2.85];
// ---------- Requisiten ----------
function clockFace(x, y, z, r, min = 59, k = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r * 1.08, r * 1.08); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke();
  ell(0, 0, r, r); X.fillStyle = '#fbf6e8'; X.fill(); X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.sin(a) * r * .8, -Math.cos(a) * r * .8); X.lineTo(Math.sin(a) * r * .92, -Math.cos(a) * r * .92); X.strokeStyle = PLUM; X.lineWidth = r * (i % 3 ? .03 : .07); X.stroke(); }
  const ma = min / 60 * 2 * PI, ha = (11 + min / 60) / 12 * 2 * PI;
  X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5); X.strokeStyle = PLUM; X.lineWidth = r * .09; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ma) * r * .78, -Math.cos(ma) * r * .78); X.lineWidth = r * .05; X.stroke(); ell(0, 0, r * .07, r * .07); X.fillStyle = '#c8282e'; X.fill(); X.restore(); }
// Uhrturm-Gebäude am großen Platz (generisch)
function clockHall(x, z, s, min = 50) { setLayer(z); const w = 16 * s, h = 6 * s;
  rect(x - w / 2, -h, w, h); fillInk(col('#d8a888'), 2.6, PLUM); rect(x - w / 2, -h - .5 * s, w, .5 * s); fillInk(col('#c8c0b0'), 2.4, PLUM);
  for (let i = 0; i < 9; i++) for (const yy of [-h * .82, -h * .42]) { const wx = x - w / 2 + (i + .5) * w / 9; rect(wx - .45 * s, yy, .9 * s, 1.5 * s); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#4a4a62'); X.fill(); ink(2, PLUM);
    rect(wx - .6 * s, yy - .2 * s, 1.2 * s, .2 * s); X.fillStyle = col('#e8e0d0'); X.fill(); }
  rect(x - 1.3 * s, -2.6 * s, 2.6 * s, 2.6 * s); X.fillStyle = col('#4a3a32'); X.fill(); ink(2, PLUM);
  const tw = 3.4 * s, th = 4.2 * s, ty = -h - .5 * s; rect(x - tw / 2, ty - th, tw, th); fillInk(col('#e0b898'), 2.6, PLUM);
  rect(x - tw / 2 - .2 * s, ty - th - .3 * s, tw + .4 * s, .3 * s); fillInk(col('#c8c0b0'), 2.2, PLUM);
  clockFace(x, ty - th * .55, null, 1.15 * s, min);
  rect(x - .9 * s, ty - th - 2.0 * s, 1.8 * s, 1.7 * s); fillInk(col('#9a9aa8'), 2.2, PLUM);
  rect(x - .06 * s, ty - th - 3.6 * s, .12 * s, 1.6 * s); X.fillStyle = col('#3a3440'); X.fill();
  ell(x, ty - th - 3.2 * s, .5 * s, .5 * s); fillInk(col('#c8a040'), 2.2, PLUM);
  if (NIGHT > .3) lightPool(x, ty - th * .55, z, 4 * s, '255,220,140', .35); setLayer(z); }
function plaza(o = {}) { sky(); ridge(1800, '#6a7a9a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#b8b0a8');
  const cols = ['#c87a5a', '#d4a474', '#9a7a8a', '#b88a5a', '#8a9aaa']; setLayer(70);
  for (let i = 0; i < 14; i++) { const x = -60 + i * 9.5; if (Math.abs(x) < 13) continue; const h = 11 + rnd(i) * 4; rect(x - 4.5, -h, 9, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    for (let r = 0; r < 3; r++) for (const wx of [-2.4, 0, 2.4]) { rect(x + wx - .7, -h + 1.5 + r * 3.3, 1.4, 2); X.fillStyle = NIGHT > .3 ? (rnd(i * 9 + r * 3 + wx) > .4 ? '#ffd27a' : '#3a3456') : col('#3a3456'); X.fill(); ink(2, PLUM); } }
  clockHall(0, 34, 1.55, o.min ?? 50);
  lawn(22, '#a8a098', -80, 80); if (o.crowd) bgCrowd(20, o.crowd, 31);
  lawn(8, '#bab2a6', -60, 60); setLayer(5, 0); for (let i = 0; i < 40; i++) { ell(-20 + i + rnd(i) * .5, -.01, .4, .05); X.fillStyle = col('#a49c90'); X.fill(); }
  for (const lx of [-3.4, 3.6]) lamp(lx, 3, NIGHT > .3); }
function salon() { parlor({ wall: '#7a3a4a', wall2: '#6a2e3e' }); setLayer(7.9, 0);
  for (const fx of [-3.2, 3.6]) { rect(fx - .6, -3.2, 1.2, 1.6); X.fillStyle = col('#c89a3a'); X.fill(); ink(2, PLUM); rect(fx - .5, -3.1, 1.0, 1.4); X.fillStyle = col('#5a7a8a'); X.fill(); }
  setLayer(6, 0); X.beginPath(); X.moveTo(0, -6); X.lineTo(0, -3.9); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke(); ell(0, -3.7, .9, .25); fillInk(col('#c89a3a'), 2.4, PLUM);
  for (let i = 0; i < 5; i++) { const cx = -.7 + i * .35; rect(cx - .04, -4.05, .08, .25); X.fillStyle = '#f6f0e0'; X.fill(); ell(cx, -4.12, .04, .07); X.fillStyle = '#ffd040'; X.fill(); }
  lightPool(0, -3.8, 6, 3.2, '255,210,130', .3); }
function vineyard(o = {}) { sky(); ridge(3000, '#8aa0c0', -220, 180, 0.0014, 1.3, .5); ridge(1200, '#9a8a5a', -70, 70, 0.003, 3.1, .3); lawn(500, '#b8a060');
  for (const z of [140, 90, 60, 40, 26, 16, 9]) { setLayer(z); const k = 4 / Math.max(1, z / 12); for (let i = -30; i <= 30; i++) { const x = i * 2.2 + (z % 3) * .7;
      rect(x - .04, -1.4, .08, 1.4); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -1.1, 1.0, .55); X.fillStyle = col(o.winter ? '#8a7a4a' : (i + z) % 2 ? '#4a8a3a' : '#5a9a42'); X.fill(); ink(1.6, PLUM);
      if (z < 50) { if (o.bags) { for (const dx of [-.4, .35]) { rect(x + dx - .13, -.95, .26, .36); X.fillStyle = col('#efe6cf'); X.fill(); ink(1.4, PLUM); } }
        else for (const dx of [-.45, .3]) grapeBunch(x + dx, -.95, null, 1.2, 1); } } lawn(z - .5, z < 20 ? '#a89050' : '#b09858', -200, 200); }
  lawn(5, '#9a8448', -60, 60); }
function home(o = {}) { modernRoom(); setLayer(7.5, 0); rect(-1.9, -2.6, 1.7, 1.15); fillInk(col('#1a1820'), 2.4, PLUM); rect(-1.8, -2.5, 1.5, .95);
  X.fillStyle = o.on ? '#2a3a6a' : '#2a2a30'; X.fill(); if (o.on) { clockFace(-1.05, -2.03, null, .38, o.min ?? 59); } rect(-1.2, -1.45, .3, .15); X.fillStyle = col('#2a2a30'); X.fill();
  rect(-2.2, -1.3, 2.3, .12); fillInk(col('#7a5a3a'), 2, PLUM);
  setLayer(7.9, 0); for (let i = 0; i < 12; i++) { ell(1.0 + i * .28, -3.4 + Math.sin(i) * .1, .08, .08); X.fillStyle = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a'][i % 4]; X.fill(); } }
function stall(x, z, s, txt) { setLayer(z, 0); rect(x - 1.3 * s, -.95 * s, 2.6 * s, .95 * s); fillInk(col('#8a5a32'), 2.6, PLUM);
  for (let i = 0; i < 5; i++) grapeBunch(x - 1.0 * s + i * .5 * s, -1.08 * s, null, 1.3 * s, 1);
  for (const dx of [-1.25, 1.15]) { rect(x + dx * s, -2.6 * s, .1 * s, 1.65 * s); X.fillStyle = col('#5a3a22'); X.fill(); }
  X.beginPath(); X.moveTo(x - 1.5 * s, -2.6 * s); X.lineTo(x + 1.5 * s, -2.6 * s); X.lineTo(x + 1.3 * s, -2.2 * s); X.lineTo(x - 1.3 * s, -2.2 * s); X.closePath(); fillInk(col('#c8282e'), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { rect(x - 1.3 * s + i * .43 * s, -2.6 * s, .22 * s, .4 * s); X.fillStyle = '#f4efe0'; X.fill(); }
  label(x, -2.8 * s, z - .01, -1, txt, .3 * s, '#ffe14d'); }
function monthRing(x, y, z, r, t0, step = .12) { setLayer(z, 0); const ms = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
  for (let i = 0; i < 12; i++) { const k = eob(clamp((T - t0 - i * step) / .25, 0, 1)); if (k <= 0) continue; const a = i / 12 * 2 * PI, gx = x + Math.sin(a) * r, gy = y - Math.cos(a) * r;
    grape(gx, gy, null, .17, '#a8d05a', k); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(ms[i], gx, gy + .035); X.textAlign = 'left'; } }
function strikeCount(x, y, z, t0, t1, n = 12) { if (T < t0) return; const c = Math.min(n, 1 + Math.floor((T - t0) / ((t1 - t0) / n))); setLayer(z, 0); X.font = '800 .42px Poppins'; X.textAlign = 'center'; X.lineJoin = 'round';
  const txt = c + ' / 12'; X.lineWidth = .09; X.strokeStyle = PLUM; X.strokeText(txt, x, y); X.fillStyle = '#ffe14d'; X.fillText(txt, x, y); X.textAlign = 'left'; }
function hearts(x, y, z, t0, n = 6) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < n; i++) { const u = ((T - t0) * .7 + i / n) % 1, hx_ = x + Math.sin(i * 2.3 + u * 4) * .3, hy_ = y - u * 1.2, s = .08 * (1 - u * .4);
    X.save(); X.translate(hx_, hy_); X.scale(s, s); X.beginPath(); X.moveTo(0, .3); X.bezierCurveTo(-1, -.4, -.4, -1, 0, -.4); X.bezierCurveTo(.4, -1, 1, -.4, 0, .3); X.fillStyle = `rgba(255,74,106,${1 - u})`; X.fill(); X.restore(); } }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'plaza') { plaza(o); return; }
  if (w === 'salon') { salon(); return; }
  if (w === 'vine') { vineyard(o); return; }
  if (w === 'home') { home(o); return; }
  if (w === 'street') { street(); return; }
  if (w === 'parlor') { parlor(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const br = B('rich'), bm = B('mock'), bp = B('press'), bw = B('why'), bse = B('sell'), bb = B('bags'), bru = B('rules'), btv = B('tv'), bpo = B('payoff');
  const tTrau = w('Trauben'), tMund = w('Mund'), tUnd = w('Und'), tReich = w('Reichen'), tAus = w('auszulachen'),
    tEnde = w('Ende', br.s), tReiche = w('Reiche', br.s), tFrank = w('Frankreich'), tChamp = w('Champagner'),
    tAlb = w('albern'), tEine = w('Eine', bm.s), t1882 = w('1882'), tPuerta = w('Puerta'), tUndE = w('Und', tPuerta), tMitt = w('Mitternachtsglocke'), tSpott = w('Spott', bm.s),
    t1890 = w('1890er'), tZeit = w('Zeitungen'), tFam = w('Familien', bp.s), tGlock = w('Glockenschlag'),
    tSpan = w('Spanien'), tWegen = w('Wegen'), t1909 = w('1909'), tAlic = w('Alicante'), tRies = w('riesige'), tViel = w('Viel', bw.s), tVerk = w('Verkaufen'),
    tGlTr = w('Glückstrauben'), tZw = w('Zwölf', bse.s), tMonat = w('Monat'),
    tVina = w('Vinalopó-Tal'), tPap = w('Papiertüten'), tSo = w('So', bb.s), tSil2 = w('Silvester', bb.s),
    tRegel = w('Regel'), t12 = w('12'), tEtwa = w('Etwa'), t3 = w('3'), tSek = w('Sekunden'), tWer = w('Wer', bru.s), tGl1 = w('Glück', bru.s),
    t1962 = w('1962'), tFern = w('Fernsehen'), tUndT = w('Und', btv.s), tTik = w('TikTok'), tManche = w('Manche', btv.s), tTisch = w('Tisch'),
    tSpott2 = w('Spott', bpo.s), tReich2 = w('Reichen', bpo.s), tHeute = w('Heute', bpo.s), tWelt = w('Welt'), tBack = w('Backen'), tTraen = w('Tränen'), tUndN = w('Und', tTraen), tGlE = w('Glück', tTraen);
  KICKS = [[tTrau, 12], [tMund, 14], [tReich, 10], [tAus, 16], [tEnde, 8], [tFrank, 10], [tChamp, 14], [tAlb, 12], [t1882, 12], [tPuerta, 10], [tMitt, 14], [tSpott, 18], [t1890, 10], [tZeit, 12], [tGlock, 12],
    [tSpan, 10], [tWegen, 12], [t1909, 14], [tAlic, 8], [tRies, 12], [tVerk, 18], [tGlTr, 14], [tZw, 12], [tMonat, 10], [tVina, 8], [tPap, 12], [tSil2, 12], [tRegel, 10], [t12, 12], [t3, 14], [tSek, 10], [tGl1, 16],
    [t1962, 12], [tFern, 10], [tTik, 14], [tTisch, 14], [tSpott2, 12], [tReich2, 10], [tWelt, 10], [tBack, 12], [tTraen, 12], [tGlE, 18]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tAus - .05, b: tAus + .7, amp: 1.4 }, { a: tSpott - .05, b: tSpott + .7, amp: 1.8 }, { a: tRies - .05, b: tRies + .8, amp: 1.8 }, { a: tVerk - .05, b: tVerk + .8, amp: 2.2 },
    { a: t3 - .05, b: tSek + .6, amp: 1.6 }, { a: tTisch - .05, b: tTisch + .6, amp: 1.4 }, { a: tGlE - .05, b: tGlE + .7, amp: 1.8 }];
  DANGER = [tSpott, tVerk, t3];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#9aff6a';
  const eatArm = (t, t0) => t > t0 ? (Math.sin((t - t0) * 7) > 0 ? EAT : [-.22, 2.2]) : null;
  const minAt = (t, t0, t1, m0 = 57, m1 = 60) => lerp(m0, m1, clamp((t - t0) / (t1 - t0), 0, 1));
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { fireworks(.2, 5, .3); if (T > tMund) sparkle(.5, -1.7, -2.3, tMund, .4, 7); },
      draw: t => { bgPass({ w: 'plaza', min: minAt(t, 0, tUnd), crowd: 40 }); P(pal, { x: -.7, face: 1, arms: eatArm(t, tTrau), pose: 'hold', item: 'grape', full: t > tMund ? 1 : 0 }); P(fan, { x: .85, face: -1, pose: 'hold2', item: 'bunch2', expr: t > tMund ? 'shock' : 'grin' });
        L1(-1, 'ZWÖLF TRAUBEN', .62); L2(t, tMund, 'IN DEN MUND!', .66, green); } },
    { s: tUnd - .05, e: br.s, light: ROOM, cam: C(tUnd, br.s, -10.1, -9.4, 2), fx: () => { if (T > tAus) flash(tAus, .3, '255,230,160'); },
      draw: t => { bgPass({ w: 'salon' }); table(.9, -2.5, 1.6, '#6a3a2a'); grapeBunch(.7, -.95, -2.52, 1.4, 1); P(richM, { x: .95, face: -1, z: -2.65, pose: 'hold', item: 'flute', expr: t > tAus ? 'shock' : 'smile', hatLift: t > tAus ? .1 : 0 });
        P(pueblo, { x: -.95, face: 1, pose: t > tReich ? 'point' : 'idle', expr: 'grin', jump: t > tAus ? hop(t) : 0 });
        L1(tUnd - .05, 'ANGEFANGEN, UM …', .5); L2(t, tReich, 'REICHE AUSLACHEN!', .5, red); } },
    // rich
    { s: br.s, e: tReiche - .05, light: DUSK, cam: C(br.s, tReiche, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'plaza', min: 20 }); bigCal(0, -2.85, -2.3, .55, 'ENDE 19. JH.', 'MADRID', gk(tEnde - .1), '#c8282e'); for (const [x, fn, s, f] of [[-1.3, pueblo, 931, 1], [1.25, puebla, 933, -1]]) P(fn, { x: x + (t - br.s) * .15 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(br.s, 'MADRID', .7); } },
    { s: tReiche - .05, e: bm.s, light: ROOM, cam: C(tReiche, bm.s, -10.1, -9.5, 2), fx: () => { if (T > tChamp) sparkle(0, -2.0, -2.3, tChamp, .5, 9); },
      draw: t => { bgPass({ w: 'salon' }); table(0, -2.45, 1.4, '#6a3a2a'); grapeBunch(-.15, -.95, -2.47, 1.5, 1); grapeBunch(.25, -.95, -2.47, 1.3, 1, '#7a3a8a');
        P(richM, { x: -1.0, face: 1, pose: t > tChamp ? 'wave' : 'hold', item: 'flute', expr: 'grin' }); P(richW, { x: 1.0, face: -1, pose: 'hold', item: 'flute', expr: 'grin' });
        L1(tReiche - .05, 'WIE IN FRANKREICH:', .52); L2(t, tChamp, 'CHAMPAGNER & TRAUBEN', .44, gold); } },
    // mock
    { s: bm.s, e: tEine - .05, light: DAY, cam: C(bm.s, tEine, -10.4, -9.7, -2), fx: () => { if (T > tAlb) bubbleText(.0, -2.7, -2.3, tAlb - .1, 'HAHA!', .8); },
      draw: t => { bgPass({ w: 'street' }); P(pueblo, { x: -1.0, face: 1, pose: t > tAlb ? 'cheer' : 'point', expr: 'grin', jump: t > tAlb ? hop(t) : 0 }); P(puebla, { x: 1.0, face: -1, pose: t > tAlb ? 'cheer' : 'idle', expr: 'grin', jump: t > tAlb ? hop(t + .3) : 0 });
        L1(bm.s, 'DIE EINFACHEN LEUTE', .48); L2(t, tAlb, 'FINDEN DAS ALBERN', .52, gold); } },
    { s: tEine - .05, e: tUndE - .05, light: NITE, cam: C(tEine, tUndE, -10.3, -9.5, 2), fx: () => { },
      draw: t => { bgPass({ w: 'plaza', min: 45, crowd: 30 }); bigCal(0, -2.85, -2.3, .55, '1882', 'EINE VERSION', gk(t1882 - .1), '#8a4ab0');
        for (const [x, fn, s] of [[-1.5, pueblo, 941], [-.85, puebla, 943], [1.3, pueblo, 945]]) P(fn, { x: x + (t > tPuerta - .8 ? (t - tPuerta + .8) * .25 : 0), face: 1, seed: s, walk: t > tPuerta - .8 ? t * 8 : null, pose: 'hold', item: 'bunch', expr: 'grin' });
        L1(tEine - .05, 'EINE VERSION:', .56); L2(t, tPuerta, 'ZUR PUERTA DEL SOL', .5, gold); } },
    { s: tUndE - .05, e: bp.s, light: NITE, cam: C(tUndE, bp.s, -10.2, -9.5, -2), fx: () => { if (T > tMitt) { flash(tMitt + .1, .25); flash(tMitt + .65, .2); } if (T > tSpott) { flash(tSpott, .35, '255,90,70'); } },
      draw: t => { bgPass({ w: 'plaza', min: minAt(t, tUndE, tMitt + .3, 58, 60), crowd: 40 }); clockFace(0, -2.85, -2.3, .5, minAt(t, tUndE, tMitt + .3, 58, 60), 1);
        P(pueblo, { x: -1.0, face: 1, arms: eatArm(t, tMitt), pose: 'hold', item: 'grape', full: t > tMitt + .3 ? 1 : 0, expr: 'grin' }); P(puebla, { x: 1.0, face: -1, arms: eatArm(t, tMitt + .2), pose: 'hold', item: 'grape', full: t > tSpott ? 1 : 0, expr: 'grin', jump: t > tSpott ? hop(t) : 0 });
        L1(tUndE - .05, 'ZUR MITTERNACHTSGLOCKE', .44); L2(t, tSpott, 'AUS SPOTT!', .74, red); } },
    // press
    { s: bp.s, e: tFam - .05, light: DAY, cam: C(bp.s, tFam, -10.4, -9.7, -2), fx: () => { if (T > tZeit) sparkle(.4, -2.6, -2.3, tZeit, .5, 8); },
      draw: t => { bgPass({ w: 'street' }); sheet(.45, -2.75, -2.3, 1.5, 1.0, gk(tZeit - .2), (w_, h_) => { txtC('DIARIO', 0, -h_ / 2 + .2, .16); rect(-.6, -.25, 1.2, .02); X.fillStyle = PLUM; X.fill(); txtC('¡LAS UVAS', 0, -.02, .17, '#c8282e'); txtC('DE LA SUERTE!', 0, .2, .15, '#c8282e'); for (let i = 0; i < 3; i++) { rect(-.6, .3 + i * .055, 1.2 - (i % 2) * .3, .02); X.fillStyle = '#8a7a6a'; X.fill(); } });
        bigCal(-.75, -2.75, -2.31, .42, '1890er', 'JAHRE', gk(t1890 - .1), '#5a6a8a'); P(newsboy, { x: -1.1, face: 1, pose: 'hold2', item: 'paper', expr: 'grin', jump: hop(t) }); P(richW, { x: 1.2, face: -1, pose: 'point', expr: 'smile' });
        L1(bp.s, 'IN DEN 1890ER JAHREN', .46); L2(t, tZeit, 'ZEITUNGEN BERICHTEN', .48, gold); } },
    { s: tFam - .05, e: bw.s, light: ROOM, cam: C(tFam, bw.s, -10.1, -9.5, 2), fx: () => { if (T > tGlock) flash(tGlock, .25, '255,230,160'); },
      draw: t => { bgPass({ w: 'parlor' }); clockFace(.0, -3.0, -2.35, .4, minAt(t, tFam, tGlock, 59, 60), 1); P(richM, { x: -1.15, face: 1, arms: eatArm(t, tGlock), pose: 'hold', item: 'grape', full: t > tGlock + .4 ? 1 : 0, expr: 'grin', c: '#3a4a6a', hat: 'beret' });
        P(richW, { x: 1.15, face: -1, arms: eatArm(t, tGlock + .2), pose: 'hold', item: 'grape', full: t > tGlock + .6 ? 1 : 0, c: '#5a7a4a', hat: 'bun' }); P(newsboy, { x: .1, face: 1, pose: 'hold', item: 'bunch', expr: 'grin', c: '#c8642a' });
        L1(tFam - .05, 'FAMILIEN ESSEN', .54); L2(t, tGlock, 'BEIM GLOCKENSCHLAG', .5, gold); } },
    // why
    { s: bw.s, e: tWegen - .05, light: DUSK, cam: C(bw.s, tWegen, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'plaza', min: 30 }); P(pueblo, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(puebla, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tSpan, '… GANZ SPANIEN?', .54, gold); } },
    { s: tWegen - .05, e: tViel - .05, light: WARM, cam: C(tWegen, tViel, -10.1, -9.4, 2), fx: () => { if (T > tRies) { sparkle(0, -2.0, -2.3, tRies, .6, 10); } },
      draw: t => { bgPass({ w: 'vine' }); bigCal(0, -2.85, -2.3, .5, '1909', 'ERNTE', gk(t1909 - .1), '#3d8a5a');
        const pile = clamp((t - tRies + .2) / 1.0, 0, 1); for (let i = 0; i < 10 * pile; i++) grapeBunch(-.15 + ((i % 4) - 1.5) * .3, -.25 - Math.floor(i / 4) * .25, -2.5, 1.5, 1, i % 3 ? '#a8d05a' : '#b8d86a');
        P(winzer, { x: -1.15, face: 1, pose: t > tRies ? 'cheer' : 'hold', item: t > tRies ? null : 'bunch', expr: 'grin', jump: t > tRies ? hop(t) : 0 }); P(winzer, { x: 1.15, face: -1, seed: 951, c: '#8a4a3a', hat: 'straw', pose: t > tRies ? 'cheer' : 'idle', expr: 'grin' });
        L1(tWegen - .05, 'ZU VIELE TRAUBEN!', .54); L2(t, tAlic, 'RUND UM ALICANTE', .52, green); } },
    { s: tViel - .05, e: bse.s, light: WARM, cam: C(tViel, bse.s, -10.3, -9.5, -2), fx: () => { if (T > tVerk) flash(tVerk, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'vine' }); const hh = clamp((t - tViel) / 1.2, 0, 1); for (let c = 0; c < 3; c++) for (let r = 0; r < 1 + Math.round(hh * 3); r++) { crate(-.2 + (c - 1) * .62, -2.45 - r * .01, .5, ''); grapeBunch(-.2 + (c - 1) * .62, -.6 - 0, -2.46, 1.2, r === 0 ? 1 : 0); }
        for (let c = 0; c < 3; c++) for (let r = 1; r < 1 + Math.round(hh * 3); r++) { setLayer(-2.45, 0); rect(-.2 + (c - 1) * .62 - .28, -.55 - r * .55, .56, .55); fillInk(col('#b8844a', 0, 0), 2.4, PLUM); grapeBunch(-.2 + (c - 1) * .62, -.6 - r * .55, null, 1.2, 1); }
        P(winzer, { x: 1.2, face: -1, pose: t > tVerk ? 'shock' : 'point', expr: t > tVerk ? 'shock' : 'worried', hatLift: t > tVerk ? .1 : 0 }); if (t > tVerk) sweat(1.2, -1.85, -2.6, tVerk);
        L1(tViel - .05, 'VIEL ZU VIEL', .62); L2(t, tVerk, 'ZUM VERKAUFEN', .6, red); } },
    // sell
    { s: bse.s, e: tZw - .05, light: DAY, cam: C(bse.s, tZw, -10.4, -9.7, -2), fx: () => { if (T > tGlTr) { sparkle(.4, -2.6, -2.3, tGlTr, .7, 10); flash(tGlTr, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'street' }); stall(.5, -2.4, 1.0, 'GLÜCKSTRAUBEN'); P(winzer, { x: -.3, face: 1, pose: t > tGlTr ? 'wave' : 'point', expr: 'grin', z: -2.7 }); P(puebla, { x: -1.35, face: 1, pose: t > tGlTr ? 'cheer' : 'idle', expr: 'grin', z: -2.65 });
        L1(bse.s, 'ALSO PREISEN SIE AN:', .5); L2(t, tGlTr, 'GLÜCKSTRAUBEN!', .64, green); } },
    { s: tZw - .05, e: bb.s, light: WARM, cam: C(tZw, bb.s, -10.1, -9.5, 2), fx: () => { if (T > tMonat) sparkle(0, -2.8, -2.3, tMonat, .6, 10); },
      draw: t => { bgPass({ w: 'vine' }); monthRing(0, -2.8, -2.3, .78, tZw - .1, .1); P(winzer, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(pueblo, { x: 1.2, face: -1, pose: t > tMonat ? 'cheer' : 'idle', expr: 'grin', jump: t > tMonat ? hop(t) : 0 });
        L1(tZw - .05, 'ZWÖLF STÜCK', .64); L2(t, tMonat, 'EINE PRO MONAT', .6, gold); } },
    // bags
    { s: bb.s, e: tSo - .05, light: DAY, cam: C(bb.s, tSo, -10.4, -9.6, -2), fx: () => { if (T > tPap) sparkle(.6, -1.6, -2.3, tPap, .5, 8); },
      draw: t => { bgPass({ w: 'vine', bags: t > tPap - .3 }); P(winzer, { x: -.6, face: 1, pose: 'hold', item: 'bag', expr: 'grin' }); P(winzer, { x: 1.1, face: -1, seed: 953, c: '#8a4a3a', pose: t > tPap ? 'wave' : 'hold', item: t > tPap ? null : 'bag', expr: 'grin' });
        L1(bb.s, 'IM VINALOPÓ-TAL:', .54); L2(t, tPap, 'TRAUBEN IN PAPIERTÜTEN', .44, gold); } },
    { s: tSo - .05, e: bru.s, light: DUSK, cam: C(tSo, bru.s, -10.1, -9.4, 2), fx: () => { snowfall(60); if (T > tSil2) sparkle(.3, -2.5, -2.3, tSil2, .6, 10); },
      draw: t => { bgPass({ w: 'vine', bags: true, winter: true }); const op = clamp((t - tSil2 + .3) / .4, 0, 1);
        setLayer(-2.4, 0); rect(.33, -2.6, .04, 1.2); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.beginPath(); X.moveTo(-.4, -2.6); X.quadraticCurveTo(.35, -2.75, 1.4, -2.55); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke(); X.save(); X.translate(.35, -1.95); X.rotate(-op * .6); X.beginPath(); X.moveTo(-.32, -.45); X.lineTo(.32, -.45); X.lineTo(.4, .45); X.lineTo(-.4, .45); X.closePath(); X.fillStyle = '#efe6cf'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
        if (op > 0) grapeBunch(.3, -2.05, -2.41, 3.2 * op, 1);
        P(winzer, { x: -1.15, face: 1, pose: t > tSil2 ? 'cheer' : 'point', expr: 'grin', jump: t > tSil2 ? hop(t) : 0 });
        L1(tSo - .05, 'SO HALTEN SIE', .6); L2(t, tSil2, 'BIS SILVESTER!', .62, green); } },
    // rules
    { s: bru.s, e: tEtwa - .05, light: NITE, cam: C(bru.s, tEtwa, -10.4, -9.7, -2), fx: () => { if (T > t12) strikeCount(0, -2.0, -2.3, t12, tEtwa - .1); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 40 }); P(pal, { x: -1.0, face: 1, arms: eatArm(t, t12), pose: 'hold', item: 'grape', full: t > t12 + .5 ? 1 : 0 }); P(fan, { x: 1.0, face: -1, arms: eatArm(t, t12 + .2), pose: 'hold', item: 'grape', full: t > t12 + .7 ? 1 : 0 });
        L1(bru.s, 'DIE REGEL:', .66); L2(t, t12, '1 SCHLAG = 1 TRAUBE', .48, gold); } },
    { s: tEtwa - .05, e: tWer - .05, light: NITE, cam: C(tEtwa, tWer, -10.0, -9.3, 2), fx: () => { if (T > t3) flash(t3, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 40 }); bigCal(.55, -2.8, -2.3, .5, '3 SEK.', 'PRO TRAUBE', gk(t3 - .1), '#c8282e'); P(fan, { x: -.7, face: 1, arms: eatArm(t, tEtwa), pose: 'hold', item: 'grape', full: 1.25, expr: 'shock', lean: Math.sin(T * 14) * 3 }); if (t > t3) sweat(-.7, -1.75, -2.6, t3);
        L1(tEtwa - .05, 'ETWA ALLE', .62); L2(t, t3, '3 SEKUNDEN!', .7, red); } },
    { s: tWer - .05, e: btv.s, light: DARK, cam: C(tWer, btv.s, -10.3, -9.6, -2), fx: () => { fireworks(tWer, 6, .3); if (T > tGl1) confetti(tGl1 - .1, 60); },
      draw: t => { bgPass({ w: 'plaza', min: 1, crowd: 40 }); P(pal, { x: -1.0, face: 1, pose: t > tGl1 ? 'cheer' : 'wave', expr: 'grin', jump: t > tGl1 ? hop(t) : 0 }); P(fan, { x: 1.0, face: -1, pose: 'cheer', expr: 'grin', jump: t > tGl1 ? hop(t + .3) : 0 });
        L1(tWer - .05, 'WER ES SCHAFFT:', .58); L2(t, tGl1, 'EIN JAHR GLÜCK!', .62, green); } },
    // tv
    { s: btv.s, e: tUndT - .05, light: ROOM, cam: C(btv.s, tUndT, -10.4, -9.7, -2), fx: () => { if (T > tFern) sparkle(-1.05, -2.0, -2.3, tFern, .4, 7); },
      draw: t => { bgPass({ w: 'home', on: t > btv.s + .2, min: 59.5 }); bigCal(.75, -2.85, -2.3, .5, '1962', 'SEIT', gk(t1962 - .1), '#3a7ab0'); P(typ, { x: -.15, face: -1, pose: 'point', expr: 'grin' }); P(fan, { x: 1.15, face: -1, pose: 'hold', item: 'bunch', expr: 'grin' });
        L1(btv.s, 'SEIT 1962', .66); L2(t, tFern, 'LIVE IM TV', .62, skyC); } },
    { s: tUndT - .05, e: tManche - .05, light: NITE, cam: C(tUndT, tManche, -10.1, -9.4, 2), fx: () => { if (T > tTik) { hearts(-.65, -1.6, -2.3, tTik, 7); sparkle(-.6, -1.6, -2.3, tTik, .4, 6); } },
      draw: t => { bgPass({ w: 'home', on: true, min: 59.8 }); P(typ, { x: -.75, face: 1, pose: 'hold', item: 'phone', expr: 'grin' }); P(pal, { x: .95, face: -1, pose: t > tTik ? 'cheer' : 'idle', expr: 'grin', jump: t > tTik ? hop(t) : 0 });
        L1(tUndT - .05, 'JETZT AUCH AUF', .56); L2(t, tTik, 'SOCIAL MEDIA!', .62, skyC); } },
    { s: tManche - .05, e: bpo.s, light: NITE, cam: C(tManche, bpo.s, -10.3, -9.6, -2), fx: () => { if (T > tTisch) sparkle(.2, -.5, -2.3, tTisch, .4, 7); },
      draw: t => { bgPass({ w: 'home', on: true, min: 60 }); P(fan, { x: .25, face: 1, z: -2.55, h: 1.0, pose: 'hold', arms: eatArm(t, tTisch), item: 'grape', full: t > tTisch + .3 ? 1 : 0, expr: 'grin' }); table(.2, -2.75, 2.2, '#9a6a42');
        P(typ, { x: -1.35, face: 1, pose: t > tTisch ? 'point' : 'idle', expr: 'grin' }); P(pal, { x: 1.45, face: -1, pose: t > tTisch ? 'cheer' : 'idle', expr: 'grin' });
        L1(tManche - .05, 'MANCHE SOGAR', .62); L2(t, tTisch, 'UNTER DEM TISCH!', .58, gold); }, capY: 1730 },
    // payoff
    { s: bpo.s, e: tHeute - .05, light: ROOM, cam: C(bpo.s, tHeute, -10.4, -9.7, -2), fx: () => { if (T > tReich2) bubbleText(-.9, -2.75, -2.3, tReich2 - .1, 'HAHA!', .8); },
      draw: t => { bgPass({ w: 'salon' }); P(richM, { x: .95, face: -1, pose: 'hold', item: 'flute', expr: t > tReich2 ? 'worried' : 'smile' }); P(pueblo, { x: -.95, face: 1, pose: t > tSpott2 ? 'point' : 'idle', item: null, expr: 'grin', jump: t > tReich2 ? hop(t) : 0 });
        L1(bpo.s, 'BEGANN ALS SPOTT', .56); L2(t, tReich2, 'ÜBER DIE REICHEN', .58, red); } },
    { s: tHeute - .05, e: tUndN - .05, light: DARK, cam: C(tHeute, tUndN, -10.1, -9.4, 2), fx: () => { fireworks(tHeute, 6, .3); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 50 }); for (const [x, fn, s, f, d] of [[-1.3, pal, 961, 1, 0], [-.4, fan, 963, 1, .2], [.5, typ, 965, -1, .1], [1.35, pueblo, 967, -1, .3]])
          P(fn, { x, face: f, seed: s, arms: t < tBack ? eatArm(t, tHeute + d) : null, pose: t > tBack ? 'idle' : 'hold', item: t < tBack ? 'grape' : null, full: t > tBack - .2 ? 1.15 : (t > tHeute + .6 ? .8 : 0), cry: tTraen, expr: t > tTraen ? 'worried' : 'grin' });
        L1(tHeute - .05, t > tBack - .1 ? 'VOLLE BACKEN …' : 'HEUTE: DIE HALBE WELT', .5); L2(t, tTraen, '… & TRÄNEN IN DEN AUGEN', .4, skyC); } },
    { s: tUndN - .05, e: 9999, light: DARK, cam: C(tUndN, tUndN + 6, -10.3, -9.6, -2), fx: () => { fireworks(tUndN, 7, .3); if (T > tGlE) confetti(tGlE - .1, 80); },
      draw: t => { bgPass({ w: 'plaza', min: 1, crowd: 50 }); for (const [x, fn, s, f] of [[-1.2, pal, 961, 1], [-.35, pueblo, 967, 1], [.5, fan, 963, -1], [1.35, richM, 969, -1]])
          P(fn, { x, face: f, seed: s, pose: t > tGlE ? 'cheer' : 'hold', item: t > tGlE ? null : (fn === richM ? 'flute' : 'bunch'), expr: 'grin', jump: t > tGlE ? hop(t + x) : 0 });
        L1(tUndN - .05, 'UND NENNT DAS …', .58); L2(t, tGlE, 'GLÜCK!', .9, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
