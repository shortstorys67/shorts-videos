// Weiße Weihnachten stammt aus der Kleinen Eiszeit: DWD-Chance Flachland <= 20 %, Kleine Eiszeit, Themse-Frostjahrmärkte bis 1814, Dickens *1812,
// Tambora 1815 -> 1816 Jahr ohne Sommer (Schnee im Juli, Schwäbische Alb), 6 von 9 ersten Weihnachten im Schnee, Weihnachtsgeschichte 1843,
// Weihnachtskarten mit Schneedörfern, Eiszeit endet, letzte große weiße Weihnacht 2010. Pointe: Wir träumen vom Wetter aus der Kindheit eines Schriftstellers – und bekommen Nieselregen.

// ---------- Hüte / Items ----------
const _hatW = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .2 * HH, .56 * hw, .46 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#e8d8b8', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, top + .3 * HH); X.lineTo(-.18 * hw, top + .75 * HH); X.strokeStyle = col('#c8506a', 0, 0); X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .25 * HH, .58 * hw, .5 * HH, 0, PI * .85, PI * 2.15); X.fillStyle = col('#c8323a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'cap') { X.beginPath(); X.ellipse(0, top + .14 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a3a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .14 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatW(t, hy, HH, hw, f, lift);
};
const _itemW = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5 + Math.sin(T * 9) * .12); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(.08, -.25, .02, -.45); X.quadraticCurveTo(-.06, -.25, 0, 0);
    X.fillStyle = '#f4f0e6'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bookI') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .12; X.save(); X.translate(cx, cy); rect(-.26, -.17, .52, .34); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(0, -.17); X.lineTo(0, .17); X.stroke(); rect(-.22, -.13, .19, .26); X.fillStyle = '#f4efe0'; X.fill(); rect(.03, -.13, .19, .26); X.fill(); X.restore(); return; }
  if (t === 'card') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .18; X.save(); X.translate(cx, cy); miniCard(.42); X.restore(); return; }
  if (t === 'umbrella') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0], r[1] - 1.35); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.beginPath(); X.moveTo(r[0] - .6, r[1] - 1.25); X.quadraticCurveTo(r[0], r[1] - 1.95, r[0] + .6, r[1] - 1.25); for (let i = 3; i >= 0; i--) X.quadraticCurveTo(r[0] - .6 + (i + .5) * .3, r[1] - 1.36, r[0] - .6 + i * .3, r[1] - 1.25);
    X.fillStyle = col(p.uc || '#2a6ad0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); return; }
  if (t === 'swaddle') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; ell(cx, cy, .2, .12); X.fillStyle = '#f4efe6'; X.fill(); X.stroke(); ell(cx + .14, cy - .04, .08, .08); X.fillStyle = '#f2c8a8'; X.fill(); X.stroke(); return; }
  return _itemW(t, hands, h, p);
};
// ---------- Figuren ----------
const georg = (o) => Object.assign({ c: '#2e3a5a', hat: 'tophat', must: null, belt: null, shoe: '#1e1b22', seed: 101, h: 1.8, expr: 'grin' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bonnet', belt: null, shoe: '#2a1e18', seed: 103, h: 1.66, expr: 'grin' }, o);
const boyD = (o) => Object.assign({ c: '#3a5a8a', hat: 'cap', belt: '#5a3a22', shoe: '#2a1e18', seed: 107, h: 1.2, kid: true, expr: 'grin' }, o);
const writer = (o) => Object.assign({ c: '#3a2e3e', hat: 'hair', must: '#4a3226', belt: null, shoe: '#1e1b22', seed: 109, h: 1.8, expr: 'grin' }, o);
const farmer = (o) => Object.assign({ c: '#6a5a3a', hat: 'straw', belt: '#3a2a1e', shoe: '#2a1e18', seed: 113, h: 1.74, expr: 'worried' }, o);
const islander = (o) => Object.assign({ c: '#c86a3a', hat: 'hair', belt: null, shoe: '#4a3020', seed: 117, h: 1.72, expr: 'shock' }, o);

// ---------- Requisiten ----------
function miniCard(s) { X.save(); X.scale(s, s); rect(-.5, -.36, 1, .72); X.fillStyle = '#f8f2e4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.43, -.29, .86, .58); X.fillStyle = '#4a6aa8'; X.fill(); rect(-.43, .05, .86, .24); X.fillStyle = '#ffffff'; X.fill();
  for (const [hx2, hw2] of [[-.22, .2], [.12, .24]]) { rect(hx2 - hw2 / 2, -.08, hw2, .14); X.fillStyle = '#c8784a'; X.fill(); X.beginPath(); X.moveTo(hx2 - hw2 / 2 - .03, -.08); X.lineTo(hx2, -.2); X.lineTo(hx2 + hw2 / 2 + .03, -.08); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); }
  for (let i = 0; i < 10; i++) { ell(-.4 + rnd(i * 3) * .8, -.26 + rnd(i * 7) * .3, .015, .015); X.fillStyle = '#ffffff'; X.fill(); }
  X.restore(); }
function bigCard(x, y, z, s, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04 + Math.sin(T * 1.5) * .02); X.scale(s * k, s * k); miniCard(1);
  X.font = `800 ${fitSize(txt, .1, .8)}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(txt, 0, .25); X.restore(); X.textAlign = 'left'; }
function snowman(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k);
  for (const [yy, r] of [[-.3, .3], [-.78, .22], [-1.12, .15]]) { ell(0, yy, r, r); X.fillStyle = col('#f6f8fc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
  X.beginPath(); X.moveTo(.02, -1.12); X.lineTo(.2, -1.08); X.lineTo(.02, -1.07); X.closePath(); X.fillStyle = '#f08a2a'; X.fill();
  for (const ex of [-.05, .07]) { ell(ex, -1.17, .02, .02); X.fillStyle = PLUM; X.fill(); }
  rect(-.12, -1.42, .24, .18); X.fillStyle = col('#26222e', 0, 0); X.fill(); X.stroke(); rect(-.18, -1.26, .36, .04); X.fill(); X.restore(); }
function cradle(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.rotate(Math.sin(T * 2) * .04);
  X.beginPath(); X.moveTo(-.5, -.08); X.quadraticCurveTo(0, .12, .5, -.08); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(-.45, -.62); X.lineTo(-.4, -.15); X.lineTo(.4, -.15); X.lineTo(.45, -.45); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  ell(-.1, -.48, .26, .1); X.fillStyle = '#f4efe6'; X.fill(); X.stroke(); ell(.2, -.52, .09, .09); X.fillStyle = '#f2c8a8'; X.fill(); X.stroke(); ell(.2, -.58, .09, .05); X.fillStyle = '#4a3226'; X.fill(); X.restore(); }
function rainfall(n = 160, a = .55) { X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,215,235,${a})`; X.lineWidth = 2.2; X.beginPath();
  for (let i = 0; i < n; i++) { const sp = 1400 + rnd(i) * 600, x = (rnd(i * 3) * (W + 200) + T * 60) % (W + 200) - 100, y = (rnd(i * 7) * H + T * sp) % H; X.moveTo(x, y); X.lineTo(x - 8, y + 34); } X.stroke(); }
function puddles(z) { setLayer(z, 0); for (const [x, w] of [[-1.6, .7], [.9, .9], [2.6, .6]]) { ell(x, .05, w, .07); X.fillStyle = col('#6a7e98', 0, 0); X.fill();
  const u = (T * 1.3 + x) % 1; ell(x + .1, .05, .1 + u * .3, .02 + u * .03); X.strokeStyle = `rgba(220,230,245,${.6 * (1 - u)})`; X.lineWidth = .015; X.stroke(); } }
function house2(x, z, s, c, snow) { setLayer(z); const w = 4 * s, h = 2.8 * s;
  rect(x - w / 2, -h, w, h); fillInk(col(c), 2.6, PLUM);
  for (const wx of [-.28, .28]) { rect(x + wx * w - .35 * s, -h * .78, .7 * s, .7 * s); X.fillStyle = NIGHT > .3 || GOLD > .3 ? '#ffd27a' : col('#a8c0da'); X.fill(); ink(2.2, PLUM); }
  rect(x - .35 * s, -1.2 * s, .7 * s, 1.2 * s); fillInk(col('#5a3a22'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.closePath(); fillInk(col('#9a4a3a'), 2.6, PLUM);
  if (snow) { X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.lineTo(x + w / 2, -h + .1); X.lineTo(x, -h - 2.0 * s); X.lineTo(x - w / 2, -h + .1); X.closePath(); X.fillStyle = col('#f2f5fa'); X.fill(); }
  // Lichterkette
  if (!snow || NIGHT > .2) for (let i = 0; i < 9; i++) { const u = i / 8; ell(x - w / 2 - .3 * s + u * (w + .6 * s), -h - .05 + Math.sin(u * PI) * .25 * s, .09 * s, .09 * s); X.fillStyle = ['#ffd27a', '#ff6a6a', '#8ad0ff'][(i + (T * 2 | 0)) % 3]; X.fill(); } }
function bareTree(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.lineTo(x, -2.4 * s); for (const [a, l] of [[-.7, 1.2], [.6, 1.1], [-.3, 1.4], [.25, 1.3]]) { const yb = -1.2 * s - l * .4 * s; X.moveTo(x, yb); X.lineTo(x + Math.sin(a) * l * s, yb - Math.cos(a) * l * s); }
  X.strokeStyle = col('#4a3a32'); lw(7); X.lineCap = 'round'; X.stroke(); }
function oldLondon(z) { setLayer(z); const cs = ['#9a8a7a', '#8a7a6e', '#a89a88'];
  for (let i = 0; i < 22; i++) { const x = -90 + i * 8.5, h = 8 + rnd(i * 4) * 8, w = 7; rect(x - w / 2, -h, w, h); fillInk(col(cs[i % 3]), 2, PLUM);
    X.beginPath(); X.moveTo(x - w / 2 - .3, -h); X.lineTo(x, -h - 3); X.lineTo(x + w / 2 + .3, -h); X.closePath(); fillInk(col('#5a5260'), 2, PLUM);
    if (i % 4 === 1) { rect(x - .5, -h - 9, 1, 6); fillInk(col('#8a7a6e'), 2, PLUM); X.beginPath(); X.moveTo(x - .7, -h - 9); X.lineTo(x, -h - 12.5); X.lineTo(x + .7, -h - 9); X.closePath(); fillInk(col('#5a5260'), 2, PLUM); } }
  // Kuppel (generisch)
  rect(-14, -26, 12, 14); fillInk(col('#b8ae9e'), 2, PLUM); X.beginPath(); X.ellipse(-8, -26, 6, 6, 0, PI, 2 * PI); fillInk(col('#a8a8b0'), 2, PLUM); rect(-8.4, -34.5, .8, 2.8); X.fill(); }
function fairTent(x, z, s, c) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x - 1.6 * s, -1.6 * s); X.lineTo(x, -2.8 * s); X.lineTo(x + 1.6 * s, -1.6 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#f2ead8'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(x - 1.6 * s + i * .8 * s, -1.6 * s); X.lineTo(x, -2.8 * s); X.lineTo(x - 1.2 * s + i * .8 * s, -1.6 * s); X.closePath(); X.fillStyle = col(c); X.fill(); }
  rect(x - .5 * s, -1.2 * s, 1 * s, 1.2 * s); X.fillStyle = col('#3a2a32'); X.fill();
  rect(x - .03 * s, -3.6 * s, .06 * s, .8 * s); X.fillStyle = col('#4a3226'); X.fill(); X.beginPath(); X.moveTo(x, -3.6 * s); X.lineTo(x + .6 * s, -3.4 * s + Math.sin(T * 4 + x) * .08 * s); X.lineTo(x, -3.2 * s); X.closePath(); X.fillStyle = col(c); X.fill(); }
function iceCracks(z) { setLayer(z, 0); X.beginPath(); for (let i = 0; i < 9; i++) { const x0 = -4 + i * 1.1; X.moveTo(x0, .1 + rnd(i) * .3); X.lineTo(x0 + .4, .25 + rnd(i * 3) * .4); X.lineTo(x0 + .2, .5); } X.strokeStyle = col('#a8c8dc'); X.lineWidth = .02; X.stroke(); }
function skater(x, z, ph, c, hatT) { person({ x: x + Math.sin(T * .9 + ph) * .5, z, face: Math.cos(T * .9 + ph) > 0 ? 1 : -1, pose: 'wave', c, hat: hatT, seed: 120 + ph * 7 | 0, h: 1.7, expr: 'grin', lean: 8 * Math.cos(T * .9 + ph) }); }
function boat(x, z, s, c) { setLayer(z); X.save(); X.translate(x, Math.sin(T * 2 + x) * .05 * s); X.beginPath(); X.moveTo(-1.4 * s, -.4 * s); X.lineTo(1.4 * s, -.4 * s); X.lineTo(1 * s, .15 * s); X.lineTo(-1 * s, .15 * s); X.closePath(); fillInk(col(c), 2.4, PLUM);
  rect(-.04 * s, -2.6 * s, .08 * s, 2.2 * s); X.fillStyle = col('#4a3226'); X.fill(); X.beginPath(); X.moveTo(0, -2.5 * s); X.lineTo(1.1 * s, -.7 * s); X.lineTo(0, -.7 * s); X.closePath(); fillInk(col('#f2ead8'), 2.2, PLUM); X.restore(); }
function waterLines(z, c = '#8ab0d0') { setLayer(z, 0); X.beginPath(); for (let i = 0; i < 14; i++) { const x0 = -6 + ((i * 1.3 + T * .4) % 12), y0 = .15 + (i % 4) * .2; X.moveTo(x0, y0); X.quadraticCurveTo(x0 + .2, y0 - .05, x0 + .4, y0); } X.strokeStyle = col(c); X.lineWidth = .025; X.stroke(); }
function volcano(z, k) { setLayer(z); X.beginPath(); X.moveTo(-90, 0); X.lineTo(-18, -52); X.lineTo(-8, -50); X.lineTo(0, -55); X.lineTo(10, -50); X.lineTo(90, 0); X.closePath(); fillInk(col('#6a5a52'), 2.6, PLUM);
  X.beginPath(); X.moveTo(-18, -52); X.lineTo(-24, -40); X.lineTo(-12, -44); X.lineTo(-6, -36); X.lineTo(2, -45); X.lineTo(14, -40); X.lineTo(10, -50); X.lineTo(0, -55); X.closePath(); X.fillStyle = col('#4a3e3a'); X.fill();
  if (k > 0) { // Lava + Asche
    X.save(); X.globalCompositeOperation = 'lighter'; ell(-4, -55, 22 * k, 10 * k); X.fillStyle = `rgba(255,120,40,${.8 * k})`; X.fill(); X.restore();
    for (let i = 0; i < 26; i++) { const u = clamp(k * 1.6 - i / 40, 0, 1); if (u <= 0) continue; const r = (14 + i * 5) * u; ell(-4 + Math.sin(i * 1.7 + T) * i * 2.2, -60 - i * 11 * u, r, r * .8); X.fillStyle = col(i < 4 ? '#8a5a4a' : ['#6a6470', '#7a7480', '#5a5462'][i % 3]); X.fill(); }
    for (let i = 0; i < 14; i++) { const u = ((T * .9 + i / 14) % 1); const ang = -PI / 2 + (rnd(i) - .5) * 1.6; ell(-4 + Math.cos(ang) * u * 70, -55 + Math.sin(ang) * u * 70 + u * u * 50, 2.4, 2.4); X.fillStyle = `rgba(255,${140 + rnd(i * 3) * 80 | 0},60,${1 - u})`; X.fill(); } } }
function palm(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .6 * s, -2 * s, x + .3 * s, -4 * s); X.strokeStyle = col('#7a5a3a'); lw(9); X.stroke();
  for (let i = 0; i < 6; i++) { const a = -PI + i * PI / 5 + Math.sin(T * 2 + i) * .05; X.beginPath(); X.moveTo(x + .3 * s, -4 * s); X.quadraticCurveTo(x + .3 * s + Math.cos(a) * 1.2 * s, -4.5 * s + Math.sin(a) * .6 * s, x + .3 * s + Math.cos(a) * 2 * s, -3.6 * s + Math.sin(a + .3) * .5 * s); X.strokeStyle = col('#2a7a3a'); lw(11); X.stroke(); } }
function dimSun(x, y, z, r, dim) { setLayer(z, 0); const g = X.createRadialGradient(x, y, r * .2, x, y, r * 2.2); g.addColorStop(0, `rgba(255,240,180,${.9 * (1 - dim * .8)})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
  ell(x, y, r, r); X.fillStyle = `rgb(${255 - dim * 90 | 0},${235 - dim * 100 | 0},${150 - dim * 40 | 0})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  if (dim > 0) for (let i = 0; i < 7; i++) { ell(x - r * 2 + ((i * .8 + T * .3) % 5) * r, y - r * .6 + (i % 3) * r * .5, r * 1.1, r * .4); X.fillStyle = `rgba(150,140,130,${.55 * dim})`; X.fill(); } }
function wheat(z, x0, x1, droop) { setLayer(z, 0); X.beginPath(); for (let x = x0; x < x1; x += .18) { const h = .55 + rnd(x * 10) * .2; X.moveTo(x, 0); X.quadraticCurveTo(x + droop * .1, -h * .6, x + droop * .25, -h + droop * .2); }
  X.strokeStyle = col(droop > .5 ? '#7a7a4a' : '#c8b04a'); X.lineWidth = .03; X.stroke(); }
function nineGrid(x, y, z, s, t0) { if (T < t0 - .3) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const snowy = [0, 1, 3, 4, 6, 8];
  for (let i = 0; i < 9; i++) { const k = eob((T - t0 + .3 - i * .06) / .3); if (k <= 0) continue; const cx = (i % 3 - 1) * .62, cy = ((i / 3 | 0) - 1) * .62; X.save(); X.translate(cx, cy); X.scale(k, k);
    rect(-.27, -.27, .54, .54); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.beginPath(); X.moveTo(-.12, .14); X.lineTo(0, -.18); X.lineTo(.12, .14); X.closePath(); X.fillStyle = '#2a6a42'; X.fill();
    const sn = snowy.includes(i) && T > t0 + .6 + snowy.indexOf(i) * .12; if (sn) { X.beginPath(); X.moveTo(-.07, -.03); X.lineTo(0, -.18); X.lineTo(.07, -.03); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); rect(-.27, .14, .54, .13); X.fill();
      X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a8ad0'; X.fillText('❄', .17, -.12); }
    X.restore(); }
  X.restore(); X.textAlign = 'left'; }
function writeDesk(x, z) { deskT(x, z, 1.6); setLayer(z, 0); rect(x - .3, -.93, .6, .08); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  ell(x + .55, -.92, .08, .06); X.fillStyle = '#1e1b22'; X.fill(); const fl = 1 + .1 * Math.sin(T * 15); rect(x - .7, -1.15, .08, .28); X.fillStyle = '#f4ead0'; X.fill(); ell(x - .66, -1.2 * fl, .035, .07 * fl); X.fillStyle = '#ffc84a'; X.fill(); }

// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w || 'town';
  if (w === 'town') { const sn = !!o.snow; sky(); if (!sn) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = 'rgba(128,134,146,.62)'; X.fillRect(0, 0, W, H); } ridge(1800, sn ? '#8aa0b8' : '#6a7e7a', -60, 60, 0.0026, 5.3, .3); lawn(600, sn ? '#dfe6ee' : '#7a9268');
    for (let i = 0; i < 14; i++) sn ? pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)) : bareTree(260, -170 + i * 26 + rnd(i) * 10, 2.4 + rnd(i * 3));
    lawn(140, sn ? '#e3e9f0' : '#6e8a5e'); house2(-14, 40, 1.1, '#c9b48a', sn); house2(14, 46, 1.2, '#b9a07a', sn); house2(-3, 62, 1.0, '#d0bc92', sn);
    for (const [x, s] of [[-22, 1.6], [19, 1.4], [26, 1.8]]) sn ? pine(30, x, s) : bareTree(30, x, s);
    house2(5, 22, 1.0, '#d8c49a', sn); lawn(12, sn ? '#eef2f7' : '#5e7656', -60, 60); if (!sn) puddles(-2.2); return; }
  if (w === 'village') { village(); return; }
  if (w === 'thames') { sky(); oldLondon(420); if (o.frozen) { lawn(300, '#e6ecf2'); lawn(220, '#cfe2ee'); fairTent(-14, 70, 2.2, '#c8323a'); fairTent(8, 90, 2.4, '#2a6ad0'); fairTent(24, 64, 2.0, '#3a8a5a'); fairTent(-30, 110, 2.6, '#e0a030');
      lawn(14, '#d8e8f2', -60, 60); iceCracks(-2.1); }
    else { lawn(300, '#a8a898'); lawn(90, '#4f6f92'); boat(-7, 40, 1.6, '#7a4a32'); boat(8, 60, 2.0, '#5a3a2a'); waterLines(20, '#7a9ab8'); waterLines(12, '#7a9ab8'); lawn(5, '#8a8478', -60, 60);
      setLayer(5, 0); rect(-60, 0, 120, .3); X.fillStyle = col('#6a6458'); X.fill(); } return; }
  if (w === 'island') { sky(); lawn(900, '#3a8ab0'); volcano(700, o.erupt || 0); lawn(160, '#3a8ab0'); waterLines(160, '#8ac8e0'); lawn(40, '#e8d49a'); palm(30, -14, 2.2); palm(36, 16, 2.6); palm(22, 9, 1.6); lawn(12, '#e8d8a8', -60, 60); return; }
  if (w === 'field') { sky(); ridge(1800, '#6a7a72', -60, 70, 0.0026, 5.3, .3); lawn(600, o.snow ? '#d8e0e6' : '#7a8a5a'); house2(-12, 50, 1.1, '#c9b48a', o.snow); house2(10, 60, 1.0, '#b9a07a', o.snow);
    lawn(30, o.snow ? '#e2e8ee' : '#8a9a5a'); lawn(12, o.snow ? '#e8edf2' : '#7a8a52', -60, 60); wheat(-2.05, -4.5, 4.5, o.droop || 0); return; }
  if (w === 'parlor') { parlor({ wall: o.wall || '#7a6a52', wall2: o.wall2 || '#6a5a44' }); if (o.shelf) { shelf(-2.6, -2.2, 8, 2.4); for (let i = 0; i < 7; i++) { setLayer(7.98, 0); rect(-3.6 + i * .3, -2.75, .24, .55); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#7a5a2a'][i % 4]); X.fill(); ink(2, PLUM); } }
    return; }
  village();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bi = B('ice'), bb = B('boy'), bv = B('volcano'), bs = B('snow'), bk = B('books'), bc = B('cards'), bm = B('warm'), bp = B('payoff');
  const tTraum = w('Traum'), tWeiss = w('weißer'), tStammt = w('stammt'), tEiszeit = w('Eiszeit'),
    tWeisst = w('Weißt'), tIm = w('Im', bw.s), tFlach = w('Flachland'), tKein = w('kein'), tSchnee = w('Schnee', bw.s), tDie = w('Die', bw.s), tChance = w('Chance'), t20 = w('20'),
    tDoch = w('Doch'), tKleinen = w('Kleinen', bi.s), tEis1 = w('Eiszeit', bi.s), tDieW = w('Die', bi.s + 1), tBitter = w('bitterkalt'), tIn = w('In', bi.s), tThemse = w('Themse', bi.s), tFror = w('fror'), tJahrm = w('Jahrmärkte'),
    t1812 = w('1812'), tJunge = w('Junge'), tCharles = w('Charles'),
    t1815 = w('1815'), tTamb = w('Tambora'), tSeine = w('Seine'), tSchwefel = w('Schwefelwolken'), tDimm = w('dimmten'), t1816 = w('1816'), tOhne = w('ohne'), tImJ = w('Im', bv.s + 3), tJuli = w('Juli'), tSchneite = w('schneite'), tAlb = w('Alb'),
    tSechs = w('Sechs'), tNeun = w('neun'), tSchneeS = w('Schnee', bs.s),
    tAls = w('Als'), tSchrieb = w('schrieb'), tBuecher = w('Bücher'), t1843 = w('1843'), tGesch = w('Weihnachtsgeschichte'), tEisig = w('Eisige'), tFrost = w('Frost'), tSchneeB = w('Schnee', bk.s),
    tLeser = w('Leser'), tLiebten = w('liebten'), tKarten = w('Weihnachtskarten'), tVersch = w('verschneite'), tUnd = w('und', bc.s), tHaengen = w('hängen'),
    tNur = w('Nur'), tEnde = w('Ende'), tNach = w('Nach'), t1814 = w('1814'), tNie = w('nie'), tUndB = w('Und', bm.s), tLetzte = w('letzte'), t2010 = w('2010'),
    tTraeumen = w('träumen', bp.s), tWetter = w('Wetter'), tKindheit = w('Kindheit'), tUndP = w('Und', bp.s), tNiesel = w('Nieselregen');
  KICKS = [{ t: tWeiss, a: 7 }, { t: tEiszeit, a: 14 }, { t: tKein, a: 9 }, { t: t20, a: 10 }, { t: tEis1, a: 9 }, { t: tBitter, a: 9 }, { t: tFror, a: 8 }, { t: tJahrm, a: 9 }, { t: t1812, a: 8 }, { t: tCharles, a: 10 },
    { t: tTamb, a: 15 }, { t: tDimm, a: 8 }, { t: t1816, a: 9 }, { t: tOhne, a: 11 }, { t: tSchneite, a: 12 }, { t: tSechs, a: 8 }, { t: tSchneeS, a: 10 }, { t: tSchrieb, a: 7 }, { t: tGesch, a: 10 }, { t: tFrost, a: 8 },
    { t: tLiebten, a: 8 }, { t: tVersch, a: 9 }, { t: tHaengen, a: 8 }, { t: tEnde, a: 11 }, { t: tNie, a: 9 }, { t: t2010, a: 10 }, { t: tKindheit, a: 10 }, { t: tNiesel, a: 14 }];
  TREMORS = [{ a: tEiszeit - .1, b: tEiszeit + .7, amp: 1.4 }, { a: tTamb - .1, b: tTamb + 1.4, amp: 3.0 }, { a: tOhne - .1, b: tOhne + .7, amp: 1.4 }, { a: tEnde - .1, b: tEnde + .5, amp: 1.2 }, { a: tNiesel - .1, b: tNiesel + .6, amp: 1.4 }];
  DANGER = [tTamb, tOhne];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), GREY = () => ({ gold: .0, night: .12 }), COLD = () => ({ gold: .05, night: .1 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .5, night: .3 }), EVE = () => ({ gold: .3, night: .55 }), DIM = () => ({ gold: .2, night: .5 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.6 }, o)); person(p); return p; };
  const dreamSnow = (x, y, t0, s = 1) => thought(x, y, -2.2, t0, s, () => { rect(-.55, -.3, 1.1, .6); X.save(); X.beginPath(); X.ellipse(0, 0, .62, .38, 0, 0, 2 * PI); X.clip();
      rect(-.7, -.4, 1.4, .8); X.fillStyle = '#5a7ac0'; X.fill(); rect(-.7, .1, 1.4, .4); X.fillStyle = '#ffffff'; X.fill();
      X.beginPath(); X.moveTo(-.4, .12); X.lineTo(-.25, -.15); X.lineTo(-.1, .12); X.closePath(); X.fillStyle = '#2a6a42'; X.fill(); X.beginPath(); X.moveTo(-.33, 0); X.lineTo(-.25, -.15); X.lineTo(-.17, 0); X.closePath(); X.fillStyle = '#fff'; X.fill();
      rect(.05, -.02, .3, .16); X.fillStyle = '#c8784a'; X.fill(); X.beginPath(); X.moveTo(.0, -.02); X.lineTo(.2, -.17); X.lineTo(.4, -.02); X.closePath(); X.fillStyle = '#fff'; X.fill();
      for (let i = 0; i < 14; i++) { ell(-.55 + rnd(i * 3) * 1.1, -.35 + ((rnd(i * 7) * .7 + T * .2) % .7), .018, .018); X.fillStyle = '#fff'; X.fill(); } X.restore(); });
  const family = (t, o = {}) => { P(vater, { x: -1.15, face: 1, pose: o.vp || 'hold', item: 'umbrella', uc: '#2a6ad0', expr: o.e1 || 'worried' });
    P(mutter, { x: 1.1, face: -1, pose: o.mp || 'idle', expr: o.e2 || 'worried' }); P(kind, { x: .05, face: 1, pose: o.kp || 'idle', expr: o.e3 || 'worried', z: -2.8 }); };
  SHOTS = [
    // H1 Traum von weißer Weihnacht – Kind im Regen träumt von Schnee
    { s: 0, e: tStammt - .05, light: GREY, cam: C(0, tStammt, -10.3, -9.6, -2), fx: () => { rainfall(150, .5); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e3: 'grin', kp: 'point' }); dreamSnow(.35, -2.85, tTraum - .1, 1.2); L1(.05, 'WEISSE WEIHNACHT?', .5); } },
    // H2 Eiszeit
    { s: tStammt - .05, e: bw.s, light: COLD, cam: C(tStammt, bw.s, -9.9, -9.4, 2), fx: () => { snowfall(120); flash(tEiszeit, .45, '200,230,255'); },
      draw: t => { bgPass({ w: 'thames', frozen: 1 }); skater(-1.2, -2.6, 0, '#2e3a5a', 'tophat'); skater(1.1, -2.7, 2, '#7a3a5a', 'bonnet'); P(boyD, { x: .05, face: 1, pose: 'cheer', expr: 'grin', z: -2.8 });
        L1(tStammt - .05, 'STAMMT AUS EINER', .5); L2(t, tEiszeit - .1, 'EISZEIT!', .7, '#8ad8ff'); } },
    // W1 Weißt du warum?
    { s: bw.s, e: tIm - .05, light: GREY, cam: C(bw.s, tIm, -10.0, -9.5, -2), fx: () => { rainfall(150, .5); qmarks(0, -2.85, -2.4, tWeisst + .1, 3, .42); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'shock', e2: 'shock', e3: 'shock', kp: 'shock' }); L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Flachland: meist kein Schnee
    { s: tIm - .05, e: tDie - .05, light: GREY, cam: C(tIm, tDie, -10.3, -9.6, 2), fx: () => { rainfall(170, .55); },
      draw: t => { bgPass({ w: 'town' }); P(kind, { x: -.6, face: 1, pose: t > tKein ? 'shock' : 'idle', expr: t > tKein ? 'shock' : 'worried', z: -2.7 }); snowman(.7, -2.35, .9, t > tKein ? 1 - clamp((t - tKein) / 1.2, 0, .75) : 1);
        L1(tIm - .05, 'IM FLACHLAND:', .54); L2(t, tKein - .1, 'MEIST KEIN SCHNEE', .5, '#ff9a4a'); } },
    // W3 Chance höchstens 20 %
    { s: tDie - .05, e: bi.s, light: GREY, cam: C(tDie, bi.s, -10.0, -9.5, -2), fx: () => { rainfall(130, .45); },
      draw: t => { bgPass({ w: 'town' }); bigCal(.45, -2.75, -2.3, .85, t > t20 - .1 ? 'MAX. 20 %' : '…', 'CHANCE', gk(tChance - .1), '#3a6ad0'); P(vater, { x: -1.0, face: 1, pose: 'hold', item: 'umbrella', uc: '#c8323a', expr: t > t20 ? 'worried' : 'neutral' });
        L1(tDie - .05, 'WEISSE WEIHNACHT?', .5); } },
    // I1 Kleine Eiszeit
    { s: bi.s, e: tDieW - .05, light: COLD, cam: C(bi.s, tDieW, -10.2, -9.5, 2), fx: () => { snowfall(140); },
      draw: t => { bgPass({ w: 'village' }); P(georg, { x: -1.1, face: 1, pose: 'point', expr: 'grin' }); P(lady, { x: 1.1, face: -1, pose: 'idle', expr: 'grin' });
        L1(bi.s, 'VOR GUT 200 JAHREN', .5); L2(t, tKleinen - .1, 'KLEINE EISZEIT', .58, '#8ad8ff'); } },
    // I2 lang und bitterkalt
    { s: tDieW - .05, e: tIn - .05, light: () => ({ gold: 0, night: .35 }), cam: C(tDieW, tIn, -10.0, -9.5, -3), fx: () => { snowfall(260); },
      draw: t => { bgPass({ w: 'village' }); const sh = Math.sin(T * 40) * .02; P(georg, { x: -.95 + sh, face: 1, pose: 'shock', expr: 'worried', hat: 'wool', c: '#5a4a3a' }); P(lady, { x: .95 - sh, face: -1, pose: 'shock', expr: 'worried', hat: 'scarf' });
        if (t > tBitter) { sweat(-.8, -1.8, -2.65, tBitter); } L1(tDieW - .05, 'DIE WINTER:', .58); L2(t, tBitter - .1, 'LANG & BITTERKALT', .48, '#8ad8ff'); } },
    // I3 Themse gefroren – Jahrmarkt
    { s: tIn - .05, e: bb.s, light: () => ({ gold: .25 }), cam: C(tIn, bb.s, -10.3, -9.6, 2), fx: () => { snowfall(80); sparkle(0, -2.3, -2.3, tJahrm, .5, 8); },
      draw: t => { bgPass({ w: 'thames', frozen: 1 }); skater(-1.15, -2.6, 0, '#2e3a5a', 'tophat'); skater(1.15, -2.65, 2.5, '#7a3a5a', 'bonnet'); if (t > tJahrm - .2) P(boyD, { x: 0, face: 1, pose: 'cheer', expr: 'grin', z: -2.8, jump: -.06 * Math.abs(Math.sin(t * 6)) });
        L1(tIn - .05, 'LONDON: DIE THEMSE FRIERT ZU', .4); L2(t, tJahrm - .1, 'JAHRMARKT AUF DEM EIS!', .44, '#ffe14d'); } },
    // B1 1812 – ein Junge
    { s: bb.s, e: tCharles - .05, light: ROOM, cam: C(bb.s, tCharles, -10.1, -9.5, -2), fx: () => { sparkle(.6, -1.0, -2.3, tJunge, .45, 6); },
      draw: t => { bgPass({ w: 'parlor', wall: '#6a5a72', wall2: '#5a4a62' }); cradle(.6, -2.35, 1.0); P(lady, { x: -.9, face: 1, pose: 'point', expr: 'grin', hat: 'bun' });
        bigCal(-.1, -3.0, -2.3, .7, '1812', 'ENGLAND', gk(t1812 - .1)); L1(bb.s, 'EIN JUNGE KOMMT ZUR WELT', .42); } },
    // B2 Charles Dickens
    { s: tCharles - .05, e: bv.s, light: ROOM, cam: C(tCharles, bv.s, -9.8, -9.4, 2), fx: () => { sparkle(0, -1.0, -2.3, tCharles, .5, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#6a5a72', wall2: '#5a4a62' }); cradle(0, -2.35, 1.1); P(lady, { x: -1.0, face: 1, pose: 'cheer', expr: 'grin', hat: 'bun' }); P(georg, { x: 1.05, face: -1, pose: 'cheer', expr: 'grin' });
        L1(tCharles - .05, 'SEIN NAME:', .58); L2(t, tCharles - .1, 'CHARLES DICKENS', .56, '#ffe14d'); } },
    // V1 1815 Tambora
    { s: bv.s, e: tSeine - .05, light: () => ({ gold: .45, night: clamp((T - tTamb) / 2, 0, .3) }), cam: C(bv.s, tSeine, -10.4, -9.7, -2), fx: () => { flash(tTamb, .7, '255,170,80'); },
      draw: t => { bgPass({ w: 'island', erupt: clamp((t - tTamb + .15) / 1.6, 0, 1) }); P(islander, { x: -1.1, face: 1, pose: t > tTamb ? 'shock' : 'idle', expr: t > tTamb ? 'shock' : 'grin' }); P(islander, { x: 1.05, face: -1, pose: t > tTamb ? 'shock' : 'idle', expr: t > tTamb ? 'shock' : 'grin', c: '#3a8a7a', seed: 118, hat: 'bun' });
        L1(bv.s, '1815, INDONESIEN', .52); L2(t, tTamb - .1, 'VULKAN TAMBORA!', .54, '#ff5a4a'); } },
    // V2 Schwefelwolken dimmen die Sonne
    { s: tSeine - .05, e: t1816 - .05, light: () => ({ gold: .15, night: .2 + clamp((T - tDimm) / 1.5, 0, .3) }), cam: C(tSeine, t1816, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'field' }); dimSun(.35, -2.9, -2.3, .55, clamp((t - tSchwefel + .2) / 1.4, 0, 1)); P(farmer, { x: -1.05, face: 1, pose: 'point', expr: t > tDimm ? 'worried' : 'neutral' });
        L1(tSeine - .05, 'SCHWEFELWOLKEN', .54); L2(t, tDimm - .1, 'DIMMEN DIE SONNE', .5, '#ff9a4a'); } },
    // V3 1816 Jahr ohne Sommer
    { s: t1816 - .05, e: tImJ - .05, light: () => ({ gold: .05, night: .45 }), cam: C(t1816, tImJ, -10.2, -9.5, -2), fx: () => { flash(tOhne, .3, '160,170,200'); },
      draw: t => { bgPass({ w: 'field', droop: 1 }); P(farmer, { x: -1.05, face: 1, pose: t > tOhne ? 'shock' : 'idle', expr: t > tOhne ? 'shock' : 'worried' }); P(farmer, { x: 1.05, face: -1, pose: 'shock', expr: 'worried', hat: 'scarf', c: '#5a6a4a', seed: 114 });
        L1(t1816 - .05, '1816 IN EUROPA:', .52); L2(t, tOhne - .1, 'JAHR OHNE SOMMER', .54, '#ff5a4a'); } },
    // V4 Schnee im Juli
    { s: tImJ - .05, e: bs.s, light: () => ({ gold: .05, night: .3 }), cam: C(tImJ, bs.s, -10.0, -9.5, 2), fx: () => { if (T > tSchneite - .3) snowfall(170); },
      draw: t => { bgPass({ w: 'field', droop: 1, snow: t > tSchneite + .6 }); wallCal(.55, -2.75, -2.3, .85, 'JULI', '1816', gk(tImJ - .1)); P(farmer, { x: -1.0, face: 1, pose: t > tSchneite ? 'shock' : 'point', expr: t > tSchneite ? 'shock' : 'worried' });
        L1(tImJ - .05, 'SCHNEE IM JULI!', .58); L2(t, tAlb - .25, 'SCHWÄBISCHE ALB', .48, '#8ad8ff'); } },
    // S1 6 von 9 Weihnachten im Schnee
    { s: bs.s, e: bk.s, light: EVE, cam: C(bs.s, bk.s, -10.3, -9.6, -2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'village' }); nineGrid(.5, -2.85, -2.3, .85, tSechs); snowman(-.2, -2.32, .7); P(boyD, { x: -1.05, face: 1, pose: t > tSchneeS ? 'cheer' : 'point', expr: 'grin', jump: t > tSchneeS ? -.07 * Math.abs(Math.sin(t * 6)) : 0 });
        L1(bs.s, '6 VON 9 WEIHNACHTEN', .5); L2(t, tSchneeS - .1, 'IM SCHNEE!', .66, '#8ad8ff'); } },
    // K1 Als Erwachsener schrieb er
    { s: bk.s, e: t1843 - .05, light: ROOM, cam: C(bk.s, t1843, -10.0, -9.5, 2), fx: () => { if (T > tSchrieb) { setLayer(-2.3, 0); for (let i = 0; i < 6; i++) { const u = ((T * .5 + i / 6) % 1); ell(.2 + u * .8, -1.0 - u * 1.6 + Math.sin(u * 8 + i) * .1, .035, .035); X.fillStyle = `rgba(255,255,255,${1 - u})`; X.fill(); } } },
      draw: t => { bgPass({ w: 'parlor', shelf: 1 }); setLayer(8, 0); windowAt(2.6, -1.4, 8, 1.4, 1.9, '#2a3a78'); writeDesk(.15, -2.35); P(writer, { x: -.75, face: 1, pose: 'hold', item: 'quill', expr: 'grin' });
        L1(bk.s, 'ALS ERWACHSENER', .52); L2(t, tSchrieb - .1, 'SCHRIEB ER DIE WINTER AUF', .4, '#ffe14d'); } },
    // K2 1843 Weihnachtsgeschichte
    { s: t1843 - .05, e: tEisig - .05, light: ROOM, cam: C(t1843, tEisig, -10.0, -9.5, -2), fx: () => { sparkle(.45, -2.6, -2.3, tGesch, .55, 8); },
      draw: t => { bgPass({ w: 'parlor', shelf: 1 }); book(.45, -2.6, -2.3, 1.0, gk(t1843 - .1), 'EINE|WEIHNACHTS-|GESCHICHTE|1843'); P(writer, { x: -1.0, face: 1, pose: t > tGesch ? 'cheer' : 'point', expr: 'grin' });
        L1(t1843 - .05, '1843 ERSCHEINT', .54); L2(t, tGesch - .1, 'SEINE WEIHNACHTSGESCHICHTE', .38, '#ffe14d'); } },
    // K3 Eisige Kälte, Frost und Schnee
    { s: tEisig - .05, e: bc.s, light: EVE, cam: C(tEisig, bc.s, -9.9, -9.4, 2), fx: () => { snowfall(200); },
      draw: t => { bgPass({ w: 'village' }); P(georg, { x: -1.0, face: 1, pose: 'hold', item: 'bookI', expr: 'grin', must: '#4a3226' }); P(lady, { x: 1.0, face: -1, pose: 'hold', item: 'bookI', expr: 'grin' });
        L1(tEisig - .05, 'EISIGE KÄLTE', .56); L2(t, tFrost - .1, 'FROST & SCHNEE', .58, '#8ad8ff'); } },
    // C1 Die Leser liebten es
    { s: bc.s, e: tKarten - .05, light: ROOM, cam: C(bc.s, tKarten, -10.1, -9.5, -2), fx: () => { sparkle(0, -2.1, -2.3, tLiebten, .5, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#7a5a5a', wall2: '#6a4a4a' }); xmasTree(.1, -2.3, .85); P(georg, { x: -1.1, face: 1, pose: t > tLiebten ? 'cheer' : 'hold', item: t > tLiebten ? null : 'bookI', expr: 'grin' });
        P(lady, { x: 1.1, face: -1, pose: 'hold', item: 'bookI', expr: 'grin' }); L1(bc.s, 'DIE LESER', .62); L2(t, tLiebten - .1, 'LIEBTEN ES!', .64, '#ffe14d'); } },
    // C2 Weihnachtskarten: verschneite Dörfer
    { s: tKarten - .05, e: tUnd - .05, light: ROOM, cam: C(tKarten, tUnd, -10.0, -9.5, 2), fx: () => { sparkle(.45, -2.7, -2.3, tVersch, .55, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#7a5a5a', wall2: '#6a4a4a' }); bigCard(.45, -2.7, -2.3, 1.9, gk(tKarten - .1), 'FROHE WEIHNACHTEN'); P(lady, { x: -1.0, face: 1, pose: 'hold', item: 'card', expr: 'grin' });
        L1(tKarten - .05, 'WEIHNACHTSKARTEN', .54); L2(t, tVersch - .1, 'VERSCHNEITE DÖRFER', .48, '#8ad8ff'); } },
    // C3 Das Bild blieb hängen
    { s: tUnd - .05, e: bm.s, light: EVE, cam: C(tUnd, bm.s, -10.2, -9.5, -2), fx: () => { snowfall(90); },
      draw: t => { bgPass({ w: 'village' }); for (let i = 0; i < 5; i++) bigCard(-1.2 + i * .6, -3.0 + (i % 2) * .35, -2.25, .7, gk(tUnd + i * .12 - .1), ''); P(kind, { x: -.7, face: 1, pose: 'cheer', expr: 'grin', z: -2.7 }); P(mutter, { x: .9, face: -1, pose: 'hold', item: 'card', expr: 'grin' });
        L1(tUnd - .05, 'DAS BILD', .62); L2(t, tHaengen - .25, 'BLIEB HÄNGEN', .62, '#ffe14d'); } },
    // M1 Die Kleine Eiszeit ging zu Ende
    { s: bm.s, e: tNach - .05, light: () => ({ gold: .35 }), cam: C(bm.s, tNach, -10.2, -9.6, 2), fx: () => { sparkle(.4, -3.0, -2.3, tEnde, .5, 7); },
      draw: t => { bgPass({ w: 'village' }); dimSun(.45, -3.0, -2.3, .5, 0); snowman(-.1, -2.33, .8, 1 - clamp((t - tEnde + .3) / 1.5, 0, .8)); P(georg, { x: -1.15, face: 1, pose: t > tEnde ? 'shock' : 'idle', expr: t > tEnde ? 'shock' : 'neutral' });
        L1(bm.s, 'DIE KLEINE EISZEIT', .52); L2(t, tEnde - .1, 'GING ZU ENDE', .6, '#ff9a4a'); } },
    // M2 Nach 1814: nie wieder Jahrmarkt auf der Themse
    { s: tNach - .05, e: tUndB - .05, light: GREY, cam: C(tNach, tUndB, -10.0, -9.5, -2), fx: () => { rainfall(90, .35); if (T > tNie) { cross(.0, -2.75, -2.2, .38, clamp((T - tNie) / .4, 0, 1)); } },
      draw: t => { bgPass({ w: 'thames' }); P(georg, { x: -1.15, face: 1, pose: 'point', expr: 'worried', hat: 'tophat' }); P(boyD, { x: 1.1, face: -1, pose: t > tNie ? 'shock' : 'idle', expr: t > tNie ? 'shock' : 'worried', z: -2.7 });
        L1(tNach - .05, 'NACH 1814:', .6); L2(t, tNie - .1, 'NIE WIEDER EIS-JAHRMARKT', .4, '#ff9a4a'); } },
    // M3 Bei uns: letzte große weiße Weihnacht 2010
    { s: tUndB - .05, e: bp.s, light: EVE, cam: C(tUndB, bp.s, -10.2, -9.5, 2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'town', snow: 1 }); bigCal(.5, -2.75, -2.3, .85, '2010', 'ZULETZT', gk(t2010 - .1), '#3a6ad0'); P(kind, { x: -.95, face: 1, pose: 'cheer', expr: 'grin', z: -2.7 }); snowman(-.15, -2.34, .7);
        L1(tUndB - .05, 'LETZTE GROSSE', .54); L2(t, tLetzte, 'WEISSE WEIHNACHT', .54, '#8ad8ff'); } },
    // P1 Wir träumen vom Wetter aus Dickens' Kindheit
    { s: bp.s, e: tUndP - .05, light: GREY, cam: C(bp.s, tUndP, -10.2, -9.5, -2), fx: () => { rainfall(110, .4); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'grin', e2: 'grin', e3: 'grin', kp: 'cheer' }); dreamSnow(.3, -2.9, bp.s + .2, 1.25);
        L1(bp.s, 'WIR TRÄUMEN VOM WETTER', .44); L2(t, tKindheit - .25, 'AUS DICKENS’ KINDHEIT', .44, '#8ad8ff'); } },
    // P2 … und bekommen Nieselregen
    { s: tUndP - .05, e: 9999, light: GREY, cam: C(tUndP, tUndP + 3.5, -9.9, -9.4, 2), fx: () => { rainfall(220, .6); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'neutral', e2: 'neutral', e3: 'shock', kp: 'shock', vp: 'hold' }); snowman(1.9, -2.36, .55, .25);
        L1(tUndP - .05, 'UND BEKOMMEN…', .56); L2(t, tNiesel - .1, 'NIESELREGEN!', .7, '#8ad8ff'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}

build();
window.render = render;
