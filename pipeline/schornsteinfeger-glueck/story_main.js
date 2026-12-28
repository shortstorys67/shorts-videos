// Schornsteinfeger als Glücksbringer. Nur generische Bohnenkopf-Figuren (keine realen Personen), keine Marken/Logos.
// ---------- hats ----------
const _hatSF = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'sweepcap') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1c1a22', 0, 0); X.fill(); X.stroke();
    rect(0, top + .08 * HH, .6 * hw, .07 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .22 * HH, .56 * hw, .46 * HH, 0, PI * .92, PI * 2.08); X.closePath(); X.fillStyle = col('#6a5a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'coif') { X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .42 * HH, 0, PI * .9, PI * 2.1); X.closePath(); X.fillStyle = col('#f2efe6', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatSF(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemSF = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'brush') { // Kugelbesen an der Leine
    const sw = Math.sin(T * 3 + (p.seed || 0)) * .05, bx = r[0] + sw, by = r[1] + .55;
    X.beginPath(); X.moveTo(r[0], r[1]); X.quadraticCurveTo(r[0] + .04, r[1] + .3, bx, by); X.strokeStyle = col('#c8b08a', 0, 0); X.lineWidth = .02; X.stroke();
    ell(bx, by + .05, .05, .05); X.fillStyle = '#3a3440'; X.fill();
    X.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; X.moveTo(bx, by + .12); X.lineTo(bx + Math.cos(a) * .15, by + .12 + Math.sin(a) * .15); } X.strokeStyle = '#1a181e'; X.lineWidth = .025; X.stroke();
    ell(bx, by + .12, .06, .06); X.fillStyle = '#9a9aa4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    // Leinen-Rolle über der Schulter
    ell(l[0] + .02, l[1] - .05, .12, .12); X.strokeStyle = col('#c8b08a', 0, 0); X.lineWidth = .03; X.stroke(); return; }
  if (t === 'ladder') { const x0 = r[0] - .05, y0 = r[1] + .5, x1 = r[0] + .25, y1 = r[1] - 1.25;
    for (const dx of [0, .2]) { X.beginPath(); X.moveTo(x0 + dx, y0); X.lineTo(x1 + dx, y1); X.strokeStyle = col('#9a6a3a', 0, 0); X.lineWidth = .045; X.stroke(); }
    for (let i = 1; i < 7; i++) { const u = i / 7; X.beginPath(); X.moveTo(lerp(x0, x1, u), lerp(y0, y1, u)); X.lineTo(lerp(x0, x1, u) + .2, lerp(y0, y1, u)); X.strokeStyle = col('#8a5a2a', 0, 0); X.lineWidth = .03; X.stroke(); } return; }
  if (t === 'clover') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; cloverPot(cx, cy, .8, p.clK ?? 1); return; }
  if (t === 'wood') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; for (let i = 0; i < 3; i++) { rect(cx - .4, cy - .1 - i * .09, .8, .08); X.fillStyle = col(['#9a6a3a', '#8a5a2e', '#a87a48'][i], 0, 0); X.fill(); X.stroke(); } return; }
  if (t === 'coins') { const cx = r[0], cy = r[1] - .04; ell(cx, cy, .12, .1); X.fillStyle = col('#8b5e3c', 0, 0); X.fill(); X.stroke(); rect(cx - .04, cy - .14, .08, .05); X.fill(); X.stroke(); return; }
  return _itemSF(t, hands, h, p);
};
function cloverPot(x, y, s, k = 1) { X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.16, 0); X.lineTo(.16, 0); X.lineTo(.12, .22); X.lineTo(-.12, .22); X.closePath(); X.fillStyle = col('#c8643a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  rect(-.18, -.03, .36, .06); X.fillStyle = col('#b0542e', 0, 0); X.fill(); X.stroke();
  for (let j = 0; j < 3; j++) { const sx = (j - 1) * .1, sy = -.22 - (j % 2) * .06; X.beginPath(); X.moveTo(sx * .4, 0); X.lineTo(sx, sy); X.strokeStyle = col('#3a7a3a', 0, 0); X.lineWidth = .018; X.stroke();
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4 + Math.sin(T * 2 + j) * .1; X.save(); X.translate(sx, sy); X.rotate(a); X.scale(k, k); X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-.08, -.04, -.07, -.12, 0, -.09); X.bezierCurveTo(.07, -.12, .08, -.04, 0, 0); X.fillStyle = col(j === 1 ? '#4aa84a' : '#3a9a42', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke();
      ell(0, -.05, .02, .015); X.fillStyle = 'rgba(120,40,30,.55)'; X.fill(); X.restore(); } }
  X.restore(); }
// ---------- Figuren ----------
const sweepM = o => Object.assign({ c: '#24222a', hat: 'sweepcap', belt: '#5a3a22', shoe: '#1a1820', seed: 811, h: 1.74, expr: 'grin', btn: 1, sooty: 1 }, o);   // mittelalterlicher Kaminfeger
const sweepT = o => Object.assign({ c: '#1c1a22', hat: 'tophat', belt: null, shoe: '#1a1820', seed: 813, h: 1.78, expr: 'grin', btn: 1 }, o);                   // heutiger Schornsteinfeger mit Zylinder
const kidS = o => Object.assign({ c: '#3a3440', hat: 'cap', belt: '#5a3a22', shoe: '#2a1e18', seed: 815, h: 1.2, kid: true, expr: 'neutral', sooty: 1 }, o);
const burgher = o => Object.assign({ c: '#7a4a32', hat: 'hood', belt: '#4a3020', shoe: '#3a2a20', seed: 821, h: 1.74, expr: 'smile' }, o);
const maid = o => Object.assign({ c: '#4a6a8a', hat: 'coif', belt: null, shoe: '#3a2a20', seed: 823, h: 1.64, expr: 'smile' }, o);
const farmer = o => Object.assign({ c: '#6a7a3a', hat: 'wool', belt: '#4a3020', shoe: '#3a2a20', seed: 825, h: 1.72, expr: 'smile' }, o);
const fan = o => Object.assign({ c: '#c85a8a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.66, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const pal = o => Object.assign({ c: '#6a8a4a', hat: 'party', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); if (p.btn) buttons(p); if (p.sooty) soot(p); return p; };
function buttons(p) { const h = p.h || 1.75, HH = h / (p.kid ? 3 : 3.5), f = p.face || 1; setLayer(p.z, 0);
  const y0 = (p.y || 0) + (p.jump || 0) - 2.5 * HH + .14, y1 = (p.y || 0) + (p.jump || 0) - 1.4 * HH - .02;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const yy = lerp(y0, y1, i / 3), xx = p.x + f * (s * .07 * h / 1.75 + .01);
    ell(xx, yy, .028, .028); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); } }
// ---------- Requisiten ----------
function fhouse(x, z, s, c, o = {}) { setLayer(z); const w = 4 * s, h = 3.4 * s, burn = o.burn || 0;
  rect(x - w / 2, -h, w, h); fillInk(col(burn > .6 ? '#6a4a3a' : c), 2.4, PLUM);
  X.beginPath(); for (const xx of [-.5, -.17, .17, .5]) { X.moveTo(x + xx * w, -h); X.lineTo(x + xx * w, 0); } X.moveTo(x - w / 2, -h / 2); X.lineTo(x + w / 2, -h / 2);
  X.moveTo(x - w / 2, -h / 2); X.lineTo(x - w * .17, -h); X.moveTo(x + w / 2, -h / 2); X.lineTo(x + w * .17, -h); X.moveTo(x - w * .17, 0); X.lineTo(x - w / 2, -h / 2); X.strokeStyle = col('#4a3226'); lw(4); X.stroke();
  const lit = GOLD > .3 || NIGHT > .3 || burn > .3; for (const wx of [-.33, .33]) for (const wy of [.82, .38]) { rect(x + wx * w - .3 * s, -h * wy, .6 * s, .5 * s); X.fillStyle = burn > .3 ? '#ffb040' : lit ? '#ffd27a' : col('#c9dcef'); X.fill(); ink(2, PLUM); }
  rect(x - .35 * s, -1.2 * s, .7 * s, 1.2 * s); fillInk(col('#5a3a22'), 2, PLUM);
  const rh = (o.tall || 2.9) * s; X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - rh); X.lineTo(x + w / 2 + .35 * s, -h); X.closePath(); fillInk(col(o.roof || '#9a4a32'), 2.4, PLUM);
  X.beginPath(); for (let i = 1; i < 5; i++) { const u = i / 5; X.moveTo(x - (w / 2 + .35 * s) * (1 - u), -h - rh * u); X.lineTo(x + (w / 2 + .35 * s) * (1 - u), -h - rh * u); } X.strokeStyle = col('#7a3626'); lw(2); X.stroke();
  const cx = x + w * .22, cy = -h - rh * .55; rect(cx, cy - 1.0 * s, .55 * s, 1.0 * s + .3 * s); fillInk(col('#8a4a3a'), 2, PLUM); rect(cx - .06 * s, cy - 1.08 * s, .67 * s, .14 * s); fillInk(col('#6a3a2e'), 1.8, PLUM);
  if (o.smoke !== false && burn <= 0) for (let i = 0; i < 4; i++) { const u = ((T * .25 + i / 4 + x * .13) % 1), sx = cx + .27 * s + Math.sin(u * 5 + x) * .4 * s, sy = cy - 1.1 * s - u * 3 * s, r = (.22 + u * .55) * s;
    ell(sx, sy, r, r * .8); X.fillStyle = `rgba(225,225,232,${.6 * (1 - u)})`; X.fill(); }
  if (burn > 0) { flames(cx + .27 * s, cy - 1.05 * s, z - .01, 1.1 * s * Math.min(1, burn * 2), 1); if (burn > .45) { flames(x - w * .15, -h - rh * .2, z - .01, 1.8 * s * (burn - .3), 1); flames(x + w * .3, -h - .1 * s, z - .01, 1.4 * s * (burn - .3), 1); } smoke(cx, cy - 2 * s, z, 1.8 * s, .55); } }
function town(o = {}) { sky(); ridge(1800, '#7a90a8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#7a9a5a');
  const cs = ['#e8d8b0', '#d8c49a', '#c9b48a', '#e0c8a0', '#d0b890']; const fire = o.fire || 0;
  for (let i = 0; i < 10; i++) fhouse(-60 + i * 13, 90, 2.6, cs[i % 5], { burn: fire > .7 && i % 3 === 1 ? fire - .3 : 0, roof: i % 2 ? '#8a4a36' : '#9a5a3a' });
  for (let i = 0; i < 7; i++) { const x = -27 + i * 9, b = fire * clamp((fire * 7 - Math.abs(i - 3) * 1.6) / 2, 0, 1); fhouse(x, 34, 1.9, cs[(i + 2) % 5], { burn: (o.burnOne !== undefined ? (i === 4 ? o.burnOne : i === 5 ? o.burnTwo || 0 : 0) : b), tall: 2.6 + rnd(i) * .8 }); }
  lawn(18, '#8a8076', -80, 80); setLayer(14); for (let i = 0; i < 50; i++) { ell(-40 + i * 1.7 + rnd(i) * .6, -.02, .55, .08); X.fillStyle = col('#7a7068'); X.fill(); }
  lawn(6, '#958a7e', -60, 60);
  if (fire > 0) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createLinearGradient(0, H * .2, 0, H * .7); g.addColorStop(0, 'rgba(255,90,30,0)'); g.addColorStop(1, `rgba(255,110,40,${.4 * fire})`); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore(); } }
function roofWorld() { sky(); ridge(1800, '#7a90a8', -60, 60, 0.0026, 5.3, .3);
  const cs = ['#e8d8b0', '#d8c49a', '#c9b48a']; for (let i = 0; i < 9; i++) fhouse(-50 + i * 12, 80, 2.4, cs[i % 3], { tall: 3 });
  setLayer(30); for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(-40 + i * 15, 0); X.lineTo(-33 + i * 15, -9); X.lineTo(-26 + i * 15, 0); X.closePath(); fillInk(col(i % 2 ? '#8a4a36' : '#a05a3e'), 2.4, PLUM); }
  lawn(10, '#9a4a32', -60, 60); for (const z of [9, 6, 3.5, 1.5, 0, -1.2, -2.2, -3.2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6e2e22'); lw(3); X.stroke();
    for (let i = 0; i < 60; i++) { X.beginPath(); X.moveTo(-30 + i + (z * 3 % 1), 0); X.lineTo(-30 + i + (z * 3 % 1), -.0001); } } }
function stack(x, z, s, o = {}) { setLayer(z, 0); const w = .9 * s, h = 2.4 * s; rect(x - w / 2, -h, w, h); fillInk(col('#a04a36', 0, 0), 3, PLUM);
  X.beginPath(); for (let r = 1; r < 12; r++) { X.moveTo(x - w / 2, -r * h / 12); X.lineTo(x + w / 2, -r * h / 12); } for (let r = 0; r < 12; r++) { const off = r % 2 ? w / 4 : -w / 4; X.moveTo(x + off, -r * h / 12); X.lineTo(x + off, -(r + 1) * h / 12); } X.strokeStyle = col('#7a3426', 0, 0); lw(2); X.stroke();
  rect(x - w / 2 - .08 * s, -h - .16 * s, w + .16 * s, .18 * s); fillInk(col('#6a3a2e', 0, 0), 2.4, PLUM);
  if (o.fire) { flames(x, -h - .1 * s, z - .01, 1.2 * s * o.fire, 1); smoke(x, -h - 1.2 * s, z, 1.2 * s, .6); embers(x, -h - .6 * s, z - .02, o.t0 || 0, 1.1); }
  else if (o.smoke !== false) smoke(x, -h - .2 * s, z, .7 * s, .45); }
// Schornstein im Schnitt: Ruß-Schichten k (0..1), Glut g (0..1)
function cutaway(x, y, z, s, k, g = 0, inside) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const ww = .55, wt_ = .22, hh = 2.6;
  rect(-ww - wt_, -hh, ww * 2 + wt_ * 2, hh); X.fillStyle = col('#2a1e22', 0, 0); X.fill();
  const g2 = X.createLinearGradient(0, 0, 0, -hh); g2.addColorStop(0, 'rgba(255,140,60,.55)'); g2.addColorStop(1, 'rgba(60,40,50,0)'); rect(-ww, -hh, ww * 2, hh); X.fillStyle = g2; X.fill();
  if (inside) { inside(); setLayer(z, 0); X.translate(x, y); X.scale(s, s); }
  // Rußschichten an beiden Innenwänden
  for (let i = 0; i < 4; i++) { const ki = clamp(k * 4 - i, 0, 1); if (ki <= 0) continue; const th = .07 * ki;
    for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * ww, 0); for (let j = 0; j <= 16; j++) { const yy = -j / 16 * hh; X.lineTo(sd * (ww - (i * .07 + th) * (1 + .3 * Math.sin(j * 1.7 + i))), yy); } X.lineTo(sd * ww, -hh); X.closePath();
      X.fillStyle = ['#3a3236', '#2a2428', '#1e1a1e', '#141014'][i]; X.fill(); } }
  if (g > 0) for (let i = 0; i < 14; i++) { const yy = -rnd(i * 3) * hh * .9 - .1, sd = i % 2 ? 1 : -1; ell(sd * (ww - .18), yy, .05 + .04 * Math.sin(T * 9 + i), .07); X.fillStyle = `rgba(255,${120 + (i % 3) * 40},40,${g * (.6 + .4 * Math.sin(T * 7 + i))})`; X.fill(); }
  if (g > .5) flames(0, -hh + .05, z, .8 * (g - .4), 1);
  for (const sd of [-1, 1]) { rect(sd < 0 ? -ww - wt_ : ww, -hh, wt_, hh); X.fillStyle = col('#b0583a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    X.beginPath(); for (let r = 1; r < 14; r++) { X.moveTo(sd < 0 ? -ww - wt_ : ww, -r * hh / 14); X.lineTo(sd < 0 ? -ww : ww + wt_, -r * hh / 14); } X.strokeStyle = col('#8a3a2a', 0, 0); X.lineWidth = .012; X.stroke(); }
  // Herd unten
  rect(-ww - .4, -.35, ww * 2 + .8, .35); X.fillStyle = col('#6a6470', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  flames(0, -.3, z, .45, 1); setLayer(z, 0); X.restore(); }
function hearthRoom() { stoneRoom({ wall: '#8a7a62', wall2: '#76664e', win: true, wx: 2.6 }); setLayer(7.9, 0);
  rect(-4.2, -2.4, 2.8, 2.4); X.fillStyle = col('#5a4a44'); X.fill(); ink(2, PLUM); rect(-3.9, -1.5, 2.2, 1.5); X.fillStyle = col('#2a1e22'); X.fill(); flames(-2.8, -.05, 7.9, 1.0, 1);
  rect(-4.0, -7, 2.4, 4.6); X.fillStyle = col('#6a5a50'); X.fill(); ink(2, PLUM); }
function road() { sky(); ridge(3000, '#8aa0c0', -260, 200, 0.0014, 1.3, .5); ridge(1400, '#7a9a7a', -90, 90, 0.003, 3.1, .3); lawn(500, '#8aba5a');
  for (let i = 0; i < 18; i++) { const x = -90 + i * 11 + rnd(i) * 5; setLayer(90); rect(x - .4, -6, .8, 6); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -7.5, 3.2, 2.8); fillInk(col(['#4a8a3a', '#5a9a4a'][i % 2]), 2, PLUM); }
  lawn(40, '#9aca62'); setLayer(20); X.beginPath(); X.moveTo(-60, 0); X.lineTo(60, 0); X.lineTo(60, .01); X.closePath(); lawn(12, '#c8b48a', -60, 60); lawn(2, '#bca878', -60, 60); }
function alps() { sky(); ridge(4200, '#5f7a98', -320, 220, 0.0012, 2.1, .5);
  setLayer(2600); for (let i = 0; i < 5; i++) { const x = -1800 + i * 900; X.beginPath(); X.moveTo(x - 700, 0); X.lineTo(x, -900 - rnd(i) * 300); X.lineTo(x + 700, 0); X.closePath(); X.fillStyle = col('#7088a8'); X.fill(); X.beginPath(); X.moveTo(x - 180, -680 - rnd(i) * 230); X.lineTo(x, -900 - rnd(i) * 300); X.lineTo(x + 180, -680 - rnd(i) * 230); X.closePath(); X.fillStyle = col('#f2f5fa'); X.fill(); }
  for (let i = 0; i < 22; i++) pine(1400, -1300 + i * 120 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  lawn(600, '#dfe6ee'); for (let i = 0; i < 12; i++) pine(240, -160 + i * 28 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(130, '#e3e9f0'); lhouse(-12, 40, 1.1, '#a89a8a'); lhouse(13, 46, 1.2, '#9a8a7a'); lhouse(-2, 64, 1.0, '#b0a090');
  for (const [x, s] of [[-20, 1.6], [-15, 1.2], [18, 1.4], [24, 1.8]]) pine(30, x, s); lawn(12, '#e9eef4', -60, 60); }
function devilThought(x, y, z, t0, s) { thought(x, y, z, t0, s, () => { X.save(); X.scale(1.2, 1.2);
  bean(0, -.02, .32, .34); X.fillStyle = '#1e1a22'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .07, -.15); X.quadraticCurveTo(sd * .17, -.22, sd * .19, -.33); X.quadraticCurveTo(sd * .11, -.24, sd * .02, -.17); X.closePath(); X.fillStyle = '#e02a2a'; X.fill(); X.stroke(); }
  for (const sd of [-1, 1]) { ell(sd * .055, -.03, .025, .03); X.fillStyle = '#ffe14d'; X.fill(); }
  X.beginPath(); X.moveTo(-.06, .06); X.quadraticCurveTo(0, .1, .06, .06); X.strokeStyle = '#ffe14d'; X.lineWidth = .015; X.stroke(); X.restore(); }); }
function bigButton(x, y, z, s, rot, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  const g = X.createRadialGradient(-.15, -.15, .05, 0, 0, .6); g.addColorStop(0, '#fff2a0'); g.addColorStop(.5, '#f0c030'); g.addColorStop(1, '#b8861a');
  ell(0, 0, .5, .5); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); ell(0, 0, .38, .38); X.strokeStyle = '#c8901a'; X.lineWidth = .03; X.stroke();
  for (const [dx, dy] of [[-.1, -.1], [.1, -.1], [-.1, .1], [.1, .1]]) { ell(dx, dy, .05, .05); X.fillStyle = '#6a4a1a'; X.fill(); }
  X.beginPath(); X.moveTo(-.3, -.32); X.quadraticCurveTo(-.1, -.44, .12, -.42); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .05; X.stroke(); X.restore(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'town') { town(o); return; }
  if (w === 'roof') { roofWorld(); return; }
  if (w === 'hearth') { hearthRoom(); return; }
  if (w === 'road') { road(); return; }
  if (w === 'alps') { alps(); return; }
  if (w === 'parlor') { parlor(); return; }
  if (w === 'modern') { modernRoom(); return; }
  if (w === 'street') { street(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bc = B('city'), bso = B('soot'), bf = B('fire'), bw = B('why'), bk = B('kids'), bd = B('devil'), bn = B('newyear'), bt = B('touch'), by = B('payoff');
  const tSchm = w('schmutzigste'), tGlueck = w('Glück'), tWeil = w('Weil'), tStaedte = w('Städte'), tFeuer = w('Feuer'),
    tMittel = w('Mittelalter'), tDicht = w('dicht', bc.s), tViele = w('Viele', bc.s), tHolz = w('Holz'), tGek = w('Gekocht'), tOff = w('offenem'),
    tSchorn = w('Schornstein', bso.s), tRuss = w('Ruß', bso.s), tSch1 = w('Schicht', bso.s), tSch2 = w('Schicht', tSch1 + .2), tUndS = w('Und', bso.s), tBrenn = w('brennen'),
    tFlam = w('Flammen'), tKamin = w('Kamin'), tFunk = w('Funken'), tNach = w('Nachbardach'), tUndF = w('Und', bf.s), tHaus = w('Haus', bf.s), tViert = w('Viertel'),
    tWer = w('wer', bw.s), tVerh = w('verhindert'), tDerM = w('Der', bw.s + 1), tBesen = w('Besen'), tDieE = w('Die', bw.s + 2), tNord = w('Norditalien'), tStadt2 = w('Stadt', bw.s + 3), tUm = w('Um', bw.s), t1500 = w('1500'), tSess = w('sesshaft'),
    tEngst = w('engsten'), tKinder = w('Kinder', bk.s), tJungen = w('Jungen'), t8 = w('8'), t12 = w('12'), tTessin = w('Tessin'),
    tSchw = w('Schwarz'), tDaech = w('Dächern'), tManche = w('Manche'), tTeuf = w('Teufels'), tAndere = w('Andere'), tGeist = w('Geister'), tUngl = w('Unglück', bd.s),
    tNeuj = w('Neujahr', bn.s), tEine = w('Eine', bn.s), tJw = w('Jahreswechsel'), tLohn = w('Lohn'), tUndN = w('Und', tLohn), tGutes = w('gutes'), tJahr = w('Jahr', tGutes),
    tBis = w('Bis', bt.s), tFassen = w('fassen'), tDrehen = w('drehen'), tGold = w('goldenen'), tKnoepf = w('Knöpfen'), tDamit = w('Damit'), tAbf = w('abfärbt'),
    tKlee1 = w('Glücksklee'), tIst = w('Ist', by.s), tKein = w('kein', by.s), tSondern = w('Sondern'), tSauer = w('Sauerklee'), tMex = w('Mexiko'), tUnser = w('Unser'), tMann = w('Mann', by.s), tRussE = w('Ruß', by.s), tKeiner = w('keiner');
  KICKS = [[tSchm, 10], [tGlueck, 14], [tStaedte, 10], [tFeuer, 16], [tMittel, 10], [tDicht, 8], [tHolz, 10], [tOff, 12], [tRuss, 12], [tSch1, 8], [tSch2, 8], [tBrenn, 16], [tFlam, 16], [tFunk, 12], [tNach, 12], [tViert, 18],
    [tVerh, 10], [tBesen, 14], [tNord, 10], [tStadt2, 8], [t1500, 10], [tSess, 8], [tKinder, 14], [t8, 8], [t12, 8], [tTessin, 10], [tDaech, 10], [tTeuf, 16], [tGeist, 12], [tNeuj, 12], [tLohn, 12], [tGutes, 10],
    [tFassen, 10], [tKnoepf, 12], [tAbf, 12], [tKlee1, 10], [tKein, 16], [tSauer, 10], [tMex, 14], [tRussE, 10], [tKeiner, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tFeuer - .05, b: tFeuer + .7, amp: 1.6 }, { a: tBrenn - .05, b: tBrenn + .6, amp: 1.6 }, { a: tFlam - .05, b: tFlam + 1.0, amp: 2.0 }, { a: tNach - .05, b: tNach + .8, amp: 1.6 },
    { a: tViert - .1, b: tViert + 1.2, amp: 2.4 }, { a: tTeuf - .05, b: tTeuf + .7, amp: 1.6 }, { a: tKein - .05, b: tKein + .6, amp: 1.8 }];
  DANGER = [tFeuer, tBrenn, tViert, tTeuf, tKein];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 }), FIRE = () => ({ gold: .7, night: .55 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#7aff8a';
  const shake = (a = 5) => Math.sin(T * 14) * a;
  SHOTS = [
    // hook
    { s: 0, e: tWeil - .05, light: NITE, cam: C(0, tWeil, -10.4, -9.7, -2), fx: () => { fireworks(.1, 5, .3); qmarks(.0, -3.1, -2.4, tGlueck - .1, 3, .3); if (T > tGlueck) sparkle(-.5, -2.2, -2.3, tGlueck, .5, 8); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -.55, face: 1, pose: 'wave', expr: 'grin' }); P(fan, { x: .95, face: -1, pose: t > tGlueck ? 'point' : 'idle', expr: t > tGlueck ? 'shock' : 'smile' });
        L1(-1, 'DER SCHMUTZIGSTE MANN', .46); L2(t, tGlueck, 'BRINGT GLÜCK?', .62, gold); } },
    { s: tWeil - .05, e: bc.s, light: FIRE, cam: C(tWeil, bc.s, -10.1, -9.4, 2), fx: () => { if (T > tFeuer) flash(tFeuer, .45, '255,120,60'); },
      draw: t => { bgPass({ w: 'town', fire: t > tFeuer - .3 ? 1 : .55 }); P(sweepM, { x: -1.15, face: 1, pose: 'hold', item: 'brush', expr: 'grin' }); P(maid, { x: 1.15, face: -1, pose: t > tFeuer ? 'shock' : 'idle', expr: t > tFeuer ? 'shock' : 'worried' });
        L1(tWeil - .05, 'WEIL ER STÄDTE', .54); L2(t, tFeuer, 'VOR FEUER BEWAHRT', .5, red); } },
    // city
    { s: bc.s, e: tViele - .05, light: DAY, cam: C(bc.s, tViele, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'town' }); for (const [x, fn, s, f] of [[-1.3, burgher, 831, 1], [1.2, maid, 833, -1]]) P(fn, { x: x + (t - bc.s) * .2 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(bc.s, 'IM MITTELALTER', .6); L2(t, tDicht, 'DICHT AN DICHT', .62, gold); } },
    { s: tViele - .05, e: tGek - .05, light: WARM, cam: C(tViele, tGek, -10.1, -9.5, 2), fx: () => { if (T > tHolz) sparkle(-.9, -1.6, -2.3, tHolz, .4, 6); },
      draw: t => { bgPass({ w: 'town' }); P(farmer, { x: -.9, face: 1, pose: 'carry', item: 'wood', expr: 'grin', walk: t * 7 }); P(burgher, { x: 1.15, face: -1, seed: 835, pose: 'point', expr: 'smile' });
        L1(tViele - .05, 'VIELE HÄUSER', .58); L2(t, tHolz, 'AUS HOLZ', .7, gold); } },
    { s: tGek - .05, e: bso.s, light: ROOM, cam: C(tGek, bso.s, -10.3, -9.6, -2), fx: () => { if (T > tOff) embers(.9, -1.0, -2.3, tOff, .7); },
      draw: t => { bgPass({ w: 'hearth' }); cauldron(.8, -2.35, 1.1, 1, '#8a6a3a'); P(maid, { x: -.75, face: 1, pose: 'spoon', expr: 'grin' });
        L1(tGek - .05, 'KOCHEN & HEIZEN', .56); L2(t, tOff, 'MIT OFFENEM FEUER', .5, red); } },
    // soot
    { s: bso.s, e: tUndS - .05, light: ROOM, cam: C(bso.s, tUndS, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'hearth' }); cutaway(.55, -.02, -2.4, .95, clamp((t - tRuss + .2) / 2.2, 0, .5) + (t > tSch1 ? .25 : 0) + (t > tSch2 ? .25 : 0), 0);
        P(burgher, { x: -1.2, face: 1, pose: 'point', expr: t > tRuss ? 'worried' : 'neutral' });
        L1(bso.s, 'IM SCHORNSTEIN:', .58); L2(t, tRuss, t > tSch1 ? 'SCHICHT UM SCHICHT' : 'RUSS!', t > tSch1 ? .5 : .74, '#c8c4d8'); } },
    { s: tUndS - .05, e: bf.s, light: DUSK, cam: C(tUndS, bf.s, -10.1, -9.3, 2), fx: () => { if (T > tBrenn) flash(tBrenn, .4, '255,120,60'); },
      draw: t => { bgPass({ w: 'hearth' }); cutaway(.55, -.02, -2.4, .95, 1, clamp((t - tBrenn + .3) / .5, 0, 1)); P(burgher, { x: -1.2, face: 1, pose: t > tBrenn ? 'shock' : 'idle', expr: t > tBrenn ? 'shock' : 'worried', hatLift: t > tBrenn ? .1 : 0 });
        L1(tUndS - .05, 'UND RUSS …', .6); L2(t, tBrenn, '… KANN BRENNEN!', .56, red); } },
    // fire
    { s: bf.s, e: tFunk - .05, light: FIRE, cam: C(bf.s, tFunk, -10.4, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'roof' }); stack(.5, -2.4, .95, { fire: t > tFlam - .2 ? 1 : 0, t0: tFlam }); P(farmer, { x: -1.15, face: 1, pose: t > tFlam ? 'shock' : 'idle', expr: t > tFlam ? 'shock' : 'smile', lean: t > tFlam ? shake(3) : 0 });
        L1(bf.s, 'FÄNGT ER FEUER:', .56); L2(t, tFlam, 'FLAMMEN AUS DEM KAMIN', .44, red); } },
    { s: tFunk - .05, e: tUndF - .05, light: FIRE, cam: C(tFunk, tUndF, -10.1, -9.5, 2), fx: () => { for (let i = 0; i < 3; i++) embers(-.2, -2.6, -2.3, tFunk + i * .6, 1.2); },
      draw: t => { bgPass({ w: 'town', burnOne: 1, burnTwo: clamp((t - tNach) / .6, 0, 1) }); P(maid, { x: -1.15, face: 1, pose: t > tNach ? 'shock' : 'point', expr: t > tNach ? 'shock' : 'worried' }); P(burgher, { x: 1.15, face: -1, seed: 837, pose: 'shock', expr: 'shock' });
        L1(tFunk - .05, 'FUNKEN FLIEGEN', .58); L2(t, tNach, 'AUFS NACHBARDACH', .54, red); } },
    { s: tUndF - .05, e: bw.s, light: FIRE, cam: C(tUndF, bw.s, -10.4, -9.4, -2), fx: () => { if (T > tViert) { flash(tViert, .5, '255,90,40'); for (let i = 0; i < 4; i++) embers((i - 1.5) * .8, -2.5, -2.3, tViert + i * .3, 1.3); } },
      draw: t => { bgPass({ w: 'town', fire: t > tViert - .2 ? 1 : .5 }); for (const [x, fn, s, f] of [[-1.25, farmer, 841, 1], [-.35, maid, 843, 1], [.6, burgher, 845, -1], [1.35, farmer, 847, -1]]) P(fn, { x: x + (t > tViert ? (t - tViert) * .5 * f : 0), face: f, seed: s, pose: 'shock', expr: 'shock', walk: t > tViert ? t * 10 : null });
        L1(tUndF - .05, 'NICHT EIN HAUS …', .56); L2(t, tViert, 'EIN GANZES VIERTEL!', .52, red); } },
    // why
    { s: bw.s, e: tDerM - .05, light: DUSK, cam: C(bw.s, tDerM, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'town' }); P(burgher, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(maid, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bw.s, 'WEISST DU, WER …', .54); L2(t, tVerh, '… DAS VERHINDERT?', .5, gold); } },
    { s: tDerM - .05, e: tDieE - .05, light: WARM, cam: C(tDerM, tDieE, -10.1, -9.4, 2), fx: () => { if (T > tBesen) { sparkle(-.2, -2.3, -2.3, tBesen, .7, 10); flash(tBesen, .3, '255,230,160'); } },
      draw: t => { bgPass({ w: 'town' }); P(sweepM, { x: -.3 + Math.max(0, tBesen - t) * .4, face: 1, pose: t > tBesen ? 'cheer' : 'hold', item: t > tBesen ? null : 'brush', expr: 'grin', jump: t > tBesen ? hop(t) : 0 }); P(maid, { x: 1.2, face: -1, pose: t > tBesen ? 'cheer' : 'idle', expr: 'grin' });
        L1(tDerM - .05, 'DER MANN', .66); L2(t, tBesen, 'MIT DEM BESEN!', .6, gold); } },
    { s: tDieE - .05, e: tUm - .05, light: DAY, cam: C(tDieE, tUm, -10.3, -9.6, -2), fx: () => { if (T > tNord) sparkle(1.0, -2.0, -2.3, tNord, .4, 6); },
      draw: t => { bgPass({ w: 'road' }); signpost(.7, -2.4, 'NORDEN'); for (const [x, s, it] of [[-1.45, 851, 'ladder'], [-.7, 853, 'brush']]) P(sweepM, { x: x + (t - tDieE) * .05, face: 1, seed: s, walk: t * 8, pose: it === 'ladder' ? 'hold' : 'hold', item: it, expr: 'grin' });
        L1(tDieE - .05, 'AUS NORDITALIEN', .56); L2(t, tStadt2, 'VON STADT ZU STADT', .5, gold); } },
    { s: tUm - .05, e: bk.s, light: DAY, cam: C(tUm, bk.s, -10.1, -9.5, 2), fx: () => { if (T > tSess) sparkle(0, -2.4, -2.3, tSess, .5, 8); },
      draw: t => { bgPass({ w: 'town' }); bigCal(0, -2.85, -2.3, .55, 'UM 1500', 'JAHR', gk(t1500 - .1), '#8a4ab0'); P(sweepM, { x: -1.15, face: 1, pose: 'wave', item: null, expr: 'grin' }); P(burgher, { x: 1.15, face: -1, seed: 855, pose: t > tSess ? 'wave' : 'idle', expr: 'grin' });
        L1(tUm - .05, 'IN DEUTSCHEN STÄDTEN', .46); L2(t, tSess, 'SESSHAFT', .7, gold); } },
    // kids
    { s: bk.s, e: tJungen - .05, light: ROOM, cam: C(bk.s, tJungen, -10.4, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'hearth' }); const up = clamp((t - bk.s) / (tJungen - bk.s), 0, 1);
        cutaway(.45, -.02, -2.4, 1.15, .6, 0, () => { P(kidS, { x: .45, y: -.3 - up * 1.1, z: -2.4, face: 1, pose: 'up', expr: 'worried', h: 1.25, c: '#6a5a4a', skin: '#fdf3e6', sooty: 0 }); });
        P(sweepM, { x: -1.25, face: 1, pose: 'point', expr: 'neutral' });
        L1(bk.s, 'IN DIE ENGSTEN SCHLOTE', .46); L2(t, tKinder, 'KLETTERN KINDER', .54, red); } },
    { s: tJungen - .05, e: bd.s, light: DAY, cam: C(tJungen, bd.s, -10.1, -9.5, 2), fx: () => { if (T > tTessin) sparkle(0, -2.3, -2.3, tTessin, .5, 7); },
      draw: t => { bgPass({ w: 'alps' }); bigCal(0, -2.75, -2.3, .5, '8–12', 'JAHRE', gk(t8 - .1), '#5a6a8a'); for (const [x, s] of [[-1.1, 861], [1.05, 863]]) P(kidS, { x: x + (t - tJungen) * .15, face: 1, seed: s, walk: t * 8, pose: 'hold', item: 'brush', expr: s === 861 ? 'neutral' : 'worried' });
        L1(tJungen - .05, 'JUNGEN VON 8 BIS 12', .48); L2(t, tTessin, 'AUS DEM TESSIN', .58, skyC); } },
    // devil
    { s: bd.s, e: tManche - .05, light: DUSK, cam: C(bd.s, tManche, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'roof' }); stack(.75, -2.4, .9, {}); P(sweepM, { x: -.55, face: 1, pose: 'wave', item: null, expr: 'grin' });
        L1(bd.s, 'SCHWARZ VOM RUSS', .56); L2(t, tDaech, 'OBEN AUF DEN DÄCHERN', .46, gold); } },
    { s: tManche - .05, e: tAndere - .05, light: () => ({ gold: .2, night: .7 }), cam: C(tManche, tAndere, -10.1, -9.4, 2), fx: () => { if (T > tTeuf) flash(tTeuf, .4, '255,60,60'); },
      draw: t => { bgPass({ w: 'town' }); devilThought(.75, -2.9, -2.3, tManche + .3, .9); P(farmer, { x: -1.15, face: 1, pose: t > tTeuf ? 'shock' : 'point', expr: t > tTeuf ? 'shock' : 'worried', lean: t > tTeuf ? shake(3) : 0 }); P(sweepM, { x: 1.2, face: -1, pose: 'idle', expr: 'neutral' });
        L1(tManche - .05, 'MANCHE GLAUBEN:', .56); L2(t, tTeuf, 'IM BUND MIT DEM TEUFEL', .44, red); } },
    { s: tAndere - .05, e: bn.s, light: DUSK, cam: C(tAndere, bn.s, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'town' }); for (let i = 0; i < 3; i++) { const u = clamp((t - tGeist + .2 - i * .15) / 1.2, 0, 1); ghostSpirit(.4 + i * .45 + u * 2.4, -2.4 - i * .35 - u * .8, -2.3, .7, 1 - u); }
        P(sweepM, { x: -.25, face: 1, pose: t > tGeist ? 'push' : 'hold', item: t > tGeist ? null : 'brush', expr: 'grin' }); P(maid, { x: -1.3, face: 1, pose: t > tUngl ? 'cheer' : 'idle', expr: 'grin' });
        L1(tAndere - .05, 'ANDERE: ER VERTREIBT', .46); L2(t, tGeist, 'GEISTER & UNGLÜCK', .5, skyC); } },
    // newyear
    { s: bn.s, e: tEine - .05, light: NITE, cam: C(bn.s, tEine, -10.4, -9.7, -2), fx: () => { snowfall(110); qmarks(0, -3.0, -2.4, bn.s + .3, 3, .32); },
      draw: t => { bgPass({ w: 'alps' }); P(burgher, { x: -1.1, face: 1, pose: 'idle', expr: 'neutral' }); P(maid, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bn.s, 'UND WARUM', .66); L2(t, tNeuj, 'AN NEUJAHR?', .64, gold); } },
    { s: tEine - .05, e: tUndN - .05, light: ROOM, cam: C(tEine, tUndN, -10.1, -9.5, 2), fx: () => { if (T > tLohn) { coinRain(tLohn, -2.35, 18, .2, 1.2); sparkle(.2, -1.5, -2.3, tLohn, .4, 6); } },
      draw: t => { bgPass({ w: 'parlor' }); wallCal(.2, -3.0, -2.35, .55, '1. JAN', 'NEUJAHR', gk(tJw - .1)); P(sweepM, { x: -1.0, face: 1, pose: t > tLohn ? 'cheer' : 'point', item: null, expr: 'grin', jump: t > tLohn ? hop(t) : 0 }); P(burgher, { x: 1.15, face: -1, seed: 871, pose: 'hold', item: 'coins', expr: 'smile' });
        L1(tEine - .05, 'ZUM JAHRESWECHSEL', .52); L2(t, tLohn, 'HOLT ER SEINEN LOHN', .48, gold); } },
    { s: tUndN - .05, e: bt.s, light: ROOM, cam: C(tUndN, bt.s, -10.3, -9.6, -2), fx: () => { if (T > tGutes) sparkle(0, -2.4, -2.3, tGutes, .6, 9); },
      draw: t => { bgPass({ w: 'parlor' }); bubbleText(-.5, -2.75, -2.3, tGutes - .1, 'PROSIT NEUJAHR!', .9); P(sweepM, { x: -1.0, face: 1, pose: 'wave', item: null, expr: 'grin' }); P(burgher, { x: 1.15, face: -1, seed: 871, pose: t > tJahr ? 'cheer' : 'idle', expr: 'grin', jump: t > tJahr ? hop(t) : 0 });
        L1(tUndN - .05, 'UND WÜNSCHT GLEICH', .5); L2(t, tGutes, 'EIN GUTES NEUES JAHR', .46, gold); } },
    // touch
    { s: bt.s, e: tDrehen - .05, light: DAY, cam: C(bt.s, tDrehen, -10.4, -9.7, -2), fx: () => { if (T > tFassen) sparkle(-.25, -1.6, -2.3, tFassen, .4, 6); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -.6, face: 1, pose: 'idle', expr: 'grin' }); P(fan, { x: .45, face: -1, pose: t > tFassen ? 'point' : 'idle', expr: 'grin' }); P(typ, { x: 1.35, face: -1, pose: 'wave', expr: 'grin' });
        L1(bt.s, 'BIS HEUTE:', .64); L2(t, tFassen, 'ANFASSEN!', .7, gold); } },
    { s: tDrehen - .05, e: tDamit - .05, light: WARM, cam: C(tDrehen, tDamit, -10.1, -9.5, 2), fx: () => { if (T > tKnoepf) sparkle(.55, -2.6, -2.3, tKnoepf, .6, 9); },
      draw: t => { bgPass({ w: 'street' }); bigButton(.55, -2.6, -2.3, 1.1, (t - tDrehen) * 2.2, gk(tGold - .3)); P(sweepT, { x: -1.0, face: 1, pose: 'idle', expr: 'grin' }); P(fan, { x: -.05, face: -1, pose: 'point', expr: 'grin' });
        L1(tDrehen - .05, 'AN DEN KNÖPFEN DREHEN', .44); L2(t, tGold, 'GOLDENE KNÖPFE', .56, gold); } },
    { s: tDamit - .05, e: by.s, light: WARM, cam: C(tDamit, by.s, -10.3, -9.6, -2), fx: () => { if (T > tAbf) { sparkle(0, -2.0, -2.3, tAbf, .45, 10); flash(tAbf, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'street' }); const c = t > tAbf - .1; P(sweepT, { x: -.75, face: 1, pose: c ? 'cheer' : 'idle', expr: 'grin', jump: c ? hop(t) : 0 }); P(fan, { x: .75, face: -1, pose: c ? 'cheer' : 'point', expr: 'grin', jump: c ? hop(t + .3) : 0 });
        if (c) soot({ x: .75, z: -2.6, h: 1.66, face: -1, jump: hop(t + .3) });
        L1(tDamit - .05, 'DAMIT EIN BISSCHEN', .5); L2(t, tAbf, 'GLÜCK ABFÄRBT', .6, gold); } },
    // payoff
    { s: by.s, e: tIst - .05, light: NITE, cam: C(by.s, tIst, -10.4, -9.7, -2), fx: () => { if (T > tKlee1) sparkle(-.3, -1.9, -2.3, tKlee1, .4, 7); },
      draw: t => { bgPass({ w: 'modern' }); P(pal, { x: -.85, face: 1, pose: 'hold2', item: 'clover', expr: 'grin' }); P(fan, { x: 1.05, face: -1, pose: 'wave', expr: 'grin', hat: 'party', c: '#c85a8a' });
        L1(by.s, 'UND DER GLÜCKSKLEE', .52); L2(t, tKlee1, 'ZUM VERSCHENKEN?', .54, green); } },
    { s: tIst - .05, e: tSondern - .05, light: NITE, cam: C(tIst, tSondern, -10.1, -9.3, 2), fx: () => { if (T > tKein) flash(tKein, .4, '255,60,60'); },
      draw: t => { bgPass({ w: 'modern' }); setLayer(-2.35, 0); cloverPot(.45, -2.5, 2.2, 1); if (t > tKein) cross(.45, -2.85, -2.3, .55, clamp((t - tKein) / .3, 0, 1));
        P(pal, { x: -.95, face: 1, pose: t > tKein ? 'shock' : 'point', expr: t > tKein ? 'shock' : 'grin', hatLift: t > tKein ? .1 : 0 });
        L1(tIst - .05, 'IST GAR …', .62); L2(t, tKein, 'KEIN KLEE!', .74, red); } },
    { s: tSondern - .05, e: tUnser - .05, light: DAY, cam: C(tSondern, tUnser, -10.3, -9.6, -2), fx: () => { if (T > tMex) sparkle(.5, -2.4, -2.3, tMex, .6, 9); },
      draw: t => { bgPass({ w: 'road' }); signpost(.95, -2.4, 'MEXIKO'); setLayer(-2.35, 0); cloverPot(.1, -1.05, 1.6, 1); P(pal, { x: -1.15, face: 1, pose: t > tMex ? 'cheer' : 'point', expr: 'grin', jump: t > tMex ? hop(t) : 0 });
        L1(tSondern - .05, 'SONDERN SAUERKLEE', .5); L2(t, tMex, 'AUS MEXIKO', .7, green); } },
    { s: tUnser - .05, e: 9999, light: DARK, cam: C(tUnser, tUnser + 6, -10.3, -9.6, 2), fx: () => { fireworks(tUnser, 6, .3); if (T > tKeiner) confetti(tKeiner - .1, 70); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -1.05, face: 1, pose: t > tKeiner ? 'cheer' : 'wave', expr: 'grin', jump: t > tKeiner ? hop(t) : 0 }); P(pal, { x: .95, face: -1, pose: 'hold2', item: 'clover', expr: t > tKeiner ? 'grin' : 'neutral', jump: t > tKeiner ? hop(t + .4) : 0 });
        L1(tUnser - .05, t > tMann - .1 ? 'EIN MANN VOLLER RUSS' : 'UNSER SILVESTERGLÜCK:', .46); L2(t, tKeiner, 'UND EIN KLEE, DER KEINER IST', .38, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
