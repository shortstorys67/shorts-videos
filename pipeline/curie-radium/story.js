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
