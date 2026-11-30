// helpers (from adventskalender-erfinder)
// ---------- helpers ----------
function qmarks(x, y, z, t0, n = 3, s = 1) {
  if (T < t0) return; setLayer(z, 0); X.font = `800 ${1.4 * s}px Poppins`; X.textAlign = 'center';
  for (let i = 0; i < n; i++) { const u = clamp((T - t0 - i * .25) / .35, 0, 1); if (u <= 0) continue; const k = eob(u);
    X.save(); X.translate(x + (i - (n - 1) / 2) * 1.6 * s, y - Math.sin(T * 2 + i) * .3 * s); X.scale(k, k); X.rotate(Math.sin(T * 1.7 + i) * .15);
    X.lineWidth = .18 * s; X.strokeStyle = PLUM; X.strokeText('?', 0, 0); X.fillStyle = '#ffe14d'; X.fillText('?', 0, 0); X.restore(); }
  X.textAlign = 'left';
}
function bubbleText(x, y, z, t0, txt, s = 1, fill = '#ffffff', tc = PLUM) {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0);
  X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.font = '800 .62px Poppins'; X.textAlign = 'center'; X.textBaseline = 'middle'; const w = X.measureText(txt).width;
  ell(0, 0, w / 2 + .32, .5); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.15, .42); X.lineTo(-.35, .8); X.lineTo(.1, .46); X.fillStyle = fill; X.fill();
  X.fillStyle = tc; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic';
}
function label(x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
}
function snowfall(n = 140) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sp = 40 + rnd(i) * 70, x = (rnd(i * 3) * W + Math.sin(T * .8 + i) * 30 + T * 12) % W, y = (rnd(i * 7) * H + T * sp) % H, r = 2 + rnd(i * 9) * 4;
    X.fillStyle = `rgba(255,255,255,${.5 + .5 * rnd(i * 5)})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); }
}
function warmGlow(a, cx = .5, cy = .42) {
  if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  const g = X.createRadialGradient(W * cx, H * cy, 50, W * cx, H * cy, H * .75); g.addColorStop(0, `rgba(255,190,100,${.45 * a})`); g.addColorStop(1, 'rgba(255,170,80,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
}
function lighter(c, d) { const a = hx(c); return [Math.min(255, a[0] + d), Math.min(255, a[1] + d), Math.min(255, a[2] + d)]; }
// ---------- props ----------
function plankWall(z, c1, c2, top = -16) {
  setLayer(z, 0); rect(-40, top, 80, -top); X.fillStyle = col(c1); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .55) { X.moveTo(x, top); X.lineTo(x, 0); } X.strokeStyle = col(c2); lw(2); X.stroke();
}
function windowAt(x, y, z, w, h, sky) {
  setLayer(z, 0); X.beginPath(); X.rect(x - w / 2, y - h, w, h); X.fillStyle = col(sky); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - h); X.moveTo(x - w / 2, y - h * .5); X.lineTo(x + w / 2, y - h * .5); X.strokeStyle = col('#3a2a20'); lw(4); X.stroke();
  rect(x - w / 2 - .1, y, w + .2, .14); X.fillStyle = col('#f2f5fa'); X.fill(); ink(2, PLUM);
}
function floorBoards(c, cl) {
  lawn(8, c, -40, 40, 0);
  for (const z of [7, 5.5, 4, 2.5, 1, -.5, -2, -3.5, -5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col(cl); lw(2.5); X.stroke(); }
}
function table(x, z, w = 2.2, c = '#7a4e2e') { setLayer(z, 0); rect(x - w / 2, -.82, w, .12); fillInk(col(c), 3, PLUM); rect(x - w / 2 + .1, -.7, .1, .7); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.7, .1, .7); X.fill(); ink(2, PLUM); }
// ---------- hats ----------
const _hat = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'tophat') { rect(-.62 * hw, top + .08 * HH, 1.24 * hw, .08 * HH); X.fillStyle = col('#1f1c26', 0, 0); X.fill(); X.stroke();
    rect(-.36 * hw, top - .55 * HH, .72 * hw, .65 * HH); X.fillStyle = col('#26222e', 0, 0); X.fill(); X.stroke(); rect(-.36 * hw, top - .02 * HH, .72 * hw, .08 * HH); X.fillStyle = col('#7a2a2a', 0, 0); X.fill(); }
  else if (t === 'wool') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#7a6a4a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#5a4a34', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'bun') { ell(0, top + .1 * HH, .44 * hw, .22 * HH); X.fillStyle = col('#6a3e26', 0, 0); X.fill(); ell(0, top - .1 * HH, .17 * hw, .14 * HH); X.fill(); X.stroke(); }
  else if (t === 'scarf') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .42 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#8a3a4a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'beanie') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#d23a3a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#f2f2f2', 0, 0); X.fill(); X.stroke(); ell(0, top - .24 * HH, .12 * hw, .12 * hw); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); }
  else { X.restore(); return _hat(t, hy, HH, hw, f, lift); }
  X.restore();
};
function lhouse(x, z, s, c, smoke = true) {
  setLayer(z); const w = 4 * s, h = 2.6 * s;
  rect(x - w / 2, -h, w, h); fillInk(col(c), 2.6, PLUM);
  X.beginPath(); for (const xx of [-.5, -.17, .17, .5]) { X.moveTo(x + xx * w, -h); X.lineTo(x + xx * w, 0); } X.moveTo(x - w / 2, -h / 2); X.lineTo(x + w / 2, -h / 2);
  X.moveTo(x - w / 2, -h / 2); X.lineTo(x - w * .17, -h); X.moveTo(x + w / 2, -h / 2); X.lineTo(x + w * .17, -h); X.strokeStyle = col('#4a3226'); lw(5); X.stroke();
  for (const wx of [-.33, .33]) { rect(x + wx * w - .3 * s, -h * .85, .6 * s, .55 * s); X.fillStyle = GOLD > .25 || NIGHT > .3 ? '#ffd27a' : col('#c9dcef'); X.fill(); ink(2.2, PLUM); }
  rect(x - .35 * s, -1.2 * s, .7 * s, 1.2 * s); fillInk(col('#5a3a22'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.7 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.closePath(); fillInk(col('#4c5468'), 2.6, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.7 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.lineTo(x + w / 2, -h + .1); X.lineTo(x, -h - 2.3 * s); X.lineTo(x - w / 2, -h + .1); X.closePath(); X.fillStyle = col('#f2f5fa'); X.fill();
  rect(x + w * .22, -h - 2.1 * s, .5 * s, 1.1 * s); fillInk(col('#8a5a46'), 2.2, PLUM);
  if (smoke) for (let i = 0; i < 5; i++) { const u = ((T * .25 + i / 5) % 1), sx = x + w * .22 + .25 * s + Math.sin(u * 5 + x) * .4 * s, sy = -h - 2.2 * s - u * 3.5 * s, r = (.25 + u * .6) * s;
    ell(sx, sy, r, r * .8); X.fillStyle = `rgba(235,235,240,${.7 * (1 - u)})`; X.fill(); }
}
function pine(z, x, s) {
  setLayer(z); rect(x - .15 * s, -1 * s, .3 * s, 1 * s); X.fillStyle = col('#4a3424'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.6 - k * .7) * s, yb = -.8 * s - k * 1.3 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 2.1 * s); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(['#24503a', '#2a5a42', '#30644a'][k]); X.fill(); ink(2.2, PLUM);
    X.beginPath(); X.moveTo(x - w * .3, yb - .5 * s); X.lineTo(x, yb - 2.1 * s); X.lineTo(x + w * .3, yb - .5 * s); X.quadraticCurveTo(x, yb - 1.1 * s, x - w * .3, yb - .5 * s); X.fillStyle = col('#f1f4f8'); X.fill(); }
}
function village() {
  sky();
  ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3);
  lawn(600, '#dfe6ee');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#e3e9f0');
  lhouse(-14, 40, 1.1, '#c9b48a'); lhouse(14, 46, 1.2, '#b9a07a'); lhouse(-4, 60, 1.0, '#d0bc92');
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  lhouse(4, 20, 1.0, '#d8c49a');
  lawn(12, '#e9eef4', -60, 60);
}
function parlor(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#7d5f7a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#6c4f69'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(2.6, -1.4, 8, 1.4, 1.9, NIGHT > .4 ? '#2a3a78' : '#bcd3ea');
  floorBoards('#6a4630', '#523522');
}
function street() {
  sky(); ridge(1800, '#56658a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#cfd8e6');
  const cols = ['#b06a52', '#c49a74', '#8a6a7a', '#9a7a52', '#7a8a9a'];
  setLayer(40);
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3;
    rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 3.3, -h); X.lineTo(x, -h - 2.6); X.lineTo(x + 3.3, -h); X.closePath(); fillInk(col('#4a4058'), 2.4, PLUM);
    for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) { rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = col('#3a3456'); X.fill(); ink(2.4, PLUM); }
  }
  lawn(30, '#dfe6ef');
}
function modernRoom() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5f7f9a'); X.fill();
  rect(-40, -4.2, 80, -12); X.fillStyle = col('#4d6a84'); X.fill();
  windowAt(-2.6, -1.1, 8, 2.0, 2.2, '#26336a');
  floorBoards('#9a7450', '#7a5a3c');
}
function signpost(x, z, txt) { setLayer(z, 0); rect(x - .06, -1.9, .12, 1.9); fillInk(col('#5a3c22'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .9, -1.9); X.lineTo(x + .75, -1.9); X.lineTo(x + .95, -1.67); X.lineTo(x + .75, -1.44); X.lineTo(x - .9, -1.44); X.closePath(); fillInk(col('#e9dfc4'), 2.4, PLUM);
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2a22'); X.fillText(txt, x, -1.56); X.textAlign = 'left';
  rect(x - .9, -1.95, 1.75, .07); X.fillStyle = col('#f4f7fb'); X.fill(); }
function coin(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * Math.abs(Math.cos(T * 4 + x * 3)) * .7 + .3 * k, k);
  ell(0, 0, r, r); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); ell(0, 0, r * .68, r * .68); X.strokeStyle = col('#c8901a', 0, 0); X.lineWidth = r * .12; X.stroke(); X.restore(); }
function coinRain(t0, z, n = 26, x0 = 0, spread = 3) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.2; if (dd < 0) continue; const y = -4.5 + dd * dd * 4.5 + rnd(i) * .5; if (y > -.08) continue; coin(x0 + (rnd(i * 3) - .5) * spread, y, z, .1); }
  const pile = clamp(d / 2, 0, 1); for (let i = 0; i < 18 * pile; i++) coin(x0 + (rnd(i * 9 + 1) - .5) * spread * .6, -.08 - (i % 4) * .05, z + .1, .1); }
function crown(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath();
  X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  for (const [cx, cc] of [[-.25, '#c8282e'], [0, '#2f6fd0'], [.25, '#3d8a5a']]) { ell(cx, -.1, .06, .06); X.fillStyle = cc; X.fill(); } X.restore(); }
// Barbarazweige – warum ein kahler Zweig an Weihnachten blüht
// ---------- hats: veil (Barbara), elder (father), headband ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  if (t === 'veil') { X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
    X.beginPath(); X.moveTo(-.5 * hw, hy + .55 * HH); X.quadraticCurveTo(-.66 * hw, top - .05 * HH, 0, top - .12 * HH); X.quadraticCurveTo(.66 * hw, top - .05 * HH, .5 * hw, hy + .55 * HH);
    X.lineTo(.36 * hw, hy + .5 * HH); X.quadraticCurveTo(.46 * hw, top + .25 * HH, 0, top + .1 * HH); X.quadraticCurveTo(-.46 * hw, top + .25 * HH, -.36 * hw, hy + .5 * HH); X.closePath();
    X.fillStyle = col('#e9dcc0', 0, 0); X.fill(); X.stroke();
    rect(-.42 * hw, top + .08 * HH, .84 * hw, .07 * HH); X.fillStyle = col('#c9a24a', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'elder') { X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
    X.beginPath(); X.moveTo(-.42 * hw, hy + .02 * HH); X.quadraticCurveTo(-.46 * hw, hy + .5 * HH, 0, hy + .7 * HH); X.quadraticCurveTo(.46 * hw, hy + .5 * HH, .42 * hw, hy + .02 * HH);
    X.quadraticCurveTo(.2 * hw, hy + .28 * HH, .05 * hw, hy + .2 * HH); X.quadraticCurveTo(-.15 * hw, hy + .28 * HH, -.42 * hw, hy + .02 * HH); X.closePath();
    X.fillStyle = col('#8a8494', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .12 * HH, 1.04 * hw, .1 * HH); X.fillStyle = col('#c9a24a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  return _hat2(t, hy, HH, hw, f, lift);
};
const barbara = (o) => Object.assign({ c: '#3a6ab0', hat: 'veil', belt: '#c9a24a', shoe: '#6a4428', seed: 21, h: 1.65, expr: 'smile' }, o);
const father = (o) => Object.assign({ c: '#6a2a3a', hat: 'elder', belt: '#c9a24a', shoe: '#3a2418', seed: 22, h: 1.85, expr: 'neutral' }, o);
const mom = (o) => Object.assign({ c: '#c0506a', hat: 'bun', belt: '#3a2a3a', shoe: '#2a1e16', seed: 31 }, o);
const dad = (o) => Object.assign({ c: '#3f7a5a', hat: 'beanie', belt: '#2a2a3a', shoe: '#2a1e16', seed: 32 }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.1, c: '#e0a030', hat: 'cap', belt: '#2a2a3a', shoe: '#2a1e16', seed: 33 }, o);

// ---------- branch with buds / blossoms ----------
const TW = (() => { const segs = [];
  function g(x, y, a, len, w, d, sd) { const x1 = x + Math.sin(a) * len, y1 = y - Math.cos(a) * len; segs.push({ x, y, x1, y1, w, d, tip: d >= 3 });
    if (d >= 3) return; const n = d === 0 ? 3 : 2;
    for (let i = 0; i < n; i++) { const fr = .45 + .5 * (i + 1) / (n + 1); const bx = x + (x1 - x) * fr, by = y + (y1 - y) * fr;
      g(bx, by, a + (i % 2 ? .55 : -.5) + (rnd(sd + i) - .5) * .3, len * (.55 + rnd(sd * 3 + i) * .15), w * .62, d + 1, sd * 7 + i + 1); }
    g(x1, y1, a + (rnd(sd + 9) - .5) * .35, len * .6, w * .7, d + 2, sd * 5 + 3); }
  g(0, 0, .05, .55, .05, 0, 3); return segs; })();
function flower(x, y, r, k, seed) { if (k <= 0) return; const rr = r * eob(k);
  X.save(); X.translate(x, y); X.rotate(seed);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; ell(Math.cos(a) * rr * .55, Math.sin(a) * rr * .55, rr * .5, rr * .38, a); X.fillStyle = col(i % 2 ? '#fbe4ec' : '#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .007; X.stroke(); }
  ell(0, 0, rr * .22, rr * .22); X.fillStyle = col('#f2c230', 0, 0); X.fill(); X.restore(); }
function branch(x, y, z, s, bloom = 0, rot = 0, frost = 0) {
  setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineCap = 'round';
  for (const g of TW) { X.beginPath(); X.moveTo(g.x, g.y); X.lineTo(g.x1, g.y1); X.strokeStyle = PLUM; X.lineWidth = g.w + .025; X.stroke(); X.strokeStyle = col(frost > .5 ? '#9a8a94' : '#6a4030', 0, 0); X.lineWidth = g.w; X.stroke(); }
  let i = 0;
  for (const g of TW) { if (g.d < 1) continue; i++;
    const pts = g.tip ? [[g.x1, g.y1]] : [[(g.x + g.x1) / 2, (g.y + g.y1) / 2]];
    for (const [px, py] of pts) { const kb = clamp(bloom * 1.6 - rnd(i * 13) * .6, 0, 1);
      ell(px, py, .028, .04); X.fillStyle = col(bloom > .05 ? '#7aa04a' : '#7a3a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .008; X.stroke();
      if (kb > 0) flower(px, py, .085, kb, i);
      if (frost > 0) { ell(px, py - .03, .03 * frost, .015 * frost); X.fillStyle = 'rgba(235,245,255,.9)'; X.fill(); } } }
  X.restore(); }
function vase(x, z, y0 = -.82, k = 1) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .14, y0); X.lineTo(x - .2, y0 - .5); X.lineTo(x + .2, y0 - .5); X.lineTo(x + .14, y0); X.closePath();
  X.fillStyle = 'rgba(190,220,240,.55)'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  X.beginPath(); X.moveTo(x - .15, y0 - .05); X.lineTo(x - .18, y0 - .32); X.lineTo(x + .18, y0 - .32); X.lineTo(x + .15, y0 - .05); X.closePath(); X.fillStyle = 'rgba(110,170,220,.55)'; X.fill(); }
function bowl(x, y, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .32, y - .2); X.quadraticCurveTo(x, y + .12, x + .32, y - .2); X.closePath(); fillInk(col('#a8683a'), 3, PLUM);
  ell(x, y - .2, .32, .06); X.fillStyle = col('#4a7aa8'); X.fill(); X.strokeStyle = PLUM; lw(2.4); X.stroke(); }
function snowflake(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath();
  for (let i = 0; i < 6; i++) { const a = i * PI / 3; X.moveTo(0, 0); X.lineTo(Math.cos(a) * r, Math.sin(a) * r); X.moveTo(Math.cos(a) * r * .6, Math.sin(a) * r * .6); X.lineTo(Math.cos(a + .5) * r * .85, Math.sin(a + .5) * r * .85); }
  X.strokeStyle = '#ffffff'; X.lineWidth = r * .22; X.lineCap = 'round'; X.stroke(); X.restore(); }
function iceBurst(x, y, z, t0, s = 1) { const u = (T - t0) / .9; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI, r = s * (.5 + 1.6 * u); X.globalAlpha = 1 - u * u; snowflake(x + Math.cos(a) * r, y + Math.sin(a) * r, .16 * s, u * 3 + i); } X.globalAlpha = 1; }
function thermo(x, y, z, lvl, k = 1, txt = '', hot = false) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-.1, -1.3, .2, 1.2); X.fillStyle = col('#f4f6fa', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  ell(0, 0, .17, .17); X.fillStyle = hot ? '#e0453a' : '#3a8ae0'; X.fill(); X.stroke();
  rect(-.05, -.12 - lvl * 1.05, .1, lvl * 1.05 + .05); X.fillStyle = hot ? '#e0453a' : '#3a8ae0'; X.fill();
  if (txt) { X.font = '800 .3px Poppins'; X.textAlign = 'left'; X.lineWidth = .07; X.strokeStyle = PLUM; X.strokeText(txt, .22, -.6); X.fillStyle = '#ffffff'; X.fillText(txt, .22, -.6); }
  X.restore(); }
function calendar(x, y, z, day, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-.5, -.6, 1, 1.1); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  rect(-.5, -.6, 1, .3); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('DEZEMBER', 0, -.38);
  X.font = '800 .6px Poppins'; X.fillStyle = col('#241726', 0, 0); X.fillText(String(day), 0, .32); X.restore(); X.textAlign = 'left'; }
function zzz(x, y, z, a = 1) { setLayer(z, 0); X.font = '800 .4px Poppins'; X.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const u = (T * .7 + i / 3) % 1; X.globalAlpha = a * Math.sin(u * PI); X.lineWidth = .08; X.strokeStyle = PLUM; X.strokeText('Z', x + u * .6 + i * .05, y - u * 1.1); X.fillStyle = '#ffffff'; X.fillText('Z', x + u * .6 + i * .05, y - u * 1.1); }
  X.globalAlpha = 1; X.textAlign = 'left'; }
// big bud character: open 0..1, awake 0..1
function budChar(x, y, z, s, open, awake, shiver = 0) { setLayer(z, 0); X.save(); X.translate(x + Math.sin(T * 40) * shiver * .03, y); X.scale(s, s);
  X.beginPath(); X.moveTo(0, 1.6); X.lineTo(0, .3); X.strokeStyle = PLUM; X.lineWidth = .2; X.stroke(); X.strokeStyle = col('#6a4030', 0, 0); X.lineWidth = .14; X.stroke();
  if (open > 0) { for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * .62 * open; const k = eob(open);
      X.save(); X.rotate(a + PI / 2); ell(0, -.55 * k - .2, .32 * k, .5 * k); X.fillStyle = col(i % 2 ? '#fbe4ec' : '#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore(); } }
  // bud body
  X.beginPath(); X.moveTo(0, -.75 - .1 * (1 - open)); X.quadraticCurveTo(.5, -.3, .38, .2); X.quadraticCurveTo(0, .45, -.38, .2); X.quadraticCurveTo(-.5, -.3, 0, -.75 - .1 * (1 - open)); X.closePath();
  X.fillStyle = col(open > .02 ? '#8ab04a' : '#8a4a32', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(0, -.7); X.quadraticCurveTo(.15, -.2, 0, .3); X.strokeStyle = col(open > .02 ? '#6a9038' : '#6a3424', 0, 0); X.lineWidth = .03; X.stroke();
  // face
  X.strokeStyle = PLUM; X.lineWidth = .04; X.lineCap = 'round';
  for (const sx of [-.15, .15]) { if (awake < .5) { X.beginPath(); X.arc(sx, -.12, .07, .15 * PI, .85 * PI); X.stroke(); } else { ell(sx, -.14, .06, .08); X.fillStyle = PLUM; X.fill(); ell(sx + .02, -.17, .02, .02); X.fillStyle = '#fff'; X.fill(); } }
  if (awake >= .5) { X.beginPath(); X.arc(0, .02, .1, .15 * PI, .85 * PI); X.stroke(); } else { X.beginPath(); X.moveTo(-.05, .06); X.lineTo(.05, .06); X.stroke(); }
  X.restore(); }
function cherryTree(x, z, s, bloom = 0) { branch(x, 0, z, s, bloom, 0); setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.restore(); }
function freezer(x, z, open) { setLayer(z, 0); const w = 1.1, h = 1.8;
  rect(x - w / 2, -h, w, h); fillInk(col('#e9eef4'), 3.4, PLUM);
  rect(x - w / 2 + .08, -h + .08, w - .16, h - .16); X.fillStyle = col('#bfe0f4'); X.fill(); ink(2, PLUM);
  for (const yy of [-1.25, -.7]) { rect(x - w / 2 + .1, yy, w - .2, .04); X.fillStyle = col('#ffffff'); X.fill(); }
  const hx0 = x - w / 2, far = hx0 + w * (1 - 1.6 * open);
  X.beginPath(); X.moveTo(hx0, -h); X.lineTo(far, -h - .12 * open); X.lineTo(far, .06 * open); X.lineTo(hx0, 0); X.closePath(); fillInk(col('#f4f7fa'), 3.4, PLUM);
  rect(hx0 + (far - hx0) * .85 - .03, -1.1, .06, .4); X.fillStyle = col('#9aa0ad'); X.fill(); }
function freezerFront(x, z) { setLayer(z, 0); X.globalAlpha = .55; for (let i = 0; i < 4; i++) { const u = (T * .5 + i / 4) % 1; ell(x + (rnd(i) - .5) * .6, -.4 + u * .3, .3 + u * .3, .08 + u * .06); X.fillStyle = 'rgba(235,245,255,.6)'; X.fill(); } X.globalAlpha = 1; }
// ---------- worlds ----------
function oldTown() {
  sky(); ridge(1800, '#9a8a7a', -40, 60, 0.0026, 5.3, .3); lawn(600, '#d8c49a');
  const cols = ['#efe4cc', '#e2cfa6', '#f3ead8', '#d8bf94'];
  setLayer(60); for (let i = 0; i < 10; i++) { const x = -32 + i * 7, h = 5 + rnd(i) * 4, w = 5.5; rect(x - w / 2, -h, w, h); fillInk(col(cols[i % 4]), 2.4, PLUM);
    rect(x - .6, -2.2, 1.2, 2.2); X.fillStyle = col('#5a3a2a'); X.fill(); for (const wx of [-1.6, 1.6]) { rect(x + wx - .4, -h + 1.2, .8, 1); X.fillStyle = col('#4a3a3a'); X.fill(); } }
  setLayer(90); X.beginPath(); X.arc(6, -12, 6, PI, 2 * PI); X.closePath(); fillInk(col('#c9a24a'), 2.4, PLUM); rect(0, -12, 12, 12); fillInk(col('#efe4cc'), 2.4, PLUM);
  for (const [cx, cz, cs] of [[-9, 30, 1.2], [11, 34, 1.4], [-17, 40, 1.3]]) { setLayer(cz); ell(cx, -3.2 * cs, .8 * cs, 2.8 * cs); fillInk(col('#3a6a4a'), 2.2, PLUM); rect(cx - .15, -.5, .3, .5); X.fillStyle = col('#4a3424'); X.fill(); }
  lawn(14, '#e3d2a8', -60, 60);
}
function dungeon() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e1a26'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a5664'); X.fill();
  X.beginPath(); for (let r = 0; r < 26; r++) { const y = -r * .6; X.moveTo(-40, y); X.lineTo(40, y); for (let c = -40; c < 40; c += 1.3) { const xx = c + (r % 2) * .65; X.moveTo(xx, y); X.lineTo(xx, y - .6); } } X.strokeStyle = col('#3e3a48'); lw(3); X.stroke();
  rect(-.9, -4.6, 1.4, 1.1); X.fillStyle = NIGHT > .3 ? '#2a3a78' : col('#8ab0d8'); X.fill(); ink(3, PLUM);
  X.beginPath(); for (const bx of [-.55, -.2, .15]) { X.moveTo(bx, -4.6); X.lineTo(bx, -3.5); } X.strokeStyle = col('#2a2830'); lw(6); X.stroke();
  X.save(); X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(-.9, -3.5); X.lineTo(.5, -3.5); X.lineTo(2.6, 0); X.lineTo(.4, 0); X.closePath(); X.fillStyle = 'rgba(150,180,255,.16)'; X.fill(); X.restore();
  lawn(8, '#4a4250', -40, 40, 0); for (let i = 0; i < 40; i++) { setLayer(7 - (i % 5), 0); X.beginPath(); const x = -6 + rnd(i) * 12; X.moveTo(x, 0); X.lineTo(x + .4, -.05); X.strokeStyle = col('#a8904a'); lw(3); X.stroke(); }
}
function garden() { village(); }
function kitchen() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#7aa0a8'); X.fill();
  for (let r = 0; r < 6; r++) for (let c = -12; c < 12; c++) { rect(c * .6, -1.6 - r * .6, .58, .58); X.fillStyle = col((r + c) % 2 ? '#e8eef0' : '#d8e2e6'); X.fill(); }
  windowAt(-2.4, -1.4, 8, 1.4, 1.6, NIGHT > .4 ? '#26336a' : '#9ec0e0');
  floorBoards('#9a7450', '#7a5a3c');
}
function rainyGarden() { sky(); ridge(1800, '#6a7a7a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#7a9a5a');
  for (let i = 0; i < 12; i++) pine(260, -170 + i * 30 + rnd(i) * 10, 2.6 + rnd(i * 3)); lawn(140, '#86a462'); lhouse(-12, 40, 1.1, '#c9b48a', false); lhouse(12, 46, 1.2, '#b9a07a', false); lawn(12, '#8aa866', -60, 60); }
function rain(n = 120) { X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = 'rgba(200,215,235,.5)'; X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < n; i++) { const x = (rnd(i * 3) * W + T * 60) % W, y = (rnd(i * 7) * H + T * (900 + rnd(i) * 300)) % H; X.moveTo(x, y); X.lineTo(x - 8, y + 40); } X.stroke(); }
function farWorld(o = {}) { if (o.parlor) return parlor(o); if (o.modern) return modernRoom(); if (o.old) return oldTown(); if (o.dungeon) return dungeon(); if (o.kitchen) return kitchen(); if (o.rainy) return rainyGarden(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bl = B('legend'), bpr = B('prison'), bb = B('bloom'), bc = B('custom'), bw = B('why'), bq = B('problem'), bp = B('payoff');
  const tTot = w('toter'), tBlueht = w('blüht'), tWinter = w('Winter'), tZauber = w('Zaubertrick'), tBrauch = w('Brauch'),
    tLeg = w('Legende'), t300 = w('300'), tNiko = w('Nikomedien'), tTuer = w('Türkei'), tBarb = w('Barbara', bl.s),
    tChrist = w('Christin'), tVater = w('Vater'), tEin = w('einsperren'), tAuf = w('Auf', bpr.s), tKerker = w('Kerker'), tKirsch = w('Kirschzweig'), tKleid = w('Kleid'),
    tSchale = w('Trinkschale'), tGenau = w('genau', bb.s), tHin = w('Hinrichtung'), tBlueht2 = w('blüht', bb.s),
    tVier = w('vierten'), tBtag = w('Barbaratag'), tKir = w('Kirsche'), tApf = w('Apfel'), tFor = w('Forsythie'), tBlueh3 = w('Blühen'), tGlueck = w('Glück'), tRegel = w('Bauernregel'), tKnos = w('Knospen', bc.s), tFest = w('Christfest'),
    tWeisst = w('Weißt'), tRuhe = w('Winterruhe'), tKaelte = w('Kälte'), tBereit = w('bereit'), tZimmer = w('Zimmer'), tFrue = w('Frühling'), tDrei = w('drei', bw.s), tBlu4 = w('Blüten', bw.s), tGenau2 = w('Genau', bw.s),
    tAber = w('Aber', bq.s), tFrost = w('Frost'), tZu = w('zu', bq.s), tHeilig = w('Heiligabend', bq.s), tStock = w('Stock'),
    tTrick = w('Trick'), tGefr = w('Gefrierfach'), tLau = w('lauwarmes'), tWunder = w('Wunder'), tTruhe = w('Tiefkühltruhe');
  KICKS = [{ t: tBlueht, a: 12 }, { t: t300, a: 7 }, { t: tEin, a: 11 }, { t: tKirsch, a: 8 }, { t: tBlueht2, a: 12 }, { t: tVier, a: 7 }, { t: tFrue, a: 10 }, { t: tFrost, a: 8 }, { t: tStock, a: 10 }, { t: tGefr, a: 11 }, { t: tTruhe, a: 12 }];
  TREMORS = [{ a: tEin - .1, b: tAuf, amp: 3 }, { a: tHin - .1, b: tBlueht2 - .1, amp: 2.5 }];
  DANGER = [tEin, tHin];
  const room = { modern: true };
  SHOTS = [
    // 0 hook: bare branch in vase blooms at night, woman shocked
    { s: 0, e: bl.s, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: 0, x: 0, y: -1.3, z: -9.5, hy: 200, roll: -3 }, { t: tBlueht, x: .2, y: -1.4, z: -8.4, hy: 190, roll: -4 }, { t: bl.s, x: .2, y: -1.4, z: -8.0, hy: 190, roll: -4.5 }]),
      draw: t => { bgPass(room); warmGlow(.25); snowfall(0); table(.5, -2.3, 1.6); vase(.5, -2.29);
        const k = ramp(t, tBlueht - .05, 1.4); branch(.5, -1.2, -2.3, 1.55, k); if (t > tBlueht) { sparkle(.5, -2.1, -2.2, tBlueht, .5, 7); lightPool(.5, -2.1, -2.2, 1.6, '255,220,230', .35 * k); }
        if (t > tBrauch - .1) label(0, -3.2, -2.2, tBrauch, 'URALTER BRAUCH', .36, '#ffe14d');
        person(mom({ x: -1.15, z: -2.6, face: 1, pose: t > tBlueht ? 'shock' : 'idle', expr: t > tBlueht ? (t > tZauber ? 'grin' : 'shock') : 'neutral' })); } },
    // 1 legend: ancient town, Barbara
    { s: bl.s, e: bpr.s, light: () => ({ gold: .45 }), cam: t => keys(t, [{ t: bl.s, x: 0, y: -1.3, z: -13.5, hy: 260, roll: 2 }, { t: tNiko, x: .1, y: -1.3, z: -12.0, hy: 260, roll: 3 }, { t: bpr.s, x: .1, y: -1.3, z: -11.4, hy: 260, roll: 3.4 }]),
      draw: t => { bgPass({ old: true });
        if (t > t300 - .1) label(0, -3.45, -2.4, t300, 'UM 300 N. CHR.', .42, '#ffe14d');
        if (t > tNiko - .1) label(0, -2.95, -2.4, tNiko, 'NIKOMEDIEN', .36, '#ffffff');
        if (t > tTuer - .1) label(0, -2.6, -2.4, tTuer, '(HEUTE TÜRKEI)', .26, '#ffffff');
        if (t > tBarb - .2) person(barbara({ x: 0, z: -2.5, face: 1, pose: 'wave', expr: 'smile', y: (1 - eob((t - tBarb + .2) / .35)) * 3 }));
        else { qmarks(0, -1.4, -2.5, tLeg, 3, .4); } } },
    // 2a prison: father orders her locked up
    { s: bpr.s, e: tAuf - .05, light: () => ({ gold: .3, night: .25 }), cam: t => keys(t, [{ t: bpr.s, x: 0, y: -1.4, z: -11.5, hy: 250, roll: -2 }, { t: tEin, x: .3, y: -1.4, z: -10.0, hy: 250, roll: -4 }, { t: tAuf, x: .3, y: -1.4, z: -9.7, hy: 250, roll: -4.5 }]),
      draw: t => { bgPass({ old: true });
        if (t > tChrist - .1) { setLayer(-2.4, 0); const k = eob((t - tChrist + .1) / .3); X.save(); X.translate(-.9, -2.35); X.scale(k, k); rect(-.06, -.32, .12, .64); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke(); rect(-.22, -.18, .44, .12); X.fill(); X.stroke(); X.restore(); }
        person(barbara({ x: -.9, z: -2.5, face: 1, pose: t > tEin ? 'shock' : 'hold', expr: t > tEin ? 'worried' : 'smile' }));
        if (t > tVater - .15) person(father({ x: 1.0, z: -2.6, face: -1, pose: t > tEin - .1 ? 'point' : 'idle', expr: t > tEin - .1 ? 'shock' : 'neutral', y: (1 - eob((t - tVater + .15) / .3)) * 2.5 }));
        if (t > tEin) bubbleText(1.0, -2.75, -2.5, tEin, 'KERKER!', .5, '#ffdddd', '#a01a2a'); } },
    // 2b way to dungeon: branch catches dress
    { s: tAuf - .05, e: bb.s, light: () => ({ gold: .2, night: .55 }), cam: t => keys(t, [{ t: tAuf, x: -.4, y: -1.3, z: -11.0, hy: 250, roll: 2 }, { t: tKirsch, x: .2, y: -1.3, z: -9.6, hy: 250, roll: 3 }, { t: bb.s, x: .3, y: -1.3, z: -9.2, hy: 250, roll: 3.4 }]),
      draw: t => { bgPass({ old: true });
        branch(1.25, 0, -2.0, 2.2, 0, -.05);
        const px = lerp(-1.6, .55, ramp(t, tAuf, tKirsch - tAuf));
        person(barbara({ x: px, z: -2.4, face: 1, walk: t < tKirsch ? t * 9 : null, pose: t > tKirsch ? 'shock' : 'idle', expr: t > tKirsch ? 'shock' : 'worried' }));
        if (t > tKirsch) { branch(px + .15, -.75, -2.35, .5, 0, .9); sparkle(px + .4, -1.0, -2.3, tKirsch, .3, 5); }
        if (t > tKerker - .1) label(0, -3.3, -2.3, tKerker, 'KERKER', .4, '#ffffff'); } },
    // 3 bloom: dungeon night, bowl, branch blooms
    { s: bb.s, e: bc.s, light: () => ({ night: .72 }), cam: t => keys(t, [{ t: bb.s, x: 0, y: -1.3, z: -10.5, hy: 230, roll: -2 }, { t: tHin, x: .2, y: -1.3, z: -9.6, hy: 230, roll: -3 }, { t: bc.s, x: .3, y: -1.4, z: -8.6, hy: 220, roll: -4 }]),
      draw: t => { bgPass({ dungeon: true });
        setLayer(-2.3, 0); rect(-.1, -.55, 1.2, .55); fillInk(col('#6a6470'), 3, PLUM); bowl(.5, -.55, -2.3);
        const k = ramp(t, tBlueht2 - .05, 1.2); branch(.5, -.75, -2.32, 1.15, k, .08);
        if (t > tBlueht2) { sparkle(.5, -1.7, -2.2, tBlueht2, .45, 7); lightPool(.5, -1.6, -2.2, 2.2, '255,230,240', .5 * k); }
        person(barbara({ x: -.85, z: -2.6, face: 1, pose: t > tBlueht2 ? 'cheer' : 'hold', expr: t > tBlueht2 ? 'grin' : (t > tHin ? 'worried' : 'smile') })); } },
    // 4a custom: Dec 4, cutting branches in the snowy garden
    { s: bc.s, e: tBlueh3 - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bc.s, x: 0, y: -1.4, z: -12.5, hy: 260, roll: 2 }, { t: tKir, x: .2, y: -1.4, z: -11.0, hy: 260, roll: 3 }, { t: tBlueh3, x: .2, y: -1.4, z: -10.6, hy: 260, roll: 3.4 }]),
      draw: t => { bgPass({}); calendar(-1.1, -3.0, -2.2, 4, eob((t - tVier + .2) / .3) || 0); if (t > tBtag - .1) label(-1.1, -2.25, -2.2, tBtag, 'BARBARATAG', .3, '#ffe14d');
        branch(1.3, 0, -1.8, 3.0, 0);
        person(dad({ x: .35, z: -2.6, face: 1, pose: t > tVier ? 'hold2' : 'idle', expr: 'smile' }));
        const sp = [[tKir, 'KIRSCHE'], [tApf, 'APFEL'], [tFor, 'FORSYTHIE']];
        sp.forEach(([tt, nm], i) => { if (t > tt - .1) { branch(-1.2 + i * .9, -.25, -2.05, .55, 0, (i - 1) * .12); label(-1.2 + i * .9, -.05, -2.0, tt, nm, .18, '#ffffff'); } });
        snowfall(70); } },
    // 4b Christmas: blooming vase, family cheers, farmer's rule
    { s: tBlueh3 - .05, e: bw.s, light: () => ({ night: .6 }), cam: t => keys(t, [{ t: tBlueh3, x: 0, y: -1.4, z: -11.5, hy: 250, roll: -2 }, { t: tRegel, x: .1, y: -1.4, z: -10.6, hy: 250, roll: -3 }, { t: bw.s, x: .1, y: -1.4, z: -10.2, hy: 250, roll: -3.4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a4e3e', wall2: '#5a4032' }); warmGlow(.45); table(0, -2.3, 1.4); vase(0, -2.29); branch(0, -1.2, -2.3, 1.5, 1);
        if (t > tGlueck) { sparkle(0, -2.3, -2.2, tGlueck, .5, 7); }
        if (t > tRegel - .1) { label(0, -3.95, -2.2, tKnos, 'KNOSPEN AN', .3, '#ffffff'); label(0, -3.6, -2.2, tKnos + .3, 'ST. BARBARA,', .3, '#ffffff'); if (t > tFest - .6) { label(0, -3.25, -2.2, tFest - .6, 'SIND ZUM CHRISTFEST', .28, '#ffe14d'); label(0, -2.92, -2.2, tFest - .3, 'BLÜTEN DA.', .28, '#ffe14d'); } }
        crowdPerson([mom({ x: -1.25, z: -2.6, face: 1, pose: t > tGlueck ? 'cheer' : 'idle', expr: 'grin' }), kid({ x: -.65, z: -2.5, face: 1, pose: t > tGlueck ? 'cheer' : 'idle', expr: 'grin' }), dad({ x: 1.2, z: -2.6, face: -1, hat: null, pose: t > tGlueck ? 'cheer' : 'idle', expr: 'grin' })]); } },
    // 5a why: sleeping bud in frost
    { s: bw.s, e: tZimmer - .1, light: () => ({ night: .75 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.6, z: -9.5, hy: 220, roll: 2 }, { t: tKaelte, x: 0, y: -1.6, z: -8.2, hy: 220, roll: 3 }, { t: tZimmer, x: 0, y: -1.6, z: -7.9, hy: 220, roll: 3.3 }]),
      draw: t => { bgPass({}); qmarks(0, -3.6, -2.2, tWeisst, 3, .4);
        const aw = t > tBereit ? 1 : 0; budChar(0, -1.55, -2.3, 1.0, 0, aw, t > tKaelte && t < tBereit ? 1 : 0);
        if (aw < .5 && t > tRuhe - .2) zzz(.45, -2.2, -2.25);
        if (t > tRuhe - .1) label(0, -.25, -2.2, tRuhe, 'WINTERRUHE', .34, '#ffffff');
        if (t > tKaelte - .1) { thermo(1.0, -.5, -2.2, .15, eob((t - tKaelte + .1) / .3), '−5°'); iceBurst(0, -1.8, -2.2, tKaelte, .8); }
        snowfall(110); } },
    // 5b why: warm room, bud opens, calendar 4 → 24
    { s: tZimmer - .1, e: bq.s, light: () => ({ gold: .45 }), cam: t => keys(t, [{ t: tZimmer, x: 0, y: -1.6, z: -9.5, hy: 220, roll: -2 }, { t: tBlu4, x: 0, y: -1.6, z: -8.4, hy: 220, roll: -3 }, { t: bq.s, x: 0, y: -1.6, z: -8.0, hy: 220, roll: -3.4 }]),
      draw: t => { bgPass(room); warmGlow(.5);
        const op = ramp(t, tBlu4 - .3, .8); budChar(-.45, -1.55, -2.3, 1.0, op, 1);
        if (t > tFrue - .1) bubbleText(-.2, -3.55, -2.25, tFrue, 'FRÜHLING!', .5, '#fff6c8');
        thermo(.8, -.4, -2.2, .7, .8, '+20°', true);
        if (t > tDrei - .3) { const d = 4 + Math.round(clamp((t - tDrei) / 1.6, 0, 1) * 20); calendar(.85, -2.55, -2.2, d, eob((t - tDrei + .3) / .3)); }
        if (t > tBlu4) sparkle(-.35, -2.2, -2.2, tBlu4, .5, 7); if (t > tGenau2) sparkle(.85, -2.7, -2.2, tGenau2, .4, 6); } },
    // 6 problem: mild rainy December, then bare stick on Christmas Eve
    { s: bq.s, e: tHeilig - .05, light: () => ({ gold: 0 }), cam: t => keys(t, [{ t: bq.s, x: 0, y: -1.4, z: -12.0, hy: 260, roll: 2 }, { t: tZu, x: .1, y: -1.4, z: -10.8, hy: 260, roll: 3 }, { t: tHeilig, x: .1, y: -1.4, z: -10.5, hy: 260, roll: 3.3 }]),
      draw: t => { bgPass({ rainy: true }); if (t > tFrost - .1) label(0, -3.5, -2.3, tFrost, 'KEIN FROST?', .45, '#ffffff');
        thermo(1.35, -.4, -2.2, .65, 1, '+12°', true); branch(.4, 0, -1.9, 2.4, 0);
        person(dad({ x: -.8, z: -2.6, face: 1, pose: t > tZu ? 'shock' : 'idle', expr: t > tFrost ? 'worried' : 'neutral' })); rain(130); } },
    { s: tHeilig - .05, e: bp.s, light: () => ({ night: .6 }), cam: t => keys(t, [{ t: tHeilig, x: 0, y: -1.4, z: -10.5, hy: 240, roll: -2 }, { t: tStock, x: .1, y: -1.4, z: -9.4, hy: 240, roll: -3.5 }, { t: bp.s, x: .1, y: -1.4, z: -9.1, hy: 240, roll: -3.8 }]),
      draw: t => { bgPass({ parlor: true, wall: '#5a4e5e', wall2: '#4a4050' }); table(.1, -2.3, 1.4); vase(.1, -2.29); branch(.1, -1.2, -2.3, 1.5, 0);
        if (t > tHeilig) label(0, -3.6, -2.2, tHeilig, '24. DEZEMBER', .36, '#ffffff');
        crowdPerson([mom({ x: -1.2, z: -2.6, face: 1, pose: t > tStock ? 'shock' : 'idle', expr: t > tStock ? 'shock' : 'neutral' }), kid({ x: 1.15, z: -2.5, face: -1, expr: t > tStock ? 'worried' : 'neutral' })]); } },
    // 7a payoff: freezer trick
    { s: bp.s, e: tWunder - .1, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.4, z: -11.5, hy: 250, roll: 2 }, { t: tGefr, x: .3, y: -1.4, z: -10.0, hy: 250, roll: 3 }, { t: tWunder, x: .3, y: -1.4, z: -9.7, hy: 250, roll: 3.3 }]),
      draw: t => { bgPass({ kitchen: true }); const op = ramp(t, tGefr - .4, .5); freezer(.9, -2.3, op);
        if (t > tGefr - .1) { branch(.5, -1.0, -2.28, .5, 0, PI / 2, 1); branch(.5, -.45, -2.28, .5, 0, PI / 2, 1); iceBurst(.9, -1.0, -2.2, tGefr, .8); label(.9, -2.15, -2.2, tGefr, '1 TAG', .4, '#bfe8ff'); freezerFront(.9, -2.2); }
        if (t > tLau - .1) { setLayer(-2.25, 0); X.globalAlpha = eob((t - tLau + .1) / .3); vase(-.45, -2.25, -.0); X.globalAlpha = 1; label(-.45, -.75, -2.2, tLau, 'LAUWARM', .24, '#ffd27a');
          for (let i = 0; i < 3; i++) { const u = (t * .6 + i / 3) % 1; setLayer(-2.25, 0); ell(-.45 + Math.sin(u * 6 + i) * .08, -.6 - u * .6, .06 + u * .05, .06 + u * .05); X.fillStyle = `rgba(255,255,255,${.5 * (1 - u)})`; X.fill(); } }
        person(mom({ x: -1.2, z: -2.6, face: 1, pose: t > tGefr ? 'point' : 'idle', expr: t > tTrick ? 'grin' : 'smile' })); } },
    // 7b final: blooming branches, Barbara + modern family, "Tiefkühltruhe"
    { s: tWunder - .1, e: bp.e, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: tWunder, x: 0, y: -1.5, z: -12.0, hy: 250, roll: -2 }, { t: tTruhe, x: 0, y: -1.5, z: -10.8, hy: 250, roll: -3 }, { t: bp.e, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -3.6 }]),
      draw: t => { bgPass({ kitchen: true }); warmGlow(.4); freezer(1.25, -2.4, 1); table(-.1, -2.3, 1.2); vase(-.1, -2.29); branch(-.1, -1.2, -2.3, 1.45, 1);
        lightPool(-.1, -2.0, -2.2, 2.0, '255,225,235', .35);
        if (t > tTruhe - .1) { label(0, -3.7, -2.2, tTruhe, 'WUNDER AUS DER', .34, '#ffffff'); label(0, -3.3, -2.2, tTruhe + .15, 'TIEFKÜHLTRUHE', .44, '#bfe8ff'); iceBurst(1.25, -1.2, -2.3, tTruhe, 1); sparkle(-.1, -2.2, -2.2, tTruhe + .2, .5, 7); }
        person(barbara({ x: -1.3, z: -2.6, face: 1, pose: t > tTruhe ? 'cheer' : 'wave', expr: 'grin' })); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
