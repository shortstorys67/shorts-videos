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
// aus silvesterkugel-zeitball
function confetti(t0, n = 90) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); const cs = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a', '#ffffff', '#c87aff'];
  for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * 1.5; if (d < 0) continue; const x = (rnd(i) * W + Math.sin(d * 2 + i) * 40) % W, y = -40 + d * (160 + rnd(i * 5) * 140);
    if (y > H) continue; X.save(); X.translate(x, y); X.rotate(d * 4 + i); X.fillStyle = cs[i % 6]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards(o.floor || '#6a4630', o.floor2 || '#523522'); }
// Der Countdown kommt aus einem Stummfilm. Nur generische Bohnenkopf-Figuren (keine Porträts realer Personen), keine Marken/Logos.
// ---------- hats / items ----------
const _hatCD = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'beret') { X.beginPath(); X.ellipse(-.05 * hw, top + .1 * HH, .58 * hw, .2 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
    rect(-.02 * hw, top - .14 * HH, .05 * hw, .1 * HH); X.fill(); X.restore(); return; }
  if (t === 'flat') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#6a5a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(-.38 * hw, top + .13 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#5a4a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'grey') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5e5a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .17 * HH, .32 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1a1e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'cloche') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .4 * HH, 0, PI * 1.0, PI * 2.0); X.closePath(); X.fillStyle = col('#8a3a5a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .12 * HH, hw, .08 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'party2') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatCD(t, hy, HH, hw, f, lift);
};
const _itemCD = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'megaphone') { X.save(); X.translate(r[0], r[1] - .05); X.rotate(-.5); X.beginPath(); X.moveTo(0, -.05); X.lineTo(.42, -.16); X.lineTo(.42, .16); X.lineTo(0, .05); X.closePath();
    X.fillStyle = col('#e8e0c8', 0, 0); X.fill(); X.stroke(); ell(.42, 0, .04, .16); X.fillStyle = col('#c8b898', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'mic') { X.save(); X.translate(r[0], r[1]); rect(-.025, -.05, .05, .2); X.fillStyle = '#2a2830'; X.fill(); X.stroke(); rect(-.07, -.22, .14, .18); X.fillStyle = col('#c8ccd6', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { rect(-.07, -.19 + i * .05, .14, .012); X.fillStyle = '#6a6e7a'; X.fill(); } X.restore(); return; }
  if (t === 'reel') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .2; filmReel(cx, cy, null, .32, 1); return; }
  if (t === 'roll') { const cx = r[0] + .05, cy = r[1] - .15; rect(cx - .06, cy - .3, .12, .5); X.fillStyle = col('#7fa6d8', 0, 0); X.fill(); X.stroke(); return; }
  return _itemCD(t, hands, h, p);
};
// ---------- Figuren ----------
const regie = o => Object.assign({ c: '#2a2a36', hat: 'beret', belt: '#6a4a2a', shoe: '#1a1418', seed: 701, h: 1.8, expr: 'grin', item: 'megaphone' }, o);
const kamera = o => Object.assign({ c: '#7a5a3a', hat: 'flat', belt: '#3a2a1e', shoe: '#2a1e18', seed: 703, h: 1.72, expr: 'grin' }, o);
const diva = o => Object.assign({ c: '#c84a6a', hat: 'cloche', belt: null, shoe: '#2a1e28', seed: 705, h: 1.66, expr: 'grin' }, o);
const pionier = o => Object.assign({ c: '#e8e8ee', hat: 'hair', must: '#4a3a32', belt: null, shoe: '#2a1e18', seed: 707, h: 1.78, expr: 'grin' }, o);
const herr = o => Object.assign({ c: '#26222e', hat: 'tophat', belt: null, shoe: '#111', seed: 709, h: 1.8, expr: 'grin' }, o);
const amt = o => Object.assign({ c: '#5a5e5a', hat: 'grey', belt: '#1a1a1e', shoe: '#111', seed: 711, h: 1.84, expr: 'neutral' }, o);
const sprecher = o => Object.assign({ c: '#4a4652', hat: 'fedora', belt: null, shoe: '#111', seed: 713, h: 1.78, expr: 'grin', item: 'mic' }, o);
const gast1 = o => Object.assign({ c: '#3a7ab0', hat: 'party2', belt: null, shoe: '#2a2230', seed: 715, h: 1.76, expr: 'grin' }, o);
const gast2 = o => Object.assign({ c: '#c85a8a', hat: 'party', belt: null, shoe: '#2a2230', seed: 717, h: 1.66, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function filmReel(x, y, z, r, k = 1, spin = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * 2 * spin);
  ell(0, 0, r, r); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke();
  for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; ell(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .2, r * .2); X.fillStyle = col('#151318', 0, 0); X.fill(); }
  ell(0, 0, r * .12, r * .12); X.fillStyle = '#c8ccd6'; X.fill(); X.restore(); }
function filmCam(x, z, s = 1, crank = 0) { setLayer(z, 0);
  for (const dx of [-.35, 0, .35]) { X.beginPath(); X.moveTo(x, -1.1 * s); X.lineTo(x + dx * s, 0); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .05 * s; X.stroke(); }
  rect(x - .35 * s, -1.6 * s, .7 * s, .5 * s); fillInk(col('#2e2a34', 0, 0), 2.6, PLUM);
  rect(x - .55 * s, -1.45 * s, .2 * s, .2 * s); fillInk(col('#4a4652', 0, 0), 2, PLUM); ell(x - .58 * s, -1.35 * s, .06 * s, .08 * s); X.fillStyle = '#7d8ab0'; X.fill();
  filmReel(x - .12 * s, -1.85 * s, z, .22 * s, 1, crank); filmReel(x + .22 * s, -1.85 * s, z, .22 * s, 1, crank);
  setLayer(z, 0); const a = T * 8 * crank; X.beginPath(); X.moveTo(x + .35 * s, -1.35 * s); X.lineTo(x + .35 * s + Math.cos(a) * .15 * s, -1.35 * s + Math.sin(a) * .15 * s); X.strokeStyle = PLUM; X.lineWidth = .03 * s; X.stroke(); }
function rocket(x, y, z, s, o = {}) { setLayer(z, o.fog ?? 0); X.save(); X.translate(x, y); X.scale(s, s);
  const body = o.c || '#c8ccd6', trim = o.trim || '#c8282e';
  if (o.fire > 0) { const fl = o.fire; for (let i = 0; i < 5; i++) { const w = (.7 - i * .1), hh = (2.2 - i * .3) * fl * (1 + .15 * Math.sin(T * 30 + i));
      X.beginPath(); X.moveTo(-w / 2, 0); X.quadraticCurveTo(-w * .4, hh * .5, Math.sin(T * 40 + i) * .05, hh); X.quadraticCurveTo(w * .4, hh * .5, w / 2, 0); X.closePath(); X.fillStyle = ['#d8422a', '#e8642a', '#f5a030', '#ffd060', '#fff6c0'][i]; X.fill(); } }
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * .45, -1.6); X.quadraticCurveTo(sg * 1.05, -.6, sg * 1.0, .15); X.lineTo(sg * .4, -.25); X.closePath(); X.fillStyle = col(trim, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); }
  X.beginPath(); X.moveTo(-.45, -.3); X.lineTo(-.5, -4.2); X.quadraticCurveTo(-.45, -6.2, 0, -7.2); X.quadraticCurveTo(.45, -6.2, .5, -4.2); X.lineTo(.45, -.3); X.closePath();
  const g = X.createLinearGradient(-.5, 0, .5, 0); g.addColorStop(0, col(body, 0, 0)); g.addColorStop(.5, col(body, 0, 0)); g.addColorStop(1, col(body, .55, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  rect(-.48, -3.4, .96, .22); X.fillStyle = col(trim, 0, 0); X.fill(); X.stroke(); rect(-.5, -.6, 1, .16); X.fill(); X.stroke();
  for (const yy of [-5.2, -4.4]) { ell(0, yy, .2, .2); X.fillStyle = col('#2a3a6a', 0, 0); X.fill(); X.stroke(); ell(-.06, yy - .06, .06, .06); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); }
  if (o.txt) { X.font = '800 .32px Poppins'; X.textAlign = 'center'; X.fillStyle = col(trim, 0, 0); X.save(); X.translate(0, -2.2); X.rotate(-PI / 2); X.fillText(o.txt, 0, .11); X.restore(); X.textAlign = 'left'; }
  rect(-.45, -.3, .9, .3); X.fillStyle = col('#4a4652', 0, 0); X.fill(); X.stroke(); X.restore(); }
function gantry(x, z, h) { setLayer(z, 0); for (const dx of [-.6, .6]) { rect(x + dx - .08, -h, .16, h); X.fillStyle = col('#8a3a2a'); X.fill(); ink(2, PLUM); }
  X.beginPath(); for (let y = 0; y > -h; y -= 1.2) { X.moveTo(x - .6, y); X.lineTo(x + .6, y - 1.2); X.moveTo(x + .6, y); X.lineTo(x - .6, y - 1.2); } X.strokeStyle = col('#8a3a2a'); lw(2.2); X.stroke();
  for (let y = 0; y > -h; y -= 1.2) { rect(x - .6, y - .05, 1.2, .1); X.fillStyle = col('#6a2a20'); X.fill(); } }
function smokeBank(x, z, t0, s = 1) { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < 16; i++) { const sg = i % 2 ? 1 : -1, u = clamp(d / 2.5, 0, 1), px = x + sg * (.4 + rnd(i) * 3.5 * u + d * .6 * rnd(i * 3)) * s, py = -.3 * s - rnd(i * 5) * 1.2 * s * u, r = (.5 + rnd(i * 7) * .9 + d * .35) * s;
    ell(px, py, r, r * .8); X.fillStyle = col(i % 3 ? '#e8e4dc' : '#cfc8bc', 0, 0); X.fill(); ink(2, PLUM); } }
function intertitle(x, y, z, s, lines, k = 1, flick = true) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-1.5, -.85, 3, 1.7); X.fillStyle = '#0d0b10'; X.fill(); X.strokeStyle = '#f2eee2'; X.lineWidth = .04; rect(-1.38, -.74, 2.76, 1.48); X.stroke(); rect(-1.3, -.66, 2.6, 1.32); X.lineWidth = .015; X.stroke();
  for (const [cx, cy] of [[-1.38, -.74], [1.38, -.74], [-1.38, .74], [1.38, .74]]) { X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx * .9, cy); X.moveTo(cx, cy); X.lineTo(cx, cy * .75); X.lineWidth = .06; X.stroke(); }
  X.textAlign = 'center'; X.textBaseline = 'middle'; const n = lines.length;
  lines.forEach((l, i) => { const sz = l[1] || .4; X.font = `800 ${fitSize(l[0], sz, 2.4)}px Poppins`; X.fillStyle = l[2] || '#f2eee2'; X.fillText(l[0], 0, (i - (n - 1) / 2) * .55); });
  X.textBaseline = 'alphabetic'; X.textAlign = 'left';
  if (flick) { X.fillStyle = `rgba(255,250,230,${.05 + .05 * rnd(Math.floor(T * 24))})`; rect(-1.5, -.85, 3, 1.7); X.fill();
    for (let i = 0; i < 3; i++) { const sx = (rnd(Math.floor(T * 24) + i * 9) - .5) * 2.8; X.beginPath(); X.moveTo(sx, -.85); X.lineTo(sx + .02, .85); X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = .01; X.stroke(); } }
  X.restore(); }
function bigNum(x, y, z, t0, txt, size = 1.2, c = '#ffe14d') { if (T < t0) return; const u = clamp((T - t0) / .25, 0, 1); setLayer(z, 0); X.save(); X.translate(x, y); const k = 1.6 - .6 * eob(u); X.scale(k, k); X.globalAlpha = u;
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = size * .14; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }
// zählt von a nach b zwischen t0 und t1 (eine Zahl pro Schritt)
function countSeq(x, y, z, t0, t1, a, b, size = 1.2, c = '#ffe14d', endTxt) { if (T < t0) return; const n = Math.abs(b - a) + 1, st = (t1 - t0) / n, i = Math.floor((T - t0) / st);
  if (i >= n) { if (endTxt) bigNum(x, y, z, t0 + n * st, endTxt, size * .8, '#ff5a4a'); else bigNum(x, y, z, t0 + (n - 1) * st, String(b), size, c); return; }
  bigNum(x, y, z, t0 + i * st, String(a + (b > a ? i : -i)), size, c); }
function tvSet(x, y, z, s, fn) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  for (const dx of [-.4, .4]) { X.beginPath(); X.moveTo(dx * .8, .5); X.lineTo(dx, 1.0); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); }
  rect(-.75, -.55, 1.5, 1.1); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.62, -.45, 1.0, .85); X.fillStyle = '#9ab0c0'; X.fill(); X.stroke();
  X.save(); X.beginPath(); X.rect(-.62, -.45, 1.0, .85); X.clip(); X.translate(-.12, -.02); fn(); X.restore();
  X.fillStyle = `rgba(255,255,255,${.06 + .05 * rnd(Math.floor(T * 30))})`; rect(-.62, -.45, 1.0, .85); X.fill();
  for (const yy of [-.25, .05]) { ell(.53, yy, .07, .07); X.fillStyle = col('#c8b898', 0, 0); X.fill(); X.stroke(); } X.restore(); }
function mini(fn) { const sl = setLayer; setLayer = () => { }; try { fn(); } finally { setLayer = sl; } }
function sofa(x, z, w = 2.4) { setLayer(z, 0); rect(x - w / 2, -.95, w, .5); fillInk(col('#3a8a8a', 0, 0), 2.6, PLUM); rect(x - w / 2 - .1, -.5, w + .2, .32); fillInk(col('#2f7676', 0, 0), 2.6, PLUM);
  for (const dx of [-w / 2 + .05, w / 2 - .15]) { rect(x + dx, -.18, .1, .18); X.fillStyle = col('#3a2a1e', 0, 0); X.fill(); } }
function standMic(x, z) { setLayer(z, 0); rect(x - .03, -1.45, .06, 1.45); X.fillStyle = col('#3a3640', 0, 0); X.fill(); ink(2, PLUM); ell(x, -.02, .28, .05); X.fill();
  rect(x - .1, -1.75, .2, .3); fillInk(col('#c8ccd6', 0, 0), 2.4, PLUM); for (let i = 0; i < 4; i++) { rect(x - .1, -1.7 + i * .06, .2, .015); X.fillStyle = '#6a6e7a'; X.fill(); } }
function radioWaves(x, y, z, t0, on = true) { if (T < t0 || !on) return; setLayer(z, 0); for (let i = 0; i < 3; i++) { const u = ((T - t0) * 1.2 + i / 3) % 1; X.beginPath(); X.arc(x, y, .2 + u * .7, -.7, .7); X.strokeStyle = `rgba(255,225,77,${1 - u})`; X.lineWidth = .05; X.stroke(); } }
function quiet(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 3; i++) { const u = clamp((T - t0 - i * .2) / .3, 0, 1); ell(x + i * .22, y, .05 * u, .05 * u); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } }
function stampBig(x, y, z, t0, txt, size = .6) { stampText(x, y, z, t0, txt, size, '#ff5a4a'); }
function bulbs(x0, x1, y, z, ph = 0) { setLayer(z, 0); for (let x = x0; x <= x1; x += .45) { const on = Math.floor(T * 6 + x * 2 + ph) % 3 !== 0; ell(x, y, .1, .1); X.fillStyle = on ? '#ffe48a' : '#7a6a4a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); if (on) lightPool(x, y, z, .5, '255,220,120', .3); setLayer(z, 0); } }
function searchlights(z) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (const [bx, ph] of [[.2, 0], [.8, 1.7]]) { const a = -PI / 2 + Math.sin(T * .7 + ph) * .45; X.beginPath(); X.moveTo(W * bx, H * .62); X.lineTo(W * bx + Math.cos(a - .05) * 2400, H * .62 + Math.sin(a - .05) * 2400); X.lineTo(W * bx + Math.cos(a + .05) * 2400, H * .62 + Math.sin(a + .05) * 2400); X.closePath();
    const g = X.createLinearGradient(W * bx, H * .62, W * bx, 0); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.fill(); }
  X.restore(); }
// ---------- Welten ----------
function studio(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1620'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2e2a3a'); X.fill();
  // gemalte Kulisse: Sternenhimmel + Mond
  rect(-6, -9, 12, 8); X.fillStyle = col('#16224a'); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 40; i++) { ell(-5.7 + rnd(i) * 11.4, -8.7 + rnd(i * 3) * 7.4, .05, .05); X.fillStyle = '#fff6d0'; X.fill(); }
  ell(3.2, -6.6, 1.2, 1.2); X.fillStyle = col('#f2ecd2'); X.fill(); ink(3, PLUM); for (const [cx, cy, r] of [[2.8, -6.9, .25], [3.6, -6.2, .18], [3.4, -7.2, .12]]) { ell(cx, cy, r, r); X.fillStyle = col('#d8d0b0'); X.fill(); }
  for (const dx of [-6.2, 6.2]) { rect(dx - .12, -9.2, .24, 9.2); X.fillStyle = col('#6a5a4a'); X.fill(); ink(2, PLUM); }
  if (o.rocket) rocket(o.rx ?? -2.6, 0, 6, o.rs ?? .85, { txt: 'MOND', c: '#c8ccd6', trim: '#2a4a8a' });
  // Scheinwerfer
  for (const [lx, a] of [[-3.5, .45], [3.5, -.45]]) { setLayer(2, 0); X.save(); X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(lx, -4.8); X.lineTo(lx + a * 8 - 1.5, 0); X.lineTo(lx + a * 8 + 1.5, 0); X.closePath();
    const g = X.createLinearGradient(lx, -4.8, lx, 0); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,.05)'); X.fillStyle = g; X.fill(); X.restore();
    setLayer(2, 0); rect(lx - .3, -5.1, .6, .45); fillInk(col('#3a3640', 0, 0), 2.4, PLUM); ell(lx, -4.7, .22, .08); X.fillStyle = '#fff2c0'; X.fill(); }
  lawn(8, '#3a3040', -40, 40, 0); setLayer(1, 0); for (let i = 0; i < 30; i++) { rect(-15 + i, -.01, .02, .02); }
  lightPool(0, -1.2, -1, 3.2, '255,230,170', .18);
}
function cinema(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a0e14'); X.fillRect(0, 0, W, H);
  setLayer(7, 0); rect(-40, -18, 80, 18); X.fillStyle = col('#4a1a24'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -18); X.lineTo(x, 0); } X.strokeStyle = col('#3a121c'); lw(4); X.stroke();
  // Leinwand
  const sw = o.sw || 7, sh = o.sh || 4, sy = o.sy ?? -4.3; rect(-sw / 2 - .25, sy - sh / 2 - .25, sw + .5, sh + .5); X.fillStyle = col('#2a2228'); X.fill(); ink(3, PLUM);
  rect(-sw / 2, sy - sh / 2, sw, sh); X.fillStyle = `rgb(${200 + 30 * rnd(Math.floor(T * 24))},${196 + 30 * rnd(Math.floor(T * 24))},${186})`; X.fill();
  if (o.screen) { X.save(); X.beginPath(); X.rect(-sw / 2, sy - sh / 2, sw, sh); X.clip(); o.screen(0, sy, sw, sh); X.restore(); setLayer(7, 0); }
  // Vorhänge
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * (sw / 2 + 3.5), sy - sh / 2 - 2); X.lineTo(sg * (sw / 2 - .1), sy - sh / 2 - 2); X.quadraticCurveTo(sg * (sw / 2 + .5), sy, sg * (sw / 2 + .2), 0); X.lineTo(sg * (sw / 2 + 3.5), 0); X.closePath(); fillInk(col('#9a1a2a'), 3, PLUM);
    X.beginPath(); for (let k = 1; k < 4; k++) { X.moveTo(sg * (sw / 2 + k * .8), sy - sh / 2 - 2); X.lineTo(sg * (sw / 2 + k * .8 + .1), 0); } X.strokeStyle = col('#7a1220'); lw(3); X.stroke(); }
  rect(-sw / 2 - 3.6, sy - sh / 2 - 2.6, sw + 7.2, .8); fillInk(col('#b8902a'), 2.4, PLUM);
  lawn(6.5, '#2a1a20', -40, 40, 0);
  // Projektorstrahl
  setLayer(-3, 0); X.save(); X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(-.1, -6.5); X.lineTo(-sw * .32, sy * .6 - 1); X.lineTo(sw * .32, sy * .6 + 1.2); X.closePath(); X.fillStyle = 'rgba(255,245,210,.07)'; X.fill(); X.restore();
  // Publikum (Hinterköpfe) in den Reihen
  if (o.crowd !== false) for (const [z, n, sd] of [[4.2, 9, 3], [2.2, 8, 11]]) { setLayer(z, 0); for (let i = 0; i < n; i++) { const x = -4.6 + i * 9.2 / (n - 1) + rnd(sd + i) * .3, hy = Math.sin(T * 1.5 + i) * .02;
      rect(x - .45, -1.0, .9, 1.0); X.fillStyle = col('#5a1a28'); X.fill(); ink(1.6, PLUM); ell(x, -1.25 + hy, .26, .3); X.fillStyle = col(['#2a1e1a', '#3a2a22', '#1e1a20'][i % 3]); X.fill(); ink(1.6, PLUM);
      if (rnd(sd + i * 3) > .6) { ell(x, -1.52 + hy, .36, .09); X.fillStyle = col('#1e1a22'); X.fill(); ell(x, -1.62 + hy, .2, .14); X.fill(); } } }
}
// Mini-Startszene auf der Leinwand (schwarz-weiß)
function screenLaunch(cx, cy, sw, sh, t0) { X.fillStyle = '#d8d4c8'; X.fillRect(cx - sw / 2, cy - sh / 2, sw, sh); X.fillStyle = '#5a5850'; X.fillRect(cx - sw / 2, cy + sh * .3, sw, sh * .2);
  const up = T > t0 ? Math.pow(T - t0, 2) * 1.5 : 0; X.save(); X.translate(cx, cy + sh * .3 - up); X.scale(.32, .32); X.filter = 'grayscale(1)'; const sl = setLayer; setLayer = () => { };
  rocket(0, 0, 0, 1, { fire: T > t0 ? 1 : 0, c: '#e8e8e8', trim: '#555' }); setLayer = sl; X.filter = 'none'; X.restore(); }
function pad(o = {}) { sky(); ridge(2600, '#3a4a6a', -120, 120, .0016, 2.2, .4); lawn(900, o.ground || '#6a6a5a');
  setLayer(120); for (let i = 0; i < 6; i++) { const x = -60 + i * 24; rect(x - 4, -6, 8, 6); fillInk(col('#7a7a86'), 2, PLUM); }
  lawn(60, o.ground2 || '#7a7468', -200, 200);
  gantry(o.gx ?? 2.4, 4.1, 9); rocket(0, -(o.lift || 0), 4, 1.1, { fire: o.fire || 0, txt: o.txt, c: o.rc || '#c8ccd6', trim: o.rt || '#c8282e' });
  if (o.fire > 0) { lightPool(0, -1, 4, 9, '255,170,80', .55 * o.fire); }
  lawn(2.5, o.ground3 || '#8a8478', -40, 40, 0); }
function workshop(o = {}) { stoneRoom({ wall: '#8a7a64', wall2: '#74664f', sky: NIGHT > .3 ? '#1a2250' : '#bcd3ea', wx: 2.8 });
  setLayer(7.8, 0); rect(-3.6, -3.6, 2.6, 1.8); X.fillStyle = '#2f5ea8'; X.fill(); ink(2.4, PLUM);
  X.save(); X.translate(-2.3, -2.7); X.scale(.17, .17); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = .12; X.beginPath(); X.moveTo(-.5, 2.5); X.lineTo(-.5, -3); X.quadraticCurveTo(0, -5, .5, -3); X.lineTo(.5, 2.5); X.closePath(); X.stroke();
  X.beginPath(); X.moveTo(-.5, 1); X.lineTo(-1.4, 3); X.lineTo(-.5, 2.5); X.moveTo(.5, 1); X.lineTo(1.4, 3); X.lineTo(.5, 2.5); X.stroke(); for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(2, -2 + i); X.lineTo(5, -2 + i); X.stroke(); } X.restore();
  shelf(2.4, -2.4, 7.8, 2.4); }
function premiereFacade() { sky(); ridge(1800, '#3a4466', -40, 50, 0.0026, 5.3, .3); lawn(600, '#4a4a58');
  street(); searchlights(); setLayer(6, 0); rect(-4.2, -8, 8.4, 8); fillInk(col('#c8b898'), 3, PLUM);
  for (let i = 0; i < 4; i++) { rect(-3.6 + i * 1.95, -7.2, 1.2, 2.2); X.fillStyle = '#ffd27a'; X.fill(); ink(2, PLUM); }
  rect(-4.6, -4.6, 9.2, 1.2); fillInk(col('#2a2232'), 3, PLUM); bulbs(-4.4, 4.4, -4.75, 5.95); bulbs(-4.4, 4.4, -3.45, 5.95, 1);
  setLayer(5.95, 0); X.font = '800 .8px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('PREMIERE', 0, -3.72); X.textAlign = 'left';
  rect(-1.4, -3.2, 2.8, 3.2); X.fillStyle = '#ffd88a'; X.fill(); ink(2.4, PLUM);
  lightPool(0, -1.5, 5.5, 5, '255,220,140', .35); lawn(3, '#3a3a46', -40, 40, 0); }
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
function livingRoom() { modernRoom(); setLayer(7.5, 0); rect(1.4, -2.9, 1.2, .9); fillInk(col('#c8a878'), 2.4, PLUM); rect(1.5, -2.8, 1.0, .7); X.fillStyle = col('#6a8aa8'); X.fill();
  lightPool(-.4, -1.6, -1, 2.6, '170,200,255', .2); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'studio') { studio(o); return; }
  if (w === 'cinema') { cinema(o); return; }
  if (w === 'pad') { pad(o); return; }
  if (w === 'workshop') { workshop(o); return; }
  if (w === 'facade') { premiereFacade(o); return; }
  if (w === 'city') { bigCity(o); return; }
  if (w === 'living') { livingRoom(o); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bb = B('berlin'), bp = B('problem'), bw = B('why'), bc = B('cards'), bo = B('oberth'), bpr = B('premiere'), bs = B('space'), bn = B('nye'), bpo = B('payoff');
  const tNacht = w('Nacht'), tRueck = w('rückwärts'), tZehn = w('zehn'), tUnd = w('Und'), tFilm = w('Film'), tTon = w('Ton'),
    t1929 = w('1929'), tReg = w('Regisseur'), tFrau = w('„Frau', bb.s), tEine = w('Eine', bb.s), tRak = w('Rakete', bb.s), tMond = w('fliegen', bb.s),
    tNur = w('Nur'), tStumm = w('Stummfilm', bp.s), tKein = w('Kein', bp.s), tDroehn = w('Dröhnen'), tWie = w('Wie', bp.s), tSpann = w('spannend'),
    tWeisst = w('Weißt'), tRueck2 = w('rückwärts', bw.s), tLang = w('Lang', bw.s), tZ1 = w('Zählt', bw.s), tEins = w('eins', bw.s), tDrei = w('drei', bw.s), tKeiner = w('keiner'), tLos = w('losgeht'),
    tZ2 = w('Zählt', tLos), tRueck3 = w('rückwärts', tLos), tNull = w('Null'),
    tAlso = w('Also', bc.s), tTafeln = w('Texttafeln'), tNoch1 = w('Noch', bc.s), t10 = w('10'), tNoch2 = w('Noch', t10 + .3), t6 = w('6'), tDann = w('dann', bc.s), tJetzt = w('JETZT', bc.s),
    tBerater = w('Berater'), tPion = w('Raketenpionier'), tZur = w('Zur', bo.s), tEchte = w('echte'), tSie = w('Sie', bo.s), tNicht = w('nicht', bo.s), tFertig = w('fertig'),
    t15 = w('15'), tPrem = w('Premiere', bpr.s), tAb = w('Ab', bpr.s), t1933 = w('1933'), tVerb = w('verbieten'), tDie = w('Die', bpr.s + 3), tV2 = w('V2'), tAehn = w('ähnlich'),
    tDoch = w('Doch', bs.s), tBleibt = w('bleibt'), tRitual = w('Ritual', bs.s), t1961 = w('1961'), t45 = w('45'), tStart = w('Start', bs.s), tFern = w('Fernsehen'),
    tUndS = w('Und', bn.s), tSilv = w('Silvester', bn.s), t1957 = w('1957'), tRadio = w('Radiosprecher'), tRunter = w('runter'), tMenge = w('Menge', bn.s), tNichtM = w('nicht', bn.s), tErst = w('Erst', bn.s), t1979 = w('1979'), tAlle = w('alle'), tGem = w('gemeinsam'),
    tLaut = w('lauteste', bpo.s), tStumm2 = w('Stummfilm', bpo.s), tD3 = w('Drei', bpo.s), tD2 = w('zwei', bpo.s), tD1 = w('eins', bpo.s), tJetzt2 = w('JETZT', bpo.s);
  KICKS = [[tNacht, 10], [tRueck, 12], [tZehn, 14], [tFilm, 10], [tTon, 18], [t1929, 14], [tReg, 8], [tFrau, 12], [tRak, 12], [tMond, 10], [tStumm, 16], [tKein, 10], [tDroehn, 12], [tSpann, 14],
    [tWeisst, 10], [tRueck2, 14], [tEins, 8], [tDrei, 8], [tLos, 12], [tRueck3, 12], [tNull, 18], [tTafeln, 10], [t10, 14], [t6, 16], [tDann, 10], [tJetzt, 24],
    [tPion, 12], [tEchte, 14], [tFertig, 20], [t15, 12], [tPrem, 12], [t1933, 14], [tVerb, 18], [tV2, 12], [tBleibt, 12], [tRitual, 12], [t1961, 12], [t45, 14], [tFern, 10],
    [tSilv, 12], [t1957, 12], [tRunter, 10], [tNichtM, 16], [t1979, 14], [tGem, 16], [tLaut, 12], [tStumm2, 14], [tD3, 14], [tD2, 16], [tD1, 18], [tJetzt2, 26]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tTon - .05, b: tTon + .6, amp: 1.4 }, { a: tJetzt - .05, b: tJetzt + 2.4, amp: 3.2 }, { a: tFertig - .05, b: tFertig + .6, amp: 1.6 }, { a: tVerb - .05, b: tVerb + .7, amp: 1.8 },
    { a: tStart - .3, b: tFern + .8, amp: 1.2 }, { a: tNichtM - .05, b: tNichtM + .5, amp: 1.2 }, { a: tJetzt2 - .05, b: tJetzt2 + 1.6, amp: 2.6 }];
  DANGER = [tTon, tFertig, tVerb, tNichtM];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 }), CINE = () => ({ gold: .3, night: .45 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#9aff6a';
  const launchUp = (t, t0) => t > t0 + .2 ? Math.pow(t - t0 - .2, 2) * 5 : 0;
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: DARK, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { fireworks(.2, 5, .28); },
      draw: t => { bgPass({ w: 'city', crowd: 30, ball: clamp(t / tUnd, 0, 1) }); P(gast1, { x: -1.0, face: 1, pose: t > tZehn ? 'cheer' : 'wave', item: 'sparkler', expr: 'grin', jump: t > tZehn ? hop(t) : 0 });
        P(gast2, { x: 1.0, face: -1, pose: t > tZehn ? 'cheer' : 'hold', item: t > tZehn ? null : 'glass', expr: t > tZehn ? 'grin' : 'smile', jump: t > tZehn ? hop(t + .3) : 0 });
        countSeq(0, -2.75, -2.3, tZehn, tUnd + .2, 10, 8, 1.0); L1(-1, 'HEUTE NACHT:', .62); L2(t, tRueck, 'RÜCKWÄRTS ZÄHLEN', .5, gold); } },
    { s: tUnd - .05, e: bb.s, light: CINE, cam: C(tUnd, bb.s, -10.1, -9.4, 2), fx: () => { if (T > tTon) flash(tTon, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => intertitle(cx, cy, null, 1.6, [['10 … 9 … 8 …', .5]], 1) });
        P(herr, { x: -1.1, face: 1, pose: t > tTon ? 'shock' : 'idle', expr: t > tTon ? 'shock' : 'smile', hatLift: t > tTon ? .12 : 0 }); P(diva, { x: 1.1, face: -1, pose: 'hold', expr: t > tTon ? 'shock' : 'grin' });
        if (t > tTon) quiet(-.25, -2.2, -2.3, tTon); L1(tUnd - .05, 'DANK EINEM FILM …', .5); L2(t, tTon, 'GANZ OHNE TON!', .6, red); } },
    // berlin
    { s: bb.s, e: tEine - .05, light: CINE, cam: C(bb.s, tEine, -10.4, -9.7, -2, -.1, .2), fx: () => { },
      draw: t => { bgPass({ w: 'studio' }); filmCam(.95, -2.55, 1, 1); bigCal(0, -2.85, -2.3, .5, '1929', 'BERLIN', gk(t1929 - .1), '#2a4a8a');
        P(regie, { x: -1.0, face: 1, pose: t > tReg ? 'point' : 'hold', expr: 'grin' }); P(kamera, { x: 1.4, face: -1, z: -2.65, pose: 'hold2', expr: 'grin' });
        L1(bb.s, 'BERLIN 1929', .66); L2(t, tFrau, '„FRAU IM MOND“', .56, gold); } },
    { s: tEine - .05, e: bp.s, light: CINE, cam: C(tEine, bp.s, -10.2, -9.5, 2), fx: () => { if (T > tMond) sparkle(-.6, -3.0, -2.3, tMond, .5, 8); },
      draw: t => { bgPass({ w: 'studio', rocket: true, rx: -.9, rs: .95 }); P(diva, { x: .45, face: -1, pose: t > tMond ? 'cheer' : 'idle', expr: 'grin', jump: t > tMond ? hop(t) : 0 }); P(regie, { x: 1.3, face: -1, z: -2.65, pose: 'hold', expr: 'grin' });
        L1(tEine - .05, 'EINE RAKETE', .64); L2(t, tMond, 'ZUM MOND!', .7, skyC); } },
    // problem
    { s: bp.s, e: tWie - .05, light: CINE, cam: C(bp.s, tWie, -10.4, -9.7, -2), fx: () => { if (T > tStumm) flash(tStumm, .25); if (T > tDroehn) quiet(-.1, -2.3, -2.3, tDroehn); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => screenLaunch(cx, cy, sw, sh, 1e9) });
        P(herr, { x: -1.1, face: 1, pose: 'idle', expr: t > tKein ? 'neutral' : 'smile' }); P(diva, { x: 1.1, face: -1, pose: 'idle', expr: t > tKein ? 'neutral' : 'grin' });
        L1(bp.s, 'NUR:', .7); L2(t, tStumm, 'EIN STUMMFILM', .58, red); } },
    { s: tWie - .05, e: bw.s, light: CINE, cam: C(tWie, bw.s, -10.1, -9.4, 2), fx: () => { qmarks(-.9, -2.95, -2.4, tWie + .2, 3, .3); },
      draw: t => { bgPass({ w: 'studio', rocket: true, rx: 1.0, rs: .9 }); P(regie, { x: -1.0, face: 1, pose: 'hold', expr: 'worried' }); P(kamera, { x: .2, face: -1, pose: 'idle', expr: 'worried' });
        L1(tWie - .05, 'WIE WIRD DER START …', .48); L2(t, tSpann, 'SPANNEND?', .7, gold); } },
    // why
    { s: bw.s, e: tZ1 - .05, light: CINE, cam: C(bw.s, tZ1, -10.4, -9.7, -2), fx: () => { qmarks(0, -2.95, -2.4, bw.s + .2, 3, .32); if (T > tLang) bubbleText(-.9, -2.35, -2.3, tLang, 'IDEE!', .7, '#ffe14d'); },
      draw: t => { bgPass({ w: 'studio' }); filmCam(1.2, -2.55, 1, 0); P(regie, { x: -1.05, face: 1, pose: t > tLang ? 'up' : 'hold', expr: t > tLang ? 'grin' : 'worried', jump: t > tLang ? hop(t) : 0 });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tRueck2, 'RÜCKWÄRTS?', .7, gold); } },
    { s: tZ1 - .05, e: tZ2 - .05, light: CINE, cam: C(tZ1, tZ2, -10.2, -9.5, 2), fx: () => { if (T > tKeiner) qmarks(0, -2.5, -2.4, tKeiner, 3, .3); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => { if (t > tEins) intertitle(cx, cy, null, 1.6, [[t > tDrei ? '1 … 2 … 3 … ?' : t > tEins + .3 ? '1 … 2 …' : '1 …', .5]], 1); } });
        P(herr, { x: -1.1, face: 1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'worried' : 'neutral' }); P(diva, { x: 1.1, face: -1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'worried' : 'neutral' });
        L1(tZ1 - .05, 'VORWÄRTS ZÄHLEN?', .52); L2(t, tLos, 'WANN GEHT ES LOS?', .5, red); } },
    { s: tZ2 - .05, e: bc.s, light: CINE, cam: C(tZ2, bc.s, -10.3, -9.4, -2), fx: () => { if (T > tNull) { flash(tNull, .3, '255,230,160'); sparkle(0, -2.8, -2.3, tNull, .7, 10); } },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => { if (t > tRueck3) intertitle(cx, cy, null, 1.6, [[t > tNull ? '3 … 2 … 1 … 0!' : '3 … 2 …', .5]], 1); } });
        P(herr, { x: -1.1, face: 1, pose: t > tNull ? 'cheer' : 'hold', lean: t > tRueck3 && t < tNull ? 8 : 0, expr: t > tNull ? 'grin' : 'shock', jump: t > tNull ? hop(t) : 0 }); P(diva, { x: 1.1, face: -1, lean: t > tRueck3 && t < tNull ? 8 : 0, pose: t > tNull ? 'cheer' : 'hold', expr: t > tNull ? 'grin' : 'shock', jump: t > tNull ? hop(t + .3) : 0 });
        L1(tZ2 - .05, 'RÜCKWÄRTS: ALLE WARTEN …', .44); L2(t, tNull, 'AUF DIE NULL!', .66, green); } },
    // cards
    { s: bc.s, e: tJetzt - .05, light: CINE, cam: t => keys(t, [{ t: bc.s, x: 0, y: -2.6, z: -11, hy: 250, roll: 0 }, { t: tJetzt, x: 0, y: -2.9, z: -10.2, hy: 250, roll: 1 }]), fx: () => { if (T > t10) flash(t10, .2); if (T > t6) flash(t6, .25); },
      draw: t => { bgPass({ w: 'cinema', sw: 7.4, sh: 4.3, sy: -4.4, screen: (cx, cy, sw, sh) => { const txt = t > tDann - .1 ? [['UND DANN …', .55]] : t > tNoch2 ? [['NOCH', .4], ['6 SEKUNDEN!', .6]] : t > tNoch1 ? [['NOCH', .4], ['10 SEKUNDEN!', .6]] : [['FRAU IM MOND', .5], ['1929', .32]]; intertitle(cx, cy, null, 2.2, txt, 1); } });
        P(herr, { x: -1.15, face: 1, pose: 'hold', expr: t > tNoch2 ? 'shock' : 'neutral', lean: t > tNoch1 ? 6 : 0 }); P(diva, { x: 1.15, face: -1, pose: t > tNoch2 ? 'shock' : 'hold', expr: t > tNoch1 ? 'shock' : 'neutral', lean: t > tNoch1 ? 6 : 0 });
        L1(bc.s, 'TEXTTAFELN', .62); } },
    { s: tJetzt - .05, e: tPion - .05, light: NITE, cam: t => keys(t, [{ t: tJetzt, x: 0, y: -1.6, z: -10.6, hy: 250, roll: -2 }, { t: tPion, x: 0, y: -3.4, z: -12.5, hy: 250, roll: 2 }]), fx: () => { flash(tJetzt, .8, '255,240,200'); },
      draw: t => { bgPass({ w: 'pad', fire: clamp((t - tJetzt) / .3, 0, 1), lift: launchUp(t, tJetzt - .4), txt: 'MOND', rc: '#c8ccd6', rt: '#2a4a8a' }); smokeBank(0, 3.9, tJetzt, .8);
        P(kamera, { x: -1.25, face: 1, pose: 'shock', expr: 'shock', hatLift: .1 }); P(regie, { x: 1.25, face: -1, pose: 'cheer', item: null, expr: 'grin', jump: hop(t) });
        L2(t, tJetzt, 'JETZT!', 1.0, red); } },
    // oberth
    { s: tPion - .05, e: tZur - .05, light: DAY, cam: C(tPion, tZur, -10.4, -9.7, -2), fx: () => { if (T > tPion) sparkle(.0, -2.6, -2.3, tPion, .5, 8); },
      draw: t => { bgPass({ w: 'workshop' }); deskT(.6, -2.45, 1.6); setLayer(-2.47, 0); X.save(); X.translate(.6, -.98); X.rotate(-PI / 2); X.scale(.12, .12); mini(() => rocket(0, 0, 0, 1, { c: '#c8ccd6' })); X.restore();
        P(pionier, { x: -.95, face: 1, pose: t > tPion ? 'point' : 'hold', item: 'roll', expr: 'grin' }); P(regie, { x: 1.35, face: -1, z: -2.7, pose: 'idle', item: null, expr: 'smile' });
        L1(tPion - .05, 'BERATER:', .66); L2(t, tPion, 'EIN RAKETENPIONIER', .48, gold); } },
    { s: tZur - .05, e: tSie - .05, light: WARM, cam: C(tZur, tSie, -10.2, -9.5, 2), fx: () => { if (T > tEchte) { sparkle(0, -2.9, -2.3, tEchte, .6, 10); } },
      draw: t => { bgPass({ w: 'workshop' }); setLayer(-2.4, 0); rocket(0, 0, -2.4, .42, { c: '#b8bcc6', trim: '#c8282e' });
        P(pionier, { x: -1.1, face: 1, pose: 'hold', item: 'hammer', expr: 'grin' }); P(kamera, { x: 1.15, face: -1, pose: t > tEchte ? 'cheer' : 'idle', expr: 'grin', jump: t > tEchte ? hop(t) : 0 });
        L1(tZur - .05, 'ZUR PREMIERE:', .58); L2(t, tEchte, 'EINE ECHTE RAKETE!', .5, green); } },
    { s: tSie - .05, e: bpr.s, light: DUSK, cam: C(tSie, bpr.s, -10.3, -9.6, -2), fx: () => { if (T > tFertig) flash(tFertig, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'workshop' }); setLayer(-2.4, 0); X.save(); X.beginPath(); X.rect(-3, -1.55, 6, 2); X.clip(); rocket(0, 0, -2.4, .42, { c: '#b8bcc6', trim: '#c8282e' }); X.restore();
        for (let i = 0; i < 5; i++) { setLayer(-2.42, 0); rect(-.6 + i * .3, -.12, .2, .12); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); ink(1.6, PLUM); }
        wallCal(1.15, -2.9, -2.3, .5, '15.10.', 'PREMIERE', 1); P(pionier, { x: -1.1, face: 1, pose: t > tFertig ? 'shock' : 'hold', item: t > tFertig ? null : 'hammer', expr: t > tFertig ? 'shock' : 'worried' }); if (t > tNicht) sweat(-1.0, -1.9, -2.65, tNicht);
        L1(tSie - .05, 'DIE RAKETE?', .62); L2(t, tFertig, 'NICHT FERTIG!', .62, red); } },
    // premiere
    { s: bpr.s, e: tAb - .05, light: NITE, cam: C(bpr.s, tAb, -10.4, -9.7, -2), fx: () => { if (T > tPrem) sparkle(0, -3.0, -2.3, tPrem, .6, 10); },
      draw: t => { bgPass({ w: 'facade' }); bigCal(0, -1.9, -2.3, .45, '15. OKT.', '1929', gk(t15 - .1), '#8a2a3a');
        P(herr, { x: -1.15, face: 1, pose: 'wave', expr: 'grin' }); P(diva, { x: 1.1, face: -1, pose: 'wave', expr: 'grin', c: '#e8c040' });
        L1(bpr.s, 'BERLIN', .66); L2(t, tPrem, 'PREMIERE!', .7, gold); } },
    { s: tAb - .05, e: bs.s, light: DUSK, cam: C(tAb, bs.s, -10.2, -9.4, 2), fx: () => { if (T > tVerb) flash(tVerb, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'studio' }); filmReel(0, -2.65, -2.3, .55, 1, t > tVerb ? 0 : 1); if (t > tVerb) cross(0, -2.65, -2.28, .6, clamp((t - tVerb) / .35, 0, 1));
        P(amt, { x: -1.15, face: 1, pose: t > tVerb ? 'point' : 'idle', expr: 'neutral' }); P(regie, { x: 1.15, face: -1, item: null, pose: t > tVerb ? 'shock' : 'idle', expr: t > tVerb ? 'shock' : 'worried' });
        if (t > tV2) stampText(0, -1.95, -2.25, tV2 - .1, 'ZU ÄHNLICH: V2', .3, red);
        L1(tAb - .05, 'AB 1933', .66); L2(t, tVerb, 'VERBOTEN!', .74, red); } },
    // space
    { s: bs.s, e: t1961 - .05, light: DUSK, cam: t => keys(t, [{ t: bs.s, x: 0, y: -1.6, z: -10.4, hy: 250, roll: -2 }, { t: t1961, x: 0, y: -2.2, z: -11, hy: 250, roll: 1 }]),
      fx: () => { },
      draw: t => { bgPass({ w: 'pad', fire: clamp((t - tRitual) / .3, 0, 1), lift: launchUp(t, tRitual - .4), rc: '#f2f2f2', rt: '#2a2a3a', ground: '#7a8a6a', ground2: '#8a8a7a' }); smokeBank(0, 3.9, tRitual + .1, .8); countSeq(0, -2.8, -2.3, tBleibt, tRitual, 3, 1, .9, '#ffe14d');
        P(pionier, { x: -1.2, face: 1, pose: t > tRitual ? 'cheer' : 'hold', item: t > tRitual ? null : 'clip', expr: 'grin', c: '#e8e8ee' }); P(kamera, { x: 1.2, face: -1, pose: t > tRitual ? 'cheer' : 'idle', expr: 'grin', hat: 'hard', c: '#3a6a9a' });
        L1(bs.s, 'DER COUNTDOWN BLEIBT', .48); L2(t, tRitual, 'RITUAL DER RAUMFAHRT', .44, gold); } },
    { s: t1961 - .05, e: bn.s, light: ROOM, cam: C(t1961, bn.s, -10.2, -9.5, 2), fx: () => { if (T > t45) sparkle(.9, -2.2, -2.3, t45, .5, 8); },
      draw: t => { bgPass({ w: 'living' }); sofa(-.5, -2.4, 2.4); tvSet(1.05, -1.55, -2.45, .62, () => { X.fillStyle = '#c8d4dc'; X.fillRect(-.6, -.5, 1.2, 1); X.fillStyle = '#6a7078'; X.fillRect(-.6, .25, 1.2, .3);
          X.save(); X.translate(0, .25 - (t > tStart ? Math.pow(t - tStart, 2) * .08 : 0)); X.scale(.08, .08); mini(() => rocket(0, 0, 0, 1, { fire: t > tStart ? 1 : 0, c: '#f2f2f2', trim: '#555' })); X.restore(); });
        bigCal(-.5, -2.95, -2.3, .45, '1961', 'LIVE IM TV', gk(t1961 - .1), '#2a4a8a');
        P(vater, { x: -1.15, face: 1, z: -2.55, pose: t > tStart ? 'cheer' : 'idle', expr: 'grin' }); P(kind, { x: -.35, face: 1, z: -2.5, pose: t > tStart ? 'cheer' : 'idle', expr: 'grin', jump: t > tStart ? hop(t) : 0 });
        L1(t1961 - .05, '45 MILLIONEN', .62); L2(t, tFern, 'SCHAUEN ZU', .6, gold); } },
    // nye
    { s: bn.s, e: tErst - .05, light: DARK, cam: C(bn.s, tErst, -10.4, -9.7, -2), fx: () => { radioWaves(-.55, -1.75, -2.3, tRadio, t => true); if (T > tNichtM) quiet(.6, -2.3, -2.3, tNichtM); },
      draw: t => { bgPass({ w: 'city', crowd: 26, ball: .2 }); bigCal(.0, -2.95, -2.3, .45, '1957', 'RADIO', gk(t1957 - .1), '#8a4ab0');
        P(sprecher, { x: -1.05, face: 1, pose: 'hold', expr: 'grin' }); P(gast1, { x: .75, face: -1, pose: t > tNichtM ? 'hold' : 'idle', item: null, expr: t > tMenge ? 'neutral' : 'smile' }); P(gast2, { x: 1.35, face: -1, z: -2.7, pose: 'hold', item: 'glass', expr: t > tMenge ? 'neutral' : 'smile' });
        L1(bn.s, 'UND SILVESTER?', .62); if (t > tRunter - .1 && t < tMenge) L2(t, tRunter, '10 … 9 … 8 …', .6, gold); L2(t, tNichtM, 'KEINER MACHT MIT', .5, red); } },
    { s: tErst - .05, e: bpo.s, light: DARK, cam: C(tErst, bpo.s, -10.2, -9.4, 2), fx: () => { if (T > tGem) { fireworks(tGem, 6, .28); confetti(tGem, 60); } },
      draw: t => { bgPass({ w: 'city', crowd: 46, ball: clamp((t - tErst) / (bpo.s - tErst), 0, 1) }); bigCal(0, -2.95, -2.3, .45, '1979', 'ERSTMALS', gk(t1979 - .1), '#c8282e');
        for (const [x, fn, s, f] of [[-1.25, gast1, 801, 1], [-.4, gast2, 803, 1], [.45, sprecher, 805, -1], [1.3, herr, 807, -1]]) P(fn, { x, face: f, seed: s, item: fn === sprecher ? 'mic' : null, pose: t > tAlle ? 'cheer' : 'idle', expr: 'grin', jump: t > tAlle ? hop(t + x) : 0 });
        L1(tErst - .05, 'ERST 1979', .62); L2(t, tGem, 'ALLE GEMEINSAM!', .56, green); } },
    // payoff
    { s: bpo.s, e: tD3 - .05, light: CINE, cam: C(bpo.s, tD3, -10.4, -9.7, -2), fx: () => { if (T > tStumm2) quiet(.0, -2.2, -2.3, tStumm2); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => intertitle(cx, cy, null, 1.6, [['FROHES', .45], ['NEUES JAHR!', .55]], 1) });
        P(gast1, { x: -1.1, face: 1, pose: 'hold', item: 'glass', expr: 'grin' }); P(diva, { x: 1.1, face: -1, pose: 'hold', expr: 'smile' });
        L1(bpo.s, 'DAS LAUTESTE RITUAL …', .5); L2(t, tStumm2, '… AUS EINEM STUMMFILM', .44, gold); } },
    { s: tD3 - .05, e: 9999, light: DARK, cam: C(tD3, tD3 + 6, -10.4, -9.6, -2), fx: () => { if (T > tJetzt2) { flash(tJetzt2, .6, '255,240,200'); fireworks(tJetzt2, 8, .3); confetti(tJetzt2 - .1, 90); } },
      draw: t => { bgPass({ w: 'city', crowd: 50, ball: clamp((t - tD3) / (tJetzt2 - tD3), 0, 1) });
        for (const [x, fn, s, f] of [[-1.25, gast1, 811, 1], [-.4, diva, 813, 1], [.45, gast2, 815, -1], [1.3, regie, 817, -1]]) P(fn, { x, face: f, seed: s, item: fn === gast1 ? 'sparkler' : null, pose: t > tJetzt2 ? 'cheer' : 'up', expr: 'grin', jump: t > tJetzt2 ? hop(t + x) : 0 });
        if (t < tJetzt2) countSeq(0, -2.8, -2.3, tD3, tJetzt2, 3, 1, 1.1); L2(t, tJetzt2, 'JETZT!', 1.0, red); if (t < tJetzt2) L1(tD3 - .05, 'FROHES NEUES!', .62); else label(0, -2.2, -2.2, tJetzt2 + .4, 'FROHES NEUES!', .5, '#ffffff'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
