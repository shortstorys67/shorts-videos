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
function deskT(x, z, w = 2.0) { setLayer(z, 0); rect(x - w / 2, -.85, w, .12); fillInk(col('#6a4228', 0, 0), 2.6, PLUM); for (const dx of [-w / 2 + .1, w / 2 - .2]) { rect(x + dx, -.73, .1, .73); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); ink(2, PLUM); } }
function xmasTree(x, z, s) { setLayer(z, 0); rect(x - .12 * s, -.5 * s, .24 * s, .5 * s); X.fillStyle = col('#5a3a22'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.0 - k * .55) * s, yb = -.4 * s - k * .8 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 1.3 * s); X.lineTo(x + w / 2, yb); X.closePath(); fillInk(col(['#24603a', '#2a6a42', '#30744a'][k]), 2.4, PLUM); }
  for (let i = 0; i < 9; i++) { ell(x + (rnd(i) - .5) * 1.2 * s * (1 - (i % 3) * .25), -.6 * s - (i % 3) * .8 * s - rnd(i * 4) * .3 * s, .07 * s, .07 * s); X.fillStyle = ['#e03a3a', '#f0c030', '#3a8ad0'][i % 3]; X.fill(); }
  star(x, -3.0 * s, z, .14 * s, 1); }
function wallCal(x, y, z, s, txt, sub, k = 1, tc = '#c8282e') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.03);
  rect(-.5, -.6, 1, 1.2); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.5, -.6, 1, .3); X.fillStyle = tc; X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(sub, 0, -.39); X.fillStyle = PLUM; X.font = '800 .34px Poppins'; X.fillText(txt, 0, .2); X.restore(); X.textAlign = 'left'; }
function thought(x, y, z, t0, s, fn) { if (T < t0) return; const k = eob((T - t0) / .35); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  for (const [cx, cy, r] of [[-.75, .95, .08], [-.55, .7, .13]]) { ell(cx, cy, r, r); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; X.ellipse(Math.cos(a) * .55, Math.sin(a) * .32, .25, .2, 0, 0, 2 * PI); } X.fillStyle = '#ffffff'; X.fill();
  ell(0, 0, .7, .45); X.fill(); fn(); X.restore(); }
function lighterC(c, d) { const a = hx(c); return [clamp(a[0] + d, 0, 255), clamp(a[1] + d, 0, 255), clamp(a[2] + d, 0, 255)]; }
function star(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath();
  for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore(); }
function sweat(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.3 + i * .5) % 1; X.save(); X.translate(x + i * .14, y + u * .25); X.beginPath(); X.moveTo(0, -.07); X.quadraticCurveTo(.05, 0, 0, .03); X.quadraticCurveTo(-.05, 0, 0, -.07); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); } }
function bigCal(x, y, z, s, txt, sub, k = 1, tc = '#c8282e', rot = -.03) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  rect(-.6, -.62, 1.2, 1.24); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.6, -.62, 1.2, .32); X.fillStyle = tc; X.fill(); X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.font = `800 ${fitSize(sub, .17, 1.05)}px Poppins`; X.fillText(sub, 0, -.4);
  X.fillStyle = PLUM; X.font = `800 ${fitSize(txt, .42, 1.05)}px Poppins`; X.fillText(txt, 0, .2); X.restore(); X.textAlign = 'left'; }

// ---------- Feuerwerk (Bildschirmkoordinaten) ----------
function fireworks(t0, n = 7, yMax = .36) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const per = 1.6, tt = T - t0 - i * .45; if (tt < 0) continue; const cyc = Math.floor(tt / per), u = (tt % per) / per, sd = i * 13 + cyc * 7;
    const cx = W * (.15 + .7 * rnd(sd)), cy = H * (.08 + (yMax - .08) * rnd(sd + 1)), hue = ['255,90,90', '255,220,90', '120,200,255', '160,255,140', '255,140,230'][(i + cyc) % 5];
    if (u < .25) { const v = u / .25; X.fillStyle = `rgba(255,230,180,.9)`; X.beginPath(); X.arc(cx, H * .62 - (H * .62 - cy) * v, 5, 0, 2 * PI); X.fill(); continue; }
    const v = (u - .25) / .75, r = 40 + 230 * Math.sqrt(v);
    for (let j = 0; j < 22; j++) { const a = j / 22 * 2 * PI; X.fillStyle = `rgba(${hue},${(1 - v) * .95})`; X.beginPath(); X.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r + v * v * 60, 6 * (1 - v * .6), 0, 2 * PI); X.fill(); } }
  X.restore(); }
// eine einzelne Rakete: Start t0, Explosion t0+1, verglüht bis t0+4
function oneRocket(t0, cx = .5) { if (T < t0) return; const tt = T - t0; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  const ex = W * cx, ey = H * .2;
  if (tt < 1) { const v = sst(tt); const y = H * .7 - (H * .7 - ey) * v; X.fillStyle = 'rgba(255,230,170,.95)'; X.beginPath(); X.arc(ex, y, 8, 0, 2 * PI); X.fill();
    for (let k = 1; k < 10; k++) { X.fillStyle = `rgba(255,${180 - k * 10},80,${.6 - k * .06})`; X.beginPath(); X.arc(ex + Math.sin(k + T * 30) * 3, y + k * 14, 6 - k * .4, 0, 2 * PI); X.fill(); } }
  else { const v = clamp((tt - 1) / 3, 0, 1), r = 60 + 380 * Math.sqrt(v), a0 = 1 - v;
    if (a0 > 0) for (let ring = 0; ring < 2; ring++) for (let j = 0; j < 36; j++) { const a = j / 36 * 2 * PI + ring * .09, rr = r * (ring ? .62 : 1);
      X.fillStyle = `rgba(${ring ? '255,220,90' : '255,110,160'},${a0 * .95})`; X.beginPath(); X.arc(ex + Math.cos(a) * rr, ey + Math.sin(a) * rr + v * v * 120, 8 * (1 - v * .7), 0, 2 * PI); X.fill(); }
    if (tt < 1.25) { X.fillStyle = `rgba(255,255,255,${(1.25 - tt) * 3})`; X.beginPath(); X.arc(ex, ey, 120, 0, 2 * PI); X.fill(); } }
  X.restore(); }

// ---------- Hüte / Kleidung ----------
const _hatN = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'dao') { // Haarknoten mit kleiner Kappe (Taoist)
    X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .26 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.stroke();
    ell(0, top - .06 * HH, .14 * hw, .14 * HH); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.2 * hw, top - .16 * HH, .4 * hw, .12 * HH); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.stroke(); rect(-.03 * hw, top - .34 * HH, .06 * hw, .3 * HH); X.fillStyle = col('#e8d8b0', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'mian') { // kaiserliche Brettkrone mit Perlenschnüren
    X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.18 * hw, top - .22 * HH, .36 * hw, .32 * HH); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.7 * hw, top - .3 * HH, 1.4 * hw, .1 * HH); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { const bx = -.62 * hw + i * .248 * hw, sw = Math.sin(T * 3 + i) * .01; X.beginPath(); X.moveTo(bx, top - .2 * HH); X.lineTo(bx + sw, top + .12 * HH); X.strokeStyle = col('#c89a3a', 0, 0); X.lineWidth = .012; X.stroke();
      for (let k = 0; k < 3; k++) { ell(bx + sw, top - .12 * HH + k * .1 * HH, .025 * hw, .025 * hw); X.fillStyle = ['#e04a3a', '#f0c030', '#3a9ad0'][k]; X.fill(); } } X.restore(); return; }
  if (t === 'futou') { // Beamtenkappe mit Flügeln
    X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    for (const sg of [-1, 1]) { rect(sg > 0 ? .4 * hw : -1.0 * hw, top + .02 * HH, .6 * hw, .06 * HH); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'straw') { X.beginPath(); X.moveTo(-.78 * hw, top + .18 * HH); X.lineTo(0, top - .4 * HH); X.lineTo(.78 * hw, top + .18 * HH); X.closePath(); X.fillStyle = col('#d8b46a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top - .05 * HH); X.lineTo(.4 * hw, top - .05 * HH); X.strokeStyle = col('#a8843a', 0, 0); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'police') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a3a6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .17 * HH, .32 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1a22', 0, 0); X.fill(); X.stroke(); ell(-.05 * hw, top - .02 * HH, .08 * hw, .08 * hw); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#6a3a2a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.25 * hw, top + .1 * HH); X.lineTo(.05 * hw, top - .8 * HH); X.lineTo(.3 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col('#e84a8a', 0, 0); X.fill(); X.stroke(); ell(.05 * hw, top - .82 * HH, .07 * hw, .07 * hw); X.fillStyle = '#ffe14d'; X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { rect(-.18 * hw + i * .08 * hw, top - .1 * HH - i * .25 * HH, (.36 - i * .1) * hw, .06 * HH); X.fillStyle = '#ffe14d'; X.fill(); } X.restore(); return; }
  X.restore(); return _hatN(t, hy, HH, hw, f, lift);
};
const _itemN = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'scroll') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .18; rect(cx - .3, cy - .32, .6, .5); X.fillStyle = '#f4ead0'; X.fill(); X.stroke();
    for (const yy of [cy - .34, cy + .18]) { ell(cx, yy, .34, .045); X.fillStyle = col('#c8a868', 0, 0); X.fill(); X.stroke(); } for (let i = 0; i < 4; i++) { rect(cx - .22, cy - .22 + i * .09, .44 - (i % 2) * .14, .025); X.fillStyle = '#8a7a66'; X.fill(); } return; }
  if (t === 'flask') { X.save(); X.translate(r[0] + .02, r[1] - .14); ell(0, .02, .13, .13); X.fillStyle = p.liquid || '#7af0c8'; X.fill(); X.stroke(); rect(-.04, -.24, .08, .14); X.fillStyle = '#dfeff5'; X.fill(); X.stroke();
    rect(-.05, -.29, .1, .06); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); X.restore();
    lightPool(r[0], r[1] - .14, p.z, .6, '120,255,200', .35); setLayer(p.z, p.fog ?? 0); return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .02, r[1] - .12); X.beginPath(); X.moveTo(-.07, -.14); X.lineTo(.07, -.14); X.lineTo(.02, .02); X.lineTo(-.02, .02); X.closePath(); X.fillStyle = 'rgba(255,230,140,.9)'; X.fill(); X.stroke(); rect(-.01, .02, .02, .1); X.fill(); rect(-.05, .11, .1, .02); X.fill(); X.restore(); return; }
  if (t === 'sparkler') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .15, r[1] - .55); X.strokeStyle = '#9aa0aa'; X.lineWidth = .02; X.stroke(); const sx = r[0] + .15, sy = r[1] - .55;
    for (let i = 0; i < 10; i++) { const a = rnd(i + Math.floor(T * 20)) * 2 * PI, rr = .05 + rnd(i * 3 + Math.floor(T * 20)) * .18; X.beginPath(); X.moveTo(sx, sy); X.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); X.strokeStyle = '#ffe48a'; X.lineWidth = .012; X.stroke(); } return; }
  if (t === 'bamboo') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); rect(-.06, -.55, .12, .8); X.fillStyle = col('#8ab84a', 0, 0); X.fill(); X.stroke();
    for (const yy of [-.3, 0]) { rect(-.07, yy, .14, .04); X.fillStyle = col('#5a8a3a', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'tube') { X.save(); X.translate(r[0], r[1] - .1); X.rotate(-.2); rect(-.07, -.28, .14, .42); X.fillStyle = col('#d8322e', 0, 0); X.fill(); X.stroke(); rect(-.07, -.2, .14, .06); X.fillStyle = '#f0c030'; X.fill();
    X.beginPath(); X.moveTo(0, -.28); X.quadraticCurveTo(.06, -.38, .02, -.45); X.strokeStyle = '#3a2a22'; X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'cup') { X.save(); X.translate(r[0] + .02, r[1] - .1); X.beginPath(); X.moveTo(-.1, -.1); X.lineTo(.1, -.1); X.lineTo(.07, .05); X.lineTo(-.07, .05); X.closePath(); X.fillStyle = col('#e8c040', 0, 0); X.fill(); X.stroke();
    ell(0, -.1, .1, .025); X.fillStyle = '#b8c0d0'; X.fill(); X.restore(); return; }
  if (t === 'clip') { const cx = r[0] + .05, cy = r[1] - .2; rect(cx - .17, cy - .24, .34, .44); X.fillStyle = col('#a8743a', 0, 0); X.fill(); X.stroke(); rect(cx - .13, cy - .19, .26, .34); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .1, cy - .14 + i * .07, .2, .02); X.fillStyle = '#8a8496'; X.fill(); } return; }
  return _itemN(t, hands, h, p);
};
// ---------- Figuren ----------
const alchi = (o) => Object.assign({ c: '#5a4a8a', hat: 'dao', must: '#e8e4ea', belt: '#c89a3a', shoe: '#2a2230', seed: 11, h: 1.76, expr: 'grin' }, o);
const lehrling = (o) => Object.assign({ c: '#3a7a6a', hat: 'dao', belt: '#8a5a3a', shoe: '#2a2230', seed: 13, h: 1.62, expr: 'grin' }, o);
const kaiser = (o) => Object.assign({ c: '#e8b830', hat: 'mian', must: '#2a2026', belt: '#b02a3a', shoe: '#6a2a2a', seed: 17, h: 1.82, expr: 'grin' }, o);
const beamter = (o) => Object.assign({ c: '#a8323a', hat: 'futou', belt: '#2a2026', shoe: '#1e1b22', seed: 19, h: 1.76, expr: 'neutral' }, o);
const bauer = (o) => Object.assign({ c: '#3a6a9a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 23, h: 1.72, expr: 'grin' }, o);
const ritter = (o) => Object.assign({ c: '#7a5a3a', hat: 'hood', belt: '#4a3420', shoe: '#2a1e18', seed: 29, h: 1.76, expr: 'grin' }, o);
const dame = (o) => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 31, h: 1.66, expr: 'grin' }, o);
const zoll = (o) => Object.assign({ c: '#3a4a5a', hat: 'cap', belt: '#1e1b22', shoe: '#111', seed: 37, h: 1.78, expr: 'neutral', item: 'clip' }, o);
const polizist = (o) => Object.assign({ c: '#2a3a6a', hat: 'police', belt: '#1a1a22', shoe: '#111', seed: 41, h: 1.82, expr: 'neutral' }, o);
const vater = (o) => Object.assign({ c: '#3a6a9a', hat: 'hair', must: '#3a2620', belt: null, shoe: '#2a1e18', seed: 43, h: 1.8, expr: 'grin' }, o);
const mutter = (o) => Object.assign({ c: '#b04a5a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 47, h: 1.68, expr: 'grin' }, o);
const kind = (o) => Object.assign({ c: '#e0a030', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 53, h: 1.2, kid: true, expr: 'grin' }, o);
function soot(p) { const h = p.h || 1.75, HH = h / 3.5, hw = HH / .94, hy = -3 * HH + .02, f = p.face || 1; setLayer(p.z, 0);
  for (const [dx, dy, r] of [[.12, .05, .07], [-.08, .12, .05], [.22, .15, .04], [0, -.16, .05]]) { ell(p.x + f * dx * hw, (p.y || 0) + hy + dy * HH * 2, r * hw * 1.4, r * HH * 1.6); X.fillStyle = 'rgba(40,30,40,.75)'; X.fill(); }
  for (let i = 0; i < 3; i++) { const u = ((T * .8 + i / 3) % 1); ell(p.x + Math.sin(u * 6 + i) * .1, (p.y || 0) + hy - HH * .6 - u * .7, .06 + u * .12, .05 + u * .1); X.fillStyle = `rgba(90,90,100,${.6 * (1 - u)})`; X.fill(); } }

// ---------- Requisiten ----------
function jar(x, y, z, s, txt, c, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.28, -.55); X.lineTo(.28, -.55); X.quadraticCurveTo(.48, -.3, .42, .1); X.quadraticCurveTo(.4, .32, 0, .32); X.quadraticCurveTo(-.4, .32, -.42, .1); X.quadraticCurveTo(-.48, -.3, -.28, -.55); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.3, -.66, .6, .12); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.stroke();
  if (txt) { rect(-.38, -.2, .76, .28); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = `800 ${fitSize(txt, .15, .68)}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, 0, -.01); X.textAlign = 'left'; }
  X.restore(); }
function bottle(x, y, z, s, txt, c = '#7af0c8', k = 1, skull = false) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .9 * s, '120,255,200', .3 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, .1, .42, .42); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.12, -.62, .24, .36); X.fillStyle = '#dff1f5'; X.fill(); X.stroke(); rect(-.15, -.74, .3, .14); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * .7 + i / 4) % 1); ell(-.15 + rnd(i) * .3, .3 - u * .5, .04, .04); X.fillStyle = `rgba(255,255,255,${.8 * (1 - u)})`; X.fill(); }
  if (txt) { rect(-.34, -.02, .68, .26); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = `800 ${fitSize(txt, .15, .6)}px Poppins`; X.textAlign = 'center'; X.fillStyle = skull ? '#b02a3a' : PLUM; X.fillText(txt, 0, .16); X.textAlign = 'left'; }
  X.restore(); }
function flames(x, y, z, s, a = 1) { if (a <= 0) return; setLayer(z, 0);
  for (let i = 0; i < 5; i++) { const fl = Math.sin(T * 13 + i * 2.1) * .08 * s, w = (.42 - i * .06) * s, hh = (1.0 - i * .12) * s * (1 + .15 * Math.sin(T * 9 + i)) * a, ox = (i - 2) * .12 * s;
    X.beginPath(); X.moveTo(x + ox - w / 2, y); X.quadraticCurveTo(x + ox - w * .6, y - hh * .5, x + ox + fl, y - hh); X.quadraticCurveTo(x + ox + w * .6, y - hh * .5, x + ox + w / 2, y); X.closePath();
    X.fillStyle = ['#d8422a', '#e8642a', '#f5a030', '#ffd060', '#fff0a0'][i]; X.fill(); }
  lightPool(x, y - .4 * s, z, 1.8 * s, '255,160,70', .45 * a); }
function smoke(x, y, z, s = 1, a = .7) { setLayer(z, 0); for (let i = 0; i < 6; i++) { const u = ((T * .45 + i / 6) % 1); ell(x + Math.sin(u * 5 + i) * .3 * s, y - u * 2.2 * s, (.2 + u * .5) * s, (.16 + u * .4) * s); X.fillStyle = `rgba(70,64,78,${a * (1 - u)})`; X.fill(); } }
function cauldron(x, z, s = 1, heat = 1, liquid = '#6a5a3a') { setLayer(z, 0);
  for (const dx of [-.45, .45]) { rect(x + dx * s - .04 * s, -.55 * s, .08 * s, .55 * s); X.fillStyle = col('#3a3440', 0, 0); X.fill(); ink(2, PLUM); }
  flames(x, -.05 * s, z, .55 * s, heat); setLayer(z, 0);
  X.beginPath(); X.moveTo(x - .62 * s, -1.05 * s); X.lineTo(x + .62 * s, -1.05 * s); X.quadraticCurveTo(x + .7 * s, -.4 * s, x, -.38 * s); X.quadraticCurveTo(x - .7 * s, -.4 * s, x - .62 * s, -1.05 * s); X.closePath(); fillInk(col('#4a4450', 0, 0), 3, PLUM);
  ell(x, -1.05 * s, .62 * s, .12 * s); fillInk(col(liquid, 0, 0), 2.4, PLUM);
  if (heat > .3) for (let i = 0; i < 4; i++) { const u = ((T * 1.4 + i / 4) % 1); ell(x + (rnd(i) - .5) * .8 * s, -1.08 * s - u * .3 * s, .05 * s * (1 + u), .05 * s * (1 + u)); X.strokeStyle = `rgba(255,255,255,${.8 * (1 - u)})`; X.lineWidth = 2 / S; X.stroke(); }
  rect(x - .7 * s, -1.12 * s, 1.4 * s, .08 * s); X.fillStyle = col('#2e2a36', 0, 0); X.fill(); ink(2, PLUM); }
function shelf(x, y, z, w) { setLayer(z, 0); rect(x - w / 2, y, w, .1); fillInk(col('#6a4a32'), 2, PLUM);
  for (let i = 0; i < Math.floor(w / .45); i++) { const jx = x - w / 2 + .25 + i * .45, hh = .25 + rnd(i * 3 + x) * .2; rect(jx - .12, y - hh, .24, hh); X.fillStyle = col(['#8a5a3a', '#3a6a7a', '#7a3a5a', '#c8a050', '#4a7a4a'][i % 5]); X.fill(); ink(1.6, PLUM); } }
function scrollSheet(x, y, z, s, k, lines) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.03);
  rect(-.9, -.6, 1.8, 1.2); X.fillStyle = '#f2e6c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (const xx of [-.95, .95]) { rect(xx - .06, -.7, .12, 1.4); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); }
  X.textAlign = 'center'; lines.forEach((l, i) => { X.font = `800 ${fitSize(l[0], l[1], 1.6)}px Poppins`; X.fillStyle = l[2] || PLUM; X.fillText(l[0], 0, -.25 + i * .3); }); X.restore(); X.textAlign = 'left'; }
function book(x, y, z, s, k = 1, title = 'BUCH') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.42, -.58, .84, 1.16); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#f0c030'; title.split('|').forEach((l, i) => { X.font = `800 ${fitSize(l, i ? .2 : .12, .76)}px Poppins`; X.fillText(l, 0, -.2 + i * .26); });
  X.restore(); X.textAlign = 'left'; }
function powderPile(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - .5 * s * k, 0); X.quadraticCurveTo(x, -.5 * s * k, x + .5 * s * k, 0); X.closePath(); fillInk(col('#2a2830', 0, 0), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { const u = ((T * 2 + i / 6) % 1); if (rnd(i + Math.floor(T * 3)) > .5) continue; star(x + (rnd(i * 7) - .5) * .6 * s, -.2 * s - u * .3, z, .04, 1 - u); } }
function bambooStalk(x, z, h, s = 1, c = '#7aa84a') { setLayer(z); rect(x - .09 * s, -h, .18 * s, h); fillInk(col(c), 2, PLUM);
  for (let y = -.8; y > -h; y -= .9) { rect(x - .11 * s, y, .22 * s, .06); X.fillStyle = col('#4a7a3a'); X.fill(); }
  for (let k = 0; k < 3; k++) { const yy = -h + .4 + k * 1.3; if (yy > -.5) continue; X.save(); X.translate(x, yy); X.rotate((k % 2 ? 1 : -1) * .9); ell(.35, 0, .38, .07); X.fillStyle = col('#5a9a3a'); X.fill(); ink(1.4, PLUM); X.restore(); } }
function ghostSpirit(x, y, z, s, a = 1) { if (a <= 0) return; setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y + Math.sin(T * 4 + x) * .06); X.scale(s, s);
  X.beginPath(); X.moveTo(-.3, 0); X.quadraticCurveTo(-.32, -.6, 0, -.62); X.quadraticCurveTo(.32, -.6, .3, 0); for (let i = 0; i < 4; i++) X.quadraticCurveTo(.3 - i * .15 - .075, .12 * (i % 2 ? -1 : 1) + .05, .3 - (i + 1) * .15, 0); X.closePath();
  X.fillStyle = '#eef0ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); for (const dx of [-.1, .1]) { ell(dx, -.38, .04, .07); X.fillStyle = PLUM; X.fill(); } ell(0, -.2, .06, .08); X.fill(); X.restore(); }
function crackerString(x, y, z, n, t0, s = 1) { setLayer(z, 0); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + n * .2 * s); X.strokeStyle = '#3a2a22'; X.lineWidth = .02; X.stroke();
  for (let i = 0; i < n; i++) { const tp = t0 + (n - 1 - i) * .14, gone = T > tp; const yy = y + .1 * s + i * .2 * s;
    if (!gone) for (const sg of [-1, 1]) { X.save(); X.translate(x + sg * .12 * s, yy); X.rotate(sg * .5); rect(-.05 * s, -.14 * s, .1 * s, .28 * s); X.fillStyle = col('#d8322e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.8 / S; X.stroke(); rect(-.05 * s, -.04 * s, .1 * s, .05 * s); X.fillStyle = '#f0c030'; X.fill(); X.restore(); }
    else if (T < tp + .18) { const u = (T - tp) / .18; ell(x, yy, .25 * s * (.5 + u), .25 * s * (.5 + u)); X.fillStyle = `rgba(255,240,170,${1 - u})`; X.fill(); for (let j = 0; j < 6; j++) { const a = j / 6 * 2 * PI + i; X.beginPath(); X.moveTo(x, yy); X.lineTo(x + Math.cos(a) * .4 * s * u, yy + Math.sin(a) * .4 * s * u); X.strokeStyle = `rgba(255,200,80,${1 - u})`; X.lineWidth = .03; X.stroke(); } }
    else if (T < tp + 1.2 && rnd(i) > .4) { const u = (T - tp - .18); rect(x + (rnd(i * 3) - .5) * .8 + u * .2, yy + u * u * 1.5, .06, .04); X.fillStyle = '#d8322e'; X.fill(); } }
  if (T > t0 - .2) { const fy = y + n * .2 * s - clamp((T - t0 + .2) / ((n) * .14), 0, 1) * n * .2 * s; for (let j = 0; j < 5; j++) { const a = rnd(j + Math.floor(T * 25)) * 2 * PI; X.beginPath(); X.moveTo(x, fy); X.lineTo(x + Math.cos(a) * .12, fy + Math.sin(a) * .12); X.strokeStyle = '#ffe48a'; X.lineWidth = .015; X.stroke(); } } }
function banSign(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.05, 0, .1, 1.6); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, -.1, .6, .6); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = .12; X.strokeStyle = '#d02a2a'; X.stroke();
  X.save(); X.rotate(-.6); rect(-.06, -.38, .12, .5); X.fillStyle = '#2f6fd0'; X.fill(); X.beginPath(); X.moveTo(-.1, -.38); X.lineTo(0, -.52); X.lineTo(.1, -.38); X.closePath(); X.fillStyle = '#d8322e'; X.fill(); X.beginPath(); X.moveTo(0, .12); X.lineTo(0, .5); X.strokeStyle = '#7a5a3a'; X.lineWidth = .03; X.stroke(); X.restore();
  X.beginPath(); X.moveTo(-.42, -.52); X.lineTo(.42, .32); X.strokeStyle = '#d02a2a'; X.lineWidth = .12; X.stroke(); X.restore(); }
function crate(x, z, s, txt, c = '#b8844a') { setLayer(z); rect(x - .6 * s, -1.1 * s, 1.2 * s, 1.1 * s); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .6 * s, -1.1 * s); X.lineTo(x + .6 * s, 0); X.moveTo(x + .6 * s, -1.1 * s); X.lineTo(x - .6 * s, 0); X.strokeStyle = col('#8a5a2a'); lw(2); X.stroke();
  if (txt) { rect(x - .45 * s, -.75 * s, .9 * s, .36 * s); X.fillStyle = col('#f4ead0'); X.fill(); ink(1.6, PLUM); X.font = `800 ${fitSize(txt, .18 * s, .8 * s)}px Poppins`; X.textAlign = 'center'; X.fillStyle = col('#c8282e'); X.fillText(txt, x, -.51 * s); X.textAlign = 'left'; } }
function bar98(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1, -.25, 2, .5); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-1, -.25, 2 * .98 * k, .5); X.fillStyle = '#d8322e'; X.fill(); X.stroke(); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(Math.round(98 * k) + ' %', -.1, .1); X.restore(); X.textAlign = 'left'; }

function embers(x, y, z, t0, s = 1) { const d = T - t0; if (d < 0 || d > 1.6) return; setLayer(z, 0);
  for (let i = 0; i < 26; i++) { const a = -PI * rnd(i * 5), v = (1.2 + rnd(i * 3) * 2.2) * s, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 2.2 * d * d;
    ell(px, py, .035 * s, .035 * s); X.fillStyle = `rgba(255,${180 + (i % 3) * 25},80,${1 - d / 1.6})`; X.fill(); } }
// ---------- Welt ----------
function pagoda(x, z, s, c = '#b8323a') { setLayer(z); const lv = 4;
  for (let i = 0; i < lv; i++) { const w = (3.2 - i * .55) * s, y0 = -i * 1.5 * s, hh = 1.1 * s; rect(x - w / 2 * .7, y0 - hh, w * .7, hh); fillInk(col(c), 2, PLUM);
    X.beginPath(); X.moveTo(x - w / 2 - .3 * s, y0 - hh + .1 * s); X.quadraticCurveTo(x - w / 4, y0 - hh - .1 * s, x, y0 - hh - .5 * s); X.quadraticCurveTo(x + w / 4, y0 - hh - .1 * s, x + w / 2 + .3 * s, y0 - hh + .1 * s); X.closePath(); fillInk(col('#3a3a4a'), 2, PLUM); }
  rect(x - .05 * s, -lv * 1.5 * s - 1 * s, .1 * s, 1 * s); X.fillStyle = col('#c89a3a'); X.fill(); }
function hall(x, z, s) { setLayer(z); const w = 12 * s, h = 4 * s;
  rect(x - w / 2 - .4 * s, -.5 * s, w + .8 * s, .5 * s); fillInk(col('#d8ccb0'), 2.4, PLUM);
  for (let i = 0; i < 7; i++) { const cx = x - w / 2 + .5 * s + i * (w - 1 * s) / 6; rect(cx - .2 * s, -.5 * s - h, .4 * s, h); fillInk(col('#c0282e'), 2.2, PLUM); }
  rect(x - w / 2, -.5 * s - h - .6 * s, w, .6 * s); fillInk(col('#2f6a5a'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - 1.5 * s, -.5 * s - h - .3 * s); X.quadraticCurveTo(x - w / 3, -h - 1.4 * s, x - w / 2.6, -h - 2.6 * s); X.lineTo(x + w / 2.6, -h - 2.6 * s); X.quadraticCurveTo(x + w / 3, -h - 1.4 * s, x + w / 2 + 1.5 * s, -.5 * s - h - .3 * s); X.closePath(); fillInk(col('#e0a830'), 2.6, PLUM);
  for (let i = 0; i < 14; i++) { const xx = x - w / 2.2 + i * w / 15; X.beginPath(); X.moveTo(xx, -h - 2.4 * s); X.lineTo(xx - .1 * s, -h - .9 * s); X.strokeStyle = col('#b8842a'); lw(1.6); X.stroke(); }
  for (const sg of [-1, 1]) { lantern(x + sg * w * .3, -h + .4 * s, z, .5 * s); } }
function lantern(x, y, z, s) { setLayer(z); X.beginPath(); X.moveTo(x, y - .5 * s); X.lineTo(x, y - .3 * s); X.strokeStyle = PLUM; lw(2); X.stroke(); ell(x, y, .32 * s, .4 * s); fillInk(col('#e8322e', 0, 0), 2, PLUM);
  rect(x - .2 * s, y - .44 * s, .4 * s, .08 * s); X.fillStyle = col('#f0c030', 0, 0); X.fill(); rect(x - .2 * s, y + .36 * s, .4 * s, .08 * s); X.fill(); if (NIGHT > .3 || GOLD > .3) lightPool(x, y, z, 1.6 * s, '255,140,70', .4); }
function hut(x, z, s, burn = 0) { setLayer(z); const w = 3.4 * s, h = 2.2 * s; rect(x - w / 2, -h, w, h); fillInk(col(burn > .5 ? '#7a5a42' : '#c8a878'), 2.4, PLUM);
  rect(x - .35 * s, -1.3 * s, .7 * s, 1.3 * s); fillInk(col('#5a3a22'), 2, PLUM); rect(x + .7 * s, -1.6 * s, .6 * s, .5 * s); X.fillStyle = burn ? '#ffb040' : col('#3a3456'); X.fill(); ink(2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .6 * s, -h + .2 * s); X.quadraticCurveTo(x - w / 4, -h - .2 * s, x, -h - 1.4 * s); X.quadraticCurveTo(x + w / 4, -h - .2 * s, x + w / 2 + .6 * s, -h + .2 * s); X.closePath(); fillInk(col('#8a6a3a'), 2.4, PLUM);
  if (burn > 0) { flames(x - .8 * s, -h + .1 * s, z - .01, 1.3 * s * burn, 1); flames(x + .9 * s, -h - .3 * s, z - .01, 1.1 * s * burn, 1); smoke(x, -h - 1.2 * s, z, 1.6 * s, .6); } }
function castle(x, z, s) { setLayer(z); const c = '#8a8aa0';
  rect(x - 5 * s, -5 * s, 10 * s, 5 * s); fillInk(col(c), 2.4, PLUM);
  for (const tx of [-5.5, 5.5]) { rect(x + tx * s - 1.2 * s, -8 * s, 2.4 * s, 8 * s); fillInk(col('#7a7a92'), 2.4, PLUM); X.beginPath(); X.moveTo(x + tx * s - 1.5 * s, -8 * s); X.lineTo(x + tx * s, -10.5 * s); X.lineTo(x + tx * s + 1.5 * s, -8 * s); X.closePath(); fillInk(col('#5a4a7a'), 2.4, PLUM);
    rect(x + tx * s - .3 * s, -6.5 * s, .6 * s, 1 * s); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#3a3456'); X.fill(); }
  for (let i = 0; i < 8; i++) { rect(x - 5 * s + i * 1.3 * s, -5.6 * s, .7 * s, .6 * s); fillInk(col(c), 2, PLUM); }
  X.beginPath(); X.moveTo(x - 1.2 * s, 0); X.lineTo(x - 1.2 * s, -2.2 * s); X.quadraticCurveTo(x, -3.4 * s, x + 1.2 * s, -2.2 * s); X.lineTo(x + 1.2 * s, 0); X.closePath(); fillInk(col('#4a3a2a'), 2.4, PLUM); }
function ship(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 14 * s, -3 * s); X.lineTo(x + 14 * s, -3 * s); X.lineTo(x + 12 * s, 0); X.lineTo(x - 12.5 * s, 0); X.closePath(); fillInk(col('#3a4a6a'), 2.6, PLUM);
  rect(x - 14 * s, -3 * s, 28 * s, .6 * s); X.fillStyle = col('#c8322e'); X.fill();
  const cc = ['#d8742a', '#3a8a6a', '#c8322e', '#2f6fd0', '#e0b030'];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { rect(x - 11 * s + i * 2.3 * s, -3 * s - (j + 1) * 1.1 * s, 2.2 * s, 1.1 * s); fillInk(col(cc[(i + j * 2) % 5]), 2, PLUM); }
  rect(x + 9 * s, -8 * s, 3 * s, 2.8 * s); fillInk(col('#f0f0f0'), 2.4, PLUM); }
// Drei Haselnüsse für Aschenbrödel – der Schnee war (teils) Fischmehl. Generische Märchen- und Filmcrew-Figuren, keine Schauspieler/Filmkostüme nachgezeichnet.
const C3 = (a, b, t) => mix3(hx(a), hx(b), clamp(t, 0, 1));
// ---------- Hüte / Items ----------
const _hatA = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'beret') { X.beginPath(); X.ellipse(-.08 * hw, top + .06 * HH, .56 * hw, .2 * HH, -.15, 0, 2 * PI); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke(); rect(-.12 * hw, top - .2 * HH, .05 * hw, .1 * HH); X.fill(); X.restore(); return; }
  if (t === 'tiara') { // blonde Hochsteckfrisur + kleines Diadem
    ell(0, top - .06 * HH, .24 * hw, .2 * HH); X.fillStyle = col('#e8b84a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .98, PI * 2.02); X.closePath(); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, top + .06 * HH); X.lineTo(-.2 * hw, top - .1 * HH); X.lineTo(-.1 * hw, top + .0 * HH); X.lineTo(0, top - .18 * HH); X.lineTo(.1 * hw, top); X.lineTo(.2 * hw, top - .1 * HH); X.lineTo(.3 * hw, top + .06 * HH); X.closePath(); X.fillStyle = '#dff1ff'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'kingl') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#6a3e26', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.34 * hw, top + .06 * HH); X.lineTo(-.38 * hw, top - .26 * HH); X.lineTo(-.18 * hw, top - .1 * HH); X.lineTo(0, top - .32 * HH); X.lineTo(.18 * hw, top - .1 * HH); X.lineTo(.38 * hw, top - .26 * HH); X.lineTo(.34 * hw, top + .06 * HH); X.closePath(); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatA(t, hy, HH, hw, f, lift);
};
const _itemA = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5 + Math.sin(T * 9) * .12); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(.08, -.25, .02, -.45); X.quadraticCurveTo(-.06, -.25, 0, 0);
    X.fillStyle = '#f4f0e6'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'mega') { X.save(); X.translate(r[0], r[1] - .04); X.rotate(-.25); X.beginPath(); X.moveTo(-.1, -.05); X.lineTo(.3, -.17); X.lineTo(.3, .17); X.lineTo(-.1, .05); X.closePath(); X.fillStyle = '#e8483a'; X.fill(); X.stroke(); ell(.3, 0, .05, .17); X.fillStyle = '#fff'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'clap') { X.save(); X.translate(r[0] + .05, r[1] - .15); rect(-.22, -.12, .44, .3); X.fillStyle = '#26222e'; X.fill(); X.stroke(); X.rotate(-.2 - .15 * Math.abs(Math.sin(T * 3))); rect(-.22, -.22, .44, .08); X.fillStyle = '#fff'; X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { rect(-.2 + i * .11, -.22, .05, .08); X.fillStyle = '#26222e'; X.fill(); } X.restore(); return; }
  if (t === 'bucket') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.16, 0); X.lineTo(.16, 0); X.lineTo(.11, .28); X.lineTo(-.11, .28); X.closePath(); X.fillStyle = '#8aa0b8'; X.fill(); X.stroke(); ell(0, 0, .16, .05); X.fillStyle = p.fillc || '#f4ecd6'; X.fill(); X.stroke(); X.restore(); return; }
  return _itemA(t, hands, h, p);
};
function dimSun(x, y, z, r, dim) { setLayer(z, 0); const g = X.createRadialGradient(x, y, r * .2, x, y, r * 2.2); g.addColorStop(0, `rgba(255,240,180,${.9 * (1 - dim * .8)})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
  ell(x, y, r, r); X.fillStyle = `rgb(${255 - dim * 90 | 0},${235 - dim * 100 | 0},${150 - dim * 40 | 0})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  if (dim > 0) for (let i = 0; i < 7; i++) { ell(x - r * 2 + ((i * .8 + T * .3) % 5) * r, y - r * .6 + (i % 3) * r * .5, r * 1.1, r * .4); X.fillStyle = `rgba(150,140,130,${.55 * dim})`; X.fill(); } }
function bareTree(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.lineTo(x, -2.4 * s); for (const [a, l] of [[-.7, 1.2], [.6, 1.1], [-.3, 1.4], [.25, 1.3]]) { const yb = -1.2 * s - l * .4 * s; X.moveTo(x, yb); X.lineTo(x + Math.sin(a) * l * s, yb - Math.cos(a) * l * s); }
  X.strokeStyle = col('#4a3a32'); lw(7); X.lineCap = 'round'; X.stroke(); }
// ---------- Figuren ----------
const prinzD = { c: '#6a4ab0', hat: 'kingl', belt: '#f0c030', shoe: '#3a2a4a', seed: 201, h: 1.8, expr: 'grin' };
const prinzessD = { c: '#f0a83a', hat: 'tiara', belt: '#fff0c0', shoe: '#e8f0ff', seed: 203, h: 1.66, expr: 'grin' };
const regieD = { c: '#3a4a5a', hat: 'beret', must: '#3a2a26', belt: null, shoe: '#1e1b22', seed: 207, h: 1.76, expr: 'grin', item: 'mega' };
const crewD = { c: '#c8642a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e18', seed: 211, h: 1.74, expr: 'grin' };
function geo(p) { const h = p.h || 1.75, HH = h / (p.kid ? 3 : 3.5); return { h, HH, hw: HH / .94, hip: -1.4 * HH, neck: (p.kid ? -2 : -2.5) * HH, head: (p.kid ? -2 : -2.5) * HH - HH * .5 + .02, f: p.face || 1 }; }
function xf(p, fn) { setLayer(p.z, 0); X.save(); X.translate(p.x, (p.y || 0) + (p.jump || 0)); X.scale(p.face || 1, 1); X.rotate((p.lean || 0) * PI / 180); fn(geo(p)); X.restore(); }
function peg(p) { xf(p, g => { X.save(); X.translate(.1 * g.hw, g.head + .15 * g.HH); X.rotate(.5); rect(-.035, -.04, .07, .25); X.fillStyle = '#e8b868'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); X.beginPath(); X.moveTo(0, .02); X.lineTo(0, .21); X.stroke(); rect(-.05, .05, .1, .035); X.fillStyle = '#8a94a4'; X.fill(); X.stroke(); X.restore(); }); }
function prinz(o) { const p = Object.assign({ z: -2.6 }, prinzD, o); person(p);
  xf(p, g => { for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .08, g.hip + .1); X.lineTo(s * .085 + .02, g.hip / 2); X.lineTo(s * .09, -.1); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#bff0dc'; X.lineWidth = .066; X.stroke(); }
    X.beginPath(); X.ellipse(0, g.hip + .06, .24, .13, 0, 0, 2 * PI); X.fillStyle = col('#8a68d0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); for (const s of [-.12, 0, .12]) { X.beginPath(); X.moveTo(s, g.hip - .05); X.lineTo(s * 1.1, g.hip + .17); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke(); } });
  return p; }
function prinzess(o) { const p = Object.assign({ z: -2.6 }, prinzessD, o); person(p);
  xf(p, g => { X.beginPath(); X.moveTo(-.2, g.hip - .04); X.quadraticCurveTo(-.3, g.hip * .5, -.46, -.1); for (let i = 0; i < 4; i++) X.quadraticCurveTo(-.46 + (i + .5) * .23, -.02, -.46 + (i + 1) * .23, -.1); X.quadraticCurveTo(.3, g.hip * .5, .2, g.hip - .04); X.closePath();
    X.fillStyle = col('#f4bc58', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S; X.stroke(); for (let i = 0; i < 5; i++) { ell(-.24 + i * .12, -.24 - (i % 2) * .14, .02, .02); X.fillStyle = '#fff6da'; X.fill(); } });
  return p; }
const mk = D => o => { const p = Object.assign({ z: -2.6 }, D, o); person(p); return p; };
const regie = mk(regieD), crew = mk(crewD);
// ---------- Requisiten ----------
function fish(x, y, z, s, rot = 0, c = '#7aa8c8') { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.38, 0); X.lineTo(-.66, -.24); X.lineTo(-.6, 0); X.lineTo(-.66, .24); X.closePath(); X.fillStyle = c; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.46, 0); X.quadraticCurveTo(0, -.46, .5, 0); X.quadraticCurveTo(0, .46, -.46, 0); X.closePath(); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.3, .06); X.quadraticCurveTo(0, .3, .4, .06); X.quadraticCurveTo(0, .16, -.3, .06); X.fillStyle = '#dfeef6'; X.fill();
  ell(.27, -.06, .06, .06); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(.28, -.06, .022, .022); X.fillStyle = PLUM; X.fill(); X.beginPath(); X.arc(.1, 0, .14, -.8, .8); X.stroke(); X.restore(); }
function stink(x, y, z, t0, w = 1, n = 5) { if (T < t0) return; const a = clamp((T - t0) / .5, 0, 1); setLayer(z, 0); X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const xx = x + (n > 1 ? (i / (n - 1) - .5) : 0) * w, u = (T * .35 + rnd(i * 7)) % 1, yy = y - u * .9; X.beginPath(); for (let k = 0; k <= 12; k++) { const py = yy - k * .06, px = xx + Math.sin(k * .8 + T * 4 + i) * .07; k ? X.lineTo(px, py) : X.moveTo(px, py); }
    X.strokeStyle = `rgba(30,50,20,${.5 * a * Math.sin(PI * u)})`; X.lineWidth = .1; X.stroke(); X.strokeStyle = `rgba(150,215,70,${.95 * a * Math.sin(PI * u)})`; X.lineWidth = .06; X.stroke(); } }
function sack(x, z, s, k = 1, txt = 'FISCHMEHL') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k); X.beginPath(); X.moveTo(-.44, 0); X.quadraticCurveTo(-.56, -.6, -.34, -1.05); X.lineTo(-.42, -1.25); X.quadraticCurveTo(0, -1.12, .42, -1.25); X.lineTo(.34, -1.05); X.quadraticCurveTo(.56, -.6, .44, 0); X.closePath();
  X.fillStyle = '#d8b480'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); ell(0, -1.17, .36, .1); X.fillStyle = '#f6eed8'; X.fill(); X.stroke();
  X.font = `800 ${fitSize(txt, .2, .84)}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#b02a2a'; X.fillText(txt, 0, -.68); X.restore(); X.textAlign = 'left'; fish(x + .02 * s, -.38 * s * k, z - .01, .5 * s * k); }
function mound(x, z, w, h, c = '#f6efdc') { if (h <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2, .05); X.quadraticCurveTo(x - w * .25, -h, x, -h * .9); X.quadraticCurveTo(x + w * .28, -h, x + w / 2, .05); X.closePath(); fillInk(col(c), 2.6, PLUM); }
function filmCam(x, z, s = 1, f = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(f * s, s); X.strokeStyle = PLUM; X.lineCap = 'round'; for (const dx of [-.35, 0, .35]) { X.beginPath(); X.moveTo(0, -1.0); X.lineTo(dx, 0); X.lineWidth = .06; X.stroke(); }
  X.lineWidth = .035; rect(-.32, -1.36, .56, .36); X.fillStyle = '#4a5468'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(.24, -1.24); X.lineTo(.46, -1.34); X.lineTo(.46, -1.04); X.lineTo(.24, -1.12); X.closePath(); X.fillStyle = '#26222e'; X.fill(); X.stroke();
  for (const [cx, r] of [[-.2, .19], [.12, .16]]) { X.save(); X.translate(cx, -1.52); X.rotate(T * 3); ell(0, 0, r, r); X.fillStyle = '#6a768e'; X.fill(); X.stroke(); for (let i = 0; i < 3; i++) { ell(Math.cos(i * 2.1) * r * .5, Math.sin(i * 2.1) * r * .5, r * .2, r * .2); X.fillStyle = '#26222e'; X.fill(); } X.restore(); }
  ell(-.22, -1.1, .035, .035); X.fillStyle = Math.sin(T * 6) > 0 ? '#ff4a3a' : '#7a2a2a'; X.fill(); X.restore(); }
function spot(x, z, s, f) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * f, s); X.strokeStyle = PLUM; X.lineWidth = .06; X.beginPath(); X.moveTo(0, -2.3); X.lineTo(0, 0); X.moveTo(-.3, 0); X.lineTo(.3, 0); X.stroke();
  X.beginPath(); X.moveTo(.2, -2.7); X.lineTo(2.6, -1.4); X.lineTo(2.0, .1); X.lineTo(.2, -2.2); X.closePath(); X.fillStyle = 'rgba(255,235,170,.16)'; X.fill(); rect(-.25, -2.75, .45, .55); X.fillStyle = '#4a5468'; X.fill(); X.lineWidth = .04; X.stroke(); ell(.2, -2.47, .08, .27); X.fillStyle = '#fff2b8'; X.fill(); X.stroke(); X.restore(); }
function thermo(x, y, z, s, k, u) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .05; rect(-.36, -.95, .72, 1.95); X.fillStyle = '#fbf7ee'; X.fill(); X.stroke();
  rect(-.09, -.8, .18, 1.3); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(0, .66, .2, .2); X.fillStyle = '#3a8ae0'; X.fill(); X.stroke(); const hh = lerp(1.05, .22, u); rect(-.055, .5 - hh, .11, hh + .1); X.fill(); for (let i = 0; i < 6; i++) { rect(.13, -.7 + i * .2, .12, .025); X.fillStyle = PLUM; X.fill(); } X.restore(); }
function scriptSheet(x, y, z, s, k, tS, tW) { sheet(x, y, z, 1.7 * s, 2.0 * s, k, (w, h) => { txtC('DREHBUCH', 0, -h * .33, .2 * s); for (let i = 0; i < 5; i++) { rect(-w * .38, h * (.12 + i * .075), w * (.76 - (i % 2) * .2), .03); X.fillStyle = '#a8a294'; X.fill(); }
    txtC('SOMMER', 0, -h * .1, .3 * s, '#e08a1a'); const u = clamp((T - tS) / .35, 0, 1); if (u > 0) { X.beginPath(); X.moveTo(-w * .4, -h * .13); X.lineTo(-w * .4 + w * .8 * u, -h * .17); X.strokeStyle = '#d02a2a'; X.lineWidth = .08; X.stroke(); }
    if (T > tW) { const q = eob((T - tW) / .3); X.save(); X.translate(0, h * .07); X.scale(q, q); X.rotate(-.06); txtC('WINTER', 0, 0, .34 * s, '#2f6fd0'); X.restore(); } }); }
function flower(x, z, s, c) { setLayer(z, 0); const sw = Math.sin(T * 2 + x * 5) * .04; X.beginPath(); X.moveTo(x, .05); X.quadraticCurveTo(x, -.2 * s, x + sw, -.42 * s); X.strokeStyle = '#3a7a3a'; X.lineWidth = .03; X.stroke(); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; ell(x + sw + Math.cos(a) * .08 * s, -.42 * s + Math.sin(a) * .08 * s, .06 * s, .06 * s); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke(); } ell(x + sw, -.42 * s, .05 * s, .05 * s); X.fillStyle = '#ffd84a'; X.fill(); }
function flowers(k, z = -3.2) { for (let i = 0; i < 15; i++) { const u = eob((k - i * .05) / .3); if (u > 0) flower(-1.5 + i * .215 + rnd(i) * .08, z + rnd(i * 3) * .6, (.7 + rnd(i * 5) * .5) * u, ['#e84a6a', '#ffffff', '#8a6ae0', '#f08a2a'][i % 4]); } }
function windFlakes(t0, n = 130, sp = 900) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const v = sp * (.7 + rnd(i) * .8), x = (rnd(i * 3) * W + (T - t0) * v) % (W + 120) - 60, y = H * (.3 + .45 * rnd(i * 7)) + Math.sin(T * 5 + i) * 40; X.fillStyle = `rgba(255,255,255,${.6 + .4 * rnd(i)})`; X.beginPath(); X.ellipse(x, y, 11 + rnd(i * 5) * 7, 7, T * 6 + i, 0, 2 * PI); X.fill(); }
  for (let i = 0; i < 9; i++) { const x = (rnd(i * 9) * W + (T - t0) * 1500) % (W + 500) - 400, y = H * (.3 + .4 * rnd(i * 11)); X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + 150, y - 25, x + 320, y); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 5; X.stroke(); } }
function pour(x0, y0, x1, z, t0, c = '#f8f0dc') { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 40; i++) { const u = ((T - t0) * 1.5 + rnd(i)) % 1; if ((T - t0) * 1.5 < u) continue; ell(lerp(x0, x1, u) + (rnd(i * 3) - .5) * .5 * u, y0 * (1 - u * u) - .3 * Math.sin(PI * u), .035, .03); X.fillStyle = c; X.fill(); X.strokeStyle = 'rgba(60,40,60,.4)'; X.lineWidth = .008; X.stroke(); } }
function shoe(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-.4, -.3); X.quadraticCurveTo(-.1, -.02, .22, -.16); X.quadraticCurveTo(.46, -.12, .46, 0); X.lineTo(.1, 0); X.quadraticCurveTo(-.12, .0, -.3, -.12); X.lineTo(-.33, 0); X.lineTo(-.4, 0); X.closePath(); X.fillStyle = '#e8f4ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); ell(.24, -.12, .05, .04); X.fillStyle = '#f0c030'; X.fill(); X.restore(); }
function stairs(z, c) { for (let i = 5; i >= 0; i--) { setLayer(z + i * .35, 0); rect(-2.6, -(i + 1) * .22, 5.2, .24 + i * .22); fillInk(col('#c8b898', 0, 0), 2.6, PLUM); rect(-2.6, -(i + 1) * .22 - .05, 5.2, .1); X.fillStyle = col(c, 0, 0); X.fill(); } }
function tv(x, y, z, s) { setLayer(z, 0); rect(x - .95 * s, y + .62 * s, 1.9 * s, .5 * s); fillInk(col('#6a4a32'), 2.4, PLUM); rect(x - .85 * s, y - .55 * s, 1.7 * s, 1.1 * s); fillInk('#1e1b26', 3, PLUM); filmPic(x, y, 1.56 * s, .96 * s); lightPool(x, y, z, 2 * s, '150,190,255', .25); }
function filmPic(x, y, w, h) { X.save(); X.translate(x, y); X.scale(w, h); X.beginPath(); X.rect(-.5, -.5, 1, 1); X.clip(); X.fillStyle = '#5a80c4'; X.fillRect(-.5, -.5, 1, 1); X.fillStyle = '#fff'; X.fillRect(-.5, .18, 1, .4);
  X.fillStyle = '#e8c88a'; X.fillRect(-.2, -.1, .4, .3); for (const dx of [-.24, .24]) { X.fillStyle = '#e8c88a'; X.fillRect(dx - .06, -.16, .12, .36); X.beginPath(); X.moveTo(dx - .08, -.16); X.lineTo(dx, -.36); X.lineTo(dx + .08, -.16); X.fillStyle = '#b8483a'; X.fill(); } X.beginPath(); X.moveTo(-.2, -.1); X.lineTo(-.1, -.24); X.lineTo(.1, -.24); X.lineTo(.2, -.1); X.fill();
  X.beginPath(); X.moveTo(-.02, .1); X.lineTo(-.09, .4); X.lineTo(.05, .4); X.closePath(); X.fillStyle = '#f0a83a'; X.fill(); X.beginPath(); X.ellipse(-.02, .06, .03, .055, 0, 0, 2 * PI); X.fillStyle = '#fdf0e6'; X.fill();
  for (let i = 0; i < 24; i++) { X.beginPath(); X.ellipse(-.5 + rnd(i * 3), -.5 + ((rnd(i * 7) + T * .15) % 1), .008, .013, 0, 0, 2 * PI); X.fillStyle = '#fff'; X.fill(); } X.restore(); }
// ---------- Welten ----------
function mCastle(z, sn, roofSnow) { const wall = '#ecc67e', trim = '#fdf4e0', roof = '#b8483a';
  const tower = (x, w, h, r) => { rect(x - w / 2, -h, w, h); fillInk(col(wall), 2.4, PLUM); rect(x - w / 2, -h, w, .9); X.fillStyle = col(trim); X.fill(); for (let i = 0; i < 3; i++) { rect(x - 1, -h + 2.4 + i * 4.2, 2, 2.6); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#5a6a8a'); X.fill(); ink(2, PLUM); }
    X.beginPath(); X.moveTo(x - w / 2 - .6, -h); X.quadraticCurveTo(x - w * .5, -h - r * .7, x, -h - r); X.quadraticCurveTo(x + w * .5, -h - r * .7, x + w / 2 + .6, -h); X.closePath(); fillInk(col(roof), 2.4, PLUM);
    if (roofSnow > 0) { X.globalAlpha = roofSnow; X.beginPath(); X.moveTo(x - w * .36, -h - r * .55); X.quadraticCurveTo(x - w * .25, -h - r * .85, x, -h - r); X.quadraticCurveTo(x + w * .25, -h - r * .85, x + w * .36, -h - r * .55); X.quadraticCurveTo(x, -h - r * .3, x - w * .36, -h - r * .55); X.fillStyle = col('#f6f4ee'); X.fill(); X.globalAlpha = 1; }
    rect(x - .3, -h - r - 2.4, .6, 2.6); fillInk(col(trim), 2, PLUM); };
  setLayer(z + 14); tower(-9, 6, 21, 6); tower(9, 6, 21, 6);
  setLayer(z); rect(-15, -15, 30, 15); fillInk(col(wall), 2.6, PLUM); X.beginPath(); X.moveTo(-16, -15); X.lineTo(-11, -21); X.lineTo(11, -21); X.lineTo(16, -15); X.closePath(); fillInk(col(roof), 2.6, PLUM);
  if (roofSnow > 0) { X.globalAlpha = roofSnow; X.beginPath(); X.moveTo(-13.5, -18); X.lineTo(-11, -21); X.lineTo(11, -21); X.lineTo(13.5, -18); X.quadraticCurveTo(0, -16.6, -13.5, -18); X.fillStyle = col('#f6f4ee'); X.fill(); X.globalAlpha = 1; }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { rect(-13 + i * 3.4, -13 + j * 5.2, 1.7, 3); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#5a6a8a'); X.fill(); ink(1.8, PLUM); }
  rect(-1.4, -4, 2.8, 4); fillInk(col('#6a3e26'), 2.2, PLUM);
  setLayer(z - 8); tower(-17.5, 8, 15, 7); tower(17.5, 8, 15, 7);
  setLayer(z - 10); rect(-30, -2.6, 60, 2.7); fillInk(col('#c8b490'), 2.4, PLUM); X.beginPath(); X.moveTo(-3, -2.6); X.lineTo(3, -2.6); X.lineTo(5.5, .1); X.lineTo(-5.5, .1); X.closePath(); fillInk(col('#e0d0ac'), 2.2, PLUM); for (let i = 1; i < 5; i++) { X.beginPath(); X.moveTo(-3 - i * .5, -2.6 + i * .54); X.lineTo(3 + i * .5, -2.6 + i * .54); X.strokeStyle = PLUM; lw(1.6); X.stroke(); }
  if (sn > 0) { X.globalAlpha = sn; rect(-30, -2.9, 27, .7); X.fillStyle = col('#f6f4ee'); X.fill(); rect(3, -2.9, 27, .7); X.fill(); X.globalAlpha = 1; } }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'castle') { const sn = o.snow ?? 0; sky(); ridge(1800, C3('#7a8274', '#a8b8cc', sn), -60, 50, .0026, 5.3, .3); lawn(600, C3('#8a8266', '#e6ebf0', sn));
    for (let i = 0; i < 16; i++) (sn > .5 ? pine : bareTree)(260, -170 + i * 23 + rnd(i) * 9, 3.4 + rnd(i * 3) * 1.4);
    lawn(150, C3('#8a7e5c', '#eef0f0', sn)); mCastle(130, sn, sn); lawn(104, o.ice ? '#22283a' : C3('#5a7088', '#c8dcea', sn));
    setLayer(60); for (let i = 0; i < 10; i++) { X.beginPath(); const x0 = -24 + i * 5.2; X.moveTo(x0, 1.6 + (i % 3) * 1.4); X.lineTo(x0 + 3, 1.5 + (i % 3) * 1.4); X.strokeStyle = 'rgba(210,225,245,.45)'; lw(3); X.stroke(); }
    lawn(14, C3('#7c6c4a', '#f4f1e6', sn), -60, 60); if (sn < .5) { setLayer(-1, 0); X.beginPath(); for (let i = 0; i < 40; i++) { const x = -4 + i * .2 + rnd(i) * .1; X.moveTo(x, .02); X.lineTo(x + (rnd(i * 3) - .5) * .15, -.14 - rnd(i * 5) * .12); } X.strokeStyle = col('#5a4e34'); X.lineWidth = .025; X.stroke(); } return; }
  if (w === 'forest') { sky(); ridge(4200, '#7a92b0', -200, 220, .0012, 2.1, .5); for (let i = 0; i < 24; i++) pine(900, -700 + i * 60 + rnd(i) * 20, 14 + rnd(i * 3) * 7); ridge(700, '#c8d6e6', -20, 26, .006, 1.3, .2); lawn(400, '#e2e9f1');
    for (let i = 0; i < 12; i++) pine(170, -110 + i * 19 + rnd(i) * 8, 4 + rnd(i * 3) * 2); lawn(100, '#e8eef5'); for (const [x, s] of [[-11, 2.4], [-6.6, 1.7], [7.2, 1.9], [11.5, 2.6]]) pine(34, x, s); lawn(12, '#f1f5fa', -60, 60); return; }
  if (w === 'meadow') { sky(); ridge(1800, '#6a9a7a', -60, 80, .0026, 5.3, .3); lawn(600, '#7ab85a'); for (let i = 0; i < 12; i++) { setLayer(200); const x = -120 + i * 22 + rnd(i) * 9; rect(x - .8, -7, 1.6, 7); X.fillStyle = col('#6a4a32'); X.fill(); ell(x, -10, 6, 5.4); fillInk(col('#4a9a4a'), 2.2, PLUM); } lawn(120, '#86c45e'); lawn(30, '#78ba50'); lawn(12, '#6cb048', -60, 60);
    setLayer(24); for (let i = 0; i < 60; i++) { ell(-14 + i * .47 + rnd(i) * .3, .4 + rnd(i * 3) * 2.4, .12, .1); X.fillStyle = ['#ff6a8a', '#fff', '#ffd84a', '#a88af0'][i % 4]; X.fill(); } return; }
  if (w === 'studio') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#262430'; X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -18, 80, 18); X.fillStyle = col('#5a5a72'); X.fill(); for (let x = -8; x < 9; x += 1.6) { rect(x, -18, .12, 18); X.fillStyle = col('#46465c'); X.fill(); }
    rect(-40, -6.4, 80, .3); fillInk(col('#33313e'), 2, PLUM); for (let i = 0; i < 5; i++) { rect(-3.6 + i * 1.7, -6.1, .7, .6); fillInk(col('#3a3848'), 2, PLUM); ell(-3.25 + i * 1.7, -5.45, .3, .1); X.fillStyle = '#fff2b8'; X.fill(); }
    rect(-1.7, -3.6, 3.4, 3.2); fillInk(col('#7ab0d8'), 3, PLUM); rect(-1.7, -1.5, 3.4, 1.1); X.fillStyle = col('#86b85e'); X.fill(); ell(-.8, -2.9, .5, .2); X.fillStyle = '#fff'; X.fill(); ell(.7, -3.1, .4, .16); X.fill(); floorBoards('#6a5a52', '#54463f'); return; }
  if (w === 'cinema') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#1e1624'; X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -18, 80, 18); X.fillStyle = col('#4a2434'); X.fill(); for (let x = -9; x < 9; x += .7) { rect(x, -18, .3, 18); X.fillStyle = col('#5e2c40'); X.fill(); }
    rect(-2.6, -4.7, 5.2, 3.2); fillInk('#f4f4f4', 4, PLUM); filmPic(0, -3.1, 5.0, 3.0); lightPool(0, -3.1, 8, 5, '200,220,255', .3); floorBoards('#5a2a34', '#48212a');
    for (let r = 0; r < 2; r++) { setLayer(4 - r * 2.4, 0); for (let i = 0; i < 7; i++) { const x = -3 + i * 1.0 + r * .4; X.beginPath(); X.roundRect(x - .4, -.9, .8, .95, .15); fillInk(col('#a8303a'), 2.4, PLUM); } } return; }
  if (w === 'living') { parlor({ wall: '#4a7a72', wall2: '#3e6a63' }); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bs = B('studio'), bc = B('cold'), bk = B('castle'), bl = B('flakes'), bf = B('fish'), bn = B('cinema'), bt = B('today'), bp = B('payoff');
  const tFM = w('Fischmehl'), tStank = w('stank'), tEig = w('Eigentlich'), tSo = w('Sommer'), tMit = w('Mit'), tBl = w('blühenden'), t72 = w('1972'), tErst = w('erst'), tAlso = w('Also'), tUm = w('umgeschrieben'), tDreh = w('Drehbuch'), tAus = w('Aus'), tWin = w('Winter', tAus),
    tBo = w('Böhmerwald'), tTief = w('Tiefer'), t17 = w('17'), tNur = w('Nur'), tKos = w('Kostüme'), tSoK = w('Sommer', tNur), tDerP = w('Der', tNur), tFror = w('fror'), tStr = w('Strumpfhosen'), tMor = w('Moritzburg'), tDort = w('Dort'), tFehl = w('fehlte'), tDerS = w('Der', tFehl + 1.2), tPech = w('pechschwarz'),
    tKun = w('Kunststoff'), tDoch = w('Doch', bl.s), tWeh = w('wehte'), tDav = w('davon'), tFM2 = w('Fischmehl', bf.s), tEs = w('Es', bf.s), tAussah = w('aus', tEs), tAber = w('Aber'), tRoch = w('roch'), tMarkt = w('Fischmarkt'), tGen = w('Genau'), tSchuh = w('Schuh'),
    t74 = w('1974'), tMaerz = w('März'), tUndW = w('Und', tMaerz), tGar = w('gar'), tBaum = w('Baum'), tAll = w('Allein'), tZehn = w('zehnmal'), tNat = w('Natürlich'), tHl = w('Heiligabend'), tVer = w('verschobener'), tMitP = w('Mit', bp.s), tSieht = w('sieht'), tFrohe = w('Frohe');
  KICKS = [[tFM, 14], [tStank, 10], [tSo, 7], [tBl, 6], [t72, 9], [tUm, 9], [tWin, 13], [t17, 12], [tKos, 7], [tFror, 9], [tMor, 7], [tFehl, 11], [tPech, 8], [tKun, 7], [tWeh, 12], [tDav, 9], [tFM2, 15], [tAussah, 7], [tRoch, 12], [tMarkt, 12], [tSchuh, 9], [t74, 8], [tMaerz, 10], [tGar, 10], [tBaum, 7], [tZehn, 9], [tHl, 9], [tVer, 10], [tSieht, 9], [tFrohe, 10]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tFM - .1, b: tFM + .7, amp: 1.5 }, { a: tWin - .1, b: tWin + .5, amp: 1.4 }, { a: tWeh - .1, b: tWeh + .9, amp: 2 }, { a: tFM2 - .1, b: tFM2 + .5, amp: 1.6 }, { a: tMarkt - .1, b: tMarkt + .5, amp: 1.4 }];
  DANGER = [tWeh];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), SUN = () => ({ gold: .3 }), GREY = () => ({ gold: 0, night: .14 }), COLD = () => ({ gold: .05, night: .1 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .45, night: .2 }), EVE = () => ({ gold: .35, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const shiver = i => Math.sin(T * 42 + i) * .018;
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  SHOTS = [
    { s: 0, e: tFM - .12, light: GOLDL, cam: C(0, tFM, -10.4, -9.7, -2), fx: () => { snowfall(120); sparkle(0, -1.6, -2.4, .4, .5, 8); },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); prinz({ x: -.85, face: 1, pose: 'wave' }); prinzess({ x: .85, face: -1, pose: 'idle' }); L1(-1, 'DREI HASELNÜSSE', .56); L2(t, -.2, 'FÜR ASCHENBRÖDEL', .5); } },
    { s: tFM - .12, e: bw.s, light: DAY, cam: C(tFM, bw.s, -10.1, -9.5, 2), fx: () => { flash(tFM - .1, .5); pour(-.75, -1.6, .3, -2.75, tFM - .1); stink(.45, -.4, -2.7, tStank - .3, 1.5, 6); },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); mound(.45, -2.3, 1.7, .55); sack(.25, -2.4, .95, gk(tFM - .12)); crew({ x: -1.0, face: 1, pose: 'hold', item: 'bucket' }); prinzess({ x: 1.2, face: -1, pose: 'shock', expr: 'shock' });
        L1(tFM - .1, 'DER SCHNEE: ZUM TEIL', .48); L2(t, tFM + .05, 'FISCHMEHL!', .7, '#9ae04a'); } },
    { s: bw.s, e: tEig - .05, light: DAY, cam: C(bw.s, tEig, -10, -9.6, -2), fx: () => { snowfall(60); qmarks(0, -2.85, -2.4, bw.s + .1, 3, .42); },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); prinz({ x: -.85, face: 1, pose: 'shock', expr: 'shock' }); prinzess({ x: .85, face: -1, pose: 'shock', expr: 'shock' }); L1(bw.s, 'WEISST DU, WARUM?'); } },
    { s: tEig - .05, e: tMit - .05, light: SUN, cam: C(tEig, tMit, -10.3, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'meadow' }); dimSun(1.0, -3.2, -2.1, .34, 0); regie({ x: -1.05, face: 1, pose: 'point' }); filmCam(.0, -2.3, .95); prinzess({ x: 1.0, face: -1, pose: 'wave' }); L1(tEig - .05, 'EIGENTLICH GEPLANT:'); L2(t, tSo, 'EIN SOMMERFILM', .56); } },
    { s: tMit - .05, e: bs.s, light: SUN, cam: C(tMit, bs.s, -10, -9.5, -2), fx: () => { flowers(T - tMit); sparkle(0, -1.9, -2.4, tBl, .5, 7); },
      draw: t => { bgPass({ w: 'meadow' }); dimSun(-1.0, -3.2, -2.1, .34, 0); prinz({ x: -.75, face: 1, pose: 'cheer', jump: hop(t) }); prinzess({ x: .75, face: -1, pose: 'cheer', jump: hop(t + .3) }); L1(tMit - .05, 'BLÜHENDE WIESEN', .54); L2(t, w('statt'), 'STATT SCHNEE', .54); } },
    { s: bs.s, e: tAlso - .05, light: ROOM, cam: C(bs.s, tAlso, -10.4, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'studio' }); spot(-1.5, -1.6, .8, 1); regie({ x: -.95, face: 1, pose: t > tErst ? 'shock' : 'point', expr: t > tErst ? 'shock' : 'grin', item: t > tErst ? null : 'mega' }); filmCam(1.0, -2.4, .95, -1); bigCal(.35, -2.95, -2.3, .85, '1972', 'WINTER', gk(t72 - .15), '#2f6fd0');
        L1(bs.s, 'DDR-FILMSTUDIO'); L2(t, tErst, t > t72 - .1 ? 'ERST IM WINTER FREI' : 'IM SOMMER VOLL', .46, '#ff9a4a'); } },
    { s: tAlso - .05, e: tAus - .05, light: ROOM, cam: C(tAlso, tAus, -10.1, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'studio' }); scriptSheet(.45, -2.35, -2.3, .92, gk(tAlso - .1), tDreh + .3, tUm - .2); regie({ x: -1.0, face: 1, pose: 'hold', item: 'quill', expr: 'worried' }); L1(tAlso - .05, 'IN WENIGEN TAGEN'); L2(t, tUm, 'UMGESCHRIEBEN!', .56); } },
    { s: tAus - .05, e: tWin - .05, light: SUN, cam: C(tAus, tWin + .5, -10.1, -9.8, 1), fx: () => { flowers(2); },
      draw: t => { bgPass({ w: 'meadow' }); prinz({ x: -.75, face: 1, pose: 'idle' }); prinzess({ x: .75, face: -1, pose: 'idle' }); L1(tAus - .05, 'AUS SOMMER', .6); } },
    { s: tWin - .05, e: bc.s, xf: false, light: COLD, cam: C(tAus, tWin + .5, -10.1, -9.8, 1), fx: () => { snowfall(220); flash(tWin - .05, .9); },
      draw: t => { bgPass({ w: 'forest' }); prinz({ x: -.75, face: 1, pose: 'shock', expr: 'shock' }); prinzess({ x: .75, face: -1, pose: 'shock', expr: 'shock' }); L1(tAus - .05, 'AUS SOMMER', .6); L2(t, tWin, 'WIRD WINTER!', .6, '#8ad8ff'); } },
    { s: bc.s, e: tTief - .05, light: COLD, cam: C(bc.s, tTief, -10.4, -9.7, -2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'forest' }); regie({ x: -1.05, face: 1, pose: 'point' }); filmCam(-.05, -2.4, .95); prinz({ x: 1.0, face: -1, pose: 'wave' }); L1(bc.s, 'IM BÖHMERWALD:', .54); L2(t, tBo + .3, 'SCHNEE OHNE ENDE', .5, '#8ad8ff'); } },
    { s: tTief - .05, e: tNur - .05, light: () => ({ gold: 0, night: .3 }), cam: C(tTief, tNur, -10.1, -9.5, 2), fx: () => { snowfall(280); },
      draw: t => { bgPass({ w: 'forest' }); prinz({ x: -.95 + shiver(0), face: 1, pose: 'shock', expr: 'worried', y: .3 }); prinzess({ x: 1.05 + shiver(2), face: -1, pose: 'shock', expr: 'worried', y: .3 }); setLayer(-2.8, 0); X.beginPath(); X.moveTo(-4, 2); X.lineTo(-4, -.5); for (let i = 0; i < 9; i++) X.quadraticCurveTo(-3.55 + i * .9, -.72 - (i % 2) * .1, -3.1 + i * .9, -.5); X.lineTo(5, 2); X.closePath(); fillInk(col('#f1f5fa'), 2.6, PLUM); thermo(.05, -2.2, -2.2, .85, gk(tTief), clamp((t - tTief) / (t17 - tTief + .3), 0, 1));
        L1(tTief - .05, 'TIEFER SCHNEE', .56); L2(t, t17, 'MINUS 17 GRAD', .58, '#8ad8ff'); } },
    { s: tNur - .05, e: tDerP - .05, light: COLD, cam: C(tNur, tDerP, -10.1, -9.6, -2), fx: () => { snowfall(140); },
      draw: t => { bgPass({ w: 'forest' }); prinz({ x: -.75 + shiver(0), face: 1, pose: 'shock', expr: 'worried' }); prinzess({ x: .8 + shiver(2), face: -1, pose: 'shock', expr: 'worried' }); thought(.1, -2.95, -2.2, tSoK - .1, .95, () => { ell(0, 0, .2, .2); X.fillStyle = '#ffd040'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + T * .6; X.beginPath(); X.moveTo(Math.cos(a) * .25, Math.sin(a) * .25); X.lineTo(Math.cos(a) * .35, Math.sin(a) * .35); X.strokeStyle = '#f0a020'; X.lineWidth = .045; X.stroke(); } });
        L1(tNur - .05, 'DIE KOSTÜME?', .56); L2(t, tSoK, 'FÜR DEN SOMMER!', .54); } },
    { s: tDerP - .05, e: bk.s, light: COLD, cam: t => keys(t, [{ t: tDerP, x: 0, y: -1.5, z: -9.95, hy: 250, roll: 2 }, { t: bk.s, x: 0, y: -1.4, z: -8.7, hy: 250, roll: 3 }]), fx: () => { snowfall(200); setLayer(-2.7, 0); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(s * (.35 + i * .1), -.75); X.quadraticCurveTo(s * (.42 + i * .1), -.55, s * (.35 + i * .1), -.3); X.strokeStyle = `rgba(140,215,255,${.5 + .5 * Math.sin(T * 14 + i)})`; X.lineWidth = .035; X.stroke(); } },
      draw: t => { bgPass({ w: 'forest' }); prinz({ x: shiver(0) * 1.6, face: 1, pose: 'shock', expr: 'worried' }); label(0, -3.95, -2.5, tDerP - .05, 'DER PRINZ FRIERT IN', .36, '#ffffff'); if (t > tStr - .2) stampText(0, -3.4, -2.5, tStr - .2, 'STRUMPFHOSEN', .42, '#bff0dc'); } },
    { s: bk.s, e: tDort - .05, light: GREY, cam: C(bk.s, tDort, -10.5, -9.8, -2), fx: () => {},
      draw: t => { bgPass({ w: 'castle', snow: 0 }); regie({ x: -1.05, face: 1, pose: 'point' }); prinzess({ x: 1.05, face: -1, pose: 'idle' }); L1(bk.s, 'SACHSEN:', .56); L2(t, tMor, 'SCHLOSS MORITZBURG', .48); } },
    { s: tDort - .05, e: tDerS - .05, light: GREY, cam: C(tDort, tDerS, -10.1, -9.5, 2), fx: () => { sweat(-.65, -1.8, -2.65, tFehl); },
      draw: t => { bgPass({ w: 'castle', snow: 0 }); regie({ x: -.95, face: 1, pose: 'shock', expr: 'shock', item: null }); filmCam(.1, -2.4, .9); crew({ x: 1.05, face: -1, pose: 'shock', expr: 'shock' }); L1(tDort - .05, 'UND DER SCHNEE?', .54); L2(t, tFehl, 'FEHLT!', .74, '#ff5a4a'); } },
    { s: tDerS - .05, e: bl.s, light: () => ({ gold: 0, night: .28 }), cam: C(tDerS, bl.s, -10.3, -9.8, -2), fx: () => {},
      draw: t => { bgPass({ w: 'castle', snow: 0, ice: 1 }); prinz({ x: -.95, face: 1, pose: 'idle', expr: 'worried' }); prinzess({ x: .95, face: -1, pose: 'idle', expr: 'worried' }); L1(tDerS - .05, 'DER SEE: GEFROREN,', .48); L2(t, tPech, 'ABER SCHWARZ', .56, '#b8c4e0'); } },
    { s: bl.s, e: tDoch - .05, light: DAY, cam: C(bl.s, tDoch, -10.2, -9.6, 2), fx: () => { snowfall(90); pour(-.8, -1.5, .3, -2.75, bl.s + .2, '#ffffff'); },
      draw: t => { bgPass({ w: 'castle', snow: clamp((t - bl.s) / 2, 0, .55) }); crew({ x: -1.05, face: 1, pose: 'hold', item: 'bucket', fillc: '#fff' }); crew({ x: 1.05, face: -1, pose: 'cheer', c: '#3a7a8a', hat: 'cap', seed: 213 }); mound(.2, -2.5, 1.2 * clamp((t - bl.s) / 1.5, 0, 1), .35 * clamp((t - bl.s) / 1.5, 0, 1), '#ffffff'); L1(bl.s, 'VERSUCH NR. 1:', .54); L2(t, tKun, 'KUNSTSTOFF-FLOCKEN', .46, '#8ad8ff'); } },
    { s: tDoch - .05, e: bf.s, light: GREY, cam: C(tDoch, bf.s, -10, -9.6, -3), fx: () => { windFlakes(tDoch + .1); },
      draw: t => { bgPass({ w: 'castle', snow: .5 - clamp((t - tDoch) / 1, 0, .5) }); crew({ x: -.95, face: 1, pose: 'shock', expr: 'shock', lean: 13 + 3 * Math.sin(t * 9) }); regie({ x: .85, face: 1, pose: 'shock', expr: 'shock', item: null, lean: 13 + 3 * Math.sin(t * 9 + 1), hatLift: .25 * clamp((t - tWeh) / .6, 0, 1) }); L1(tDoch - .05, 'DOCH DER WIND…', .54); L2(t, tDav, 'ALLES WEG!', .68, '#ff5a4a'); } },
    { s: bf.s, e: tEs - .05, light: GOLDL, cam: C(bf.s, tEs, -10.1, -9.5, 2), fx: () => { flash(tFM2 - .1, .6, '255,240,190'); sparkle(0, -1.5, -2.7, tFM2, .7, 9); },
      draw: t => { bgPass({ w: 'castle', snow: 0 }); warmGlow(clamp((t - tFM2 + .3) / .4, 0, 1), .5, .6); sack(0, -2.4, 1.35, gk(tFM2 - .15)); crew({ x: -1.15, face: 1, pose: t > tFM2 ? 'cheer' : 'point' }); regie({ x: 1.15, face: -1, pose: t > tFM2 ? 'cheer' : 'idle', item: null, expr: t > tFM2 ? 'grin' : 'worried' }); L1(bf.s, 'DIE RETTUNG:', .56); L2(t, tFM2, 'FISCHMEHL!', .7, '#9ae04a'); } },
    { s: tEs - .05, e: tAber - .05, light: DAY, cam: C(tEs, tAber, -10.3, -9.7, -2), fx: () => { pour(-.85, -1.5, .4, -2.75, tEs); sparkle(.2, -1.4, -2.4, tAussah, .5, 6); },
      draw: t => { bgPass({ w: 'castle', snow: clamp((t - tEs) / 1.1, 0, 1) }); crew({ x: -1.05, face: 1, pose: 'hold', item: 'bucket' }); filmCam(.15, -2.4, .9); regie({ x: 1.1, face: -1, pose: 'cheer', item: null }); L1(tEs - .05, 'BLEIBT LIEGEN &', .52); L2(t, tAussah, 'SIEHT AUS WIE SCHNEE', .44, '#8ad8ff'); } },
    { s: tAber - .05, e: tGen - .05, light: () => ({ gold: .3, night: .1 }), cam: C(tAber, tGen, -10.1, -9.5, 3), fx: () => { stink(0, -.3, -2.75, tRoch - .3, 2.8, 9); if (T > tMarkt - .15) for (let i = 0; i < 5; i++) { const k = gk(tMarkt - .15 + i * .07); fish(-1.15 + i * .575, -2.85 - (i % 2) * .4 + Math.sin(T * 3 + i) * .06, -2.2, .5 * k, Math.sin(T * 5 + i * 2) * .25, ['#7aa8c8', '#e08a6a', '#8ac08a'][i % 3]); } },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); const a = prinz({ x: -.95, face: 1, pose: 'shock', expr: 'shock' }), b = prinzess({ x: .95, face: -1, pose: 'shock', expr: 'shock' }), c = regie({ x: 0, face: 1, pose: 'idle', expr: 'worried', item: null, z: -2.4 }); if (t > tRoch) { peg(c); peg(a); peg(b); }
        L1(tAber - .05, 'ABER DER GERUCH…', .5); L2(t, tMarkt, 'WIE EIN FISCHMARKT', .48, '#9ae04a'); } },
    { s: tGen - .05, e: bn.s, light: EVE, cam: C(tGen, bn.s, -10.3, -9.6, -2), fx: () => { snowfall(110); sparkle(.12, -.55, -2.9, tGen + .8, .45, 8); },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); stairs(-2.2, '#f6f0de'); const u = clamp((t - tGen) / 2.2, 0, 1); prinz({ x: -.9, y: -.5, z: -1.7, face: 1, pose: 'point', expr: 'shock' }); prinzess({ x: .75 + u * .35, y: 0, z: -2.65, face: 1, pose: 'cheer', walk: t * 11, lean: 6 }); shoe(.02, -.66, -2.5, 1.0); stink(.0, -.95, -2.55, tSchuh - .6, .5, 3);
        L1(tGen - .05, 'GENAU HIER VERLIERT SIE', .42); L2(t, tSchuh, 'IHREN SCHUH', .58); } },
    { s: bn.s, e: tUndW - .05, light: () => ({ gold: .2, night: .25 }), cam: C(bn.s, tUndW, -10.4, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'cinema' }); mk(mutterD())({ x: -1.0, face: 1, pose: t > tMaerz ? 'shock' : 'cheer', expr: t > tMaerz ? 'shock' : 'grin' }); bigCal(.75, -2.0, -2.3, .85, t > tMaerz - .1 ? 'MÄRZ' : '1974', t > tMaerz - .1 ? '1974' : 'KINOSTART', gk(t > tMaerz - .1 ? tMaerz - .1 : bn.s + .1), t > tMaerz - .1 ? '#3a8a4a' : '#c8282e'); L1(bn.s, 'DDR-KINOSTART:', .54); L2(t, tMaerz, 'IM MÄRZ?!', .7, '#ff9a4a'); } },
    { s: tUndW - .05, e: bt.s, light: () => ({ gold: .2, night: .25 }), cam: C(tUndW, bt.s, -10.1, -9.5, -2), fx: () => { cross(0, -1.9, -2.15, .5, clamp((T - tGar) / .4, 0, 1)); },
      draw: t => { bgPass({ w: 'cinema' }); xmasTree(0, -2.3, .85); prinz({ x: -1.1, face: 1, pose: t > tGar ? 'shock' : 'point', expr: t > tGar ? 'shock' : 'neutral' }); prinzess({ x: 1.1, face: -1, pose: t > tGar ? 'shock' : 'idle', expr: t > tGar ? 'shock' : 'neutral' }); L1(tUndW - .05, 'WEIHNACHTEN?', .58); L2(t, tGar, 'KOMMT NICHT VOR!', .52, '#ff5a4a'); } },
    { s: bt.s, e: tAll - .05, light: ROOM, cam: C(bt.s, tAll, -10.4, -9.7, 2), fx: () => { sparkle(1.0, -1.8, -2.2, tBaum, .5, 8); },
      draw: t => { bgPass({ w: 'living' }); tv(-.1, -2.05, 1, 1.05); xmasTree(1.05, -2.0, .95); person(Object.assign(vater({ x: -1.15, z: -2.6 }), { face: 1, pose: 'cheer' })); person(kind({ x: -.3, z: -2.8, face: 1, pose: 'cheer', jump: hop(t) })); L1(bt.s, 'TROTZDEM KULT', .56); L2(t, tBaum, 'WIE DER BAUM!', .56, '#9ae04a'); } },
    { s: tAll - .05, e: bp.s, light: ROOM, cam: C(tAll, bp.s, -10.2, -9.5, -2), fx: () => { snowfall(40); },
      draw: t => { bgPass({ w: 'living' }); tv(0, -2.25, 1, 1.2); person(mutter({ x: -1.1, z: -2.6, face: 1, pose: 'point' })); person(vater({ x: 1.1, z: -2.6, face: -1, pose: t > tHl ? 'cheer' : 'idle' })); person(kind({ x: 0, z: -2.8, face: 1, pose: 'cheer', jump: hop(t) })); L1(tAll - .05, 'ÜBER 10-MAL IM TV', .5); L2(t, tNat + .3, 'AUCH AN HEILIGABEND', .46); } },
    { s: bp.s, e: tMitP - .05, light: SUN, cam: C(bp.s, tMitP, -10.4, -9.7, 2), fx: () => { flowers(2); snowfall(130); },
      draw: t => { bgPass({ w: 'meadow' }); dimSun(0, -3.1, -2.1, .4, 0); prinz({ x: -.95, face: 1, pose: t > tVer ? 'shock' : 'wave', expr: t > tVer ? 'shock' : 'grin' }); prinzess({ x: .95, face: -1, pose: 'wave' }); L1(bp.s, 'DAS WINTERMÄRCHEN IST EIN', .4); L2(t, tVer, 'SOMMERFILM!', .66); } },
    { s: tMitP - .05, e: 9999, light: EVE, cam: C(tMitP, tMitP + 4.5, -10.3, -9.6, -2), fx: () => { snowfall(120); stink(0, -.3, -2.8, tSieht - .3, 2.8, 8); },
      draw: t => { bgPass({ w: 'castle', snow: 1 }); sack(.05, -2.2, .7); const a = prinz({ x: -.85, face: 1, pose: t > tFrohe ? 'wave' : 'idle' }), b = prinzess({ x: .85, face: -1, pose: t > tFrohe ? 'cheer' : 'idle' }); if (t > tSieht - .1) { peg(a); peg(b); }
        if (t < tFrohe - .1) { L1(tMitP - .05, 'SCHNEE: BITTE NUR', .5); L2(t, tSieht - .3, 'ANSCHAUEN!', .66, '#9ae04a'); } else { L1(tFrohe - .1, 'FROHE', .64); L2(t, tFrohe + .15, 'WEIHNACHTEN!', .6); } } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
function mutterD() { return mutter({}); }
build();
window.render = render;
