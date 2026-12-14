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
// helpers from suedpol-amundsen
function ghost(a, fn) { X.save(); const ga = X.globalAlpha; const sl = setLayer; setLayer = (z, f) => { sl(z, f); X.globalAlpha = a; }; try { fn(); } finally { setLayer = sl; X.globalAlpha = ga; X.restore(); } }

// ---------- text helpers ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.5); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.45); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
bubbleText = function (x, y, z, t0, txt, s = 1, fill = '#ffffff', tc = PLUM) {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.font = '800 .62px Poppins'; let w = X.measureText(txt).width; const sc = Math.min(s, 2.7 / (w + .64));
  X.save(); X.translate(x, y); X.scale(k * sc, k * sc); X.textAlign = 'center'; X.textBaseline = 'middle';
  ell(0, 0, w / 2 + .32, .5); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.15, .42); X.lineTo(-.35, .8); X.lineTo(.1, .46); X.fillStyle = fill; X.fill();
  X.fillStyle = tc; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic';
};
// ---------- effects ----------
function flash(t0, a = .8, c = '255,255,255') { const u = (T - t0) / .25; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(${c},${a * (1 - u)})`; X.fillRect(0, 0, W, H); }
function cross(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - s, y - s); X.lineTo(x - s + 2 * s * Math.min(1, k * 2), y - s + 2 * s * Math.min(1, k * 2));
  if (k > .5) { X.moveTo(x + s, y - s); X.lineTo(x + s - 2 * s * (k - .5) * 2, y - s + 2 * s * (k - .5) * 2); } X.strokeStyle = PLUM; X.lineWidth = .17; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#e02a2a'; X.lineWidth = .11; X.stroke(); }
function sheet(x, y, z, w, h, k, draw) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.03); X.scale(k, k); rect(-w / 2, -h / 2, w, h); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); draw(w, h); X.restore(); X.textAlign = 'left'; }
function txtC(t, x, y, size, c = PLUM) { X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.fillStyle = c; X.fillText(t, x, y); }
// Geschenkpapier (1917): erfunden, weil einem Laden in Kansas City das Seidenpapier ausging
// ---------- hats ----------
const _hatG = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'parted') { // Seitenscheitel (Brüder 1917)
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col(f || '#3a2a1e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.12 * hw, top - .1 * HH); X.quadraticCurveTo(.1 * hw, top + .02 * HH, .45 * hw, top + .12 * HH); X.strokeStyle = col('#1e140e', 0, 0); X.lineWidth = 2 / S; X.stroke(); X.restore(); return; }
  if (t === 'derby') { // Melone
    rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .09 * HH); X.fillStyle = col('#2a2420', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .12 * HH, .4 * hw, .42 * HH, 0, PI, 2 * PI); X.fillStyle = col('#332c28', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'flowerhat') { // Damenhut 1917
    X.beginPath(); X.ellipse(0, top + .12 * HH, .78 * hw, .14 * HH, 0, 0, 2 * PI); X.fillStyle = col('#5a3a5a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .06 * HH, .4 * hw, .3 * HH, 0, PI, 2 * PI); X.fill(); X.stroke();
    for (const [dx, c] of [[-.25, '#e85a6a'], [.05, '#ffd24a'], [.3, '#e85a6a']]) { ell(dx * hw, top - .08 * HH, .09 * hw, .09 * hw); X.fillStyle = c; X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'pigtails') { X.beginPath(); X.ellipse(0, top + .18 * HH, .48 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#7a4a26', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .58 * hw, top + .4 * HH, .13 * hw, .2 * HH); X.fill(); X.stroke(); ell(s * .52 * hw, top + .24 * HH, .05 * hw, .05 * hw); X.fillStyle = '#e04a6a'; X.fill(); X.fillStyle = col('#7a4a26', 0, 0); } X.restore(); return; }
  if (t === 'santahat') { X.beginPath(); X.moveTo(-.5 * hw, top + .14 * HH); X.quadraticCurveTo(0, top - .9 * HH, .7 * hw, top - .5 * HH); X.lineTo(.5 * hw, top + .14 * HH); X.closePath(); X.fillStyle = col('#d0282e', 0, 0); X.fill(); X.stroke();
    rect(-.55 * hw, top + .06 * HH, 1.1 * hw, .16 * HH); X.fillStyle = '#fafafa'; X.fill(); X.stroke(); ell(.72 * hw, top - .5 * HH, .12 * hw, .12 * hw); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatG(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemG = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'gift') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .12; X.save(); X.translate(cx, cy); boxShape(p.wrap || 'pattern', .5, .36); X.restore(); return; }
  if (t === 'sheet') { X.save(); X.translate(r[0] + .05, r[1] - .28); X.rotate(.12 + Math.sin(T * 3) * .05); patSheet(p.pat || 'fr1', .62, .46); X.restore(); return; }
  if (t === 'lantern') { X.save(); X.translate(r[0], r[1] + .05); X.beginPath(); X.moveTo(0, 0); X.lineTo(0, .1); X.strokeStyle = '#2a2a2a'; X.lineWidth = .02; X.stroke();
    rect(-.08, .1, .16, .22); X.fillStyle = '#ffd27a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); return; }
  return _itemG(t, hands, h, p);
};
// ---------- characters ----------
const rollie = (o) => Object.assign({ c: '#6a4a3a', hat: 'parted', belt: '#3a2a20', shoe: '#1a1414', seed: 21, h: 1.84, expr: 'neutral', must: '#4a3020' }, o);
const jc = (o) => Object.assign({ c: '#3a5a7a', hat: 'parted', belt: '#22303e', shoe: '#1a1414', seed: 31, h: 1.76, expr: 'smile' }, o);
const lady = (o) => Object.assign({ c: '#8a3a4a', hat: 'flowerhat', belt: null, shoe: '#2a2228', seed: 51, h: 1.68, expr: 'smile' }, o);
const gent = (o) => Object.assign({ c: '#4a4652', hat: 'derby', belt: '#2a2630', shoe: '#14141a', seed: 61, h: 1.8, expr: 'neutral', must: '#5a4030' }, o);
const kid17 = (o) => Object.assign({ c: '#3a6a5a', hat: 'cap', belt: null, shoe: '#2a2228', seed: 71, h: 1.22, expr: 'grin' }, o);
const dad = (o) => Object.assign({ c: '#3a7a5a', hat: 'beanie', belt: null, shoe: '#2a2228', seed: 81, h: 1.8, expr: 'grin' }, o);
const girl = (o) => Object.assign({ c: '#e07a9a', hat: 'pigtails', belt: null, shoe: '#f2e0e8', seed: 91, h: 1.24, expr: 'grin' }, o);
const mum = (o) => Object.assign({ c: '#5a5a9a', hat: 'bun', belt: null, shoe: '#2a2228', seed: 95, h: 1.7, expr: 'smile' }, o);

// ---------- Muster / Papier ----------
const PATS = {
  fr1: { base: '#2f5aa8', m: '#f0c84a', kind: 'diamond' },
  fr2: { base: '#2f7a4e', m: '#e8443a', kind: 'dots' },
  fr3: { base: '#d0607a', m: '#fff2f4', kind: 'flower' },
  fr4: { base: '#e8c24a', m: '#a8323a', kind: 'stripe' },
  tred: { base: '#d83a3a', m: null }, tgreen: { base: '#3a9a5a', m: null }, twhite: { base: '#f4f2ee', m: null },
  shiny: { base: '#c8ccd8', m: null, shiny: true }, gold: { base: '#e0b040', m: null, shiny: true },
};
function patFill(pat, x0, y0, w, h) {
  const P = PATS[pat]; X.save(); X.beginPath(); X.rect(x0, y0, w, h); X.clip();
  if (P.shiny) { const g = X.createLinearGradient(x0, y0, x0 + w, y0 + h); const sh = (T * .35) % 1.6 - .3;
    g.addColorStop(0, P.base); g.addColorStop(clamp(sh - .12, 0, 1), P.base); g.addColorStop(clamp(sh, 0, 1), '#ffffff'); g.addColorStop(clamp(sh + .12, 0, 1), P.base); g.addColorStop(1, P.base);
    X.fillStyle = g; X.fillRect(x0, y0, w, h);
    X.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 10; i++) { const a = rnd(i * 7 + 3), b = rnd(i * 11 + 1); const k = .5 + .5 * Math.sin(T * 6 + i * 2); ell(x0 + a * w, y0 + b * h, .012 * k + .004, .012 * k + .004); X.fill(); }
  } else { X.fillStyle = col(P.base, 0, 0); X.fillRect(x0, y0, w, h); }
  if (P.m) { const st = .11; X.fillStyle = col(P.m, 0, 0); X.strokeStyle = col(P.m, 0, 0);
    for (let yy = y0 + st / 2, j = 0; yy < y0 + h + st; yy += st, j++) for (let xx = x0 + (j % 2 ? st / 2 : 0), i = 0; xx < x0 + w + st; xx += st, i++) {
      if (P.kind === 'diamond') { X.beginPath(); X.moveTo(xx, yy - .03); X.lineTo(xx + .022, yy); X.lineTo(xx, yy + .03); X.lineTo(xx - .022, yy); X.closePath(); X.fill(); }
      else if (P.kind === 'dots') { ell(xx, yy, .018, .018); X.fill(); }
      else if (P.kind === 'flower') { for (let q = 0; q < 5; q++) { ell(xx + Math.cos(q * 1.257) * .017, yy + Math.sin(q * 1.257) * .017, .012, .012); X.fill(); } }
    }
    if (P.kind === 'stripe') { X.lineWidth = .018; for (let xx = x0 - h; xx < x0 + w; xx += .09) { X.beginPath(); X.moveTo(xx, y0 + h); X.lineTo(xx + h, y0); X.stroke(); } }
  }
  X.restore();
}
function patSheet(pat, w, h) { patFill(pat, -w / 2, -h / 2, w, h); rect(-w / 2, -h / 2, w, h); X.strokeStyle = PLUM; X.lineWidth = Math.max(.012, w * .03); X.stroke(); }
// Geschenkbox mit Verpackungsart (lokale Koordinaten: Boden-Mitte = 0,0)
function boxShape(kind, w, h) {
  X.strokeStyle = PLUM; X.lineWidth = Math.max(.012, w * .045); X.lineJoin = 'round';
  if (kind === 'brown' || kind === 'news' || kind === 'cloth') {
    const base = { brown: '#a8784a', news: '#d6d2c4', cloth: '#5a7aa0' }[kind];
    if (kind === 'cloth') { X.beginPath(); X.moveTo(-w / 2, 0); X.lineTo(-w / 2 - .02, -h * .9); X.quadraticCurveTo(0, -h * 1.05, w / 2 + .02, -h * .9); X.lineTo(w / 2, 0); X.closePath(); X.fillStyle = col(base, 0, 0); X.fill(); X.stroke();
      for (const s of [-1, 1]) { X.beginPath(); X.moveTo(0, -h); X.quadraticCurveTo(s * w * .35, -h * 1.5, s * w * .18, -h * 1.05); X.closePath(); X.fillStyle = col('#4a6a90', 0, 0); X.fill(); X.stroke(); }
      X.beginPath(); for (let i = 1; i < 5; i++) { X.moveTo(-w / 2 + i * w / 5, -h * .9); X.lineTo(-w / 2 + i * w / 5, 0); } X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = w * .04; X.stroke(); return; }
    rect(-w / 2, -h, w, h); X.fillStyle = col(base, 0, 0); X.fill(); X.stroke();
    if (kind === 'news') { X.beginPath(); for (let i = 0; i < 7; i++) { X.moveTo(-w * .42, -h + h * .14 + i * h * .12); X.lineTo(i % 3 === 2 ? 0 : w * .42, -h + h * .14 + i * h * .12); } X.strokeStyle = 'rgba(40,40,50,.55)'; X.lineWidth = h * .035; X.stroke();
      rect(-w * .42, -h * .95, w * .4, h * .12); X.fillStyle = 'rgba(30,30,40,.7)'; X.fill(); }
    X.beginPath(); X.moveTo(0, -h); X.lineTo(0, 0); X.moveTo(-w / 2, -h / 2); X.lineTo(w / 2, -h / 2); X.strokeStyle = col('#e8dcc0', 0, 0); X.lineWidth = w * .035; X.stroke();
    X.beginPath(); X.moveTo(0, -h); X.lineTo(-w * .1, -h - h * .14); X.moveTo(0, -h); X.lineTo(w * .1, -h - h * .14); X.stroke(); return; }
  patFill(kind, -w / 2, -h, w, h); rect(-w / 2, -h, w, h); X.strokeStyle = PLUM; X.stroke();
  const rc = kind === 'gold' ? '#c8282e' : '#f0c030';
  rect(-w * .06, -h, w * .12, h); X.fillStyle = col(rc, 0, 0); X.fill(); X.stroke();
  for (const s of [-1, 1]) { X.beginPath(); X.moveTo(0, -h); X.quadraticCurveTo(s * w * .42, -h - h * .55, s * w * .2, -h - h * .05); X.closePath(); X.fillStyle = col(rc, 0, 0); X.fill(); X.stroke(); }
}
function giftBox(x, y, z, s, kind, k = 1, rot = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k); boxShape(kind, 1, .72); X.restore(); }
function sheetAt(x, y, z, s, pat, k = 1, rot = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k); patSheet(pat, 1, .72); X.restore(); }
// ---------- Ladenmöbel ----------
function shelfUnit(x, z, w = 3, o = {}) { setLayer(z, 0); const h = 2.6;
  rect(x - w / 2, -h, w, h); X.fillStyle = col('#5a3a26'); X.fill(); ink(2.6, PLUM);
  rect(x - w / 2 + .08, -h + .08, w - .16, h - .16); X.fillStyle = col('#3e2818'); X.fill();
  for (let r = 0; r < 4; r++) { const yb = -h + .65 * (r + 1); rect(x - w / 2, yb - .05, w, .06); X.fillStyle = col('#6a4630'); X.fill(); ink(1.6, PLUM);
    if (o.empty) { if (r === 1) { X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = 'rgba(200,180,150,.35)'; X.fillText('· · ·', x, yb - .15); X.textAlign = 'left'; } continue; }
    const n = Math.floor((w - .3) / .26);
    for (let i = 0; i < n; i++) { const px = x - w / 2 + .2 + i * .26;
      if (r < 2 || o.tissue) { const c = ['tred', 'tgreen', 'twhite'][(i + r) % 3]; rect(px - .1, yb - .5, .2, .45); X.fillStyle = col(PATS[c].base); X.fill(); ink(1.4, PLUM);
        X.beginPath(); X.moveTo(px - .1, yb - .5); X.lineTo(px - .04, yb - .58); X.lineTo(px + .03, yb - .5); X.fillStyle = col(PATS[c].base); X.fill(); }
      else { rect(px - .1, yb - .28, .2, .23); X.fillStyle = col(['#f2ead8', '#e8d8b8', '#dfe6ee'][i % 3]); X.fill(); ink(1.4, PLUM); } } } }
function counterT(x, z, w = 3.2) { setLayer(z, 0); rect(x - w / 2, -1.05, w, 1.05); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(x - w / 2 - .08, -1.12, w + .16, .1); X.fillStyle = col('#9a6a40', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 3; i++) { rect(x - w / 2 + .15 + i * w / 3, -.9, w / 3 - .3, .7); X.strokeStyle = 'rgba(40,20,10,.5)'; X.lineWidth = .02; X.stroke(); } }
function cashReg(x, y, z, s, sign = null, k = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .03;
  X.beginPath(); X.moveTo(-.45, 0); X.lineTo(-.38, -.45); X.lineTo(.38, -.45); X.lineTo(.45, 0); X.closePath(); X.fillStyle = col('#c8a048', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { ell(-.26 + j * .13, -.33 + i * .1, .035, .035); X.fillStyle = '#f2efe4'; X.fill(); X.stroke(); }
  rect(-.3, -.75, .6, .3); X.fillStyle = col('#b08a38', 0, 0); X.fill(); X.stroke(); rect(-.22, -.7, .44, .17); X.fillStyle = '#fff6d8'; X.fill(); X.stroke();
  if (sign && k > 0) { X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(sign, 0, -.57); X.textAlign = 'left'; }
  X.restore(); }
function crate(x, z, s = 1, c = '#9a7048') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); rect(-.5, -.7, 1, .7); X.fillStyle = col(c); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); for (const yy of [-.47, -.23]) { X.moveTo(-.5, yy); X.lineTo(.5, yy); } X.moveTo(-.5, -.7); X.lineTo(.5, 0); X.strokeStyle = col('#6a4a2a'); X.lineWidth = .025; X.stroke(); X.restore(); }
function soldSign(x, y, z, t0) { if (T < t0) return; const k = eob((T - t0) / .35); setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.08 + Math.sin(T * 5) * .03 * (1 - k)); X.scale(k, k);
  rect(-.8, -.22, 1.6, .44); X.fillStyle = '#fff6d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.font = '800 .22px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText('AUSVERKAUFT', 0, .08); X.restore(); X.textAlign = 'left'; }
// Druckpresse 1919
function press(x, z, s, run) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  rect(-1.2, -1.9, 2.4, 1.9); X.fillStyle = col('#3e4a5a', 0, 0); X.fill(); X.stroke();
  rect(-1.3, -2.05, 2.6, .18); X.fillStyle = col('#2e3846', 0, 0); X.fill(); X.stroke();
  const a = run ? T * 6 : 0;
  for (const [rx, ry, rr] of [[-.45, -1.35, .32], [.45, -1.35, .32], [0, -.75, .26]]) { ell(rx, ry, rr, rr); X.fillStyle = col('#9aa2b0', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(rx, ry); X.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); X.moveTo(rx, ry); X.lineTo(rx - Math.cos(a) * rr, ry - Math.sin(a) * rr); X.stroke(); }
  X.restore();
  if (run) { const u = (T * .6) % 1; for (let i = 0; i < 3; i++) { const uu = (u + i / 3) % 1; sheetAt(x + (1.3 + uu * 1.6) * s, -1.1 * s + uu * .9 * s, z - .01, .7 * s, ['fr1', 'fr2', 'fr3'][i], 1, -.1 + uu * .3); } } }
// Recycling: Bottich mit Wasser
function tub(x, z, s, coated, t0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.moveTo(-1.1, -1.1); X.lineTo(-.95, 0); X.lineTo(.95, 0); X.lineTo(1.1, -1.1); X.closePath(); X.fillStyle = col('#7a8a9a', 0, 0); X.fill(); X.stroke();
  rect(-1.05, -1.05, 2.1, .14); X.fillStyle = 'rgba(80,160,220,.85)'; X.fill();
  const u = clamp((T - t0) / 1.6, 0, 1);
  if (!coated) { for (let i = 0; i < 30; i++) { const px = (rnd(i * 3) - .5) * 1.8 * u + Math.sin(T * 2 + i) * .05, py = -1.0 + rnd(i * 7) * .1 * u - (1 - u) * .25;
      X.beginPath(); X.moveTo(px, py); X.quadraticCurveTo(px + .06, py - .04, px + .12, py + .01); X.strokeStyle = 'rgba(240,235,220,.9)'; X.lineWidth = .02; X.stroke(); }
    if (u < .6) { X.save(); X.globalAlpha = 1 - u / .6; X.translate(0, -1.2); patSheet('fr3', .9, .4); X.restore(); } }
  else { X.save(); X.translate(Math.sin(T * 2) * .05, -1.12 + Math.sin(T * 3) * .02); X.rotate(Math.sin(T * 1.5) * .05); patSheet('shiny', .9, .32); X.restore(); }
  X.restore(); }
// Reiß-Test: großes Papierstück mit gerissener Kante
function tearPiece(x, y, z, s, foil, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .025;
  const edge = []; for (let i = 0; i <= 16; i++) edge.push([.5 + (rnd(i * 5 + (foil ? 9 : 2)) - .5) * .08, -.4 + i * .05]);
  X.beginPath(); X.moveTo(-.5, -.4); edge.forEach(([a, b]) => X.lineTo(a, b)); X.lineTo(-.5, .4); X.closePath(); X.save(); X.clip(); patFill(foil ? 'gold' : 'fr2', -.6, -.5, 1.2, 1); X.restore();
  X.beginPath(); X.moveTo(-.5, -.4); edge.forEach(([a, b]) => X.lineTo(a, b)); X.lineTo(-.5, .4); X.closePath(); X.stroke();
  if (!foil) { X.beginPath(); edge.forEach(([a, b], i) => { for (let q = 0; q < 3; q++) { const ang = (rnd(i * 13 + q) - .5) * 1.2; X.moveTo(a, b + q * .015); X.lineTo(a + Math.cos(ang) * .07, b + q * .015 + Math.sin(ang) * .07); } }); X.strokeStyle = '#f4efe0'; X.lineWidth = .01; X.stroke(); }
  else { X.beginPath(); edge.forEach(([a, b], i) => { if (i % 2) { X.moveTo(a, b); X.quadraticCurveTo(a + .1, b + .02, a + .06 + Math.sin(T * 3 + i) * .01, b + .05); } }); X.strokeStyle = 'rgba(220,230,255,.9)'; X.lineWidth = .02; X.stroke(); }
  X.restore(); }
// Mülltonnen
function bin(x, z, s, c, lbl, over = 0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.5, -1.2); X.lineTo(-.42, 0); X.lineTo(.42, 0); X.lineTo(.5, -1.2); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  for (const wx of [-.3, .3]) { ell(wx, 0, .1, .1); X.fillStyle = '#1a1a20'; X.fill(); }
  if (over > 0) { for (let i = 0; i < 9 * over; i++) { X.save(); X.translate((rnd(i * 3) - .5) * .9, -1.25 - rnd(i * 5) * .45 * over); X.rotate((rnd(i) - .5) * 1.4);
      if (i % 3 === 2) boxShape(['fr1', 'gold', 'fr2'][i % 3], .3, .22); else patSheet(['fr3', 'shiny', 'fr4', 'fr1'][i % 4], .34, .24); X.restore(); } }
  X.save(); X.translate(-.55, -1.2); X.rotate(-over * .9); rect(0, -.08, 1.1, .1); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); X.restore();
  if (lbl) { X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(lbl, 0, -.6); X.textAlign = 'left'; }
  X.restore(); }
function dollarRain(t0, z, n = 22) { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.0; if (dd < 0) continue; const y = -5 + dd * dd * 3.5 + rnd(i) * .5; if (y > -.1) continue;
    X.save(); X.translate((rnd(i * 3) - .5) * 3.4, y); X.rotate(Math.sin(T * 4 + i) * .5); rect(-.18, -.09, .36, .18); X.fillStyle = '#7ab86a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
    X.font = '800 .12px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a5a2a'; X.fillText('$', 0, .045); X.restore(); } X.textAlign = 'left'; }
function scatter(z, n, seed = 1) { for (let i = 0; i < n; i++) { const x = (rnd(i * 3 + seed) - .5) * 4.4, y = -.04 - rnd(i * 5 + seed) * .06; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate((rnd(i * 7) - .5) * .8);
  X.scale(1, .45); patSheet(['fr3', 'shiny', 'fr4', 'fr1', 'gold', 'fr2'][i % 6], .45, .32); X.restore(); } }
function counter2(t, t0, d, max) { return Math.min(max, Math.round(sst((t - t0) / d) * max)); }

// ---------- Welten ----------
function shop1917(o = {}) { parlor({ wall: '#6a5a4a', wall2: '#5c4c3e' }); setLayer(7.9, 0);
  windowAt(4.6, -1.4, 7.95, 1.8, 2.2, NIGHT > .3 ? '#2a3a78' : '#bcd3ea');
  // Girlande
  setLayer(7.9, 0); X.beginPath(); for (let i = 0; i <= 40; i++) { const xx = -10 + i * .5; X.lineTo(xx, -5.2 + Math.abs(Math.sin(i * PI / 4)) * .5); } X.strokeStyle = col('#2a5a3a'); lw(9); X.stroke();
  for (let i = 0; i < 10; i++) { ell(-9 + i * 2, -4.7, .1, .1); X.fillStyle = col('#c8282e'); X.fill(); }
  shelfUnit(-2.6, 7.6, 3.2, { empty: o.empty, tissue: true }); shelfUnit(1.0, 7.6, 3.2, { empty: o.empty && o.empty2 });
  for (let i = 0; i < 6; i++) { setLayer(7.95, 0); const sx = 4.6 + (rnd(i) - .5) * 1.6, sy = -1.6 - ((T * .4 + rnd(i * 3)) % 1) * 2; ell(sx, sy, .04, .04); X.fillStyle = 'rgba(255,255,255,.85)'; X.fill(); } }
function home1917() { parlor({ wall: '#7a6a5a', wall2: '#6a5a4c' }); windowAt(-3.6, -1.4, 7.95, 1.6, 2.0, '#2a3a78'); }
function storeroom() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e1814'); X.fillRect(0, 0, W, H);
  plankWall(8, '#3e3026', '#32261e'); floorBoards('#4a3628', '#3a2a1e');
  for (const [x, s] of [[-5, 1.6], [-3.2, 1.3], [3.4, 1.5], [5.2, 1.2]]) crate(x, 7.8, s);
  crate(-4.2, 7.6, 1.1, '#8a6040'); setLayer(7.6, 0); X.save(); X.translate(-4.2, -1.1 * 1.1 - .7 * 1.1 + .7 * 1.1); X.restore();
  crate(4.3, 7.6, 1.2, '#8a6040'); }
function printshop() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a1e1a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a4a36'); X.fill();
  X.beginPath(); for (let y = -16, r = 0; y < 0; y += .42, r++) { X.moveTo(-40, y); X.lineTo(40, y); for (let x = -40 + (r % 2) * .5; x < 40; x += 1) { X.moveTo(x, y); X.lineTo(x, y + .42); } } X.strokeStyle = col('#6a3626'); lw(2.5); X.stroke();
  windowAt(4.4, -1.6, 7.95, 1.6, 2.2, '#bcd3ea'); floorBoards('#4a3a30', '#3a2c24'); }
function livingRoom() { modernRoom(); pine(5, -3.0, 1.0); for (let i = 0; i < 9; i++) { setLayer(4.98, 0); ell(-3.0 + (rnd(i) - .5) * 1.8, -1.2 - rnd(i * 3) * 2.4, .1, .1); X.fillStyle = ['#ff5a4a', '#ffe14d', '#5ab0ff'][i % 3]; X.fill(); } }
function lab() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e2a34'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3e5a6a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 1.2) { X.moveTo(x, -16); X.lineTo(x, 0); } for (let y = -16; y < 0; y += 1.2) { X.moveTo(-40, y); X.lineTo(40, y); } X.strokeStyle = col('#34505e'); lw(3); X.stroke();
  floorBoards('#5a6a74', '#4a5a64'); }
function winterStreet(o = {}) { sky(); ridge(1800, '#56658a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#cfd8e6');
  const cols = ['#b06a52', '#c49a74', '#8a6a7a', '#9a7a52', '#7a8a9a']; setLayer(40);
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3; rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 3.3, -h); X.lineTo(x, -h - 2.6); X.lineTo(x + 3.3, -h); X.closePath(); fillInk(col('#4a4058'), 2.4, PLUM);
    for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) { rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#3a3456'); X.fill(); ink(2.4, PLUM); } }
  lawn(30, '#dfe6ef');
  if (o.shop) { setLayer(9); rect(-4.2, -5.2, 8.4, 5.2); fillInk(col('#7a4a3a'), 2.6, PLUM); rect(-3.6, -3.6, 3.0, 2.6); X.fillStyle = '#ffd27a'; X.fill(); ink(2.4, PLUM); rect(.8, -3.4, 1.6, 3.4); X.fillStyle = col('#4a2a1e'); X.fill(); ink(2.4, PLUM);
    rect(-3.8, -5.0, 7.6, 1.0); X.fillStyle = col('#2e3a4e'); X.fill(); ink(2.4, PLUM); X.font = '800 .62px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#f0d070'); X.fillText('SCHREIBWAREN', 0, -4.28); X.textAlign = 'left';
    for (let i = 0; i < 5; i++) giftBox(-3.2 + i * .55, -1.0, 8.9, .5, ['fr1', 'tred', 'tgreen', 'fr3', 'twhite'][i]); }
  if (o.bins) { for (const [bx, c, l] of [[-3.2, '#2a5ab0', 'PAPIER'], [-1.6, '#2a5ab0', 'PAPIER'], [1.6, '#3a3a44', 'REST'], [3.2, '#3a3a44', 'REST']]) bin(bx, 6, 1.4, c, l, o.over || 0); } }
function farWorld(o = {}) { if (o.shopx) return winterStreet({ shop: true }); if (o.shop) return shop1917(o.shop); if (o.home) return home1917(); if (o.store) return storeroom(); if (o.print) return printshop();
  if (o.living) return livingRoom(); if (o.lab) return lab(); return winterStreet(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bbe = B('before'), bsh = B('shop'), bso = B('sold'), bse = B('search'), bsl = B('sell'), bne = B('next'), bwh = B('why'), bto = B('today'), bpa = B('payoff');
  const tGP = w('Geschenkpapier'), tWeil = w('weil'), tPap = w('Papier'), tAusg = w('ausgegangen'),
    tFrueh = w('Früher'), tBraun = w('braunes'), tZeit = w('Zeitung'), tStoff = w('Stoff'), tHueb = w('Hübsch'), tSelten = w('selten'),
    tKansas = w('Kansas'), t1917 = w('1917'), tZwei = w('Zwei'), tHall = w('Hall'), tBrief = w('Briefpapier'), tFuer = w('Für'), tSeide = w('Seidenpapier', bsh.s), tRot = w('Rot'), tGruen = w('Grün'), tWeiss0 = w('Weiß'),
    tDoch = w('Doch'), tStuerm = w('stürmen'), tDas = w('Das', bso.s), tAusv = w('ausverkauft', bso.s),
    tBruder = w('Bruder'), tLager = w('Lager'), tErsatz = w('Ersatz'), tUnd = w('Und', bse.s), tBunt = w('bunt'), tFrank = w('Frankreich'), tEigent = w('Eigentlich'), tUmschl = w('Briefumschlägen'),
    tEr = w('Er', bsl.s), tKasse = w('Kasse'), tZehn = w('Zehn'), tCent = w('Cent'), tNach = w('Nach', bsl.s), tWeg = w('weg'),
    tIm = w('Im', bne.s), tGleich = w('Gleiche'), tWieder = w('Wieder'), tAlso = w('Also'), t1919 = w('1919'), tEigen = w('eigenes'), tHeute = w('Heute', bne.s), tMilliard = w('Milliardengeschäft'),
    tWeisst = w('Weißt'), tGlaenz = w('glänzendes'), tAltp = w('Altpapier'), tBeim = w('Beim'), tFasern = w('Fasern'), tWasser = w('Wasser'), tBei = w('Bei', bwh.s), tBesch = w('beschichtetem'), tKlappt = w('klappt'),
    tDer = w('Der', bwh.s), tTrick = w('Trick'), tReiss = w('Reiß'), tEcke = w('Ecke'), tFasert = w('Fasert'), tPap2 = w('Papier', w('Fasert')), tGlaenzt = w('Glänzt'), tFolie = w('Folie'), tRest = w('Restmüll'),
    tRund = w('Rund'), tDeutsch = w('Deutschland'), tZw = w('zwanzig'), tProz = w('Prozent'), tMuell = w('Müll'),
    tErf = w('Erfunden'), tAusging = w('ausging'), tHeute2 = w('Heute', bpa.s), tPlatz = w('Platz'), tTonne = w('Tonne');
  KICKS = [{ t: tGP, a: 7 }, { t: tAusg, a: 12 }, { t: tBraun, a: 6 }, { t: tZeit, a: 6 }, { t: tStoff, a: 6 }, { t: tSelten, a: 9 }, { t: t1917, a: 8 }, { t: tHall, a: 6 }, { t: tSeide, a: 7 },
    { t: tStuerm, a: 10 }, { t: tAusv, a: 14 }, { t: tLager, a: 6 }, { t: tBunt, a: 8 }, { t: tFrank, a: 9 }, { t: tUmschl, a: 7 }, { t: tKasse, a: 6 }, { t: tCent, a: 9 }, { t: tWeg, a: 12 },
    { t: tWieder, a: 10 }, { t: t1919, a: 8 }, { t: tEigen, a: 8 }, { t: tMilliard, a: 12 }, { t: tWeisst, a: 6 }, { t: tAltp, a: 8 }, { t: tWasser, a: 6 }, { t: tKlappt, a: 9 }, { t: tTrick, a: 7 },
    { t: tReiss, a: 9 }, { t: tFasert, a: 6 }, { t: tFolie, a: 7 }, { t: tRest, a: 10 }, { t: tDeutsch, a: 6 }, { t: tProz, a: 10 }, { t: tMuell, a: 9 }, { t: tAusging, a: 9 }, { t: tPlatz, a: 8 }, { t: tTonne, a: 13 }];
  TREMORS = [{ a: tAusg - .1, b: tAusg + .8, amp: 2.0 }, { a: tStuerm - .1, b: tAusv + .9, amp: 2.4 }, { a: tWeg - .1, b: tWeg + .6, amp: 1.6 }, { a: tMilliard - .1, b: tMilliard + .7, amp: 1.6 },
    { a: tKlappt - .1, b: tKlappt + .6, amp: 1.4 }, { a: tMuell - .1, b: tMuell + .7, amp: 1.8 }, { a: tTonne - .1, b: tTonne + .9, amp: 2.2 }];
  DANGER = [tAusg, tAusv, tKlappt, tMuell, tTonne];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), a = a > -10.3 ? a - .4 : a, t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const SHOPL = () => ({ night: .25, gold: .45 }), STOREL = () => ({ night: .3, gold: .3 }), HOMEL = () => ({ night: .4, gold: .35 }), OUTL = () => ({ night: .6, gold: .1 }), DAYL = () => ({ gold: .15 });
  const wrapRow = (z, kinds, y = -1.12, s = .5) => { const n = kinds.length; kinds.forEach((k, i) => giftBox(-.35 * (n - 1) + i * .7, y, z, s, k)); };
  SHOTS = [
    // H1 Geschenkpapier gibt es nur…
    { s: 0, e: tWeil - .05, light: HOMEL, cam: C(0, tWeil, -9.4, -8.8, -2), fx: () => sparkle(0, -2.6, -2.3, tGP + .2, .4, 8),
      draw: t => { bgPass({ living: true }); setLayer(-1.6, 0); table(0, -1.6, 2.2, '#7a4e2e'); wrapRow(-1.62, ['fr1', 'gold', 'fr3'], -.82, .46);
        person(girl({ x: -1.25, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); person(dad({ x: 1.25, z: -2.62, face: -1, pose: 'hold', item: 'gift', wrap: 'fr2', expr: 'grin' }));
        label(0, -4.4, -2.2, -.3, 'GESCHENKPAPIER', .5, '#ffe14d');
        if (t > tGP + .4) label(0, -3.8, -2.2, tGP + .4, 'GIBT ES NUR, WEIL…', .32, '#ffffff'); } },
    // H2 …einem Laden das Papier ausgegangen ist
    { s: tWeil - .05, e: bbe.s, light: SHOPL, cam: C(tWeil, bbe.s, -10.4, -9.4, 2), fx: () => flash(tAusg, .35, '255,90,80'),
      draw: t => { bgPass({ shop: { empty: t > tPap - .2, empty2: true } }); counterT(0, -1.7, 3.6); cashReg(1.0, -1.12, -1.72, .9);
        person(jc({ x: -1.15, z: -2.6, face: 1, pose: t > tAusg ? 'shock' : 'idle', expr: t > tAusg ? 'shock' : 'smile' })); person(rollie({ x: 1.15, z: -2.62, face: -1, pose: t > tAusg ? 'shock' : 'idle', expr: t > tAusg ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tWeil, 'EINEM LADEN GING', .42, '#ffffff');
        if (t > tAusg - .1) stampText(0, -4.15, -2.15, tAusg, 'DAS PAPIER AUS!', .5, '#ff5a4a'); } },
    // B1 Früher: braunes Packpapier
    { s: bbe.s, e: tZeit - .3, light: HOMEL, cam: C(bbe.s, tZeit, -10.2, -9.4, -2),
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(0, -1.6, 2.4, '#6a4428');
        giftBox(0, -.82, -1.62, .9, 'brown', gk(tBraun - .1));
        person(gent({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'neutral' })); person(lady({ x: 1.3, z: -2.62, face: -1, pose: 'idle', expr: 'neutral' }));
        label(0, -4.85, -2.2, tFrueh - .05, 'FRÜHER:', .5, '#ffffff');
        if (t > tBraun - .1) stampText(0, -4.15, -2.15, tBraun, 'BRAUNES PACKPAPIER', .42, '#e8c08a'); } },
    // B2 Zeitung / Stoff
    { s: tZeit - .3, e: tHueb - .05, light: HOMEL, cam: C(tZeit - .3, tHueb, -10.0, -9.4, 2),
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(0, -1.6, 2.6, '#6a4428');
        giftBox(-.6, -.82, -1.62, .75, 'news', gk(tZeit - .2)); giftBox(.65, -.82, -1.62, .75, 'cloth', gk(tStoff - .2));
        person(kid17({ x: -1.25, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(lady({ x: 1.3, z: -2.62, face: -1, pose: 'idle', expr: 'neutral' }));
        label(0, -4.85, -2.2, tZeit - .2, 'ALTE ZEITUNG', .44, '#ffffff');
        if (t > tStoff - .1) stampText(0, -4.15, -2.15, tStoff, 'ODER STOFF', .5, '#ffe14d'); } },
    // B3 Hübsch war das selten
    { s: tHueb - .05, e: bsh.s, light: HOMEL, cam: C(tHueb, bsh.s, -9.6, -9.0, -2), fx: () => { if (T > tSelten) qmarks(0, -2.8, -2.3, tSelten, 3, .24); },
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(0, -1.6, 2.6, '#6a4428'); wrapRow(-1.62, ['brown', 'news', 'cloth'], -.82, .55);
        person(kid17({ x: -1.25, z: -2.6, face: 1, pose: 'idle', expr: t > tSelten - .1 ? 'worried' : 'neutral' })); person(gent({ x: 1.4, z: -2.62, face: -1, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, tHueb - .05, 'HÜBSCH?', .56, '#ffffff');
        if (t > tSelten - .1) stampText(0, -4.15, -2.15, tSelten, 'EHER SELTEN', .5, '#ff8a6a'); } },
  ];
  // S1 Kansas City, Weihnachten 1917 (außen)
  SHOTS.push({ s: bsh.s, e: tZwei - .05, light: OUTL, cam: C(bsh.s, tZwei, -11.4, -10.0, -1.5), fx: () => snowfall(130),
    draw: t => { bgPass({ shopx: true }); const wk = (t - bsh.s) * 6;
      person(gent({ x: -1.6 + (t - bsh.s) * .35, z: -2.6, face: 1, walk: wk, item: 'gift', pose: 'hold', wrap: 'brown', expr: 'smile' })); person(lady({ x: 1.3, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
      label(0, -4.85, -2.2, tKansas - .1, 'KANSAS CITY, USA', .44, '#ffffff');
      if (t > t1917 - .1) stampText(0, -4.15, -2.15, t1917, 'WEIHNACHTEN 1917', .46, '#ffe14d'); } });
  SHOTS.push(
    // S2 Zwei Brüder namens Hall
    { s: tZwei - .05, e: tFuer - .05, light: SHOPL, cam: C(tZwei, tFuer, -10.4, -9.6, 2), fx: () => sparkle(0, -3.2, -2.3, tHall, .35, 6),
      draw: t => { bgPass({ shop: {} }); counterT(0, -1.7, 3.6); cashReg(.2, -1.12, -1.72, .8);
        person(jc({ x: -1.15, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); person(rollie({ x: 1.15, z: -2.62, face: -1, pose: 'wave', expr: 'smile' }));
        label(0, -4.85, -2.2, tZwei, 'ZWEI BRÜDER:', .48, '#ffffff');
        if (t > tHall - .1) stampText(0, -4.15, -2.15, tHall, 'DIE HALLS', .56, '#ffe14d');
        if (t > tBrief - .1) label(0, -3.62, -2.2, tBrief, 'BRIEFPAPIER & KARTEN', .28, '#ffffff'); } },
    // S3 Seidenpapier in Rot, Grün und Weiß
    { s: tFuer - .05, e: bso.s, light: SHOPL, cam: C(tFuer, bso.s, -10.0, -9.4, -2),
      draw: t => { bgPass({ shop: {} }); counterT(0, -1.7, 3.6);
        sheetAt(-.75, -1.55, -1.75, .62, 'tred', gk(tRot - .1), -.1); sheetAt(0, -1.62, -1.76, .62, 'tgreen', gk(tGruen - .1), .05); sheetAt(.75, -1.55, -1.77, .62, 'twhite', gk(tWeiss0 - .1), .12);
        person(jc({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'smile' }));
        label(0, -4.85, -2.2, tFuer, 'FÜR GESCHENKE:', .46, '#ffffff');
        if (t > tSeide - .1) stampText(0, -4.15, -2.15, tSeide, 'SEIDENPAPIER', .5, '#ffe14d'); } },
    // SO1 Kunden stürmen den Laden
    { s: bso.s, e: tDas - .05, light: SHOPL, cam: C(bso.s, tDas, -10.6, -9.6, 2), fx: () => { if (T > tStuerm) puff(.6, -2.4, tStuerm, .5); },
      draw: t => { bgPass({ shop: {} }); const u = clamp((t - tStuerm + .3) / 1.2, 0, 1), wk = t * 9;
        person(lady({ x: 2.6 - u * 2.0, z: -2.5, face: -1, walk: wk, pose: 'wave', expr: 'grin' })); person(gent({ x: 3.4 - u * 2.2, z: -2.66, face: -1, walk: wk + 1, pose: 'point', expr: 'grin' }));
        person(kid17({ x: 3.0 - u * 1.4, z: -2.45, face: -1, walk: wk + 2, pose: 'cheer', expr: 'grin' })); person(rollie({ x: -1.3, z: -2.6, face: 1, pose: t > tStuerm ? 'shock' : 'idle', expr: t > tStuerm ? 'shock' : 'smile' }));
        label(0, -4.85, -2.2, tDoch, 'KURZ VOR DEM FEST', .44, '#ffffff');
        if (t > tStuerm - .1) stampText(0, -4.15, -2.15, tStuerm, 'KUNDENSTURM!', .54, '#ff8a6a'); } },
    // SO2 Seidenpapier ausverkauft
    { s: tDas - .05, e: bse.s, light: SHOPL, cam: C(tDas, bse.s, -10.0, -9.2, -2), fx: () => flash(tAusv, .4, '255,90,80'),
      draw: t => { bgPass({ shop: { empty: true, empty2: true } }); soldSign(-.9, -2.0, -2.0, tAusv - .1);
        person(jc({ x: -1.2, z: -2.6, face: 1, pose: 'shock', expr: 'shock' })); person(lady({ x: 1.25, z: -2.62, face: -1, pose: 'shock', expr: 'worried' }));
        label(0, -4.85, -2.2, tDas, 'DAS SEIDENPAPIER:', .44, '#ffffff');
        if (t > tAusv - .1) stampText(0, -4.15, -2.15, tAusv, 'AUSVERKAUFT!', .58, '#ff5a4a'); } },
    // SE1 Rollie sucht im Lager nach Ersatz
    { s: bse.s, e: tUnd - .05, light: STOREL, cam: C(bse.s, tUnd, -10.2, -9.4, 2), fx: () => lightPool(-.6, -1.4, -2.5, 1.6, '255,200,120', .35),
      draw: t => { bgPass({ store: true }); crate(.9, -1.9, 1.1); crate(1.5, -1.95, .8, '#8a6040');
        person(rollie({ x: -.6, z: -2.6, face: 1, walk: (t - bse.s) * 4, pose: 'hold', item: 'lantern', expr: 'worried' })); qmarks(-.6, -2.65, -2.3, tErsatz, 3, .2);
        label(0, -4.85, -2.2, tBruder - .05, 'BRUDER ROLLIE', .46, '#ffffff');
        if (t > tLager - .1) stampText(0, -4.15, -2.15, tLager, 'SUCHT IM LAGER', .48, '#ffe14d'); } },
    // SE2 findet bunt gemusterte Bögen aus Frankreich
    { s: tUnd - .05, e: tEigent - .05, light: STOREL, cam: C(tUnd, tEigent, -9.8, -9.2, -2), fx: () => { sparkle(.3, -2.2, -2.3, tBunt, .4, 8); lightPool(.3, -1.9, -2.3, 1.8, '255,220,150', .35); },
      draw: t => { bgPass({ store: true }); crate(.3, -1.9, 1.2);
        for (let i = 0; i < 3; i++) { const k = gk(tBunt - .3 + i * .15); sheetAt(-.35 + i * .35, -1.25 - i * .32 - k * .2, -1.92, .7, ['fr1', 'fr2', 'fr3'][i], k, (i - 1) * .12); }
        person(rollie({ x: -1.3, z: -2.6, face: 1, pose: t > tBunt ? 'cheer' : 'hold', item: t > tBunt ? null : 'lantern', expr: t > tBunt ? 'grin' : 'neutral' }));
        label(0, -4.85, -2.2, tBunt - .1, 'BUNT GEMUSTERT', .48, '#ffffff');
        if (t > tFrank - .1) stampText(0, -4.15, -2.15, tFrank, 'AUS FRANKREICH', .48, '#ffe14d'); } },
    // SE3 eigentlich für Briefumschläge
    { s: tEigent - .05, e: bsl.s, light: STOREL, cam: C(tEigent, bsl.s, -9.6, -9.0, 2),
      draw: t => { bgPass({ store: true }); setLayer(-1.9, 0);
        // Briefumschlag mit Innenfutter
        const k = gk(tEigent); X.save(); X.translate(.35, -2.4); X.scale(k * .8, k * .8); X.strokeStyle = PLUM; X.lineWidth = .03;
        rect(-.9, -.55, 1.8, 1.1); X.fillStyle = '#efe6d2'; X.fill(); X.stroke();
        const op = clamp((T - tEigent - .3) / .6, 0, 1); X.save(); X.beginPath(); X.moveTo(-.9, -.55); X.lineTo(0, -.55 - .7 * op); X.lineTo(.9, -.55); X.closePath(); X.clip(); patFill('fr1', -.9, -1.3, 1.8, .8); X.restore();
        X.beginPath(); X.moveTo(-.9, -.55); X.lineTo(0, -.55 - .7 * op); X.lineTo(.9, -.55); X.stroke();
        X.beginPath(); X.moveTo(-.9, -.55); X.lineTo(0, .1); X.lineTo(.9, -.55); X.moveTo(-.9, .55); X.lineTo(-.15, -.05); X.moveTo(.9, .55); X.lineTo(.15, -.05); X.stroke(); X.restore();
        person(rollie({ x: -1.25, z: -2.6, face: 1, pose: 'point', expr: 'smile' }));
        label(0, -4.85, -2.2, tEigent - .05, 'EIGENTLICH: FUTTER FÜR', .38, '#ffffff');
        if (t > tUmschl - .1) stampText(0, -4.15, -2.15, tUmschl, 'BRIEFUMSCHLÄGE', .48, '#ffe14d'); } },
    // SL1 neben die Kasse, zehn Cent pro Bogen
    { s: bsl.s, e: tNach - .05, light: SHOPL, cam: C(bsl.s, tNach, -10.2, -9.4, -2), fx: () => sparkle(1.0, -2.6, -2.0, tCent, .35, 6),
      draw: t => { bgPass({ shop: { empty: true, empty2: true } }); counterT(0, -1.7, 3.6); cashReg(1.0, -1.12, -1.72, .85, t > tZehn ? '10 ¢' : null, 1);
        for (let i = 0; i < 4; i++) sheetAt(-.6 + i * .06, -1.16 - i * .035, -1.73 - i * .002, .62, ['fr1', 'fr2', 'fr3', 'fr4'][i], gk(tKasse - .2), 0);
        person(rollie({ x: -1.25, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tEr, 'NEBEN DIE KASSE', .46, '#ffffff');
        if (t > tZehn - .1) stampText(0, -4.15, -2.15, tZehn, '10 CENT PRO BOGEN', .44, '#ffe14d'); } },
    // SL2 nach kurzer Zeit: alles weg
    { s: tNach - .05, e: bne.s, light: SHOPL, cam: C(tNach, bne.s, -10.4, -9.6, 2), fx: () => sparkle(0, -2.8, -2.3, tWeg, .45, 8),
      draw: t => { bgPass({ shop: { empty: true, empty2: true } }); counterT(0, -1.7, 3.6); cashReg(1.0, -1.12, -1.72, .85, '10 ¢');
        const u = clamp((t - tNach) / Math.max(.4, tWeg - tNach), 0, 1); const left = Math.ceil(4 * (1 - u));
        for (let i = 0; i < left; i++) sheetAt(-.6 + i * .06, -1.16 - i * .035, -1.73, .62, ['fr1', 'fr2', 'fr3', 'fr4'][i], 1, 0);
        person(lady({ x: -1.35, z: -2.6, face: 1, pose: 'hold', item: 'sheet', pat: 'fr3', expr: 'grin' })); person(gent({ x: 1.6, z: -2.65, face: -1, pose: 'hold', item: 'sheet', pat: 'fr1', expr: 'grin' }));
        label(0, -4.85, -2.2, tNach, 'NACH KURZER ZEIT:', .44, '#ffffff');
        if (t > tWeg - .1) stampText(0, -4.15, -2.15, tWeg, 'ALLES WEG!', .6, '#ff5a4a'); } },
    // N1 Im nächsten Jahr das Gleiche – wieder ausverkauft
    { s: bne.s, e: tAlso - .05, light: SHOPL, cam: C(bne.s, tAlso, -10.0, -9.4, -2), fx: () => flash(tWieder, .3, '255,220,120'),
      draw: t => { bgPass({ shop: { empty: true, empty2: true } }); soldSign(.0, -2.1, -2.0, tWieder - .1);
        person(jc({ x: -1.2, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); person(rollie({ x: 1.2, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, bne.s, '1918: IM NÄCHSTEN JAHR', .46, '#ffffff');
        if (t > tWieder - .1) stampText(0, -4.15, -2.15, tWieder, 'WIEDER AUSVERKAUFT!', .44, '#ff8a6a'); } },
    // N2 ab 1919 eigenes Geschenkpapier drucken
    { s: tAlso - .05, e: tHeute - .05, light: DAYL, cam: C(tAlso, tHeute, -10.6, -9.6, 2), fx: () => sparkle(1.4, -2.2, -2.3, tEigen, .4, 7),
      draw: t => { bgPass({ print: true }); press(-.15, -1.9, .62, t > tAlso + .2);
        person(rollie({ x: -1.25, z: -2.62, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, t1919 - .1, 'AB 1919', .56, '#ffffff');
        if (t > tEigen - .1) stampText(0, -4.15, -2.15, tEigen, 'EIGENES GESCHENKPAPIER', .38, '#ffe14d'); } },
    // N3 Milliardengeschäft
    { s: tHeute - .05, e: bwh.s, light: () => ({ gold: .3 }), cam: C(tHeute, bwh.s, -10.4, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ living: true }); dollarRain(tMilliard - .3, -1.5); scatter(-1.8, 8, 3); wrapRow(-1.82, ['fr1', 'gold', 'fr4', 'shiny'], -.02, .5);
        person(dad({ x: -1.35, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', hat: 'santahat' })); person(girl({ x: 1.35, z: -2.6, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tHeute, 'HEUTE, ALLEIN IN DEN USA:', .36, '#ffffff');
        if (t > tMilliard - .1) stampText(0, -4.15, -2.15, tMilliard, 'MILLIARDEN-GESCHÄFT', .42, '#7ae07a'); } },
    // W1 Weißt du, warum glänzendes Geschenkpapier nicht ins Altpapier darf?
    { s: bwh.s, e: tBeim - .05, light: HOMEL, cam: C(bwh.s, tBeim, -10.2, -9.4, 2), fx: () => qmarks(.2, -2.95, -2.3, tAltp, 3, .24),
      draw: t => { bgPass({ living: true }); scatter(-1.8, 10, 7); giftBox(.2, -.02, -1.82, .7, 'gold');
        person(mum({ x: -1.3, z: -2.6, face: 1, pose: 'hold', item: 'sheet', pat: 'shiny', expr: 'worried' })); bin(1.35, -2.4, .75, '#2a5ab0', 'PAPIER');
        label(0, -4.85, -2.2, tWeisst - .1, 'WEISST DU, WARUM GLÄNZENDES', .3, '#ffffff');
        if (t > tAltp - .1) stampText(0, -4.15, -2.15, tAltp, 'NICHT INS ALTPAPIER?', .42, '#ffe14d'); } },
    // W2 Fasern werden in Wasser aufgelöst
    { s: tBeim - .05, e: tBei - .05, light: DAYL, cam: C(tBeim, tBei, -10.0, -9.4, -2),
      draw: t => { bgPass({ lab: true }); tub(.3, -1.9, .8, false, tFasern - .2);
        person(gent({ x: -1.25, z: -2.62, face: 1, pose: 'point', expr: 'smile', hat: 'hard', c: '#3a6a8a', must: null }));
        label(0, -4.85, -2.2, tBeim - .05, 'RECYCLING:', .5, '#ffffff');
        if (t > tWasser - .1) stampText(0, -4.15, -2.15, tWasser - .1, 'FASERN IN WASSER', .46, '#7ac8ff'); } },
    // W3 bei beschichtetem Papier klappt das nicht
    { s: tBei - .05, e: tDer - .05, light: DAYL, cam: C(tBei, tDer, -9.8, -9.2, 2), fx: () => flash(tKlappt, .3, '255,90,80'),
      draw: t => { bgPass({ lab: true }); tub(.3, -1.9, .8, true, tBei);
        person(gent({ x: -1.25, z: -2.62, face: 1, pose: t > tKlappt ? 'shock' : 'point', expr: t > tKlappt ? 'shock' : 'neutral', hat: 'hard', c: '#3a6a8a', must: null }));
        label(0, -4.85, -2.2, tBei, 'BESCHICHTET?', .5, '#ffffff');
        if (t > tKlappt - .1) stampText(0, -4.15, -2.15, tKlappt, 'KLAPPT NICHT!', .56, '#ff5a4a'); } },
    // W4 Der Trick: Reiß eine Ecke ab
    { s: tDer - .05, e: tFasert - .05, light: HOMEL, cam: C(tDer, tFasert, -9.8, -9.2, -2), fx: () => { if (T > tReiss) puff(.85, -2.15, tReiss + .1, .25, -2.7); },
      draw: t => { bgPass({ living: true }); const rip = clamp((t - tEcke + .1) / .4, 0, 1);
        sheetAt(.2, -2.4, -2.1, 1.3, 'fr2', 1, -.05); if (rip > 0) { setLayer(-2.12, 0); X.save(); X.translate(.85 + rip * .5, -2.85 - rip * .3); X.rotate(rip * .6); patSheet('fr2', .3, .26); X.restore(); }
        person(girl({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tDer, 'DER TRICK:', .5, '#ffffff');
        if (t > tReiss - .1) stampText(0, -4.15, -2.15, tReiss, 'ECKE ABREISSEN!', .5, '#ffe14d'); } },
    // W5 Fasert sie: Papier
    { s: tFasert - .05, e: tGlaenzt - .05, light: HOMEL, cam: C(tFasert, tGlaenzt, -9.4, -9.0, 2), fx: () => sparkle(.2, -2.4, -2.3, tPap2, .4, 6),
      draw: t => { bgPass({ living: true }); tearPiece(.05, -2.45, -2.1, 1.5, false, gk(tFasert - .1)); bin(1.25, -2.4, .65, '#2a5ab0', 'PAPIER');
        person(girl({ x: -1.35, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tFasert - .05, 'FASERT ES?', .5, '#ffffff');
        if (t > tPap2 - .1) stampText(0, -4.15, -2.15, tPap2, '→ ALTPAPIER', .52, '#7ac8ff'); } },
    // W6 Glänzt eine Folie: Restmüll
    { s: tGlaenzt - .05, e: bto.s, light: HOMEL, cam: C(tGlaenzt, bto.s, -9.4, -9.0, -2), fx: () => flash(tRest, .25, '255,220,120'),
      draw: t => { bgPass({ living: true }); tearPiece(.05, -2.45, -2.1, 1.5, true, gk(tGlaenzt - .1)); bin(1.25, -2.4, .65, '#3a3a44', 'REST');
        person(mum({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'smile' }));
        label(0, -4.85, -2.2, tGlaenzt - .05, 'GLÄNZT EINE FOLIE?', .44, '#ffffff');
        if (t > tRest - .1) stampText(0, -4.15, -2.15, tRest, '→ RESTMÜLL', .52, '#ff8a6a'); } },
    // T1 10–20 % mehr Müll
    { s: bto.s, e: bpa.s, light: OUTL, cam: C(bto.s, bpa.s, -10.8, -9.6, 2), fx: () => snowfall(90),
      draw: t => { bgPass({ bins: true, over: clamp((t - tProz + .4) / 1.6, 0, 1) });
        person(dad({ x: -1.3, z: -2.6, face: 1, pose: 'carry', item: 'gift', wrap: 'shiny', expr: 'worried', walk: (t - bto.s) * 5 })); person(mum({ x: 1.35, z: -2.62, face: -1, pose: t > tMuell ? 'shock' : 'idle', expr: t > tMuell ? 'shock' : 'neutral', hat: 'beanie' }));
        label(0, -4.85, -2.2, tDeutsch - .1, 'RUND UM WEIHNACHTEN', .42, '#ffffff');
        if (t > tZw - .3) { const a = counter2(t, tZw - .5, .7, 20); stampText(0, -4.15, -2.15, tZw - .3, `+10 BIS +${Math.max(10, a)} % MÜLL`, .44, '#ff8a6a'); } } },
    // P1 Erfunden, weil das Papier ausging
    { s: bpa.s, e: tHeute2 - .05, light: SHOPL, cam: C(bpa.s, tHeute2, -10.2, -9.4, -2), fx: () => sparkle(0, -2.8, -2.3, tAusging, .4, 7),
      draw: t => { bgPass({ shop: { empty: true, empty2: true } }); counterT(0, -1.7, 3.6); for (let i = 0; i < 3; i++) sheetAt(-.5 + i * .5, -1.2, -1.73, .5, ['fr1', 'fr2', 'fr3'][i], 1, (i - 1) * .1);
        person(jc({ x: -1.2, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); person(rollie({ x: 1.2, z: -2.62, face: -1, pose: 'point', expr: 'smile' }));
        label(0, -4.85, -2.2, tErf, 'ERFUNDEN, WEIL', .48, '#ffffff');
        if (t > tAusging - .1) stampText(0, -4.15, -2.15, tAusging, 'DAS PAPIER AUSGING', .44, '#ffe14d'); } },
    // P2 Heute geht eher der Platz in der Tonne aus
    { s: tHeute2 - .05, e: 999, light: OUTL, cam: C(tHeute2, tTonne + 2, -10.6, -9.4, 2), fx: () => { snowfall(100); if (T > tTonne) puff(0, -2.3, tTonne, .45, -1.0); },
      draw: t => { bgPass({ bins: true, over: 1 + .1 * Math.sin(T * 8) * (t > tTonne ? 1 : 0) });
        const k = clamp((t - tTonne + .2) / .5, 0, 1);
        person(dad({ x: -1.25, z: -2.6, face: 1, pose: t > tTonne ? 'shock' : 'carry', item: t > tTonne ? null : 'gift', wrap: 'gold', expr: t > tTonne ? 'shock' : 'worried' }));
        person(girl({ x: 1.3, z: -2.58, face: -1, pose: t > tTonne ? 'cheer' : 'point', expr: 'grin' }));
        if (k > 0) { giftBox(-1.0 + k * .4, -2.6 - Math.sin(k * PI) * .6, -2.35, .45, 'gold', 1, k * 2.5); }
        label(0, -4.85, -2.2, tHeute2, 'HEUTE GEHT EHER…', .46, '#ffffff');
        if (t > tPlatz - .1) stampText(0, -4.15, -2.15, tPlatz, 'DER PLATZ IN DER TONNE AUS!', .34, '#ffe14d'); } },
  );
  SHOTS[0].capY = 1150;
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
