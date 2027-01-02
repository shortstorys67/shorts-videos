// ===== lib: aus krippe-greccio =====
// ---------- hats ----------
const _hatK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tonsure') { // Mönch: Haarkranz + Kapuze im Nacken
    X.beginPath(); X.ellipse(0, top + .3 * HH, .53 * hw, .3 * HH, 0, PI * 1.02, PI * 1.98); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .1 * hw; X.stroke();
    X.beginPath(); X.moveTo(-.52 * hw, top + .55 * HH); X.quadraticCurveTo(-.62 * hw, top + 1.0 * HH, -.3 * hw, top + 1.12 * HH); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); return; }
  if (t === 'beret') { // Adliger 1223
    X.beginPath(); X.ellipse(.06 * hw, top + .08 * HH, .6 * hw, .22 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#8a2030', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.3 * hw, top - .05 * HH); X.quadraticCurveTo(.7 * hw, top - .6 * HH, .45 * hw, top - .75 * HH); X.strokeStyle = col('#f2e6c0', 0, 0); X.lineWidth = .07 * hw; X.stroke(); X.restore(); return; }
  if (t === 'hood') { // Bauer/Hirte mit Kapuze
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col(f === 1 ? '#7a6a4a' : f, 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'veil') { // Frau 1223
    X.beginPath(); X.moveTo(-.6 * hw, top + .9 * HH); X.quadraticCurveTo(-.62 * hw, top - .15 * HH, 0, top - .12 * HH); X.quadraticCurveTo(.62 * hw, top - .15 * HH, .6 * hw, top + .9 * HH);
    X.lineTo(.48 * hw, top + .9 * HH); X.quadraticCurveTo(.5 * hw, top + .1 * HH, 0, top + .08 * HH); X.quadraticCurveTo(-.5 * hw, top + .1 * HH, -.48 * hw, top + .9 * HH); X.closePath(); X.fillStyle = col('#d8cfb8', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'prophet') { // Kapuze + Bart
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col('#6a5a7a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.1 * hw, top + .78 * HH); X.quadraticCurveTo(.05 * hw, top + 1.45 * HH, .26 * hw, top + 1.4 * HH); X.quadraticCurveTo(.38 * hw, top + 1.05 * HH, .36 * hw, top + .78 * HH); X.closePath();
    X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'tricorn') { // Beamter 1782 mit Perücke
    for (const s of [-1, 1]) { ell(s * .5 * hw, top + .5 * HH, .12 * hw, .1 * HH); X.fillStyle = '#f2f0ea'; X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.72 * hw, top + .12 * HH); X.quadraticCurveTo(-.5 * hw, top - .42 * HH, 0, top - .3 * HH); X.quadraticCurveTo(.5 * hw, top - .42 * HH, .72 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .02 * HH, -.72 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#24222c', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.68 * hw, top + .1 * HH); X.quadraticCurveTo(0, -.0 * HH + top, .68 * hw, top + .1 * HH); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .04 * hw; X.stroke(); X.restore(); return; }
  X.restore(); return _hatK(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'torch') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.02, .25); X.lineTo(.04, -.45); X.strokeStyle = col('#6a4428', 0, 0); X.lineWidth = .06; X.stroke();
    const fl = 1 + .15 * Math.sin(T * 17 + (p.seed || 0)); X.beginPath(); X.moveTo(-.06, -.45); X.quadraticCurveTo(-.08, -.6 * fl, .05, -.78 * fl); X.quadraticCurveTo(.14, -.58 * fl, .13, -.45); X.closePath(); X.fillStyle = '#ffb02a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    ell(.04, -.52, .04, .07); X.fillStyle = '#fff2b0'; X.fill(); X.restore(); return; }
  if (t === 'scroll') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; X.save(); X.translate(cx, cy); rect(-.26, -.34, .52, .5); X.fillStyle = '#f2e6c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    for (const yy of [-.34, .16]) { rect(-.29, yy - .03, .58, .06); X.fillStyle = '#d8c090'; X.fill(); X.stroke(); }
    X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.18, -.24 + i * .07); X.lineTo(.18 - (i % 2) * .08, -.24 + i * .07); } X.strokeStyle = 'rgba(60,40,30,.7)'; X.lineWidth = .015; X.stroke();
    ell(.12, .06, .05, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  if (t === 'cribc') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) + .02; X.save(); X.translate(cx, cy); miniCribShape(.62); X.restore(); return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .05, r[1] - .12); X.beginPath(); X.moveTo(0, .12); X.lineTo(.08, -.02); X.strokeStyle = col('#4a3020', 0, 0); X.lineWidth = .04; X.stroke(); ell(.13, -.1, .1, .1); X.fillStyle = 'rgba(200,230,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); X.restore(); return; }
  if (t === 'book') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; X.save(); X.translate(cx, cy); X.rotate(p.flip ? PI : 0); rect(-.22, -.15, .44, .3); X.fillStyle = col('#7a2a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    rect(-.2, -.13, .4, .26); X.fillStyle = '#f4ecd6'; X.fill(); X.beginPath(); X.moveTo(0, -.13); X.lineTo(0, .13); X.stroke(); X.restore(); return; }
  return _itemK(t, hands, h, p);
};
// ---------- characters ----------
function openBook(x, y, z, s, k, head, cross_ = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.62, -.34); X.quadraticCurveTo(-.3, -.42, 0, -.34); X.quadraticCurveTo(.3, -.42, .62, -.34); X.lineTo(.62, .36); X.quadraticCurveTo(.3, .3, 0, .38); X.quadraticCurveTo(-.3, .3, -.62, .36); X.closePath(); X.fillStyle = '#7a2a2a'; X.fill(); X.stroke();
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(d * .3, -.38, d * .58, -.3); X.lineTo(d * .58, .32); X.quadraticCurveTo(d * .3, .26, 0, .34); X.closePath(); X.fillStyle = '#f6eed8'; X.fill(); X.stroke(); }
  X.font = '800 .08px Poppins'; X.textAlign = 'center'; X.fillStyle = '#8a2a2a'; X.fillText(head, -.29, -.2);
  X.beginPath(); for (let i = 0; i < 7; i++) for (const d of [-1, 1]) { if (d < 0 && i === 0) continue; X.moveTo(d * .08 + (d < 0 ? -.44 : 0), -.18 + i * .065); X.lineTo(d * .08 + (d < 0 ? -.44 : 0) + .36 - (i % 3 === 2 ? .12 : 0), -.18 + i * .065); }
  X.strokeStyle = 'rgba(50,40,40,.55)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function scrollBig(x, y, z, s, k, head) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.5, -.4, 1, .8); X.fillStyle = '#f2e6c4'; X.fill(); X.stroke();
  for (const yy of [-.4, .4]) { rect(-.56, yy - .05, 1.12, .1); X.fillStyle = '#c8a070'; X.fill(); X.stroke(); }
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a2a2a'; X.fillText(head, 0, -.22);
  X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.38, -.1 + i * .08); X.lineTo(.38 - (i % 2) * .15, -.1 + i * .08); } X.strokeStyle = 'rgba(60,40,30,.6)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function decree(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.45, -.6, .9, 1.2); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2a3a'; X.fillText('VERORDNUNG', 0, -.42);
  X.beginPath(); for (let i = 0; i < 7; i++) { X.moveTo(-.33, -.28 + i * .09); X.lineTo(.33 - (i % 3) * .1, -.28 + i * .09); } X.strokeStyle = 'rgba(40,40,60,.6)'; X.lineWidth = .016; X.stroke();
  ell(.22, .45, .1, .1); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); X.restore(); X.textAlign = 'left'; }
function candle(x, y, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.04, -.25, .08, .25); X.fillStyle = '#f4ecd6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const f = 1 + .12 * Math.sin(T * 15 + x * 9); X.beginPath(); X.moveTo(-.03, -.27); X.quadraticCurveTo(0, -.27 - .14 * f, .03, -.27); X.closePath(); X.fillStyle = '#ffc040'; X.fill(); X.restore(); }

function church(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2e2a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.bare ? '#bab0a0' : '#d8c49a'); X.fill();
  for (let i = -3; i <= 3; i++) { const ax = i * 3.4; rect(ax - 1.0, -6, 2.0, 6); X.fillStyle = col('#6a5440'); X.fill(); X.beginPath(); X.ellipse(ax, -6, 1.0, 1.1, 0, PI, 2 * PI); X.fill(); ink(2.4, PLUM);
    rect(ax - .75, -5.6, 1.5, 3.4); X.fillStyle = col(o.bare ? '#7a8aa8' : '#e8b85a'); X.fill(); ink(2, PLUM); X.beginPath(); X.moveTo(ax, -5.6); X.lineTo(ax, -2.2); X.moveTo(ax - .75, -3.9); X.lineTo(ax + .75, -3.9); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke();
    rect(ax + 1.3, -7.5, .8, 7.5); X.fillStyle = col('#c8b48a'); X.fill(); ink(2.2, PLUM); }
  lawn(8, '#8a7a6a', -40, 40); for (const z of [7, 5.5, 4, 2.5, 1, -.5, -2, -3.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6a5a4a'); lw(2.5); X.stroke(); }
  if (!o.bare) warmGlow(.35, .5, .45); }
function hearth(x, z) { setLayer(z, 0); rect(x - 1.1, -1.6, 2.2, 1.6); fillInk(col('#8a6a5a'), 2.4, PLUM); rect(x - .7, -1.1, 1.4, 1.1); X.fillStyle = '#2a1a14'; X.fill(); ink(2, PLUM); flames(x, -.05, z - .01, .5); }
function flames(x, y, z, s) { setLayer(z, 0); for (let i = 0; i < 7; i++) { const fx = x + (rnd(i * 3) - .5) * s * 1.2, h = s * (.4 + rnd(i * 5) * .5) * (.8 + .3 * Math.sin(T * 14 + i));
  X.beginPath(); X.moveTo(fx - .1 * s, y); X.quadraticCurveTo(fx - .08 * s, y - h * .6, fx, y - h); X.quadraticCurveTo(fx + .08 * s, y - h * .6, fx + .1 * s, y); X.closePath(); X.fillStyle = i % 2 ? '#ffb02a' : '#ff6a2a'; X.fill(); } }
// ===== lib: aus nikolaus-bari =====
function boneShape(x, y, L, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); const r = L * .14;
  X.beginPath(); X.rect(-L / 2, -r * .5, L, r); X.fillStyle = '#f4eedc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ell(sx * L / 2, sy * r * .55, r * .7, r * .7); X.fillStyle = '#f4eedc'; X.fill(); X.stroke(); }
  rect(-L / 2 + r * .2, -r * .45, L - r * .4, r * .9); X.fillStyle = '#f4eedc'; X.fill(); X.restore(); }
function sarcophagus(x, z, s, open = 0, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  ell(0, 0, 1.05, .07); X.fillStyle = 'rgba(20,15,35,.35)'; X.fill();
  rect(-.95, -.8, 1.9, .8); fillInk(col(o.c || '#c8bca4'), 3, PLUM);
  rect(-.8, -.66, 1.6, .5); X.strokeStyle = col('#a89a80'); lw(3); X.stroke();
  X.beginPath(); X.moveTo(0, -.62); X.lineTo(0, -.22); X.moveTo(-.14, -.48); X.lineTo(.14, -.48); X.strokeStyle = col('#8a7a60'); lw(4); X.stroke();
  if (open > 0 && !o.empty) { for (let i = 0; i < 5; i++) { X.save(); boneShape(-.55 + i * .27, -.84 - (i % 2) * .04, .3, (rnd(i * 3) - .5) * .8); X.restore(); }
    X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -.9, .05, 0, -.9, 1.1); g.addColorStop(0, `rgba(255,220,140,${.5 * open})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-1.2, -2, 2.4, 1.6); X.restore(); }
  const lx = open * 1.1, lr = open * .5; X.save(); X.translate(lx, -.8 + open * .55); X.rotate(lr);
  X.beginPath(); X.moveTo(-1.0, 0); X.lineTo(1.0, 0); X.lineTo(.85, -.22); X.lineTo(-.85, -.22); X.closePath(); fillInk(col(o.lid || '#b8ac94'), 3, PLUM); X.restore();
  if (o.cracks) { X.beginPath(); X.moveTo(-.3, -.8); X.lineTo(-.2, -.6); X.lineTo(-.32, -.45); X.lineTo(-.18, -.3); X.strokeStyle = PLUM; lw(3); X.stroke(); }
  X.restore(); }
function basilica(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.beginPath(); X.rect(-30, -k * 14 * s, 60, k * 14 * s + .5); X.clip(); X.scale(s, s);
  const c = '#e8dcc0'; rect(-3, -6, 6, 6); fillInk(col(c), 3, PLUM); X.beginPath(); X.moveTo(-3.2, -6); X.lineTo(0, -8); X.lineTo(3.2, -6); X.closePath(); fillInk(col('#d8ccb0'), 3, PLUM);
  for (const tx of [-4.2, 4.2]) { rect(tx - 1.1, -9.5, 2.2, 9.5); fillInk(col('#e0d4b8'), 3, PLUM); rect(tx - .4, -8.8, .8, 1.2); X.fillStyle = col('#3a3456'); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(tx - 1.2, -9.5); X.lineTo(tx + 1.2, -9.5); X.lineTo(tx + 1.0, -9.9); X.lineTo(tx - 1.0, -9.9); X.closePath(); fillInk(col('#c8bca0'), 2.4, PLUM); }
  ell(0, -4.4, .8, .8); fillInk(col('#3a3456'), 3, PLUM); for (let i = 0; i < 8; i++) { const a = i * PI / 4; X.beginPath(); X.moveTo(0, -4.4); X.lineTo(Math.cos(a) * .8, -4.4 + Math.sin(a) * .8); X.strokeStyle = col('#e8dcc0'); lw(3); X.stroke(); }
  X.beginPath(); X.moveTo(-.9, 0); X.lineTo(-.9, -2.2); X.arc(0, -2.2, .9, PI, 0); X.lineTo(.9, 0); X.closePath(); fillInk(col('#5a3a26'), 3, PLUM);
  for (const ax of [-2.2, 2.2]) { X.beginPath(); X.moveTo(ax - .35, -1.2); X.lineTo(ax - .35, -2.6); X.arc(ax, -2.6, .35, PI, 0); X.lineTo(ax + .35, -1.2); X.closePath(); fillInk(col('#3a3456'), 2.4, PLUM); }
  X.restore(); }
function crypt(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a7c6a'); X.fill();
  for (let r = 0; r < 30; r++) for (let c = 0; c < 70; c++) { const y = -r * .55, x = -40 + c * 1.1 + (r % 2) * .55; X.beginPath(); X.rect(x, y - .55, 1.1, .55); X.strokeStyle = col(o.wall2 || '#6e6252'); lw(2); X.stroke(); }
  for (const ax of [-4.5, 0, 4.5]) { X.beginPath(); X.moveTo(ax - 1.6, 0); X.lineTo(ax - 1.6, -3.4); X.arc(ax, -3.4, 1.6, PI, 0); X.lineTo(ax + 1.6, 0); X.closePath(); X.fillStyle = col('#3a3040'); X.fill(); ink(3, PLUM); }
  setLayer(7.5, 0); for (const cx of [-2.25, 2.25]) { rect(cx - .35, -6, .7, 6); fillInk(col('#a89a84'), 3, PLUM); }
  lawn(7, o.floor || '#6a5e50', -40, 40); for (const z of [6, 4, 2, 0, -2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#5a4e42'); lw(2.5); X.stroke(); } }
// ===== lib: aus countdown-stummfilm =====
const gast1 = o => Object.assign({ c: '#3a7ab0', hat: 'party2', belt: null, shoe: '#2a2230', seed: 715, h: 1.76, expr: 'grin' }, o);
const gast2 = o => Object.assign({ c: '#c85a8a', hat: 'party', belt: null, shoe: '#2a2230', seed: 717, h: 1.66, expr: 'grin' }, o);
function bigCity(o = {}) { sky(); ridge(1800, '#2a3058', -40, 50, 0.0026, 5.3, .3); lawn(600, '#2a2a38');
  const cols = ['#4a4a6a', '#5a4a6a', '#3a4a5a', '#5a5a72']; setLayer(40);
  for (let i = 0; i < 11; i++) { const x = -34 + i * 6.8, h = 16 + rnd(i) * 12; rect(x - 3.2, -h, 6.4, h); fillInk(col(cols[i % 4]), 2.4, PLUM);
    for (let r = 0; r < Math.floor(h / 2.2); r++) for (const wx of [-1.8, 0, 1.8]) { rect(x + wx - .5, -h + 1 + r * 2.2, 1, 1.2); X.fillStyle = rnd(i * 31 + r * 7 + wx) > .45 ? '#ffd27a' : '#2a2846'; X.fill(); } }
  // generische Leuchtreklamen (ohne Marken)
  const bc = ['#ff4a8a', '#3ac8ff', '#ffd23a', '#7aff8a', '#c87aff'];
  for (let i = 0; i < 7; i++) { const x = -22 + i * 7.3, y = -9 - rnd(i * 5) * 8, on = Math.floor(T * 3 + i) % 4 !== 0; setLayer(30, 0); rect(x - 2.2, y - 1.4, 4.4, 2.8); X.fillStyle = on ? bc[i % 5] : '#3a3456'; X.fill(); ink(2, PLUM);
    if (on) { rect(x - 1.6, y - .4, 3.2, .3); X.fillStyle = 'rgba(255,255,255,.75)'; X.fill(); rect(x - 1.2, y + .2, 2.4, .3); X.fill(); lightPool(x, y, 30, 5, '255,200,230', .2); } }
  // Mast mit Kugel
  setLayer(24, 0); rect(-.3, -26, .6, 26); X.fillStyle = col('#3a3a4a'); X.fill(); ink(2, PLUM); const by = -26 + (o.ball ?? 0) * 14; ell(0, by, 1.4, 1.4); X.fillStyle = '#e8f0ff'; X.fill(); ink(2.4, PLUM); lightPool(0, by, 24, 5, '200,220,255', .5);
  lawn(20, '#2a2836', -80, 80); if (o.crowd) bgCrowd(14, o.crowd, 77); lawn(6, '#34323e', -60, 60);
  for (const lx of [-3.4, 3.6]) lamp(lx, 3, true); }
// ===== lib: aus neujahr-153 =====
function mapSheet(x, y, z, s, k, prog) { sheet(x, y, z, 2.6 * s, 1.7 * s, k, (w, h) => {
  rect(-w / 2 + .06, -h / 2 + .06, w - .12, h - .12); X.fillStyle = '#9ac8e8'; X.fill();
  X.beginPath(); X.moveTo(-1.2 * s, -.3 * s); X.lineTo(-.45 * s, -.45 * s); X.lineTo(-.3 * s, .05 * s); X.lineTo(-.55 * s, .45 * s); X.lineTo(-1.15 * s, .4 * s); X.closePath(); X.fillStyle = '#d8c48a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); // Spanien
  X.beginPath(); X.moveTo(-.2 * s, -.6 * s); X.lineTo(.6 * s, -.6 * s); X.lineTo(.5 * s, -.35 * s); X.lineTo(.75 * s, .1 * s); X.lineTo(.95 * s, .45 * s); X.lineTo(.8 * s, .5 * s); X.lineTo(.5 * s, .05 * s); X.lineTo(.3 * s, -.3 * s); X.lineTo(-.2 * s, -.4 * s); X.closePath(); X.fillStyle = '#a8c87a'; X.fill(); X.stroke(); // Italien
  X.font = `800 ${.14 * s}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('SPANIEN', -.8 * s, .02 * s); X.fillText('ROM', .45 * s, -.12 * s);
  ell(.45 * s, -.28 * s, .05 * s, .05 * s); X.fillStyle = '#c8282e'; X.fill();
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(.45, -.75, u) * s, (-.28 + Math.sin(u * PI) * -.25 + u * .12) * s]); }
  X.setLineDash([.05 * s, .04 * s]); X.beginPath(); const n = Math.floor(prog * 40); for (let i = 0; i <= n; i++) X.lineTo(pts[i][0], pts[i][1]); X.strokeStyle = '#c8282e'; X.lineWidth = .035 * s; X.stroke(); X.setLineDash([]);
  if (prog >= 1) { ell(-.75 * s, -.16 * s, .06 * s, .06 * s); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); } }); }

// ---------- Architektur ----------
function column(x, z, h, w = .5, c = '#efe6d2') { setLayer(z); rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); for (const dx of [-.25, 0, .25]) { X.moveTo(x + dx * w, -h + .2); X.lineTo(x + dx * w, -.2); } X.strokeStyle = col('#c8bc9e'); lw(2); X.stroke();
  rect(x - w * .7, -h - .25, w * 1.4, .25); fillInk(col(c), 2.4, PLUM); rect(x - w * .7, -.22, w * 1.4, .22); fillInk(col(c), 2.4, PLUM); }
function temple(x, z, s, c = '#efe6d2', roof = '#b8574a') { setLayer(z); const w = 9 * s, h = 5 * s;
  rect(x - w / 2 - .6 * s, -.6 * s, w + 1.2 * s, .6 * s); fillInk(col('#d8ccb0'), 2.4, PLUM); rect(x - w / 2 - .3 * s, -1.1 * s, w + .6 * s, .5 * s); fillInk(col('#e2d6bc'), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { const cx = x - w / 2 + .6 * s + i * (w - 1.2 * s) / 5; setLayer(z); rect(cx - .3 * s, -1.1 * s - h, .6 * s, h); fillInk(col(c), 2.2, PLUM); }
  setLayer(z); rect(x - w / 2 - .2 * s, -1.1 * s - h - .8 * s, w + .4 * s, .8 * s); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .4 * s, -1.9 * s - h); X.lineTo(x, -3.9 * s - h); X.lineTo(x + w / 2 + .4 * s, -1.9 * s - h); X.closePath(); fillInk(col(roof), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 + .6 * s, -2.1 * s - h); X.lineTo(x, -3.5 * s - h); X.lineTo(x + w / 2 - .6 * s, -2.1 * s - h); X.closePath(); fillInk(col(c), 2, PLUM); }
function marbleFloor(c = '#d8ccb4', cl = '#c0b498') { lawn(8, c, -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col(cl); lw(2.4); X.stroke(); } }
