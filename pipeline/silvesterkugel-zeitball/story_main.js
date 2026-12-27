// Times-Square-Silvesterkugel & Zeitball von Greenwich. Historische Personen (Ochs gest. 1935, Elektriker, Metallbauer) als generische
// Bohnenkopf-Figuren, keine lebenden Personen, keine Marken/Logos (Leuchtreklamen ohne Schrift).
// ---------- hats ----------
const _hatSK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'bowler') { rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#1e1c24', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .1 * HH, .4 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#24222c', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'captain') { X.beginPath(); X.ellipse(0, top + .12 * HH, .52 * hw, .16 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f4f4f0', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .08 * HH, .92 * hw, .14 * HH); X.fillStyle = col('#1e2a4a', 0, 0); X.fill(); X.stroke(); rect(.0, top + .2 * HH, .55 * hw, .05 * HH); X.fillStyle = '#1a1a22'; X.fill();
    ell(0, top + .14 * HH, .07 * hw, .05 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'cop') { X.beginPath(); X.ellipse(0, top + .14 * HH, .44 * hw, .4 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#22305a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .1 * HH, hw, .08 * HH); X.fill(); X.stroke(); ell(0, top - .05 * HH, .08 * hw, .09 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'ecap') { X.beginPath(); X.ellipse(0, top + .1 * HH, .5 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a4a6a', 0, 0); X.fill(); X.stroke();
    rect(0, top + .06 * HH, .62 * hw, .07 * HH); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatSK(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemSK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .1; rect(cx - .26, cy - .2, .52, .34); X.fillStyle = '#f2eee2'; X.fill(); X.stroke();
    rect(cx - .2, cy - .15, .4, .06); X.fillStyle = '#3a3440'; X.fill(); for (let i = 0; i < 3; i++) { rect(cx - .2, cy - .05 + i * .06, .4, .02); X.fillStyle = '#8a8490'; X.fill(); } return; }
  if (t === 'watch') { ell(r[0], r[1] - .06, .1, .1); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); ell(r[0], r[1] - .06, .075, .075); X.fillStyle = '#fbf7ee'; X.fill();
    X.beginPath(); X.moveTo(r[0], r[1] - .06); X.lineTo(r[0], r[1] - .12); X.moveTo(r[0], r[1] - .06); X.lineTo(r[0] + .04, r[1] - .06); X.lineWidth = .012; X.stroke(); return; }
  if (t === 'bulb') { const g = X.createRadialGradient(r[0], r[1] - .2, .02, r[0], r[1] - .2, .4); g.addColorStop(0, 'rgba(255,230,120,.8)'); g.addColorStop(1, 'rgba(255,230,120,0)'); X.fillStyle = g; X.fillRect(r[0] - .4, r[1] - .6, .8, .8);
    ell(r[0], r[1] - .2, .1, .12); X.fillStyle = '#fff2a0'; X.fill(); X.stroke(); rect(r[0] - .05, r[1] - .1, .1, .08); X.fillStyle = '#9a9aa4'; X.fill(); X.stroke(); return; }
  if (t === 'rocket') { X.save(); X.translate(r[0], r[1] - .1); X.rotate(.15); rect(-.05, -.4, .1, .32); X.fillStyle = '#d8322e'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.07, -.4); X.lineTo(0, -.52); X.lineTo(.07, -.4); X.closePath(); X.fillStyle = '#2f6fd0'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, -.08); X.lineTo(0, .4); X.strokeStyle = col('#c8a06a', 0, 0); X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'stick') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0] + .05, r[1] - .9); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke();
    const bx = r[0] + .05, by = r[1] - .9 + sbDrop * .75; ell(bx, by, .1, .1); X.fillStyle = '#ffe680'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); return; }
  return _itemSK(t, hands, h, p);
};
let sbDrop = 0;
// ---------- Figuren ----------
const ochs = o => Object.assign({ c: '#2a2a36', hat: 'bowler', must: '#4a3a2e', belt: null, shoe: '#1e1a20', seed: 731, h: 1.74, expr: 'neutral' }, o);
const palmer = o => Object.assign({ c: '#3a5a8a', hat: 'ecap', belt: '#2a2a30', shoe: '#2a1e18', seed: 733, h: 1.78, expr: 'grin' }, o);
const starr = o => Object.assign({ c: '#9a6a3a', hat: 'cap', belt: '#4a3020', shoe: '#2a1e18', seed: 735, h: 1.7, expr: 'grin' }, o);
const capt = o => Object.assign({ c: '#1e2a4a', hat: 'captain', must: '#e8e4dc', belt: null, shoe: '#1e1a20', seed: 737, h: 1.76, expr: 'neutral' }, o);
const sailor = o => Object.assign({ c: '#f2f2f2', hat: 'wool', belt: '#2a3a6a', shoe: '#1e1a20', seed: 739, h: 1.72, expr: 'smile' }, o);
const cop = o => Object.assign({ c: '#22305a', hat: 'cop', belt: '#1a1a22', shoe: '#1e1a20', seed: 741, h: 1.8, expr: 'neutral' }, o);
const lady = o => Object.assign({ c: '#9a4a6a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 743, h: 1.64, expr: 'grin' }, o);
const gent = o => Object.assign({ c: '#5a4a3a', hat: 'fedora', must: '#3a2a20', belt: null, shoe: '#2a2230', seed: 745, h: 1.76, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const nachbar = o => Object.assign({ c: '#6a8a4a', hat: 'scarf', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'neutral' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
// Kugel: lit 0..1, modern = Kristallkugel, skel = nur Gerippe (Bau), nb = Anteil leuchtender Birnen
function tball(x, y, r, o = {}) { const lit = o.lit ?? 1, nb = o.nb ?? 1; X.save(); X.translate(x, y);
  if (lit > 0) { const g = X.createRadialGradient(0, 0, r * .2, 0, 0, r * 2.6); g.addColorStop(0, o.modern ? `rgba(200,230,255,${.6 * lit})` : `rgba(255,220,120,${.6 * lit})`); g.addColorStop(1, 'rgba(255,220,120,0)'); X.fillStyle = g; X.fillRect(-r * 2.6, -r * 2.6, r * 5.2, r * 5.2); }
  ell(0, 0, r, r); if (!o.skel) { X.fillStyle = o.modern ? '#2a3a6a' : (lit > .3 ? '#5a4a3a' : '#3a3440'); X.fill(); }
  if (o.modern) { for (let i = 0; i < 46; i++) { const a = rnd(i * 3) * 2 * PI, rr = Math.sqrt(rnd(i * 7)) * r * .9, px = Math.cos(a) * rr, py = Math.sin(a) * rr, s = r * .17;
      X.beginPath(); X.moveTo(px, py - s); X.lineTo(px + s * .9, py + s * .6); X.lineTo(px - s * .9, py + s * .6); X.closePath();
      const hue = ['255,90,160', '90,200,255', '255,220,90', '160,255,170', '200,140,255'][(i + Math.floor(T * 3)) % 5]; X.fillStyle = `rgba(${hue},${.55 + .45 * Math.abs(Math.sin(T * 3 + i))})`; X.fill(); }
    const sh = X.createRadialGradient(-r * .35, -r * .4, r * .05, -r * .35, -r * .4, r * .8); sh.addColorStop(0, 'rgba(255,255,255,.75)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ell(0, 0, r, r); X.fillStyle = sh; X.fill(); }
  else { X.strokeStyle = o.skel ? col('#3a3440', 0, 0) : '#2a2228'; X.lineWidth = r * .07;
    for (const k of [-.6, 0, .6]) { X.beginPath(); X.ellipse(0, 0, r * Math.sqrt(1 - k * k * .0) * Math.abs(Math.cos(k * 1.2)), r, 0, 0, 2 * PI); X.stroke(); }
    for (const k of [-.55, 0, .55]) { X.beginPath(); X.ellipse(0, k * r, r * Math.sqrt(1 - k * k), r * .18 * Math.sqrt(1 - k * k), 0, 0, 2 * PI); X.stroke(); }
    if (o.skel) { X.strokeStyle = col('#8a5a32', 0, 0); X.lineWidth = r * .05; for (const k of [-.3, .3]) { X.beginPath(); X.ellipse(0, k * r, r * Math.sqrt(1 - k * k), r * .15, 0, 0, 2 * PI); X.stroke(); } }
    const nB = 30; for (let i = 0; i < nB; i++) { if (i / nB >= nb) continue; const a = i * 2.39996, rr = Math.sqrt((i + .5) / nB) * r * .86, px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      ell(px, py, r * .075, r * .075); X.fillStyle = lit > .3 ? `rgba(255,240,170,${.7 + .3 * Math.sin(T * 8 + i)})` : '#6a6470'; X.fill(); } }
  ell(0, 0, r, r); X.strokeStyle = PLUM; X.lineWidth = Math.max(r * .05, 2.6 / S); X.stroke(); X.restore(); }
// Times-Turm (keilförmiges Hochhaus) mit Mast; drop 0..1 = Kugelposition, lit = Fenster/Kugel an
function timesTower(x, z, s, o = {}) { setLayer(z); const w = 5 * s, h = 9 * s, lit = o.lit ?? (NIGHT > .4 ? 1 : 0), dark = o.dark || 0;
  rect(x - w / 2, -h, w, h); fillInk(col(o.modern ? '#4a5068' : '#c8b898'), 2.4, PLUM);
  rect(x - w * .38, -h - 1.6 * s, w * .76, 1.6 * s); fillInk(col(o.modern ? '#4a5068' : '#bcae8e'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w * .3, -h - 1.6 * s); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w * .3, -h - 1.6 * s); X.closePath(); fillInk(col('#6a7a8a'), 2.2, PLUM);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { const wx = x - w / 2 + .45 * s + c * .74 * s, wy = -h + .4 * s + r * .92 * s; rect(wx, wy, .4 * s, .55 * s);
    const on = lit * (1 - dark) > .3 && rnd(r * 11 + c * 3 + (o.seed || 0)) > .3; X.fillStyle = on ? `rgba(255,205,110,${.7 + .3 * NIGHT})` : col(o.modern ? '#2a3044' : '#5a6478'); X.fill(); }
  if (o.modern) { const cs = ['#ff4a8a', '#3ac8ff', '#ffd23a', '#7aff8a', '#b07aff']; for (let i = 0; i < 4; i++) { rect(x - w / 2 - .2 * s, -h + 1.2 * s + i * 1.9 * s, w + .4 * s, 1.5 * s);
      X.fillStyle = cs[(i + Math.floor(T * 1.5)) % 5]; X.globalAlpha = .9; X.fill(); X.globalAlpha = 1; ink(2.2, PLUM);
      for (let k = 0; k < 5; k++) { rect(x - w / 2 + (k * 1.05 + ((T * .8 + i) % 1)) * s, -h + 1.6 * s + i * 1.9 * s, .6 * s, .7 * s); X.fillStyle = 'rgba(255,255,255,.35)'; X.fill(); } } }
  const pTop = -h - 2.4 * s - 3.2 * s, pBot = -h - 2.4 * s - .3 * s; rect(x - .07 * s, pTop, .14 * s, pBot - pTop + .3 * s); X.fillStyle = col('#8a8f9a'); X.fill(); ink(1.6, PLUM);
  const r = (o.modern ? 1.5 : 1.1) * s, by = lerp(pTop + r * .2, pBot - r * .6, clamp(o.drop || 0, 0, 1));
  if (o.noball !== true) tball(x, by, r, { lit: o.ballLit ?? (lit * (1 - dark)), modern: o.modern });
  return [x, by]; }
function skyline(z, seed = 1) { setLayer(z); for (let i = 0; i < 16; i++) { const x = -60 + i * 8 + rnd(i + seed) * 3, h = 10 + rnd(i * 3 + seed) * 18, w = 5 + rnd(i * 5) * 3;
    rect(x - w / 2, -h, w, h); X.fillStyle = col(['#7a8098', '#6a7088', '#8a8ea4'][i % 3]); X.fill(); ink(1.6, PLUM);
    for (let k = 0; k < 12; k++) { const wx = x - w / 2 + 1 + (k % 3) * (w - 2) / 3, wy = -h + 1.5 + Math.floor(k / 3) * 3; rect(wx, wy, 1, 1.4); X.fillStyle = NIGHT > .4 && rnd(i * 7 + k) > .45 ? 'rgba(255,205,110,.8)' : col('#4a5068'); X.fill(); } } }
function nycStreet(o = {}) { sky(); skyline(140, 3); setLayer(80); for (const x of [-16, 16]) { rect(x - 4, -16, 8, 16); fillInk(col('#9a8a7a'), 2, PLUM); }
  const p = timesTower(0, 40, 1, o); lawn(30, '#6a6470'); setLayer(30); rect(-60, 0, 120, .4); X.fillStyle = col('#8a8490'); X.fill();
  if (o.crowd) bgCrowd(14, o.crowd, 5); lawn(6, '#7a7480', -60, 60); return p; }
function observatory(x, z, s, drop = 0) { setLayer(z); const w = 6 * s, h = 4 * s;
  rect(x - w / 2, -h, w, h); fillInk(col('#b0583a'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { rect(x - w / 2 + .7 * s + i * 1.4 * s, -h + .9 * s, .7 * s, 1.2 * s); X.fillStyle = col('#e8e0d0'); X.fill(); ink(1.8, PLUM); }
  for (const dx of [-w / 2, w / 2]) { rect(x + dx - .6 * s, -h - 1.6 * s, 1.2 * s, 1.6 * s); fillInk(col('#a84e34'), 2.2, PLUM); X.beginPath(); X.ellipse(x + dx, -h - 1.6 * s, .7 * s, .7 * s, 0, PI, 2 * PI); X.closePath(); fillInk(col('#4a7a7a'), 2.2, PLUM); }
  rect(x - w / 2 - .1 * s, -h - .25 * s, w + .2 * s, .25 * s); X.fillStyle = col('#e8e0d0'); X.fill(); ink(1.6, PLUM);
  const pTop = -h - 5.2 * s, pBot = -h - .3 * s; rect(x - .08 * s, pTop, .16 * s, pBot - pTop); X.fillStyle = col('#3a3440'); X.fill(); ink(1.4, PLUM);
  rect(x - .5 * s, pTop + .1 * s, 1 * s, .12 * s); X.fillStyle = col('#3a3440'); X.fill();
  const r = .75 * s, by = lerp(pTop + r + .2 * s, pBot - r - .9 * s, clamp(drop, 0, 1)); ell(x, by, r, r); fillInk(col('#e02a2a'), 2.4, PLUM);
  X.beginPath(); X.ellipse(x, by, r, r * .3, 0, 0, 2 * PI); X.strokeStyle = col('#a81a1a'); lw(2); X.stroke(); X.beginPath(); X.ellipse(x, by, r * .35, r, 0, 0, 2 * PI); X.stroke(); return [x, by]; }
function sailShip(x, z, s, c = '#7a4a2a') { setLayer(z); X.beginPath(); X.moveTo(x - 3 * s, -.6 * s); X.lineTo(x + 3.2 * s, -.6 * s); X.lineTo(x + 2.4 * s, .2 * s); X.lineTo(x - 2.4 * s, .2 * s); X.closePath(); fillInk(col(c), 2.2, PLUM);
  for (const [dx, hh] of [[-1.1, 4.2], [1.0, 3.6]]) { rect(x + dx * s - .06 * s, -.6 * s - hh * s, .12 * s, hh * s); X.fillStyle = col('#4a3020'); X.fill();
    X.beginPath(); X.moveTo(x + dx * s - .1 * s, -.6 * s - hh * s * .95); X.quadraticCurveTo(x + dx * s + 1.4 * s, -.6 * s - hh * s * .6, x + dx * s - .1 * s, -.9 * s); X.closePath(); fillInk(col('#f2ecdc'), 2, PLUM); } }
function greenwich(drop = 0) { sky(); ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(400, '#4a7ab0');
  setLayer(300); for (let i = 0; i < 6; i++) { rect(-150 + i * 55, -14, 20, 14); X.fillStyle = col('#9aa4b8'); X.fill(); }
  lawn(220, '#4a7ab0'); sailShip(-30, 180, 3.4); sailShip(34, 200, 3.0, '#5a3a2a');
  setLayer(60); X.beginPath(); X.moveTo(-80, 0); X.quadraticCurveTo(0, -16, 80, 0); X.closePath(); X.fillStyle = col('#5a9a4a'); X.fill(); ink(2.4, PLUM);
  const p = observatory(0, 42, 1.25, drop); setLayer(60); for (const tx of [-12, -9, 11, 14]) { rect(tx - .3, -6.5 - rnd(tx + 30) * 2, .6, 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(tx, -7 - rnd(tx + 30) * 2, 2.2, 1.8); X.fillStyle = col('#3a7a3a'); X.fill(); ink(1.8, PLUM); }
  lawn(14, '#6aaa52', -60, 60); return p; }
function deckWorld(drop = 0) { sky(); lawn(500, '#4a7ab0'); setLayer(260); X.beginPath(); X.moveTo(-60, 0); X.quadraticCurveTo(30, -28, 120, 0); X.closePath(); X.fillStyle = col('#5a9a4a'); X.fill();
  const p = observatory(30, 260, 1.4, drop); sailShip(-44, 320, 3.2);
  lawn(40, '#3a6aa0'); setLayer(-1.2, 0); rect(-40, -.9, 80, .9); X.fillStyle = col('#8a5a32'); X.fill(); ink(2, PLUM);
  lawn(-1.5, '#a87a4a', -40, 40, 0); for (const z of [-1.8, -2.2, -2.8]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#7a5232'); lw(2.5); X.stroke(); }
  setLayer(-1.9, 0); rect(1.9, -9, .18, 9); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); ink(2.2, PLUM); X.beginPath(); X.moveTo(1.99, -6); X.lineTo(-3, 0); X.moveTo(1.99, -6); X.lineTo(4, 0); X.strokeStyle = col('#c8b08a', 0, 0); lw(2); X.stroke(); return p; }
function workshop() { stoneRoom({ wall: '#6a5a50', wall2: '#5a4a42', win: true, wx: -2.4, floor: '#5a5258', floor2: '#4a4248' }); setLayer(8, 0);
  for (let i = 0; i < 5; i++) { rect(1.2 + i * .35, -3.2, .06, .8); X.fillStyle = col('#4a4450'); X.fill(); ink(1.4, PLUM); } rect(1.0, -3.25, 2, .08); X.fillStyle = col('#5a3a22'); X.fill(); }
function anvil(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.moveTo(-.5, -.78); X.lineTo(.55, -.78); X.quadraticCurveTo(.3, -.62, .2, -.55); X.lineTo(.25, -.3); X.lineTo(-.25, -.3); X.lineTo(-.2, -.55); X.lineTo(-.4, -.62); X.closePath();
  X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.3, -.3, .6, .3); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.stroke(); X.restore(); }
function clockFace(x, y, z, s, hh, mm, k = 1, night = false) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, 0, .6, .6); X.fillStyle = night ? '#2a3466' : '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(0, 0, .52, .52); X.strokeStyle = '#c8a030'; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.sin(a) * .42, -Math.cos(a) * .42); X.lineTo(Math.sin(a) * .48, -Math.cos(a) * .48); X.strokeStyle = night ? '#fbf7ee' : PLUM; X.lineWidth = .03; X.stroke(); }
  const ah = (hh % 12 + mm / 60) / 12 * 2 * PI, am = mm / 60 * 2 * PI; X.lineCap = 'round';
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ah) * .28, -Math.cos(ah) * .28); X.lineWidth = .06; X.strokeStyle = night ? '#ffe14d' : PLUM; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(am) * .42, -Math.cos(am) * .42); X.lineWidth = .04; X.stroke(); ell(0, 0, .05, .05); X.fillStyle = '#d8322e'; X.fill(); X.restore(); }
function blueprint(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.03);
  rect(-.9, -.75, 1.8, 1.5); X.fillStyle = '#2a5aa0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = .025; X.strokeRect(-.25, -.1, .5, .75); X.beginPath(); X.moveTo(0, -.1); X.lineTo(0, -.6); X.stroke();
  X.beginPath(); X.arc(0, -.5, .11, 0, 2 * PI); X.stroke(); X.setLineDash([.05, .04]); X.beginPath(); X.moveTo(.2, -.5); X.lineTo(.2, -.18); X.stroke(); X.setLineDash([]);
  X.beginPath(); X.moveTo(.15, -.24); X.lineTo(.2, -.16); X.lineTo(.25, -.24); X.stroke(); X.font = '800 .13px Poppins'; X.fillStyle = '#ffffff'; X.fillText('00:00', .3, -.3); X.restore(); }
function confetti(t0, n = 90) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); const cs = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a', '#ffffff', '#c87aff'];
  for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * 1.5; if (d < 0) continue; const x = (rnd(i) * W + Math.sin(d * 2 + i) * 40) % W, y = -40 + d * (160 + rnd(i * 5) * 140);
    if (y > H) continue; X.save(); X.translate(x, y); X.rotate(d * 4 + i); X.fillStyle = cs[i % 6]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
function searchLight(a) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (const [x0, ph] of [[.2, 0], [.8, 1.7]]) { const ang = -PI / 2 + Math.sin(T * .6 + ph) * .35; X.beginPath(); X.moveTo(W * x0, H * .7); X.lineTo(W * x0 + Math.cos(ang - .05) * 2200, H * .7 + Math.sin(ang - .05) * 2200); X.lineTo(W * x0 + Math.cos(ang + .05) * 2200, H * .7 + Math.sin(ang + .05) * 2200); X.closePath(); X.fillStyle = `rgba(200,210,255,${.12 * a})`; X.fill(); }
  X.restore(); }
function balcony(x, z, w = 2.4) { setLayer(z, 0); rect(x - w / 2, -1.0, w, .08); X.fillStyle = col('#3a3440', 0, 0); X.fill(); ink(2, PLUM); for (let i = 0; i <= 10; i++) { rect(x - w / 2 + i * w / 10 - .02, -1, .04, 1); X.fill(); } }
// ---------- Welten ----------
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards(o.floor || '#6a4630', o.floor2 || '#523522'); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'nyc') { nycStreet(o); return; }
  if (w === 'greenwich') { greenwich(o.drop || 0); return; }
  if (w === 'deck') { deckWorld(o.drop || 0); return; }
  if (w === 'office') { stoneRoom({ wall: '#7a6a5a', wall2: '#6a5a4a', wx: 2.4 }); setLayer(8, 0); rect(-3.6, -3.6, 1.8, 1.2); X.fillStyle = col('#f2eee2'); X.fill(); ink(2, PLUM); rect(-3.5, -3.5, 1.6, .25); X.fillStyle = col('#3a3440'); X.fill(); return; }
  if (w === 'shop') { workshop(); return; }
  if (w === 'de') { street(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bo = B('ochs'), bb = B('ban'), bw = B('why'), bp = B('palmer'), bu = B('build'), bd = B('drop'), bk = B('war'), bt = B('today'), by = B('payoff');
  const tKugel = w('Silvester-Kugel'), tWelt = w('Welt'), tFeu = w('Feuerwerk'), tVerb = w('verboten'),
    tYork = w('York'), t1904 = w('1904'), tZeit = w('Zeitungsverleger'), tOchs = w('Ochs'), tTurm = w('Turm', bo.s), tPlatz = w('Platz'), tSquare = w('Square'), tAnS = w('An', bo.s), tFeu2 = w('Feuerwerk', bo.s + 6),
    tZwei = w('zwei', bb.s), tVerbi = w('verbietet'), tOchs2 = w('Ochs', bb.s), tLeucht = w('leuchtet'), tKnallt = w('knallt'),
    tIdee = w('Idee'), tKugW = w('Kugel', bw.s), tSee = w('Seefahrt'), t1833 = w('1833'), tGreen = w('Greenwich', bw.s), t13 = w('13'), tRote = w('rote'), tMast = w('Mast', bw.s), tHin = w('hinunter', bw.s), tLeute = w('Seeleute'), tThemse = w('Themse'), tUhren = w('Uhren'),
    tChef = w('Chefelektriker'), tZk = w('Zeitkugel'), tPlan = w('Plan'), tTurmP = w('Turm', bp.s), tNur = w('Nur', bp.s), tMittags = w('mittags'), tMitter = w('Mitternacht'),
    tMetall = w('Metallbauer'), tAus = w('Aus', bu.s), tHolz = w('Holz'), tEin = w('eineinhalb'), t320 = w('320'), tHundert = w('hundert'), tGlueh = w('Glühbirnen'),
    t1907 = w('1907'), tRutscht = w('rutscht'), tMastD = w('Mast', bd.s), tMenge = w('Menge'), tJubelt = w('jubelt'), tHurra = w('Hurra'), t1908 = w('1908'),
    t1942 = w('1942'), t1943 = w('1943'), tDunkel = w('dunkel', bk.s), tVerd = w('Verdunkelung'), tKrieg = w('Krieg'),
    tSechs = w('sechs'), tTonnen = w('Tonnen'), tKrist = w('Kristalle'), tUnd2 = w('Und', bt.s + 2), tOrig = w('Original'), tFaellt = w('Fällt', bt.s), tTag = w('Tag', bt.s + 3),
    tBoell = w('Böllerverbot'), tGestr = w('gestritten'), tEinf = w('Einfach'), tFallen = w('fallen', by.s), tHat = w('Hat', by.s), tGekl = w('geklappt');
  KICKS = [[tKugel, 10], [tFeu, 10], [tVerb, 16], [t1904, 10], [tOchs, 8], [tSquare, 12], [tFeu2, 14], [tVerbi, 16], [tKnallt, 12], [tSee, 12], [t1833, 10], [t13, 10], [tHin, 12], [tUhren, 10],
    [tZk, 10], [tPlan, 8], [tMitter, 14], [tMetall, 8], [tHolz, 8], [t320, 14], [tGlueh, 12], [t1907, 10], [tRutscht, 10], [tHurra, 16], [t1908, 12], [t1942, 10], [tDunkel, 14], [tKrieg, 12],
    [tSechs, 12], [tTonnen, 14], [tKrist, 10], [tOrig, 10], [tFaellt, 12], [tBoell, 12], [tGestr, 14], [tEinf, 10], [tFallen, 12], [tGekl, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tVerb - .05, b: tVerb + .7, amp: 1.8 }, { a: tFeu2, b: tFeu2 + 1.2, amp: 1.4 }, { a: tVerbi - .05, b: tVerbi + .7, amp: 2.0 }, { a: tMitter - .05, b: tMitter + .6, amp: 1.4 },
    { a: t320 - .05, b: t320 + .6, amp: 1.6 }, { a: tHurra - .05, b: tHurra + 1.0, amp: 1.8 }, { a: tDunkel - .05, b: tDunkel + .6, amp: 1.5 }, { a: tTonnen - .05, b: tTonnen + .6, amp: 1.8 }, { a: tGestr - .1, b: tGestr + .8, amp: 2.0 }];
  DANGER = [tVerb, tVerbi, tKrieg, tGestr];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', sea = '#7ad0ff';
  const crowd1907 = (t, cheer, z = -2.9) => { for (const [x, fn, s] of [[-1.55, gent, 901], [-.5, lady, 903], [.55, gent, 905], [1.55, lady, 907]]) P(fn, { x, z: z - (s % 4) * .05, face: x < 0 ? 1 : -1, seed: s, c: ['#5a4a3a', '#7a3a5a', '#3a4a5a', '#4a6a5a'][(s - 901) / 2], pose: cheer ? (s % 4 ? 'cheer' : 'wave') : 'idle', expr: cheer ? 'grin' : 'smile', jump: cheer ? hop(t + s) : 0, hatLift: cheer && s % 4 === 1 ? .12 + .1 * Math.abs(Math.sin(t * 5)) : 0 }); };
  SHOTS = [
    // hook
    { s: 0, e: tFeu - .05, light: NITE, cam: C(0, tFeu, -10.4, -9.7, -2), fx: () => { confetti(.2, 70); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .15, crowd: 60 }); P(typ, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(fan, { x: 1.2, face: -1, pose: 'cheer', expr: 'grin', jump: hop(t) });
        L1(-1, 'DIE BERÜHMTESTE', .54); L2(t, tKugel, 'SILVESTERKUGEL', .58, gold); } },
    { s: tFeu - .05, e: bo.s, light: DARK, cam: C(tFeu, bo.s, -10.1, -9.4, 2), fx: () => { fireworks(tFeu - .4, 4, .3); if (T > tVerb) flash(tVerb, .5, '255,80,80'); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .15 }); banSign(0, -2.4, -2.3, 1.0, gk(tVerb - .2)); const sh = t > tVerb; P(typ, { x: -1.25, face: 1, pose: sh ? 'shock' : 'hold', item: sh ? null : 'rocket', expr: sh ? 'shock' : 'grin' }); P(fan, { x: 1.25, face: -1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'smile' });
        L1(tFeu - .05, 'GIBT ES NUR WEGEN', .5); L2(t, tVerb, 'FEUERWERKSVERBOT!', .5, red); } },
    // ochs
    { s: bo.s, e: tZeit - .05, light: DAY, cam: C(bo.s, tZeit, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); for (const [x, fn, s, f] of [[-1.3, gent, 911, 1], [1.2, lady, 913, -1]]) P(fn, { x: x + (t - bo.s) * .25 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(bo.s, 'NEW YORK', .66); L2(t, t1904, '1904', .7, gold); } },
    { s: tZeit - .05, e: tPlatz - .05, light: DAY, cam: C(tZeit, tPlatz, -10.1, -9.5, 2), fx: () => { if (T > tTurm) sparkle(.3, -2.6, -2.3, tTurm, .5, 7); },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); P(ochs, { x: -.75, face: 1, pose: t > tTurm ? 'point' : 'hold', item: t > tTurm ? null : 'paper', expr: 'grin' }); P(gent, { x: 1.2, face: -1, seed: 915, pose: 'idle', expr: 'smile', c: '#4a5a6a' });
        L1(tZeit - .05, 'VERLEGER ADOLPH OCHS', .44); L2(t, tTurm, 'ZIEHT IN EINEN TURM', .48, gold); } },
    { s: tPlatz - .05, e: tAnS - .05, light: DAY, cam: C(tPlatz, tAnS, -10.3, -9.6, -2), fx: () => { if (T > tSquare) sparkle(.0, -2.2, -2.3, tSquare, .6, 9); },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); const k = gk(tSquare - .35); if (k > 0) { setLayer(-2.35, 0); X.save(); X.translate(0, -1.2 * (1 - k) * 0); signpost(0, -2.35, 'TIMES SQUARE'); X.restore(); }
        P(ochs, { x: -1.15, face: 1, pose: t > tSquare ? 'cheer' : 'point', expr: 'grin', jump: t > tSquare ? hop(t) : 0 }); P(lady, { x: 1.2, face: -1, seed: 917, pose: t > tSquare ? 'wave' : 'idle', expr: 'grin' });
        L1(tPlatz - .05, 'DER PLATZ HEISST JETZT', .44); L2(t, tSquare, 'TIMES SQUARE', .6, gold); } },
    { s: tAnS - .05, e: bb.s, light: DARK, cam: C(tAnS, bb.s, -10.1, -9.5, 2), fx: () => { fireworks(tFeu2 - .3, 7, .3); if (T > tFeu2) flash(tFeu2, .35, '255,220,160'); },
      draw: t => { bgPass({ w: 'nyc', noball: true, crowd: 50 }); P(ochs, { x: -.6, face: 1, pose: t > tFeu2 ? 'cheer' : 'wave', expr: 'grin', jump: t > tFeu2 ? hop(t) : 0 }); P(lady, { x: .75, face: -1, seed: 919, pose: 'cheer', expr: 'grin' });
        L1(tAnS - .05, 'SILVESTER 1904', .5); L2(t, tFeu2, 'GROSSES FEUERWERK!', .5, gold); } },
    // ban
    { s: bb.s, e: tOchs2 - .05, light: DUSK, cam: C(bb.s, tOchs2, -10.4, -9.7, -2), fx: () => { if (T > tVerbi) flash(tVerbi, .45, '255,80,80'); },
      draw: t => { bgPass({ w: 'nyc', noball: true }); banSign(.1, -2.3, -2.3, .9, gk(tVerbi - .2)); P(cop, { x: 1.2, face: -1, pose: t > tVerbi ? 'point' : 'idle', expr: 'neutral' }); P(ochs, { x: -1.2, face: 1, pose: t > tVerbi ? 'shock' : 'idle', expr: t > tVerbi ? 'shock' : 'smile', hatLift: t > tVerbi ? .12 : 0 });
        L1(bb.s, '2 JAHRE SPÄTER:', .54); L2(t, tVerbi, 'FEUERWERK VERBOTEN!', .48, red); } },
    { s: tOchs2 - .05, e: bw.s, light: ROOM, cam: C(tOchs2, bw.s, -10.1, -9.5, 2), fx: () => { if (T > tKnallt) { sparkle(.5, -2.9, -2.3, tKnallt, .5, 8); } },
      draw: t => { bgPass({ w: 'office' }); P(ochs, { x: -.85, face: 1, pose: t > tKnallt ? 'point' : 'idle', expr: t > tLeucht ? 'grin' : 'worried', lean: Math.sin(T * 3) * 3 });
        thought(.55, -2.75, -2.3, tLeucht - .3, .9, () => { X.save(); X.scale(1.4, 1.4); ell(0, -.03, .14, .16); X.fillStyle = '#fff2a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); rect(-.06, .12, .12, .08); X.fillStyle = '#9a9aa4'; X.fill(); X.stroke();
          if (T > tKnallt - .1) { X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#d02a2a'; X.fillText('KEIN BUMM', 0, -.24); } X.restore(); });
        L1(tOchs2 - .05, 'ETWAS, DAS LEUCHTET …', .46); L2(t, tKnallt, '… ABER NICHT KNALLT', .46, gold); } },
    // why
    { s: bw.s, e: tSee - .05, light: ROOM, cam: C(bw.s, tSee, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'office' }); P(ochs, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(palmer, { x: 1.1, face: -1, pose: 'idle', expr: 'neutral' });
        L1(bw.s, 'WEISST DU, WOHER …', .5); L2(t, tKugW, '… DIE KUGEL KOMMT?', .48, gold); } },
    { s: tSee - .05, e: t1833 - .05, light: DAY, cam: C(tSee, t1833, -10.1, -9.5, 2), fx: () => { sparkle(0, -2.8, -2.3, tSee, .5, 7); },
      draw: t => { bgPass({ w: 'deck', drop: 0 }); P(capt, { x: -.9, face: 1, pose: 'point', expr: 'grin' }); P(sailor, { x: 1.0, face: -1, pose: 'wave', expr: 'grin' });
        L1(tSee - .05, 'VON DER …', .58); L2(t, tSee, 'SEEFAHRT!', .7, sea); } },
    { s: t1833 - .05, e: tLeute - .05, light: DAY, cam: C(t1833, tLeute, -10.4, -9.6, -2), fx: () => { if (T > tHin) puff(.0, -2.3, tHin, .4, -2.6); },
      draw: t => { const dr = clamp((t - tMast) / .5, 0, 1); bgPass({ w: 'greenwich', drop: sst(dr) }); clockFace(-1.0, -2.75, -2.3, .7, 12 + (t > t13 ? 1 : 0), t > t13 ? 0 : 55 + 5 * clamp((t - t1833) / 2.5, 0, 1), gk(t13 - .3));
        P(capt, { x: 1.15, face: -1, pose: t > tHin ? 'point' : 'hold', item: t > tHin ? null : 'watch', expr: t > tHin ? 'grin' : 'neutral' });
        L1(t1833 - .05, 'GREENWICH, SEIT 1833', .44); L2(t, t13, 'TÄGLICH 13 UHR', .54, red); } },
    { s: tLeute - .05, e: bp.s, light: DAY, cam: C(tLeute, bp.s, -10.1, -9.5, 2), fx: () => { if (T > tUhren) sparkle(-.6, -1.3, -2.3, tUhren, .4, 6); },
      draw: t => { bgPass({ w: 'deck', drop: sst(clamp((t - tLeute - .4) / .6, 0, 1)) }); P(capt, { x: -.7, face: 1, pose: 'hold', item: 'watch', expr: t > tUhren ? 'grin' : 'neutral' }); P(sailor, { x: .7, face: -1, seed: 751, pose: 'hold', item: 'watch', expr: 'smile' });
        L1(tLeute - .05, 'SEELEUTE AUF DER THEMSE', .42); L2(t, tUhren, 'STELLEN IHRE UHREN', .5, sea); } },
    // palmer
    { s: bp.s, e: tPlan - .05, light: ROOM, cam: C(bp.s, tPlan, -10.4, -9.7, -2), fx: () => { if (T > tZk) sparkle(.55, -2.8, -2.3, tZk, .5, 7); },
      draw: t => { bgPass({ w: 'office' }); P(palmer, { x: -.9, face: 1, pose: 'hold', item: 'bulb', expr: 'grin' });
        thought(.6, -2.8, -2.3, tZk - .2, .9, () => { X.save(); rect(-.02, -.4, .04, .7); X.fillStyle = '#3a3440'; X.fill(); const d = clamp((T - tZk) / .8, 0, 1); ell(0, -.25 + d * .35, .14, .14); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); });
        L1(bp.s, 'DER CHEFELEKTRIKER', .48); L2(t, tZk, 'KENNT DIE ZEITKUGEL', .48, gold); } },
    { s: tPlan - .05, e: tNur - .05, light: ROOM, cam: C(tPlan, tNur, -10.1, -9.5, 2), fx: () => { if (T > tTurmP) sparkle(.1, -2.7, -2.3, tTurmP, .5, 7); },
      draw: t => { bgPass({ w: 'office' }); blueprint(.1, -2.7, -2.4, .85, gk(tPlan - .2)); P(palmer, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(ochs, { x: 1.25, face: -1, pose: t > tTurmP ? 'cheer' : 'idle', expr: t > tTurmP ? 'grin' : 'neutral' });
        L1(tPlan - .05, 'SEIN PLAN:', .6); L2(t, tTurmP, 'KUGEL AUF DEN TURM', .5, gold); } },
    { s: tNur - .05, e: bu.s, light: t => T < tMitter - .1 ? { gold: .1 } : { gold: .05, night: .9 }, cam: C(tNur, bu.s, -10.3, -9.6, -2), fx: () => { if (T > tMitter) sparkle(.6, -2.6, -2.3, tMitter, .6, 9); },
      draw: t => { bgPass({ w: 'nyc', drop: 0 }); const m = t > tMitter - .1; clockFace(-.6, -2.7, -2.3, .75, 12, 0, gk(tMittags - .2), m); if (!m && t > tMittags) cross(-.6, -2.7, -2.25, .5, clamp((t - tMittags - .2) / .3, 0, 1));
        P(palmer, { x: 1.15, face: -1, pose: m ? 'cheer' : 'point', expr: 'grin' });
        L1(tNur - .05, 'NICHT MITTAGS …', .54); L2(t, tMitter, 'UM MITTERNACHT!', .56, gold); } },
    // build
    { s: bu.s, e: tAus - .05, light: WARM, cam: C(bu.s, tAus, -10.4, -9.7, -2), fx: () => { for (let i = 0; i < 4; i++) embers(.25, -1.0, -2.3, bu.s + .3 + i * .7, .5); },
      draw: t => { bgPass({ w: 'shop' }); anvil(.3, -2.4, .9); P(starr, { x: -.55, face: 1, pose: 'hold', item: 'hammer', expr: 'grin', lean: Math.sin(T * 8) * 4 });
        L1(bu.s, 'EIN JUNGER', .6); L2(t, tMetall, 'METALLBAUER', .64, gold); } },
    { s: tAus - .05, e: t320 - .05, light: WARM, cam: C(tAus, t320, -10.1, -9.5, 2), fx: () => { if (T > tEin) sparkle(.45, -2.3, -2.3, tEin, .5, 6); },
      draw: t => { bgPass({ w: 'shop' }); setLayer(-2.35, 0); tball(.45, -1.55, .76, { lit: 0, skel: true, nb: 0 }); if (t > tEin) { setLayer(-2.3, 0); X.beginPath(); X.moveTo(-.31, -2.5); X.lineTo(1.21, -2.5); X.moveTo(-.31, -2.6); X.lineTo(-.31, -2.4); X.moveTo(1.21, -2.6); X.lineTo(1.21, -2.4); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); label(.45, -2.65, -2.3, tEin, '1,5 M', .3); }
        P(starr, { x: -1.2, face: 1, pose: 'point', expr: 'grin' });
        L1(tAus - .05, 'EISEN + HOLZ', .6); L2(t, tEin, 'EINEINHALB METER', .52, gold); } },
    { s: t320 - .05, e: bd.s, light: ROOM, cam: C(t320, bd.s, -10.3, -9.6, -2), fx: () => { if (T > tGlueh) sparkle(.45, -1.6, -2.3, tGlueh, .7, 10); },
      draw: t => { bgPass({ w: 'shop' }); const nb = clamp((t - tHundert + .2) / 1.0, 0, 1); setLayer(-2.35, 0); tball(.45, -1.6, .76, { lit: nb > .05 ? .4 + .6 * nb : 0, nb });
        bigCal(-.85, -2.95, -2.3, .6, '320 KG', 'GEWICHT', gk(t320 - .1), '#8a4ab0'); P(starr, { x: -1.25, face: 1, pose: t > tGlueh ? 'cheer' : 'idle', expr: 'grin', jump: t > tGlueh ? hop(t) : 0 });
        L1(t320 - .05, 'RUND 320 KILO', .54); L2(t, tHundert, '100 GLÜHBIRNEN', .54, gold); } },
    // drop
    { s: bd.s, e: tMenge - .05, light: DARK, cam: C(bd.s, tMenge, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', drop: sst(clamp((t - tRutscht) / 1.6, 0, 1)), crowd: 70 }); crowd1907(t, false);
        L1(bd.s, 'SILVESTER 1907', .54); L2(t, tRutscht, 'DIE KUGEL FÄLLT!', .56, gold); } },
    { s: tMenge - .05, e: bk.s, light: DARK, cam: C(tMenge, bk.s, -10.1, -9.4, 2), fx: () => { if (T > tHurra) { flash(tHurra, .35, '255,230,160'); sparkle(0, -3.0, -2.3, tHurra, .9, 12); } },
      draw: t => { bgPass({ w: 'nyc', drop: 1, crowd: 70 }); crowd1907(t, t > tJubelt - .1);
        L1(tMenge - .05, 'DIE MENGE JUBELT:', .5); L2(t, tHurra, 'HURRA FÜR 1908!', .56, gold); } },
    // war
    { s: bk.s, e: tVerd - .05, light: DARK, cam: C(bk.s, tVerd, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', drop: 0, dark: 1, ballLit: 0 }); bigCal(-.75, -2.85, -2.3, .55, '1942', 'JAHR', gk(t1942 - .1), '#5a4a6a', -.06); bigCal(.75, -2.85, -2.3, .55, '1943', 'JAHR', gk(t1943 - .1), '#5a4a6a', .05);
        P(gent, { x: -1.2, face: 1, seed: 921, c: '#3a3a4a', pose: 'idle', expr: 'worried' }); P(lady, { x: 1.2, face: -1, seed: 923, c: '#4a3a4a', pose: t > tDunkel ? 'shock' : 'idle', expr: 'worried' });
        L1(bk.s, '1942 UND 1943', .54); L2(t, tDunkel, 'DER TURM BLEIBT DUNKEL', .44, '#c8c4d8'); } },
    { s: tVerd - .05, e: bt.s, light: DARK, cam: C(tVerd, bt.s, -10.1, -9.5, 2), fx: () => { searchLight(clamp((T - tVerd) / .6, 0, 1)); },
      draw: t => { bgPass({ w: 'nyc', drop: 0, dark: 1, ballLit: 0, crowd: 40 }); crowd1907(t, false);
        L1(tVerd - .05, 'VERDUNKELUNG', .58); L2(t, tKrieg, 'IM KRIEG', .64, red); } },
    // today
    { s: bt.s, e: tUnd2 - .05, light: NITE, cam: C(bt.s, tUnd2, -10.4, -9.7, -2), fx: () => { confetti(tKrist - .3, 90); if (T > tTonnen) sparkle(0, -2.5, -2.3, tTonnen, .7, 10); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .1, crowd: 70 }); setLayer(-2.4, 0); tball(0, -2.3, .7 * gk(tHeute()), { modern: true }); P(typ, { x: -1.25, face: 1, pose: t > tTonnen ? 'shock' : 'point', expr: t > tTonnen ? 'shock' : 'grin' }); P(fan, { x: 1.25, face: -1, pose: 'cheer', expr: 'grin', jump: hop(t) });
        L1(bt.s, 'HEUTE: FAST 6 TONNEN', .46); L2(t, tKrist, 'VOLLER KRISTALLE', .54, sea); } },
    { s: tUnd2 - .05, e: by.s, light: DAY, cam: C(tUnd2, by.s, -10.1, -9.5, 2), fx: () => { if (T > tFaellt + .3) puff(0, -2.3, tFaellt + .3, .4, -2.6); },
      draw: t => { bgPass({ w: 'greenwich', drop: sst(clamp((t - tFaellt) / .5, 0, 1)) }); P(capt, { x: -1.15, face: 1, pose: 'point', expr: 'grin' }); P(lady, { x: 1.2, face: -1, seed: 925, c: '#4a6a8a', pose: t > tFaellt ? 'wave' : 'idle', expr: 'smile' });
        L1(tUnd2 - .05, 'UND DAS ORIGINAL?', .52); L2(t, tFaellt, 'FÄLLT JEDEN TAG!', .54, red); } },
    // payoff
    { s: by.s, e: tEinf - .05, light: DUSK, cam: C(by.s, tEinf, -10.4, -9.7, -2), fx: () => { if (T > tGestr) { sweat(-.9, -2.1, -2.3, tGestr); flash(tGestr, .3, '255,80,80'); } },
      draw: t => { bgPass({ w: 'de' }); const g = t > tGestr - .2; P(typ, { x: -1.0, face: 1, pose: 'hold', item: 'rocket', expr: g ? 'shock' : 'grin', lean: g ? Math.sin(T * 14) * 5 : 0 }); P(nachbar, { x: 1.0, face: -1, pose: g ? 'point' : 'idle', expr: g ? 'shock' : 'worried', lean: g ? Math.sin(T * 13 + 1) * 5 : 0 });
        if (t > tBoell) banSign(.0, -3.5, -2.35, .45, gk(tBoell - .1));
        L1(by.s, 'BÖLLERVERBOT?', .58); L2(t, tGestr, 'STREIT!', .74, red); } },
    { s: tEinf - .05, e: 9999, light: DARK, cam: C(tEinf, tEinf + 6, -10.3, -9.6, 2), fx: () => { if (T > tFallen + .8) sparkle(.15, -.6, -2.3, tFallen + .8, .5, 9); if (T > tGekl) confetti(tGekl - .1, 60); },
      draw: t => { bgPass({ w: 'de' }); sbDrop = sst(clamp((t - tFallen) / .8, 0, 1)); P(typ, { x: -1.15, face: 1, pose: t > tHat ? 'cheer' : 'idle', expr: 'grin', jump: t > tHat ? hop(t) : 0 }); { setLayer(-2.4, 0); rect(.12, -2.7, .07, 2.7); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); ink(2, PLUM); const gy = lerp(-2.55, -.45, sbDrop); X.save(); X.translate(0, 0); tball(.155, gy, .26, { lit: 1 }); X.restore(); }
        P(nachbar, { x: 1.05, face: -1, pose: t > tFallen ? 'cheer' : 'point', expr: 'grin', jump: t > tHat ? hop(t + .4) : 0 });
        L1(tEinf - .05, 'EINFACH KUGEL FALLEN LASSEN', .42); L2(t, tHat, 'HAT SCHON MAL GEKLAPPT!', .44, gold); } },
  ];
  function tHeute() { return bt.s - .2; }
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
