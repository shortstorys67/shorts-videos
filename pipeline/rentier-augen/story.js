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
function book(x, y, z, s, k = 1, title = 'MÄRCHEN') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.42, -.58, .84, 1.16); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; title.split('|').forEach((l, i) => X.fillText(l, 0, -.25 + i * .14));
  X.restore(); X.textAlign = 'left'; }
// Rentiere bekommen im Winter blaue Augen
// ---------- small helpers ----------
function lerpCol(a, b, t) { const A = hx(a), B = hx(b); return '#' + [0, 1, 2].map(i => Math.round(lerp(A[i], B[i], clamp(t, 0, 1))).toString(16).padStart(2, '0')).join(''); }
const GOLDEYE = '#f4b42a', BLUEEYE = '#2f86e8';
const eyeCol = e => typeof e === 'number' ? lerpCol(GOLDEYE, BLUEEYE, e) : (e === 'blue' ? BLUEEYE : e === 'gold' ? GOLDEYE : e);
let UV = 0; // ultraviolet-vision mode (0..1)
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function sunDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, r * .3, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,220,140,.7)'); g.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = g; X.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8); X.restore();
  ell(x, y, r, r); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); }
function ringPulse(x, y, z, t0, r = .5, c = '#ffe14d') { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * .9 + i * .5) % 1; ell(x, y, r * (1 + u * .8), r * (1 + u * .8)); X.strokeStyle = c; X.globalAlpha = 1 - u; X.lineWidth = .06; X.stroke(); X.globalAlpha = 1; } }
function gauge(x, y, z, r, v, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = col('#f8f2e0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .09; X.stroke();
  for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(0, 0, r * .74, PI * .75 + i * PI * .5, PI * .75 + (i + 1) * PI * .5); X.strokeStyle = ['#5ac06a', '#f0c030', '#e83a3a'][i]; X.lineWidth = r * .16; X.stroke(); }
  const a = PI * .75 + clamp(v, 0, 1) * PI * 1.5 + Math.sin(T * 30) * .03 * v; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a) * r * .75, Math.sin(a) * r * .75); X.strokeStyle = PLUM; X.lineWidth = r * .09; X.lineCap = 'round'; X.stroke();
  ell(0, 0, r * .1, r * .1); X.fillStyle = PLUM; X.fill(); X.restore(); }
// ---------- world ----------
function birch(z, x, s) { setLayer(z); rect(x - .08 * s, -2.6 * s, .16 * s, 2.6 * s); X.fillStyle = col('#eeeae2'); X.fill(); ink(2, PLUM);
  for (let i = 0; i < 4; i++) { rect(x - .08 * s, -2.3 * s + i * .55 * s, .1 * s, .06 * s); X.fillStyle = col('#3a2e2a'); X.fill(); }
  for (const [dx, dy, r] of [[-.35, -2.7, .5], [.3, -2.9, .55], [0, -3.3, .5]]) { ell(x + dx * s, dy * s, r * s, r * .8 * s); X.fillStyle = col(SUMMER ? '#6aa04a' : '#eef2f6'); X.fill(); ink(2, PLUM); } }
function aurora(a) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (let b = 0; b < 3; b++) { X.beginPath(); for (let i = 0; i <= 40; i++) { const x = i / 40 * W * 1.2 - W * .1, y = 240 + b * 110 + Math.sin(i * .35 + T * .6 + b) * 60 + Math.sin(i * .9 - T * .4) * 25; i ? X.lineTo(x, y) : X.moveTo(x, y); }
    for (let i = 40; i >= 0; i--) { const x = i / 40 * W * 1.2 - W * .1, y = 240 + b * 110 + Math.sin(i * .35 + T * .6 + b) * 60 + Math.sin(i * .9 - T * .4) * 25 + 230; X.lineTo(x, y); } X.closePath();
    const g = X.createLinearGradient(0, 200 + b * 110, 0, 520 + b * 110); g.addColorStop(0, 'rgba(80,255,170,0)'); g.addColorStop(.6, `rgba(80,255,170,${.32 * a})`); g.addColorStop(1, `rgba(120,90,255,${.12 * a})`); X.fillStyle = g; X.fill(); }
  X.restore(); }
let SUMMER = false;
function tundra(o = {}) {
  SUMMER = !!o.summer; sky(); if (o.aurora) aurora(o.aurora);
  const sm = !!o.summer;
  ridge(4200, sm ? '#6a7a8a' : '#6a7f9e', -200, 180, 0.0012, 2.1, .5);
  ridge(1800, sm ? '#7a9a6a' : '#9aaec4', -60, 70, 0.0026, 5.3, .3);
  lawn(600, sm ? '#8aa86a' : '#dfe6ee');
  for (let i = 0; i < 16; i++) birch(240, -180 + i * 24 + rnd(i) * 10, 2.2 + rnd(i * 3));
  lawn(140, sm ? '#94b06e' : '#e3e9f0');
  for (const [x, s] of [[-24, 1.5], [-18, 1.1], [17, 1.3], [25, 1.7]]) birch(30, x, s);
  if (o.tent) lavvu(9, 26, 1.6);
  lawn(12, sm ? '#a0ba78' : '#e9eef4', -60, 60);
  if (sm) for (let i = 0; i < 40; i++) { setLayer(4 + rnd(i) * 6); ell(-8 + rnd(i * 3) * 16, -.03, .14, .07); X.fillStyle = col(['#d84a8a', '#f0d040', '#ffffff'][i % 3]); X.fill(); }
}
function lavvu(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 1.5 * s, 0); X.lineTo(x, -2.6 * s); X.lineTo(x + 1.5 * s, 0); X.closePath(); fillInk(col('#c8b89a'), 2.4, PLUM);
  X.beginPath(); for (const d of [-.25, 0, .25]) { X.moveTo(x, -2.6 * s); X.lineTo(x + d * s, -3.2 * s); } X.strokeStyle = col('#5a3c22'); lw(3); X.stroke();
  X.beginPath(); X.moveTo(x, -1.1 * s); X.lineTo(x - .35 * s, 0); X.lineTo(x + .35 * s, 0); X.closePath(); X.fillStyle = col(NIGHT > .3 ? '#ffb85a' : '#3a2a22'); X.fill(); ink(2, PLUM); }
function lab() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#cfdbe4'); X.fill(); rect(-40, -16, 80, 11.8); X.fillStyle = col('#b8c8d6'); X.fill();
  windowAt(-2.2, -1.8, 8, 2.0, 2.2, '#1e2a5a');
  for (const sx of [3.2]) { rect(sx - 1.3, -4.6, 2.6, .12); X.fillStyle = col('#7a8a9a'); X.fill(); ink(2, PLUM);
    for (let b = 0; b < 4; b++) { rect(sx - 1.1 + b * .6, -5.3, .35, .7); X.fillStyle = col(['#9ad0ff', '#ffd27a', '#b8f0c0', '#f0b0d0'][b]); X.fill(); ink(1.8, PLUM); } }
  floorBoards('#8a9aa8', '#6a7a88'); }
function farWorld(o = {}) { SUMMER = false; if (o.lab) return lab(); return tundra(o); }
// ---------- reindeer (side view) ----------
function antler(bx, by, sd, s) { X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx - .25 * s * sd, by - .45 * s, bx - .1 * s * sd, by - .85 * s);
  X.moveTo(bx - .17 * s * sd, by - .35 * s); X.lineTo(bx + .12 * s * sd, by - .55 * s); X.moveTo(bx - .17 * s * sd, by - .62 * s); X.lineTo(bx - .42 * s * sd, by - .8 * s);
  X.moveTo(bx - .1 * s * sd, by - .85 * s); X.lineTo(bx + .1 * s * sd, by - 1.0 * s); X.moveTo(bx - .1 * s * sd, by - .85 * s); X.lineTo(bx - .3 * s * sd, by - 1.05 * s);
  X.moveTo(bx - .02 * s * sd, by - .12 * s); X.lineTo(bx + .2 * s * sd, by - .12 * s); }
function reindeer(x, z, s, o = {}) {
  setLayer(z, 0); const face = o.face || 1, y = o.y || 0, run = o.walk ?? null, uv = UV > .5;
  ell(x, 0, .8 * s, .08); X.fillStyle = 'rgba(25,20,45,.3)'; if (!o.y) X.fill();
  X.save(); X.translate(x, y); X.scale(s * face, s); const bob = run !== null ? Math.abs(Math.sin(run)) * .04 : 0; X.translate(0, -bob);
  const fur = uv ? '#4a3e52' : (o.c || '#8a6a4e'), belly = uv ? '#5a4e62' : '#d8c4a4', ruff = uv ? '#8a7e96' : '#f4efe6';
  // legs
  for (const [lx, ph] of [[-.5, 0], [-.32, PI], [.36, PI / 2], [.54, PI * 1.5]]) { const a = run !== null ? Math.sin(run + ph) * (o.y ? .9 : .45) : 0;
    X.beginPath(); X.moveTo(lx, -.8); X.lineTo(lx + Math.sin(a) * .3, -.42); X.lineTo(lx + Math.sin(a) * .42, -.05); X.strokeStyle = PLUM; X.lineWidth = .11; X.lineCap = 'round'; X.stroke();
    ell(lx + Math.sin(a) * .42, -.03, .07, .04); X.fillStyle = '#2a2230'; X.fill(); }
  // tail
  ell(-.74, -1.08, .1, .08, -.5); X.fillStyle = col(ruff, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  // body
  ell(0, -.98, .74, .33); X.fillStyle = col(fur, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  X.beginPath(); X.ellipse(.05, -.86, .55, .17, 0, 0, PI); X.fillStyle = col(belly, 0, 0); X.fill();
  if (o.harness) { rect(-.1, -1.3, .12, .66); X.fillStyle = '#c8282e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); for (let i = 0; i < 3; i++) { ell(-.04, -1.15 + i * .2, .05, .05); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); } }
  // neck + ruff
  X.beginPath(); X.moveTo(.42, -1.22); X.quadraticCurveTo(.62, -1.55, .82, -1.68); X.lineTo(1.0, -1.5); X.quadraticCurveTo(.85, -1.1, .7, -.8); X.closePath(); X.fillStyle = col(fur, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  X.beginPath(); X.moveTo(.62, -1.3); X.quadraticCurveTo(.95, -1.3, .9, -.95); X.quadraticCurveTo(.8, -1.0, .72, -.82); X.quadraticCurveTo(.6, -1.05, .62, -1.3); X.fillStyle = col(ruff, 0, 0); X.fill(); X.stroke();
  // antlers (back one darker)
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.save(); X.translate(-.08, .02); antler(.86, -1.78, 1, 1); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = col(uv ? '#6a5e72' : '#9a8062', 0, 0); X.lineWidth = .055; X.stroke(); X.restore();
  antler(.92, -1.78, 1, 1.05); X.strokeStyle = PLUM; X.lineWidth = .11; X.stroke(); X.strokeStyle = col(uv ? '#7a6e82' : '#c8ac84', 0, 0); X.lineWidth = .06; X.stroke();
  // head
  const hr = o.headDown ? .5 : 0; X.save(); X.translate(.92, -1.68); X.rotate(hr);
  ell(.12, .02, .27, .16, .35); X.fillStyle = col(fur, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  ell(.33, .12, .1, .08, .35); X.fillStyle = col(uv ? '#3a3040' : '#5a4232', 0, 0); X.fill(); X.stroke();
  ell(-.08, -.12, .1, .05, -.6); X.fillStyle = col(fur, 0, 0); X.fill(); X.stroke();
  // eye
  const ec = eyeCol(o.eye ?? 'gold'), sh = o.shine ?? (NIGHT * .9);
  if (sh > .05) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(.08, -.03, 0, .08, -.03, .28); const c3 = hx(ec); g.addColorStop(0, `rgba(${c3[0]},${c3[1]},${c3[2]},${.9 * sh})`); g.addColorStop(1, `rgba(${c3[0]},${c3[1]},${c3[2]},0)`); X.fillStyle = g; X.fillRect(-.3, -.4, .76, .76); X.restore(); }
  const ex = o.expr || 'neutral';
  ell(.08, -.03, .07, ex === 'shock' ? .085 : .065); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  ell(.1, -.03, .05, ex === 'shock' ? .06 : .048); X.fillStyle = col(ec, 0, 0); X.fill();
  if (!blinking(o.seed || 5)) { ell(.105, -.03, .025 + .02 * (o.pupil || 0), .016 + .02 * (o.pupil || 0)); X.fillStyle = '#1a1020'; X.fill(); ell(.09, -.05, .012, .012); X.fillStyle = '#fff'; X.fill(); }
  else { X.beginPath(); X.moveTo(.03, -.03); X.lineTo(.17, -.03); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  X.beginPath(); const by = ex === 'shock' ? -.17 : -.12; X.moveTo(.01, by + (ex === 'worried' ? .03 : 0)); X.quadraticCurveTo(.08, by - .03, .17, by + (ex === 'worried' ? -.02 : 0)); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  if (o.chew) { const m = Math.abs(Math.sin(T * 9)) * .03; X.beginPath(); X.moveTo(.22, .14 + m); X.lineTo(.34, .16 + m); X.stroke(); }
  X.restore(); X.restore();
}
// ---------- reindeer close-up face ----------
function deerFace(x, y, z, s, o = {}) { const k = o.k ?? 1; if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.lineCap = 'round'; X.lineJoin = 'round';
  const fur = '#8a6a4e';
  for (const sd of [-1, 1]) { X.save(); X.scale(sd, 1); X.beginPath(); X.moveTo(.2, -.42); X.quadraticCurveTo(.7, -.6, .78, -1.05); X.moveTo(.5, -.62); X.lineTo(.42, -.95); X.moveTo(.72, -.85); X.lineTo(.98, -1.1); X.moveTo(.78, -1.05); X.lineTo(.68, -1.35); X.moveTo(.78, -1.05); X.lineTo(.95, -1.38); X.moveTo(.33, -.5); X.lineTo(.36, -.72);
    X.strokeStyle = PLUM; X.lineWidth = .11; X.stroke(); X.strokeStyle = col('#c8ac84', 0, 0); X.lineWidth = .06; X.stroke();
    ell(.5, -.24, .24, .09, -.45); X.fillStyle = col(fur, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); ell(.5, -.24, .14, .04, -.45); X.fillStyle = col('#d8b49a', 0, 0); X.fill(); X.restore(); }
  bean(.02, .02, .86, 1.04); X.fillStyle = PLUM; X.fill(); bean(0, 0, .84, 1.0); X.fillStyle = col(fur, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, .3, .3, .22); X.fillStyle = col('#d8c4a4', 0, 0); X.fill(); X.stroke(); ell(0, .2, .14, .08); X.fillStyle = col('#3a2a2a', 0, 0); X.fill(); X.stroke();
  ell(0, -.42, .2, .12); X.fillStyle = col('#f4efe6', 0, 0); X.globalAlpha = .5; X.fill(); X.globalAlpha = 1;
  const ec = eyeCol(o.eye ?? 'gold'), sh = o.shine ?? .6, p = o.pupil ?? .2, ex = o.expr || 'neutral';
  for (const sd of [-1, 1]) { const cx = sd * .2, cy = -.1;
    if (sh > .05) { X.save(); X.globalCompositeOperation = 'screen'; const c3 = hx(ec); const g = X.createRadialGradient(cx, cy, 0, cx, cy, .35); g.addColorStop(0, `rgba(${c3[0]},${c3[1]},${c3[2]},${.85 * sh})`); g.addColorStop(1, `rgba(${c3[0]},${c3[1]},${c3[2]},0)`); X.fillStyle = g; X.fillRect(cx - .4, cy - .4, .8, .8); X.restore(); }
    ell(cx, cy, .13, ex === 'shock' ? .15 : .13); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    ell(cx, cy, .1, .1); const ig = X.createRadialGradient(cx, cy, .01, cx, cy, .1); ig.addColorStop(0, lerpCol(ec, '#ffffff', .45)); ig.addColorStop(1, ec); X.fillStyle = ig; X.fill();
    if (!blinking(o.seed || 9)) { ell(cx, cy, .035 + .055 * p, .02 + .055 * p); X.fillStyle = '#140c1a'; X.fill(); ell(cx - .03, cy - .035, .022, .022); X.fillStyle = '#fff'; X.fill(); }
    else { X.beginPath(); X.moveTo(cx - .1, cy); X.lineTo(cx + .1, cy); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); }
    const by = cy - .2 - (ex === 'shock' ? .05 : 0); X.beginPath(); X.moveTo(cx - .1 * sd, by + (ex === 'worried' ? -.03 : .01)); X.quadraticCurveTo(cx, by - .03, cx + .1 * sd, by + (ex === 'worried' ? .03 : 0)); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); }
  X.beginPath(); if (ex === 'shock') { ell(0, .43, .05, .06); X.fillStyle = '#4a1d2c'; X.fill(); } else { X.arc(0, .36, .08, .2 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  X.restore(); }
// ---------- wolf ----------
function wolf(x, z, s, o = {}) { setLayer(z, 0); const face = o.face || 1, uv = UV > .5; const c = uv ? '#241c2a' : (o.c || '#eef1f5'), sh2 = uv ? '#18121c' : '#d4dae4';
  ell(x, 0, .7 * s, .07); X.fillStyle = 'rgba(25,20,45,.25)'; X.fill();
  X.save(); X.translate(x, 0); X.scale(s * face, s); X.lineCap = 'round'; X.lineJoin = 'round'; const run = o.walk ?? null;
  for (const [lx, ph] of [[-.42, 0], [-.28, PI], [.3, PI / 2], [.44, PI * 1.5]]) { const a = run !== null ? Math.sin(run + ph) * .4 : 0; X.beginPath(); X.moveTo(lx, -.55); X.lineTo(lx + Math.sin(a) * .3, -.04); X.strokeStyle = PLUM; X.lineWidth = .12; X.stroke(); X.strokeStyle = col(sh2, 0, 0); X.lineWidth = .06; X.stroke(); }
  X.beginPath(); X.moveTo(-.55, -.72); X.quadraticCurveTo(-.95, -.7, -1.05, -.35); X.quadraticCurveTo(-.85, -.55, -.55, -.58); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(0, -.68, .6, .22); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.4, -.8); X.quadraticCurveTo(.55, -1.05, .72, -1.02); X.lineTo(1.05, -.9); X.lineTo(1.02, -.8); X.lineTo(.78, -.74); X.quadraticCurveTo(.6, -.6, .45, -.55); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.58, -1.0); X.lineTo(.6, -1.22); X.lineTo(.72, -1.02); X.closePath(); X.fill(); X.stroke();
  ell(1.04, -.86, .04, .035); X.fillStyle = '#1a1020'; X.fill();
  ell(.76, -.93, .035, .025, -.3); X.fillStyle = uv ? '#ffe14d' : '#c8a020'; X.fill();
  X.restore(); }
function lichen(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); const uv = UV > .5; for (let i = 0; i < 7; i++) { ell(x + (rnd(i * 3 + x) - .5) * .6 * s, -.04 - rnd(i * 7) * .06 * s, (.12 + rnd(i) * .1) * s * k, (.07 + rnd(i * 2) * .04) * s * k);
  X.fillStyle = col(uv ? '#1e1626' : ['#c8d0a8', '#b8c4a0', '#d8d8b8'][i % 3], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } }
// ---------- eye diagram ----------
function eyeDiagram(x, y, z, r, o = {}) { const k = o.k ?? 1; if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.lineCap = 'round'; X.lineJoin = 'round';
  const tap = o.tap || 0, sq = o.squeeze ?? tap, tc = lerpCol(GOLDEYE, BLUEEYE, tap), puff = 1 + (o.swell || 0) * .06;
  X.save(); X.scale(puff, puff);
  ell(0, 0, r, r); X.fillStyle = col('#f8f4ee', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .045; X.stroke();
  ell(0, 0, r * .9, r * .9); X.fillStyle = col('#e4eef6', 0, 0); X.fill();
  // tapetum band (back of eye, right side)
  X.beginPath(); X.arc(0, 0, r * .9, -1.05, 1.05); X.arc(0, 0, r * .78, 1.05, -1.05, true); X.closePath(); X.fillStyle = tc; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .02; X.stroke();
  const nf = Math.round(9 + 14 * sq); X.beginPath(); for (let i = 0; i <= nf; i++) { const a = -1.0 + 2.0 * i / nf; X.moveTo(Math.cos(a) * r * .79, Math.sin(a) * r * .79); X.lineTo(Math.cos(a) * r * .89, Math.sin(a) * r * .89); }
  X.strokeStyle = lerpCol('#a86a10', '#123a8a', tap); X.lineWidth = r * .012; X.stroke();
  // retina
  X.beginPath(); X.arc(0, 0, r * .74, -1.15, 1.15); X.strokeStyle = '#e88aa0'; X.lineWidth = r * .07; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = r * .012; X.beginPath(); X.arc(0, 0, r * .705, -1.15, 1.15); X.stroke();
  // cornea + iris + lens
  X.beginPath(); X.arc(-r * .82, 0, r * .42, PI * .62, PI * 1.38); X.fillStyle = 'rgba(200,230,255,.7)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .03; X.stroke();
  const gap = r * (.1 + .22 * (o.pupil ?? .3)); X.fillStyle = col('#6a4a2e', 0, 0);
  rect(-r * .9, -r * .62, r * .06, r * .62 - gap); X.fill(); X.stroke(); rect(-r * .9, gap, r * .06, r * .62 - gap); X.fill(); X.stroke();
  ell(-r * .7, 0, r * .12, r * .3); X.fillStyle = 'rgba(190,225,255,.95)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .025; X.stroke();
  // fluid drops / pressure
  if (o.fluid) { for (let i = 0; i < 6; i++) { const u = ((T * .6 + i / 6) % 1), a = PI * .7 + i * .12; const rr = r * (.55 + .3 * u * (1 - o.block)); ell(Math.cos(a) * rr, Math.sin(a) * rr, r * .03, r * .04); X.fillStyle = 'rgba(90,160,255,.8)'; X.fill(); }
    if (o.block > .5) { crossMarkLocal(-r * .55, r * .78, r * .18); } }
  if (o.press) { for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + .2, d = r * (1.22 + .06 * Math.sin(T * 10 + i)); X.save(); X.translate(Math.cos(a) * d, Math.sin(a) * d); X.rotate(a + PI); X.globalAlpha = o.press;
      X.beginPath(); X.moveTo(0, 0); X.lineTo(r * .16, 0); X.moveTo(r * .1, -r * .05); X.lineTo(r * .17, 0); X.lineTo(r * .1, r * .05); X.strokeStyle = '#ff5a4a'; X.lineWidth = r * .035; X.stroke(); X.restore(); } X.globalAlpha = 1; }
  X.restore();
  // light rays
  if (o.rays) { const ph = (T * 1.2) % 1;
    for (let i = 0; i < 3; i++) { const yy = (i - 1) * r * .28; X.beginPath(); X.moveTo(-r * 1.9, yy); X.lineTo(-r * .7, yy * .6); X.lineTo(r * .78, yy * .15); X.strokeStyle = 'rgba(255,250,210,.95)'; X.lineWidth = r * .03; X.setLineDash([r * .1, r * .07]); X.lineDashOffset = -T * r * .8; X.stroke(); X.setLineDash([]); }
    if (o.rays === 'reflect') for (let i = 0; i < 3; i++) { const yy = (i - 1) * r * .28; X.beginPath(); X.moveTo(r * .78, yy * .15); X.lineTo(-r * .7, -yy * .4); X.lineTo(-r * 1.9, -yy * .9 - r * .1); X.strokeStyle = 'rgba(255,190,60,.95)'; X.lineWidth = r * .04; X.setLineDash([r * .1, r * .07]); X.lineDashOffset = -T * r * .8; X.stroke(); X.setLineDash([]); }
    if (o.rays === 'scatter') for (let i = 0; i < 14; i++) { const u = (ph + i / 14) % 1, a = -.9 + rnd(i) * 1.8, rr = r * (.74 - .25 * u * rnd(i * 3));
      ell(Math.cos(a + u * .4 * (rnd(i * 5) - .5)) * rr, Math.sin(a + u * .4 * (rnd(i * 5) - .5)) * rr, r * .035, r * .035); X.fillStyle = `rgba(110,180,255,${1 - u * .5})`; X.fill(); } }
  X.restore(); }
function crossMarkLocal(x, y, s) { X.beginPath(); X.moveTo(x - s / 2, y - s / 2); X.lineTo(x + s / 2, y + s / 2); X.moveTo(x + s / 2, y - s / 2); X.lineTo(x - s / 2, y + s / 2); X.strokeStyle = PLUM; X.lineWidth = s * .34; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = s * .2; X.stroke(); }
// sample box with an eye icon
function sampleBox(x, y, z, s, lab_, ec, glow = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  if (glow > 0) { X.save(); X.globalCompositeOperation = 'screen'; const c3 = hx(ec); const g = X.createRadialGradient(0, -.35, .05, 0, -.35, 1.1); g.addColorStop(0, `rgba(${c3[0]},${c3[1]},${c3[2]},${.8 * glow})`); g.addColorStop(1, `rgba(${c3[0]},${c3[1]},${c3[2]},0)`); X.fillStyle = g; X.fillRect(-1.2, -1.5, 2.4, 2.4); X.restore(); }
  rect(-.45, -.5, .9, .5); X.fillStyle = col('#e8eef4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  ell(0, -.62, .2, .2); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(0, -.62, .12, .12); X.fillStyle = ec; X.fill(); ell(0, -.62, .05, .05); X.fillStyle = '#140c1a'; X.fill();
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(lab_, 0, -.18); X.textAlign = 'left'; X.restore(); }
// ---------- people ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'herder') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2f5aa8', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .04 * HH, hw, .14 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); rect(-.5 * hw, top + .08 * HH, hw, .04 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill();
    ell(0, top - .24 * HH, .1 * hw, .1 * hw); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'sci') { X.beginPath(); X.ellipse(0, top + .16 * HH, .44 * hw, .22 * HH, 0, PI, 2 * PI); X.fillStyle = '#6a4a3a'; X.fill(); X.stroke();
    rect(-.36 * hw, hy - .2 * HH, .72 * hw, .06 * HH); X.fillStyle = PLUM; X.fill(); for (const sd of [-1, 1]) { ell(.08 * hw + sd * .13 * hw, hy, .1 * hw, .1 * hw); X.strokeStyle = PLUM; X.lineWidth = .025 * hw; X.stroke(); } }
  else if (t === 'santa') { X.beginPath(); X.moveTo(-.48 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .9 * HH, .55 * hw, top - .2 * HH); X.lineTo(.48 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .02 * HH, 1.04 * hw, .16 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); ell(.6 * hw, top - .2 * HH, .1 * hw, .1 * hw); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, hy + .05 * HH); X.quadraticCurveTo(0, hy + .85 * HH, .4 * hw, hy + .05 * HH); X.quadraticCurveTo(.1, hy + .3 * HH, -.3 * hw, hy + .05 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore(); };
const _item = item;
item = function (t, hands, h, p) { const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'lasso') { X.beginPath(); X.ellipse(r[0] + .1, r[1] + .1, .22, .3, .3, 0, 2 * PI); X.strokeStyle = col('#c8a060', 0, 0); X.lineWidth = .04; X.stroke(); return; }
  if (t === 'box') { rect(r[0] - .05, r[1] - .3, .4, .3); X.fillStyle = col('#e8eef4', 0, 0); X.fill(); X.stroke(); ell(r[0] + .15, r[1] - .38, .09, .09); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(r[0] + .15, r[1] - .38, .05, .05); X.fillStyle = p.boxEye || GOLDEYE; X.fill(); return; }
  if (t === 'reins') { X.beginPath(); X.moveTo(r[0], r[1]); X.quadraticCurveTo(r[0] + .8, r[1] + .3, r[0] + 1.6, r[1] - .1); X.strokeStyle = '#7a4a2a'; X.lineWidth = .035; X.stroke(); return; }
  return _item(t, hands, h, p); };
const herder = (o) => Object.assign({ c: '#2f5aa8', hat: 'herder', belt: '#f0c030', shoe: '#6a4a2e', seed: 51, h: 1.72, expr: 'smile' }, o);
const sci = (o) => Object.assign({ c: '#f4f4f0', hat: 'sci', belt: null, shoe: '#2a2a32', seed: 52, h: 1.74, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const santa = (o) => Object.assign({ c: '#c8282e', hat: 'santa', belt: '#1e1a20', shoe: '#1e1a20', seed: 61, h: 1.7, expr: 'grin' }, o);
function sleigh(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.9, -.2); X.lineTo(-1.0, -.9); X.quadraticCurveTo(-.4, -.7, .4, -.65); X.quadraticCurveTo(.7, -.7, .75, -.95); X.lineTo(.85, -.2); X.closePath(); X.fillStyle = col('#a8222a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(-1.1, -.02); X.lineTo(.9, -.02); X.quadraticCurveTo(1.2, -.05, 1.15, -.35); X.strokeStyle = '#f0c030'; X.lineWidth = .07; X.stroke(); X.restore(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwy = B('why'), bm = B('mirror'), br = B('research'), bp = B('pressure'), be = B('effect'), bu = B('uv'), bz = B('payoff');
  const tAugen = w('Augenfarbe'), tSommer = w('Sommer'), tGolden = w('golden'), tWinter = w('Winter'), tBlau = w('tiefblau'), tUnd = w('Und'), tTrick = w('Trick'), tGef = w('gefährlich'),
    tWeiss = w('Weißt'), tIm = w('Im', bwy.s), tHell = w('hell', bwy.s), tUhr = w('Uhr'), tImW = w('Im', tUhr), tSonne = w('Sonne', bwy.s), tNicht = w('nicht', bwy.s), tGenau = w('Genau'), tPolar = w('Polarnacht'),
    tHinter = w('Hinter'), tNetz = w('Netzhaut'), tSpiegel = w('Spiegel'), tKatzen = w('Katzen'), tImS = w('Im', bm.s + 2), tGold2 = w('golden', bm.s), tLicht = w('Licht', bm.s), tHinaus = w('hinaus'),
    tForscher = w('Forscher'), tLondon = w('London'), tHirten = w('Hirten'), tAus = w('aus', w('Hirten')), tStaun = w('staunten'), tBlau2 = w('blau', br.s),
    tGrund = w('Grund'), tPup = w('Pupillen'), tMonat = w('monatelang'), tOffen = w('offen'), tFluss = w('Flüssigkeit'), tAb = w('ab', bp.s), tDruck = w('Druck', bp.s), tSteigt = w('steigt'), tFast = w('Fast', bp.s), tStar = w('Star'), tDruck2 = w('Druck', tStar), tPresst = w('presst'), tFasern = w('Fasern'), tPloetz = w('plötzlich'), tBlau3 = w('blau', tStar),
    tJetzt = w('Jetzt', be.s), tVerstr = w('verstreut'), tDie = w('Die', be.s), tTausend = w('tausendmal'), tEmpf = w('empfindlicher'), tPreis = w('Preis'), tUnsch = w('unschärfer'),
    tNoch = w('noch', bu.s), tSehen = w('sehen', bu.s), tUV = w('UV-Licht'), tSchnee = w('Schnee', bu.s), t90 = w('90'), tZur = w('zurück', bu.s), tFlechten = w('Flechten'), tFutter = w('Winterfutter'), tSchluck = w('schlucken'), tUnd2 = w('Und', tSchluck), tWolf = w('Wolfsfell'), tFuer = w('Für', bu.s), tFlecken = w('Flecken'),
    tWeisse = w('weiße'), tGetarnt = w('getarnt'), tAusser = w('außer'), tBeute = w('Beute'), tUnd3 = w('Und', bz.s + 1), tWeih = w('Weihnachtsmanns'), tFliegen = w('fliegen'), tBlauen = w('blauen'), tAugen2 = w('Augen', bz.s + 1);
  KICKS = [{ t: tAugen, a: 9 }, { t: tGolden, a: 7 }, { t: tBlau, a: 9 }, { t: tGef, a: 12 }, { t: tWeiss, a: 6 }, { t: tUhr, a: 6 }, { t: tPolar, a: 9 }, { t: tSpiegel, a: 8 }, { t: tHinaus, a: 7 },
    { t: tStaun, a: 7 }, { t: tBlau2, a: 11 }, { t: tOffen, a: 7 }, { t: tSteigt, a: 12 }, { t: tStar, a: 8 }, { t: tBlau3, a: 11 }, { t: tVerstr, a: 7 }, { t: tTausend, a: 12 }, { t: tUnsch, a: 8 },
    { t: tUV, a: 10 }, { t: t90, a: 9 }, { t: tFlechten, a: 6 }, { t: tWolf, a: 12 }, { t: tFlecken, a: 7 }, { t: tGetarnt, a: 7 }, { t: tBeute, a: 12 }, { t: tFliegen, a: 7 }, { t: tBlauen, a: 11 }];
  TREMORS = [{ a: tGef - .2, b: tGef + .8, amp: 2.4 }, { a: tSteigt - .3, b: tSteigt + 1.0, amp: 3.2 }, { a: tWolf - .2, b: tWolf + .9, amp: 2.8 }, { a: tBeute - .2, b: tBeute + .7, amp: 2.2 }];
  DANGER = [tGef, tSteigt, tWolf];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const tun = (o = {}) => bgPass(o);
  const flakes = n => { if (!SUMMER) snowfall(n); };
  const uvOn = (t, t0) => { UV = t >= t0 ? 1 : 0; };
  SHOTS = [
    // 0a reindeer change their eye colour
    { s: 0, e: tSommer - .05, light: () => ({ night: .35 }), cam: C(0, tSommer, -10.0, -9.2, -2),
      draw: t => { tun({}); flakes(50); UV = 0; deerFace(0, -2.1, -2.5, 1.35, { eye: Math.sin(T * 5) * .5 + .5, shine: .7, expr: t > tAugen ? 'shock' : 'neutral' });
        if (t > tAugen - .1) stampText(0, -4.55, -2.15, tAugen, 'AUGENFARBE?!', .42, '#ffe14d'); } },
    // 0b summer golden / winter blue
    { s: tSommer - .05, e: tWinter - .05, light: () => ({ gold: .75 }), cam: C(tSommer, tWinter, -10.6, -9.8, 2),
      draw: t => { tun({ summer: true }); sunDisc(1.3, -4.3, -2.6, .3); deerFace(0, -2.1, -2.5, 1.3, { eye: 'gold', shine: .4 + .6 * ramp(t, tGolden - .2, .4), expr: 'neutral' });
        label(0, -4.85, -2.2, tSommer, 'SOMMER', .4, '#ffffff'); if (t > tGolden - .1) { stampText(0, -4.2, -2.15, tGolden, 'GOLDEN', .5, '#ffc84a'); sparkle(-.27, -2.25, -2.2, tGolden, .4, 5); sparkle(.27, -2.25, -2.2, tGolden, .4, 5); } } },
    { s: tWinter - .05, e: tUnd - .05, light: () => ({ night: .9 }), cam: C(tWinter, tUnd, -10.6, -9.6, -2),
      draw: t => { tun({ aurora: .8 }); flakes(60); deerFace(0, -2.1, -2.5, 1.3, { eye: 'blue', shine: .5 + .5 * ramp(t, tBlau - .2, .4), expr: 'neutral', pupil: .6 });
        label(0, -4.85, -2.2, tWinter, 'WINTER', .4, '#ffffff'); if (t > tBlau - .1) { stampText(0, -4.2, -2.15, tBlau, 'TIEFBLAU', .5, '#7ac0ff'); sparkle(-.27, -2.25, -2.2, tBlau, .4, 5); sparkle(.27, -2.25, -2.2, tBlau, .4, 5); } } },
    // 0c a trick that is almost dangerous
    { s: tUnd - .05, e: bwy.s, light: () => ({ night: .8 }), cam: C(tUnd, bwy.s, -10.8, -9.6, 3),
      draw: t => { tun({ aurora: .5 }); flakes(50); reindeer(.55, -2.6, 1.05, { face: -1, eye: 'blue', expr: t > tGef ? 'shock' : 'neutral', seed: 3 });
        person(herder({ x: -1.45, z: -2.62, face: 1, expr: t > tGef ? 'shock' : 'smile', pose: t > tGef ? 'shock' : 'idle' }));
        if (t > tTrick - .1) label(0, -4.85, -2.2, tTrick, 'EIN TRICK …', .36, '#ffffff');
        if (t > tGef - .1) stampText(0, -4.15, -2.15, tGef, 'FAST GEFÄHRLICH!', .36); } },
    // 1a why?
    { s: bwy.s, e: tIm - .05, light: () => ({ night: .4 }), cam: C(bwy.s, tIm, -10.8, -9.8, 2),
      draw: t => { tun({}); flakes(40); reindeer(.7, -2.6, 1.0, { face: -1, eye: .5, seed: 4 });
        person(kid({ x: -1.2, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(-1.2, -2.2, -2.2, tWeiss + .15, 3, .3);
        if (t > tWeiss - .1) stampText(0, -4.4, -2.15, tWeiss, 'WARUM?', .6, '#ffe14d'); } },
    // 1b summer: light around the clock
    { s: tIm - .05, e: tImW - .05, light: () => ({ gold: .55 }), cam: C(tIm, tImW, -11.0, -10.0, -2),
      draw: t => { tun({ summer: true, tent: true }); const a = (t - tIm) * 2.2; sunDisc(Math.cos(a) * 1.4, -3.6 + Math.sin(a) * .45, -2.6, .3);
        reindeer(.6, -2.6, 1.0, { face: -1, eye: 'gold', walk: t * 4, seed: 5, headDown: true, chew: true });
        person(herder({ x: -1.4, z: -2.62, face: 1, expr: 'grin', pose: 'wave' }));
        if (t > tHell - .1) label(0, -4.85, -2.2, tHell, 'IM SOMMER: HELL', .34, '#ffffff');
        if (t > tUhr - .1) stampText(0, -4.2, -2.15, tUhr, '24 STUNDEN!', .48, '#ffe14d'); } },
    // 1c winter: no sun – polar night right now
    { s: tImW - .05, e: bm.s, light: () => ({ night: .95 }), cam: C(tImW, bm.s, -11.0, -9.8, 2),
      draw: t => { tun({ aurora: ramp(t, tGenau - .3, .8), tent: true }); flakes(50);
        reindeer(.6, -2.6, 1.0, { face: -1, eye: 'blue', seed: 6 }); person(herder({ x: -1.4, z: -2.62, face: 1, expr: 'neutral', pose: 'idle' }));
        if (t > tSonne - .1) label(0, -4.85, -2.2, tSonne, 'KEINE SONNE', .36, '#9ad0ff'); if (t > tNicht) crossMark(1.2, -4.2, -2.2, tNicht, .4);
        if (t > tPolar - .1) { stampText(0, -4.15, -2.15, tPolar, 'POLARNACHT – JETZT!', .3, '#8affc0'); } } },
    // 2a a mirror behind the retina, like cats
    { s: bm.s, e: tImS - .05, light: () => ({ night: .85 }), cam: C(bm.s, tImS, -10.6, -9.8, -2),
      draw: t => { tun({}); flakes(30);
        eyeDiagram(.15, -2.35, -2.45, 1.05, { k: eob((t - bm.s) / .35), tap: 0 });
        if (t > tNetz - .1) { label(.15, -3.6, -2.2, tNetz, 'NETZHAUT', .22, '#ff9ab0'); }
        if (t > tSpiegel - .1) { stampText(0, -4.6, -2.15, tSpiegel, 'SPIEGEL!', .5, '#ffe14d'); ringPulse(1.05, -2.35, -2.2, tSpiegel, .35); }
        if (t > tKatzen - .1) { setLayer(-2.3, 0); for (const sd of [-1, 1]) { ell(-1.45 + sd * .16, -1.0, .08, .05); X.fillStyle = '#c8f04a'; X.fill(); } label(-1.45, -.55, -2.2, tKatzen, 'WIE KATZEN', .2, '#ffffff'); } } },
    // 2b summer: golden, throws almost all light back out
    { s: tImS - .05, e: br.s, light: () => ({ gold: .55 }), cam: C(tImS, br.s, -10.6, -9.8, 2),
      draw: t => { tun({ summer: true }); eyeDiagram(.15, -2.35, -2.45, 1.05, { tap: 0, rays: t > tLicht - .2 ? 'reflect' : null, pupil: .1 });
        label(0, -4.85, -2.2, tImS, 'SOMMER: GOLDEN', .34, '#ffc84a');
        if (t > tHinaus - .1) stampText(0, -4.2, -2.15, tHinaus, '95 % ZURÜCK!', .48, '#ffe14d'); } },
    // 3a researchers + herders, eyes from summer and winter
    { s: br.s, e: tStaun - .05, light: () => ({ night: .5 }), cam: C(br.s, tStaun, -10.8, -9.8, -2),
      draw: t => { tun({ tent: true }); flakes(30);
        person(herder({ x: -.9, z: -2.62, face: 1, pose: 'hold', item: 'box', boxEye: GOLDEYE, expr: 'smile' }));
        person(sci({ x: .95, z: -2.6, face: -1, pose: 'hold', item: t > tHirten ? 'box' : null, boxEye: BLUEEYE, expr: 'smile' }));
        if (t > tLondon - .1) label(0, -4.85, -2.2, tLondon, 'LONDON + TROMSØ', .32, '#ffffff');
        if (t > tAus - .1) { label(-.9, -3.9, -2.2, tAus, 'SOMMER', .22, '#ffc84a'); label(.95, -3.9, -2.2, tAus + .3, 'WINTER', .22, '#7ac0ff'); } } },
    // 3b and were amazed: the winter eyes were blue
    { s: tStaun - .05, e: bp.s, light: () => ({}), cam: C(tStaun, bp.s, -10.4, -9.4, 2),
      draw: t => { tun({ lab: true }); table(.35, -2.5, 2.4, '#8a9aa8');
        sampleBox(-.15, -.82, -2.52, .8, 'SOMMER', GOLDEYE, .3); sampleBox(.85, -.82, -2.52, .8, 'WINTER', BLUEEYE, ramp(t, tBlau2 - .2, .4));
        person(sci({ x: -1.35, z: -2.62, face: 1, pose: t > tBlau2 ? 'shock' : 'hold', item: t > tBlau2 ? null : 'magnifier', expr: t > tStaun ? 'shock' : 'neutral' }));
        if (t > tBlau2 - .1) { stampText(0, -4.3, -2.15, tBlau2, 'BLAU!', .7, '#7ac0ff'); sparkle(.85, -1.4, -2.2, tBlau2, .5, 6); } } },
    // 4a pupils wide open for months
    { s: bp.s, e: tFluss - .05, light: () => ({ night: .95 }), cam: C(bp.s, tFluss, -10.2, -9.4, -2),
      draw: t => { tun({ aurora: .4 }); flakes(40); deerFace(0, -2.1, -2.5, 1.3, { eye: .35, shine: .5, pupil: .2 + .8 * ramp(t, tPup - .2, .8), expr: 'neutral' });
        if (t > tGrund - .1) label(0, -4.85, -2.2, tGrund, 'DER GRUND:', .34, '#ffffff');
        if (t > tOffen - .1) stampText(0, -4.2, -2.15, tOffen, 'PUPILLEN WEIT OFFEN', .36, '#ffe14d');
        if (t > tMonat - .1) label(0, -.35, -2.2, tMonat, 'MONATELANG', .3, '#9ad0ff'); } },
    // 4b fluid drains badly, pressure rises – almost like glaucoma
    { s: tFluss - .05, e: tDruck2 - .05, light: () => ({ night: .6 }), cam: C(tFluss, tDruck2, -10.8, -9.8, 2),
      draw: t => { tun({}); const pr = ramp(t, tDruck - .2, 1.0);
        eyeDiagram(-.25, -2.35, -2.45, .95, { tap: .1, pupil: 1, fluid: true, block: t > tAb ? 1 : 0, swell: pr, press: t > tSteigt ? 1 : 0 });
        gauge(1.45, -3.3, -2.4, .45, .15 + .8 * pr);
        if (t > tFluss - .1) label(0, -4.85, -2.2, tFluss, 'FLÜSSIGKEIT STAUT SICH', .24, '#9ad0ff');
        if (t > tSteigt - .1) stampText(0, -4.2, -2.15, tSteigt, 'DRUCK STEIGT!', .46);
        if (t > tStar - .1) label(0, -.45, -2.2, tStar, 'FAST WIE GRÜNER STAR', .26, '#ffe14d'); } },
    // 4c pressure squeezes fibres – mirror turns blue
    { s: tDruck2 - .05, e: be.s, light: () => ({ night: .6 }), cam: C(tDruck2, be.s, -10.4, -9.4, -2),
      draw: t => { tun({}); const sq = ramp(t, tPresst - .1, tPloetz - tPresst + .3), tp = ramp(t, tPloetz, tBlau3 - tPloetz + .2);
        eyeDiagram(.1, -2.35, -2.45, 1.05, { tap: tp, squeeze: sq, pupil: 1, press: 1 - tp * .6 });
        if (t > tFasern - .1) label(0, -4.85, -2.2, tFasern, 'FASERN ZUSAMMENGEPRESST', .21, '#ffffff');
        if (t > tBlau3 - .1) { stampText(0, -4.2, -2.15, tBlau3, 'SPIEGEL WIRD BLAU!', .32, '#7ac0ff'); sparkle(1.0, -2.35, -2.2, tBlau3, .7, 7); } } },
    // 5a light no longer thrown out but scattered inside
    { s: be.s, e: tDie - .05, light: () => ({ night: .85 }), cam: C(be.s, tDie, -10.6, -9.8, 2),
      draw: t => { tun({ aurora: .4 }); eyeDiagram(.15, -2.35, -2.45, 1.05, { tap: 1, squeeze: 1, pupil: 1, rays: t > tVerstr - .4 ? 'scatter' : 'in' });
        if (t > tJetzt) crossMark(-1.45, -3.2, -2.2, tJetzt + .4, .45);
        if (t > tVerstr - .1) stampText(0, -4.3, -2.15, tVerstr, 'LICHT BLEIBT IM AUGE', .32, '#7ac0ff'); } },
    // 5b at least 1000x more sensitive
    { s: tDie - .05, e: tPreis - .05, light: t => ({ night: .97 - .5 * ramp(t, tTausend - .2, .6) }), cam: C(tDie, tPreis, -10.8, -9.6, -2),
      draw: t => { tun({ aurora: .6 }); flakes(40); reindeer(.5, -2.6, 1.05, { face: -1, eye: 'blue', seed: 7, expr: t > tTausend ? 'shock' : 'neutral', shine: .9 });
        lichen(-1.3, -2.7, 1.2);
        if (t > tDie + .1) label(0, -4.85, -2.2, tDie + .1, 'NETZHAUT IM WINTER:', .3, '#ffffff');
        if (t > tTausend - .1) stampText(0, -4.15, -2.15, tTausend, '×1000 EMPFINDLICHER', .3, '#ffe14d'); } },
    // 5c the price: blurrier
    { s: tPreis - .05, e: bu.s, dof: 14, light: () => ({ night: .5 }), cam: C(tPreis, bu.s, -10.4, -9.4, 2),
      draw: t => { tun({ aurora: .3, tent: true }); reindeer(.5, -2.6, 1.05, { face: -1, eye: 'blue', seed: 8, expr: t > tUnsch ? 'worried' : 'neutral' });
        if (t > tPreis - .1) label(0, -4.85, -2.2, tPreis, 'DER PREIS:', .36, '#ffffff');
        if (t > tUnsch - .1) stampText(0, -4.15, -2.15, tUnsch, 'UNSCHÄRFER', .5, '#ffb84d'); } },
    // 6a reindeer see UV light
    { s: bu.s, e: tSchnee - .05, light: () => ({}), cam: C(bu.s, tSchnee, -10.8, -9.8, -2),
      draw: t => { uvOn(t, tUV); tun({}); flakes(30); reindeer(.5, -2.6, 1.05, { face: -1, eye: 'blue', seed: 9, expr: t > tUV ? 'shock' : 'neutral' });
        if (t > tNoch - .1) label(0, -4.85, -2.2, tNoch, 'NOCH EIN TRICK:', .34, '#ffffff');
        if (t > tUV - .1) stampText(0, -4.15, -2.15, tUV, 'UV-LICHT!', .6, '#d89aff'); },
      fx: t => uvGrade(t >= tUV ? ramp(t, tUV - .1, .3) : 0) },
    // 6b snow reflects up to 90 %
    { s: tSchnee - .05, e: tFlechten - .05, light: () => ({}), cam: C(tSchnee, tFlechten, -11.0, -10.0, 2),
      draw: t => { UV = 1; tun({}); flakes(40); reindeer(-.4, -2.6, 1.0, { face: 1, eye: 'blue', seed: 10 });
        for (let i = 0; i < 6; i++) sparkle(-1.6 + i * .65, -.25, -2.3, t90 - .3 + i * .08, .35, 4);
        if (t > t90 - .1) stampText(0, -4.3, -2.15, t90, 'BIS 90 % ZURÜCK', .44, '#ffffff'); },
      fx: t => uvGrade(1, 1.2) },
    // 6c lichen and wolf fur swallow UV – dark spots in the snow
    { s: tFlechten - .05, e: bz.s, light: () => ({}), cam: C(tFlechten, bz.s, -11.2, -10.0, -2),
      draw: t => { UV = 1; tun({}); flakes(30);
        lichen(-.2, -2.75, 1.3, eob((t - tFlechten) / .4)); lichen(-1.3, -2.8, 1.0, eob((t - tFlechten - .2) / .4));
        reindeer(-.75, -2.6, .95, { face: 1, eye: 'blue', seed: 11, headDown: t < tWolf, chew: t < tWolf, expr: t > tWolf ? 'shock' : 'neutral' });
        if (t > tWolf - .4) wolf(lerp(2.9, 1.1, ramp(t, tWolf - .4, .8)), -2.55, .9, { face: -1, walk: t > tWolf + .4 ? null : t * 6 });
        if (t > tFutter - .1) label(0, -4.85, -2.2, tFutter, 'FLECHTEN = FUTTER', .3, '#ffffff');
        if (t > tWolf - .1) stampText(0, -4.15, -2.15, tWolf, 'WOLF!', .6);
        if (t > tFlecken - .1) { ringPulse(-.2, -.15, -2.2, tFlecken, .45); ringPulse(1.1, -.7, -2.2, tFlecken, .7, '#ff5a4a'); } },
      fx: t => uvGrade(1) },
    // 7a the white wolf is perfectly camouflaged – except for its prey
    { s: bz.s, e: tUnd3 - .05, light: () => ({}), cam: C(bz.s, tUnd3, -11.0, -9.8, 2),
      draw: t => { uvOn(t, tAusser); tun({}); flakes(40);
        wolf(1.2, -2.55, .95, { face: -1 }); person(herder({ x: -1.55, z: -2.64, face: 1, expr: 'neutral', pose: 'idle' }));
        reindeer(-.55, -2.6, .9, { face: 1, eye: 'blue', seed: 12, expr: t > tAusser ? 'shock' : 'neutral' });
        if (t > tGetarnt - .1) label(0, -4.85, -2.2, tGetarnt, 'PERFEKT GETARNT …', .34, '#ffffff');
        if (t > tBeute - .1) stampText(0, -4.15, -2.15, tBeute, '… AUSSER FÜR DIE BEUTE!', .28, '#ffe14d'); },
      fx: t => uvGrade(t >= tAusser ? ramp(t, tAusser - .1, .3) : 0) },
    // 7b Santa's reindeer fly with blue eyes right now
    { s: tUnd3 - .05, e: bz.e, light: () => ({ night: .95 }), cam: t => keys(t, [{ t: tUnd3, x: 0, y: -1.5, z: -11.0, hy: 250, roll: -2 }, { t: tBlauen, x: .1, y: -1.6, z: -10.0, hy: 245, roll: 2 }, { t: bz.e, x: .1, y: -1.6, z: -9.6, hy: 245, roll: 3 }]),
      draw: t => { UV = 0; tun({ aurora: 1, tent: true }); flakes(50); const u = ramp(t, tUnd3, bz.e - tUnd3 - .6), fx0 = lerp(-.7, -.1, u), fy = -1.9 - u * .5 + Math.sin(t * 3) * .08;
        person(santa({ x: fx0 - 1.05, y: fy + .32, z: -2.52, face: 1, pose: 'cheer', h: 1.15, expr: 'grin' })); sleigh(fx0 - 1.0, fy + .4, -2.5, .62);
        for (let i = 0; i < 2; i++) reindeer(fx0 + .45 + i * .95, -2.45, .55, { face: 1, y: fy + .35 - i * .12, walk: t * 7 + i, eye: 'blue', shine: 1, harness: true, seed: 13 + i, expr: t > tBlauen ? 'shock' : 'neutral' });
        if (t > tWeih - .1) { label(0, -5.05, -2.2, tWeih, 'UND DIE RENTIERE', .3, '#ffffff'); label(0, -4.7, -2.2, tWeih + .15, 'VOM WEIHNACHTSMANN?', .3, '#ffffff'); }
        if (t > tBlauen - .1) stampText(0, -4.15, -2.15, tBlauen, 'MIT BLAUEN AUGEN!', .34, '#7ac0ff'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
function uvGrade(a, extra = 1) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save();
  X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgba(190,150,255,${.85 * a})`; X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = 'screen'; X.fillStyle = `rgba(70,30,140,${.3 * a})`; X.fillRect(0, 0, W, H);
  const g = X.createLinearGradient(0, H * .75, 0, H); g.addColorStop(0, 'rgba(230,200,255,0)'); g.addColorStop(1, `rgba(230,200,255,${.35 * a * extra})`); X.fillStyle = g; X.fillRect(0, H * .7, W, H * .3);
  X.restore(); }
build();
window.render = render;
