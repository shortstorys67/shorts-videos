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
// Einstein & die Sonnenfinsternis: 2026 Finsternis-Fragen, Lichtablenkung, Krim 1914 (Krieg, Festnahme), falsche Rechnung, 1919 Príncipe (Regen/Wolken, 2 von 16), London Nov. 1919, Weltstar, Nobelpreis für etwas anderes.
// ---------- hats ----------
const _hatM = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  const glasses = () => { rect(-.2 * hw, hy - .09 * HH, .58 * hw, .17 * HH); X.fillStyle = '#16141c'; X.fill(); X.stroke(); rect(-.1 * hw, hy - .06 * HH, .1 * hw, .04 * HH); X.fillStyle = 'rgba(255,255,255,.5)'; X.fill(); };
  if (t === 'darkhair') { // Physiker: dunkles, volles Haar
    X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .3 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a2a26', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .44 * hw, top + .32 * HH, .1 * hw, .16 * HH); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5e6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .13 * HH, .34 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#44474f', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'furaz') { // Schirmmütze, 1914
    rect(-.46 * hw, top - .1 * HH, .92 * hw, .24 * HH); X.fillStyle = col('#6a6e52', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .06 * HH, .92 * hw, .07 * HH); X.fillStyle = col('#b03030', 0, 0); X.fill();
    X.beginPath(); X.ellipse(.22 * hw, top + .16 * HH, .4 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1a1a', 0, 0); X.fill(); X.stroke(); ell(0, top - .0 * HH, .06 * hw, .06 * hw); X.fillStyle = '#e8c040'; X.fill(); X.restore(); return; }
  if (t === 'safari') { X.beginPath(); X.ellipse(0, top + .14 * HH, .74 * hw, .11 * HH, 0, 0, 2 * PI); X.fillStyle = col('#c8b07a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .1 * HH, .46 * hw, .42 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#e2cf9a', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .02 * HH, .92 * hw, .07 * HH); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'shades') { X.beginPath(); X.ellipse(0, top + .16 * HH, .42 * hw, .2 * HH, 0, PI, 2 * PI); X.fillStyle = '#3a2620'; X.fill(); glasses(); X.restore(); return; }
  if (t === 'shadesbob') { X.beginPath(); X.ellipse(0, top + .3 * HH, .56 * hw, .5 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#c8823a', 0, 0); X.fill(); X.stroke(); glasses(); X.restore(); return; }
  if (t === 'shadescap') { X.beginPath(); X.ellipse(0, top + .1 * HH, .48 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a7ac8', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.36 * hw, top + .1 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fill(); X.stroke(); glasses(); X.restore(); return; }
  X.restore(); return _hatM(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemM = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'chalk') { rect(r[0] - .02, r[1] - .1, .04, .1); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); return; }
  if (t === 'plate') { const cx = r[0] + .05, cy = r[1] - .18; rect(cx - .2, cy - .16, .4, .3); X.fillStyle = '#20222e'; X.fill(); X.stroke(); ell(cx, cy - .01, .07, .07); X.fillStyle = '#f2f2f2'; X.fill();
    for (let i = 0; i < 4; i++) { ell(cx - .14 + rnd(i * 3) * .28, cy - .12 + rnd(i * 5) * .22, .012, .012); X.fillStyle = '#ffffff'; X.fill(); } return; }
  if (t === 'medal') { const cx = r[0] + .02, cy = r[1] - .1; X.beginPath(); X.moveTo(cx - .08, cy - .3); X.lineTo(cx, cy - .05); X.lineTo(cx + .08, cy - .3); X.strokeStyle = '#3a6ac8'; X.lineWidth = .05; X.stroke();
    ell(cx, cy + .02, .13, .13); X.fillStyle = '#f2c230'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); ell(cx, cy + .02, .08, .08); X.strokeStyle = '#c8942a'; X.lineWidth = .02; X.stroke(); return; }
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .2; rect(cx - .32, cy - .4, .64, .5); X.fillStyle = '#f4efe0'; X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { rect(cx - .26, cy - .2 + i * .07, .52 - (i % 2) * .15, .025); X.fillStyle = '#8a8496'; X.fill(); } rect(cx - .26, cy - .34, .52, .08); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'rifle') { X.save(); X.translate(r[0], r[1]); X.rotate(-.35); rect(-.03, -1.0, .06, 1.15); X.fillStyle = '#5a3a22'; X.fill(); X.stroke(); rect(-.015, -1.25, .03, .3); X.fillStyle = '#7a7e88'; X.fill(); X.stroke(); X.restore(); return; }
  return _itemM(t, hands, h, p);
};
// ---------- characters ----------
const physiker = (o) => Object.assign({ c: '#5a4636', hat: 'darkhair', must: '#2e2224', belt: null, shoe: '#2a1e18', seed: 11, h: 1.74, expr: 'smile' }, o);
const freundlich = (o) => Object.assign({ c: '#34507a', hat: 'flatcap', belt: null, shoe: '#1a1a22', seed: 13, h: 1.8, expr: 'smile' }, o);
const soldat = (o) => Object.assign({ c: '#7a7c5a', hat: 'furaz', belt: '#4a3420', shoe: '#1a1410', seed: 21, h: 1.84, expr: 'neutral' }, o);
const brite = (o) => Object.assign({ c: '#c8b48a', hat: 'safari', belt: '#6a4a2a', shoe: '#3a2a1e', seed: 31, h: 1.8, expr: 'smile' }, o);
const brite2 = (o) => Object.assign({ c: '#e8e2d0', hat: 'safari', belt: '#6a4a2a', shoe: '#3a2a1e', seed: 33, h: 1.72, expr: 'smile' }, o);
const reporter = (o) => Object.assign({ c: '#6a5a4a', hat: 'fedora', belt: null, shoe: '#222', seed: 41, h: 1.76, expr: 'grin' }, o);
const herr = (o) => Object.assign({ c: '#2e2a36', hat: 'tophat', belt: null, shoe: '#111', seed: 45, h: 1.78, expr: 'neutral' }, o);
const heute = (o) => Object.assign({ c: '#3a8a6a', hat: 'shades', belt: null, shoe: '#2a2230', seed: 81, h: 1.74, expr: 'grin' }, o);
const heuteF = (o) => Object.assign({ c: '#c86a3a', hat: 'shadesbob', belt: null, shoe: '#3a2228', seed: 51, h: 1.66, expr: 'grin' }, o);
const heuteK = (o) => Object.assign({ c: '#e0b030', hat: 'shadescap', belt: null, shoe: '#2a2230', seed: 61, h: 1.25, kid: true, expr: 'grin' }, o);

// ---------- props ----------
function bigNum(x, y, z, txt, size, c = '#ffe14d') { setLayer(z, 0); X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .2; X.strokeStyle = PLUM; X.strokeText(txt, x, y); X.fillStyle = c; X.fillText(txt, x, y); X.textAlign = 'left'; }
function star4(x, y, r, a = 1, c = '255,250,220') { X.save(); X.translate(x, y); X.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? r * .28 : r; X.lineTo(Math.cos(j * PI / 4) * rr, Math.sin(j * PI / 4) * rr); } X.closePath(); X.fillStyle = `rgba(${c},${a})`; X.fill(); X.restore(); }
const SUNZ = 2000;
// Sonne mit Mond: k=0 frei, k=1 total verdeckt
function eclSun(k, o = {}) {
  const x = o.sx ?? 0, y = o.sy ?? -430, r = o.sr ?? 105; setLayer(SUNZ, 0);
  const glow = X.createRadialGradient(x, y, r * .5, x, y, r * 3.4); glow.addColorStop(0, `rgba(255,240,190,${.85 * (1 - k * .85)})`); glow.addColorStop(1, 'rgba(255,220,150,0)');
  X.fillStyle = glow; X.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  const cor = clamp((k - .86) / .14, 0, 1);
  if (cor > 0) { X.save(); X.globalCompositeOperation = 'screen'; const cg = X.createRadialGradient(x, y, r * .9, x, y, r * 2.8); cg.addColorStop(0, `rgba(250,250,255,${.95 * cor})`); cg.addColorStop(.35, `rgba(200,215,255,${.45 * cor})`); cg.addColorStop(1, 'rgba(180,200,255,0)');
    X.fillStyle = cg; X.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI + Math.sin(T * .4 + i) * .05, L = r * (1.5 + rnd(i * 7) * 1.2); X.beginPath(); X.moveTo(x + Math.cos(a - .05) * r, y + Math.sin(a - .05) * r); X.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); X.lineTo(x + Math.cos(a + .05) * r, y + Math.sin(a + .05) * r); X.closePath(); X.fillStyle = `rgba(235,240,255,${.35 * cor})`; X.fill(); }
    X.restore(); }
  ell(x, y, r, r); X.fillStyle = '#ffe48a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S; X.stroke(); ell(x - r * .3, y - r * .3, r * .35, r * .3); X.fillStyle = 'rgba(255,255,240,.7)'; X.fill();
  if (k > 0) { const mx = x + (1 - k) * r * 2.25, my = y - (1 - k) * r * .35; ell(mx, my, r * 1.01, r * 1.01); X.fillStyle = '#1c1830'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    if (cor > .5) { ell(x + r * .72, y - r * .68, r * .09, r * .09); X.fillStyle = `rgba(255,255,255,${(cor - .5) * 2 * (.6 + .4 * Math.sin(T * 6))})`; X.fill(); } }
}
const STARPOS = [[-2.6, -1.3], [2.4, -1.9], [-2.2, 1.6], [2.9, 1.1], [-.6, -2.9], [.9, 2.7], [-3.3, .2]];
function sunStars(a, shift = 0, o = {}) { if (a <= 0) return; const x = o.sx ?? 0, y = o.sy ?? -430, r = o.sr ?? 105; setLayer(SUNZ, 0);
  for (let i = 0; i < STARPOS.length; i++) { const [dx, dy] = STARPOS[i], d = Math.hypot(dx, dy), k = 1 + shift * .5 / d; const tw = .75 + .25 * Math.sin(T * 5 + i);
    if (shift > 0) { ell(x + dx * r, y + dy * r, r * .12, r * .12); X.strokeStyle = `rgba(255,255,255,${.7 * a})`; X.setLineDash([r * .05, r * .05]); X.lineWidth = r * .025; X.stroke(); X.setLineDash([]);
      X.beginPath(); X.moveTo(x + dx * r * 1.1, y + dy * r * 1.1); X.lineTo(x + dx * r * k * .98, y + dy * r * k * .98); X.strokeStyle = `rgba(255,225,77,${a})`; X.lineWidth = r * .04; X.stroke(); }
    star4(x + dx * r * k, y + dy * r * k, r * .17 * tw, a); } }
function telescope(x, z, s = 1, aim = -.7, c = '#c8b48a') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(0, -1.0); X.lineTo(-.4, 0); X.moveTo(0, -1.0); X.lineTo(.4, 0); X.moveTo(0, -1.0); X.lineTo(.05, 0); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .035; X.stroke();
  X.translate(0, -1.05); X.rotate(aim); rect(-.55, -.1, 1.5, .2); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke(); rect(.85, -.13, .14, .26); X.fillStyle = col('#3a3446', 0, 0); X.fill(); X.stroke(); rect(-.62, -.06, .1, .12); X.fill(); X.stroke(); X.restore(); }
function board(x, y, z, w, h, fn) { setLayer(z, 0); rect(x - w / 2 - .08, y - h / 2 - .08, w + .16, h + .16); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S; X.stroke();
  rect(x - w / 2, y - h / 2, w, h); X.fillStyle = col('#24443a', 0, 0); X.fill(); X.save(); X.translate(x, y); fn(w, h); X.restore(); }
function chalkTxt(t, x, y, size, c = '#f4f4ec') { X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.fillStyle = c; X.fillText(t, x, y); X.textAlign = 'left'; }
function palm(x, z, s, lean = .15) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.moveTo(-.15, 0); X.quadraticCurveTo(lean * 4, -3, lean * 6, -6); X.lineTo(lean * 6 + .2, -6); X.quadraticCurveTo(lean * 4 + .3, -3, .15, 0); X.closePath(); fillInk(col('#8a6a46'), 2.4, PLUM);
  X.translate(lean * 6 + .1, -6); for (let i = 0; i < 7; i++) { const a = -PI + i / 6 * PI + Math.sin(T * 1.5 + i) * .06; X.save(); X.rotate(a); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(1.4, -.7, 2.6, .5); X.quadraticCurveTo(1.4, -.1, 0, 0); fillInk(col('#3a8a3a'), 2, PLUM); X.restore(); } X.restore(); }
function shipB(x, z, s, flip = 1) { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 1.6) * .04); X.rotate(Math.sin(T * 1.3) * .02); X.scale(s * flip, s);
  rect(-.15, -3.4, .14, 2.8); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  rect(.6, -2.6, .7, 1.9); X.fillStyle = col('#2a2830', 0, 0); X.fill(); X.stroke(); rect(.6, -2.6, .7, .3); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 6; i++) { const u = ((T * .3 + i / 6) % 1); ell(.95 - u * 2.4, -2.8 - u * 1.6, .2 + u * .5, .16 + u * .35); X.fillStyle = `rgba(120,116,120,${.7 * (1 - u)})`; X.fill(); }
  rect(-1.4, -1.1, 2.0, .5); X.fillStyle = col('#f2f2ee', 0, 0); X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { ell(-1.15 + i * .5, -.85, .09, .09); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-2.6, -.6); X.lineTo(2.3, -.6); X.lineTo(2.8, -1.0); X.lineTo(2.2, .25); X.lineTo(-2.4, .25); X.closePath(); X.fillStyle = col('#2a3a5a', 0, 0); X.fill(); X.stroke(); rect(-2.5, -.6, 4.9, .14); X.fillStyle = col('#f2f2ee', 0, 0); X.fill(); X.stroke(); X.restore();
  setLayer(z, 0); for (let i = 0; i < 7; i++) { ell(x + (-2.4 + i * .8) * s, .2, .4 * s, .06 * s); X.fillStyle = 'rgba(255,255,255,.65)'; X.fill(); } }
function cloudBlob(x, y, z, s, c = '#8a8ea8', a = 1) { setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s); X.beginPath();
  for (const [cx, cy, r] of [[-1, .1, .55], [-.4, -.25, .7], [.35, -.15, .65], [1, .1, .5], [0, .25, .7]]) X.ellipse(cx, cy, r, r * .8, 0, 0, 2 * PI);
  X.fillStyle = c; X.fill(); X.restore(); }
function rain(a, slant = .25) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,220,255,${.55 * a})`; X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 120; i++) { const x = (rnd(i * 3) * (W + 300) + T * 140) % (W + 300) - 150, y = (rnd(i * 7) * H + T * 2200 * (.8 + rnd(i) * .4)) % H; X.moveTo(x, y); X.lineTo(x - 26 * slant, y + 60); } X.stroke(); }
function plates(x, y, z, s, k, good) { setLayer(z, 0); for (let i = 0; i < 16; i++) { const u = clamp(k * 18 - i, 0, 1); if (u <= 0) continue; const cx = x + ((i % 4) - 1.5) * .46 * s, cy = y + (Math.floor(i / 4) - 1.5) * .4 * s, ok = good.includes(i);
  X.save(); X.translate(cx, cy); X.scale(eob(u), eob(u)); rect(-.19 * s, -.16 * s, .38 * s, .32 * s); X.fillStyle = ok ? '#1e2236' : '#6a6a72'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  if (ok) { ell(0, 0, .06 * s, .06 * s); X.fillStyle = '#ffffff'; X.fill(); for (let j = 0; j < 3; j++) star4((rnd(j + i) - .5) * .26 * s, (rnd(j * 3 + i) - .5) * .2 * s, .03 * s, 1); }
  else { X.beginPath(); X.moveTo(-.12 * s, -.1 * s); X.lineTo(.12 * s, .1 * s); X.moveTo(.12 * s, -.1 * s); X.lineTo(-.12 * s, .1 * s); X.strokeStyle = 'rgba(200,40,46,.85)'; X.lineWidth = .035; X.stroke(); }
  X.restore(); } }
function newspaper(x, y, z, s, k, l1, l2, head = 'ZEITUNG · NOVEMBER 1919') { sheet(x, y, z, 1.7 * s, 1.25 * s, k, (w, h) => { rect(-w / 2 + .06, -h / 2 + .06, w - .12, .2 * s); X.fillStyle = '#26222e'; X.fill(); txtC(head, 0, -h / 2 + .21 * s, .1 * s, '#ffffff');
  txtC(l1, 0, -.04 * s, .16 * s, '#c8282e'); txtC(l2, 0, .22 * s, .2 * s, '#c8282e'); for (let i = 0; i < 3; i++) { rect(-w / 2 + .1, .34 * s + i * .07 * s, w - .2, .025 * s); X.fillStyle = '#9a94a6'; X.fill(); } }); }
function flashBulb(x, y, z, t0) { const u = (T - t0) / .3; if (u < 0 || u > 1) return; setLayer(z, 0); const g = X.createRadialGradient(x, y, 0, x, y, .8); g.addColorStop(0, `rgba(255,255,240,${1 - u})`); g.addColorStop(1, 'rgba(255,255,240,0)'); X.fillStyle = g; X.fillRect(x - .8, y - .8, 1.6, 1.6); }
function sweat(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.3 + i * .5) % 1; X.save(); X.translate(x + i * .14, y + u * .25); X.beginPath(); X.moveTo(0, -.07); X.quadraticCurveTo(.05, 0, 0, .03); X.quadraticCurveTo(-.05, 0, 0, -.07); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); } }
function lectern(x, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .35, -1.15); X.lineTo(x + .35, -1.15); X.lineTo(x + .25, 0); X.lineTo(x - .25, 0); X.closePath(); X.fillStyle = col('#6a4228', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
function column(x, z) { setLayer(z, 0); rect(x - .3, -6, .6, 6); X.fillStyle = col('#d8ccb4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); for (let i = -1; i <= 1; i++) { X.beginPath(); X.moveTo(x + i * .14, -5.7); X.lineTo(x + i * .14, -.3); X.strokeStyle = col('#b8aa90', 0, 0); X.lineWidth = .03; X.stroke(); }
  rect(x - .4, -6.2, .8, .25); X.fillStyle = col('#c8bca4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
function roundTree(z, x, s, c = '#4f9440') { setLayer(z); rect(x - .25 * s, -2.2 * s, .5 * s, 2.2 * s); fillInk(col('#7a5a3c'), 2.4, PLUM); ell(x, -3.2 * s, 1.6 * s, 1.4 * s); fillInk(col(c), 2.6, PLUM); ell(x + .5 * s, -2.8 * s, .9 * s, .7 * s); X.fillStyle = col(c, .5); X.fill(); }

// ---------- Welt ----------
function seaWaves(c) { const hi = mix3(hx(c), [255, 255, 255], .35); for (const z of [100, 60, 35, 20, 12, 7, 3, .5, -1]) { setLayer(z); for (let i = 0; i < 9; i++) { const x = ((rnd(i * 3 + z) - .5) * 30 * (z + 12) / 12) + ((T * .5) % 6) - 3, w = (.4 + rnd(i * 7 + z) * .8) * (1 + z * .08);
  X.beginPath(); X.moveTo(x - w, .02); X.quadraticCurveTo(x, -.02, x + w, .02); X.strokeStyle = col(hi); lw(3); X.stroke(); } } }
function farWorld(o = {}) {
  const w = o.w || 'meadow'; const so = { sx: o.sx, sy: o.sy, sr: o.sr };
  if (w === 'room' || w === 'hall') {
    if (w === 'room') { parlor({ wall: '#5a6a80', wall2: '#4e5e72' }); }
    else { parlor({ wall: '#8a6a52', wall2: '#7a5c46' }); for (const x of [-2.6, 2.6]) column(x, 4); }
    return; }
  sky();
  if (o.ecl !== undefined) { eclSun(o.ecl, so); sunStars(o.stars || 0, o.shift || 0, so); }
  if (w === 'meadow') { ridge(2400, '#6f8aa8', -60, 70, 0.0016, 2.1, .4); ridge(900, '#5a8a5a', -30, 40, 0.004, 7.1, .3); lawn(500, '#6a9a58');
    for (const [x, s] of [[-11, 1.1], [-7, .8], [8, 1.0], [12, 1.3]]) roundTree(40, x, s); lawn(30, '#78a85e'); }
  else if (w === 'krim') { ridge(2600, '#a08a6a', -80, 110, 0.0014, 3.3, .4); lawn(900, '#2f74b4'); seaWaves('#2f74b4');
    lawn(70, '#d8c48a'); for (const [x, s] of [[-9, .9], [10, 1.1]]) { setLayer(70); rect(x - 2 * s, -2.4 * s, 4 * s, 2.4 * s); fillInk(col('#f2ece0'), 2.2, PLUM); rect(x - 2.2 * s, -2.6 * s, 4.4 * s, .3 * s); fillInk(col('#b0583a'), 2.2, PLUM); }
    lawn(20, '#e0cc92'); }
  else if (w === 'sea') { ridge(6000, '#7a9ab8', -10, 20, 0.001, 3.3, .5); lawn(3000, '#2a6aa8'); seaWaves('#2a6aa8'); }
  else if (w === 'island') { setLayer(700); X.beginPath(); X.moveTo(-500, 0); X.quadraticCurveTo(-120, -40, -60, -170); X.quadraticCurveTo(-30, -230, 0, -240); X.quadraticCurveTo(40, -200, 90, -120); X.quadraticCurveTo(200, -30, 500, 0); X.closePath(); fillInk(col('#3a7a4a'), 2.4, PLUM);
    lawn(1500, '#2f74b4'); seaWaves('#2f74b4'); lawn(60, '#e8d8a0'); for (const [x, s, l] of [[-7, 1.0, .18], [-4.6, .8, -.12], [6.5, 1.1, -.2], [9, .9, .1]]) palm(x, 30, s, l); lawn(10, '#efe0aa'); }
  else if (w === 'city') { lawn(1500, '#7a8290'); const cs = ['#8a7a6a', '#6a6a7a', '#9a8070', '#7a6a62', '#5a6070'];
    for (let i = 0; i < 9; i++) { const x = -28 + i * 7, h = 12 + rnd(i * 3) * 14; setLayer(120); rect(x - 3, -h, 6, h); fillInk(col(cs[i % 5]), 2.4, PLUM);
      for (let r = 0; r < Math.floor(h / 2.2); r++) for (let c2 = 0; c2 < 3; c2++) { rect(x - 2.2 + c2 * 1.6, -h + 1 + r * 2.2, .8, 1.1); X.fillStyle = NIGHT > .3 || GOLD > .5 ? (rnd(i * 50 + r * 3 + c2) > .35 ? '#ffd27a' : col('#2a2e44')) : col('#3a4466'); X.fill(); } }
    lawn(25, '#8a8a92'); }
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bd = B('dark'), bc = B('crimea'), bk = B('war'), bl = B('luck'), bt = B('trip'), bo = B('clouds'), br = B('result'), bf = B('fame'), bx = B('payoff');
  const tDarf = w('Darf'), tSonnenf = w('Sonnenfinsternis'), tGucken = w('gucken'), tEine = w('Eine'), tAlbert = w('Albert'), tWelt = w('weltberühmt'), tUnd = w('Und', bh.s), tKrieg = w('Krieg', bh.s), tBlamage = w('Blamage'),
    tWeisst = w('Weißt'), tBeh = w('behauptet'), tDie = w('Die', bw.s), tSchwer = w('schwer'), tLicht = w('Licht', bw.s), tAblenkt = w('ablenkt'),
    tSehen = w('Sehen'), tSterne = w('Sterne', bd.s), tNur = w('nur', bd.s), tMond = w('Mond'), tVerdeckt = w('verdeckt'),
    tAugust = w('August'), t1914 = w('1914'), tDer = w('Der', bc.s), tFreund = w('Freundlich'), tReist = w('reist', bc.s), tKrim = w('Krim'), tMessen = w('messen'),
    tDoch = w('Doch'), tWeltkrieg = w('Weltkrieg'), tRussen = w('Russen'), tFest = w('fest'), tDieM = w('Die', bk.s + 3.5), tMessung = w('Messung'), tFaellt = w('fällt'),
    tZum = w('Zum'), tGlueck = w('Glück'), tDenn = w('Denn'), tFalsch = w('falsch'), tHalbe = w('halbe'), tErst = w('Erst', bl.s), t1915 = w('1915'), tKorr = w('korrigiert'),
    tMai = w('Mai'), tAusg = w('Ausgerechnet'), tBrit = w('britische'), tPruef = w('prüfen'), tBerlin = w('Berlin', bt.s), tEin = w('Ein', bt.s), tPrinc = w('Príncipe', bt.s), tAfrika = w('Afrika'), tBras = w('Brasilien'),
    tRegnet = w('regnet'), tErst2 = w('Erst', bo.s), tReissen = w('reißen'), tWolken = w('Wolken', bo.s), tAuf = w('auf', bo.s + 3), tVon = w('Von'), t16 = w('16'), tZwei = w('zwei'), tBrauch = w('brauchbar'),
    tNov = w('November'), tVerk = w('verkünden'), tLondon = w('London'), tDie3 = w('Die', br.s + 2), tVersch = w('verschoben'), tSo = w('So'), tVorh = w('vorhergesagt'),
    tNY = w('New'), tTitelt = w('titelt'), tLichter = w('Lichter'), tSchief = w('schief'), tEinst4 = w('Einstein', bf.s), tNacht = w('Nacht'), tStar = w('Weltstar'),
    tEin2 = w('Ein', bx.s), tVersteckt = w('versteckte'), tFehler = w('Fehler'), tWolken2 = w('Wolken', bx.s), tVerdorben = w('verdorben'), tUnd2 = w('Und', bx.s), tNobel = w('Nobelpreis'), tEnde = w('Ende', bx.s), tGanz = w('ganz', bx.s), tAnderes = w('anderes');
  KICKS = [{ t: tDarf, a: 6 }, { t: tSonnenf, a: 7 }, { t: tEine, a: 8 }, { t: tWelt, a: 12 }, { t: tKrieg, a: 13 }, { t: tBlamage, a: 10 }, { t: tSchwer, a: 8 }, { t: tAblenkt, a: 9 }, { t: tMond, a: 10 }, { t: tVerdeckt, a: 8 },
    { t: t1914, a: 8 }, { t: tFreund, a: 7 }, { t: tKrim, a: 7 }, { t: tWeltkrieg, a: 15 }, { t: tFest, a: 11 }, { t: tFaellt, a: 10 }, { t: tGlueck, a: 9 }, { t: tFalsch, a: 12 }, { t: tHalbe, a: 9 }, { t: tKorr, a: 8 },
    { t: tMai, a: 7 }, { t: tBrit, a: 8 }, { t: tBerlin, a: 9 }, { t: tPrinc, a: 6 }, { t: tBras, a: 6 }, { t: tRegnet, a: 9 }, { t: tReissen, a: 11 }, { t: t16, a: 7 }, { t: tZwei, a: 11 },
    { t: tLondon, a: 8 }, { t: tVersch, a: 13 }, { t: tVorh, a: 9 }, { t: tLichter, a: 9 }, { t: tSchief, a: 12 }, { t: tStar, a: 13 }, { t: tFehler, a: 10 }, { t: tVerdorben, a: 10 }, { t: tNobel, a: 9 }, { t: tAnderes, a: 16 }];
  TREMORS = [{ a: tKrieg - .1, b: tBlamage + .8, amp: 1.6 }, { a: tMond - .1, b: tMond + 1.0, amp: 1.5 }, { a: tWeltkrieg - .1, b: tWeltkrieg + 1.2, amp: 2.6 }, { a: tFalsch - .1, b: tFalsch + .8, amp: 2.0 },
    { a: tRegnet - .1, b: tRegnet + .9, amp: 1.4 }, { a: tReissen - .1, b: tReissen + 1.0, amp: 1.8 }, { a: tVersch - .1, b: tVersch + 1.0, amp: 2.2 }, { a: tStar - .1, b: tStar + .8, amp: 2.0 }, { a: tAnderes - .1, b: tAnderes + 1.3, amp: 2.4 }];
  DANGER = [tKrieg, tWeltkrieg, tFest, tFalsch, tRegnet];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .05 }), GOLDL = () => ({ gold: .45 }), WAR = () => ({ gold: .3, night: .35 }), ROOM = () => ({ gold: .2 }), RAINY = () => ({ night: .35 });
  const ECL = (k) => ({ night: .78 * Math.pow(k, 3) });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const ek = (t, t0, d = 1.2) => sst((t - t0) / d);
  SHOTS = [
    // H1 2026: Leute mit Finsternis-Brillen
    { s: 0, e: tEine - .05, light: () => ECL(.55), cam: C(0, tEine, -10.0, -9.4, -2), fx: () => qmarks(0, -2.35, -2.3, tGucken - .2, 3, .25),
      draw: t => { bgPass({ w: 'meadow', ecl: .55 + .08 * (t / 4) });
        P(heute, { x: -1.0, face: 1, pose: 'up', expr: 'grin' }); P(heuteF, { x: .05, face: 1, pose: 'point', expr: 'shock', z: -2.45 }); P(heuteK, { x: 1.0, face: -1, pose: 'cheer', expr: 'grin', z: -2.5 });
        L1(.1, '2026: SONNENFINSTERNIS', .42); L2(t, tDarf, 'DARF MAN DA HINGUCKEN?', .38, '#8ad8ff'); } },
    // H2 andere Finsternis -> weltberühmt
    { s: tEine - .05, e: tUnd - .05, light: t => ECL(ek(t, tEine, 1.0)), cam: C(tEine, tUnd, -10.2, -9.5, 2), fx: () => { sparkle(0, -2.3, -2.3, tWelt, .7, 9); flash(tWelt, .35); },
      draw: t => { const k = ek(t, tEine, 1.0); bgPass({ w: 'meadow', ecl: .55 + .45 * k, stars: k });
        P(physiker, { x: .05, face: 1, pose: t > tWelt ? 'cheer' : 'idle', expr: t > tWelt ? 'grin' : 'smile', jump: t > tWelt ? -.1 * Math.abs(Math.sin((t - tWelt) * 7)) : 0 });
        L1(tEine, 'EINE ANDERE FINSTERNIS…', .42); if (t > tAlbert - .1) L2(t, tWelt - .1, 'MACHTE EINSTEIN WELTBERÜHMT', .34, '#ffe14d'); } },
    // H3 ein Krieg rettete ihn
    { s: tUnd - .05, e: bw.s, light: WAR, cam: C(tUnd, bw.s, -9.8, -9.3, -3), fx: () => { flash(tKrieg, .4, '255,60,60'); },
      draw: t => { bgPass({ w: 'krim' }); for (let i = 0; i < 4; i++) P(soldat, { x: 2.6 + i * .7 - (t - tUnd) * .5, z: 6, face: -1, walk: T * 7 + i, pose: 'hold', item: 'rifle', expr: 'neutral' });
        P(physiker, { x: -.4, face: 1, pose: 'shock', expr: t > tBlamage ? 'worried' : 'shock' }); sweat(-.2, -2.05, -2.5, tBlamage - .2);
        L1(tUnd, 'UND DAVOR RETTETE IHN…', .42); L2(t, tKrieg - .1, 'EIN KRIEG?!', .7, '#ff5a4a'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tDie - .05, light: ROOM, cam: C(bw.s, tDie, -10.0, -9.5, 2), fx: () => qmarks(.6, -2.45, -2.3, tWeisst + .1, 3, .25),
      draw: t => { bgPass({ w: 'room' }); board(0, -3.0, -2.3, 2.8, 1.6, () => { chalkTxt('?', 0, .2, .9); });
        P(physiker, { x: -.6, face: 1, pose: t > tBeh ? 'point' : 'idle', item: 'chalk', expr: 'smile' }); L1(tWeisst, 'WEISST DU, WARUM?', .5); } },
    // W2 Sonne lenkt Licht ab (Tafel)
    { s: tDie - .05, e: bd.s, light: ROOM, cam: C(tDie, bd.s, -10.0, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); const k = clamp((t - tLicht + .2) / 1.0, 0, 1);
        board(0, -3.0, -2.3, 2.8, 1.6, (bw2, bh2) => { ell(-.25, .2, .32, .32); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); chalkTxt('SONNE', -.25, .65, .12);
          star4(1.05, -.55, .12, 1, '255,240,150'); // echter Stern
          if (k > 0) { X.beginPath(); X.moveTo(1.05, -.55); const n = 30; for (let i = 1; i <= n * k; i++) { const u = i / n, px = lerp(1.05, -1.2, u), py = lerp(-.55, -.05, u) - Math.sin(u * PI) * .0 + (u > .45 ? (u - .45) * .55 : 0); X.lineTo(px, py - Math.exp(-Math.pow((px + .25) / .35, 2)) * .25 + .02); }
            X.strokeStyle = '#ffe14d'; X.lineWidth = .04; X.stroke(); }
          if (k > .95) { X.setLineDash([.06, .05]); X.beginPath(); X.moveTo(-1.2, .25); X.lineTo(1.25, -.85); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .025; X.stroke(); X.setLineDash([]); star4(1.25, -.85, .09, .7); chalkTxt('Auge', -1.15, .55, .11); } });
        P(physiker, { x: -1.15, face: 1, pose: 'point', item: 'chalk', expr: 'grin' });
        if (t > tSchwer - .2) L1(tSchwer - .1, 'DIE SONNE IST SO SCHWER…', .4); L2(t, tAblenkt - .1, 'LICHT WIRD ABGELENKT!', .42, '#ffe14d'); } },
    // D1 Sterne nur bei Finsternis sichtbar
    { s: bd.s, e: bc.s, light: t => ECL(ek(t, tMond - .4, .8)), cam: C(bd.s, bc.s, -10.2, -9.5, 2), fx: () => { if (T > tMond - .3 && T < tMond + 1.2) sparkle(0, -4.0, -2.3, tMond + .3, .7, 8); },
      draw: t => { const k = ek(t, tMond - .4, .8); bgPass({ w: 'meadow', ecl: k, stars: clamp((k - .8) * 5, 0, 1) });
        P(physiker, { x: -.9, face: 1, pose: k > .9 ? 'cheer' : 'up', expr: k > .9 ? 'grin' : 'worried' }); P(freundlich, { x: .9, face: -1, pose: 'up', expr: k > .9 ? 'shock' : 'neutral', z: -2.5 });
        L1(tSehen, 'STERNE NEBEN DER SONNE?', .42); L2(t, tMond - .1, 'NUR BEI FINSTERNIS!', .46, '#8ad8ff'); } },
    // K1 Krim, August 1914
    { s: bc.s, e: tDer - .05, light: GOLDL, cam: C(bc.s, tDer, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'krim' }); wallCal(0, -2.9, -2.25, 1.15, '1914', 'AUGUST', gk(bc.s + .1), '#3a7ac8'); L1(tAugust, 'AUGUST 1914', .56); } },
    // K2 Freundlich mit Teleskop
    { s: tDer - .05, e: bk.s, light: GOLDL, cam: C(tDer, bk.s, -10.0, -9.4, 2), fx: () => sparkle(.75, -2.2, -2.3, tFreund, .5, 7),
      draw: t => { bgPass({ w: 'krim' }); telescope(.75, -2.3, 1.0, -.7); P(freundlich, { x: -.55, face: 1, pose: 'point', expr: 'grin' });
        if (t > tMessen - .5) thought(-.2, -3.3, -2.2, tMessen - .5, .85, () => { ell(0, 0, .2, .2); X.fillStyle = '#1c1830'; X.fill(); X.strokeStyle = '#ffffff'; X.lineWidth = .04; X.stroke(); star4(.42, -.18, .08, 1, '255,225,77'); });
        L1(tDer, 'ASTRONOM ERWIN FREUNDLICH', .38); if (t > tKrim - .1) L2(t, tKrim - .1, 'AUF DER KRIM', .56, '#ffe14d'); } },
    // X1 Krieg bricht aus
    { s: bk.s, e: tRussen - .05, light: WAR, cam: C(bk.s, tRussen, -9.8, -9.3, -3), fx: () => { flash(tWeltkrieg, .45, '255,60,60'); },
      draw: t => { bgPass({ w: 'krim' }); for (let i = 0; i < 5; i++) P(soldat, { x: 2.5 + i * .75 - (t - bk.s) * .7, z: 4, face: -1, walk: T * 7 + i, pose: 'hold', item: 'rifle', expr: 'neutral' });
        telescope(.75, -2.3, 1.0, -.7); P(freundlich, { x: -.55, face: 1, pose: t > tWeltkrieg ? 'shock' : 'point', expr: t > tWeltkrieg ? 'shock' : 'grin' });
        L1(bk.s, 'DOCH KURZ VORHER…', .46); L2(t, tWeltkrieg - .1, 'ERSTER WELTKRIEG!', .5, '#ff5a4a'); } },
    // X2 Festnahme
    { s: tRussen - .05, e: tDieM - .05, light: WAR, cam: C(tRussen, tDieM, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'krim' }); P(soldat, { x: .65, face: -1, pose: 'point', expr: 'neutral' }); P(soldat, { x: 1.35, face: -1, pose: 'hold', item: 'rifle', expr: 'neutral', z: -2.4, seed: 23 });
        P(freundlich, { x: -.6, face: 1, pose: 'up', expr: 'shock' }); L1(tRussen, 'DIE RUSSEN NEHMEN SIE', .42); L2(t, tFest - .1, 'FEST!', .8, '#ff5a4a'); } },
    // X3 Messung fällt aus
    { s: tDieM - .05, e: bl.s, light: WAR, cam: C(tDieM, bl.s, -9.8, -9.4, -2), fx: () => {},
      draw: t => { bgPass({ w: 'krim' }); telescope(-.1, -2.3, 1.0, .35 * sst((t - tDieM) / .5)); P(soldat, { x: 1.15, face: -1, pose: 'hold', item: 'rifle', expr: 'neutral' });
        cross(-.1, -1.4, -2.2, .5, clamp((t - tFaellt) / .4, 0, 1)); L1(tDieM, 'DIE MESSUNG', .54); L2(t, tFaellt - .1, 'FÄLLT AUS!', .66, '#ff5a4a'); } },
    // G1 Zum Glück für Einstein
    { s: bl.s, e: tDenn - .05, light: ROOM, cam: C(bl.s, tDenn, -10.0, -9.5, 2), fx: () => sparkle(0, -2.4, -2.3, tGlueck, .6, 8),
      draw: t => { bgPass({ w: 'room' }); board(0, -3.0, -2.3, 2.8, 1.6, () => { chalkTxt('ABLENKUNG:', 0, -.35, .2); chalkTxt('0,83″', 0, .25, .5); });
        P(physiker, { x: -.7, face: 1, pose: 'cheer', expr: 'grin' }); L1(bl.s, 'ZUM GLÜCK', .56); L2(t, tGlueck + .2, 'FÜR EINSTEIN!', .5, '#7aff8a'); } },
    // G2 Rechnung falsch, nur die Hälfte
    { s: tDenn - .05, e: tErst - .05, light: () => ({ gold: .2, night: .25 }), cam: C(tDenn, tErst, -9.8, -9.3, -3), fx: () => { flash(tFalsch, .3, '255,60,60'); },
      draw: t => { bgPass({ w: 'room' }); board(0, -3.0, -2.3, 2.8, 1.6, () => { chalkTxt('ABLENKUNG:', 0, -.35, .2); chalkTxt('0,83″', 0, .25, .5); }); cross(0, -2.85, -2.25, .55, clamp((t - tFalsch) / .4, 0, 1));
        P(physiker, { x: -.7, face: 1, pose: 'shock', expr: 'shock' }); sweat(-.5, -2.05, -2.5, tFalsch);
        L1(tDenn, 'SEINE RECHNUNG WAR', .46); L2(t, tFalsch - .1, t < tHalbe - .1 ? 'FALSCH!' : 'NUR DIE HÄLFTE!', t < tHalbe - .1 ? .8 : .5, '#ff5a4a'); } },
    // G3 Ende 1915 korrigiert
    { s: tErst - .05, e: bt.s, light: ROOM, cam: C(tErst, bt.s, -10.0, -9.5, 2), fx: () => sparkle(.3, -3.0, -2.2, tKorr, .7, 8),
      draw: t => { bgPass({ w: 'room' }); const k = clamp((t - tKorr) / .4, 0, 1); board(.25, -3.0, -2.3, 2.4, 1.6, () => { chalkTxt('ABLENKUNG:', 0, -.35, .2); chalkTxt(k > .5 ? '1,75″' : '0,83″', 0, .25, .5, k > .5 ? '#ffe14d' : '#f4f4ec'); if (k > .5) chalkTxt('× 2', .85, .6, .22, '#7aff8a'); });
        wallCal(-1.25, -2.7, -2.25, .7, '1915', 'ENDE', gk(tErst), '#3a7ac8'); P(physiker, { x: -.8, face: 1, pose: 'point', item: 'chalk', expr: 'grin', z: -2.5 });
        L1(tErst, 'ENDE 1915:', .52); L2(t, tKorr - .1, 'KORRIGIERT!', .6, '#7aff8a'); } },
    // T1 Mai 1919, britische Forscher
    { s: bt.s, e: tEin - .05, light: DAY, cam: C(bt.s, tEin, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'sea' }); telescope(-.15, -2.35, .9, -.6); P(brite, { x: -.95, face: 1, pose: 'point', expr: 'grin' }); P(brite2, { x: .85, face: -1, pose: 'hold', item: 'plan', expr: 'smile', z: -2.5 });
        if (t < tAusg - .1) L1(bt.s, 'MAI 1919', .6); else L1(tAusg, 'AUSGERECHNET BRITEN', .42); if (t > tPruef - .1) L2(t, tPruef - .1, 'PRÜFEN DIE THEORIE AUS BERLIN', .32, '#ffe14d'); } },
    // T2 Schiff: Príncipe & Brasilien
    { s: tEin - .05, e: bo.s, light: DAY, cam: C(tEin, bo.s, -10.2, -9.6, 2, -.2, .3), fx: () => {},
      draw: t => { bgPass({ w: 'sea' }); shipB(-.3 + (t - tEin) * .25, -1.2, .65, 1); L1(tEin, 'ZWEI TEAMS:', .52);
        if (t > tPrinc - .1) L2(t, tPrinc - .1, t < tBras - .1 ? 'PRÍNCIPE (AFRIKA)' : 'UND BRASILIEN', .48, '#ffe14d'); } },
    // O1 Regen auf Príncipe
    { s: bo.s, e: tErst2 - .05, light: RAINY, cam: C(bo.s, tErst2, -9.8, -9.3, -2), fx: () => rain(1),
      draw: t => { bgPass({ w: 'island', ecl: .7 }); cloudBlob(0, -4.0, -1.0, 2.2, col('#5a5e78', 0, 0)); telescope(.2, -2.35, .9, -.8); P(brite, { x: -.8, face: 1, pose: 'shock', expr: 'worried' }); P(brite2, { x: 1.05, face: -1, pose: 'idle', expr: 'worried', z: -2.5 });
        L1(bo.s, 'PRÍNCIPE', .6); L2(t, tRegnet - .1, 'ES REGNET!', .66, '#8ad8ff'); } },
    // O2 Wolken reißen auf
    { s: tErst2 - .05, e: tVon - .05, light: t => ECL(.96 + .04 * ek(t, tErst2, .5)), cam: C(tErst2, tVon, -10.2, -9.5, 2), fx: () => { rain(1 - sst((T - tReissen) / .6)); sparkle(0, -4.2, -2.0, tAuf, .8, 9); },
      draw: t => { const k = ek(t, tReissen - .2, .9); bgPass({ w: 'island', ecl: 1 }); cloudBlob(-1.2 - 2.2 * k, -4.1, -1.0, 2.0, col('#5a5e78', 0, 0)); cloudBlob(1.2 + 2.2 * k, -3.9, -1.0, 2.0, col('#4e5270', 0, 0));
        telescope(.2, -2.35, .9, -.8); P(brite, { x: -.8, face: 1, pose: k > .5 ? 'cheer' : 'up', expr: k > .5 ? 'grin' : 'worried' }); P(brite2, { x: 1.05, face: -1, pose: k > .5 ? 'cheer' : 'up', expr: k > .5 ? 'grin' : 'neutral', z: -2.5 });
        L1(tErst2, 'WÄHREND DER FINSTERNIS', .42); L2(t, tReissen, 'WOLKEN REISSEN AUF!', .46, '#ffe14d'); } },
    // O3 16 Fotos, 2 brauchbar
    { s: tVon - .05, e: br.s, light: ROOM, cam: C(tVon, br.s, -10.0, -9.5, -2), capY: 1500, fx: () => {},
      draw: t => { bgPass({ w: 'room' }); plates(0, -2.95, -2.3, 1.15, clamp((t - tVon) / 1.0, 0, 1), t > tZwei - .1 ? [5, 10] : []);
        P(brite, { x: -1.25, face: 1, pose: 'hold', item: 'plate', expr: t > tZwei ? 'grin' : 'worried', z: -2.5 });
        L1(tVon, '16 FOTOS', .56); if (t > tZwei - .1) L2(t, tZwei - .1, 'NUR 2 BRAUCHBAR!', .5, '#7aff8a'); } },
    // R1 London, November 1919
    { s: br.s, e: tDie3 - .05, light: ROOM, cam: C(br.s, tDie3, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'hall' }); wallCal(1.15, -2.8, -2.25, .8, '1919', 'NOVEMBER', gk(br.s + .1), '#c8282e'); lectern(-.1, -2.45); P(brite, { x: -.1, face: 1, pose: t > tVerk ? 'up' : 'idle', expr: 'grin', z: -2.6 });
        P(herr, { x: -1.25, face: 1, pose: 'idle', expr: 'neutral', z: -2.3 }); L1(br.s, 'LONDON, NOV. 1919', .48); } },
    // R2 Sterne verschoben
    { s: tDie3 - .05, e: bf.s, light: () => ECL(1), cam: C(tDie3, bf.s, -10.0, -9.5, -2), fx: () => { flash(tVersch, .3); sparkle(0, -4.0, -2.2, tVorh, .8, 9); },
      draw: t => { bgPass({ w: 'meadow', ecl: 1, stars: 1, shift: sst((t - tVersch + .3) / .6) });
        P(brite, { x: -.85, face: 1, pose: 'point', item: 'plate', expr: 'grin' }); P(physiker, { x: .9, face: -1, pose: t > tVorh ? 'cheer' : 'idle', expr: t > tSo ? 'grin' : 'smile', z: -2.5 });
        L1(tDie3, 'DIE STERNE SIND', .52); L2(t, tVersch - .1, t < tSo - .1 ? 'VERSCHOBEN!' : 'WIE VORHERGESAGT!', .52, t < tSo - .1 ? '#ffe14d' : '#7aff8a'); } },
    // F1 New York Zeitung
    { s: bf.s, e: tEinst4 - .05, light: GOLDL, cam: C(bf.s, tEinst4, -10.0, -9.4, 2), capY: 1540, fx: () => { flash(tSchief, .3); },
      draw: t => { bgPass({ w: 'city' }); newspaper(0, -2.95, -2.25, 1.2, gk(tTitelt - .1), 'LICHTER AM HIMMEL', 'ALLE SCHIEF!');
        setLayer(-2.2, 0); for (let i = 0; i < 3; i++) { const k2 = clamp((t - tSchief) / .4, 0, 1); X.save(); X.translate(-.9 + i * .9, -4.0 + Math.sin(i) * .1); X.rotate(k2 * (.5 - i * .4)); star4(0, 0, .16, 1, '255,225,77'); X.restore(); }
        P(reporter, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); L1(bf.s, 'NEW YORK', .56); } },
    // F2 Weltstar
    { s: tEinst4 - .05, e: bx.s, light: GOLDL, cam: C(tEinst4, bx.s, -9.6, -9.2, -3), fx: () => { for (const [x, d] of [[-1.1, 0], [1.2, .25], [-.3, .5], [.9, .7]]) flashBulb(x, -1.8, -2.2, tEinst4 + d); sparkle(0, -2.4, -2.3, tStar, .8, 10); },
      draw: t => { bgPass({ w: 'city' }); P(physiker, { x: 0, face: 1, pose: t > tStar ? 'cheer' : 'wave', expr: 'grin' });
        P(reporter, { x: -1.15, face: 1, pose: 'hold2', item: 'camera', expr: 'grin', z: -2.4 }); P(reporter, { x: 1.2, face: -1, pose: 'hold2', item: 'camera', expr: 'grin', z: -2.45, c: '#4a5a6a', seed: 43 });
        L1(tNacht - .3, 'ÜBER NACHT', .54); L2(t, tStar - .1, 'EIN WELTSTAR!', .64, '#ffe14d'); } },
    // P1 Krieg versteckte Fehler
    { s: bx.s, e: tWolken2 - .05, light: WAR, cam: C(bx.s, tWolken2, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'krim' }); board(.35, -3.0, -2.3, 2.0, 1.2, () => { chalkTxt('0,83″', 0, .15, .42); }); const k = clamp((t - tVersteckt) / .5, 0, 1);
        if (k > 0) { setLayer(-2.25, 0); rect(.35 - 1.05, -3.65, 2.1 * k, 1.3); X.fillStyle = col('#6a6e52', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
        P(soldat, { x: -.85, face: 1, pose: 'push', expr: 'neutral' }); L1(bx.s, 'EIN KRIEG VERSTECKTE', .44); L2(t, tFehler - .1, 'SEINEN FEHLER', .56, '#ff5a4a'); } },
    // P2 Wolken fast verdorben
    { s: tWolken2 - .05, e: tUnd2 - .05, light: () => ECL(1), cam: C(tWolken2, tUnd2, -10.0, -9.5, -2), fx: () => rain(.6),
      draw: t => { const k = Math.sin(clamp((t - tWolken2) / 1.4, 0, 1) * PI); bgPass({ w: 'island', ecl: 1 }); cloudBlob(-2.6 + 2.4 * k, -4.0, -1.0, 2.0, col('#5a5e78', 0, 0));
        telescope(.3, -2.35, .9, -.8); P(brite, { x: -.75, face: 1, pose: 'shock', expr: 'shock' }); sweat(-.55, -2.05, -2.5, tWolken2);
        L1(tWolken2, 'WOLKEN HÄTTEN', .52); L2(t, tVerdorben - .2, 'FAST ALLES VERDORBEN', .42, '#8ad8ff'); } },
    // P3 Nobelpreis für etwas ganz anderes
    { s: tUnd2 - .05, e: 999, light: () => ({ gold: .5 }), cam: C(tUnd2, tUnd2 + 5, -10.2, -9.5, 2), fx: () => { if (T > tAnderes - .1) qmarks(.15, -2.45, -2.3, tAnderes, 3, .25); flash(tAnderes, .35); sparkle(0, -3.2, -2.2, tNobel, .7, 8); },
      draw: t => { bgPass({ w: 'hall' }); P(physiker, { x: -.3, face: 1, pose: t > tAnderes ? 'up' : 'hold', item: t > tAnderes ? null : 'medal', expr: t > tAnderes ? 'shock' : 'grin' });
        if (t > tAnderes) { setLayer(-2.4, 0); X.save(); X.translate(.55, -1.0); X.rotate(.3); ell(0, 0, .13, .13); X.fillStyle = '#f2c230'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); }
        P(herr, { x: 1.0, face: -1, pose: 'point', expr: 'neutral', z: -2.45 });
        L1(tUnd2, 'UND DER NOBELPREIS?', .46); L2(t, tGanz - .2, 'FÜR ETWAS GANZ ANDERES!', .4, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}

build();
window.render = render;
