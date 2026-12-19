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
// Feuerwerk gibt es, weil jemand ewig leben wollte: Alchemisten im alten China suchen Unsterblichkeitstrank, Kaiser zahlen, Quecksilber tötet Tang-Kaiser,
// Schwefel/Salpeter/Honig erhitzt -> Text 9. Jh. warnt: Flammen, verbrannte Hände/Gesichter, Häuser brennen ab -> "Feuer-Medizin" = Schießpulver, Militärbuch 1044,
// Bambus im Feuer gegen Geister -> Pulver in Bambus/Papierrohre -> Böller, 12. Jh. Kaiserhof, 14. Jh. Europa, 2025: 98 % der Importe aus China,
// Niederlande 2026 erstmals Verbot. Pointe: ewiges Leben gesucht – drei Sekunden gefunden.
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
function farWorld(o = {}) {
  const w = o.w || 'china';
  if (w === 'lab') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H); plankWall(8, '#5a4232', '#4a3428');
    setLayer(8, 0); ell(-3.6, -5.0, .8, .8); X.fillStyle = NIGHT > .3 ? col('#2a3a78') : col('#9ac0e0'); X.fill(); ink(3, PLUM); ell(-3.3, -5.2, .22, .22); X.fillStyle = '#f4ecc8'; X.fill();
    shelf(2.4, -3.0, 8, 2.6); shelf(2.4, -1.9, 8, 2.6); shelf(-2.6, -1.6, 8, 1.8);
    lawn(8, '#4a3428', -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#3a281e'); lw(2.4); X.stroke(); } return; }
  if (w === 'throne') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a1a1e'); X.fillRect(0, 0, W, H); setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a2a2e'); X.fill();
    for (let i = -5; i <= 5; i++) { setLayer(8.5); rect(i * 2.4 - .25, -7, .5, 7); fillInk(col('#c0282e'), 2.2, PLUM); rect(i * 2.4 - .35, -7.2, .7, .3); X.fillStyle = col('#e0a830'); X.fill(); }
    setLayer(8.4, 0); for (let i = 0; i < 6; i++) { const xx = -6 + i * 2.4; ell(xx, -5.4, .55, .2); X.fillStyle = col('#e0a830'); X.fill(); }
    lantern(-3.5, -3.6, 8, .6); lantern(3.5, -3.6, 8, .6);
    lawn(8, '#6a4a2e', -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#5a3a22'); lw(2.4); X.stroke(); } return; }
  if (w === 'city') { sky(); ridge(1800, '#2a3058', -30, 40, 0.0026, 5.3, .3); lawn(600, '#2a3048');
    setLayer(60); for (let i = 0; i < 14; i++) { const x = -40 + i * 6.2, h = 6 + rnd(i) * 9; rect(x - 2.6, -h, 5.2, h); fillInk(col(['#3a3a5a', '#4a3a5a', '#34405a'][i % 3]), 2, PLUM);
      for (let j = 0; j < 6; j++) { const wx = x - 1.8 + (j % 2) * 2.4, wy = -h + 1 + Math.floor(j / 2) * 2; if (wy > -.8) continue; rect(wx, wy, 1.2, 1.0); X.fillStyle = rnd(i * 9 + j) > .35 ? '#ffd27a' : col('#2a2a40'); X.fill(); } }
    lawn(20, '#3a4058'); lawn(6, '#4a4e64', -40, 40); return; }
  if (w === 'dutch') { sky(); ridge(1800, '#2a3058', -30, 40, 0.0026, 2.3, .3); lawn(600, '#2a3048');
    setLayer(50); const cs = ['#8a3a32', '#6a4a3a', '#7a3a3a', '#5a4a5a'];
    for (let i = 0; i < 12; i++) { const x = -33 + i * 5.6, h = 9 + rnd(i) * 3; rect(x - 2.6, -h, 5.2, h); fillInk(col(cs[i % 4]), 2, PLUM);
      X.beginPath(); X.moveTo(x - 2.6, -h); X.lineTo(x - 1.6, -h - 1); X.lineTo(x - 1.6, -h - 1.8); X.lineTo(x - .6, -h - 2.8); X.lineTo(x + .6, -h - 2.8); X.lineTo(x + 1.6, -h - 1.8); X.lineTo(x + 1.6, -h - 1); X.lineTo(x + 2.6, -h); X.closePath(); fillInk(col(cs[i % 4]), 2, PLUM);
      for (let j = 0; j < 6; j++) { const wx = x - 1.8 + (j % 2) * 2.4, wy = -h + 1.5 + Math.floor(j / 2) * 2.4; if (wy > -1.5) continue; rect(wx, wy, 1.2, 1.4); X.fillStyle = rnd(i * 7 + j) > .4 ? '#ffd27a' : col('#2a2a40'); X.fill(); ink(1.4, PLUM); } }
    lawn(30, '#2a3a5a'); setLayer(26); rect(-40, -.02, 80, .3); X.fillStyle = col('#3a5a8a'); X.fill(); lawn(14, '#4a4a5e', -40, 40); return; }
  sky();
  if (w === 'china' || w === 'court') { ridge(2400, '#7f8fb0', -90, 120, 0.0016, 2.1, .4); ridge(1100, '#6a8a7a', -40, 70, 0.0035, 7.1, .3); lawn(400, '#8aa070');
    pagoda(-60, 300, 3.2); pagoda(70, 360, 3.6, '#a83a3a'); hall(0, 60, 1.0); lawn(30, '#9aa878'); lawn(10, '#b8b088', -60, 60); return; }
  if (w === 'bamboo') { ridge(1200, '#4a6a6a', -40, 70, 0.0035, 3.1, .3); lawn(400, '#4a6a4a');
    for (let i = 0; i < 26; i++) bambooStalk(-26 + i * 2 + rnd(i) * 1.2, 30 + rnd(i * 3) * 10, 9 + rnd(i * 5) * 4, 1.6, '#6a9a4a');
    lawn(18, '#5a7a48'); for (const [x, z] of [[-4.2, 8], [4.6, 9], [-6.5, 12], [6.8, 13], [-2.6, 15], [3, 16]]) bambooStalk(x, z, 7 + rnd(x) * 2, 1, '#8ab84a'); lawn(6, '#6a8a50', -60, 60); return; }
  if (w === 'harbor') { ridge(1800, '#56658a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#3a5a8a');
    for (let i = 0; i < 4; i++) { setLayer(200); rect(-60 + i * 35, -22, 1.2, 22); X.fillStyle = col('#d8742a'); X.fill(); rect(-60 + i * 35, -22, 14, 1.2); X.fill(); }
    ship(4, 70, 1.0); setLayer(40); rect(-80, -.3, 160, .6); X.fillStyle = col('#4a6a9a'); X.fill(); lawn(30, '#8a8a92'); lawn(8, '#9a9aa2', -40, 40); return; }
  if (w === 'europe') { ridge(2400, '#3a3a6a', -60, 80, 0.0016, 4.1, .4); lawn(400, '#2a3a4a'); castle(0, 70, 1.0); lawn(30, '#3a4a4a'); lawn(8, '#4a5a4a', -40, 40); return; }
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), be = B('emperor'), bm = B('mix'), bb = B('boom'), bn = B('name'), bba = B('bamboo'), bc = B('court'), bt = B('today'), bx = B('payoff');
  const tFeuerwerk = w('Feuerwerk'), tNur = w('nur'), tEwig = w('ewig'), tWollte = w('wollte'),
    tWeisst = w('Weißt'), tIm = w('Im', bw.s), tChina = w('China'), tAlch = w('Alchemisten'), tTrank = w('Trank'), tEwige = w('ewige', bw.s),
    tKaiser = w('Kaiser', be.s), tBezahlten = w('bezahlten'), tDoch = w('Doch'), tQueck = w('Quecksilber'), tMehrere = w('Mehrere'), tTang = w('Tang-Dynastie'), tStarben = w('starben'),
    tAlch2 = w('Alchemisten', bm.s), tSchwefel = w('Schwefel'), tSalpeter = w('Salpeter'), tHonig = w('Honig'), tUnd = w('Und', bm.s), tErhitzten = w('erhitzten'), tGanze = w('Ganze'),
    tEin = w('Ein', bb.s), tNeunten = w('neunten'), tWarnt = w('warnt'), tDie = w('Die', bb.s), tFlammen = w('Flammen'), tHaende = w('Hände'), tVerbrannten = w('verbrannten'), tSogar = w('sogar'), tHaeuser = w('Häuser'), tBrannten = w('brannten'),
    tSie = w('Sie', bn.s), tMedizin = w('Feuer-Medizin'), tStatt = w('Statt'), tSchiess = w('Schießpulver'), tEin2 = w('Ein', bn.s), t1044 = w('1044'), tRezept = w('Rezept'),
    tSchon = w('Schon'), tBambus = w('Bambus'), tEr = w('Er', bba.s), tPlatzte = w('platzte'), tGeister = w('Geister'), tJetzt = w('Jetzt'), tStopfte = w('stopfte'), tPapier = w('Papierrohre'), tDer = w('Der', bba.s), tBoeller = w('Böller'), tGeboren = w('geboren'),
    tZwoelften = w('zwölften'), tKaiserhof = w('Kaiserhof'), tIm2 = w('Im', w('Kaiserhof')), tVierz = w('vierzehnten'), tEuropa = w('Europa'),
    tHeute = w('heute'), t2025 = w('2025'), t98 = w('98'), tProzent = w('Prozent'), tChina2 = w('China', bt.s), tIn = w('In', bt.s), tNL = w('Niederlanden'), tErstmals = w('erstmals'), tVerboten = w('verboten'),
    tSuchten = w('suchten', bx.s), tEwige2 = w('ewige', bx.s), tGefunden = w('Gefunden'), tDrei = w('drei'), tSek = w('Sekunden'), tVergl = w('verglüht');
  KICKS = [{ t: tFeuerwerk, a: 9 }, { t: tEwig, a: 12 }, { t: tChina, a: 7 }, { t: tTrank, a: 9 }, { t: tBezahlten, a: 8 }, { t: tQueck, a: 13 }, { t: tStarben, a: 12 },
    { t: tSchwefel, a: 7 }, { t: tSalpeter, a: 7 }, { t: tHonig, a: 7 }, { t: tErhitzten, a: 9 }, { t: tWarnt, a: 9 }, { t: tFlammen, a: 18 }, { t: tVerbrannten, a: 11 }, { t: tHaeuser, a: 13 },
    { t: tMedizin, a: 9 }, { t: tSchiess, a: 14 }, { t: t1044, a: 8 }, { t: tBambus, a: 7 }, { t: tPlatzte, a: 14 }, { t: tGeister, a: 8 }, { t: tStopfte, a: 7 }, { t: tBoeller, a: 15 },
    { t: tKaiserhof, a: 10 }, { t: tEuropa, a: 10 }, { t: t98, a: 12 }, { t: tChina2, a: 9 }, { t: tVerboten, a: 14 }, { t: tGefunden, a: 8 }, { t: tDrei, a: 10 }, { t: tVergl, a: 12 }];
  TREMORS = [{ a: tQueck - .1, b: tQueck + .7, amp: 1.4 }, { a: tUnd, b: tWarnt, amp: .9 }, { a: tFlammen - .1, b: tFlammen + 1.2, amp: 3.0 }, { a: tHaeuser - .1, b: tHaeuser + 1.0, amp: 2.0 },
    { a: tPlatzte - .1, b: tPlatzte + .6, amp: 2.0 }, { a: tBoeller - .1, b: tBoeller + 1.4, amp: 2.4 }, { a: tVerboten - .1, b: tVerboten + .7, amp: 1.6 }];
  DANGER = [tQueck, tStarben, tFlammen, tHaeuser];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), GOLDL = () => ({ gold: .5 }), LAB = () => ({ gold: .45, night: .25 }), DUSK = () => ({ gold: .4, night: .35 }), NIGHTL = () => ({ night: .85 }), HALL = () => ({ gold: .35 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.55 }, o)); person(p); return p; };
  SHOTS = [
    // H1 Silvesterfeuerwerk
    { s: 0, e: tNur - .05, light: NIGHTL, cam: C(0, tNur, -10.2, -9.5, -2), fx: () => { fireworks(-.6, 7); },
      draw: t => { bgPass({ w: 'city' }); P(vater, { x: -.95, face: 1, pose: 'cheer', hat: 'party', expr: 'grin' }); P(mutter, { x: .95, face: -1, pose: 'hold', item: 'glass', expr: 'grin' });
        P(kind, { x: .05, face: 1, pose: 'hold', item: 'sparkler', expr: 'grin', z: -2.35, jump: -.08 * Math.abs(Math.sin(t * 6)) }); L1(.05, 'DAS SILVESTER-FEUERWERK', .42); } },
    // H2 weil jemand ewig leben wollte
    { s: tNur - .05, e: bw.s, light: LAB, cam: C(tNur, bw.s, -9.9, -9.4, 2), fx: () => { sparkle(.35, -2.1, -2.4, tEwig, .5, 7); },
      draw: t => { bgPass({ w: 'lab' }); cauldron(-1.0, -2.0, .8, 1, '#4ac8a0'); P(alchi, { x: .35, face: -1, pose: 'up', item: 'flask', expr: t > tEwig ? 'grin' : 'smile' });
        L1(tNur - .05, 'GIBT ES NUR, WEIL', .5); L2(t, tEwig - .1, 'JEMAND EWIG LEBEN WOLLTE!', .38, '#7af0c8'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tIm - .05, light: LAB, cam: C(bw.s, tIm, -10.0, -9.5, -2), fx: () => qmarks(0, -2.75, -2.4, tWeisst + .1, 3, .42),
      draw: t => { bgPass({ w: 'lab' }); P(lehrling, { x: -.8, face: 1, pose: 'shock', expr: 'shock' }); P(alchi, { x: .85, face: -1, pose: 'hold', item: 'scroll', expr: 'smile', z: -2.45 });
        L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Alchemisten suchen Trank für ewiges Leben
    { s: tIm - .05, e: be.s, light: GOLDL, cam: C(tIm, be.s, -10.2, -9.4, 2), fx: () => { sparkle(.0, -2.0, -2.3, tTrank, .55, 8); },
      draw: t => { bgPass({ w: 'china' }); cauldron(0, -2.3, .75, 1, '#4ac8a0'); P(alchi, { x: -.95, face: 1, pose: 'spoon', expr: 'grin' }); P(lehrling, { x: .95, face: -1, pose: 'hold', item: 'flask', expr: 'grin', seed: 14 });
        L1(tIm - .05, 'ALTES CHINA: ALCHEMISTEN', .4); L2(t, tTrank - .1, 'TRANK FÜR EWIGES LEBEN', .42, '#7af0c8'); } },
    // E1 Kaiser bezahlten
    { s: be.s, e: tDoch - .05, light: HALL, cam: C(be.s, tDoch, -10.2, -9.5, -2), fx: () => { coinRain(tBezahlten - .2, -2.3, 22, .75, 1.0); },
      draw: t => { bgPass({ w: 'throne' }); P(kaiser, { x: -.75, face: 1, pose: 'point', expr: 'grin' }); P(alchi, { x: .75, face: -1, pose: t > tBezahlten ? 'cheer' : 'hold', expr: 'grin', z: -2.45 });
        L1(be.s, 'DER KAISER', .6); L2(t, tBezahlten - .1, 'ZAHLT!', .6, '#ffe14d'); } },
    // E2 Quecksilber
    { s: tDoch - .05, e: tMehrere - .05, light: HALL, cam: C(tDoch, tMehrere, -9.8, -9.3, 2), fx: () => { flash(tQueck, .3, '255,60,60'); },
      draw: t => { bgPass({ w: 'throne' }); bottle(.6, -2.6, -2.3, .85, t > tQueck - .1 ? 'QUECKSILBER' : 'ELIXIER', t > tQueck - .1 ? '#c0c8d8' : '#7af0c8', gk(tDoch), t > tQueck - .1);
        P(kaiser, { x: -.75, face: 1, pose: 'hold', item: 'cup', expr: t > tQueck ? 'shock' : 'grin' }); if (t > tQueck) sweat(-.55, -1.7, -2.55, tQueck);
        L1(tDoch - .05, 'IM ELIXIER:', .56); L2(t, tQueck - .1, 'QUECKSILBER!', .62, '#ff5a4a'); } },
    // E3 Tang-Kaiser starben
    { s: tMehrere - .05, e: bm.s, light: () => ({ gold: .2, night: .45 }), cam: C(tMehrere, bm.s, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'throne' }); setLayer(-2.7, 0); rect(-.7, -1.6, 1.4, 1.6); fillInk(col('#c89a3a', 0, 0), 3, PLUM); rect(-.55, -.75, 1.1, .2); X.fillStyle = col('#b02a3a', 0, 0); X.fill();
        setLayer(-2.6, 0); X.save(); X.translate(.1, -.68); X.rotate(.3); rect(-.3, -.06, .6, .1); X.fillStyle = '#1e1b22'; X.fill(); X.restore(); cup(.45, -2.6);
        P(beamter, { x: -1.3, face: 1, pose: 'shock', expr: 'shock', z: -2.4 }); P(beamter, { x: 1.3, face: -1, pose: 'shock', expr: 'shock', z: -2.4, seed: 20, c: '#2f5a8a' });
        L1(tMehrere - .05, 'MEHRERE TANG-KAISER', .44); L2(t, tStarben - .1, 'STARBEN WOHL DARAN!', .46, '#ff5a4a'); } },
    // M1 Schwefel, Salpeter, Honig
    { s: bm.s, e: tUnd - .05, light: LAB, cam: C(bm.s, tUnd, -10.2, -9.5, 2, -.1, .1), fx: () => { sparkle(-.8, -2.7, -2.3, tSchwefel, .3, 5); sparkle(0, -2.7, -2.3, tSalpeter, .3, 5); sparkle(.8, -2.7, -2.3, tHonig, .3, 5); },
      draw: t => { bgPass({ w: 'lab' }); jar(-.8, -2.6, -2.3, .62, 'SCHWEFEL', '#e8d040', gk(tSchwefel - .1)); jar(0, -2.6, -2.3, .62, 'SALPETER', '#e8e8f0', gk(tSalpeter - .1)); jar(.8, -2.6, -2.3, .62, 'HONIG', '#e0a030', gk(tHonig - .1));
        P(alchi, { x: -.55, face: 1, pose: 'spoon', expr: 'grin', z: -2.6 }); P(lehrling, { x: .6, face: -1, pose: 'cheer', expr: 'grin', z: -2.65 });
        L1(bm.s, 'SIE MISCHTEN WEITER', .48); } },
    // M2 erhitzten das Ganze
    { s: tUnd - .05, e: bb.s, light: () => ({ gold: .6, night: .2 }), cam: C(tUnd, bb.s, -9.8, -9.2, -2), fx: () => { if (T > tErhitzten) smoke(0, -1.1, -2.3, .6, .5); },
      draw: t => { bgPass({ w: 'lab' }); const heat = 1 + clamp((t - tErhitzten) / 1.2, 0, 1) * 1.2; cauldron(0, -2.3, .85, heat, '#5a4a3a');
        P(alchi, { x: -1.05, face: 1, pose: 'hold', expr: t > tGanze ? 'worried' : 'grin' }); P(lehrling, { x: 1.05, face: -1, pose: 'hold', expr: 'worried', z: -2.45 });
        if (t > tGanze) sweat(-.85, -1.75, -2.55, tGanze);
        L1(tUnd - .05, 'UND DANN…', .6); L2(t, tErhitzten - .1, 'ERHITZEN!', .7, '#ff9a4a'); } },
    // B1 Text 9. Jh. warnt
    { s: bb.s, e: tDie - .05, light: LAB, cam: C(bb.s, tDie, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'lab' }); scrollSheet(.45, -2.65, -2.3, .85, gk(bb.s), [['TEXT AUS DEM', .2], ['9. JAHRHUNDERT', .26, '#8a2a3a'], [t > tWarnt - .1 ? 'ACHTUNG, MISCHUNG!' : '…', .2, '#c8282e']]);
        P(alchi, { x: -1.0, face: 1, pose: 'point', expr: t > tWarnt ? 'worried' : 'neutral', z: -2.4 }); L1(bb.s, 'EIN ALTER TEXT', .54); L2(t, tWarnt - .1, 'WARNT!', .74, '#ff5a4a'); } },
    // B2 Flammen
    { s: tDie - .05, e: tHaende - .05, light: () => ({ gold: .7, night: .1 }), cam: C(tDie, tHaende, -10.2, -9.4, -3), fx: () => { flash(tFlammen, .7, '255,200,120'); embers(0, -1.4, -2.3, tFlammen); },
      draw: t => { bgPass({ w: 'lab' }); const up = t > tFlammen; cauldron(0, -2.3, .85, up ? 2.2 : 1.6, '#5a4a3a'); if (up) flames(0, -.95, -2.31, 1.4 * clamp((t - tFlammen) / .3, 0, 1), 1);
        const jp = up ? -Math.sin(clamp((t - tFlammen) / .5, 0, 1) * PI) * .45 : 0;
        P(alchi, { x: -1.1 - (up ? .15 : 0), face: 1, pose: up ? 'shock' : 'hold', expr: up ? 'shock' : 'worried', jump: jp }); P(lehrling, { x: 1.1 + (up ? .15 : 0), face: -1, pose: up ? 'up' : 'hold', expr: up ? 'shock' : 'worried', jump: jp, z: -2.45 });
        L1(tDie - .05, 'DIE MISCHUNG GING IN', .44); L2(t, tFlammen - .1, 'FLAMMEN AUF!', .62, '#ff5a4a'); } },
    // B3 Hände und Gesichter verbrannt
    { s: tHaende - .05, e: tSogar - .05, light: LAB, cam: C(tHaende, tSogar, -9.9, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'lab' }); smoke(0, -1.2, -2.6, .8, .5); const a = P(alchi, { x: -.6, face: 1, pose: 'idle', expr: 'neutral', must: '#5a5058' }); const b = P(lehrling, { x: .6, face: -1, pose: 'idle', expr: 'neutral', z: -2.5 });
        soot(a); soot(b); L1(tHaende - .05, 'HÄNDE & GESICHTER', .48); L2(t, tVerbrannten - .1, 'VERBRANNT!', .66, '#ff5a4a'); } },
    // B4 Häuser brannten ab
    { s: tSogar - .05, e: bn.s, light: () => ({ gold: .4, night: .55 }), cam: C(tSogar, bn.s, -10.3, -9.6, -2), fx: () => { flash(tHaeuser, .3, '255,120,60'); },
      draw: t => { bgPass({ w: 'china' }); hut(0, -1.2, .55, clamp((t - tHaeuser + .3) / .6, 0, 1)); P(bauer, { x: -1.15, face: 1, pose: t > tHaeuser ? 'shock' : 'idle', expr: t > tHaeuser ? 'shock' : 'grin', z: -2.6 });
        P(alchi, { x: 1.15, face: -1, pose: t > tHaeuser ? 'up' : 'idle', expr: t > tHaeuser ? 'shock' : 'neutral', z: -2.6, must: '#5a5058' });
        L1(tSogar - .05, 'SOGAR GANZE', .56); L2(t, tHaeuser - .1, 'HÄUSER BRANNTEN AB!', .46, '#ff5a4a'); } },
    // N1 Feuer-Medizin
    { s: bn.s, e: tStatt - .05, light: LAB, cam: C(bn.s, tStatt, -10.0, -9.5, 2), fx: () => { sparkle(.55, -2.6, -2.3, tMedizin, .5, 7); },
      draw: t => { bgPass({ w: 'lab' }); jar(.55, -2.5, -2.3, .85, 'FEUER-MEDIZIN', '#3a3440', gk(bn.s + .1)); P(alchi, { x: -.75, face: 1, pose: 'point', expr: 'grin' });
        L1(bn.s, 'SIE NANNTEN ES', .54); L2(t, tMedizin - .1, '„FEUER-MEDIZIN“', .54, '#ff9a4a'); } },
    // N2 Schießpulver statt ewigem Leben
    { s: tStatt - .05, e: tEin2 - .05, light: LAB, cam: C(tStatt, tEin2, -10.2, -9.4, -2), fx: () => { flash(tSchiess, .3); sparkle(.2, -1.0, -2.3, tSchiess, .5, 8); },
      draw: t => { bgPass({ w: 'lab' }); bottle(-.75, -2.5, -2.3, .7, 'EWIGES LEBEN', '#7af0c8', 1 - clamp((t - tSchiess + .2) / .4, 0, 1)); powderPile(.3, -2.3, 1.1, gk(tSchiess - .1));
        P(alchi, { x: -1.1, face: 1, pose: t > tSchiess ? 'shock' : 'hold', expr: t > tSchiess ? 'shock' : 'neutral', z: -2.5 });
        L1(tStatt - .05, 'STATT EWIGEM LEBEN:', .46); L2(t, tSchiess - .1, 'SCHIESSPULVER!', .6, '#ffe14d'); } },
    // N3 Militärbuch 1044
    { s: tEin2 - .05, e: bba.s, light: HALL, cam: C(tEin2, bba.s, -10.0, -9.4, 2), fx: () => { sparkle(.55, -2.6, -2.3, t1044, .5, 6); },
      draw: t => { bgPass({ w: 'throne' }); book(.55, -2.6, -2.3, .95, gk(tEin2), 'MILITÄRBUCH|1044'); P(beamter, { x: -.75, face: 1, pose: 'point', expr: 'grin' });
        L1(tEin2 - .05, 'EIN MILITÄRBUCH', .52); L2(t, tRezept - .2, 'ÄLTESTES REZEPT', .5, '#ffe14d'); } },
    // Ba1 Bambus ins Feuer
    { s: bba.s, e: tEr - .05, light: DUSK, cam: C(bba.s, tEr, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'bamboo' }); flames(.3, -.05, -2.3, .7, 1); const thrown = t > tBambus + .3; P(bauer, { x: -.8, face: 1, pose: thrown ? 'point' : 'hold', item: thrown ? null : 'bamboo', expr: 'grin' });
        if (thrown) { setLayer(-2.31, 0); X.save(); X.translate(.3, -.3); X.rotate(1.2); rect(-.06, -.4, .12, .8); X.fillStyle = col('#8ab84a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); flames(.3, -.05, -2.32, .45, 1); }
        L1(bba.s, 'SCHON VORHER:', .56); L2(t, tBambus - .1, 'BAMBUS INS FEUER', .5, '#8aff8a'); } },
    // Ba2 Er platzte laut – Geister fliehen
    { s: tEr - .05, e: tJetzt - .05, light: DUSK, cam: C(tEr, tJetzt, -10.0, -9.3, 3), fx: () => { flash(tPlatzte, .6, '255,240,200'); embers(.3, -.4, -2.3, tPlatzte, .6); },
      draw: t => { bgPass({ w: 'bamboo' }); flames(.3, -.05, -2.3, .7, 1); const g = clamp((t - tPlatzte) / 1.8, 0, 1);
        for (let i = 0; i < 3; i++) ghostSpirit(-.2 + i * .5 + g * (i - 1) * 2.4, -2.4 - i * .3 - g * 1.2, -2.6, .7, 1 - g * .9);
        P(bauer, { x: -1.15, face: 1, pose: t > tPlatzte ? 'cheer' : 'hold', expr: t > tPlatzte ? 'grin' : 'neutral', z: -2.45 });
        L1(tEr - .05, 'ES KNALLTE LAUT', .5); L2(t, tGeister - .3, 'GEISTER, HAUT AB!', .5, '#ffe14d'); } },
    // Ba3 Pulver hinein, später Papierrohre
    { s: tJetzt - .05, e: tDer - .05, light: DUSK, cam: C(tJetzt, tDer, -10.2, -9.5, -2), fx: () => { sparkle(.75, -1.9, -2.4, tPapier, .4, 6); },
      draw: t => { bgPass({ w: 'bamboo' }); powderPile(-.05, -2.4, .7); P(alchi, { x: -.75, face: 1, pose: 'hold', item: 'bamboo', expr: 'grin' }); P(bauer, { x: .75, face: -1, pose: t > tPapier - .2 ? 'cheer' : 'hold', item: t > tPapier - .2 ? 'tube' : null, expr: 'grin', z: -2.5 });
        L1(tJetzt - .05, 'PULVER HINEIN', .54); L2(t, tPapier - .1, 'SPÄTER: PAPIERROHRE', .46, '#ffe14d'); } },
    // Ba4 Der Böller
    { s: tDer - .05, e: bc.s, light: () => ({ gold: .3, night: .55 }), cam: C(tDer, bc.s, -10.0, -9.4, 2), fx: () => { flash(tBoeller, .4, '255,220,150'); },
      draw: t => { bgPass({ w: 'china' }); setLayer(-2.4, 0); rect(-.06, -3.6, .12, .1); crackerString(0, -3.4, -2.35, 9, tBoeller - .1, 1); setLayer(-2.4, 0); rect(-1.2, -3.55, 2.4, .1); X.fillStyle = col('#7a4e2e', 0, 0); X.fill();
        P(bauer, { x: -1.15, face: 1, pose: t > tBoeller ? 'cheer' : 'idle', expr: 'grin', z: -2.6 }); P(kind, { x: 1.1, face: -1, pose: t > tBoeller ? 'up' : 'idle', expr: t > tBoeller ? 'grin' : 'smile', z: -2.5, c: '#c8322e', hat: 'straw' });
        L1(tDer - .05, 'GEBOREN WAR', .56); L2(t, tBoeller - .1, 'DER BÖLLER!', .7, '#ff5a4a'); } },
    // C1 12. Jh. Kaiserhof
    { s: bc.s, e: tIm2 - .05, light: () => ({ night: .75, gold: .15 }), cam: C(bc.s, tIm2, -10.2, -9.5, -2), fx: () => { fireworks(tZwoelften, 6, .3); },
      draw: t => { bgPass({ w: 'court' }); P(kaiser, { x: 0, face: 1, pose: 'cheer', expr: 'grin', z: -2.6 }); P(beamter, { x: -1.2, face: 1, pose: 'up', expr: 'grin', z: -2.45 }); P(beamter, { x: 1.2, face: -1, pose: 'up', expr: 'grin', z: -2.45, seed: 20, c: '#2f5a8a' });
        L1(bc.s, '12. JAHRHUNDERT', .54); L2(t, tKaiserhof - .3, 'FEUERWERK AM KAISERHOF', .42, '#ffe14d'); } },
    // C2 14. Jh. Europa
    { s: tIm2 - .05, e: bt.s, light: () => ({ night: .8 }), cam: C(tIm2, bt.s, -10.0, -9.4, 2), fx: () => { fireworks(tVierz, 5, .28); },
      draw: t => { bgPass({ w: 'europe' }); P(ritter, { x: -.85, face: 1, pose: t > tEuropa ? 'cheer' : 'shock', expr: t > tEuropa ? 'grin' : 'shock' }); P(dame, { x: .85, face: -1, pose: t > tEuropa ? 'cheer' : 'shock', expr: t > tEuropa ? 'grin' : 'shock' });
        L1(tIm2 - .05, '14. JAHRHUNDERT', .54); L2(t, tEuropa - .1, 'ANKUNFT IN EUROPA!', .48, '#8ad8ff'); } },
    // T1 Und heute?
    { s: bt.s, e: t2025 - .05, light: NIGHTL, cam: C(bt.s, t2025, -10.2, -9.6, -2), fx: () => { qmarks(0, -2.4, -2.4, tHeute, 3, .4); },
      draw: t => { bgPass({ w: 'city' }); P(vater, { x: -.95, face: 1, pose: 'hold', item: 'tube', expr: 'grin' }); P(kind, { x: .9, face: -1, pose: 'hold', item: 'sparkler', expr: 'grin', z: -2.4 }); L1(bt.s, 'UND HEUTE?', .66); } },
    // T2 98 % aus China
    { s: t2025 - .05, e: tIn - .05, light: DAY, cam: C(t2025, tIn, -10.2, -9.5, 2), fx: () => { sparkle(.4, -2.9, -2.3, tProzent, .5, 7); },
      draw: t => { bgPass({ w: 'harbor' }); crate(.85, -1.6, .7, 'FEUERWERK'); crate(.2, -1.4, .7, 'FEUERWERK', '#a87440'); bar98(.35, -2.9, -2.3, .9, clamp((t - t98 + .4) / .7, 0, 1));
        P(zoll, { x: -.95, face: 1, pose: 'hold', expr: t > tChina2 ? 'shock' : 'neutral' });
        L1(t2025 - .05, 'FEUERWERK-IMPORTE 2025', .4); L2(t, tChina2 - .1, '98 % AUS CHINA!', .56, '#ffe14d'); } },
    // T3 Niederlande erstmals verboten
    { s: tIn - .05, e: bx.s, light: NIGHTL, cam: C(tIn, bx.s, -10.2, -9.5, -2), fx: () => { flash(tVerboten, .3, '255,60,60'); },
      draw: t => { bgPass({ w: 'dutch' }); banSign(.55, -2.3, -2.35, .85, gk(tNL - .1)); P(polizist, { x: -.8, face: 1, pose: t > tVerboten ? 'point' : 'idle', expr: 'neutral' });
        L1(tIn - .05, 'NIEDERLANDE, SILVESTER 2026:', .36); L2(t, tVerboten - .2, 'ERSTMALS VERBOTEN!', .5, '#ff5a4a'); } },
    // P1 Sie suchten das ewige Leben
    { s: bx.s, e: tGefunden - .05, light: LAB, cam: C(bx.s, tGefunden, -10.0, -9.5, 2), fx: () => { sparkle(.6, -2.5, -2.3, tEwige2, .5, 7); },
      draw: t => { bgPass({ w: 'lab' }); bottle(.6, -2.5, -2.3, .8, 'EWIGES LEBEN', '#7af0c8', 1); P(alchi, { x: -.7, face: 1, pose: 'up', expr: 'grin' });
        L1(bx.s, 'SIE SUCHTEN', .58); L2(t, tEwige2 - .1, 'DAS EWIGE LEBEN…', .54, '#7af0c8'); } },
    // P2 Pointe: drei Sekunden
    { s: tGefunden - .05, e: 999, light: NIGHTL, cam: C(tGefunden, tGefunden + 6, -10.0, -9.4, -2), fx: () => { oneRocket(tGefunden - .2, .5); if (T > tVergl + .6) qmarks(-.95, -2.35, -2.5, tVergl + .6, 3, .25); },
      draw: t => { bgPass({ w: 'city' }); const boom = t > tGefunden + .8, gone = t > tVergl + .2;
        P(vater, { x: -.95, face: 1, pose: boom && !gone ? 'cheer' : 'idle', hat: 'party', expr: boom && !gone ? 'grin' : 'neutral' }); P(kind, { x: -.25, face: 1, pose: boom && !gone ? 'up' : 'idle', expr: boom && !gone ? 'grin' : 'neutral', z: -2.35 });
        P(alchi, { x: .95, face: -1, pose: gone ? 'shock' : 'hold', item: gone ? null : 'flask', expr: gone ? 'neutral' : 'grin', z: -2.5 });
        L1(tGefunden - .05, 'GEFUNDEN HABEN SIE:', .46); const n = t < tDrei ? '' : t < tSek + .4 ? '3' : t < tVergl ? '2' : t < tVergl + .5 ? '1' : '0';
        if (t > tDrei - .1) L2(t, tDrei - .1, '3 SEKUNDEN!', .62, '#ffe14d'); if (n) label(.0, -3.35, -2.2, tDrei, n, .5, '#ffffff'); } },
  ];
  function cup(x, z) { setLayer(z, 0); X.save(); X.translate(x, -.06); X.rotate(1.4); X.beginPath(); X.moveTo(-.1, -.1); X.lineTo(.1, -.1); X.lineTo(.07, .05); X.lineTo(-.07, .05); X.closePath(); X.fillStyle = col('#e8c040', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore();
    ell(x + .25, -.01, .2, .03); X.fillStyle = 'rgba(200,210,225,.9)'; X.fill(); }
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}

build();
window.render = render;
