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
// Käsefondue an Silvester verdanken wir einem Kartell: Fondue bis ~1930 fast nur Westschweiz, Käseunion 1914 (feste Preise, wenige Sorten),
// Weltwirtschaftskrise -> Exporte brechen ein -> Käseberge -> Schweizer sollen selbst essen (geschmolzen), Kampagne Nationalgericht/"Fondue-Wetter"/Rezepte 4–100,
// Armee: Fondue-Sets an Regimenter -> Soldaten kochen zu Hause, Gratis-Kostproben + Slogan FIGUGEGL, Weltausstellung New York 1964, US-Fondue-Fieber + Schokolade,
// 1999 Auflösung nach Korruptionsskandalen. Pointe: Kartell wollte Käseberg loswerden – heute rühren wir freiwillig darin herum.

// ---------- Hüte / Kleidung ----------
const _hatF = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'senn') { // Sennenkäppi
    X.beginPath(); X.ellipse(0, top + .14 * HH, .44 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    rect(-.47 * hw, top + .08 * HH, .94 * hw, .08 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'toque') { rect(-.36 * hw, top - .05 * HH, .72 * hw, .22 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    X.beginPath(); for (const dx of [-.26, 0, .26]) X.ellipse(dx * hw, top - .25 * HH, .22 * hw, .25 * HH, 0, 0, 2 * PI); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    rect(-.36 * hw, top - .05 * HH, .72 * hw, .22 * HH); X.fill(); X.restore(); return; }
  if (t === 'army') { X.beginPath(); X.ellipse(0, top + .14 * HH, .47 * hw, .32 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a6a3e', 0, 0); X.fill(); X.stroke();
    rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#4a5a32', 0, 0); X.fill(); X.stroke();
    rect(-.08 * hw, top - .02 * HH, .16 * hw, .1 * HH); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  X.restore(); return _hatF(t, hy, HH, hw, f, lift);
};
const _itemF = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'fork') { const a = p.forkA ?? -.6, len = .75, ex = r[0] + Math.cos(a) * len, ey = r[1] + Math.sin(a) * len;
    X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(ex, ey); X.strokeStyle = '#b8bcc6'; X.lineWidth = .025; X.stroke();
    rect(r[0] - .03, r[1] - .03, .06, .06); X.fillStyle = col('#8a2a2a', 0, 0); X.fill();
    X.save(); X.translate(ex, ey); X.rotate(a); rect(-.07, -.07, .14, .14); X.fillStyle = col('#e0b070', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    if (p.cheesy) { X.beginPath(); X.moveTo(-.08, -.07); X.quadraticCurveTo(0, .02, .08, -.07); X.lineTo(.08, .03); X.quadraticCurveTo(.02, .16, -.02, .03); X.lineTo(-.08, .05); X.closePath(); X.fillStyle = p.cheesy === 'choc' ? '#6a3a22' : '#f5d24a'; X.fill(); }
    X.restore(); return; }
  if (t === 'coinbag') { ell(r[0] + .05, r[1] + .12, .17, .16); X.fillStyle = col('#c8a050', 0, 0); X.fill(); X.stroke(); X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('Fr.', r[0] + .05, r[1] + .17); X.textAlign = 'left'; return; }
  if (t === 'wedge') { X.save(); X.translate(r[0] + .05, r[1] - .1); X.beginPath(); X.moveTo(-.2, .08); X.lineTo(.22, .08); X.lineTo(.22, -.14); X.closePath(); X.fillStyle = col('#f2cf4a', 0, 0); X.fill(); X.stroke();
    for (const [hx2, hy2, rr] of [[.12, -.01, .03], [.17, .04, .02], [.04, .05, .02]]) { ell(hx2, hy2, rr, rr); X.fillStyle = col('#d8a828', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'cube') { X.save(); X.translate(r[0] + .03, r[1] - .06); X.beginPath(); X.moveTo(0, .06); X.lineTo(0, -.18); X.strokeStyle = '#d8c8a0'; X.lineWidth = .012; X.stroke();
    rect(-.05, -.26, .1, .1); X.fillStyle = col('#e0b070', 0, 0); X.fill(); X.stroke(); rect(-.05, -.2, .1, .05); X.fillStyle = '#f5d24a'; X.fill(); X.restore(); return; }
  return _itemF(t, hands, h, p);
};
// ---------- Figuren ----------
const senn = (o) => Object.assign({ c: '#3a5a8a', hat: 'senn', must: '#4a3226', belt: '#c8282e', shoe: '#2a1e18', seed: 61, h: 1.78, expr: 'grin' }, o);
const boss = (o) => Object.assign({ c: '#2e2c3a', hat: 'tophat', must: '#d8d2dc', belt: null, shoe: '#111', seed: 67, h: 1.84, expr: 'grin' }, o);
const soldat = (o) => Object.assign({ c: '#5a6a3e', hat: 'army', belt: '#3a2a1e', shoe: '#2a1e18', seed: 71, h: 1.78, expr: 'grin' }, o);
const koechin = (o) => Object.assign({ c: '#c8323a', hat: 'toque', belt: '#ffffff', shoe: '#2a1e18', seed: 73, h: 1.68, expr: 'grin' }, o);
const ami = (o) => Object.assign({ c: '#3a6a9a', hat: 'fedora', belt: null, shoe: '#2a1e18', seed: 79, h: 1.8, expr: 'grin' }, o);
const amiF = (o) => Object.assign({ c: '#e86a8a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 83, h: 1.66, expr: 'grin' }, o);
const baeuerin = (o) => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 89, h: 1.66, expr: 'grin' }, o);

// ---------- Requisiten ----------
// Caquelon auf Rechaud; y = Standfläche
function caquelon(x, y, z, s = 1, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  // Rechaud
  for (const dx of [-.28, .28]) { X.beginPath(); X.moveTo(dx, 0); X.lineTo(dx * .8, -.28); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.strokeStyle = '#2a2830'; X.lineWidth = .03; X.stroke(); }
  rect(-.32, -.3, .64, .05); X.fillStyle = '#2a2830'; X.fill();
  const fl = 1 + .12 * Math.sin(T * 17 + x); X.beginPath(); X.moveTo(-.08, -.04); X.quadraticCurveTo(-.06, -.16 * fl, 0, -.24 * fl); X.quadraticCurveTo(.06, -.16 * fl, .08, -.04); X.closePath(); X.fillStyle = '#5ab0ff'; X.fill();
  ell(0, -.03, .1, .03); X.fillStyle = '#3a3640'; X.fill();
  // Topf
  X.beginPath(); X.moveTo(-.42, -.62); X.quadraticCurveTo(-.46, -.3, -.22, -.27); X.lineTo(.22, -.27); X.quadraticCurveTo(.46, -.3, .42, -.62); X.closePath();
  X.fillStyle = col(o.pot || '#c8322e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 7; i++) { ell(-.3 + i * .1, -.46 + (i % 2) * .08, .025, .025); X.fillStyle = '#ffffff'; X.fill(); }
  X.beginPath(); X.moveTo(.4, -.55); X.lineTo(.85, -.68); X.strokeStyle = col('#6a4228', 0, 0); X.lineWidth = .07; X.stroke();
  ell(0, -.62, .42, .09); X.fillStyle = o.choc ? '#6a3a22' : '#f5d24a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * 1.4 + i / 4) % 1); ell(-.25 + rnd(i * 7) * .5, -.63 - u * .05, .035 * (1 - u) + .01, .02 * (1 - u) + .005); X.fillStyle = o.choc ? '#8a5a3a' : '#ffe98a'; X.fill(); }
  if (!o.noSteam) for (let i = 0; i < 3; i++) { const u = ((T * .5 + i / 3) % 1); ell(-.15 + i * .15 + Math.sin(u * 5 + i) * .05, -.75 - u * .7, .06 + u * .1, .05 + u * .08); X.fillStyle = `rgba(255,255,255,${.5 * (1 - u)})`; X.fill(); }
  X.restore(); }
// Käselaib (Trommel, Seitenansicht); y = Unterkante
function wheel(x, y, z, r, k = 1, txt = '', c = '#e8b840') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  const h = r * .55; rect(-r, -h, 2 * r, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  ell(0, -h, r, r * .22); X.fillStyle = col('#f5d870', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-r, -h * .5); X.quadraticCurveTo(0, -h * .38, r, -h * .5); X.strokeStyle = col('#c8902a', 0, 0); X.lineWidth = r * .04; X.stroke();
  if (txt) { X.font = `800 ${fitSize(txt, h * .42, r * 1.8)}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, 0, -h * .22); X.textAlign = 'left'; }
  X.restore(); }
function wheelStack(x, z, cols, rows, r, n = 999, c = '#e8b840') { let i = 0; for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < cols - (ry % 2 ? 1 : 0); cx++) { if (i++ >= n) return;
  wheel(x + (cx - (cols - 1) / 2 + (ry % 2 ? .5 : 0)) * 2.05 * r, -ry * r * .58, z, r, 1, '', c); } }
// Käseberg (Haufen aus Laiben)
function cheeseMountain(x, z, hgt, w) { const rows = Math.max(1, Math.round(hgt)); for (let ry = 0; ry < rows; ry++) { const n = Math.max(1, Math.round(w * (1 - ry / (rows + .5)))); for (let i = 0; i < n; i++)
  wheel(x + (i - (n - 1) / 2) * .62 + (rnd(ry * 9 + i) - .5) * .1, -ry * .17, z - ry * .01, .3, 1, '', ['#e8b840', '#f0c450', '#dcae38'][(ry + i) % 3]); } }
function swissMap(x, y, z, s, k, westLit) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  const P0 = [[-1.0, .05], [-.82, -.2], [-.55, -.3], [-.2, -.5], [.15, -.48], [.45, -.52], [.8, -.45], [1.0, -.25], [.92, 0], [1.0, .2], [.6, .3], [.35, .2], [.2, .45], [-.05, .3], [-.3, .42], [-.55, .4], [-.8, .32]];
  const path = () => { X.beginPath(); P0.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.closePath(); };
  path(); X.fillStyle = '#b8b4c0'; X.fill(); X.save(); path(); X.clip();
  if (westLit > 0) { rect(-1.1, -.6, .75 + .0 * westLit, 1.2); X.fillStyle = `rgba(245,210,74,${westLit})`; X.fill(); }
  X.restore(); path(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('FONDUE', -.72, .02); X.fillStyle = '#5a5666'; X.font = '800 .3px Poppins'; X.fillText('?', .35, .02);
  X.restore(); X.textAlign = 'left'; }
function poster(x, y, z, s, k, l1, l2, kind = 'snow') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.02);
  rect(-.55, -.8, 1.1, 1.6); X.fillStyle = '#f4ecd6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.48, -.72, .96, .7); X.fillStyle = kind === 'snow' ? '#7aa0d0' : '#c8282e'; X.fill();
  if (kind === 'snow') { ell(-.1, -.5, .25, .12); ell(.12, -.52, .2, .14); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 8; i++) { ell(-.4 + rnd(i) * .8, -.35 + rnd(i * 3) * .3, .02, .02); X.fill(); } }
  else { X.beginPath(); X.moveTo(-.06, -.62); X.lineTo(.06, -.62); X.lineTo(.06, -.44); X.lineTo(.24, -.44); X.lineTo(.24, -.32); X.lineTo(.06, -.32); X.lineTo(.06, -.14); X.lineTo(-.06, -.14); X.lineTo(-.06, -.32); X.lineTo(-.24, -.32); X.lineTo(-.24, -.44); X.lineTo(-.06, -.44); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); }
  X.restore(); caquelon(x, y + .55 * s * k, z - .01, .45 * s * k, 1, { noSteam: true }); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.02);
  X.textAlign = 'center'; X.fillStyle = PLUM; X.font = `800 ${fitSize(l1, .15, .95)}px Poppins`; X.fillText(l1, 0, .04); X.fillStyle = '#c8282e'; X.font = `800 ${fitSize(l2, .19, .95)}px Poppins`; X.fillText(l2, 0, .74);
  X.restore(); X.textAlign = 'left'; }
function crossFlag(x, y, z, s) { setLayer(z, 0); rect(x - .02, y, .04, -y); X.fillStyle = '#6a4a32'; X.fill(); const w = .8 * s; X.save(); X.translate(x + .02, y);
  X.beginPath(); for (let i = 0; i <= 8; i++) X.lineTo(i * w / 8, Math.sin(T * 5 + i * .7) * .03); for (let i = 8; i >= 0; i--) X.lineTo(i * w / 8, w * .75 + Math.sin(T * 5 + i * .7) * .03); X.closePath(); X.fillStyle = '#d8282e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
  const c = w * .5, m = w * .375, a = w * .09, b = w * .27; X.fillStyle = '#ffffff'; X.fillRect(c - a, m - b, 2 * a, 2 * b); X.fillRect(c - b, m - a, 2 * b, 2 * a); X.restore(); }
function sign(x, y, z, w, txt, bg = '#f4ead0', fc = '#c8282e') { setLayer(z, 0); rect(x - w / 2, y - .32, w, .5); X.fillStyle = col(bg, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.font = `800 ${fitSize(txt, .3, w * .9)}px Poppins`; X.textAlign = 'center'; X.fillStyle = fc; X.fillText(txt, x, y + .03); X.textAlign = 'left'; }
function chartDown(x, y, z, s, k) { sheet(x, y, z, 1.3 * s, 1.0 * s, k, (w, h) => { X.beginPath(); X.moveTo(-w * .4, -h * .3); X.lineTo(-w * .4, h * .35); X.lineTo(w * .42, h * .35); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  const u = clamp((T - (window._cd || 0)) / 1.2, 0, 1), pts = [[-.38, -.25], [-.2, -.2], [-.05, -.1], [.1, .05], [.25, .22], [.38, .3]]; X.beginPath(); pts.forEach(([a, b], i) => { if (i / 5 <= u + .01) (i ? X.lineTo(a * w, b * h) : X.moveTo(a * w, b * h)); });
  X.strokeStyle = '#c8282e'; X.lineWidth = .05; X.stroke(); txtC('EXPORT', 0, -h * .36, .12, PLUM); }); }
function recipe(x, y, z, s, k, n) { sheet(x, y, z, 1.4 * s, 1.05 * s, k, (w, h) => { txtC('KÄSEFONDUE', 0, -h * .28, .14 * s, '#c8282e'); txtC('REZEPT FÜR', 0, -h * .05, .13 * s, PLUM); txtC(n + ' PERSONEN', 0, h * .25, .2 * s, PLUM);
  for (let i = 0; i < 3; i++) { rect(-w * .35, h * .33 + i * .0, 0, 0); } }); }
function banner(x, y, z, w, l1, l2, c = '#c8282e') { setLayer(z, 0); X.save(); X.translate(x, y); const sw = Math.sin(T * 2) * .02;
  X.beginPath(); X.moveTo(-w / 2, -.4); X.quadraticCurveTo(0, -.34 + sw, w / 2, -.4); X.lineTo(w / 2, .4); X.quadraticCurveTo(0, .46 + sw, -w / 2, .4); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.font = `800 ${fitSize(l1, .26, w * .9)}px Poppins`; X.fillText(l1, 0, -.06); X.fillStyle = '#ffe14d'; X.font = `800 ${fitSize(l2, .26, w * .9)}px Poppins`; X.fillText(l2, 0, .3); X.restore(); X.textAlign = 'left'; }
function tent(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 2 * s, 0); X.lineTo(x, -1.8 * s); X.lineTo(x + 2 * s, 0); X.closePath(); fillInk(col('#6a7a4a'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .5 * s, 0); X.lineTo(x, -1.4 * s); X.lineTo(x + .5 * s, 0); X.closePath(); fillInk(col('#3a4428'), 2, PLUM); }
function skyline(z) { setLayer(z); for (let i = 0; i < 16; i++) { const x = -48 + i * 6.4, h = 10 + rnd(i * 3) * 22, w = 4 + rnd(i) * 2; rect(x - w / 2, -h, w, h); fillInk(col(['#6a7a9a', '#7a8aa8', '#5a6a8a'][i % 3]), 2, PLUM);
  if (i % 5 === 2) { X.beginPath(); X.moveTo(x - w * .3, -h); X.lineTo(x, -h - 6); X.lineTo(x + w * .3, -h); X.closePath(); fillInk(col('#8a9ab8'), 2, PLUM); }
  for (let j = 0; j < 10; j++) { const wy = -h + 1.5 + j * 2.2; if (wy > -1) break; rect(x - w * .3, wy, w * .6, .7); X.fillStyle = col('#c8d8ea'); X.fill(); } } }
function globe(x, z, s) { setLayer(z); rect(x - .3 * s, -3 * s, .6 * s, 3 * s); X.fillStyle = col('#7a8090'); X.fill(); ink(2, PLUM); X.save(); X.translate(x, -6 * s); X.rotate(-.3);
  ell(0, 0, 3 * s, 3 * s); X.strokeStyle = col('#8a94a8'); lw(5); X.stroke(); for (const r of [.35, .7]) { ell(0, 0, 3 * s * r, 3 * s); X.stroke(); ell(0, 0, 3 * s, 3 * s * r); X.stroke(); } X.restore(); }
function winFireworks(x, y, z, w, h) { setLayer(z, 0); X.save(); X.beginPath(); X.rect(x - w / 2, y - h, w, h); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const per = 1.4, tt = T + i * .47, cyc = Math.floor(tt / per), u = (tt % per) / per, sd = i * 5 + cyc * 3, cx = x + (rnd(sd) - .5) * w * .7, cy = y - h * (.45 + .35 * rnd(sd + 1));
    const r = .05 + .5 * Math.sqrt(u), hue = ['255,90,90', '255,220,90', '120,200,255', '160,255,140'][(i + cyc) % 4];
    for (let j = 0; j < 14; j++) { const a = j / 14 * 2 * PI; ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * u * .15, .035 * (1 - u * .6), .035 * (1 - u * .6)); X.fillStyle = `rgba(${hue},${1 - u})`; X.fill(); } }
  X.restore(); }

// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w || 'alps';
  if (w === 'living') { modernRoom(); setLayer(8, 0); windowAt(-2.6, -1.1, 8, 2.0, 2.2, '#1a2250'); winFireworks(-2.6, -1.1, 7.99, 2.0, 2.2);
    for (let i = 0; i < 12; i++) { const xx = -6 + i * 1.05; ell(xx, -4.0 + Math.sin(i * 1.3) * .12, .07, .07); X.fillStyle = ['#ffd27a', '#ff8a8a', '#8ad0ff'][i % 3]; X.fill(); }
    setLayer(7.9, 0); rect(1.4, -2.9, 1.6, 1.2); X.fillStyle = col('#c8a868'); X.fill(); ink(2.4, PLUM); rect(1.5, -2.8, 1.4, 1.0); X.fillStyle = col('#7a9ac0'); X.fill(); return; }
  if (w === 'hall' || w === 'office') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H); plankWall(8, w === 'office' ? '#4a4a5a' : '#6a5038', w === 'office' ? '#3a3a4a' : '#5a4230');
    shelf(-2.6, -2.2, 8, 2.4); shelf(-2.6, -1.2, 8, 2.4); for (const yy of [-2.2, -1.2]) for (let i = 0; i < 3; i++) wheel(-3.3 + i * .72, yy, 7.98, .3);
    windowAt(2.8, -1.2, 8, 1.4, 1.8, NIGHT > .4 ? '#2a3a78' : '#bcd3ea'); sign(0, -3.9, 7.9, 3.4, 'SCHWEIZERISCHE KÄSEUNION', '#2a2c3a', '#ffe14d');
    floorBoards('#5a3e2a', '#4a3020'); return; }
  if (w === 'cellar') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#24202a'); X.fillRect(0, 0, W, H); setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a5260'); X.fill();
    for (let yy = -15; yy < 0; yy += .7) { setLayer(9, 0); X.beginPath(); for (let xx = -40; xx < 40; xx += 1.4) { X.rect(xx + ((yy * 10 | 0) % 2 ? .7 : 0), yy, 1.4, .7); } X.strokeStyle = col('#4a4250'); lw(2); X.stroke(); }
    for (const [xx, n] of [[-3.4, 4], [3.4, 4]]) for (let ry = 0; ry < n; ry++) { shelf(xx, -.9 - ry * 1.0, 8.5, 2.2); for (let i = 0; i < 3; i++) wheel(xx - .7 + i * .7, -.9 - ry * 1.0, 8.48, .3); }
    lawn(8, '#3a3440', -40, 40, 0); return; }
  if (w === 'street') { street(); for (let i = 0; i < 3; i++) poster(-6 + i * 6, -3.2, 39.9, 1.6, 1, 'BEI REGEN & SCHNEE:', 'FONDUE-WETTER!', i % 2 ? 'flag' : 'snow'); lawn(12, '#dfe6ef', -60, 60); return; }
  if (w === 'fair') { sky(); skyline(220); lawn(200, '#8a9aa8'); globe(-14, 60, 1.0); setLayer(40); for (let i = 0; i < 9; i++) { rect(-24 + i * 6, -9, .25, 9); X.fillStyle = col('#9aa0aa'); X.fill(); rect(-24 + i * 6, -9, 1.6, 1.0); X.fillStyle = col(['#c8282e', '#3a6ad0', '#f0c030'][i % 3]); X.fill(); }
    lawn(30, '#b8c0c8'); lawn(10, '#c8ccd2', -60, 60); return; }
  if (w === 'camp') { sky(); ridge(4200, '#5f7a98', -200, 190, 0.0012, 2.1, .5); ridge(1800, '#8aa0b8', -60, 70, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
    for (let i = 0; i < 10; i++) pine(220, -120 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)); tent(-9, 30, 2.2); tent(9, 36, 2.4); tent(0, 60, 2.6); crossFlag(5, -5.5, 16, 2.2); lawn(12, '#e9eef4', -60, 60); return; }
  if (w === 'parlor') { parlor({ wall: '#7a6a52', wall2: '#6a5a44' }); return; }
  village();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bu = B('union'), bc = B('crisis'), bk = B('campaign'), ba = B('army'), bt = B('tasting'), bo = B('world'), be = B('end'), bp = B('payoff');
  const tSilv = w('Silvester'), tKfondue = w('Käsefondue'), tVerdanken = w('verdanken'), tKartell = w('Käse-Kartell'),
    tWeisst = w('Weißt'), tBis = w('Bis'), t1930 = w('1930'), tWest = w('Westschweiz'), tIm = w('Im', bw.s), tUnbek = w('unbekannt'),
    t1914 = w('1914'), tKU = w('Käseunion', bu.s), tSie = w('Sie', bu.s), tKaufte = w('kaufte'), tPreisen = w('Preisen'), tSorten = w('Sorten'), tVor = w('Vor'), tEmm = w('Emmentaler'), tGrey = w('Greyerzer'),
    tKrise = w('Weltwirtschaftskrise'), tDie = w('Die', bc.s + 1), tBrachen = w('brachen'), tStapelte = w('stapelte'), tAlso = w('Also'), tSelbst = w('selbst'), tGeschm = w('Geschmolzen'),
    tNational = w('Nationalgericht'), tPlakate = w('Plakate'), tRegen = w('Regen'), tSchnee = w('Schnee'), tWetter = w('Fondue-Wetter'), tEs = w('Es', bk.s), tVier = w('vier'), tHundert = w('hundert'),
    tArmee = w('Armee'), tSets = w('Fondue-Sets'), tRegi = w('Regimenter'), tZu = w('Zu', ba.s), tKochten = w('kochten'), tFamilien = w('Familien'),
    tGratis = w('Gratis-Kostproben'), tWerbe = w('Werbespruch'), tFondueS = w('Fondue', bt.s + 1), tLuune = w('Luune'), tKurz = w('Kurz'), tFigu = w('Figugegl'),
    tWelt = w('Weltausstellung'), t1964 = w('1964'), tServ = w('servierte'), tAmerika = w('Amerika'), tFieber = w('Fondue-Fieber'), tSchoko = w('Schokolade'),
    t1999 = w('1999'), tKorr = w('Korruptionsskandalen'), tAufg = w('aufgelöst'), tDas = w('Das', be.s), tBlieb = w('blieb'), tDeutsch = w('deutschen'),
    tKartell2 = w('Kartell', bp.s), tKaeseberg = w('Käseberg'), tLos = w('loswerden'), tHeute = w('Heute'), tRuehren = w('rühren'), tFrei = w('freiwillig'), tHerum = w('herum');
  KICKS = [{ t: tKfondue, a: 8 }, { t: tKartell, a: 13 }, { t: t1930, a: 7 }, { t: tWest, a: 8 }, { t: tUnbek, a: 9 }, { t: t1914, a: 9 }, { t: tKU, a: 8 }, { t: tPreisen, a: 7 }, { t: tSorten, a: 8 },
    { t: tEmm, a: 7 }, { t: tGrey, a: 7 }, { t: tKrise, a: 14 }, { t: tBrachen, a: 10 }, { t: tStapelte, a: 10 }, { t: tSelbst, a: 8 }, { t: tGeschm, a: 12 }, { t: tNational, a: 12 }, { t: tWetter, a: 9 },
    { t: tHundert, a: 10 }, { t: tArmee, a: 9 }, { t: tSets, a: 8 }, { t: tFamilien, a: 7 }, { t: tGratis, a: 8 }, { t: tLuune, a: 8 }, { t: tFigu, a: 14 }, { t: t1964, a: 10 }, { t: tFieber, a: 12 },
    { t: tSchoko, a: 10 }, { t: t1999, a: 9 }, { t: tAufg, a: 14 }, { t: tBlieb, a: 9 }, { t: tKaeseberg, a: 12 }, { t: tFrei, a: 10 }, { t: tHerum, a: 9 }];
  TREMORS = [{ a: tKartell - .1, b: tKartell + .6, amp: 1.2 }, { a: tKrise - .1, b: tKrise + 1.1, amp: 2.2 }, { a: tStapelte - .1, b: tStapelte + .9, amp: 1.6 }, { a: tAufg - .1, b: tAufg + .7, amp: 1.8 }, { a: tKaeseberg - .1, b: tKaeseberg + .6, amp: 1.4 }];
  DANGER = [tKrise, tAufg];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .5, night: .3 }), NIGHTR = () => ({ gold: .35, night: .5 }), HALL = () => ({ gold: .35 }), DIM = () => ({ gold: .2, night: .5 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.6 }, o)); person(p); return p; };
  const stir = (t, ph = 0) => -.75 + Math.sin(t * 5 + ph) * .18;
  const famTable = (t, o = {}) => {
    P(vater, { x: -1.2, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: o.choc ? 'choc' : 1, hat: o.party ? 'party' : 'hair', expr: o.e1 || 'grin' });
    P(mutter, { x: 1.05, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: 1, expr: o.e2 || 'grin' });
    P(kind, { x: -.55, face: 1, pose: o.kidPose || 'hold', item: o.kidItem === undefined ? 'sparkler' : o.kidItem, expr: o.e3 || 'grin', z: -2.85 });
    table(0, -2.35, 1.7, '#8a5a32'); caquelon(0, -.82, -2.34, .75, 1, o); };
  SHOTS = [
    // H1 Silvester-Fondue
    { s: 0, e: tVerdanken - .05, light: ROOM, cam: C(0, tVerdanken, -10.3, -9.6, -2), fx: () => { sparkle(0, -1.9, -2.3, tKfondue, .4, 6); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1 }); L1(.05, 'SILVESTER-KÄSEFONDUE', .44); } },
    // H2 Käse-Kartell
    { s: tVerdanken - .05, e: bw.s, light: HALL, cam: C(tVerdanken, bw.s, -9.9, -9.4, 2), fx: () => { coinRain(tKartell - .2, -2.3, 18, .9, .9); },
      draw: t => { bgPass({ w: 'hall' }); wheelStack(-.85, -2.3, 3, 3, .32); P(boss, { x: .55, face: -1, pose: t > tKartell ? 'cheer' : 'point', expr: 'grin' });
        L1(tVerdanken - .05, 'VERDANKEN WIR', .52); L2(t, tKartell - .1, 'EINEM KÄSE-KARTELL!', .46, '#ffe14d'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tBis - .05, light: ROOM, cam: C(bw.s, tBis, -10.0, -9.5, -2), fx: () => qmarks(0, -2.75, -2.4, tWeisst + .1, 3, .42),
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1, e3: 'shock', kidPose: 'shock', kidItem: null }); L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Westschweiz
    { s: tBis - .05, e: tIm - .05, light: DAY, cam: C(tBis, tIm, -10.2, -9.6, 2), fx: () => { sparkle(-.75, -2.55, -2.3, tWest, .45, 7); },
      draw: t => { bgPass({ w: 'alps' }); swissMap(.05, -2.95, -2.3, .95, gk(tBis), clamp((t - tWest + .3) / .4, 0, 1));
        P(baeuerin, { x: -1.2, face: 1, pose: t > tWest ? 'cheer' : 'idle', item: t > tWest ? null : null, expr: 'grin', z: -2.7 }); P(senn, { x: 1.2, face: -1, pose: 'idle', expr: 'neutral', z: -2.7 });
        L1(tBis - .05, 'BIS UM 1930:', .54); L2(t, tWest - .1, 'NUR IN DER WESTSCHWEIZ', .42, '#ffe14d'); } },
    // W3 Rest unbekannt
    { s: tIm - .05, e: bu.s, light: DAY, cam: C(tIm, bu.s, -9.9, -9.4, -2), fx: () => { qmarks(.75, -2.6, -2.4, tUnbek - .3, 3, .36); },
      draw: t => { bgPass({ w: 'alps' }); table(.15, -2.35, 1.3, '#8a5a32'); caquelon(.15, -.82, -2.36, .58, 1);
        P(senn, { x: -.95, face: 1, pose: t > tUnbek ? 'shock' : 'point', expr: t > tUnbek ? 'shock' : 'neutral' }); P(senn, { x: 1.15, face: -1, pose: 'idle', expr: 'worried', seed: 62, c: '#7a4a3a', hat: 'wool', must: null });
        L1(tIm - .05, 'IM REST DES LANDES:', .48); L2(t, tUnbek - .1, 'UNBEKANNT!', .64, '#ff5a4a'); } },
    // U1 1914 Käseunion
    { s: bu.s, e: tSie - .05, light: HALL, cam: C(bu.s, tSie, -10.2, -9.5, 2), fx: () => { sparkle(0, -3.1, -2.3, tKU, .5, 7); },
      draw: t => { bgPass({ w: 'hall' }); bigCal(0, -2.85, -2.3, .85, '1914', 'GEGRÜNDET', gk(t1914 - .1)); P(boss, { x: -1.0, face: 1, pose: 'point', expr: 'grin' }); P(boss, { x: 1.05, face: -1, pose: 'hold', item: 'clip', expr: 'neutral', seed: 68, c: '#3a3a4e', hat: 'fedora', must: null });
        L1(bu.s, 'DIE SCHWEIZERISCHE', .5); L2(t, tKU - .1, 'KÄSEUNION', .66, '#ffe14d'); } },
    // U2 kaufte zu festen Preisen, bestimmte Sorten
    { s: tSie - .05, e: tVor - .05, light: HALL, cam: C(tSie, tVor, -10.0, -9.5, -2), fx: () => { coinRain(tPreisen - .2, -2.3, 14, -.2, .6); },
      draw: t => { bgPass({ w: 'hall' }); const so = t > tSorten - .2; wheel(.1, -.02, -2.32, .42, 1, 'KÄSE');
        if (so) { const names = ['TILSITER', 'SBRINZ', 'TOMME', 'VACHERIN']; names.forEach((n, i) => { label(-1.05 + i * .7, -2.75 - (i % 2) * .35, -2.25, tSorten - .1 + i * .08, n, .2, '#ffffff'); cross(-1.05 + i * .7, -2.82 - (i % 2) * .35, -2.24, .18, clamp((T - tSorten - .15 - i * .08) / .3, 0, 1)); }); }
        P(boss, { x: -1.05, face: 1, pose: so ? 'point' : 'hold', item: so ? null : 'coinbag', expr: 'grin' }); P(senn, { x: 1.1, face: -1, pose: t > tPreisen ? 'cheer' : 'idle', expr: 'grin' });
        L1(tSie - .05, 'FESTE PREISE', .54); L2(t, tSorten - .1, 'SIE BESTIMMT DIE SORTEN', .4, '#ff9a4a'); } },
    // U3 Emmentaler & Greyerzer
    { s: tVor - .05, e: bc.s, light: GOLDL, cam: C(tVor, bc.s, -10.1, -9.5, 2), fx: () => { sparkle(-.6, -1.0, -2.3, tEmm, .4, 6); sparkle(.65, -1.0, -2.3, tGrey, .4, 6); },
      draw: t => { bgPass({ w: 'hall' }); wheel(-.6, -.02, -2.32, .52, gk(tEmm - .15), 'EMMENTALER', '#f0c450'); wheel(.65, -.02, -2.32, .46, gk(tGrey - .15), 'GREYERZER', '#d8a038');
        P(boss, { x: -1.3, face: 1, pose: 'point', expr: 'grin', z: -2.7 }); P(senn, { x: 1.35, face: -1, pose: 'hold', item: 'wedge', expr: 'grin', z: -2.7 });
        L1(tVor - .05, 'VOR ALLEM:', .56); L2(t, tEmm - .1, t < tGrey - .1 ? 'EMMENTALER' : 'EMMENTALER & GREYERZER', .44, '#ffe14d'); } },
    // C1 Weltwirtschaftskrise
    { s: bc.s, e: tDie - .05, light: DIM, cam: C(bc.s, tDie, -10.2, -9.5, -3), fx: () => { flash(tKrise, .5, '255,80,60'); },
      draw: t => { bgPass({ w: 'office' }); window._cd = tKrise; chartDown(.45, -2.6, -2.3, .95, gk(bc.s)); P(boss, { x: -1.0, face: 1, pose: t > tKrise ? 'shock' : 'idle', expr: t > tKrise ? 'shock' : 'neutral' }); if (t > tKrise) sweat(-.8, -1.75, -2.65, tKrise);
        L1(bc.s, 'DANN KAM DIE', .56); L2(t, tKrise - .1, 'WELTWIRTSCHAFTSKRISE!', .42, '#ff5a4a'); } },
    // C2 Exporte brechen ein, Käse stapelt sich
    { s: tDie - .05, e: tAlso - .05, light: DIM, cam: C(tDie, tAlso, -10.4, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'cellar' }); const g = clamp((t - tStapelte + .6) / 1.0, 0, 1); cheeseMountain(.05, -2.25, 1 + g * 4, 3 + g * 2);
        P(senn, { x: -1.3, face: 1, pose: t > tStapelte ? 'shock' : 'carry', item: null, expr: t > tStapelte ? 'shock' : 'worried', z: -2.6 }); P(boss, { x: 1.3, face: -1, pose: 'shock', expr: t > tBrachen ? 'shock' : 'worried', z: -2.6 });
        L1(tDie - .05, 'EXPORTE BRECHEN EIN', .46); L2(t, tStapelte - .1, 'DER KÄSE STAPELT SICH!', .42, '#ff9a4a'); } },
    // C3 selbst essen – geschmolzen
    { s: tAlso - .05, e: bk.s, light: GOLDL, cam: C(tAlso, bk.s, -9.9, -9.4, -2), fx: () => { flash(tGeschm, .35, '255,220,120'); sparkle(.35, -1.7, -2.3, tGeschm, .5, 8); },
      draw: t => { bgPass({ w: 'hall' }); table(.35, -2.35, 1.4, '#8a5a32'); caquelon(.35, -.82, -2.36, .7, gk(tGeschm - .1));
        if (t < tGeschm - .1) wheel(.35, -.84, -2.37, .36, 1, 'KÄSE');
        P(boss, { x: -1.0, face: 1, pose: t > tGeschm ? 'cheer' : 'point', expr: 'grin' });
        L1(tAlso - .05, 'DIE SCHWEIZER SOLLEN', .48); L2(t, tSelbst - .1, t < tGeschm - .1 ? 'SELBST ESSEN!' : 'GESCHMOLZEN!', .6, '#ffe14d'); } },
    // K1 Nationalgericht
    { s: bk.s, e: tPlakate - .05, light: DAY, cam: C(bk.s, tPlakate, -10.2, -9.5, 2), fx: () => { sparkle(0, -1.6, -2.3, tNational, .55, 9); },
      draw: t => { bgPass({ w: 'alps' }); crossFlag(-.25, -2.8, -2.25, .9); table(.1, -2.35, 1.3, '#8a5a32'); caquelon(.1, -.82, -2.36, .62, 1);
        P(boss, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin' }); P(senn, { x: 1.2, face: -1, pose: t > tNational ? 'cheer' : 'idle', expr: 'grin' });
        L1(bk.s, 'FONDUE WIRD', .56); L2(t, tNational - .1, 'NATIONALGERICHT!', .52, '#ffe14d'); } },
    // K2 Plakate Fondue-Wetter
    { s: tPlakate - .05, e: tEs - .05, light: () => ({ gold: .1, night: .15 }), cam: C(tPlakate, tEs, -10.0, -9.5, -2), fx: () => { if (T > tSchnee - .2) snowfall(110); },
      draw: t => { bgPass({ w: 'street' }); poster(0, -2.55, -2.3, 1.15, gk(tPlakate), 'BEI REGEN & SCHNEE:', 'FONDUE-WETTER!');
        P(baeuerin, { x: -1.15, face: 1, pose: 'point', expr: 'grin', hat: 'scarf' }); P(kind, { x: 1.2, face: -1, pose: t > tWetter ? 'cheer' : 'idle', expr: 'grin' });
        L1(tPlakate - .05, 'PLAKATE:', .6); L2(t, tWetter - .1, '„FONDUE-WETTER“', .54, '#ffe14d'); } },
    // K3 Rezepte für 4 bis 100
    { s: tEs - .05, e: ba.s, light: GOLDL, cam: C(tEs, ba.s, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'hall' }); const n = t < tVier ? 4 : t < tHundert ? 4 : Math.round(lerp(4, 100, clamp((t - tHundert) / .6, 0, 1)));
        recipe(.35, -2.6, -2.3, 1.0, gk(tEs), n); P(koechin, { x: -1.0, face: 1, pose: t > tHundert ? 'shock' : 'point', expr: t > tHundert ? 'shock' : 'grin' });
        L1(tEs - .05, 'REZEPTE FÜR', .58); L2(t, tVier - .1, t < tHundert ? '4 PERSONEN…' : 'BIS 100 PERSONEN!', .5, '#ffe14d'); } },
    // A1 Armee
    { s: ba.s, e: tZu - .05, light: DAY, cam: C(ba.s, tZu, -10.3, -9.6, -2), fx: () => { sparkle(.0, -1.6, -2.3, tSets, .45, 7); },
      draw: t => { bgPass({ w: 'camp' }); crate(.95, -2.2, .8, 'FONDUE-SET'); table(-.2, -2.35, 1.3, '#6a5a3a'); caquelon(-.2, -.82, -2.36, .6, gk(tSets - .1));
        P(soldat, { x: -1.2, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, expr: 'grin' }); P(soldat, { x: .45, face: -1, pose: t > tSets ? 'cheer' : 'idle', expr: 'grin', seed: 72, z: -2.75 });
        L1(ba.s, 'DIE ARMEE HALF MIT', .5); L2(t, tSets - .1, 'FONDUE-SETS!', .6, '#ffe14d'); } },
    // A2 Zu Hause für die Familie
    { s: tZu - .05, e: bt.s, light: ROOM, cam: C(tZu, bt.s, -10.0, -9.5, 2), fx: () => { sparkle(0, -1.6, -2.3, tFamilien, .4, 6); },
      draw: t => { bgPass({ w: 'parlor' }); table(0, -2.35, 1.9, '#8a5a32'); caquelon(0, -.82, -2.36, .62, 1);
        P(soldat, { x: -.95, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, hat: 'hair', must: '#4a3226', expr: 'grin' });
        P(baeuerin, { x: .95, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: 1, expr: 'grin' }); P(kind, { x: .05, face: 1, pose: t > tFamilien ? 'cheer' : 'idle', expr: 'grin', z: -2.75 });
        L1(tZu - .05, 'ZU HAUSE KOCHTEN', .52); L2(t, tFamilien - .1, 'DIE SOLDATEN!', .6, '#ffe14d'); } },
    // T1 Gratis-Kostproben
    { s: bt.s, e: tFondueS - .05, light: DAY, cam: C(bt.s, tFondueS, -10.1, -9.5, -2), fx: () => { sparkle(0, -1.7, -2.3, tGratis, .45, 7); },
      draw: t => { bgPass({ w: 'street' }); table(0, -2.35, 1.5, '#c8282e'); caquelon(0, -.82, -2.36, .62, 1); sign(0, -2.75, -2.3, 1.6, 'GRATIS!');
        P(koechin, { x: -1.05, face: 1, pose: 'hold', item: 'cube', expr: 'grin' }); P(senn, { x: 1.1, face: -1, pose: 'hold', item: 'fork', forkA: -2.2, cheesy: 1, expr: 'grin', hat: 'fedora', c: '#6a5a8a', must: null, seed: 64 });
        L1(bt.s, 'GRATIS-KOSTPROBEN', .5); } },
    // T2 Slogan
    { s: tFondueS - .05, e: tKurz - .05, light: GOLDL, cam: C(tFondueS, tKurz, -10.0, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'street' }); banner(0, -2.75, -2.3, 2.9, 'FONDUE ISCH GUET', t > tLuune - .6 ? 'UND GIT E GUETI LUUNE' : '…', '#c8282e');
        P(senn, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin', jump: -.06 * Math.abs(Math.sin(t * 6)) }); P(baeuerin, { x: 1.15, face: -1, pose: t > tLuune ? 'cheer' : 'wave', expr: 'grin' });
        L1(tFondueS - .05, 'DER WERBESPRUCH:', .5); } },
    // T3 Figugegl
    { s: tKurz - .05, e: bo.s, light: GOLDL, cam: C(tKurz, bo.s, -9.8, -9.3, -3), fx: () => { flash(tFigu, .4); sparkle(0, -3.3, -2.3, tFigu, .6, 10); },
      draw: t => { bgPass({ w: 'street' }); banner(0, -2.75, -2.3, 2.9, 'FONDUE ISCH GUET', 'UND GIT E GUETI LUUNE', '#c8282e');
        P(senn, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin' }); P(baeuerin, { x: 1.15, face: -1, pose: 'cheer', expr: 'grin' });
        L1(tKurz - .05, 'KURZ:', .64); L2(t, tFigu - .1, 'FIGUGEGL!', .8, '#ffe14d'); } },
    // O1 Weltausstellung New York 1964
    { s: bo.s, e: tAmerika - .05, light: DAY, cam: C(bo.s, tAmerika, -10.3, -9.6, 2), fx: () => { sparkle(0, -1.6, -2.3, tServ, .45, 7); },
      draw: t => { bgPass({ w: 'fair' }); table(0, -2.35, 1.5, '#d8282e'); caquelon(0, -.82, -2.36, .62, 1); crossFlag(-.25, -2.7, -2.4, .7);
        P(koechin, { x: -1.1, face: 1, pose: 'point', expr: 'grin' }); P(ami, { x: 1.1, face: -1, pose: t > tServ ? 'hold' : 'idle', item: t > tServ ? 'fork' : null, forkA: -2.3, cheesy: 1, expr: t > tServ ? 'grin' : 'neutral' });
        L1(bo.s, 'WELTAUSSTELLUNG NEW YORK', .4); L2(t, t1964 - .1, t < tServ ? '1964' : '1964: FONDUE!', .58, '#ffe14d'); } },
    // O2 Fondue-Fieber + Schokolade
    { s: tAmerika - .05, e: be.s, light: () => ({ gold: .45, night: .2 }), cam: C(tAmerika, be.s, -10.1, -9.5, -2), fx: () => { sparkle(.2, -1.6, -2.3, tSchoko, .5, 8); },
      draw: t => { bgPass({ w: 'fair' }); const ch = t > tSchoko - .1; table(0, -2.35, 1.9, '#8a5a32'); caquelon(-.4, -.82, -2.36, .55, 1); if (ch) caquelon(.45, -.82, -2.36, .55, gk(tSchoko - .1), { choc: true, pot: '#f2efe6' });
        P(ami, { x: -1.05, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, expr: 'grin', jump: -.05 * Math.abs(Math.sin(t * 7)) }); P(amiF, { x: 1.05, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: ch ? 'choc' : 1, expr: 'grin', jump: -.05 * Math.abs(Math.sin(t * 7 + 1)) });
        L1(tAmerika - .05, 'AMERIKA:', .6); L2(t, tFieber - .1, ch ? 'SOGAR MIT SCHOKOLADE!' : 'FONDUE-FIEBER!', ch ? .42 : .58, ch ? '#ff9a4a' : '#ffe14d'); } },
    // E1 1999 aufgelöst
    { s: be.s, e: tDas - .05, light: DIM, cam: C(be.s, tDas, -10.2, -9.5, 2), fx: () => { },
      draw: t => { bgPass({ w: 'office' }); bigCal(.45, -2.7, -2.3, .8, '1999', 'KÄSEUNION', gk(t1999 - .1), '#2a2c3a');
        P(boss, { x: -1.0, face: 1, pose: t > tKorr ? 'shock' : 'idle', expr: t > tKorr ? 'shock' : 'worried' }); if (t > tKorr) sweat(-.8, -1.8, -2.65, tKorr);
        L1(be.s, 'KORRUPTIONSSKANDALE', .44); if (t > tAufg - .1) stampText(.45, -2.6, -2.2, tAufg, 'AUFGELÖST', .38, '#ff5a4a'); } },
    // E2 Fondue blieb – deutsche Silvestertische
    { s: tDas - .05, e: bp.s, light: NIGHTR, cam: C(tDas, bp.s, -10.2, -9.5, -2), fx: () => { sparkle(0, -1.7, -2.3, tBlieb, .45, 7); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1 }); L1(tDas - .05, 'DAS FONDUE BLIEB', .52); L2(t, tDeutsch - .1, 'AUCH BEI UNS AN SILVESTER', .4, '#ffe14d'); } },
    // P1 Käseberg loswerden
    { s: bp.s, e: tHeute - .05, light: DIM, cam: C(bp.s, tHeute, -10.4, -9.7, 2), fx: () => {},
      draw: t => { bgPass({ w: 'cellar' }); cheeseMountain(.35, -2.25, 5, 5); P(boss, { x: -1.25, face: 1, pose: 'push', expr: t > tKaeseberg ? 'worried' : 'grin', lean: 8 }); if (t > tKaeseberg) sweat(-1.05, -1.8, -2.65, tKaeseberg);
        L1(bp.s, 'DAS KARTELL WOLLTE NUR', .44); L2(t, tKaeseberg - .1, 'DEN KÄSEBERG LOSWERDEN', .42, '#ff9a4a'); } },
    // P2 heute rühren wir freiwillig
    { s: tHeute - .05, e: 9999, light: NIGHTR, cam: C(tHeute, tHeute + 3.5, -9.9, -9.4, -2), fx: () => { sparkle(0, -1.7, -2.3, tFrei, .55, 9); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1, kidItem: 'fork' }); L1(tHeute - .05, 'HEUTE RÜHREN WIR', .52); L2(t, tFrei - .1, 'FREIWILLIG DARIN HERUM!', .42, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}

build();
window.render = render;
