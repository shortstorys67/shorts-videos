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
// Dickens' Weihnachtsgeschichte (19.12.1843): Das Buch über einen Geizhals machte seinen Autor ärmer
// ---------- hats ----------
const _hatD = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'nightcap') { // Scrooges Schlafmütze
    X.beginPath(); X.moveTo(-.5 * hw, top + .18 * HH); X.quadraticCurveTo(-.3 * hw, top - .5 * HH, .2 * hw, top - .55 * HH); X.quadraticCurveTo(.7 * hw, top - .5 * HH, .75 * hw, top - .05 * HH);
    X.quadraticCurveTo(.55 * hw, top - .25 * HH, .5 * hw, top + .18 * HH); X.closePath(); X.fillStyle = col('#e8e0d0', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .1 * HH, 1.04 * hw, .12 * HH); X.fillStyle = col('#cfc4ae', 0, 0); X.fill(); X.stroke();
    ell(.76 * hw, top - .02 * HH, .09 * hw, .09 * hw); X.fillStyle = col('#cfc4ae', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'wig') { // Richterperücke
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { ell(s * .5 * hw, top + .35 * HH + i * .2 * HH, .14 * hw, .11 * HH); X.fillStyle = col('#f2f0ea', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .2 * HH, .55 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f2f0ea', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bandana') { // Raubdrucker
    X.beginPath(); X.ellipse(0, top + .16 * HH, .5 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#b8282e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.45 * hw, top + .1 * HH); X.lineTo(-.75 * hw, top + .3 * HH); X.lineTo(-.6 * hw, top + .02 * HH); X.closePath(); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { ell(-.25 * hw + i * .17 * hw, top - .02 * HH, .03 * hw, .03 * hw); X.fillStyle = '#fff'; X.fill(); }
    X.restore(); return; }
  if (t === 'patch') { // Bandana + Augenklappe
    X.restore(); hat('bandana', hy, HH, hw, f, lift); X.save(); X.strokeStyle = PLUM; X.lineWidth = .025 * hw;
    X.beginPath(); X.moveTo(-.42 * hw, hy - .3 * HH); X.lineTo(.4 * hw, hy + .05 * HH); X.stroke(); ell(.21 * hw, hy, .08 * hw, .07 * hw); X.fillStyle = PLUM; X.fill(); X.restore(); return; }
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, hy - .05 * HH, .6 * hw, .62 * HH, 0, PI * .85, PI * 2.15); X.lineWidth = .14 * hw; X.strokeStyle = col('#7a5a8a', 0, 0); X.stroke(); X.restore(); return; }
  if (t === 'messy') { X.beginPath(); X.ellipse(0, top + .2 * HH, .48 * hw, .28 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(-.3 * hw + i * .15 * hw, top + .02 * HH); X.lineTo(-.34 * hw + i * .15 * hw + rnd(i) * .08 * hw, top - .14 * HH); X.stroke(); } X.restore(); return; }
  X.restore(); return _hatD(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemD = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'paper' || t === 'bill') { X.save(); X.translate((l[0] + r[0]) / 2 + .04, (l[1] + r[1]) / 2 - .12); X.rotate(-.06);
    rect(-.22, -.16, .44, .3); X.fillStyle = t === 'bill' ? '#f6ecc8' : '#f2efe4'; X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.17, -.08 + i * .06); X.lineTo(.17, -.08 + i * .06); } X.lineWidth = .014; X.stroke(); X.restore(); return; }
  if (t === 'book') { X.save(); X.translate((l[0] + r[0]) / 2 + .03, (l[1] + r[1]) / 2 - .14); X.rotate(-.08);
    rect(-.2, -.26, .4, .52); X.fillStyle = col('#a8202e', 0, 0); X.fill(); X.stroke(); rect(-.15, -.21, .3, .42); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
    ell(0, -.05, .07, .07); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'quill') { X.save(); X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .15, r[1] - .3, r[0] + .3, r[1] - .55);
    X.quadraticCurveTo(r[0] + .1, r[1] - .35, r[0], r[1] + .05); X.fillStyle = '#f4f2ee'; X.fill(); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'coin') { X.save(); ell(r[0] + .02, r[1] - .08, .09, .09); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'purse') { X.save(); X.translate(r[0] + .02, r[1] + .12); X.beginPath(); X.moveTo(-.12, -.1); X.quadraticCurveTo(-.22, .18, 0, .2); X.quadraticCurveTo(.22, .18, .12, -.1); X.closePath();
    X.fillStyle = col('#7a5a3a', 0, 0); X.fill(); X.lineWidth = .02; X.stroke(); X.beginPath(); X.moveTo(-.12, -.1); X.lineTo(.12, -.1); X.stroke(); X.restore(); return; }
  if (t === 'gavel') { X.save(); X.beginPath(); X.moveTo(r[0], r[1] + .05); X.lineTo(r[0] + .05, r[1] - .4); X.strokeStyle = col('#6a4428', 0, 0); X.lineWidth = .045; X.stroke();
    rect(r[0] - .1, r[1] - .52, .32, .14); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'candle') { X.save(); rect(r[0] - .04, r[1] - .32, .08, .3); X.fillStyle = '#f4ecd8'; X.fill(); X.lineWidth = .015; X.stroke();
    ell(r[0], r[1] - .38, .035, .06 + Math.sin(T * 13) * .008); X.fillStyle = '#ffcf4a'; X.fill(); X.restore(); return; }
  return _itemD(t, hands, h, p);
};
// ---------- characters ----------
const dick = (o) => Object.assign({ c: '#2c3a4e', hat: 'tophat', belt: null, shoe: '#1a1a20', seed: 11, h: 1.8, expr: 'smile', must: '#4a3020' }, o);   // Dickens (Mantel, Zylinder)
const dickH = (o) => dick(Object.assign({ hat: 'messy', c: '#5a3a4a' }, o));   // Dickens zu Hause (Hausrock)
const scrooge = (o) => Object.assign({ c: '#6a6870', hat: 'nightcap', belt: null, shoe: '#2a2228', seed: 31, h: 1.66, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ c: '#7a6a5a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 81, h: 1.25, expr: 'worried' }, o);
const pir = (o) => Object.assign({ c: '#3a3a30', hat: 'bandana', belt: '#1a1a14', shoe: '#1a1a14', seed: 51, h: 1.74, expr: 'grin' }, o);
const judge = (o) => Object.assign({ c: '#1a1a22', hat: 'wig', belt: null, shoe: '#111', seed: 61, h: 1.78, expr: 'neutral' }, o);
const buyer = (o) => Object.assign({ c: '#6a3a3a', hat: 'fedora', belt: null, shoe: '#2a2228', seed: 71, h: 1.72, expr: 'grin' }, o);
const printer = (o) => Object.assign({ c: '#5a5a48', hat: 'cap', belt: '#2a2a20', shoe: '#2a2228', seed: 91, h: 1.74, expr: 'smile' }, o);

// ---------- props ----------
function candleAt(x, y, z, s = 1) { setLayer(z, 0); rect(x - .06 * s, y - .45 * s, .12 * s, .45 * s); X.fillStyle = col('#f4ecd8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  ell(x, y, .14 * s, .04 * s); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.stroke();
  ell(x, y - .53 * s, .05 * s, .09 * s + Math.sin(T * 13 + x) * .01); X.fillStyle = '#ffcf4a'; X.fill(); ell(x, y - .5 * s, .02 * s, .04 * s); X.fillStyle = '#fff6c0'; X.fill();
  lightPool(x, y - .5 * s, z, 1.6 * s, '255,190,90', .32); }
function desk(x, z, o = {}) { setLayer(z, 0); rect(x - 1.3, -1.0, 2.6, .14); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(x - 1.2, -.86, .7, .86); X.fill(); X.stroke(); rect(x + .5, -.86, .7, .86); X.fill(); X.stroke();
  for (const dy of [-.6, -.3]) { rect(x - 1.1, dy, .5, .2); X.strokeStyle = col('#3a2a1a', 0, 0); X.stroke(); rect(x + .6, dy, .5, .2); X.stroke(); }
  if (o.papers !== false) { for (let i = 0; i < (o.stack || 3); i++) { rect(x - .5 + i * .02, -1.04 - i * .035, .62, .04); X.fillStyle = '#f2efe4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke(); } }
  if (o.candle !== false) candleAt(x + .8, -1.0, z - .01, .8);
  ell(x + .3, -1.06, .07, .05); X.fillStyle = '#1a1a22'; X.fill(); }
function bench(x, z, w = 2.2) { setLayer(z, 0); rect(x - w / 2, -.5, w, .1); X.fillStyle = col('#7a5a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  for (const dx of [-w / 2 + .15, w / 2 - .25]) { rect(x + dx, -.4, .1, .4); X.fill(); X.stroke(); } }
function shelf(x, z, w = 3, rows = 4, seed = 1) { setLayer(z, 0); rect(x - w / 2, -3.6, w, 3.6); X.fillStyle = col('#5a3a24'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  const bc = ['#a8202e', '#2a5a3a', '#2a3a6a', '#8a6a2a', '#6a2a4a'];
  for (let r = 0; r < rows; r++) { const y = -.25 - r * .85; rect(x - w / 2, y, w, .08); X.fillStyle = col('#3a2414'); X.fill();
    let bx = x - w / 2 + .1; let i = 0; while (bx < x + w / 2 - .2) { const bw = .1 + rnd(seed * 31 + r * 7 + i) * .1, bh = .5 + rnd(seed * 17 + r * 5 + i) * .2;
      rect(bx, y - bh, bw, bh); X.fillStyle = col(bc[(i + r) % 5]); X.fill(); X.lineWidth = .012; X.strokeStyle = PLUM; X.stroke(); bx += bw + .01; i++; } } }
function stackBooks(x, z, n, s = 1) { setLayer(z, 0); for (let i = 0; i < n; i++) { const y = -(i + 1) * .16 * s, dx = (rnd(i * 3 + x) - .5) * .06;
  rect(x - .32 * s + dx, y, .64 * s, .15 * s); X.fillStyle = col('#a8202e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  rect(x + .26 * s + dx, y, .06 * s, .15 * s); X.fillStyle = col('#f0c030', 0, 0); X.fill(); } }
function press(x, z, s = 1, run = 0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04; X.lineJoin = 'round';
  for (const px of [-.9, .9]) { rect(px - .12, -2.6, .24, 2.6); X.fillStyle = col('#3a3a42', 0, 0); X.fill(); X.stroke(); }
  rect(-1.1, -2.8, 2.2, .3); X.fillStyle = col('#4a4a54', 0, 0); X.fill(); X.stroke();
  const py = -1.9 + Math.max(0, Math.sin(run)) * .35; X.beginPath(); X.moveTo(0, -2.5); X.lineTo(0, py); X.lineWidth = .1; X.stroke(); X.lineWidth = .04;
  rect(-.7, py, 1.4, .2); X.fillStyle = col('#6a6a74', 0, 0); X.fill(); X.stroke();
  rect(-.95, -1.25, 1.9, .2); X.fillStyle = col('#5a3a24', 0, 0); X.fill(); X.stroke(); rect(-.6, -1.32, 1.2, .07); X.fillStyle = '#f2efe4'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.9, -2.2); X.lineTo(1.5, -2.6 + Math.sin(run) * .2); X.lineWidth = .06; X.stroke(); ell(1.5, -2.6 + Math.sin(run) * .2, .08, .08); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
  X.restore(); }
function bigBook(x, y, z, s, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04 + Math.sin(T * 1.2) * .02); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineJoin = 'round';
  rect(-.5, -.68, 1.0, 1.36); X.fillStyle = col('#f6e6a0', 0, 0); X.fill(); X.lineWidth = .03; X.stroke(); // Goldschnitt (Seitenkante)
  rect(-.56, -.66, 1.0, 1.36); X.fillStyle = col('#a8202e', 0, 0); X.fill(); X.lineWidth = .035; X.stroke();
  if (o.gold !== false) { rect(-.48, -.58, .84, 1.2); X.strokeStyle = '#f0c030'; X.lineWidth = .025; X.stroke();
    X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; X.fillText('A CHRISTMAS', -.06, -.32); X.fillText('CAROL', -.06, -.18);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; X.beginPath(); X.moveTo(-.06 + Math.cos(a) * .08, .12 + Math.sin(a) * .08); X.lineTo(-.06 + Math.cos(a) * .2, .12 + Math.sin(a) * .2); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke(); }
    ell(-.06, .12, .07, .07); X.fillStyle = '#f0c030'; X.fill(); X.font = '800 .07px Poppins'; X.fillText('1843', -.06, .48); }
  if (o.edge) { const g = Math.sin(T * 5) * .5 + .5; rect(.44, -.68, .08, 1.36); X.fillStyle = `rgba(255,230,120,${.5 + .5 * g})`; X.fill(); }
  X.restore(); X.textAlign = 'left'; }
function colorPlate(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(.06); X.scale(s * k, s * k); X.strokeStyle = PLUM;
  rect(-.5, -.62, 1, 1.24); X.fillStyle = '#f4efe0'; X.fill(); X.lineWidth = .03; X.stroke();
  rect(-.4, -.5, .8, .9); X.fillStyle = '#3a4a7a'; X.fill(); X.lineWidth = .02; X.stroke();
  ell(0, -.05, .32, .26); X.fillStyle = 'rgba(255,200,90,.7)'; X.fill(); // Lichtkegel
  for (const [px, c] of [[-.18, '#c8282e'], [.05, '#2a6a3a'], [.22, '#e0a020']]) { rect(px - .05, -.05, .1, .3); X.fillStyle = c; X.fill(); ell(px, -.12, .06, .07); X.fillStyle = '#fdf0e0'; X.fill(); }
  X.restore(); }
function priceTag(x, y, z, s, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(Math.sin(T * 3) * .08); X.scale(s * k, s * k); X.strokeStyle = PLUM;
  X.beginPath(); X.moveTo(-.85, -.32); X.lineTo(.55, -.32); X.lineTo(.85, 0); X.lineTo(.55, .32); X.lineTo(-.85, .32); X.closePath(); X.fillStyle = '#f6e6a0'; X.fill(); X.lineWidth = .04; X.stroke();
  ell(.66, 0, .05, .05); X.fillStyle = PLUM; X.fill(); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = PLUM; X.fillText(txt, -.12, .02); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }
function filmStrip(y, z, off) { setLayer(z, 0); X.save(); X.translate(-6 + (off % 1.4), y); rect(0, -.6, 14, 1.2); X.fillStyle = '#1a1a22'; X.fill();
  for (let i = 0; i < 20; i++) { rect(i * .7 + .08, -.55, .14, .14); X.fillStyle = '#f4efe0'; X.fill(); rect(i * .7 + .08, .41, .14, .14); X.fill();
    if (i % 2 === 0) { rect(i * .7 + .25, -.35, 1.0, .7); X.fillStyle = ['#3a4a7a', '#7a3a3a', '#3a6a4a', '#6a5a2a'][i / 2 % 4]; X.fill();
      ell(i * .7 + .75, -.05, .14, .16); X.fillStyle = '#fdf0e0'; X.fill(); rect(i * .7 + .6, .05, .3, .3); X.fillStyle = '#2a2a30'; X.fill(); } }
  X.restore(); }
function scaleBal(x, y, z, s, tilt) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.05, 0, .1, 1.4); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.stroke(); rect(-.4, 1.35, .8, .1); X.fill(); X.stroke();
  X.rotate(tilt); rect(-1.1, -.04, 2.2, .08); X.fill(); X.stroke();
  for (const s2 of [-1, 1]) { X.save(); X.translate(s2 * 1.05, 0); X.rotate(-tilt); X.beginPath(); X.moveTo(0, 0); X.lineTo(-.3, .6); X.moveTo(0, 0); X.lineTo(.3, .6); X.lineWidth = .02; X.stroke();
    X.beginPath(); X.ellipse(0, .6, .38, .1, 0, 0, PI); X.closePath(); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.lineWidth = .03; X.stroke(); X.restore(); }
  X.restore(); }
function judgeBench(x, z) { setLayer(z, 0); rect(x - 1.6, -1.5, 3.2, 1.5); X.fillStyle = col('#5a3a24', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const px of [-1.1, 0, 1.1]) { rect(x + px - .4, -1.3, .8, 1.1); X.strokeStyle = col('#3a2414', 0, 0); X.stroke(); }
  rect(x - 1.7, -1.6, 3.4, .12); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.stroke(); }
function wantedPoster(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(.05); X.scale(s, s); rect(-.4, -.55, .8, 1.1); X.fillStyle = '#e8dcb0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('NEU!', 0, -.38); X.fillText('SPOTTBILLIG', 0, .42); rect(-.28, -.3, .56, .6); X.fillStyle = '#c8b890'; X.fill(); X.restore(); X.textAlign = 'left'; }

// ---------- Welten ----------
function brickHouse(x, z, w, h, c, lit) { setLayer(z); rect(x - w / 2, -h, w, h); X.fillStyle = col(c); X.fill(); ink(2.4, PLUM);
  X.beginPath(); for (let yy = -h + .5; yy < 0; yy += .5) { X.moveTo(x - w / 2, yy); X.lineTo(x + w / 2, yy); } X.strokeStyle = col('#5a2e24'); lw(1.2); X.stroke();
  rect(x - w / 2 - .2, -h - .4, w + .4, .4); X.fillStyle = col('#3a3442'); X.fill(); ink(2.2, PLUM);
  for (let r = 0; r < Math.floor(h / 2.6); r++) for (const wx of [-w / 4, w / 4]) { rect(x + wx - .45, -h + .8 + r * 2.6, .9, 1.4); X.fillStyle = lit && rnd(x * 7 + r * 3 + wx) > .3 ? '#ffd27a' : col('#3a3456'); X.fill(); ink(2.2, PLUM); }
  rect(x + w / 2 - 1.2, -h - 1.6, .5, 1.2); X.fillStyle = col('#6a3a2a'); X.fill(); ink(2, PLUM); }
function london(o = {}) { sky(); ridge(1800, '#3a4668', -40, 50, 0.0026, 5.3, .3); lawn(600, '#c8d0dc');
  for (let i = 0; i < 12; i++) { const z = 180; setLayer(z); const x = -120 + i * 22 + rnd(i) * 6, h = 14 + rnd(i * 3) * 10; rect(x, -h, 18, h); X.fillStyle = col('#4a4058'); X.fill(); }
  setLayer(160); rect(-14, -42, 12, 42); X.fillStyle = col('#5a5268'); X.fill(); X.beginPath(); X.arc(-8, -42, 6, PI, 2 * PI); X.fill(); rect(-9, -56, 2, 10); X.fill(); // Kuppel (St Paul's, stilisiert)
  const cols = ['#8a4a3a', '#9a5a42', '#7a4a4a', '#8a5a3a', '#6a4a4a'];
  for (let i = 0; i < 9; i++) brickHouse(-24 + i * 6.2 + (o.shift || 0), 24, 5.6, 7 + rnd(i) * 3.5, cols[i % 5], NIGHT > .3);
  lawn(14, '#d8dee8', -60, 60);
  for (let i = 0; i < 30; i++) { const z = 1 + rnd(i * 7) * 12, x = (rnd(i * 3) - .5) * (10 + z * 1.3); setLayer(z, 0); X.beginPath(); X.moveTo(x - .5, .01); X.quadraticCurveTo(x, -.06, x + .5, .01); X.strokeStyle = col('#aab4c4', 0, 0); lw(2); X.stroke(); }
  for (const lx of [-3.6, 3.8]) { lamp(lx, 3, true); lightPool(lx, -3.35, 3, 2.2, '255,200,110', .35); } }
function room(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#6a4a52'); X.fill();
  if (o.panel) { rect(-40, -3.0, 80, 3.0); X.fillStyle = col('#5a3a24'); X.fill(); X.beginPath(); for (let x = -40; x < 40; x += 1.6) { X.moveTo(x, -3); X.lineTo(x, 0); } X.strokeStyle = col('#3a2414'); lw(3); X.stroke(); }
  else { X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#5a3e46'); lw(4); X.stroke(); }
  rect(-40, -.6, 80, .6); X.fillStyle = col('#4a3222'); X.fill(); ink(2, PLUM);
  if (o.win !== false) windowAt(o.winX ?? 3.4, -2.0, 8, 1.5, 2.1, NIGHT > .3 ? '#1e2a5e' : '#a8bcd4');
  if (o.shelf) shelf(o.shelfX ?? -3.6, 7.8, 3.2, 4, 3);
  if (o.board) { setLayer(7.9, 0); rect(-2.2, -4.2, 4.4, 2.2); X.fillStyle = col('#2a3a30'); X.fill(); ink(3, PLUM); }
  floorBoards(o.floor || '#5a3a26', o.floor2 || '#46301e'); }
function cinema() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#140e1a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3a1a2a'); X.fill(); X.beginPath(); for (let x = -40; x < 40; x += 1.2) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#2a1020'); lw(6); X.stroke();
  lawn(8, '#2a1a24', -40, 40); }
function farWorld(o = {}) { if (o.room) return room(o.room); if (o.cinema) return cinema(); return london(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bbr = B('broke'), bid = B('idea'), bwr = B('write'), blu = B('luxury'), bsa = B('sale'), bwh = B('why'), bpi = B('pirate'), bco = B('court'), ble = B('legacy'), bpa = B('payoff');
  const tWeih = w('Weihnachtsgeschichte'), tKaum = w('kaum'), tGeld = w('Geld'), tDafuer = w('Dafür'), tAerger = w('Ärger'),
    tLondon = w('London'), t1843 = w('1843'), tKnapp = w('knapp'), tKasse = w('Kasse'), tSein = w('Sein'), tRoman = w('Roman'), tSchlecht = w('schlecht'), tDas = w('das', bbr.s), tKind = w('Kind'),
    tArmen = w('Armenschule'), tLumpen = w('Lumpen'), tDa = w('Da'), tIdee = w('Idee'), tEine2 = w('eine', w('Idee')), tGeist = w('Geistergeschichte'), tGeiz = w('Geizhals'), tScrooge = w('Scrooge'),
    tSechs = w('sechs'), tWochen = w('Wochen'), tHofft = w('hofft'), tTausend = w('tausend'), tPfund = w('Pfund'),
    tBezahlt = w('bezahlt'), tSelbst = w('selbst'), tLuxus = w('Luxus'), tGoldp = w('Goldprägung'), tGolds = w('Goldschnitt'), tHand = w('handkolorierte'), tPreis = w('Preis'), tFuenf = w('fünf'), tSchill = w('Schilling'),
    t19 = w('19'), tSechst = w('Sechstausend'), tAusv = w('ausverkauft'), tEs = w('Es', bsa.s), tAufl = w('Auflage'),
    tWeiss = w('Weißt'), tVerd = w('verdiente'), tDer = w('Der', bwh.s), tFrass = w('fraß'), tGewinn = w('Gewinn'), tStatt = w('Statt'), tZweih = w('zweihundert'),
    tDann = w('Dann'), tJan = w('Januar'), tEin = w('Ein', bpi.s), tGrosch = w('Groschenblatt'), tNach = w('nach', bpi.s), tFast = w('Fast'), tSpott = w('Spottpreis'),
    tKlagt = w('klagt'), tGewinnt = w('gewinnt'), tDoch = w('Doch'), tRaub = w('Raubdrucker'), tPleite = w('Pleite'), tProz = w('Prozesskosten'), t700 = w('siebenhundert'),
    tHeute = w('Heute'), tHundert = w('hundert', ble.s), tVerf = w('Verfilmungen'), tGerade = w('Gerade'), tKino = w('Kino'),
    tGeiz2 = w('Geizhals', bpa.s), tGross = w('großzügig'), tUnd = w('Und', bpa.s), tAutor = w('Autor', bpa.s), tGelernt = w('gelernt'), tDrauf = w('draufzahlen');
  KICKS = [{ t: tWeih, a: 7 }, { t: tKaum, a: 8 }, { t: tAerger, a: 12 }, { t: t1843, a: 6 }, { t: tKasse, a: 8 }, { t: tSchlecht, a: 9 }, { t: tKind, a: 7 }, { t: tLumpen, a: 9 }, { t: tIdee, a: 10 },
    { t: tScrooge, a: 11 }, { t: tWochen, a: 7 }, { t: tPfund, a: 8 }, { t: tSelbst, a: 7 }, { t: tGoldp, a: 6 }, { t: tGolds, a: 6 }, { t: tHand, a: 6 }, { t: tSchill, a: 8 },
    { t: t19, a: 6 }, { t: tAusv, a: 12 }, { t: tAufl, a: 7 }, { t: tWeiss, a: 6 }, { t: tGewinn, a: 10 }, { t: tZweih, a: 11 }, { t: tJan, a: 6 }, { t: tNach, a: 10 }, { t: tSpott, a: 8 },
    { t: tGewinnt, a: 9 }, { t: tPleite, a: 11 }, { t: t700, a: 14 }, { t: tVerf, a: 8 }, { t: tKino, a: 8 }, { t: tGross, a: 8 }, { t: tAutor, a: 8 }, { t: tDrauf, a: 14 }];
  TREMORS = [{ a: tAerger - .1, b: tAerger + .9, amp: 2.4 }, { a: tPleite - .1, b: tPleite + .8, amp: 2 }, { a: t700 - .1, b: t700 + 1.1, amp: 1.8 }, { a: tDrauf - .1, b: tDrauf + 1.0, amp: 2.6 }];
  DANGER = [tAerger, tGewinn, t700, tDrauf];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const NIGHTL = () => ({ night: .62 }), CANDLE = () => ({ night: .45, gold: .35 });
  SHOTS = [
    // H1 Die berühmteste Weihnachtsgeschichte
    { s: 0, e: tKaum - .05, light: NIGHTL, cam: C(0, tKaum, -11.2, -9.8, -2), fx: () => { snowfall(110); sparkle(0, -3.2, -2.3, tWeih, .35, 7); },
      draw: t => { bgPass({}); bigBook(0, -3.15, -2.4, 1.15, gk(.2), { edge: true });
        person(dick({ x: -1.08, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(buyer({ x: 1.08, z: -2.62, face: -1, pose: 'cheer', hat: 'bonnet', c: '#7a3a5a', seed: 72 }));
        label(0, -4.85, -2.2, tWeih - .3, 'DIE BERÜHMTESTE', .44, '#ffffff');
        if (t > tWeih + .3) label(0, -4.35, -2.2, tWeih + .4, 'WEIHNACHTSGESCHICHTE', .34, '#ffe14d'); } },
    // H2 kaum Geld
    { s: tKaum - .05, e: tDafuer - .05, light: CANDLE, cam: C(tKaum, tDafuer, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: { shelf: true } }); desk(1.2, -1.6, { stack: 6 });
        person(dickH({ x: -0.6, z: -2.6, face: 1, pose: 'hold', item: 'purse', expr: 'worried' }));
        const d = t - tGeld; if (d > 0) coin(-.4, Math.min(-.08, -1.1 + d * d * 6), -2.55, .1);
        label(0, -4.85, -2.2, tKaum - .1, 'GEWINN?', .5, '#ffffff');
        if (t > tGeld - .1) stampText(0, -4.15, -2.15, tGeld, 'KAUM GELD', .52, '#ffe14d'); } },
    // H3 jede Menge Ärger
    { s: tDafuer - .05, e: bbr.s, light: () => ({ night: .3 }), cam: C(tDafuer, bbr.s, -10.4, -9.8, -2), fx: () => flash(tAerger, .4, '255,120,90'),
      draw: t => { bgPass({ room: { panel: true, win: false, wall: '#5a4a3a' } }); judgeBench(0, 1.2); person(judge({ x: 0, z: 1.15, y: -.4, face: 1, pose: 'hold', item: 'gavel' }));
        person(pir({ x: 1.08, z: -2.6, face: -1, pose: 'cheer', hat: 'patch' })); person(dick({ x: -1.08, z: -2.6, face: 1, pose: t > tAerger ? 'shock' : 'idle', expr: t > tAerger ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tDafuer - .1, 'DAFÜR…', .5, '#ffffff');
        if (t > tAerger - .1) stampText(0, -4.15, -2.15, tAerger, 'JEDE MENGE ÄRGER!', .46, '#ff8a6a'); } },
    // B1 London 1843 – knapp bei Kasse
    { s: bbr.s, e: tSein - .05, light: NIGHTL, cam: C(bbr.s, tSein, -10.8, -9.8, -1.5), fx: () => snowfall(140),
      draw: t => { bgPass({ shift: -(t - bbr.s) * .4 }); const wk = (t - bbr.s) * 6;
        person(dick({ x: -1.08 + (t - bbr.s) * .22, z: -2.6, face: 1, walk: t < tKnapp ? wk : null, pose: t > tKasse ? 'hold' : 'idle', item: t > tKasse ? 'purse' : null, expr: t > tKasse ? 'worried' : 'neutral' }));
        label(0, -4.85, -2.2, tLondon - .1, t > t1843 - .1 ? 'LONDON, 1843' : 'LONDON', .5, '#ffffff');
        if (t > tKnapp - .1) label(0, -4.3, -2.2, tKnapp - .05, 'CHARLES DICKENS', .34, '#ffe14d');
        if (t > tKasse - .1) stampText(.2, -3.6, -2.15, tKasse, 'KNAPP BEI KASSE', .42, '#ff8a6a'); } },
    // B2 neuer Roman verkauft sich schlecht
    { s: tSein - .05, e: tDas - .05, light: CANDLE, cam: C(tSein, tDas, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: { shelf: true } }); const k = gk(tSein);
        sheet(.35, -3.15, -2.4, 2.4, 1.6, k, (w, h) => { txtC('VERKÄUFE', 0, -h / 2 + .26, .16); X.beginPath(); X.moveTo(-.9, -.3); X.lineTo(-.9, .55); X.lineTo(1.0, .55); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
          const u = clamp((T - tRoman) / 1.0, 0, 1); X.beginPath(); X.moveTo(-.8, -.25); for (let i = 1; i <= 10 * u; i++) X.lineTo(-.8 + i * .17, -.25 + i * i * .0075 + Math.sin(i * 2) * .04); X.strokeStyle = '#c8282e'; X.lineWidth = .06; X.stroke(); });
        person(dickH({ x: -1.08, z: -2.6, face: 1, pose: t > tSchlecht ? 'shock' : 'hold', item: t > tSchlecht ? null : 'paper', expr: t > tSchlecht ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tSein - .05, 'NEUER ROMAN:', .46, '#ffffff');
        if (t > tSchlecht - .1) stampText(0, -4.2, -2.15, tSchlecht, 'FLOP!', .62, '#ff5a4a'); } },
    // B3 fünftes Kind unterwegs
    { s: tDas - .05, e: bid.s, light: CANDLE, cam: C(tDas, bid.s, -10.6, -9.8, -2),
      draw: t => { bgPass({ room: { shelf: true, shelfX: 3.8, winX: -3.2 } });
        person(dickH({ x: -1.08, z: -2.62, face: 1, pose: 'shock', expr: 'worried' }));
        for (let i = 0; i < 4; i++) person(kid({ x: -0.55 + i * .62, z: -2.55 - i * .02, face: -1, h: 1.0 + i * .1, c: ['#4a6a8a', '#8a4a5a', '#5a7a4a', '#7a5a8a'][i], hat: i % 2 ? 'hair' : 'messy', expr: 'grin', seed: 82 + i, pose: i === 3 ? 'wave' : 'idle' }));
        if (t > tKind - .1) { bubbleText(1.0, -2.6, -2.3, tKind - .1, '+1', .9, '#ffe14d'); }
        label(0, -4.85, -2.2, tDas - .1, 'UND DANN NOCH:', .44, '#ffffff');
        if (t > tKind - .1) stampText(0, -4.15, -2.15, tKind, 'KIND NR. 5 KOMMT', .44, '#ffe14d'); } },
    // I1 Armenschule, Kinder in Lumpen
    { s: bid.s, e: tDa - .05, light: () => ({ night: .25 }), cam: C(bid.s, tDa, -10.6, -9.6, 2),
      draw: t => { bgPass({ room: { board: true, win: false, wall: '#6a6458', wall2: '#5a5448', floor: '#5a4a3a' } }); bench(.4, -1.4, 3.6);
        for (let i = 0; i < 4; i++) person(kid({ x: -0.6 + i * .75, z: -1.42, y: -.12, face: -1, h: 1.05 + rnd(i) * .2, c: ['#6a5a48', '#5a5244', '#7a6a58', '#4a4438'][i], hat: i % 2 ? 'cap' : 'messy', seed: 85 + i, expr: 'worried' }));
        person(dick({ x: -1.08, z: -2.62, face: 1, pose: t > tLumpen ? 'shock' : 'idle', expr: t > tLumpen ? 'worried' : 'neutral' }));
        label(0, -4.85, -2.2, tArmen - .1, 'ARMENSCHULE', .5, '#ffffff');
        if (t > tLumpen - .1) stampText(0, -4.2, -2.15, tLumpen, 'KINDER IN LUMPEN', .44, '#ffe14d'); } },
    // I2 Idee!
    { s: tDa - .05, e: tEine2 - .05, light: CANDLE, cam: C(tDa, tEine2, -10.0, -9.4, -1.5), fx: () => { sparkle(-.2, -3.0, -2.3, tIdee, .4, 8); flash(tIdee, .3, '255,235,170'); },
      draw: t => { bgPass({ room: { shelf: true } }); desk(1.0, -1.5, {});
        person(dickH({ x: -0.4, z: -2.6, face: 1, pose: t > tIdee ? 'up' : 'idle', expr: t > tIdee ? 'grin' : 'neutral' }));
        if (t > tIdee - .1) label(-.3, -3.1, -2.3, tIdee, '!', 1.0, '#ffe14d');
        label(0, -4.85, -2.2, tDa - .1, 'DA HAT ER…', .46, '#ffffff');
        if (t > tIdee - .1) stampText(0, -4.2, -2.15, tIdee, 'EINE IDEE!', .56, '#ffe14d'); } },
    // I3 Geistergeschichte über Geizhals Scrooge
    { s: tEine2 - .05, e: bwr.s, light: () => ({ night: .7 }), cam: C(tEine2, bwr.s, -10.4, -9.6, 2), fx: () => { if (T > tScrooge) sparkle(.9, -2.2, -2.3, tScrooge, .35, 6); },
      draw: t => { bgPass({ room: { win: true, winX: -2.6 } }); candleAt(-.1, -.02, -2.0, 1.2);
        const ga = clamp((t - tGeist) / .6, 0, 1) * .55; if (ga > 0) ghost(ga, () => { person(scrooge({ x: -1.2, z: -2.5, y: -.25 + Math.sin(T * 2) * .08, face: 1, pose: 'shock', c: '#c8d8f0', hat: 'nightcap', expr: 'shock', seed: 32 })); });
        person(scrooge({ x: 1.05, z: -2.6, face: -1, pose: 'hold', item: 'coin', expr: t > tScrooge ? 'neutral' : 'neutral' }));
        for (let i = 0; i < 6; i++) coin(.5 + (i % 3) * .12, -.1 - Math.floor(i / 3) * .06, -2.5, .1);
        label(0, -4.85, -2.2, tGeist - .1, 'GEISTERGESCHICHTE', .42, '#ffffff');
        if (t > tGeiz - .1) label(0, -4.3, -2.2, tGeiz, 'ÜBER EINEN GEIZHALS:', .3, '#ffe14d');
        if (t > tScrooge - .1) stampText(0, -3.65, -2.15, tScrooge, 'SCROOGE', .6, '#ffe14d'); } },
    // W1 sechs Wochen schreiben
    { s: bwr.s, e: tHofft - .05, light: CANDLE, cam: C(bwr.s, tHofft, -10.2, -9.6, -2), fx: () => { for (let i = 0; i < 6; i++) { const u = ((T - bwr.s) * 1.3 + i / 6) % 1; setLayer(-2.4, 0); X.save(); X.translate(.4 + u * 1.6, -1.3 - u * 2.4); X.rotate(u * 4 + i); rect(-.16, -.2, .32, .4); X.fillStyle = '#f2efe4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); } },
      draw: t => { bgPass({ room: { shelf: true } }); desk(.5, -2.0, { stack: Math.floor(3 + (t - bwr.s) * 6) });
        person(dickH({ x: -0.6, z: -2.45, face: 1, pose: 'hold2', item: 'quill', expr: 'grin', lean: 8 }));
        const n = Math.min(6, Math.max(1, Math.ceil(clamp((t - tSechs) / .6, 0, 1) * 6)));
        label(0, -4.85, -2.2, bwr.s, 'IN NUR…', .46, '#ffffff');
        if (t > tSechs - .1) stampText(0, -4.2, -2.15, tSechs, `${n} WOCHEN`, .6, '#ffe14d'); } },
    // W2 hofft auf tausend Pfund
    { s: tHofft - .05, e: blu.s, light: CANDLE, cam: C(tHofft, blu.s, -10.2, -9.6, 2), fx: () => { if (T > tPfund) sparkle(.9, -3.0, -2.3, tPfund, .35, 6); },
      draw: t => { bgPass({ room: { shelf: true } });
        person(dickH({ x: -1.2, z: -2.6, face: 1, pose: 'hold', expr: 'grin' }));
        setLayer(-2.4, 0); for (const [bx, by, r] of [[-.65, -2.25, .07], [-.45, -2.6, .1]]) { ell(bx, by, r, r); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
        if (t > tTausend - .2) { setLayer(-2.4, 0); ell(.75, -3.15, 1.05, .7); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
          for (let i = 0; i < 9; i++) coin(.3 + (i % 3) * .3, -2.95 - Math.floor(i / 3) * .22, -2.39, .11); }
        label(0, -4.85, -2.2, tHofft - .1, 'ER HOFFT AUF…', .46, '#ffffff');
        if (t > tTausend - .1) stampText(0, -4.2, -2.15, tTausend, '1000 PFUND', .56, '#ffe14d'); } },
    // L1 zahlt den Druck selbst
    { s: blu.s, e: tGoldp - .05, light: () => ({ gold: .25 }), cam: C(blu.s, tGoldp, -10.6, -9.6, -2),
      draw: t => { bgPass({ room: { wall: '#5a5460', wall2: '#4a4450', win: true, winX: 3.4 } }); press(.3, 1.0, 1.0, T * 4);
        person(printer({ x: 1.08, z: -2.62, face: -1, pose: t > tSelbst ? 'hold' : 'idle', item: t > tSelbst ? 'coin' : null, expr: 'grin' }));
        person(dick({ x: -1.08, z: -2.6, face: 1, pose: 'point', item: null, expr: t > tLuxus ? 'grin' : 'smile' }));
        const d = t - tSelbst; if (d > 0 && d < .8) coin(lerp(-.8, 1.2, d / .8), -1.3 - Math.sin(d / .8 * PI) * .8, -2.5, .11);
        label(0, -4.85, -2.2, tBezahlt - .1, 'DEN DRUCK ZAHLT ER…', .4, '#ffffff');
        if (t > tSelbst - .1) stampText(0, -4.2, -2.15, tSelbst, 'SELBST!', .56, '#ffe14d');
        if (t > tLuxus - .1) label(0, -3.6, -2.2, tLuxus, 'UND WILL LUXUS', .32, '#ffe14d'); } },
    // L2 Goldprägung, Goldschnitt, handkolorierte Bilder
    { s: tGoldp - .05, e: tPreis - .05, light: () => ({ gold: .45 }), cam: C(tGoldp, tPreis, -10.2, -9.4, 2), fx: () => { sparkle(-.3, -2.9, -2.3, tGoldp, .4, 7); sparkle(.4, -2.6, -2.3, tGolds, .35, 6); },
      draw: t => { bgPass({ room: { wall: '#5a3a52', wall2: '#4a2e44', shelf: true } }); lightPool(0, -2.6, -2.4, 3, '255,210,120', .25);
        bigBook(-.45, -2.6, -2.4, 1.3, gk(tGoldp - .1), { edge: t > tGolds }); colorPlate(1.15, -2.5, -2.35, .95, gk(tHand - .05));
        label(0, -4.85, -2.2, tGoldp - .05, 'GOLDPRÄGUNG', .42, '#ffe14d');
        if (t > tGolds - .1) label(0, -4.35, -2.2, tGolds, 'GOLDSCHNITT', .38, '#ffe14d');
        if (t > tHand - .1) label(0, -3.85, -2.2, tHand, 'HANDKOLORIERTE BILDER', .3, '#ffffff'); } },
    // L3 Preis: nur fünf Schilling
    { s: tPreis - .05, e: bsa.s, light: () => ({ gold: .3 }), cam: C(tPreis, bsa.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ room: { wall: '#5a3a52', wall2: '#4a2e44', shelf: true } }); bigBook(.45, -2.35, -2.4, 1.0, 1, {});
        if (t > tFuenf - .2) priceTag(.35, -3.35, -2.35, 1.0, gk(tFuenf - .2), '5 SCHILLING');
        person(dick({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tPreis - .1, 'PREIS: NUR', .5, '#ffffff'); } },
    // S1 19. Dezember 1843 – Buchladen
    { s: bsa.s, e: tSechst - .05, light: () => ({ night: .5, gold: .3 }), cam: C(bsa.s, tSechst, -10.8, -9.8, 2), fx: () => snowfall(100),
      draw: t => { bgPass({}); setLayer(-1.0, 0); rect(-2.0, -2.6, 4.0, 2.6); X.fillStyle = col('#3a2a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
        rect(-1.7, -2.3, 3.4, 1.6); X.fillStyle = 'rgba(255,214,140,.95)'; X.fill(); X.stroke(); rect(-2.1, -3.1, 4.2, .5); X.fillStyle = col('#2a4a3a', 0, 0); X.fill(); X.stroke();
        X.font = '800 .28px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; X.fillText('BUCHHANDLUNG', 0, -2.75); X.textAlign = 'left';
        stackBooks(-.8, -1.02, 5, .9); stackBooks(.1, -1.02, 6, .9); stackBooks(1.0, -1.02, 4, .9);
        person(buyer({ x: -1.08, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(buyer({ x: 1.08, z: -2.62, face: -1, hat: 'bonnet', c: '#3a5a7a', seed: 73, pose: 'wave', expr: 'grin' }));
        label(0, -4.85, -2.2, t19 - .1, '19. DEZEMBER 1843', .46, '#ffffff'); } },
    // S2 6000 Bücher – an Heiligabend ausverkauft
    { s: tSechst - .05, e: tEs - .05, light: () => ({ gold: .55 }), cam: C(tSechst, tEs, -10.6, -9.6, -2), fx: () => { flash(tAusv, .35, '255,235,170'); sparkle(0, -3.4, -2.3, tAusv, .45, 8); },
      draw: t => { bgPass({ room: { wall: '#6a4a3a', wall2: '#5a3a2e', shelf: true, shelfX: 3.6 } });
        const left = t < tAusv ? 1 : Math.max(0, 1 - (t - tAusv) * 2); stackBooks(0, -1.6, Math.round(8 * left), 1.1);
        const n = Math.min(6000, Math.round(clamp((t - tSechst) / 1.0, 0, 1) * 6000));
        for (let i = 0; i < 3; i++) person(buyer({ x: -1.08 + i * 1.6 + (i === 1 ? .35 : 0), z: -2.6 - i * .03, face: i === 2 ? -1 : 1, seed: 74 + i, hat: ['fedora', 'bonnet', 'tophat'][i], c: ['#6a3a3a', '#3a5a3a', '#4a3a6a'][i], pose: t > tAusv ? 'cheer' : 'hold', item: t > tAusv - .5 ? 'book' : null, expr: 'grin' }));
        label(0, -4.85, -2.2, tSechst - .1, `${n.toLocaleString('de-DE')} BÜCHER`, .46, '#ffffff');
        if (t > tAusv - .1) stampText(0, -4.15, -2.15, tAusv, 'AUSVERKAUFT!', .58, '#ffe14d'); } },
    // S3 Auflage um Auflage
    { s: tEs - .05, e: bwh.s, light: () => ({ gold: .3 }), cam: C(tEs, bwh.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: { wall: '#5a5460', wall2: '#4a4450' } }); press(-.2, 1.2, 1.0, T * 9);
        const g = clamp((t - tAufl) / 1.2, 0, 1); stackBooks(-1.5, -2.2, Math.round(2 + g * 9), .9); stackBooks(1.5, -2.2, Math.round(1 + g * 8), .9);
        person(printer({ x: 0.2, z: -2.5, face: 1, pose: 'carry', item: null, expr: 'grin' }));
        label(0, -4.85, -2.2, tEs - .1, 'AUFLAGE UM AUFLAGE', .4, '#ffe14d'); } },
    // Y1 Weißt du, warum er kaum etwas verdiente?
    { s: bwh.s, e: tDer - .05, light: CANDLE, cam: C(bwh.s, tDer, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: { shelf: true } }); desk(1.1, -1.6, { stack: 4 }); qmarks(-.3, -2.5, -2.3, tWeiss + .2, 3, .26);
        person(dickH({ x: -0.3, z: -2.6, face: 1, pose: 'shock', item: null, expr: 'worried' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WEISST DU, WARUM', .44, '#ffffff');
        if (t > tVerd - .4) label(0, -4.3, -2.2, tVerd - .4, 'ER KAUM ETWAS VERDIENTE?', .3, '#ffe14d'); } },
    // Y2 Der Luxus fraß den Gewinn
    { s: tDer - .05, e: tStatt - .05, light: () => ({ gold: .4 }), cam: C(tDer, tStatt, -10.2, -9.6, 2),
      draw: t => { bgPass({ room: { wall: '#5a3a52', wall2: '#4a2e44', shelf: true } });
        const op = Math.sin(T * 10) > 0 ? .25 : 0; bigBook(0, -2.75, -2.4, 1.25, 1, { edge: true });
        setLayer(-2.38, 0); X.save(); X.translate(.55, -2.45); X.beginPath(); X.moveTo(0, -.15 - op); X.lineTo(.3, -.05 - op * .5); X.lineTo(.3, .05 + op * .5); X.lineTo(0, .15 + op); X.closePath(); X.fillStyle = '#4a1d2c'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
        for (let i = 0; i < 6; i++) { const u = ((T - tDer) * 1.2 + i / 6) % 1; if (T > tDer) coin(2.3 - u * 1.7, -2.45 - Math.sin(u * PI) * .6, -2.37, .1 * (1 - u * .5)); }
        label(0, -4.85, -2.2, tDer - .1, 'DER LUXUS…', .48, '#ffffff');
        if (t > tGewinn - .1) stampText(0, -4.2, -2.15, tGewinn, 'FRISST DEN GEWINN!', .46, '#ff8a6a'); } },
    // Y3 statt tausend Pfund gut zweihundert
    { s: tStatt - .05, e: bpi.s, light: CANDLE, cam: C(tStatt, bpi.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: { shelf: true } });
        sheet(.4, -3.0, -2.4, 2.4, 1.7, gk(tStatt - .1), (w, h) => { txtC('ERHOFFT:', -.5, -.35, .2, '#5a4a4a'); txtC('1000 £', .5, -.35, .3, '#2a5a2a');
          if (T > tZweih - .3) { txtC('BEKOMMEN:', -.5, .35, .2, '#5a4a4a'); txtC('~230 £', .5, .35, .3, '#c8282e'); } });
        if (t > tStatt + .4) cross(.9, -3.35, -2.38, .32, clamp((t - tStatt - .4) / .35, 0, 1));
        person(dickH({ x: -1.08, z: -2.6, face: 1, pose: t > tZweih ? 'shock' : 'idle', expr: t > tZweih ? 'shock' : 'worried' }));
        label(0, -4.85, -2.2, tStatt - .1, 'STATT 1000 PFUND…', .44, '#ffffff');
        if (t > tZweih - .1) stampText(0, -4.15, -2.15, tZweih, 'GUT 200!', .58, '#ff8a6a'); } },
    // P1 Januar 1844 – Raubdrucker schleichen
    { s: bpi.s, e: tEin - .05, light: () => ({ night: .75 }), cam: C(bpi.s, tEin, -10.8, -9.8, 2), fx: () => snowfall(120),
      draw: t => { bgPass({ shift: 1.5 }); const wk = (t - bpi.s) * 5;
        person(pir({ x: -1.08 + (t - bpi.s) * .35, z: -2.6, face: 1, walk: wk, pose: 'hold', item: 'book', expr: 'grin', lean: 8 }));
        person(pir({ x: -0.4 + (t - bpi.s) * .35, z: -2.64, face: 1, walk: wk + 1.3, hat: 'patch', c: '#4a3a2a', seed: 52, pose: 'idle', expr: 'grin', lean: 8 }));
        label(0, -4.85, -2.2, tJan - .1, 'JANUAR 1844', .52, '#ffffff'); } },
    // P2 Groschenblatt druckt nach
    { s: tEin - .05, e: tFast - .05, light: () => ({ night: .4 }), cam: C(tEin, tFast, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: { wall: '#3a3a44', wall2: '#2e2e38', win: false } }); press(.1, 1.0, 1.0, T * 12); lamp(-3.6, 2, true);
        for (let i = 0; i < 5; i++) { const u = ((T - tEin) * 1.6 + i / 5) % 1; if (T > tEin) { setLayer(-2.4, 0); X.save(); X.translate(.2 + u * 1.8, -1.6 - u * 2.2); X.rotate(u * 5 + i); rect(-.2, -.26, .4, .52); X.fillStyle = '#e8dcb0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); } }
        person(pir({ x: -1.08, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); person(pir({ x: 1.08, z: -2.62, face: -1, hat: 'patch', c: '#4a3a2a', seed: 52, pose: 'hold', item: 'paper', expr: 'grin' }));
        label(0, -4.85, -2.2, tGrosch - .1, 'EIN GROSCHENBLATT', .42, '#ffffff');
        if (t > tNach - .1) stampText(0, -4.15, -2.15, tNach, 'NACHGEDRUCKT!', .52, '#ff8a6a'); } },
    // P3 Fast Wort für Wort, zum Spottpreis
    { s: tFast - .05, e: bco.s, light: () => ({ night: .4 }), cam: C(tFast, bco.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: { wall: '#3a3a44', wall2: '#2e2e38', win: false } });
        bigBook(-1.0, -2.9, -2.4, 1.0, 1, {}); wantedPoster(1.0, -2.9, -2.4, 1.25);
        label(0, -2.85, -2.3, tFast, '=', .9, '#ffffff');
        person(pir({ x: 1.08, z: -2.5, face: -1, h: 1.5, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tFast - .1, 'FAST WORT FÜR WORT', .4, '#ffffff');
        if (t > tSpott - .1) stampText(0, -4.15, -2.15, tSpott, 'ZUM SPOTTPREIS', .48, '#ffe14d'); } },
    // C1 Dickens klagt und gewinnt
    { s: bco.s, e: tDoch - .05, light: () => ({}), cam: C(bco.s, tDoch, -10.6, -9.6, -2), fx: () => sparkle(-1.3, -2.8, -2.3, tGewinnt, .35, 6),
      draw: t => { bgPass({ room: { panel: true, win: true, winX: 3.6, wall: '#6a5a44' } }); judgeBench(0, 1.2);
        const hit = t > tGewinnt && t < tGewinnt + .25; person(judge({ x: 0, z: 1.15, y: -.4, face: 1, pose: hit ? 'hold2' : 'hold', item: 'gavel' }));
        person(dick({ x: -1.08, z: -2.6, face: 1, pose: t > tGewinnt ? 'cheer' : 'point', expr: 'grin' })); person(pir({ x: 1.08, z: -2.62, face: -1, pose: 'shock', expr: t > tGewinnt ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tKlagt - .1, 'DICKENS KLAGT…', .46, '#ffffff');
        if (t > tGewinnt - .1) stampText(0, -4.15, -2.15, tGewinnt, 'GEWONNEN!', .58, '#ffe14d'); } },
    // C2 Raubdrucker melden Pleite
    { s: tDoch - .05, e: tProz - .05, light: () => ({}), cam: C(tDoch, tProz, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: { panel: true, win: true, winX: 3.6, wall: '#6a5a44' } });
        person(pir({ x: -0.75, z: -2.6, face: 1, pose: t > tPleite ? 'up' : 'idle', expr: t > tPleite ? 'grin' : 'neutral' })); person(pir({ x: 0.85, z: -2.64, face: -1, hat: 'patch', c: '#4a3a2a', seed: 52, pose: t > tPleite ? 'up' : 'idle', expr: 'grin' }));
        if (t > tPleite) { setLayer(-2.55, 0); for (const px of [-.75, .85]) for (const s of [-1, 1]) { ell(px + s * .2, -.95, .09, .12); X.fillStyle = '#f2efe4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } }
        label(0, -4.85, -2.2, tRaub - .1, 'DIE RAUBDRUCKER:', .44, '#ffffff');
        if (t > tPleite - .1) stampText(0, -4.15, -2.15, tPleite, 'PLEITE!', .62, '#ff8a6a'); } },
    // C3 Prozesskosten: 700 Pfund
    { s: tProz - .05, e: ble.s, light: () => ({ night: .3 }), cam: C(tProz, ble.s, -10.4, -9.8, -2), fx: () => flash(t700, .4, '255,90,80'),
      draw: t => { bgPass({ room: { panel: true, win: true, winX: 3.6, wall: '#6a5a44' } });
        const tilt = -.35 * clamp((t - t700) / .4, 0, 1); scaleBal(.9, -3.4, -2.4, .9, tilt);
        person(dick({ x: -1.08, z: -2.6, face: 1, pose: t > t700 ? 'shock' : 'hold', item: t > t700 ? null : 'bill', expr: t > t700 ? 'shock' : 'worried' }));
        if (t > t700) { for (let i = 0; i < 8; i++) { const d = t - t700 - i * .06; if (d > 0) coin(-1.35 + (rnd(i) - .5) * .8 + d * .8, -1.5 + d * d * 6 - d * 2, -2.5, .1); } }
        label(0, -4.85, -2.2, tProz - .1, 'PROZESSKOSTEN:', .46, '#ffffff');
        if (t > t700 - .1) stampText(0, -4.15, -2.15, t700, '700 PFUND!', .5, '#ff5a4a'); } },
    // G1 über hundert Verfilmungen
    { s: ble.s, e: tGerade - .05, light: () => ({ night: .6 }), cam: C(ble.s, tGerade, -10.4, -9.6, 2),
      draw: t => { bgPass({ cinema: true }); filmStrip(-3.0, -2.4, T * 1.6);
        person(buyer({ x: -1.08, z: -2.6, face: 1, pose: 'point', hat: 'cap', c: '#3a6a8a', seed: 76, expr: 'grin' })); person(buyer({ x: 1.08, z: -2.62, face: -1, hat: 'hair', c: '#8a4a3a', seed: 77, pose: 'wave', expr: 'grin' }));
        const n = Math.min(100, Math.round(clamp((t - tHundert + .3) / .6, 0, 1) * 100));
        label(0, -4.85, -2.2, tHeute - .1, 'HEUTE:', .5, '#ffffff');
        if (t > tHundert - .4) stampText(0, -4.15, -2.15, tHundert - .3, `ÜBER ${n} FILME`, .52, '#ffe14d'); } },
    // G2 Gerade im Kino
    { s: tGerade - .05, e: bpa.s, light: () => ({ night: .5 }), cam: C(tGerade, bpa.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ cinema: true }); setLayer(-1.0, 0); rect(-2.0, -4.4, 4.0, 2.4); X.fillStyle = '#e8e4f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
        X.save(); X.beginPath(); X.rect(-2.0, -4.4, 4.0, 2.4); X.clip(); rect(-2.0, -4.4, 4.0, 2.4); X.fillStyle = '#2a3460'; X.fill();
        const gy = -3.2 + Math.sin(T * 2) * .1; ell(.2, gy, .5, .6); X.fillStyle = 'rgba(220,235,255,.8)'; X.fill(); for (const ex of [.05, .35]) { ell(ex, gy - .1, .07, .1); X.fillStyle = '#2a3460'; X.fill(); }
        ell(-1.0, -2.2, .25, .3); X.fillStyle = '#ffcf4a'; X.fill(); X.restore();
        lightPool(0, -3.2, -1.0, 4, '200,210,255', .25);
        for (let i = 0; i < 7; i++) { setLayer(-2.3, 0); ell(-1.8 + i * .6, -.75 + (i % 2) * .05, .26, .3); X.fillStyle = '#0e0a14'; X.fill(); rect(-2.0 + i * .6, -.5, .4, .6); X.fill(); }
        label(0, -4.85, -2.2, tGerade - .1, 'GERADE WIEDER', .46, '#ffffff');
        if (t > tKino - .1) stampText(0, -1.4, -2.15, tKino, 'IM KINO!', .56, '#ffe14d'); } },
    // PA1 Geizhals lernt großzügig zu sein
    { s: bpa.s, e: tUnd - .05, light: () => ({ gold: .6 }), cam: C(bpa.s, tUnd, -10.6, -9.6, 2), fx: () => { snowfall(90); sparkle(-.2, -2.6, -2.3, tGross, .4, 7); },
      draw: t => { bgPass({}); const gv = t > tGross;
        person(scrooge({ x: -1.1, z: -2.6, face: 1, pose: gv ? 'cheer' : 'hold', item: gv ? null : 'purse', expr: gv ? 'grin' : 'neutral' }));
        if (gv) coinRain(tGross, -2.5, 20, .7, 1.6);
        for (let i = 0; i < 2; i++) person(kid({ x: 0.6 + i * .75, z: -2.62, face: -1, seed: 86 + i, c: ['#6a5a48', '#7a6a58'][i], hat: i ? 'cap' : 'messy', pose: gv ? 'cheer' : 'idle', expr: gv ? 'grin' : 'worried' }));
        label(0, -4.85, -2.2, bpa.s, 'EIN GEIZHALS…', .46, '#ffffff');
        if (t > tGross - .1) stampText(0, -4.15, -2.15, tGross, 'WIRD GROSSZÜGIG', .48, '#ffe14d'); } },
    // PA2 Und ihr Autor? draufzahlen
    { s: tUnd - .05, e: 999, light: () => ({ night: .5, gold: .2 }), cam: C(tUnd, tDrauf + 1, -10.4, -9.4, -2), fx: () => snowfall(110),
      draw: t => { bgPass({ shift: -1 });
        person(dick({ x: -0.2, z: -2.6, face: 1, pose: t > tDrauf ? 'shock' : 'idle', expr: t > tDrauf ? 'shock' : t > tGelernt ? 'worried' : 'neutral' }));
        if (t > tDrauf) { setLayer(-2.55, 0); for (const s of [-1, 1]) { ell(-.2 + s * .22, -.95, .09, .12); X.fillStyle = '#f2efe4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
          for (let i = 0; i < 7; i++) { const d = t - tDrauf - i * .08; if (d > 0) coin(-.2 + (i - 3) * .15 + d * (i - 3) * .3, -1.0 + d * d * 5 - d * 1.5, -2.5, .1); } }
        qmarks(-.2, -2.5, -2.3, tAutor, 3, .24);
        label(0, -4.85, -2.2, tUnd - .1, 'UND IHR AUTOR?', .46, '#ffffff');
        if (t > tGelernt - .1) label(0, -4.3, -2.2, tGelernt, 'HAT GELERNT:', .34, '#ffe14d');
        if (t > tDrauf - .1) stampText(0, -3.65, -2.15, tDrauf, 'DRAUFZAHLEN!', .56, '#ff5a4a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
