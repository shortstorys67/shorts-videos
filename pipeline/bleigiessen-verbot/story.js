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
// Bleigießen – Silvester-Orakel aus Gift. Generische Familie, Römer, Labor-Tester, Prüfer. Keine realen Personen/Marken.
const C3 = (a, b, t) => mix3(hx(a), hx(b), clamp(t, 0, 1));
// ---------- Hüte ----------
const _hatB = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .2 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; ell(Math.cos(a) * .48 * hw, top + .2 * HH + Math.sin(a) * .28 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'goggles') { X.beginPath(); X.ellipse(0, top + .16 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.fillStyle = col('#6a4a32', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .14 * HH, hw, .07 * HH); X.fillStyle = '#2a2a3a'; X.fill(); for (const s of [-1, 1]) { ell(s * .19 * hw, top + .17 * HH, .14 * hw, .1 * HH); X.fillStyle = 'rgba(170,230,255,.9)'; X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'legio') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top - .2 * HH, .36 * hw, .14 * HH, 0, PI, 2 * PI); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatB(t, hy, HH, hw, f, lift);
};
// ---------- Figuren ----------
const roemer = o => Object.assign({ c: '#f2ece0', hat: 'laurel', belt: '#c8282e', shoe: '#7a4e2e', seed: 301, h: 1.78, expr: 'grin' }, o);
const legio = o => Object.assign({ c: '#a8323a', hat: 'legio', belt: '#c8a040', shoe: '#5a3a22', seed: 303, h: 1.8, expr: 'neutral' }, o);
const tester = o => Object.assign({ c: '#f4f4f6', hat: 'goggles', belt: null, shoe: '#2a2230', seed: 307, h: 1.74, expr: 'neutral' }, o);
const pruefer = o => Object.assign({ c: '#2f4f8a', hat: 'cap', belt: '#1e1b22', shoe: '#111', seed: 311, h: 1.78, expr: 'neutral', item: 'clip' }, o);
const verk = o => Object.assign({ c: '#3a8a6a', hat: 'hair', belt: null, shoe: '#2a2230', seed: 313, h: 1.7, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function candle(x, y, z, s, c = '#f4ead6', lit = 1) { setLayer(z, 0); rect(x - .07 * s, y - .34 * s, .14 * s, .34 * s); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  rect(x - .12 * s, y - .02 * s, .24 * s, .04 * s); X.fillStyle = '#b8a070'; X.fill(); X.stroke();
  if (lit) { const fl = Math.sin(T * 17) * .012 * s; X.beginPath(); X.moveTo(x - .04 * s, y - .36 * s); X.quadraticCurveTo(x - .05 * s, y - .46 * s, x + fl, y - .58 * s); X.quadraticCurveTo(x + .05 * s, y - .46 * s, x + .04 * s, y - .36 * s); X.closePath(); X.fillStyle = '#ffb030'; X.fill();
    ell(x, y - .42 * s, .02 * s, .045 * s); X.fillStyle = '#fff4b0'; X.fill(); lightPool(x, y - .45 * s, z, .9 * s, '255,180,80', .5); } }
function spoon(x, y, z, s, melt = 0, hx0 = -.62) { setLayer(z, 0); X.beginPath(); X.moveTo(x + hx0 * s, y + .3 * s); X.lineTo(x - .12 * s, y); X.strokeStyle = PLUM; X.lineWidth = .07 * s; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#c9ccd6'; X.lineWidth = .045 * s; X.stroke();
  X.beginPath(); X.ellipse(x, y, .16 * s, .07 * s, 0, 0, PI); X.closePath(); X.fillStyle = '#b8bcc8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  if (melt > 0) { ell(x, y + .005 * s, .12 * s * Math.min(1, melt * 1.3), .035 * s); X.fillStyle = melt > .6 ? '#ffd890' : '#9aa0ae'; X.fill(); lightPool(x, y, z, .5 * s, '255,190,110', .45 * melt); } }
function bowl(x, y, z, s) { setLayer(z, 0); ell(x, y - .2 * s, .42 * s, .09 * s); X.fillStyle = '#6ab0e0'; X.fill(); X.beginPath(); X.moveTo(x - .44 * s, y - .2 * s); X.quadraticCurveTo(x - .4 * s, y, x, y); X.quadraticCurveTo(x + .4 * s, y, x + .44 * s, y - .2 * s);
  X.ellipse(x, y - .2 * s, .44 * s, .1 * s, 0, 0, PI, true); X.closePath(); X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); ell(x, y - .2 * s, .44 * s, .1 * s); X.stroke(); }
function leadFig(x, y, z, s, k = 1, seed = 3, c = '#aeb4c2') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.beginPath();
  for (let i = 0; i <= 18; i++) { const a = i / 18 * 2 * PI, r = (.32 + .22 * rnd(i % 18 + seed * 19)) * (i % 3 === 0 ? 1.35 : 1); X.lineTo(Math.cos(a) * r, Math.sin(a) * r * .8); } X.closePath();
  X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.lineJoin = 'round'; X.stroke(); for (let i = 0; i < 3; i++) { ell(-.12 + i * .12, -.1 + rnd(i + seed) * .1, .05, .025, .4); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); } X.restore(); }
function fumes(x, y, z, t0, w = .6, n = 5, a0 = 1) { if (T < t0) return; const a = clamp((T - t0) / .5, 0, 1) * a0; setLayer(z, 0); X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const xx = x + (n > 1 ? (i / (n - 1) - .5) : 0) * w, u = (T * .4 + rnd(i * 7)) % 1, yy = y - u * 1.3; X.beginPath(); for (let k = 0; k <= 12; k++) { const py = yy - k * .07, px = xx + Math.sin(k * .8 + T * 4 + i) * .08; k ? X.lineTo(px, py) : X.moveTo(px, py); }
    X.strokeStyle = `rgba(30,50,20,${.5 * a * Math.sin(PI * u)})`; X.lineWidth = .12; X.stroke(); X.strokeStyle = `rgba(150,215,70,${.95 * a * Math.sin(PI * u)})`; X.lineWidth = .07; X.stroke(); } }
function skull(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .05;
  ell(0, -.08, .38, .34); X.fillStyle = '#f4f2ea'; X.fill(); X.stroke(); rect(-.2, .15, .4, .2); X.fill(); X.stroke(); for (const sx of [-.14, .14]) { ell(sx, -.06, .1, .11); X.fillStyle = PLUM; X.fill(); } X.beginPath(); X.moveTo(0, .04); X.lineTo(-.05, .12); X.lineTo(.05, .12); X.closePath(); X.fill();
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(-.55, sg * .5 + .1); X.lineTo(.55, -sg * .5 + .1); X.strokeStyle = PLUM; X.lineWidth = .16; X.stroke(); X.strokeStyle = '#f4f2ea'; X.lineWidth = .1; X.stroke(); } X.restore(); }
function heartS(x, y, s, c = '#e8344a') { X.beginPath(); X.moveTo(x, y + .3 * s); X.bezierCurveTo(x - .5 * s, y - .05 * s, x - .3 * s, y - .45 * s, x, y - .18 * s); X.bezierCurveTo(x + .3 * s, y - .45 * s, x + .5 * s, y - .05 * s, x, y + .3 * s); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
function flowerS(x, y, s) { for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 + .3; ell(x + Math.cos(a) * .14 * s, y + Math.sin(a) * .14 * s, .1 * s, .1 * s); X.fillStyle = '#ff7aa8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } ell(x, y, .08 * s, .08 * s); X.fillStyle = '#ffd84a'; X.fill(); X.stroke(); }
function thermo(x, y, z, s, k, u) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .05; rect(-.36, -.95, .72, 1.95); X.fillStyle = '#fbf7ee'; X.fill(); X.stroke();
  rect(-.09, -.8, .18, 1.3); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(0, .66, .2, .2); X.fillStyle = '#e8402a'; X.fill(); X.stroke(); const hh = lerp(.22, 1.05, u); rect(-.055, .5 - hh, .11, hh + .1); X.fill(); for (let i = 0; i < 6; i++) { rect(.13, -.7 + i * .2, .12, .025); X.fillStyle = PLUM; X.fill(); } X.restore(); }
function clockF(x, y, z, s, k = 1, mid = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); ell(0, 0, .5, .5); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; rect(Math.sin(a) * .4 - .015, -Math.cos(a) * .4 - .015, .03, .03); X.fillStyle = PLUM; X.fill(); }
  const am = lerp(-.5, 0, mid), ah = lerp(-.08, 0, mid); X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ah * 2 * PI) * .25, -Math.cos(ah * 2 * PI) * .25); X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(am * 2 * PI) * .38, -Math.cos(am * 2 * PI) * .38); X.lineWidth = .04; X.stroke(); X.restore(); }
function brain(x, y, z, s, k = 1, dmg = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.beginPath();
  for (let i = 0; i <= 14; i++) { const a = PI + i / 14 * PI, r = .5 + .06 * Math.sin(i * 2.7); X.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * .8); } X.quadraticCurveTo(.5, .3, 0, .28); X.quadraticCurveTo(-.5, .3, -.575, 0); X.closePath();
  const cc = C3('#f4a8b8', '#9a8a9a', dmg); X.fillStyle = `rgb(${cc.map(v => v | 0).join(',')})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(0, -.38); X.quadraticCurveTo(.05, -.1, 0, .25); for (const [a, b, c2, d] of [[-.4, -.2, -.15, -.25], [-.35, .05, -.1, .02], [.38, -.2, .14, -.26], [.35, .06, .12, 0]]) { X.moveTo(a, b); X.quadraticCurveTo((a + c2) / 2, b - .1, c2, d); } X.lineWidth = .035; X.stroke();
  if (dmg > 0) for (let i = 0; i < 3; i++) { const u = clamp(dmg * 3 - i, 0, 1); if (u <= 0) continue; X.beginPath(); const bx = -.3 + i * .3; X.moveTo(bx, -.4); for (let j = 1; j <= 4; j++) X.lineTo(bx + (j % 2 ? .08 : -.06), -.4 + j * .16 * u); X.strokeStyle = '#d02a2a'; X.lineWidth = .045; X.stroke(); }
  X.restore(); }
function pctBar(x, y, z, s, k, frac, txt, c = '#8a90a0') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.18, -1.2, .36, 1.2); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); const h = 1.2 * frac; rect(-.18, -h, .36, h); X.fillStyle = c; X.fill(); X.stroke();
  X.font = `800 ${fitSize(txt, .2, .9)}px Poppins`; X.textAlign = 'center'; X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText(txt, 0, -1.3); X.fillStyle = '#ffe14d'; X.fillText(txt, 0, -1.3); X.restore(); X.textAlign = 'left'; }
function plugCable(x, y, z, s, u) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.25, -.3, .5, .6); X.fillStyle = '#f4f2ea'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); for (const sx of [-.08, .08]) { ell(sx, 0, .035, .035); X.fillStyle = PLUM; X.fill(); }
  const px = .32 + u * .9; X.beginPath(); X.moveTo(px + .3, 0); X.bezierCurveTo(px + .8, .1, px + 1, .6, px + 1.6, .5); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#3a3440'; X.lineWidth = .06; X.stroke();
  rect(px, -.16, .32, .32); X.fillStyle = '#3a3440'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); for (const sy of [-.07, .07]) { rect(px - .14 * (1 - u * .0), sy - .015, .14, .03); X.fillStyle = '#c9ccd6'; X.fill(); }
  if (u > .3) { X.strokeStyle = '#ffe14d'; X.lineWidth = .035; for (let i = 0; i < 4; i++) { const a = -1 + i * .6; X.beginPath(); X.moveTo(.3 + Math.cos(a) * .1, Math.sin(a) * .1); X.lineTo(.3 + Math.cos(a) * .25, Math.sin(a) * .25); X.stroke(); } } X.restore(); }
function setBox(x, y, z, s, k = 1, txt = 'BLEI') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); rect(-.3, -.42, .6, .42); X.fillStyle = '#d83a3a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.24, -.36, .48, .14); X.fillStyle = '#ffe14d'; X.fill(); X.font = `800 ${fitSize(txt, .1, .44)}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, 0, -.25); X.fillStyle = '#c9ccd6'; ell(0, -.1, .08, .06); X.fill(); X.restore(); X.textAlign = 'left'; }
function bin(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k); X.beginPath(); X.moveTo(-.4, -1.1); X.lineTo(.4, -1.1); X.lineTo(.34, 0); X.lineTo(-.34, 0); X.closePath(); X.fillStyle = col('#e88a1a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.45, -1.22, .9, .14); X.fillStyle = col('#c86a10', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, -.85); X.lineTo(.2, -.5); X.lineTo(-.2, -.5); X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.stroke(); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('!', 0, -.56);
  X.font = `800 ${fitSize('SONDERMÜLL', .14, .62)}px Poppins`; X.fillStyle = '#fff'; X.fillText('SONDERMÜLL', 0, -.25); X.restore(); X.textAlign = 'left'; }
function waxDrip(x, y, z, s, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 6; i++) { const u = ((T - t0) * 1.3 + i / 6) % 1; ell(x, y + u * .55 * s, .03 * s, .045 * s); X.fillStyle = ['#e8344a', '#3a8ad0', '#f0c030'][i % 3]; X.fill(); } }
function winBursts(x, y, w, h, z) { setLayer(z, 0); X.save(); X.beginPath(); X.rect(x - w / 2, y - h, w, h); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const per = 1.4, tt = T + i * .47, cyc = Math.floor(tt / per), u = (tt % per) / per, cx = x + (rnd(cyc * 3 + i) - .5) * w * .8, cy = y - h * (.45 + .4 * rnd(cyc * 5 + i)), r = u * h * .35, hue = ['255,90,90', '255,220,90', '120,200,255'][(i + cyc) % 3];
    for (let j = 0; j < 12; j++) { const a = j / 12 * 2 * PI; ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * u * .1, .03, .03); X.fillStyle = `rgba(${hue},${1 - u})`; X.fill(); } } X.restore(); }
function scrollS(x, y, z, s, k, l1, l2) { sheet(x, y, z, 2.3 * s, 1.3 * s, k, (w, h) => { X.font = `800 ${fitSize(l1, .3 * s, w * .86)}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#7a3a2a'; X.fillText(l1, 0, -h * .08);
  X.font = `800 ${fitSize(l2, .2 * s, w * .8)}px Poppins`; X.fillStyle = PLUM; X.fillText(l2, 0, h * .25); }); }
// ---------- Welten ----------
const WIN = [2.6, -1.4, 1.4, 1.9];
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'room') { parlor({ wall: o.wall || '#6a4a6e', wall2: o.wall2 || '#5a3e5e' }); winBursts(2.6, -1.4 - .05, 1.3, 1.8, 8); windowAt(-2.6, -1.4, 8, 1.4, 1.9, NIGHT > .3 ? '#1e2a60' : '#bcd3ea'); winBursts(-2.6, -1.45, 1.3, 1.8, 8);
    setLayer(8, 0); for (let i = 0; i < 9; i++) { ell(-3.6 + i * .9, -3.3 + Math.sin(i * 1.3) * .1, .07, .07); X.fillStyle = ['#ffd84a', '#ff6a6a', '#7ad0ff'][i % 3]; X.fill(); }
    X.beginPath(); for (let i = 0; i < 9; i++) X.lineTo(-3.6 + i * .9, -3.3 + Math.sin(i * 1.3) * .1); X.strokeStyle = 'rgba(40,30,40,.7)'; X.lineWidth = .02; X.stroke(); return; }
  if (w === 'rome') { sky(); ridge(1800, '#b89a7a', -60, 60, .0026, 5.3, .3); lawn(600, '#d8c08a'); setLayer(120);
    for (let i = 0; i < 3; i++) { const x = -40 + i * 40; for (let c = 0; c < 6; c++) { rect(x - 13 + c * 5, -16, 2, 16); fillInk(col('#efe6d2'), 2.2, PLUM); } X.beginPath(); X.moveTo(x - 15, -16); X.lineTo(x, -23); X.lineTo(x + 15, -16); X.closePath(); fillInk(col('#e4d8bc'), 2.4, PLUM); rect(x - 15, -17, 30, 1.2); fillInk(col('#d8cab0'), 2, PLUM); }
    lawn(60, '#e2cc98'); for (const [x, s] of [[-14, 3], [16, 3.4]]) { setLayer(40); rect(x - .2, -s * 3, .4, s * 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -s * 3.4, s * .6, s * 1.3); fillInk(col('#3a6a3a'), 2.2, PLUM); }
    lawn(14, '#d6bc86', -60, 60); setLayer(-.5, 0); for (let i = 0; i < 12; i++) { rect(-5 + i * .9, -.02, .85, .05); X.fillStyle = col('#c4a874'); X.fill(); } return; }
  if (w === 'lab') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a46'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#d8e2e8'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += .7) { X.moveTo(x, -16); X.lineTo(x, 0); } for (let y = -16; y < 0; y += .7) { X.moveTo(-40, y); X.lineTo(40, y); } X.strokeStyle = col('#bcc8d0'); lw(2); X.stroke();
    for (const sy of [-3.2, -2.2]) { rect(-4.5, sy, 9, .1); fillInk(col('#8a9aa8'), 2, PLUM); for (let i = 0; i < 8; i++) { const fx0 = -4 + i * 1.1; ell(fx0, sy - .2, .15, .17); X.fillStyle = col(['#7af0c8', '#f0a8e0', '#a8d0ff', '#ffe08a'][i % 4]); X.fill(); ink(1.8, PLUM); rect(fx0 - .04, sy - .5, .08, .15); X.fillStyle = col('#e8f0f4'); X.fill(); ink(1.6, PLUM); } }
    floorBoards('#8a98a6', '#76848f'); return; }
  if (w === 'shop') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a3446'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#e8dcc4'); X.fill();
    rect(-40, -4.4, 80, .5); X.fillStyle = col('#d83a3a'); X.fill(); const k = o.empty ?? 0;
    for (const sy of [-3.0, -2.0, -1.0]) { rect(-4.6, sy, 9.2, .12); fillInk(col('#8a6a4a'), 2, PLUM); for (let i = 0; i < 12; i++) { const vis = rnd(i * 7 + sy * 3) > k; if (vis) setBox(-4.2 + i * .76, sy, 8, 1.1, 1, 'BLEI'); } }
    floorBoards('#a8a0a0', '#908888'); return; }
  if (w === 'street') { street(); setLayer(14, 0); for (let i = 0; i < 6; i++) { ell(-6 + i * 2.4, -3.4, .1, .1); X.fillStyle = '#ffd27a'; X.fill(); } return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bh = B('how'), bm = B('meaning'), bt = B('test'), bd = B('danger'), bb = B('ban'), bto = B('today'), bp = B('payoff');
  const tGift = w('Gift'), tUm = w('Um'), tZuk = w('Zukunft'), tBl = w('Bleigießen'), tVerb = w('verboten'), tDer = w('Der', bw.s), tRoem = w('Römer'), tSein = w('Sein'), tMoly = w('Molybdomantie'), tNach = w('Nach'),
    tPrin = w('Prinzip'), tSchm = w('schmilzt'), t330 = w('330'), tEin = w('Ein', bh.s), tKerze = w('Kerze'), tDann = w('Dann'), tZischt = w('zischt'), tWasser = w('Wasser'), tFormen = w('Formen'),
    tUnd = w('Und', bm.s), tBlume = w('Blume'), tHerz = w('Herz'), tGanze = w('Ganze'), tMitt = w('Mitternacht'),
    tDoch = w('Doch', bt.s), t2012 = w('2012'), tDie = w('Die', bt.s), t71 = w('71'), tDazu = w('Dazu'), tAnt = w('Antimon'), tArs = w('Arsen'),
    tBeim = w('Beim'), tDaem = w('Dämpfe'), tBlei2 = w('Blei', bd.s + 2), tFing = w('Fingern'), tKind = w('Kinder', bd.s), tMund = w('Mund'), tDabei = w('Dabei', bd.s), tNerv = w('Nervensystem'),
    t2018 = w('2018'), tSteck = w('Stecker'), tSeit = w('Seitdem'), t03 = w('03'), tSets = w('Sets'), tVersch = w('verschwanden'), tReg = w('Regalen'),
    tHeute = w('Heute'), tWachs = w('Wachs'), tZinn = w('Zinn'), tUndA = w('Und', bto.s), tSonder = w('Sondermüll'),
    tJ2 = w('Jahrhundertelang', bp.s), tNeue = w('neue', bp.s), tDabeiP = w('Dabei', bp.s), tVorh = w('Vorhersage'), tKrank = w('krank'), tGuten = w('Guten');
  KICKS = [[tGift, 14], [tZuk, 8], [tVerb, 12], [tRoem, 8], [tMoly, 10], [t330, 9], [tKerze, 7], [tZischt, 14], [tFormen, 8], [tBlume, 7], [tHerz, 7], [tMitt, 9], [t2012, 9], [t71, 14], [tAnt, 8], [tArs, 13],
    [tDaem, 10], [tFing, 8], [tMund, 12], [tNerv, 13], [t2018, 10], [tSteck, 14], [t03, 10], [tVersch, 11], [tWachs, 7], [tZinn, 7], [tSonder, 10], [tVorh, 8], [tKrank, 15], [tGuten, 10]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tGift - .1, b: tGift + .7, amp: 1.5 }, { a: tZischt - .1, b: tZischt + .6, amp: 1.6 }, { a: t71 - .1, b: t71 + .5, amp: 1.4 }, { a: tArs - .1, b: tArs + .6, amp: 1.5 }, { a: tSteck - .1, b: tSteck + .6, amp: 1.8 }, { a: tKrank - .1, b: tKrank + .7, amp: 1.7 }];
  DANGER = [tGift, tArs, tMund, tKrank];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const ROOM = () => ({ gold: .5, night: .25 }), NIGHTL = () => ({ gold: .2, night: .6 }), SUN = () => ({ gold: .45 }), LAB = () => ({ gold: .05 }), SHOP = () => ({ gold: .15 }), EVIL = () => ({ gold: .1, night: .45 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const TBZ = -3.0; // Tisch vor den Figuren
  const famTable = (melt, lit = 1) => { table(0, TBZ, 2.6, '#7a4e2e'); candle(-.1, -.82, TBZ - .02, 1.0, '#f4ead6', lit); bowl(.75, -.82, TBZ - .02, .9); if (melt !== null) spoon(-.1, -1.45, TBZ - .03, 1.4, melt); };
  SHOTS = [
    // hook
    { s: 0, e: tGift - .12, light: ROOM, cam: C(0, tGift, -10.4, -9.7, -2), fx: () => { sparkle(-.1, -2.0, -3.1, .3, .4, 7); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.08, face: 1, pose: 'hold' }); P(mutter, { x: 1.05, face: -1, pose: 'cheer' }); P(kind, { x: .35, z: -2.75, face: -1, pose: 'cheer', jump: hop(t) }); famTable(clamp(t / 1.5, 0, 1));
        L1(-1, 'SILVESTER', .6); L2(t, .5, 'BLEIGIESSEN!', .62); } },
    { s: tGift - .12, e: bw.s, light: EVIL, cam: C(tGift, bw.s, -10.1, -9.5, 2), fx: () => { flash(tGift - .1, .5, '160,255,120'); fumes(-.1, -1.7, -3.1, tGift - .1, .8, 6); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.08, face: 1, pose: 'hold', expr: 'worried' }); P(mutter, { x: 1.05, face: -1, pose: 'shock', expr: 'shock' }); P(kind, { x: .35, z: -2.75, face: -1, pose: 'shock', expr: 'shock' }); famTable(1); skull(0, -2.75, -3.1, .55, gk(tGift - .05));
        L1(tGift - .1, 'GESCHMOLZENES GIFT', .46); L2(t, tUm, 'FÜR DIE ZUKUNFT?', .5, '#9ae04a'); } },
    // why
    { s: bw.s, e: tDer - .05, light: ROOM, cam: C(bw.s, tDer, -10, -9.6, -2), fx: () => { qmarks(-.6, -2.4, -2.4, bw.s + .1, 3, .38); },
      draw: t => { bgPass({ w: 'room' }); P(mutter, { x: -1.05, face: 1, pose: 'shock', expr: 'shock' }); P(kind, { x: -.35, z: -2.75, face: 1, pose: 'shock', expr: 'shock' }); banSign(.95, -3.1, -2.4, .75, gk(tVerb - .2));
        L1(bw.s, 'WEISST DU, WARUM?'); L2(t, tVerb, 'HEUTE VERBOTEN!', .52, '#ff5a4a'); } },
    { s: tDer - .05, e: tSein - .05, light: SUN, cam: C(tDer, tSein, -10.3, -9.6, 2), fx: () => { fumes(0, -1.3, -3.0, tRoem, .4, 3, .6); },
      draw: t => { bgPass({ w: 'rome' }); P(roemer, { x: -1.0, face: 1, pose: 'point' }); P(legio, { x: 1.05, face: -1, pose: t > tRoem ? 'shock' : 'idle', expr: t > tRoem ? 'shock' : 'neutral' }); flames(0, -.05, -3.0, .5, 1); bowl(0, -.5, -3.05, 1.0); setLayer(-3.05, 0); for (const dx of [-.4, .4]) { rect(dx - .03, -.5, .06, .5); X.fillStyle = '#3a3440'; X.fill(); }
        L1(tDer - .05, 'URALTER BRAUCH', .54); L2(t, tRoem, 'SCHON DIE RÖMER?', .5); } },
    { s: tSein - .05, e: bh.s, light: SUN, cam: C(tSein, bh.s, -10.1, -9.5, -2), fx: () => { sparkle(0, -2.7, -2.3, tMoly, .5, 7); },
      draw: t => { bgPass({ w: 'rome' }); P(roemer, { x: -1.15, face: 1, pose: 'cheer' }); P(roemer, { x: 1.15, face: -1, pose: 'point', seed: 305, c: '#e8dcc8' }); scrollS(0, -2.6, -2.3, .95, gk(tSein), 'MOLYBDOMANTIE', t > tNach ? 'MOLYBDOS = BLEI' : '');
        L1(tSein - .05, 'DER FACHNAME:', .54); if (t > tNach) L2(t, tNach + .3, 'GRIECHISCH: BLEI', .5); } },
    // how
    { s: bh.s, e: tEin - .05, light: ROOM, cam: C(bh.s, tEin, -10.4, -9.7, 2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: 'point' }); P(kind, { x: 1.05, z: -2.75, face: -1, pose: 'idle' }); thermo(.05, -2.45, -2.3, .85, gk(bh.s + .2), clamp((t - tSchm) / (t330 - tSchm + .4), 0, 1));
        L1(bh.s, 'BLEI SCHMILZT BEI', .52); L2(t, t330, 'RUND 330 GRAD', .56, '#ff9a4a'); } },
    { s: tEin - .05, e: tDann - .05, light: ROOM, cam: C(tEin, tDann, -10.1, -9.5, -2), fx: () => { sparkle(-.1, -1.7, -3.1, tKerze, .4, 6); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.08, face: 1, pose: 'hold' }); P(kind, { x: 1.0, z: -2.75, face: -1, pose: 'cheer', jump: hop(t) }); famTable(clamp((t - tEin) / 1.6, 0, 1));
        L1(tEin - .05, 'EIN LÖFFEL', .58); L2(t, tKerze, 'ÜBER DER KERZE', .54); } },
    { s: tDann - .05, e: bm.s, light: ROOM, cam: C(tDann, bm.s, -10.3, -9.6, 2), fx: () => { flash(tZischt - .05, .5); puff(.75, TBZ - .05, tZischt, .25, -1.0); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.08, face: 1, pose: 'hold' }); P(mutter, { x: 1.1, face: -1, pose: t > tZischt ? 'shock' : 'idle', expr: t > tZischt ? 'shock' : 'grin' }); table(0, TBZ, 2.6, '#7a4e2e'); candle(-.1, -.82, TBZ - .02, 1.0); bowl(.75, -.82, TBZ - .02, .9);
        const u = clamp((t - tDann) / (tZischt - tDann), 0, 1); spoon(lerp(-.1, .6, u), lerp(-1.45, -1.3, u), TBZ - .03, 1.4, 1 - (t > tZischt ? 1 : 0)); if (t > tZischt) leadFig(.75, lerp(-1.0, -2.2, gk(tFormen - .3)), TBZ - .05, .55, gk(tFormen - .4), 4);
        L1(tDann - .05, 'ZISCH!', .7); L2(t, tFormen, 'WILDE FORMEN', .56); } },
    // meaning
    { s: bm.s, e: tGanze - .05, light: ROOM, cam: C(bm.s, tGanze, -10.4, -9.7, -2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); P(mutter, { x: -1.05, face: 1, pose: 'point' }); P(kind, { x: 1.0, z: -2.75, face: -1, pose: 'cheer' }); leadFig(.0, -1.2, -2.4, .5, 1, 4);
        thought(.15, -2.95, -2.3, tBlume - .15, .9, () => { if (T < tHerz - .1) flowerS(0, 0, 1.2); else heartS(0, 0, .8); });
        L1(bm.s, 'GEDEUTET!', .6); if (t < tHerz - .1) L2(t, tBlume, 'BLUME = NEUE FREUNDE', .4, '#ff9ad0'); else L2(t, tHerz, 'HERZ = LIEBE', .52, '#ff6a7a'); } },
    { s: tGanze - .05, e: bt.s, light: NIGHTL, cam: C(tGanze, bt.s, -10.1, -9.5, 2), fx: () => { if (T > tMitt) fireworks(tMitt, 5, .3); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.15, face: 1, pose: 'cheer' }); P(mutter, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.35, z: -2.75, face: 1, pose: 'cheer', jump: hop(t) }); famTable(null); clockF(.5, -2.75, -2.3, .75, gk(tGanze), clamp((t - tGanze) / (tMitt - tGanze + .2), 0, 1));
        L1(tGanze - .05, 'GANZE FAMILIEN', .54); L2(t, tMitt, 'UM MITTERNACHT', .54); } },
    // test
    { s: bt.s, e: tDie - .05, light: LAB, cam: C(bt.s, tDie, -10.4, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ w: 'lab' }); P(tester, { x: -1.05, face: 1, pose: 'point' }); P(tester, { x: 1.05, face: -1, pose: 'hold', item: 'clip', seed: 309, c: '#eef2f6', hat: 'hair' }); bigCal(0, -2.7, -2.3, .8, '2012', 'TEST', gk(t2012 - .15), '#2f6fd0'); leadFig(0, -1.0, -2.35, .4, 1, 7);
        L1(bt.s, 'DAS TESTLABOR', .54); L2(t, w('genauer'), 'GENAUER HINGESCHAUT', .44); } },
    { s: tDie - .05, e: tDazu - .05, light: LAB, cam: C(tDie, tDazu, -10.1, -9.5, 2), fx: () => { sparkle(0, -2.8, -2.3, t71, .5, 7); },
      draw: t => { bgPass({ w: 'lab' }); P(tester, { x: -1.1, face: 1, pose: t > t71 ? 'shock' : 'point', expr: t > t71 ? 'shock' : 'neutral' }); pctBar(.15, -1.1, -2.3, 1.3, gk(tDie), .71 * clamp((t - tDie) / (t71 - tDie + .2), 0, 1), '71 % BLEI');
        L1(tDie - .05, 'DIE FIGUREN:', .54); L2(t, t71, '71 PROZENT BLEI!', .52, '#ff5a4a'); } },
    { s: tDazu - .05, e: bd.s, light: LAB, cam: C(tDazu, bd.s, -10.3, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ w: 'lab' }); P(tester, { x: -1.15, face: 1, pose: 'shock', expr: t > tArs ? 'shock' : 'worried' }); bottle(-.1, -2.0, -2.3, .7, 'ANTIMON', '#c8c0e8', gk(tAnt - .15)); bottle(.85, -2.0, -2.3, .7, 'ARSEN', '#e8f080', gk(tArs - .15), true); skull(.85, -2.85, -2.3, .35, gk(tArs));
        L1(tDazu - .05, 'DAZU: ANTIMON', .5); L2(t, tArs, '…UND ARSEN!', .58, '#ff5a4a'); } },
    // danger
    { s: bd.s, e: tBlei2 - .05, light: EVIL, cam: C(bd.s, tBlei2, -10.4, -9.7, 2), fx: () => { fumes(-.1, -1.7, -3.1, bd.s, 1.0, 7); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.08, face: 1, pose: 'hold', expr: 'worried', lean: -6 }); P(mutter, { x: 1.05, face: -1, pose: 'shock', expr: 'worried' }); famTable(1);
        L1(bd.s, 'BEIM ERHITZEN:', .54); L2(t, tDaem, 'GIFTIGE DÄMPFE', .54, '#9ae04a'); } },
    { s: tBlei2 - .05, e: tKind - .05, light: ROOM, cam: C(tBlei2, tKind, -10.1, -9.5, -2), fx: () => { setLayer(-2.6, 0); for (let i = 0; i < 14; i++) { const u = (T * .8 + rnd(i)) % 1; ell(.15 + (rnd(i * 3) - .5) * .5, -1.05 + (rnd(i * 5) - .5) * .3 - u * .2, .025, .025); X.fillStyle = `rgba(150,155,170,${1 - u})`; X.fill(); } },
      draw: t => { bgPass({ w: 'room' }); P(kind, { x: -.05, face: 1, pose: 'hold', expr: 'grin' }); leadFig(.32, -.98, -2.62, .28, 1, 5); P(vater, { x: 1.1, face: -1, pose: 'point', expr: 'worried' });
        L1(tBlei2 - .05, 'BLEI BLEIBT', .58); L2(t, tFing, 'AN DEN FINGERN', .54); } },
    { s: tKind - .05, e: tDabei - .05, light: ROOM, cam: C(tKind, tDabei, -10.3, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); P(mutter, { x: -1.1, face: 1, pose: t > tMund - .2 ? 'shock' : 'idle', expr: t > tMund - .2 ? 'shock' : 'grin' }); const k = clamp((t - tKind) / (tMund - tKind), 0, 1); P(kind, { x: .4, face: -1, pose: 'hold', arms: [-.2, lerp(.55, 2.3, k)] }); leadFig(lerp(.15, .25, k), lerp(-.95, -1.1, k), -2.62, .22, 1, 6);
        L1(tKind - .05, 'KINDER STECKEN SIE', .48); L2(t, tMund, 'IN DEN MUND!', .58, '#ff5a4a'); } },
    { s: tDabei - .05, e: bb.s, light: EVIL, cam: C(tDabei, bb.s, -10.1, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); P(mutter, { x: -1.15, face: 1, pose: 'shock', expr: 'worried' }); P(kind, { x: 1.1, z: -2.75, face: -1, pose: 'idle', expr: 'worried' }); brain(0, -2.6, -2.3, 1.1, gk(tDabei), clamp((t - tNerv + .2) / 1.2, 0, 1));
        L1(tDabei - .05, 'BLEI SCHÄDIGT DAS', .5); L2(t, tNerv, 'NERVENSYSTEM', .56, '#ff5a4a'); } },
    // ban
    { s: bb.s, e: tSeit - .05, light: SHOP, cam: C(bb.s, tSeit, -10.4, -9.7, 2), fx: () => { flash(tSteck - .05, .5); },
      draw: t => { bgPass({ w: 'shop' }); P(pruefer, { x: -1.1, face: 1, pose: 'point' }); P(verk, { x: 1.15, face: -1, pose: t > tSteck ? 'shock' : 'idle', expr: t > tSteck ? 'shock' : 'grin' }); bigCal(.1, -2.9, -2.3, .7, '2018', 'EU', gk(t2018 - .15), '#2f4fb0'); plugCable(-.25, -1.6, -2.3, .8, clamp((t - tSteck + .1) / .3, 0, 1));
        L1(bb.s, 'DIE EU 2018:', .56); L2(t, tSteck, 'STECKER GEZOGEN!', .52, '#ff5a4a'); } },
    { s: tSeit - .05, e: tSets - .05, light: SHOP, cam: C(tSeit, tSets, -10.1, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'shop' }); P(pruefer, { x: -1.15, face: 1, pose: 'point' }); pctBar(-.35, -1.0, -2.3, 1.1, 1, .71, '71 %'); pctBar(.75, -1.0, -2.3, 1.1, gk(t03 - .1), .02, '0,3 %', '#3aa05a');
        L1(tSeit - .05, 'SEITDEM ERLAUBT:', .52); L2(t, t03, 'NUR 0,3 % BLEI', .54, '#9ae04a'); } },
    { s: tSets - .05, e: bto.s, light: SHOP, cam: C(tSets, bto.s, -10.3, -9.6, 2), fx: () => { for (let i = 0; i < 5; i++) puff(-1.6 + i * .8, -2.2, tVersch + i * .12, .18, -1.6); },
      draw: t => { bgPass({ w: 'shop', empty: clamp((t - tVersch) / .9, 0, 1) }); P(verk, { x: -.95, face: 1, pose: t > tVersch ? 'shock' : 'idle', expr: t > tVersch ? 'shock' : 'grin' }); P(pruefer, { x: 1.1, face: -1, pose: 'hold' });
        L1(tSets - .05, 'DIE SETS', .58); L2(t, tVersch, 'VERSCHWANDEN!', .58); } },
    // today
    { s: bto.s, e: tUndA - .05, light: ROOM, cam: C(bto.s, tUndA, -10.4, -9.7, -2), fx: () => { waxDrip(-.1, -1.3, -3.05, tHeute); sparkle(.75, -1.5, -3.1, tZinn, .4, 6); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.05, face: 1, pose: 'cheer' }); P(kind, { x: 1.0, z: -2.75, face: -1, pose: 'cheer', jump: hop(t) }); table(0, TBZ, 2.6, '#7a4e2e'); candle(-.1, -1.35, TBZ - .03, 1.2, '#e8344a'); bowl(-.1, -.82, TBZ - .02, .9); if (t > tZinn) leadFig(.8, -1.0, TBZ - .04, .3, gk(tZinn), 8, '#d8dce4');
        L1(bto.s, 'HEUTE: WACHS', .56); L2(t, tZinn, 'ODER ZINN', .58, '#9ae04a'); } },
    { s: tUndA - .05, e: bp.s, light: ROOM, cam: C(tUndA, bp.s, -10.1, -9.5, 2), fx: () => { if (T > tSonder) puff(.75, -2.55, tSonder + .2, .2, -1.1); },
      draw: t => { bgPass({ w: 'room' }); P(mutter, { x: -1.1, face: 1, pose: 'point' }); bin(.75, -2.5, 1.0, 1); const k = clamp((t - tSonder + .3) / .6, 0, 1); P(kind, { x: .0, z: -2.65, face: 1, pose: 'hold', arms: [-.2, lerp(.55, 2.0, k)] }); if (k < 1) leadFig(lerp(.3, .75, k), lerp(-.95, -1.3, Math.sin(k * PI)) + k * .1, -2.66, .22, 1, 6);
        L1(tUndA - .05, 'ALTE BLEIFIGUREN?', .52); L2(t, tSonder, 'SONDERMÜLL!', .6, '#ff9a4a'); } },
    // payoff
    { s: bp.s, e: tDabeiP - .05, light: NIGHTL, cam: C(bp.s, tDabeiP, -10.4, -9.7, -2), fx: () => { fireworks(bp.s, 6, .3); },
      draw: t => { bgPass({ w: 'street' }); P(vater, { x: -1.1, face: 1, pose: 'up', expr: 'grin' }); P(mutter, { x: 1.1, face: -1, pose: 'up' }); P(kind, { x: 0, z: -2.75, face: 1, pose: 'hold', expr: 'grin' }); leadFig(.27, -.98, -2.78, .25, 1, 4);
        L1(bp.s, 'DIE ZUKUNFT', .6); L2(t, tNeue, 'AUS BLEI LESEN?', .56); } },
    { s: tDabeiP - .05, e: tGuten - .05, light: EVIL, cam: C(tDabeiP, tGuten, -10.1, -9.5, 2), fx: () => { flash(tKrank - .05, .45, '160,255,120'); fumes(0, -1.8, -2.4, tVorh, .6, 4, .8); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: t > tKrank ? 'shock' : 'idle', expr: t > tKrank ? 'shock' : 'neutral' }); P(mutter, { x: 1.1, face: -1, pose: t > tKrank ? 'shock' : 'idle', expr: t > tKrank ? 'shock' : 'neutral' }); leadFig(0, -1.5, -2.4, .55, 1, 4); skull(0, -2.55, -2.35, .45, gk(tKrank - .05));
        L1(tDabeiP - .05, 'SICHERE PROGNOSE:', .5); L2(t, tKrank, 'BLEI MACHT KRANK!', .5, '#9ae04a'); } },
    { s: tGuten - .05, e: 9999, light: NIGHTL, cam: C(tGuten, tGuten + 4, -10.3, -9.6, -2), fx: () => { fireworks(tGuten - .2, 8, .34); },
      draw: t => { bgPass({ w: 'street' }); P(vater, { x: -1.1, face: 1, pose: 'hold', item: 'sparkler' }); P(mutter, { x: 1.1, face: -1, pose: 'hold', item: 'sparkler' }); P(kind, { x: 0, z: -2.75, face: 1, pose: 'cheer', hat: 'party', jump: hop(t) });
        L1(tGuten - .1, 'GUTEN RUTSCH', .64); L2(t, tGuten + .3, 'OHNE BLEI!', .62, '#9ae04a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
