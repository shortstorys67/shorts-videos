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
// ===== lib: aus krippe-greccio =====
// ---------- hats ----------
const _hatK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tonsure') { // Mönch: Haarkranz + Kapuze im Nacken
    X.beginPath(); X.ellipse(0, top + .3 * HH, .53 * hw, .3 * HH, 0, PI * 1.02, PI * 1.98); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .1 * hw; X.stroke();
    X.beginPath(); X.moveTo(-.52 * hw, top + .55 * HH); X.quadraticCurveTo(-.62 * hw, top + 1.0 * HH, -.3 * hw, top + 1.12 * HH); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); return; }
  if (t === 'beret') { // Adliger 1223
    X.beginPath(); X.ellipse(.06 * hw, top + .08 * HH, .6 * hw, .22 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#8a2030', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.3 * hw, top - .05 * HH); X.quadraticCurveTo(.7 * hw, top - .6 * HH, .45 * hw, top - .75 * HH); X.strokeStyle = col('#f2e6c0', 0, 0); X.lineWidth = .07 * hw; X.stroke(); X.restore(); return; }
  if (t === 'hood') { // Bauer/Hirte mit Kapuze
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col(f === 1 ? '#7a6a4a' : f, 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'veil') { // Frau 1223
    X.beginPath(); X.moveTo(-.6 * hw, top + .9 * HH); X.quadraticCurveTo(-.62 * hw, top - .15 * HH, 0, top - .12 * HH); X.quadraticCurveTo(.62 * hw, top - .15 * HH, .6 * hw, top + .9 * HH);
    X.lineTo(.48 * hw, top + .9 * HH); X.quadraticCurveTo(.5 * hw, top + .1 * HH, 0, top + .08 * HH); X.quadraticCurveTo(-.5 * hw, top + .1 * HH, -.48 * hw, top + .9 * HH); X.closePath(); X.fillStyle = col('#d8cfb8', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'prophet') { // Kapuze + Bart
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col('#6a5a7a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.1 * hw, top + .78 * HH); X.quadraticCurveTo(.05 * hw, top + 1.45 * HH, .26 * hw, top + 1.4 * HH); X.quadraticCurveTo(.38 * hw, top + 1.05 * HH, .36 * hw, top + .78 * HH); X.closePath();
    X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'tricorn') { // Beamter 1782 mit Perücke
    for (const s of [-1, 1]) { ell(s * .5 * hw, top + .5 * HH, .12 * hw, .1 * HH); X.fillStyle = '#f2f0ea'; X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.72 * hw, top + .12 * HH); X.quadraticCurveTo(-.5 * hw, top - .42 * HH, 0, top - .3 * HH); X.quadraticCurveTo(.5 * hw, top - .42 * HH, .72 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .02 * HH, -.72 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#24222c', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.68 * hw, top + .1 * HH); X.quadraticCurveTo(0, -.0 * HH + top, .68 * hw, top + .1 * HH); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .04 * hw; X.stroke(); X.restore(); return; }
  X.restore(); return _hatK(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'torch') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.02, .25); X.lineTo(.04, -.45); X.strokeStyle = col('#6a4428', 0, 0); X.lineWidth = .06; X.stroke();
    const fl = 1 + .15 * Math.sin(T * 17 + (p.seed || 0)); X.beginPath(); X.moveTo(-.06, -.45); X.quadraticCurveTo(-.08, -.6 * fl, .05, -.78 * fl); X.quadraticCurveTo(.14, -.58 * fl, .13, -.45); X.closePath(); X.fillStyle = '#ffb02a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    ell(.04, -.52, .04, .07); X.fillStyle = '#fff2b0'; X.fill(); X.restore(); return; }
  if (t === 'scroll') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; X.save(); X.translate(cx, cy); rect(-.26, -.34, .52, .5); X.fillStyle = '#f2e6c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    for (const yy of [-.34, .16]) { rect(-.29, yy - .03, .58, .06); X.fillStyle = '#d8c090'; X.fill(); X.stroke(); }
    X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.18, -.24 + i * .07); X.lineTo(.18 - (i % 2) * .08, -.24 + i * .07); } X.strokeStyle = 'rgba(60,40,30,.7)'; X.lineWidth = .015; X.stroke();
    ell(.12, .06, .05, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  if (t === 'cribc') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) + .02; X.save(); X.translate(cx, cy); miniCribShape(.62); X.restore(); return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .05, r[1] - .12); X.beginPath(); X.moveTo(0, .12); X.lineTo(.08, -.02); X.strokeStyle = col('#4a3020', 0, 0); X.lineWidth = .04; X.stroke(); ell(.13, -.1, .1, .1); X.fillStyle = 'rgba(200,230,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); X.restore(); return; }
  if (t === 'book') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; X.save(); X.translate(cx, cy); X.rotate(p.flip ? PI : 0); rect(-.22, -.15, .44, .3); X.fillStyle = col('#7a2a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    rect(-.2, -.13, .4, .26); X.fillStyle = '#f4ecd6'; X.fill(); X.beginPath(); X.moveTo(0, -.13); X.lineTo(0, .13); X.stroke(); X.restore(); return; }
  return _itemK(t, hands, h, p);
};
// ---------- characters ----------
function openBook(x, y, z, s, k, head, cross_ = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.62, -.34); X.quadraticCurveTo(-.3, -.42, 0, -.34); X.quadraticCurveTo(.3, -.42, .62, -.34); X.lineTo(.62, .36); X.quadraticCurveTo(.3, .3, 0, .38); X.quadraticCurveTo(-.3, .3, -.62, .36); X.closePath(); X.fillStyle = '#7a2a2a'; X.fill(); X.stroke();
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(d * .3, -.38, d * .58, -.3); X.lineTo(d * .58, .32); X.quadraticCurveTo(d * .3, .26, 0, .34); X.closePath(); X.fillStyle = '#f6eed8'; X.fill(); X.stroke(); }
  X.font = '800 .08px Poppins'; X.textAlign = 'center'; X.fillStyle = '#8a2a2a'; X.fillText(head, -.29, -.2);
  X.beginPath(); for (let i = 0; i < 7; i++) for (const d of [-1, 1]) { if (d < 0 && i === 0) continue; X.moveTo(d * .08 + (d < 0 ? -.44 : 0), -.18 + i * .065); X.lineTo(d * .08 + (d < 0 ? -.44 : 0) + .36 - (i % 3 === 2 ? .12 : 0), -.18 + i * .065); }
  X.strokeStyle = 'rgba(50,40,40,.55)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function scrollBig(x, y, z, s, k, head) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.5, -.4, 1, .8); X.fillStyle = '#f2e6c4'; X.fill(); X.stroke();
  for (const yy of [-.4, .4]) { rect(-.56, yy - .05, 1.12, .1); X.fillStyle = '#c8a070'; X.fill(); X.stroke(); }
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a2a2a'; X.fillText(head, 0, -.22);
  X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.38, -.1 + i * .08); X.lineTo(.38 - (i % 2) * .15, -.1 + i * .08); } X.strokeStyle = 'rgba(60,40,30,.6)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function decree(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.45, -.6, .9, 1.2); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2a3a'; X.fillText('VERORDNUNG', 0, -.42);
  X.beginPath(); for (let i = 0; i < 7; i++) { X.moveTo(-.33, -.28 + i * .09); X.lineTo(.33 - (i % 3) * .1, -.28 + i * .09); } X.strokeStyle = 'rgba(40,40,60,.6)'; X.lineWidth = .016; X.stroke();
  ell(.22, .45, .1, .1); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); X.restore(); X.textAlign = 'left'; }
function candle(x, y, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.04, -.25, .08, .25); X.fillStyle = '#f4ecd6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const f = 1 + .12 * Math.sin(T * 15 + x * 9); X.beginPath(); X.moveTo(-.03, -.27); X.quadraticCurveTo(0, -.27 - .14 * f, .03, -.27); X.closePath(); X.fillStyle = '#ffc040'; X.fill(); X.restore(); }

function church(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2e2a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.bare ? '#bab0a0' : '#d8c49a'); X.fill();
  for (let i = -3; i <= 3; i++) { const ax = i * 3.4; rect(ax - 1.0, -6, 2.0, 6); X.fillStyle = col('#6a5440'); X.fill(); X.beginPath(); X.ellipse(ax, -6, 1.0, 1.1, 0, PI, 2 * PI); X.fill(); ink(2.4, PLUM);
    rect(ax - .75, -5.6, 1.5, 3.4); X.fillStyle = col(o.bare ? '#7a8aa8' : '#e8b85a'); X.fill(); ink(2, PLUM); X.beginPath(); X.moveTo(ax, -5.6); X.lineTo(ax, -2.2); X.moveTo(ax - .75, -3.9); X.lineTo(ax + .75, -3.9); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke();
    rect(ax + 1.3, -7.5, .8, 7.5); X.fillStyle = col('#c8b48a'); X.fill(); ink(2.2, PLUM); }
  lawn(8, '#8a7a6a', -40, 40); for (const z of [7, 5.5, 4, 2.5, 1, -.5, -2, -3.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6a5a4a'); lw(2.5); X.stroke(); }
  if (!o.bare) warmGlow(.35, .5, .45); }
function hearth(x, z) { setLayer(z, 0); rect(x - 1.1, -1.6, 2.2, 1.6); fillInk(col('#8a6a5a'), 2.4, PLUM); rect(x - .7, -1.1, 1.4, 1.1); X.fillStyle = '#2a1a14'; X.fill(); ink(2, PLUM); flames(x, -.05, z - .01, .5); }
function flames(x, y, z, s) { setLayer(z, 0); for (let i = 0; i < 7; i++) { const fx = x + (rnd(i * 3) - .5) * s * 1.2, h = s * (.4 + rnd(i * 5) * .5) * (.8 + .3 * Math.sin(T * 14 + i));
  X.beginPath(); X.moveTo(fx - .1 * s, y); X.quadraticCurveTo(fx - .08 * s, y - h * .6, fx, y - h); X.quadraticCurveTo(fx + .08 * s, y - h * .6, fx + .1 * s, y); X.closePath(); X.fillStyle = i % 2 ? '#ffb02a' : '#ff6a2a'; X.fill(); } }
// ===== lib: aus nikolaus-bari =====
function boneShape(x, y, L, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); const r = L * .14;
  X.beginPath(); X.rect(-L / 2, -r * .5, L, r); X.fillStyle = '#f4eedc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ell(sx * L / 2, sy * r * .55, r * .7, r * .7); X.fillStyle = '#f4eedc'; X.fill(); X.stroke(); }
  rect(-L / 2 + r * .2, -r * .45, L - r * .4, r * .9); X.fillStyle = '#f4eedc'; X.fill(); X.restore(); }
function sarcophagus(x, z, s, open = 0, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  ell(0, 0, 1.05, .07); X.fillStyle = 'rgba(20,15,35,.35)'; X.fill();
  rect(-.95, -.8, 1.9, .8); fillInk(col(o.c || '#c8bca4'), 3, PLUM);
  rect(-.8, -.66, 1.6, .5); X.strokeStyle = col('#a89a80'); lw(3); X.stroke();
  X.beginPath(); X.moveTo(0, -.62); X.lineTo(0, -.22); X.moveTo(-.14, -.48); X.lineTo(.14, -.48); X.strokeStyle = col('#8a7a60'); lw(4); X.stroke();
  if (open > 0 && !o.empty) { for (let i = 0; i < 5; i++) { X.save(); boneShape(-.55 + i * .27, -.84 - (i % 2) * .04, .3, (rnd(i * 3) - .5) * .8); X.restore(); }
    X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -.9, .05, 0, -.9, 1.1); g.addColorStop(0, `rgba(255,220,140,${.5 * open})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-1.2, -2, 2.4, 1.6); X.restore(); }
  const lx = open * 1.1, lr = open * .5; X.save(); X.translate(lx, -.8 + open * .55); X.rotate(lr);
  X.beginPath(); X.moveTo(-1.0, 0); X.lineTo(1.0, 0); X.lineTo(.85, -.22); X.lineTo(-.85, -.22); X.closePath(); fillInk(col(o.lid || '#b8ac94'), 3, PLUM); X.restore();
  if (o.cracks) { X.beginPath(); X.moveTo(-.3, -.8); X.lineTo(-.2, -.6); X.lineTo(-.32, -.45); X.lineTo(-.18, -.3); X.strokeStyle = PLUM; lw(3); X.stroke(); }
  X.restore(); }
function basilica(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.beginPath(); X.rect(-30, -k * 14 * s, 60, k * 14 * s + .5); X.clip(); X.scale(s, s);
  const c = '#e8dcc0'; rect(-3, -6, 6, 6); fillInk(col(c), 3, PLUM); X.beginPath(); X.moveTo(-3.2, -6); X.lineTo(0, -8); X.lineTo(3.2, -6); X.closePath(); fillInk(col('#d8ccb0'), 3, PLUM);
  for (const tx of [-4.2, 4.2]) { rect(tx - 1.1, -9.5, 2.2, 9.5); fillInk(col('#e0d4b8'), 3, PLUM); rect(tx - .4, -8.8, .8, 1.2); X.fillStyle = col('#3a3456'); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(tx - 1.2, -9.5); X.lineTo(tx + 1.2, -9.5); X.lineTo(tx + 1.0, -9.9); X.lineTo(tx - 1.0, -9.9); X.closePath(); fillInk(col('#c8bca0'), 2.4, PLUM); }
  ell(0, -4.4, .8, .8); fillInk(col('#3a3456'), 3, PLUM); for (let i = 0; i < 8; i++) { const a = i * PI / 4; X.beginPath(); X.moveTo(0, -4.4); X.lineTo(Math.cos(a) * .8, -4.4 + Math.sin(a) * .8); X.strokeStyle = col('#e8dcc0'); lw(3); X.stroke(); }
  X.beginPath(); X.moveTo(-.9, 0); X.lineTo(-.9, -2.2); X.arc(0, -2.2, .9, PI, 0); X.lineTo(.9, 0); X.closePath(); fillInk(col('#5a3a26'), 3, PLUM);
  for (const ax of [-2.2, 2.2]) { X.beginPath(); X.moveTo(ax - .35, -1.2); X.lineTo(ax - .35, -2.6); X.arc(ax, -2.6, .35, PI, 0); X.lineTo(ax + .35, -1.2); X.closePath(); fillInk(col('#3a3456'), 2.4, PLUM); }
  X.restore(); }
function crypt(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a7c6a'); X.fill();
  for (let r = 0; r < 30; r++) for (let c = 0; c < 70; c++) { const y = -r * .55, x = -40 + c * 1.1 + (r % 2) * .55; X.beginPath(); X.rect(x, y - .55, 1.1, .55); X.strokeStyle = col(o.wall2 || '#6e6252'); lw(2); X.stroke(); }
  for (const ax of [-4.5, 0, 4.5]) { X.beginPath(); X.moveTo(ax - 1.6, 0); X.lineTo(ax - 1.6, -3.4); X.arc(ax, -3.4, 1.6, PI, 0); X.lineTo(ax + 1.6, 0); X.closePath(); X.fillStyle = col('#3a3040'); X.fill(); ink(3, PLUM); }
  setLayer(7.5, 0); for (const cx of [-2.25, 2.25]) { rect(cx - .35, -6, .7, 6); fillInk(col('#a89a84'), 3, PLUM); }
  lawn(7, o.floor || '#6a5e50', -40, 40); for (const z of [6, 4, 2, 0, -2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#5a4e42'); lw(2.5); X.stroke(); } }
// ===== lib: aus countdown-stummfilm =====
const gast1 = o => Object.assign({ c: '#3a7ab0', hat: 'party2', belt: null, shoe: '#2a2230', seed: 715, h: 1.76, expr: 'grin' }, o);
const gast2 = o => Object.assign({ c: '#c85a8a', hat: 'party', belt: null, shoe: '#2a2230', seed: 717, h: 1.66, expr: 'grin' }, o);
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
// ===== lib: aus neujahr-153 =====
function mapSheet(x, y, z, s, k, prog) { sheet(x, y, z, 2.6 * s, 1.7 * s, k, (w, h) => {
  rect(-w / 2 + .06, -h / 2 + .06, w - .12, h - .12); X.fillStyle = '#9ac8e8'; X.fill();
  X.beginPath(); X.moveTo(-1.2 * s, -.3 * s); X.lineTo(-.45 * s, -.45 * s); X.lineTo(-.3 * s, .05 * s); X.lineTo(-.55 * s, .45 * s); X.lineTo(-1.15 * s, .4 * s); X.closePath(); X.fillStyle = '#d8c48a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); // Spanien
  X.beginPath(); X.moveTo(-.2 * s, -.6 * s); X.lineTo(.6 * s, -.6 * s); X.lineTo(.5 * s, -.35 * s); X.lineTo(.75 * s, .1 * s); X.lineTo(.95 * s, .45 * s); X.lineTo(.8 * s, .5 * s); X.lineTo(.5 * s, .05 * s); X.lineTo(.3 * s, -.3 * s); X.lineTo(-.2 * s, -.4 * s); X.closePath(); X.fillStyle = '#a8c87a'; X.fill(); X.stroke(); // Italien
  X.font = `800 ${.14 * s}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('SPANIEN', -.8 * s, .02 * s); X.fillText('ROM', .45 * s, -.12 * s);
  ell(.45 * s, -.28 * s, .05 * s, .05 * s); X.fillStyle = '#c8282e'; X.fill();
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(.45, -.75, u) * s, (-.28 + Math.sin(u * PI) * -.25 + u * .12) * s]); }
  X.setLineDash([.05 * s, .04 * s]); X.beginPath(); const n = Math.floor(prog * 40); for (let i = 0; i <= n; i++) X.lineTo(pts[i][0], pts[i][1]); X.strokeStyle = '#c8282e'; X.lineWidth = .035 * s; X.stroke(); X.setLineDash([]);
  if (prog >= 1) { ell(-.75 * s, -.16 * s, .06 * s, .06 * s); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); } }); }

// ---------- Architektur ----------
function column(x, z, h, w = .5, c = '#efe6d2') { setLayer(z); rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); for (const dx of [-.25, 0, .25]) { X.moveTo(x + dx * w, -h + .2); X.lineTo(x + dx * w, -.2); } X.strokeStyle = col('#c8bc9e'); lw(2); X.stroke();
  rect(x - w * .7, -h - .25, w * 1.4, .25); fillInk(col(c), 2.4, PLUM); rect(x - w * .7, -.22, w * 1.4, .22); fillInk(col(c), 2.4, PLUM); }
function temple(x, z, s, c = '#efe6d2', roof = '#b8574a') { setLayer(z); const w = 9 * s, h = 5 * s;
  rect(x - w / 2 - .6 * s, -.6 * s, w + 1.2 * s, .6 * s); fillInk(col('#d8ccb0'), 2.4, PLUM); rect(x - w / 2 - .3 * s, -1.1 * s, w + .6 * s, .5 * s); fillInk(col('#e2d6bc'), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { const cx = x - w / 2 + .6 * s + i * (w - 1.2 * s) / 5; setLayer(z); rect(cx - .3 * s, -1.1 * s - h, .6 * s, h); fillInk(col(c), 2.2, PLUM); }
  setLayer(z); rect(x - w / 2 - .2 * s, -1.1 * s - h - .8 * s, w + .4 * s, .8 * s); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .4 * s, -1.9 * s - h); X.lineTo(x, -3.9 * s - h); X.lineTo(x + w / 2 + .4 * s, -1.9 * s - h); X.closePath(); fillInk(col(roof), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 + .6 * s, -2.1 * s - h); X.lineTo(x, -3.5 * s - h); X.lineTo(x + w / 2 - .6 * s, -2.1 * s - h); X.closePath(); fillInk(col(c), 2, PLUM); }
function marbleFloor(c = '#d8ccb4', cl = '#c0b498') { lawn(8, c, -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col(cl); lw(2.4); X.stroke(); } }
// ===== Hüte (aus nikolaus-bari, weihnachten-25-dezember, countdown-stummfilm) =====
const _hatS = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'mitre') { // white beard + bishop's mitre
    X.beginPath(); X.moveTo(-.32 * hw, hy + .05 * HH); X.quadraticCurveTo(-.3 * hw, hy + .62 * HH, .08 * hw, hy + .72 * HH); X.quadraticCurveTo(.46 * hw, hy + .62 * HH, .44 * hw, hy + .05 * HH);
    X.quadraticCurveTo(.08 * hw, hy + .3 * HH, -.32 * hw, hy + .05 * HH); X.fillStyle = '#f6f4f0'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.06 * hw, hy + .2 * HH); X.quadraticCurveTo(.07 * hw, hy + .28 * HH, .2 * hw, hy + .2 * HH); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .16 * HH); X.lineTo(-.34 * hw, top - .5 * HH); X.quadraticCurveTo(0, top - .95 * HH, .34 * hw, top - .5 * HH); X.lineTo(.4 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.stroke();
    rect(-.04 * hw, top - .7 * HH, .08 * hw, .86 * HH); X.fillStyle = col('#d4a020', 0, 0); X.fill();
    rect(-.4 * hw, top + .04 * HH, .8 * hw, .1 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'zucchetto') { X.beginPath(); X.ellipse(0, top + .12 * HH, .3 * hw, .14 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = '#1e1a22'; X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .3 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 1.2); X.strokeStyle = '#8a8a8a'; X.lineWidth = .05 * hw; X.stroke(); X.restore(); return; }
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .2 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; ell(Math.cos(a) * .48 * hw, top + .2 * HH + Math.sin(a) * .28 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'scholar') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#5a3a6a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party2') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatS(t, hy, HH, hw, f, lift);
};
const _itemS = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.save(); X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .15, r[1] - .3, r[0] + .3, r[1] - .55);
    X.quadraticCurveTo(r[0] + .1, r[1] - .35, r[0], r[1] + .05); X.fillStyle = '#f4f2ee'; X.fill(); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'staff') { X.beginPath(); X.moveTo(r[0], r[1] + .55); X.lineTo(r[0], r[1] - .75); X.arc(r[0] + .12, r[1] - .75, .12, PI, 2 * PI * .9); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#d4a020', 0, 0); X.lineWidth = .04; X.stroke(); return; }
  return _itemS(t, hands, h, p);
};
function studyWorld(o = {}) {
X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2430'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a6a4e'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a5a40'); lw(4); X.stroke();
    for (const sy of [-3.4, -2.5, -1.6]) { setLayer(8, 0); rect(-5, sy, 10, .1); fillInk(col('#5a3a22'), 2, PLUM); for (let i = 0; i < 12; i++) { const xx = -4.6 + i * .8; ell(xx, sy - .13, .32, .12); X.fillStyle = col('#f2e6c4'); X.fill(); ink(1.6, PLUM); ell(xx - .32, sy - .13, .06, .12); X.fillStyle = col('#c8a868'); X.fill(); } }
    floorBoards('#5a3e2a', '#4a3020'); }
// ===== Euro-Brücken: Requisiten + Welten (eigene, generische Zeichnungen – keine Nachbildung echter Banknoten) =====
const BCOL = ['#a8aab4', '#d8504a', '#4a8ad8', '#f09a3a', '#5ab46a', '#f0c83a', '#a86ad0'];
const BVAL = ['5', '10', '20', '50', '100', '200', '500'];
function archPath(x0, x1, yb, spring, kind) { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2; X.moveTo(x0, yb); X.lineTo(x0, spring);
  if (kind === 'pointed') { X.quadraticCurveTo(x0, spring - r * 1.25, cx, spring - r * 1.55); X.quadraticCurveTo(x1, spring - r * 1.25, x1, spring); }
  else if (kind === 'seg') X.quadraticCurveTo(cx, spring - r * 1.0, x1, spring);
  else X.arc(cx, spring, r, PI, 2 * PI);
  X.lineTo(x1, yb); X.closePath(); }
// Brücke im lokalen Koordinatensystem: Basis y=0, Fahrbahn oben bei y=-h, Breite w. lwU = Linienbreite in lokalen Einheiten.
function bridgeArt(st, w, h, c, lwU) {
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.strokeStyle = PLUM; X.lineWidth = lwU; const dk = col(lighterC(c, -55)); c = col(c);
  if (st <= 4) {
    const spec = [[3, .26, .5, 'round'], [2, .34, .42, 'round'], [3, .24, .38, 'pointed'], [3, .2, .45, 'seg'], [1, .58, .32, 'round']][st];
    const [n, aw, sp, kind] = spec; X.beginPath(); X.rect(-w / 2, -h, w, h);
    for (let i = 0; i < n; i++) { let cw = aw * w; if (st === 3 && i === 1) cw *= 1.5; const cx = (n === 1 ? 0 : (-1 + 2 * i / (n - 1)) * w * (n === 2 ? .22 : .32)); archPath(cx - cw / 2, cx + cw / 2, 0, -h * sp, kind); }
    X.fillStyle = c; X.fill('evenodd'); X.stroke();
    // Steinfugen
    X.beginPath(); for (let r = 1; r < 4; r++) { X.moveTo(-w / 2, -h + r * h * .12); X.lineTo(w / 2, -h + r * h * .12); } X.strokeStyle = dk; X.lineWidth = lwU * .5; X.stroke();
    X.strokeStyle = PLUM; X.lineWidth = lwU;
    X.beginPath(); X.rect(-w / 2 - w * .03, -h - h * .1, w * 1.06, h * .12); X.fillStyle = dk; X.fill(); X.stroke();
    if (st === 3 || st === 0) { X.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -w / 2 + i * w / 10; X.rect(xx - w * .012, -h - h * .28, w * .024, h * .18); } X.fillStyle = c; X.fill(); X.stroke();
      X.beginPath(); X.rect(-w / 2, -h - h * .32, w, h * .05); X.fillStyle = dk; X.fill(); X.stroke(); }
    if (st === 4) for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w * .44 - w * .04, -h - h * .45, w * .08, h * .35); X.fillStyle = c; X.fill(); X.stroke(); X.beginPath(); X.arc(s * w * .44, -h - h * .52, w * .045, 0, 2 * PI); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); }
    if (st === 1) for (const s of [-1, 0, 1]) { X.beginPath(); X.rect(s * w * .45 - w * .035, -h - h * .3, w * .07, h * .2); X.fillStyle = dk; X.fill(); X.stroke(); }
    if (st === 2) for (const s of [-.33, .33]) { X.beginPath(); X.moveTo(s * w - w * .05, -h - h * .1); X.lineTo(s * w, -h - h * .5); X.lineTo(s * w + w * .05, -h - h * .1); X.closePath(); X.fillStyle = c; X.fill(); X.stroke(); }
  } else if (st === 5) { // Eisen-Bogenbrücke
    for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w / 2 - (s > 0 ? w * .1 : 0), -h * .4, w * .1, h * .4); X.fillStyle = '#b8b0a4'; X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-w * .4, -h * .38); X.quadraticCurveTo(0, -h * 1.5, w * .4, -h * .38); X.strokeStyle = PLUM; X.lineWidth = lwU * 4.2; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * 2.4; X.stroke();
    X.beginPath(); for (let i = 1; i < 8; i++) { const u = i / 8, xx = -w * .4 + u * w * .8, yy = -h * .38 - Math.sin(u * PI) * h * .56; X.moveTo(xx, yy); X.lineTo(xx, -h * .4); } X.strokeStyle = PLUM; X.lineWidth = lwU * 1.6; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * .7; X.stroke();
    X.beginPath(); X.rect(-w / 2, -h * .44, w, h * .09); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.stroke();
  } else { // moderne Schrägseilbrücke
    X.beginPath(); X.rect(w * .12, -h * 1.25, w * .06, h * 1.25); X.fillStyle = c; X.fill(); X.stroke();
    X.beginPath(); for (let i = 1; i <= 5; i++) { X.moveTo(w * .15, -h * 1.2 + i * h * .05); X.lineTo(w * .15 - i * w * .12, -h * .42); X.moveTo(w * .15, -h * 1.2 + i * h * .05); X.lineTo(w * .15 + i * w * .065, -h * .42); }
    X.strokeStyle = PLUM; X.lineWidth = lwU * 1.2; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * .5; X.stroke();
    X.beginPath(); X.rect(-w / 2, -h * .44, w, h * .08); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w / 2 - (s > 0 ? w * .06 : 0), -h * .38, w * .06, h * .38); X.fillStyle = '#b8b0a4'; X.fill(); X.stroke(); }
  }
  X.restore();
}
function windowArt(st, w, h, c, lwU) { X.save(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.lineJoin = 'round';
  const kind = ['round', 'round', 'pointed', 'seg', 'round', 'round', 'seg'][st];
  X.beginPath(); X.rect(-w / 2, -h, w, h); archPath(-w * .3, w * .3, 0, -h * .55, kind); X.fillStyle = c; X.fill('evenodd'); X.stroke();
  X.beginPath(); archPath(-w * .3, w * .3, 0, -h * .55, kind); X.fillStyle = '#cfe6f6'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -h * .85); X.moveTo(-w * .3, -h * .45); X.lineTo(w * .3, -h * .45); X.stroke(); X.restore(); }
// Geldschein (generisch): i = 0..6
function note(x, y, z, s, k, i, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot ?? -.04); const fl = o.flip ?? 1; X.scale(s * k * fl, s * k);
  const c = BCOL[i], lwU = 2.6 / (S * s * k * Math.max(.15, Math.abs(fl))); const L = lighterC(c, 70);
  X.beginPath(); X.roundRect(-1, -.52, 2, 1.04, .06); X.fillStyle = `rgb(${L.join(',')})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU * 1.2; X.stroke();
  X.beginPath(); X.roundRect(-.92, -.44, 1.84, .88, .04); X.strokeStyle = c; X.lineWidth = lwU * 1.4; X.stroke();
  // Sterne-Ring-freier Hintergrund: weiche Streifen
  X.save(); X.globalAlpha = .35; for (let j = 0; j < 5; j++) { X.beginPath(); X.moveTo(-.9, -.3 + j * .16); X.quadraticCurveTo(0, -.42 + j * .16, .9, -.3 + j * .16); X.strokeStyle = c; X.lineWidth = lwU * .8; X.stroke(); } X.restore();
  if (fl < 0) X.scale(-1, 1);
  const a = o.art ?? 1;
  if (a > 0) { X.save(); X.globalAlpha = a; X.translate(.18, .3); if (o.front) windowArt(i, .85, .62, c, lwU); else bridgeArt(i, 1.2, .42, c, lwU); X.restore(); }
  if (o.birds) { for (let j = 0; j < 3; j++) { const u = clamp(o.birds - j * .2, 0, 1); if (u <= 0) continue; bird(.18 + (j - 1) * .32 + u * .05, -.02 - j % 2 * .12, .22 * eob(u), '#2a6ad0', lwU); } }
  X.font = `800 ${i >= 4 ? .3 : .36}px Poppins`; X.textAlign = 'left'; X.lineJoin = 'round'; X.lineWidth = lwU * 2; X.strokeStyle = PLUM; X.strokeText(BVAL[i], -.86, -.14); X.fillStyle = c; X.fillText(BVAL[i], -.86, -.14);
  X.font = '800 .22px Poppins'; X.textAlign = 'right'; X.strokeText('€', .86, -.24); X.fillStyle = '#ffffff'; X.fillText('€', .86, -.24);
  X.restore(); X.textAlign = 'left'; }
function bird(x, y, s, c, lwU) { X.save(); X.translate(x, y); X.scale(s, s); const f = Math.sin(T * 14 + x * 9) * .35;
  X.beginPath(); X.ellipse(0, 0, .5, .22, -.1, 0, 2 * PI); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU / s; X.stroke();
  X.beginPath(); X.moveTo(-.1, -.05); X.quadraticCurveTo(-.2, -.6 - f, -.55, -.75 - f); X.quadraticCurveTo(-.2, -.3, .15, -.08); X.closePath(); X.fillStyle = c; X.fill(); X.stroke();
  X.beginPath(); X.arc(.42, -.12, .16, 0, 2 * PI); X.fillStyle = c; X.fill(); X.stroke(); X.beginPath(); X.moveTo(.56, -.14); X.lineTo(.76, -.08); X.lineTo(.56, -.04); X.closePath(); X.fillStyle = '#f0a030'; X.fill(); X.stroke();
  X.beginPath(); X.arc(.46, -.15, .035, 0, 2 * PI); X.fillStyle = PLUM; X.fill(); X.restore(); }
function flyBirds(t0, n = 7) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const d = T - t0 - i * .12; if (d < 0) continue;
  const x = W * .55 + d * (260 + rnd(i) * 200) * (i % 2 ? 1 : -.8), y = H * .36 - d * (180 + rnd(i * 3) * 160) + Math.sin(d * 6 + i) * 20; bird(x, y, 50, ['#2a6ad0', '#3ab4d0', '#e0603a'][i % 3], 3.2); } }
// Geldautomat
function atm(x, z, k = 0) { setLayer(z, 0); rect(x - .75, -2.5, 1.5, 2.5); fillInk(col('#8a94a8'), 2.6, PLUM); rect(x - .55, -2.25, 1.1, .7); fillInk(col('#2a6a9a'), 2.2, PLUM);
  X.font = '800 .42px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('€', x, -1.72); X.textAlign = 'left';
  rect(x - .5, -1.3, 1, .1); X.fillStyle = '#1a1a22'; X.fill();
  for (let j = 0; j < 3; j++) { rect(x - .5 + j * .36, -1.45, .28, .1); X.fillStyle = col('#c8ccd8'); X.fill(); ink(1.6, PLUM); }
  if (k > 0) for (let j = 0; j < 3; j++) { const u = clamp(k * 3 - j, 0, 1); if (u > 0) note(x + (j - 1) * .05, -1.2 + u * .25, z - .02 - j * .01, .22, 1, [0, 1, 2][j], { rot: .04 - j * .05, art: 1 }); setLayer(z, 0); } }
// Zeichentisch
function draftDesk(x, z, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0);
  rect(-.08, -1.1, .16, 1.1); fillInk(col('#5a3a22', 0, 0), 2.4, PLUM); rect(-.6, -.06, 1.2, .06); fillInk(col('#5a3a22', 0, 0), 2.4, PLUM);
  X.save(); X.translate(0, -1.15); X.rotate(-.35); rect(-.85, -.6, 1.7, 1.1); fillInk(col('#d8c8a8', 0, 0), 2.6, PLUM); rect(-.75, -.52, 1.5, .94); X.fillStyle = '#fbf7ee'; X.fill();
  if (o.art !== undefined) { X.translate(0, .22); X.scale(.6, .6); bridgeArt(o.art, 1.9, .7, BCOL[o.art], 2.2 / (S * .6)); } X.restore(); X.restore(); }
// Rathaus-Stempel & Smiley-Brief
function smileyLetter(x, y, z, s, k) { sheet(x, y, z, 1.5 * s, 1.0 * s, k, (w, h) => { X.font = `800 ${.13 * s}px Poppins`; X.fillStyle = '#2a3a6a'; X.textAlign = 'center'; X.fillText('ZENTRALBANK', 0, -.3 * s);
  X.beginPath(); for (let i = 0; i < 3; i++) { X.moveTo(-.55 * s, (-.12 + i * .1) * s); X.lineTo((.5 - i * .15) * s, (-.12 + i * .1) * s); } X.strokeStyle = 'rgba(40,40,60,.5)'; X.lineWidth = .015 * s; X.stroke();
  X.save(); X.translate(.42 * s, .24 * s); X.rotate(-.2); ell(0, 0, .2 * s, .2 * s); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke();
  ell(-.07 * s, -.05 * s, .025 * s, .035 * s); X.fillStyle = PLUM; X.fill(); ell(.07 * s, -.05 * s, .025 * s, .035 * s); X.fill(); X.beginPath(); X.arc(0, .0, .11 * s, .2 * PI, .8 * PI); X.stroke(); X.restore();
  X.font = `800 ${.2 * s}px Poppins`; X.fillStyle = '#2a8a3a'; X.fillText('OK!', -.3 * s, .32 * s); }); }
function faceSheet(x, y, z, s, k, crossed = 0, i = 0) { sheet(x, y, z, .8 * s, 1.0 * s, k, (w, h) => { ell(0, -.08 * s, .2 * s, .24 * s); X.fillStyle = '#f0c8a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke();
  ell(-.07 * s, -.1 * s, .02 * s, .03 * s); X.fillStyle = PLUM; X.fill(); ell(.07 * s, -.1 * s, .02 * s, .03 * s); X.fill(); X.beginPath(); X.arc(0, -.02 * s, .07 * s, .2 * PI, .8 * PI); X.stroke();
  X.beginPath(); X.moveTo(-.3 * s, .4 * s); X.quadraticCurveTo(0, .1 * s, .3 * s, .4 * s); X.fillStyle = ['#6a7ab0', '#b06a6a', '#6ab07a'][i % 3]; X.fill(); X.stroke(); });
  if (crossed > 0) cross(x, y, z + .02, .35 * s, crossed); }
function sheetStack(x, y, z, s, n) { for (let i = 0; i < n; i++) faceSheet(x + (rnd(i) - .5) * 1.6 * s + (i % 8) * .05 - .2, y + (rnd(i * 3) - .5) * .5 * s, z + .01 * i, s * .55, 1, 0, i); }
// ---------- Welten ----------
function brickHouse(x, z, s, c) { setLayer(z); const w = 2.6 * s, h = 4 * s; rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2, -h); for (let i = 0; i < 3; i++) { X.lineTo(x - w / 2 + i * w / 6, -h - i * s * .7); X.lineTo(x - w / 2 + (i + 1) * w / 6, -h - i * s * .7); }
  X.lineTo(x + w / 2 - w * 2 / 6, -h - 2 * s * .7 - s * .6); X.lineTo(x + w / 2 - w * 2 / 6, -h - 2 * s * .7); for (let i = 2; i >= 0; i--) { X.lineTo(x + w / 2 - i * w / 6, -h - i * s * .7); X.lineTo(x + w / 2 - i * w / 6, -h - (i - 1) * s * .7); }
  X.lineTo(x + w / 2, -h); X.closePath(); fillInk(col(c), 2.4, PLUM);
  for (const [wx, wy] of [[-.5, -.75], [.5, -.75], [-.5, -.45], [.5, -.45]]) { rect(x + wx * w * .6 - .35 * s, h * wy - .4 * s, .7 * s, .8 * s); X.fillStyle = NIGHT > .4 ? '#ffd27a' : col('#f2f2f2'); X.fill(); ink(1.8, PLUM); rect(x + wx * w * .6 - .25 * s, h * wy - .3 * s, .5 * s, .6 * s); X.fillStyle = NIGHT > .4 ? '#ffc060' : col('#4a5a7a'); X.fill(); }
  rect(x - .35 * s, -1.3 * s, .7 * s, 1.3 * s); fillInk(col('#2a5a3a'), 2, PLUM); }
function windmill(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x - 1.0 * s, -7 * s); X.lineTo(x + 1.0 * s, -7 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#6a5a52'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - 1.3 * s, -7 * s); X.quadraticCurveTo(x, -9 * s, x + 1.3 * s, -7 * s); X.closePath(); fillInk(col('#3a3a44'), 2.4, PLUM);
  X.save(); X.translate(x, -7.4 * s); X.rotate(T * .8); for (let i = 0; i < 4; i++) { X.rotate(PI / 2); rect(-.15 * s, -6 * s, .3 * s, 6 * s); X.fillStyle = col('#5a4030'); X.fill(); rect(.15 * s, -5.6 * s, 1.0 * s, 4.2 * s); X.fillStyle = col('#eae2d2'); X.fill(); ink(2, PLUM); } X.restore(); }
function tulipRow(z, x0, x1) { setLayer(z); for (let x = x0; x < x1; x += .45) { const c = ['#e0303a', '#f0c030', '#f07a2a', '#d04a9a'][Math.floor(rnd(x * 7 + z) * 4)]; rect(x - .02, -.5, .04, .5); X.fillStyle = col('#3a7a3a'); X.fill(); ell(x, -.55, .11, .14); X.fillStyle = col(c); X.fill(); ink(1.2, PLUM); } }
// Kanal-Streifen mit Brücke: Reihenfolge fern -> nah
function canal(zb, brs, nb = 1) { // brs: [{i,x,w,h,k}]
  lawn(zb + 2.0, '#4a8ac0', -200, 200); setLayer(zb + 1.9); X.beginPath(); for (let j = 0; j < 14; j++) { const xx = -30 + j * 4.6 + Math.sin(T + j) * .5; X.moveTo(xx, 0); X.lineTo(xx + 1.6, 0); } X.strokeStyle = col('#9ad0f0'); lw(3); X.stroke();
  for (const br of brs) { const k = br.k ?? 1; if (k <= 0) continue; setLayer(zb); X.save(); X.translate(br.x, 0);
    X.save(); X.globalAlpha = .28; X.scale(1, -.45); bridgeArt(br.i, br.w, br.h * k, BCOL[br.i], 2.6 / S); X.restore();
    bridgeArt(br.i, br.w, br.h * k, BCOL[br.i], 2.6 / S); X.restore(); if (nb) { for (const s of [-1, 1]) { setLayer(zb - .2); rect(br.x + s * (br.w / 2 + .4) - .4, -.15, .8, .15); X.fillStyle = col('#8a8478'); X.fill(); } } }
  lawn(zb - 1.6, '#6aa84a', -200, 200); }
const BRIDGES7 = [{ i: 0, x: -9.6, z: 40 }, { i: 1, x: -3.2, z: 40 }, { i: 2, x: 3.2, z: 40 }, { i: 3, x: 9.6, z: 40 }, { i: 4, x: -5.3, z: 18 }, { i: 5, x: 0, z: 18 }, { i: 6, x: 5.3, z: 18 }];
function dutchWorld(o = {}) {
  sky(); ridge(1800, '#8ab0a0', -10, 14, 0.0026, 5.3, .35); lawn(600, '#7ab45a');
  if (o.mill !== false) { windmill(-60, 300, 3.2); windmill(80, 360, 3); }
  for (let i = 0; i < 12; i++) brickHouse(-44 + i * 8 + rnd(i) * 2, 110, 1.6 + rnd(i * 3) * .4, ['#a8503a', '#b8643e', '#8a4a3a', '#c07a4a'][i % 4]);
  lawn(90, '#72aa52');
  const list = o.bridges || []; const zs = o.zs || [40, 18];
  for (const zb of zs) { const bz = list.filter(q => q.z === zb).map(b => Object.assign({ w: zb > 30 ? 5.6 : (zb > 10 ? 4.6 : 6.8), h: zb > 30 ? 2.6 : (zb > 10 ? 2.2 : 2.8) }, b)); canal(zb, bz); if (o.tulips && zb === zs[zs.length - 1]) tulipRow(zb - 2.4, -6, 6); }
  if (o.front) lawn(2.5, '#7ab85a', -100, 100);
}
function studioWorld(o = {}) { studyWorld(o); setLayer(7.9, 0);
  for (const [px, st] of [[-3.2, 0], [3.4, 2]]) { rect(px - .7, -3.9, 1.4, 1.0); fillInk(col('#fbf7ee'), 2.2, PLUM); X.save(); X.translate(px, -3.05); bridgeArt(st, 1.1, .4, BCOL[st], 2 / S); X.restore(); } }
function hallWorld(o = {}) { stoneRoom({ wall: o.wall || '#c8b89a', wall2: o.wall2 || '#b4a486', win: o.win ?? true, sky: '#bcd3ea', wx: 2.8, floor: '#8a6a4e', floor2: '#7a5a40' }); }
function officeWorld() { modernRoom(); setLayer(7.9, 0); rect(1.6, -3.9, 2.2, 1.4); fillInk(col('#ff8a2a'), 2.2, PLUM); X.font = '800 .34px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#ffffff'); X.fillText('RATHAUS', 2.7, -3.05); X.textAlign = 'left'; }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'city') return bigCity(o);
  if (w === 'street') return street(o);
  if (w === 'dutch') return dutchWorld(o);
  if (w === 'studio') return studioWorld(o);
  if (w === 'hall') return hallWorld(o);
  if (w === 'office') return officeWorld(o);
}
// Euro-Brücken: Generische Bohnenkopf-Figuren (Grafiker, Designer, Anwohner, Jury, Partygäste) – keine Porträts realer Personen,
// keine Nachbildung echter Banknoten (eigene, vereinfachte Schein- und Brückenzeichnungen), keine Marken/Logos.
const grafiker = o => Object.assign({ c: '#3a4a6a', hat: 'fedora', belt: null, shoe: '#2a2230', seed: 931, h: 1.78, expr: 'smile', must: '#4a3428' }, o);
const designer = o => Object.assign({ c: '#f07a2a', hat: 'cap', belt: null, shoe: '#2a2230', seed: 933, h: 1.76, expr: 'grin' }, o);
const anwohner = o => Object.assign({ c: '#4a7a5a', hat: 'scarf', belt: null, shoe: '#3a2a1e', seed: 935, h: 1.72, expr: 'neutral' }, o);
const anwohnerin = o => Object.assign({ c: '#9a4a7a', hat: 'bun', belt: null, shoe: '#3a2a1e', seed: 937, h: 1.66, expr: 'neutral' }, o);
const juror = o => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1a1a22', seed: 939, h: 1.8, expr: 'neutral' }, o);
const buerger = o => Object.assign({ c: '#5a6a8a', hat: 'hair', belt: null, shoe: '#2a2230', seed: 941, h: 1.78, expr: 'grin' }, o);
const landA = o => Object.assign({ c: '#c8383a', hat: 'beanie', seed: 943, h: 1.74, expr: 'grin' }, o);
const landB = o => Object.assign({ c: '#2a6ab0', hat: 'tophat', seed: 945, h: 1.8, expr: 'grin' }, o);
const landC = o => Object.assign({ c: '#3a9a5a', hat: 'wool', seed: 947, h: 1.7, expr: 'grin' }, o);
const landD = o => Object.assign({ c: '#e0a030', hat: 'fedora', seed: 949, h: 1.76, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bs = B('start'), bc = B('contest'), bd = B('design'), bw = B('why'), bst = B('stam'), bb = B('build'), br = B('react'), bf = B('future'), bp = B('payoff');
  const tNicht = w('nicht'), tAbs = w('Absichtlich'), tUnd = w('Und'), tAlle = w('alle'), tLauf = w('laufen'),
    t25 = w('25'), tJan = w('Januar'), t2002 = w('2002'), tZwoelf = w('zwölf'), tGeld = w('Geld'), tEntw = w('Entworfen'), tGraf = w('Grafiker'), tWien = w('Wien'),
    t1996 = w('1996'), tGew = w('gewinnt'), t40 = w('40'), tStatt = w('Statt'), tGes = w('Gesichtern'), tBau = w('Bauwerke', bc.s),
    tVorne = w('Vorne'), tOffen = w('Offenheit'), tHinten = w('Hinten'), tVerb = w('Verbindung'), tSieben = w('Sieben', bd.s), tEpo = w('Epochen'), tAnt = w('Antike'), tMod = w('Moderne'),
    tWeisst = w('Weißt'), tKeine = w('keine', bw.s), tJedes = w('Jedes'), tEigene = w('eigene'), tAlso = w('Also'), tVer = w('verändert'), tKeiner = w('keiner'), tSo = w('So', bw.s), tNiemand = w('niemand'), tBen = w('benachteiligt'),
    t2011 = w('2011'), tDes = w('Designer'), tLustig = w('lustig'), tBr2 = w('Brücken', bst.s), tDann = w('Dann'), tBaut = w('baut'), tEben = w('eben'),
    tStadt = w('Stadt'), tJa = w('ja'), tZB = w('Zentralbank'), tHumor = w('Humor'), tOk = w('Okay'), tAus = w('Aus', bb.s), tBeton = w('Beton'), tEnt = w('entstehen'), tForm = w('Form'), tFarbe = w('Farbe'),
    tManche = w('Manche'), tHaess = w('hässlich'), tGesch = w('Geschichte'), tUnd2 = w('Und', br.s), tErf = w('Erfinder'), tNennt = w('Nennt'), tDisney = w('Disneyland'),
    tBald = w('Bald'), tVersch = w('verschwinden'), t2030 = w('2030er-Jahre'), tNeue = w('neue', bf.s), tVoeg = w('Vögeln'),
    tKeinem = w('keinem'), tJetzt = w('Jetzt'), tEinem = w('einem', bp.s), tGlueck = w('Glückwunsch'), tNL = w('Niederlande');
  KICKS = [[tNicht, 18], [tAbs, 14], [tAlle, 12], [t25, 12], [t2002, 14], [tZwoelf, 12], [tGeld, 16], [tGraf, 10], [t1996, 12], [tGew, 16], [t40, 12], [tGes, 10], [tBau, 14],
    [tVorne, 10], [tOffen, 10], [tHinten, 12], [tVerb, 10], [tSieben, 12], [tAnt, 8], [tMod, 10], [tWeisst, 10], [tKeine, 12], [tJedes, 12], [tEigene, 16], [tAlso, 10], [tVer, 14], [tKeiner, 12], [tNiemand, 14],
    [t2011, 12], [tLustig, 14], [tDann, 10], [tBaut, 18], [tJa, 16], [tOk, 14], [tBeton, 12], [tEnt, 14], [tFarbe, 12], [tHaess, 16], [tGesch, 10], [tErf, 10], [tDisney, 18],
    [tVersch, 14], [t2030, 12], [tVoeg, 14], [tKeinem, 12], [tJetzt, 12], [tEinem, 18], [tGlueck, 20], [tNL, 24]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tNicht - .05, b: tNicht + .6, amp: 1.8 }, { a: tEigene - .3, b: tEigene + .7, amp: 2.6 }, { a: tBaut - .05, b: tBaut + .6, amp: 1.6 },
    { a: tEnt - .1, b: tEnt + 1.4, amp: 1.4 }, { a: tHaess - .05, b: tHaess + .5, amp: 1.4 }, { a: tVersch - .05, b: tVersch + .6, amp: 1.6 }, { a: tGlueck - .05, b: tGlueck + 1.4, amp: 2.4 }];
  DANGER = [tNicht, tEigene, tHaess, tVersch];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const WIDE = (t0, t1, a, b, r) => t => keys(t, [{ t: t0, x: 0, y: -4, z: a, hy: 100, roll: r }, { t: t1, x: .2, y: -4, z: b, hy: 90, roll: r * 1.6 }]);
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), DAY = () => ({ gold: .08 }), WARM = () => ({ gold: .55, night: .05 }), GOLDEN = () => ({ gold: .7 }), DUSK = () => ({ gold: .5, night: .4 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const L1W = (t0, txt, s = .5) => label(0, -6.4, -2.2, t0, txt, s, '#ffffff');
  const L2W = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -5.65, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', green = '#9aff6a', skyC = '#7ad0ff', orange = '#ff9a3a';
  const B1 = { i: 2, x: 0, z: 7 }; // eine große Brücke hinter den Figuren
  const ALL7 = BRIDGES7;
  SHOTS = [
    // hook: Die Brücke gibt es nicht
    { s: 0, e: tUnd - .05, light: DAY, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { if (T > tNicht) flash(tNicht, .35, '255,90,70'); if (T > tAbs) qmarks(0, -2.0, -2.35, tAbs, 3, .26); },
      draw: t => { bgPass({ w: 'street' }); const fade = 1 - clamp((t - tNicht) / .5, 0, 1);
        note(0, -2.8, -2.3, .95, gk(.05), 2, { art: .15 + .85 * fade }); if (t > tNicht) cross(.17, -2.72, -2.28, .3, clamp((t - tNicht) / .35, 0, 1));
        P(buerger, { x: -1.15, face: 1, pose: t > tNicht ? 'shock' : 'point', expr: t > tNicht ? 'shock' : 'grin' }); P(anwohnerin, { x: 1.15, face: -1, pose: t > tNicht ? 'shock' : 'idle', expr: t > tNicht ? 'shock' : 'smile', hatLift: t > tNicht ? .1 : 0 });
        L1(0, 'DIESE BRÜCKE?', .62); L2(t, tNicht, t > tAbs ? 'GIBT ES NICHT – ABSICHTLICH!' : 'GIBT ES NICHT!', .5, red); } },
    { s: tUnd - .05, e: bs.s, light: GOLDEN, cam: C(tUnd, bs.s, -10.2, -9.5, 2), fx: () => { if (T > tAlle) sparkle(0, -3.0, -2.3, tAlle, .7, 10); },
      draw: t => { bgPass({ w: 'dutch', bridges: [B1, { i: 3, x: -6, z: 13 }, { i: 1, x: 6, z: 20 }], zs: [50, 20, 13, 7], tulips: true });
        P(designer, { x: -1.0, face: 1, pose: t > tAlle ? 'cheer' : 'wave', expr: 'grin', jump: t > tAlle ? hop(t) : 0 }); P(anwohner, { x: 1.05, face: -1, pose: t > tLauf ? 'shock' : 'idle', expr: t > tLauf ? 'shock' : 'neutral' });
        L1(tUnd - .05, 'UND TROTZDEM …', .6); L2(t, tAlle, 'ALLE 7 KANNST DU BEGEHEN!', .5, gold); } },
    // start: Silvester 2001/2002
    { s: bs.s, e: tEntw - .05, light: NITE, cam: C(bs.s, tEntw, -10.4, -9.7, -2), fx: () => { fireworks(bs.s + .3, 5, .26); if (T > tGeld) sparkle(.05, -1.5, -2.35, tGeld, .5, 8); },
      draw: t => { bgPass({ w: 'city', crowd: 30, ball: 1 }); bigCal(-.05, -3.0, -2.3, .5, t > t2002 ? '2002' : '1.1.', t > t2002 ? '1. JANUAR' : 'NEUJAHR', gk(tJan - .2), '#2a4a9a');
        atm(0, -2.45, clamp((t - tGeld + .2) / .8, 0, 1));
        P(gast1, { x: -1.25, face: 1, pose: t > tGeld ? 'cheer' : 'wave', item: t > tGeld ? null : 'sparkler', expr: 'grin', jump: t > tGeld ? hop(t) : 0 }); P(gast2, { x: 1.25, face: -1, pose: t > tZwoelf ? 'cheer' : 'hold', item: t > tZwoelf ? null : 'glass', expr: 'grin', jump: t > tZwoelf ? hop(t + .3) : 0 });
        L1(bs.s, 'HEUTE VOR 25 JAHREN', .5); L2(t, tZwoelf, '12 LÄNDER, NEUES GELD!', .52, gold); } },
    { s: tEntw - .05, e: bc.s, light: WARM, cam: C(tEntw, bc.s, -10.2, -9.5, 2, -.1, .15), fx: () => { if (T > tWien) sparkle(-.9, -2.4, -2.35, tWien, .5, 8); },
      draw: t => { bgPass({ w: 'studio' }); draftDesk(.55, -2.45, { art: t > tGraf ? 0 : undefined });
        P(grafiker, { x: -.75, face: 1, pose: t > tWien ? 'wave' : 'point', item: t > tWien ? null : 'quill', expr: 'grin' });
        L1(tEntw - .05, 'ENTWORFEN VON …', .6); L2(t, tGraf, 'EINEM GRAFIKER AUS WIEN', .48, gold); } },
    // contest
    { s: bc.s, e: tStatt - .05, light: DAY, cam: C(bc.s, tStatt, -10.4, -9.7, -2), fx: () => { if (T > tGew) { sparkle(-1.0, -2.3, -2.35, tGew, .6, 10); flash(tGew, .2, '255,230,160'); } },
      draw: t => { bgPass({ w: 'hall' }); bigCal(-.9, -3.55, -2.3, .42, '1996', 'WETTBEWERB', gk(t1996 - .1), '#8a2a3a');
        if (t > t40 - .2) sheetStack(.75, -3.0, -2.32, .9, Math.min(40, Math.floor((t - t40 + .2) * 60)));
        P(grafiker, { x: -1.05, face: 1, pose: t > tGew ? 'cheer' : 'hold', expr: 'grin', jump: t > tGew ? hop(t) : 0 }); P(juror, { x: 1.2, face: -1, pose: t > tGew ? 'point' : 'idle', expr: t > tGew ? 'smile' : 'neutral' });
        L1(bc.s, t > tGew ? 'ER GEWINNT!' : '1996', .62); L2(t, t40, 'GEGEN RUND 40 ENTWÜRFE', .5, gold); } },
    { s: tStatt - .05, e: bd.s, light: DAY, cam: C(tStatt, bd.s, -10.2, -9.5, 2), fx: () => { if (T > tBau) sparkle(.6, -2.9, -2.3, tBau, .6, 8); },
      draw: t => { bgPass({ w: 'hall' }); faceSheet(-.6, -2.9, -2.3, 1.15, gk(tStatt), clamp((t - tGes - .1) / .35, 0, 1), 1);
        if (t > tBau - .1) { const k = gk(tBau - .1); setLayer(-2.3, 0); X.save(); X.translate(.65, -2.9); X.scale(k, k); rect(-.5, -.55, 1.0, 1.1); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.translate(0, .42); windowArt(1, .8, .9, '#d8504a', .03); X.restore(); }
        P(grafiker, { x: -1.2, face: 1, pose: t > tBau ? 'point' : 'hold', expr: 'grin' }); P(juror, { x: 1.25, face: -1, pose: t > tBau ? 'wave' : 'idle', expr: t > tBau ? 'grin' : 'neutral' });
        L1(tStatt - .05, 'STATT GESICHTERN …', .56); L2(t, tBau, '… BAUWERKE!', .68, gold); } },
    // design: Vorderseite / Rückseite
    { s: bd.s, e: tSieben - .05, light: WARM, cam: C(bd.s, tSieben, -10.4, -9.7, -2), fx: () => { if (T > tHinten) sparkle(.2, -2.9, -2.3, tHinten + .2, .7, 10); },
      draw: t => { bgPass({ w: 'studio' }); const u = clamp((t - tHinten + .15) / .4, 0, 1), fl = Math.cos(u * PI);
        note(0, -2.85, -2.3, 1.0, gk(bd.s), 4, { flip: Math.abs(fl) < .05 ? .05 : fl, front: u < .5, rot: -.03 });
        P(grafiker, { x: -1.2, face: 1, pose: t > tHinten ? 'wave' : 'point', expr: 'grin' }); P(gast1, { x: 1.25, face: -1, hat: 'hair', pose: t > tVerb ? 'cheer' : 'idle', expr: 'grin', jump: t > tVerb ? hop(t) : 0 });
        L1(bd.s, t > tHinten ? 'HINTEN: BRÜCKEN' : 'VORNE: FENSTER & TORE', .5); L2(t, tOffen, t > tVerb ? 'FÜR VERBINDUNG' : (t > tHinten ? '' : 'FÜR OFFENHEIT'), .56, t > tHinten ? green : skyC); } },
    { s: tSieben - .05, e: bw.s, light: WARM, cam: C(tSieben, bw.s, -10.3, -9.6, 2), fx: () => { if (T > tMod) sparkle(1.3, -2.5, -2.3, tMod, .5, 8); },
      draw: t => { bgPass({ w: 'studio' }); for (let i = 0; i < 7; i++) { const t0 = tSieben + i * (tMod - tSieben) / 6.5; note(-1.1 + i * .37, -2.75 - Math.sin(i / 6 * PI) * .4, -2.3 - i * .01, .3, gk(t0), i, { rot: -.3 + i * .1 }); }
        if (t > tAnt) label(-1.0, -2.15, -2.25, tAnt, 'ANTIKE', .22, '#ffffff'); if (t > tMod) label(1.0, -2.15, -2.25, tMod, 'MODERNE', .22, '#ffffff');
        P(grafiker, { x: -1.15, face: 1, pose: 'point', expr: 'grin', z: -2.75 }); P(juror, { x: 1.2, face: -1, pose: t > tMod ? 'cheer' : 'idle', expr: 'grin', z: -2.75 });
        L1(tSieben - .05, '7 SCHEINE', .62); L2(t, tEpo, '7 EPOCHEN', .66, gold); } },
    // why
    { s: bw.s, e: tJedes - .05, light: WARM, cam: C(bw.s, tJedes, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.1, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'street' }); note(0, -2.6, -2.3, .7, gk(tKeine - .2), 5, {});
        P(anwohner, { x: -1.1, face: 1, pose: 'hold', expr: 'worried' }); P(anwohnerin, { x: 1.1, face: -1, pose: 'idle', expr: 'neutral' });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tKeine, 'KEINE ECHTE BRÜCKE?', .52, gold); } },
    { s: tJedes - .05, e: tAlso - .05, light: DUSK, cam: C(tJedes, tAlso, -10.2, -9.5, 2), fx: () => { if (T > tEigene) flash(tEigene, .25, '255,90,70'); },
      draw: t => { bgPass({ w: 'hall' }); const sh = t > tEigene ? Math.sin(t * 30) * .04 : 0;
        const ps = [[landA, -1.45, 1, 'MEINE!'], [landB, -.5, 1, 'NEIN, MEINE!'], [landC, .5, -1, 'MEINE!!'], [landD, 1.45, -1, 'MEINE!']];
        ps.forEach(([fn, x, f, txt], j) => { P(fn, { x: x + sh * (j % 2 ? 1 : -1), face: f, pose: t > tEigene ? (j % 2 ? 'shock' : 'point') : 'wave', expr: t > tEigene ? 'worried' : 'grin', z: -2.6 - (j % 2) * .12 });
          if (t > tLand0(j)) bubbleText(x * .55, -2.5 - (j % 2) * .7, -2.35, tLand0(j), txt, .5); });
        function tLand0(j) { return tJedes + .15 + j * .28; }
        L1(tJedes - .05, 'JEDES LAND …', .6); L2(t, tEigene, 'WILL SEINE EIGENE!', .56, red); } },
    { s: tAlso - .05, e: tSo - .05, light: WARM, cam: C(tAlso, tSo, -10.4, -9.6, -2), fx: () => { if (T > tVer) sparkle(.6, -2.9, -2.3, tVer, .5, 8); if (T > tKeiner) qmarks(.6, -3.7, -2.4, tKeiner, 3, .24); },
      draw: t => { bgPass({ w: 'studio' }); openBook(-.55, -2.85, -2.3, 1.2, gk(tAlso), 'BRÜCKEN');
        setLayer(-2.28, 0); if (t > tAlso) { X.save(); X.translate(-.55, -2.62); bridgeArt(1, .5, .18, '#8a8a94', .012); X.restore(); }
        if (t > tVer - .2) { const k = gk(tVer - .2), m = clamp((t - tVer) / 1.2, 0, 1); setLayer(-2.3, 0); X.save(); X.translate(.7, -2.9); X.scale(k, k); rect(-.5, -.4, 1.0, .8); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
          X.translate(0, .26); const st = m < .5 ? 1 : 3; X.scale(1 + Math.sin(m * PI * 4) * .06, 1); bridgeArt(st, .8, .3 + m * .06, BCOL[st], .012); X.restore(); }
        P(grafiker, { x: -1.35, face: 1, pose: 'hold', item: 'quill', expr: t > tKeiner ? 'grin' : 'neutral', z: -2.7 }); P(juror, { x: 1.4, face: -1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'shock' : 'neutral', z: -2.7 });
        L1(tAlso - .05, t > tVer ? '… UND VERÄNDERT' : 'ABGEZEICHNET …', .56); L2(t, tKeiner, 'KEINER ERKENNT SIE!', .54, gold); } },
    { s: tSo - .05, e: bst.s, light: GOLDEN, cam: C(tSo, bst.s, -10.2, -9.5, 2), fx: () => { if (T > tBen) { sparkle(0, -2.8, -2.3, tBen, .8, 12); flash(tBen, .2, '255,240,200'); } },
      draw: t => { bgPass({ w: 'hall' }); note(0, -2.7, -2.3, .75, gk(tSo), 3, {});
        [[landA, -1.45, 1], [landB, -.5, 1], [landC, .5, -1], [landD, 1.45, -1]].forEach(([fn, x, f], j) => P(fn, { x, face: f, pose: t > tNiemand ? 'cheer' : 'idle', expr: 'grin', z: -2.6 - (j % 2) * .12, jump: t > tNiemand ? hop(t + j) : 0 }));
        L1(tSo - .05, 'SO FÜHLT SICH …', .6); L2(t, tNiemand, 'NIEMAND BENACHTEILIGT', .5, green); } },
    // stam
    { s: bst.s, e: tBr2 - .05, light: DAY, cam: C(bst.s, tBr2, -10.4, -9.7, -2), fx: () => { if (T > tLustig) sparkle(-.9, -2.3, -2.35, tLustig, .5, 8); },
      draw: t => { bgPass({ w: 'dutch', zs: [38, 20, 7], tulips: true }); bigCal(.55, -3.0, -2.3, .45, '2011', 'NIEDERLANDE', gk(t2011 - .1), '#e0601a');
        P(designer, { x: -.9, face: 1, pose: t > tLustig ? 'cheer' : 'hold', expr: 'grin', lean: t > tLustig ? Math.sin(t * 14) * 4 : 0 }); if (t > tLustig) bubbleText(-.2, -2.3, -2.35, tLustig, 'HAHA!', .55, '#ffffff');
        note(-.55, -1.15, -2.62, .22, gk(tDes), 5, { rot: .2 });
        L1(bst.s, '2011', .7); L2(t, tLustig, 'EIN DESIGNER LACHT', .52, orange); } },
    { s: tBr2 - .05, e: bb.s, light: DAY, cam: C(tBr2, bb.s, -10.2, -9.5, 2), fx: () => { if (T > tBaut) { sparkle(.6, -2.9, -2.3, tBaut, .7, 10); flash(tBaut, .2, '255,230,160'); } },
      draw: t => { bgPass({ w: 'dutch', zs: [38, 20, 7], tulips: true }); thought(.5, -3.0, -2.35, tBr2, 1.0, () => { bridgeArt(5, .9, .35, BCOL[5], .02); X.translate(0, 0); });
        if (t > tDann) { qmarks(.5, -3.9, -2.4, tBr2 + .3, 0, .2); }
        P(designer, { x: -1.0, face: 1, pose: t > tBaut ? 'up' : 'hold', item: t > tBaut ? 'hammer' : 'plan', expr: t > tBaut ? 'grin' : 'smile', jump: t > tEben ? hop(t) : 0 });
        L1(tBr2 - .05, 'GIBT ES NICHT?', .62); L2(t, tDann, 'DANN BAUT MAN SIE EBEN!', .5, orange); } },
    // build
    { s: bb.s, e: tAus - .05, light: DAY, cam: C(bb.s, tAus, -10.4, -9.7, -2), fx: () => { if (T > tJa) flash(tJa, .25, '255,230,160'); if (T > tOk) sparkle(.6, -2.8, -2.3, tOk, .6, 8); },
      draw: t => { bgPass({ w: 'office' }); if (t < tZB) stampText(0, -2.9, -2.3, tJa, 'JA!', .9, green); else smileyLetter(.15, -2.9, -2.3, 1.15, gk(tZB));
        P(buerger, { x: -1.15, face: 1, pose: t > tJa ? 'cheer' : 'hold', expr: 'grin' }); P(designer, { x: 1.2, face: -1, pose: t > tOk ? 'cheer' : 'idle', expr: 'grin', jump: t > tOk ? hop(t) : 0 });
        L1(bb.s, t > tZB ? 'DIE ZENTRALBANK …' : 'SPIJKENISSE SAGT …', .5); L2(t, t > tZB ? tHumor : tJa, t > tZB ? '… MIT HUMOR: OK!' : 'JA!', .6, gold); } },
    { s: tAus - .05, e: br.s, light: GOLDEN, cam: WIDE(tAus, br.s, -13.5, -12.4, -1.5), fx: () => { for (let i = 0; i < 7; i++) { const t0 = tEnt + i * .3; puff(BRIDGES7[i].x, BRIDGES7[i].z - .3, t0, BRIDGES7[i].z > 30 ? .9 : .5); } },
      draw: t => { const bl = ALL7.map((b, j) => Object.assign({}, b, { k: clamp((t - tEnt - j * .3) / .45, 0, 1) }));
        bgPass({ w: 'dutch', bridges: bl,  });
        P(designer, { x: 1.0, face: -1, hat: 'hard', pose: t > tEnt ? 'cheer' : 'point', expr: 'grin', z: 2 });
        if (t > tFarbe) for (let i = 0; i < 7; i++) note(-1.62 + i * .54, -7.3, -2.6, .27, gk(tFarbe + i * .06), i, { rot: 0 });
        L1W(tAus - .05, 'GEFÄRBTER BETON', .56); L2W(t, tForm, 'WIE AUF DEM GELD!', .6, gold); }, capY: 1620 },
    // react
    { s: br.s, e: tUnd2 - .05, light: DAY, cam: C(br.s, tUnd2, -10.4, -9.7, -2), fx: () => { if (T > tGesch) sparkle(1.1, -2.3, -2.35, tGesch + .2, .5, 8); },
      draw: t => { bgPass({ w: 'dutch', bridges: [{ i: 4, x: 0, z: 7 }], zs: [38, 20, 7], tulips: true });
        P(anwohner, { x: -1.15, face: 1, pose: t > tGesch ? 'cheer' : 'point', expr: t > tGesch ? 'grin' : 'worried' }); if (t > tHaess && t < tGesch) bubbleText(-.5, -2.5, -2.35, tHaess, 'HÄSSLICH!', .55);
        P(designer, { x: 1.15, face: -1, pose: t > tGesch - .3 ? 'hold' : 'idle', expr: 'grin' }); if (t > tGesch - .3) note(.75, -2.2, -2.35, .3, gk(tGesch - .3), 4, {});
        if (t > tGesch + .3) bubbleText(-.5, -2.5, -2.35, tGesch + .3, 'HAHA, COOL!', .5);
        L1(br.s, 'MANCHE ANWOHNER …', .56); L2(t, tHaess, t > tGesch ? 'BIS SIE DIE GESCHICHTE HÖREN' : 'FINDEN SIE HÄSSLICH', .44, t > tGesch ? green : red); } },
    { s: tUnd2 - .05, e: bf.s, light: WARM, cam: C(tUnd2, bf.s, -10.2, -9.5, 2), fx: () => { if (T > tDisney) sparkle(.4, -2.6, -2.35, tDisney, .6, 10); },
      draw: t => { bgPass({ w: 'studio' }); draftDesk(.9, -2.45, { art: 2 });
        P(grafiker, { x: -.4, face: 1, pose: t > tNennt ? 'shock' : 'hold', expr: t > tNennt ? 'neutral' : 'smile' }); if (t > tNennt) bubbleText(.6, -2.75, -2.35, tNennt + .1, t > tDisney - .1 ? 'KLEINES DISNEYLAND!' : '…', .5);
        L1(tUnd2 - .05, 'UND DER ERFINDER?', .58); L2(t, tDisney, '„KLEINES DISNEYLAND“', .5, gold); } },
    // future
    { s: bf.s, e: bp.s, light: DAY, cam: C(bf.s, bp.s, -10.4, -9.6, -2), fx: () => { if (T > tVersch) flash(tVersch, .3, '255,90,70'); flyBirds(tVoeg - .1, 7); },
      draw: t => { bgPass({ w: 'street' }); const fade = 1 - clamp((t - tVersch) / .6, 0, 1);
        note(0, -2.75, -2.3, .95, gk(bf.s), 1, { art: fade, birds: t > tVoeg - .3 ? clamp((t - tVoeg + .3) / .5, 0, 1.4) : 0 });
        if (t > t2030 - .1) bigCal(-1.0, -3.7, -2.25, .36, '2030er', 'ANFANG', gk(t2030 - .1), '#2a6ad0');
        P(buerger, { x: -1.15, face: 1, pose: t > tVersch ? 'shock' : 'hold', expr: t > tVersch ? 'shock' : 'smile' }); P(anwohnerin, { x: 1.15, face: -1, pose: t > tVoeg ? 'cheer' : 'idle', expr: t > tVoeg ? 'grin' : 'worried', jump: t > tVoeg ? hop(t) : 0 });
        L1(bf.s, t > tNeue ? 'NEUE SCHEINE:' : 'BALD VERSCHWINDEN SIE', .5); L2(t, tVoeg, 'VÖGEL STATT BRÜCKEN', .54, skyC); } },
    // payoff
    { s: bp.s, e: tGlueck - .05, light: GOLDEN, cam: WIDE(bp.s, tGlueck, -13.8, -12.6, -1.5), fx: () => { if (T > tEinem) { sparkle(0, -3.0, -2.6, tEinem, .9, 12); flash(tEinem, .3, '255,240,200'); } },
      draw: t => { bgPass({ w: 'dutch', bridges: ALL7 }); P(anwohner, { x: -1.6, face: 1, pose: t > tEinem ? 'point' : 'idle', expr: 'neutral', z: 2 }); P(designer, { x: 1.6, face: -1, pose: t > tEinem ? 'cheer' : 'wave', expr: 'grin', z: 2 });
        L1W(bp.s, 'KEINEM LAND …', .62); L2W(t, tJetzt, t > tEinem ? 'JETZT ALLE IN EINEM!' : 'SOLLTEN SIE GEHÖREN', .52, gold); }, capY: 1620 },
    { s: tGlueck - .05, e: 9999, light: GOLDEN, cam: C(tGlueck, tGlueck + 5, -10.6, -9.8, -2), fx: () => { if (T > tGlueck) { flash(tGlueck, .5, '255,240,200'); confetti(tGlueck - .1, 100); } },
      draw: t => { bgPass({ w: 'dutch', bridges: [B1, { i: 5, x: -6, z: 13 }, { i: 0, x: 6, z: 20 }], zs: [50, 20, 13, 7], tulips: true });
        for (const [x, fn, f] of [[-1.35, designer, 1], [-.45, anwohner, 1], [.45, anwohnerin, -1], [1.35, buerger, -1]]) P(fn, Object.assign({ x, face: f, pose: 'cheer', expr: 'grin', jump: hop(t + x) }, fn === designer ? { hat: 'party2' } : {}));
        L1(tGlueck - .05, 'GLÜCKWUNSCH,', .66); L2(t, tNL, 'NIEDERLANDE!', .8, orange); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
