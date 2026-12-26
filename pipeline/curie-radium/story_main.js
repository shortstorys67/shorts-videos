// Marie & Pierre Curie: Radium (26.12.1898). Historische Personen (gest. 1934/1906) als generische Bohnenkopf-Figuren,
// keine lebenden Personen, keine Marken/Logos. Produkte mit erfundenen, generischen Etiketten.
// ---------- hats ----------
const _hatCR = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  const bun = (c) => { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .3 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
    ell(0, top - .08 * HH, .2 * hw, .15 * HH); X.fill(); X.stroke(); };
  if (t === 'marie') { bun('#4a3022'); X.restore(); return; }
  if (t === 'marieOld') { bun('#b8b4b8'); X.restore(); return; }
  if (t === 'pierre') { X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a20', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .58 * HH, 0, PI * .85, PI * 2.15); X.fillStyle = col('#f4f6f8', 0, 0); X.fill(); X.stroke();
    rect(-.42 * hw, top + .5 * HH, .84 * hw, .2 * HH); X.fillStyle = 'rgba(150,200,240,.55)'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'grey') { X.beginPath(); X.ellipse(0, top + .16 * HH, .44 * hw, .2 * HH, 0, PI, 2 * PI); X.fillStyle = col('#d0ccd4', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatCR(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemCR = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'vial') { vialAt(r[0], r[1] - .12, .55, 1); return; }
  if (t === 'pen') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .2, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#f6f2ea'; X.fill(); X.stroke(); return; }
  if (t === 'rod') { X.beginPath(); X.moveTo(r[0], r[1] - .1); X.lineTo(r[0] + .35, r[1] + .7); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke(); return; }
  if (t === 'book') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .06; rect(cx - .17, cy - .12, .34, .22); X.fillStyle = col('#5a4a3a', 0, 0); X.fill(); X.stroke(); return; }
  if (t === 'box') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .1; rect(cx - .3, cy - .2, .6, .34); X.fillStyle = col('#c8a06a', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) { ell(cx - .22 + i * .11, cy - .24, .035, .035); X.fillStyle = ['#ffd84a', '#ff7a6a', '#7ad0ff'][i % 3]; X.fill(); } return; }
  return _itemCR(t, hands, h, p);
};
// ---------- Figuren ----------
const marie = o => Object.assign({ c: '#2a2630', hat: 'marie', belt: null, shoe: '#1e1a20', seed: 701, h: 1.64, expr: 'neutral' }, o);
const marieOld = o => Object.assign({ c: '#3a3442', hat: 'marieOld', belt: null, shoe: '#1e1a20', seed: 703, h: 1.6, expr: 'smile' }, o);
const pierre = o => Object.assign({ c: '#3a3446', hat: 'pierre', must: '#3a2a20', belt: null, shoe: '#1e1a20', seed: 705, h: 1.78, expr: 'neutral' }, o);
const prof = o => Object.assign({ c: '#26222e', hat: 'tophat', must: '#d8d4dc', belt: null, shoe: '#1e1a20', seed: 707, h: 1.74, expr: 'neutral' }, o);
const miner = o => Object.assign({ c: '#5a4a3a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e18', seed: 709, h: 1.74, expr: 'smile' }, o);
const shopper = o => Object.assign({ c: '#c87a9a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 711, h: 1.66, expr: 'grin' }, o);
const seller = o => Object.assign({ c: '#4a7a5a', hat: 'fedora', must: '#3a2a20', belt: null, shoe: '#2a2230', seed: 713, h: 1.76, expr: 'grin' }, o);
const libr = o => Object.assign({ c: '#4a5a7a', hat: 'grey', belt: null, shoe: '#2a2230', seed: 715, h: 1.7, expr: 'neutral' }, o);
const suit = o => Object.assign({ c: '#eef0f2', hat: 'hood', belt: null, shoe: '#c8ccd4', seed: 717, h: 1.76, expr: 'neutral' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
const GLOW = '120,230,255';
function vialAt(x, y, s, a = 1) { X.save(); X.translate(x, y); X.scale(s, s);
  const g = X.createRadialGradient(0, 0, .02, 0, 0, .7); g.addColorStop(0, `rgba(${GLOW},${.75 * a})`); g.addColorStop(1, `rgba(${GLOW},0)`); X.fillStyle = g; X.fillRect(-.7, -.7, 1.4, 1.4);
  X.beginPath(); X.roundRect(-.07, -.28, .14, .48, .07); X.fillStyle = 'rgba(220,245,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.roundRect(-.055, -.02, .11, .2, .05); X.fillStyle = `rgba(150,245,255,${.6 + .4 * a * (.8 + .2 * Math.sin(T * 7 + x))})`; X.fill();
  rect(-.08, -.33, .16, .07); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); X.restore(); }
function vial(x, y, z, s, a = 1) { setLayer(z, 0); vialAt(x, y, s, a); }
function present(x, z, s, open = 0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  if (open > 0) { const g = X.createRadialGradient(0, -.6, .05, 0, -.6, 1.6 * open); g.addColorStop(0, `rgba(${GLOW},.85)`); g.addColorStop(1, `rgba(${GLOW},0)`); X.fillStyle = g; X.fillRect(-2, -2.4, 4, 2.4);
    for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .3 + Math.sin(T * 2 + i) * .05, L = (.6 + .5 * rnd(i)) * open; X.beginPath(); X.moveTo(Math.cos(a) * .3, -.62 + Math.sin(a) * .3); X.lineTo(Math.cos(a) * (.3 + L), -.62 + Math.sin(a) * (.3 + L)); X.strokeStyle = `rgba(190,250,255,${.8 * open})`; X.lineWidth = .05; X.stroke(); }
    X.strokeStyle = PLUM; X.lineWidth = .04; }
  rect(-.5, -.62, 1, .62); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); rect(-.08, -.62, .16, .62); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke();
  X.save(); X.translate(-.55, -.62 - open * .3); X.rotate(-open * .9); rect(0, -.16, 1.1, .16); X.fillStyle = col('#d8383a', 0, 0); X.fill(); X.stroke(); rect(.47, -.16, .16, .16); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke();
  if (open < .2) { ell(.4, -.26, .16, .1, -.4); X.fill(); X.stroke(); ell(.7, -.26, .16, .1, .4); X.fill(); X.stroke(); } X.restore();
  X.restore(); }
function trefoil(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(T * .4);
  ell(0, 0, 1, 1); X.fillStyle = '#ffd21e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke();
  for (let i = 0; i < 3; i++) { const a = -PI / 2 + i * 2 * PI / 3; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, .82, a - .52, a + .52); X.closePath(); X.fillStyle = '#1e1a20'; X.fill(); }
  ell(0, 0, .26, .26); X.fillStyle = '#ffd21e'; X.fill(); ell(0, 0, .17, .17); X.fillStyle = '#1e1a20'; X.fill(); X.restore(); }
function oreRock(x, y, z, s, glow = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  if (glow > 0) { const g = X.createRadialGradient(0, -.2, .05, 0, -.2, 1.2); g.addColorStop(0, `rgba(${GLOW},${.4 * glow})`); g.addColorStop(1, `rgba(${GLOW},0)`); X.fillStyle = g; X.fillRect(-1.3, -1.5, 2.6, 2.6); }
  X.beginPath(); X.moveTo(-.55, 0); X.lineTo(-.6, -.3); X.lineTo(-.3, -.6); X.lineTo(.2, -.62); X.lineTo(.58, -.35); X.lineTo(.55, 0); X.closePath(); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  for (let i = 0; i < 7; i++) { ell(-.4 + rnd(i * 3) * .8, -.1 - rnd(i * 5) * .4, .035, .035); X.fillStyle = `rgba(160,250,255,${.4 + .6 * Math.abs(Math.sin(T * 3 + i))})`; X.fill(); }
  X.restore(); }
function bars(x, y, z, s, k) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.7, -.08, .5, .08 + .01); X.fillStyle = '#9aa060'; rect(-.7, -.12, .5, .12); X.fill(); X.stroke();
  const hh = 2.4 * eob(clamp(k, 0, 1)); rect(.2, -hh, .5, hh); X.fillStyle = '#7ae8ff'; X.fill(); X.stroke();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.lineWidth = .05; X.strokeText('URAN', -.45, .3); X.fillText('URAN', -.45, .3); X.strokeText('RADIUM', .45, .3); X.fillText('RADIUM', .45, .3); X.textAlign = 'left'; X.restore(); }
function elemTile(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, 1.3 * s, GLOW, .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.04);
  rect(-.5, -.55, 1, 1.1); X.fillStyle = '#eafcff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); rect(-.5, -.55, 1, 1.1); X.strokeStyle = '#3ac8e8'; X.lineWidth = .025; X.stroke();
  X.font = '800 .17px Poppins'; X.fillStyle = PLUM; X.fillText('88', -.42, -.35); X.textAlign = 'center'; X.font = '800 .5px Poppins'; X.fillStyle = '#1a6a8a'; X.fillText('Ra', 0, .14);
  X.font = '800 .14px Poppins'; X.fillStyle = PLUM; X.fillText('RADIUM', 0, .42); X.restore(); X.textAlign = 'left'; }
function atomBoard(x, y, z, s, k, t0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1.1, -.8, 2.2, 1.6); X.fillStyle = '#1e3a32'; X.fill(); X.strokeStyle = col('#6a4a30', 0, 0); X.lineWidth = .09; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = .03; rect(-1.15, -.85, 2.3, 1.7); X.stroke();
  for (let i = 0; i < 7; i++) { const a = i * 2.4; ell(Math.cos(a) * .11, Math.sin(a) * .11, .08, .08); X.fillStyle = i % 2 ? '#ff8a6a' : '#f2f2f2'; X.fill(); }
  X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = .02; for (const r of [0, 1.05, 2.1]) { X.beginPath(); X.ellipse(0, 0, .45, .16, r, 0, 2 * PI); X.stroke(); }
  const d = T - t0; if (d > 0) for (let i = 0; i < 6; i++) { const u = ((d * .9 + i / 6) % 1), a = i * 1.05 + .3, R = .15 + u * .85; ell(Math.cos(a) * R, Math.sin(a) * R * .7, .05 * (1 - u * .5), .05 * (1 - u * .5)); X.fillStyle = `rgba(255,230,90,${1 - u})`; X.fill();
    X.beginPath(); X.moveTo(Math.cos(a) * (R - .15), Math.sin(a) * (R - .15) * .7); X.lineTo(Math.cos(a) * R, Math.sin(a) * R * .7); X.strokeStyle = `rgba(255,230,90,${.7 * (1 - u)})`; X.lineWidth = .025; X.stroke(); }
  X.restore(); }
function glowHalo(x, y, z, r, a) { if (a <= 0) return; setLayer(z, 0); const g = X.createRadialGradient(x, y, .05, x, y, r); g.addColorStop(0, `rgba(${GLOW},${.55 * a})`); g.addColorStop(.6, `rgba(90,170,255,${.18 * a})`); g.addColorStop(1, 'rgba(90,170,255,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function vialShelf(x, y, z, w, n, a = 1) { setLayer(z, 0); rect(x - w / 2, y, w, .08); fillInk(col('#5a3a26', 0, 0), 2, PLUM); for (let i = 0; i < n; i++) vialAt(x - w / 2 + (i + .5) * w / n, y - .16, .55, a * (.7 + .3 * Math.sin(T * 2.3 + i * 1.7))); }
function soapBar(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .6 * s, GLOW, .25 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.roundRect(-.4, -.2, .8, .4, .14); X.fillStyle = '#f2e6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#7a3a6a'; X.fillText('SEIFE', 0, .05); X.restore(); X.textAlign = 'left'; }
function chocBar(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .6 * s, GLOW, .25 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.08);
  rect(-.45, -.24, .9, .48); X.fillStyle = '#6a3a22'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.45, -.24, .5, .48); X.fillStyle = '#e8c860'; X.fill(); X.stroke();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('SCHOKO', -.2, .04); X.restore(); X.textAlign = 'left'; }
function tube(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .6 * s, GLOW, .25 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.15);
  X.beginPath(); X.moveTo(-.5, -.14); X.lineTo(.3, -.18); X.lineTo(.3, .18); X.lineTo(-.5, .14); X.closePath(); X.fillStyle = '#eaf4ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(.3, -.08, .14, .16); X.fillStyle = '#3a8ad0'; X.fill(); X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a5aa0'; X.fillText('ZAHNCREME', -.1, .04); X.restore(); X.textAlign = 'left'; }
function leadBox(x, y, z, s, open = 0, glow = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  if (glow > 0) { const g = X.createRadialGradient(0, -.5, .05, 0, -.5, 1); g.addColorStop(0, `rgba(${GLOW},${.6 * glow})`); g.addColorStop(1, `rgba(${GLOW},0)`); X.fillStyle = g; X.fillRect(-1, -1.5, 2, 1.6); }
  rect(-.5, -.5, 1, .5); X.fillStyle = col('#7a808c', 0, 0); X.fill(); X.stroke(); X.save(); X.translate(-.52, -.5); X.rotate(-open * 1.1); rect(0, -.1, 1.04, .1); X.fillStyle = col('#8a909c', 0, 0); X.fill(); X.stroke(); X.restore();
  X.font = '800 .22px Poppins'; X.textAlign = 'center'; X.fillStyle = '#eef0f4'; X.fillText('Pb', 0, -.17); X.restore(); X.textAlign = 'left'; }
function notebook(x, y, z, s, k = 1, glow = 1) { if (k <= 0) return; setLayer(z, 0); glowHalo(x, y, z, 1.1 * s, glow * (.7 + .3 * Math.sin(T * 4))); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.05);
  rect(-.5, -.36, 1, .72); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); X.beginPath(); X.moveTo(0, -.36); X.lineTo(0, .36); X.stroke();
  X.strokeStyle = 'rgba(60,60,110,.6)'; X.lineWidth = .015; for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .08, -.26 + i * .1); X.lineTo(sx * (.15 + rnd(i * 2 + sx + 3) * .27), -.26 + i * .1); X.stroke(); }
  X.restore(); }
function fairyString(x0, x1, y, z, on = 1, n = 12) { setLayer(z, 0); X.beginPath(); X.moveTo(x0, y); for (let i = 1; i <= 20; i++) { const u = i / 20; X.lineTo(lerp(x0, x1, u), y + Math.sin(u * PI * 3) * .12); } X.strokeStyle = '#2a4a2a'; X.lineWidth = .025; X.stroke();
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, bx = lerp(x0, x1, u), by = y + Math.sin(u * PI * 3) * .12 + .06; const c = ['#ffd84a', '#ff7a6a', '#7ad0ff', '#9aff8a'][i % 4];
    if (on > 0) { X.globalAlpha = on; X.fillStyle = c; ell(bx, by, .12, .12); X.globalAlpha = on * .35; X.fill(); X.globalAlpha = 1; }
    ell(bx, by, .04, .055); X.fillStyle = on > .3 ? c : '#5a5a66'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke(); } }
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards(o.floor || '#6a4630', o.floor2 || '#523522'); }
function candle(x, y, z, s = 1) { setLayer(z, 0); lightPool(x, y - .3 * s, z, .9 * s, '255,190,90', .45); setLayer(z, 0); rect(x - .05 * s, y - .3 * s, .1 * s, .3 * s); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.beginPath(); X.moveTo(x, y - .3 * s); X.quadraticCurveTo(x + .05 * s + Math.sin(T * 13) * .01, y - .38 * s, x, y - .48 * s); X.quadraticCurveTo(x - .05 * s, y - .38 * s, x, y - .3 * s); X.fillStyle = '#ffb030'; X.fill(); }
function sofa(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.roundRect(-1.4, -1.25, 2.8, .7, .2); X.fillStyle = '#7a4a6a'; X.fill(); X.stroke(); X.beginPath(); X.roundRect(-1.5, -.65, 3.0, .5, .15); X.fillStyle = '#8a5a7a'; X.fill(); X.stroke();
  for (const dx of [-1.5, 1.2]) { X.beginPath(); X.roundRect(dx, -.95, .3, .8, .12); X.fillStyle = '#6a3a5a'; X.fill(); X.stroke(); } X.restore(); }
function stars(n = 40) { X.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const a = .4 + .6 * Math.abs(Math.sin(T * 2 + i)); X.fillStyle = `rgba(255,250,220,${a * NIGHT})`; X.fillRect(rnd(i * 3) * W, rnd(i * 5) * H * .45, 4, 4); } }
function columns() { setLayer(8, 0); for (const cx of [-3.6, -1.8, 1.8, 3.6]) { rect(cx - .28, -4.6, .56, 4.6); X.fillStyle = col('#e2d8c4'); X.fill(); ink(2, PLUM); rect(cx - .38, -4.75, .76, .18); X.fill(); ink(2, PLUM); for (const dx of [-.12, .12]) { X.beginPath(); X.moveTo(cx + dx, -4.5); X.lineTo(cx + dx, -.1); X.strokeStyle = col('#c8bca4'); lw(2); X.stroke(); } } }
function cellarDoor(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); rect(-.5, -1.9, 1, 1.9); X.fillStyle = col('#5a3a26', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); ell(.3, -.95, .05, .05); X.fillStyle = '#e8c860'; X.fill();
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f4ead0'; X.fillText('KELLER', 0, -1.55); X.restore(); X.textAlign = 'left'; }
// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'paris') { street(); stars(50); return; }
  if (w === 'shed') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2026'); X.fillRect(0, 0, W, H); plankWall(8, '#7a6250', '#5e4a3c', -16); windowAt(2.5, -1.7, 8, 1.3, 1.6, NIGHT > .4 ? '#1a2250' : '#9ab0c8');
    setLayer(8, 0); for (let i = 0; i < 6; i++) { ell(2.2 + rnd(i) * .6, -3.0 + rnd(i * 3) * 1.1, .03, .03); X.fillStyle = '#ffffff'; X.fill(); } shelf(-2.8, -2.6, 8, 2.0); floorBoards('#5a4030', '#463022'); return; }
  if (w === 'mount') { village(); return; }
  if (w === 'hall') { stoneRoom({ wall: '#c8b898', wall2: '#b4a484', win: false, floor: '#8a2a2a', floor2: '#6a2020' }); columns(); return; }
  if (w === 'shop') { stoneRoom({ wall: '#d8c8a0', wall2: '#c4b48c', wx: -2.6, floor: '#9a7450', floor2: '#7a5a3c' }); setLayer(8, 0); rect(-1.2, -4.4, 4.6, .9); fillInk(col('#3a6a5a'), 2.4, PLUM);
    X.font = '800 .55px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#f4ead0'); X.fillText('WUNDER-LADEN', 1.1, -3.75); X.textAlign = 'left'; return; }
  if (w === 'sick') { stoneRoom({ wall: '#8a8094', wall2: '#766c80', sky: '#2a3060' }); return; }
  if (w === 'library') { stoneRoom({ wall: '#6a5a48', wall2: '#5a4a3a', win: false }); setLayer(8, 0); for (let r = 0; r < 3; r++) { rect(-4, -1.2 - r * 1.1, 8, .08); X.fillStyle = col('#4a3020'); X.fill(); for (let i = 0; i < 22; i++) { rect(-3.9 + i * .36, -2.1 - r * 1.1 + rnd(i + r * 30) * .2, .26, .9 - rnd(i + r * 30) * .2); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#a86a3a', '#6a4a7a'][(i + r) % 5]); X.fill(); ink(1.4, PLUM); } } return; }
  if (w === 'vault') { stoneRoom({ wall: '#6a6e78', wall2: '#5a5e68', win: false, floor: '#5a5e68', floor2: '#4a4e58' }); return; }
  if (w === 'modern') { modernRoom(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bsh = B('shed'), bf = B('found'), bwy = B('why'), bwk = B('work'), bc = B('craze'), bn = B('notes'), bp = B('payoff');
  const t128 = w('128'), tEhe = w('Ehepaar'), tParis = w('Paris'), tGesch = w('Weihnachtsgeschenk'), tDas = w('das', tGesch), tStrahlt = w('strahlt'), tWort = w('Wortwörtlich'),
    tCurie = w('Curie'), tKalt = w('kalten'), tSchup = w('Schuppen'), tAn = w('An', bsh.s), tErzg = w('Erzgebirge'), tStaerker = w('stärker', bsh.s), tDuerfte = w('dürfte'),
    t26 = w('26'), tDez = w('Dezember'), t1898 = w('1898'), tMelden = w('melden'), tAkad = w('Akademie'), tElem = w('Element'), t900 = w('900-mal'), tUran = w('Uran'), tSein = w('Sein', bf.s), tRadium = w('Radium', bf.s),
    tWarum = w('warum', bwy.s), tDunk = w('Dunkeln'), tLeucht = w('leuchtet'), tAtome = w('Radium-Atome'), tZerf = w('zerfallen', bwy.s), tSchl = w('schleudern'), tEnergie = w('Energie'), tDasB = w('Das', bwy.s), tSalz = w('Salz'), tLuft = w('Luft'), tLeuchten = w('Leuchten', bwy.s),
    tMarieN = w('Marie', bwy.s), tRoehr = w('Röhrchen'), tFeen = w('Feenlichter', bwy.s),
    tZehntel = w('Zehntel'), tTonne = w('Tonne'), tDrei = w('Drei'), tLang = w('lang'), tDieF = w('Die', bwk.s + 3), tFlaesch = w('Fläschchen'), tTasche = w('Kitteltasche'),
    tWasser = w('Wasser'), tSeife = w('Seife'), tSchoko = w('Schokolade'), tZahn = w('Zahnpasta'), tAls = w('Als', bc.s), tWunder = w('Wundermittel'), tDass = w('Dass'), tKrank = w('krank'), tKaum = w('kaum'), tMarieS = w('Marie', bc.s), t1934 = w('1934'), tStrahlung = w('Strahlung'),
    tNotiz = w('Notizbücher'), tStrahlen = w('Strahlen', bn.s), tHeute = w('heute', bn.s), tSie = w('Sie', bn.s), tBlei = w('Bleikisten'), tWer = w('Wer', bn.s), tOeffnen = w('öffnen'), tSchutz = w('Schutzkleidung'), tUnter = w('unterschreiben'), tLesen = w('Lesen'), tGefahr = w('Gefahr'),
    tHaelfte = w('Hälfte'), t1600 = w('1600'), tAlso = w('Also', bp.s), tLicht = w('Lichterkette'), tKeller = w('Keller'), tMaries = w('Maries'), tFeenE = w('Feenlichter', bp.s), tWeiter = w('weiter', bp.s);
  KICKS = [[t128, 10], [tGesch, 10], [tStrahlt, 14], [tWort, 16], [tCurie, 10], [tSchup, 10], [tErzg, 8], [tStaerker, 12], [tDez, 12], [t1898, 10], [tAkad, 8], [tElem, 14], [t900, 16], [tUran, 8], [tRadium, 16],
    [tLeucht, 12], [tAtome, 10], [tSchl, 14], [tEnergie, 12], [tLeuchten, 12], [tFeen, 12], [tZehntel, 8], [tTonne, 16], [tDrei, 10], [tTasche, 14], [tWasser, 8], [tSeife, 8], [tSchoko, 8], [tZahn, 12], [tWunder, 12], [tKrank, 16],
    [tNotiz, 10], [tStrahlen, 14], [tBlei, 12], [tSchutz, 12], [tUnter, 10], [tGefahr, 16], [t1600, 14], [tLicht, 8], [tKeller, 10], [tFeenE, 12], [tWeiter, 14]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tStrahlt - .1, b: tStrahlt + .7, amp: 1.6 }, { a: tWort - .05, b: tWort + .7, amp: 2.0 }, { a: t900 - .05, b: t900 + .8, amp: 1.8 }, { a: tSchl - .05, b: tSchl + .6, amp: 1.5 },
    { a: tTonne - .05, b: tTonne + .5, amp: 1.6 }, { a: tKrank - .1, b: tKrank + .8, amp: 1.8 }, { a: tStrahlen - .05, b: tStrahlen + .6, amp: 1.5 }, { a: tGefahr - .05, b: tGefahr + .6, amp: 1.8 }];
  DANGER = [tWort, tTasche, tKrank, tGefahr];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .15 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const cy = '#7ae8ff';
  SHOTS = [
    // hook
    { s: 0, e: tDas - .05, light: NITE, cam: C(0, tDas, -10.4, -9.7, -2), fx: () => { snowfall(90); if (T > tGesch) sparkle(0, -1.2, -2.3, tGesch, .5, 7); },
      draw: t => { bgPass({ w: 'paris' }); present(0, -2.35, .8, 0); P(marie, { x: -1.15, face: 1, pose: t > tGesch ? 'point' : 'idle', expr: 'smile' }); P(pierre, { x: 1.2, face: -1, pose: t > tGesch ? 'wave' : 'idle', expr: 'grin' });
        L1(-1, 'HEUTE VOR 128 JAHREN', .5); L2(t, tGesch, 'EIN WEIHNACHTSGESCHENK', .44, '#9ae04a'); } },
    { s: tDas - .05, e: bsh.s, light: DARK, cam: C(tDas, bsh.s, -10.1, -9.4, 2), fx: () => { snowfall(60); if (T > tStrahlt) flash(tStrahlt, .5, '160,240,255'); if (T > tWort) trefoil(0, -3.2, -2.3, .38, gk(tWort)); },
      draw: t => { bgPass({ w: 'paris' }); const op = clamp((t - tStrahlt + .2) / .5, 0, 1); present(0, -2.35, .8, op); P(marie, { x: -1.2, face: 1, pose: op > .3 ? 'shock' : 'idle', expr: op > .3 ? 'shock' : 'smile' }); P(pierre, { x: 1.2, face: -1, pose: op > .3 ? 'shock' : 'idle', expr: op > .3 ? 'shock' : 'smile' });
        L1(tDas - .05, 'DAS BIS HEUTE …', .54); L2(t, tStrahlt, 'STRAHLT!', .7, cy); } },
    // shed
    { s: bsh.s, e: tAn - .05, light: DUSK, cam: C(bsh.s, tAn, -10.4, -9.7, -2), fx: () => { if (T > tKalt) { puff(-.95, -2.3, tKalt, .3, -1.55); puff(1.0, -2.3, tKalt + .3, .3, -1.7); } },
      draw: t => { bgPass({ w: 'shed' }); cauldron(0, -2.35, .75, 1, '#4a6a6a'); P(marie, { x: -.95, face: 1, pose: 'hold', item: 'rod', expr: 'neutral' }); P(pierre, { x: 1.05, face: -1, pose: 'hold', item: 'book', expr: 'neutral' });
        L1(bsh.s, 'MARIE & PIERRE CURIE', .46); L2(t, tSchup, 'IM KALTEN SCHUPPEN', .5, '#ff9a4a'); } },
    { s: tAn - .05, e: bf.s, light: DAY, cam: C(tAn, bf.s, -10.3, -9.6, 2), fx: () => { if (T > tStaerker) qmarks(-.9, -3.2, -2.4, tStaerker, 3, .3); },
      draw: t => { bgPass({ w: 'mount' }); oreRock(.25, -.0, -2.35, .75, clamp((t - tStaerker + .4) / .4, 0, 1)); oreRock(.85, 0, -2.4, .45, clamp((t - tStaerker + .2) / .4, 0, 1));
        P(miner, { x: 1.4, face: -1, pose: 'point', expr: 'grin' }); P(pierre, { x: -.95, face: 1, pose: t > tStaerker ? 'shock' : 'idle', expr: t > tStaerker ? 'shock' : 'neutral' });
        L1(tAn - .05, 'ERZ AUS DEM ERZGEBIRGE', .44); L2(t, tStaerker, 'STRAHLT ZU STARK!', .5, cy); } },
    // found
    { s: bf.s, e: tMelden - .05, light: ROOM, cam: C(bf.s, tMelden, -10.4, -9.7, -2), fx: () => { if (T > tDez) sparkle(.85, -3.0, -2.3, tDez, .5, 7); },
      draw: t => { bgPass({ w: 'shed' }); deskT(-.3, -2.35, 1.6); candle(-.85, -.97, -2.36, .8); vial(-.25, -1.12, -2.34, .7, 1); bigCal(.9, -2.85, -2.3, .72, '26', 'DEZEMBER', gk(t26 - .1), '#2f8a4a'); 
        P(marie, { x: -1.15, face: 1, pose: 'hold2', item: 'pen', expr: 'grin' });
        L1(bf.s, 'AM 26. DEZEMBER', .54); L2(t, t1898, '1898', .64); } },
    { s: tMelden - .05, e: t900 - .05, light: WARM, cam: C(tMelden, t900, -10.1, -9.5, 2), fx: () => { if (T > tElem) sparkle(0, -2.5, -2.3, tElem, .6, 9); },
      draw: t => { bgPass({ w: 'hall' }); for (const [x, s] of [[-1.7, 801], [1.75, 803]]) P(prof, { x, z: -2.75, face: x < 0 ? 1 : -1, seed: s, pose: t > tElem ? 'shock' : 'idle', expr: t > tElem ? 'shock' : 'neutral' });
        P(pierre, { x: .55, face: -1, pose: 'point', expr: 'grin' }); P(marie, { x: -.5, face: 1, pose: 'hold', item: 'vial', expr: 'grin' });
        L1(tMelden - .05, 'AN DIE AKADEMIE:', .52); L2(t, tElem, 'NEUES ELEMENT!', .56); } },
    { s: t900 - .05, e: tSein - .05, light: WARM, cam: C(t900, tSein, -10.3, -9.6, -2), fx: () => { if (T > t900 + .5) sparkle(.35, -3.2, -2.3, t900 + .5, .6, 8); },
      draw: t => { bgPass({ w: 'hall' }); bars(0, -1.05, -2.3, .78, (t - t900 + .1) / .9); P(prof, { x: -1.4, face: 1, seed: 805, pose: t > t900 + .4 ? 'shock' : 'idle', expr: t > t900 + .4 ? 'shock' : 'neutral', hatLift: t > t900 + .4 ? .15 : 0 }); P(prof, { x: 1.4, face: -1, seed: 807, pose: 'shock', expr: 'shock', c: '#3a2a3a' });
        L1(t900 - .05, 'STÄRKER ALS URAN:', .52); L2(t, t900 + .2, '900 × !', .74, cy); } },
    { s: tSein - .05, e: bwy.s, light: WARM, cam: C(tSein, bwy.s, -10.1, -9.5, 2), fx: () => { if (T > tRadium) sparkle(0, -2.8, -2.3, tRadium, .7, 10); },
      draw: t => { bgPass({ w: 'hall' }); elemTile(0, -2.75, -2.3, .85, gk(tRadium - .15)); P(marie, { x: -1.0, face: 1, pose: t > tRadium ? 'cheer' : 'idle', expr: 'grin', jump: t > tRadium ? hop(t) : 0 }); P(pierre, { x: 1.05, face: -1, pose: t > tRadium ? 'cheer' : 'idle', expr: 'grin', jump: t > tRadium ? hop(t + .3) : 0 });
        L1(tSein - .05, 'SEIN NAME:', .58); L2(t, tRadium, 'RADIUM', .72, cy); } },
    // why
    { s: bwy.s, e: tAtome - .05, light: DARK, cam: C(bwy.s, tAtome, -10.4, -9.7, -2), fx: () => { qmarks(-.9, -3.3, -2.4, bwy.s + .2, 3, .3); },
      draw: t => { bgPass({ w: 'shed' }); deskT(.3, -2.35, 1.4); const a = clamp((t - tDunk + .3) / .6, 0, 1); glowHalo(.3, -1.15, -2.34, 1.2, a); vial(.3, -1.12, -2.34, .9, .4 + .6 * a);
        P(marie, { x: -.9, face: 1, pose: t > tLeucht ? 'point' : 'idle', expr: t > tLeucht ? 'shock' : 'neutral' });
        L1(bwy.s, 'WEISST DU, WARUM …', .5); L2(t, tLeucht, '… ES IM DUNKELN LEUCHTET?', .4, cy); } },
    { s: tAtome - .05, e: tDasB - .05, light: ROOM, cam: C(tAtome, tDasB, -10.1, -9.5, 2), fx: () => { if (T > tSchl) flash(tSchl, .35, '255,240,160'); },
      draw: t => { bgPass({ w: 'shed' }); atomBoard(.35, -2.75, -2.32, .95, 1, tZerf - .1); P(pierre, { x: -1.15, face: 1, pose: 'point', expr: t > tSchl ? 'grin' : 'neutral' });
        L1(tAtome - .05, 'ATOME ZERFALLEN', .54); L2(t, tEnergie, 'ENERGIE RAUS!', .58, '#ffe14d'); } },
    { s: tDasB - .05, e: tMarieN - .05, light: DARK, cam: C(tDasB, tMarieN, -10.3, -9.6, -2), fx: () => { if (T > tLeuchten) sparkle(0, -1.9, -2.3, tLeuchten, .6, 9); },
      draw: t => { bgPass({ w: 'shed' }); deskT(0, -2.35, 1.4); const a = clamp((t - tLuft + .2) / .7, 0, 1); glowHalo(0, -1.2, -2.34, .6 + 1.6 * a, .5 + .5 * a); vial(0, -1.12, -2.34, 1.0, 1);
        P(marie, { x: -1.1, face: 1, pose: t > tLeuchten ? 'shock' : 'idle', expr: t > tLeuchten ? 'grin' : 'neutral' }); P(pierre, { x: 1.15, face: -1, pose: t > tLeuchten ? 'shock' : 'idle', expr: t > tLeuchten ? 'grin' : 'neutral' });
        L1(tDasB - .05, 'SALZ UND LUFT', .56); L2(t, tLeuchten, 'LEUCHTEN!', .66, cy); } },
    { s: tMarieN - .05, e: bwk.s, light: DARK, cam: C(tMarieN, bwk.s, -10.1, -9.5, 2), fx: () => { if (T > tFeen) sparkle(0, -2.9, -2.3, tFeen, .8, 12); },
      draw: t => { bgPass({ w: 'shed' }); vialShelf(0, -3.0, -2.36, 2.6, 7, 1); vialShelf(0, -2.35, -2.36, 2.2, 6, 1); P(marie, { x: -.55, face: 1, pose: 'hold', expr: 'smile' }); P(pierre, { x: .6, face: -1, pose: 'hold', expr: 'smile' });
        L1(tMarieN - .05, 'MARIE NENNT SIE:', .54); L2(t, tFeen, 'FEENLICHTER', .64, cy); } },
    // work
    { s: bwk.s, e: tDrei - .05, light: DUSK, cam: C(bwk.s, tDrei, -10.4, -9.7, -2), fx: () => { if (T > tTonne + .2) puff(.6, -2.3, tTonne + .1, .7); },
      draw: t => { bgPass({ w: 'shed' }); vial(-.85, -1.9, -2.3, 1.0, 1); const k = gk(tTonne - .15); if (k > 0) { for (let i = 0; i < 14; i++) oreRock(.1 + (i % 5) * .38 + (Math.floor(i / 5) % 2) * .19, -Math.floor(i / 5) * .32 - .0, -2.38 + i * .001, .5 * k, .3); }
        P(marie, { x: -1.35, face: 1, pose: t > tTonne ? 'shock' : 'point', expr: t > tTonne ? 'shock' : 'neutral' });
        L1(bwk.s, '0,1 GRAMM RADIUM …', .5); L2(t, tTonne, '… AUS 1 TONNE ERZ!', .5, '#ff9a4a'); } },
    { s: tDrei - .05, e: tDieF - .05, light: DUSK, cam: C(tDrei, tDieF, -10.1, -9.5, 2), fx: () => { sweat(-.6, -2.2, -2.3, tDrei + .2); },
      draw: t => { bgPass({ w: 'shed' }); cauldron(.2, -2.35, .8, 1, '#4a6a6a'); bigCal(1.1, -3.0, -2.3, .6, '3', 'JAHRE', gk(tDrei - .1), '#8a4ab0', Math.sin(T * 4) * .05); P(marie, { x: -.75, face: 1, pose: 'hold', item: 'rod', expr: 'worried', lean: Math.sin(T * 5) * 4 });
        L1(tDrei - .05, 'KOCHEN, RÜHREN, TRENNEN', .42); L2(t, tLang - .3, '3 JAHRE LANG', .58); } },
    { s: tDieF - .05, e: bc.s, light: DARK, cam: C(tDieF, bc.s, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'shed' }); const inP = t > tTasche - .1; P(marie, { x: -.45, face: 1, pose: inP ? 'idle' : 'hold', item: inP ? null : 'vial', expr: 'smile' }); if (inP) { glowHalo(-.28, -.8, -2.55, .5, .9); vial(-.27, -.82, -2.55, .45, 1); }
        P(pierre, { x: .85, face: -1, pose: inP ? 'shock' : 'idle', expr: inP ? 'shock' : 'neutral' });
        L1(tDieF - .05, 'DIE FLÄSCHCHEN?', .56); L2(t, tTasche, 'IN DER KITTELTASCHE!', .48, '#ff9a4a'); } },
    // craze
    { s: bc.s, e: tAls - .05, light: DAY, cam: C(bc.s, tAls, -10.4, -9.7, 2, -.1, .2), fx: () => { for (const tt of [tWasser, tSeife, tSchoko, tZahn]) if (T > tt) sparkle(0, -2.6, -2.3, tt, .3, 4); },
      draw: t => { bgPass({ w: 'shop' }); deskT(.2, -2.35, 2.4); bottle(-.65, -1.35, -2.33, .45, 'WASSER', '#7af0c8', gk(tWasser - .1)); soapBar(-.05, -1.08, -2.33, .6, gk(tSeife - .1)); chocBar(.55, -1.12, -2.33, .55, gk(tSchoko - .1)); tube(1.05, -1.1, -2.33, .6, gk(tZahn - .1));
        P(seller, { x: .2, z: -2.75, face: 1, pose: 'point', expr: 'grin' }); P(shopper, { x: -1.4, face: 1, pose: t > tZahn ? 'shock' : 'idle', expr: 'grin' });
        L1(bc.s, 'RADIUM IN …', .58); L2(t, tZahn, '… SOGAR ZAHNPASTA!', .5, cy); } },
    { s: tAls - .05, e: tDass - .05, light: DAY, cam: C(tAls, tDass, -10.1, -9.5, -2), fx: () => { if (T > tWunder) sparkle(0, -2.4, -2.3, tWunder, .8, 12); },
      draw: t => { bgPass({ w: 'shop' }); P(shopper, { x: -.85, face: 1, pose: 'cheer', item: null, expr: 'grin', jump: hop(t) }); P(seller, { x: .9, face: -1, pose: 'hold', item: 'vial', expr: 'grin' });
        L1(tAls - .05, 'ALS …', .6); L2(t, tWunder, 'WUNDERMITTEL!', .6, '#9ae04a'); } },
    { s: tDass - .05, e: tMarieS - .05, light: DUSK, cam: C(tDass, tMarieS, -10.3, -9.6, 2), fx: () => { if (T > tKrank) flash(tKrank - .05, .4, '255,80,80'); },
      draw: t => { bgPass({ w: 'shop' }); trefoil(0, -2.7, -2.3, .5, gk(tKrank - .15)); P(shopper, { x: -1.15, face: 1, pose: t > tKrank ? 'shock' : 'cheer', expr: t > tKrank ? 'shock' : 'grin' }); P(seller, { x: 1.15, face: -1, pose: t > tKrank ? 'shock' : 'hold', item: t > tKrank ? null : 'vial', expr: t > tKrank ? 'shock' : 'grin' });
        L1(tDass - .05, 'DASS ES …', .58); L2(t, tKrank, 'KRANK MACHT!', .62, '#ff5a4a'); } },
    { s: tMarieS - .05, e: bn.s, light: NITE, cam: C(tMarieS, bn.s, -10.2, -9.8, -1), fx: () => { },
      draw: t => { bgPass({ w: 'sick' }); deskT(.55, -2.35, 1.4); candle(.95, -.97, -2.36, .8); vial(.3, -1.12, -2.34, .7, .8); wallCal(-.2, -3.1, -2.4, .6, '1934', 'JAHR', gk(t1934 - .2), '#5a4a6a');
        P(marieOld, { x: -.75, face: 1, pose: 'hold', item: 'book', expr: 'smile' });
        L1(tMarieS - .05, 'MARIE STIRBT 1934', .5); L2(t, tStrahlung - .5, 'WOHL DURCH DIE STRAHLUNG', .42, '#c8c4d8'); } },
    // notes
    { s: bn.s, e: tSie - .05, light: DARK, cam: C(bn.s, tSie, -10.4, -9.7, 2), fx: () => { if (T > tStrahlen) sparkle(.2, -1.7, -2.3, tStrahlen, .6, 8); },
      draw: t => { bgPass({ w: 'library' }); deskT(.2, -2.35, 1.6); notebook(.2, -1.15, -2.33, .75, gk(tNotiz - .2), clamp((t - tStrahlen + .3) / .4, .15, 1)); P(libr, { x: -1.15, face: 1, pose: t > tStrahlen ? 'shock' : 'point', expr: t > tStrahlen ? 'shock' : 'neutral' });
        L1(bn.s, 'IHRE NOTIZBÜCHER?', .54); L2(t, tStrahlen, 'STRAHLEN BIS HEUTE!', .5, cy); } },
    { s: tSie - .05, e: tWer - .05, light: ROOM, cam: C(tSie, tWer, -10.1, -9.5, -2), fx: () => { if (T > tBlei) sparkle(.6, -1.4, -2.3, tBlei, .4, 6); },
      draw: t => { bgPass({ w: 'vault' }); for (const [x, y, d] of [[-.05, 0, 0], [1.05, 0, .15], [.5, -.55, .3]]) leadBox(x, y * 1.4, -2.35, .8, 0, 0); P(libr, { x: -1.1, face: 1, pose: 'point', expr: 'grin' });
        L1(tSie - .05, 'PARIS: IN …', .58); L2(t, tBlei, 'BLEIKISTEN', .66, '#c8ccd8'); } },
    { s: tWer - .05, e: tLesen - .05, light: ROOM, cam: C(tWer, tLesen, -10.3, -9.6, 2), fx: () => { },
      draw: t => { bgPass({ w: 'vault' }); leadBox(.15, 0, -2.35, .8, clamp((t - tOeffnen) / .5, 0, 1) * .3, .4); const wx = lerp(1.9, 1.05, clamp((t - tWer) / 1.4, 0, 1));
        P(suit, { x: wx, face: -1, pose: t > tUnter ? 'hold2' : 'idle', item: t > tUnter ? 'pen' : null, walk: t < tWer + 1.4 ? t * 9 : null, expr: 'worried' }); P(libr, { x: -1.15, face: 1, pose: t > tUnter ? 'hold' : 'idle', expr: 'neutral' });
        if (t > tUnter) sheet(-.45, -2.0, -2.3, .55, .7, gk(tUnter), (w, h) => { txtC('HAFTUNG', 0, -.18, .1); txtC('………', 0, 0, .1, '#7a7a8a'); txtC('X ____', 0, .2, .1, '#3a5ab0'); });
        L1(tWer - .05, 'NUR MIT', .6); L2(t, tSchutz, 'SCHUTZKLEIDUNG', .56, '#ffffff'); } },
    { s: tLesen - .05, e: bp.s, light: ROOM, cam: C(tLesen, bp.s, -10.1, -9.5, -2), fx: () => { },
      draw: t => { bgPass({ w: 'vault' }); notebook(0, -2.0, -2.3, .75, 1, .8); P(suit, { x: -1.05, face: 1, pose: t > tGefahr ? 'shock' : 'hold', expr: t > tGefahr ? 'shock' : 'worried' }); P(libr, { x: 1.15, face: -1, pose: 'point', expr: 'grin' });
        L1(tLesen - .05, 'LESEN …', .6); L2(t, tGefahr, 'AUF EIGENE GEFAHR!', .52, '#ff5a4a'); } },
    // payoff
    { s: bp.s, e: tAlso - .05, light: ROOM, cam: C(bp.s, tAlso, -10.4, -9.7, 2), fx: () => { if (T > t1600) sparkle(.6, -2.9, -2.3, t1600, .6, 9); },
      draw: t => { bgPass({ w: 'library' }); bigCal(.6, -2.8, -2.3, .78, '1600', 'JAHRE', gk(t1600 - .1), '#1a6a8a'); vial(-.3, -1.8, -2.3, .9, 1); P(libr, { x: -1.25, face: 1, pose: t > t1600 ? 'shock' : 'point', expr: t > t1600 ? 'shock' : 'neutral' });
        L1(bp.s, 'HALB ZERFALLEN NACH', .48); L2(t, t1600, '1600 JAHREN!', .6, cy); } },
    { s: tAlso - .05, e: tMaries - .05, light: ROOM, cam: C(tAlso, tMaries, -10.1, -9.5, -2), fx: () => { },
      draw: t => { bgPass({ w: 'modern' }); const off = clamp((t - tKeller + .2) / .4, 0, 1); fairyString(-2.0, 2.0, -3.25, -2.4, 1 - off); cellarDoor(1.35, -2.3, .9);
        const wx = lerp(-.6, .55, clamp((t - tLicht) / 1.6, 0, 1)); P(typ, { x: wx, face: 1, pose: 'carry', item: 'box', walk: t < tLicht + 1.6 ? t * 9 : null, expr: 'neutral' }); P(fan, { x: -1.4, face: 1, pose: 'wave', expr: 'smile' });
        L1(tAlso - .05, 'DEINE LICHTERKETTE?', .5); L2(t, tKeller, 'AB IN DEN KELLER', .52, '#ff9a4a'); } },
    { s: tMaries - .05, e: 9999, light: DARK, cam: C(tMaries, tMaries + 4, -10.3, -9.6, 2), fx: () => { if (T > tWeiter) sparkle(.25, -1.8, -2.3, tWeiter, .35, 8); },
      draw: t => { bgPass({ w: 'modern' }); fairyString(-2.0, 2.0, -3.25, -2.4, 0); deskT(.25, -2.35, 1.2); glowHalo(.25, -1.15, -2.34, 1.4, .9); vial(.25, -1.12, -2.34, 1.0, 1);
        P(fan, { x: -1.15, face: 1, pose: t > tWeiter ? 'shock' : 'point', expr: t > tWeiter ? 'shock' : 'grin' }); P(typ, { x: 1.25, face: -1, pose: 'shock', expr: 'shock' });
        L1(tMaries - .05, 'MARIES FEENLICHTER', .5); L2(t, tWeiter - .3, 'LEUCHTEN WEITER!', .56, cy); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
