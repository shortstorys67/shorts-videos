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
// Der Karpfen in der Badewanne: Fastenzeit -> Fisch, Klosterteiche, Rosenberg-Teich 1590, Modergeschmack -> klares Wasser,
// lebend gekauft -> Badewanne, Familie bringt es nicht übers Herz -> Fluss + zweiter Karpfen, Prag 2026 warnt (Chlor), Supermärkte stoppen, Schuppe im Geldbeutel, Dürre 2026.
function star(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath();
  for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore(); }
function sweat(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.3 + i * .5) % 1; X.save(); X.translate(x + i * .14, y + u * .25); X.beginPath(); X.moveTo(0, -.07); X.quadraticCurveTo(.05, 0, 0, .03); X.quadraticCurveTo(-.05, 0, 0, -.07); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); } }
function heartIcon(x, y, z, s, k = 1, broken = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  const half = (sg) => { X.beginPath(); X.moveTo(0, .35); X.bezierCurveTo(sg * .1, .25, sg * .55, 0, sg * .5, -.18); X.bezierCurveTo(sg * .45, -.42, sg * .1, -.42, 0, -.2); X.closePath(); };
  for (const sg of [-1, 1]) { X.save(); X.translate(sg * broken * .12, broken * .05); X.rotate(sg * broken * .15); half(sg); X.fillStyle = '#e8354a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.restore(); }
  X.restore(); }

// ---------- Karpfen ----------
// gezeichnet im aktuellen Transform, Kopf nach +x, Länge ~1 * s
function carpL(s, o = {}) {
  const wig = Math.sin(T * (o.speed || 7) + (o.ph || 0)) * (o.wig ?? .25);
  X.save(); X.scale(s, s); X.lineJoin = 'round';
  // Schwanz
  X.save(); X.translate(-.42, 0); X.rotate(wig); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-.18, -.08, -.3, -.24); X.quadraticCurveTo(-.22, 0, -.3, .24); X.quadraticCurveTo(-.18, .08, 0, 0); X.closePath();
  X.fillStyle = col('#b0742e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke(); X.restore();
  // Rückenflosse
  X.beginPath(); X.moveTo(-.25, -.15); X.quadraticCurveTo(-.05, -.34, .12, -.2); X.lineTo(.1, -.16); X.closePath(); X.fillStyle = col('#9a642a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  // Körper
  X.beginPath(); X.moveTo(.52, -.02); X.bezierCurveTo(.45, -.22, .05, -.24, -.3, -.12); X.quadraticCurveTo(-.46, -.04, -.44, 0); X.quadraticCurveTo(-.46, .04, -.3, .1); X.bezierCurveTo(.05, .2, .45, .18, .52, -.02); X.closePath();
  const g = X.createLinearGradient(0, -.22, 0, .2); g.addColorStop(0, col('#7a6a2a', 0, 0)); g.addColorStop(.5, col('#c99a3e', 0, 0)); g.addColorStop(1, col('#f0d890', 0, 0));
  X.fillStyle = g; X.fill(); X.save(); X.clip();
  X.strokeStyle = 'rgba(90,60,20,.45)'; X.lineWidth = .012; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { X.beginPath(); X.arc(-.25 + i * .1 + (j % 2) * .05, -.12 + j * .07, .045, -PI / 2, PI / 2); X.stroke(); }
  X.restore(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s; X.stroke();
  // Brustflosse
  X.save(); X.translate(.18, .07); X.rotate(.5 + wig * .5); ell(-.06, .03, .08, .035); X.fillStyle = col('#b0742e', 0, 0); X.fill(); X.lineWidth = 2.4 / S / s; X.stroke(); X.restore();
  // Kiemen, Auge, Maul, Barteln
  X.beginPath(); X.arc(.28, -.02, .1, -1.1, 1.1); X.strokeStyle = 'rgba(60,40,20,.6)'; X.lineWidth = .014; X.stroke();
  const ex = o.expr || 'smile';
  ell(.37, -.07, .045, .045); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.2 / S / s; X.stroke();
  if (ex === 'wink') { X.beginPath(); X.moveTo(.34, -.07); X.lineTo(.4, -.07); X.lineWidth = .02; X.stroke(); }
  else { ell(.38 + (ex === 'shock' ? 0 : .01), -.065, ex === 'shock' ? .012 : .022, ex === 'shock' ? .012 : .024); X.fillStyle = PLUM; X.fill(); }
  if (ex === 'sad' || ex === 'worried') { X.beginPath(); X.moveTo(.32, -.14); X.lineTo(.42, -.12); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  X.beginPath(); if (ex === 'shock') ell(.5, .02, .025, .03); else X.arc(.46, .0, .05, .3, 1.3); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.beginPath(); X.moveTo(.5, .02); X.quadraticCurveTo(.55, .08, .52, .13); X.moveTo(.48, .03); X.quadraticCurveTo(.5, .1, .46, .14); X.lineWidth = .012; X.stroke();
  if (o.sick) { X.globalAlpha = .55; X.fillStyle = '#9ad88a'; ell(.1, -.02, .4, .15); X.fill(); X.globalAlpha = 1; }
  X.restore();
}
function carp(x, y, z, s, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(face, 1); X.rotate((o.rot || 0) * face); carpL(s, o); X.restore(); }
// Badewanne: back (Wasser) -> Inhalt -> front
function tubBack(x, z, w = 2.3, water = '#5ab0e0') { setLayer(z, 0);
  rect(x - w / 2, -.92, w, .4); X.fillStyle = col(water, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  for (let i = 0; i < 6; i++) { const xx = x - w / 2 + .2 + ((i * .41 + T * .15) % (w - .4)); X.beginPath(); X.moveTo(xx - .12, -.88); X.quadraticCurveTo(xx, -.9 - .02 * Math.sin(T * 3 + i), xx + .12, -.88); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .018; X.stroke(); } }
function tubFront(x, z, w = 2.3, tint = '#f4f2ee') { setLayer(z, 0);
  X.beginPath(); X.moveTo(x - w / 2 - .08, -.84); X.lineTo(x + w / 2 + .08, -.84); X.quadraticCurveTo(x + w / 2 + .02, -.12, x + w / 2 - .3, -.12); X.lineTo(x - w / 2 + .3, -.12); X.quadraticCurveTo(x - w / 2 - .02, -.12, x - w / 2 - .08, -.84); X.closePath();
  const g = X.createLinearGradient(0, -.84, 0, -.12); g.addColorStop(0, col(tint, 0, 0)); g.addColorStop(1, col('#c8d0dc', 0, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke();
  rect(x - w / 2 - .12, -.9, w + .24, .08); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.stroke();
  for (const s of [-1, 1]) { ell(x + s * (w / 2 - .35), -.07, .09, .07); X.fillStyle = col('#d8b04a', 0, 0); X.fill(); X.stroke(); } }
function scaled(sc, cx, fn) { const sl = setLayer; setLayer = (z, f) => { sl(z, f); X.translate(cx, 0); X.scale(sc, sc); X.translate(-cx, 0); }; try { fn(); } finally { setLayer = sl; } }
function tubCarp(x, z, w, cx, o = {}) { if (!o._s) return scaled(o.sc || 1.45, x, () => tubCarp(x, z, w, cx, Object.assign({}, o, { _s: 1 }))); tubBack(x, z, w, o.water); const jump = o.jump || 0; carp(cx, -.97 - jump, z, o.s || .85, o.face || 1, Object.assign({ rot: -jump * .6 }, o)); if (o.duck) duck(o.duck, -.93 + Math.sin(T * 2.5) * .015, z, .22); tubFront(x, z, w); }
function duck(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, .5, .3); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  ell(.32, -.38, .22, .22); X.fill(); X.stroke(); X.beginPath(); X.moveTo(.5, -.4); X.lineTo(.72, -.34); X.lineTo(.5, -.28); X.closePath(); X.fillStyle = '#f07a2a'; X.fill(); X.stroke(); ell(.38, -.44, .035, .035); X.fillStyle = PLUM; X.fill(); X.restore(); }
function splash(x, y, z, t0, s = 1) { const u = (T - t0) / .7; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < 12; i++) { const a = -PI * (.1 + .8 * rnd(i * 3)), v = (1.2 + rnd(i) * 1.6) * s, px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 4.5 * u * u * s; ell(px, py, .05 * s, .07 * s); X.fillStyle = `rgba(150,210,250,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); } }
function bubbles(x, y, z, n = 8, s = 1) { setLayer(z, 0); for (let i = 0; i < n; i++) { const u = (T * .5 + rnd(i * 5)) % 1; ell(x + (rnd(i) - .5) * s + Math.sin(T * 3 + i) * .04, y - u * 1.6 * s, (.03 + rnd(i * 7) * .04) * s, (.03 + rnd(i * 7) * .04) * s);
  X.strokeStyle = `rgba(255,255,255,${.9 * (1 - u)})`; X.lineWidth = 2 / S; X.stroke(); } }
function stink(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 3; i++) { const u = ((T - t0) * .8 + i / 3) % 1; X.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y - u * .8 - k * .04; X.lineTo(x + (i - 1) * .22 + Math.sin(k * .9 + T * 5 + i) * .05, yy); }
  X.strokeStyle = `rgba(110,160,60,${1 - u})`; X.lineWidth = .045; X.lineCap = 'round'; X.stroke(); } }
function sink(x, z) { setLayer(z, 0); rect(x - .06, -.85, .12, .85); X.fillStyle = col('#e8eef2', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  X.beginPath(); X.moveTo(x - .4, -1.0); X.lineTo(x + .4, -1.0); X.quadraticCurveTo(x + .38, -.8, x, -.8); X.quadraticCurveTo(x - .38, -.8, x - .4, -1.0); X.closePath(); X.fillStyle = col('#f4f6f8', 0, 0); X.fill(); X.stroke();
  rect(x - .28, -1.24, .14, .24); X.fillStyle = 'rgba(200,230,250,.8)'; X.fill(); X.stroke(); rect(x - .25, -1.42, .03, .3); X.fillStyle = '#3a9ad8'; X.fill(); X.stroke(); rect(x - .19, -1.38, .03, .26); X.fillStyle = '#e8454a'; X.fill(); X.stroke();
  rect(x - .45, -2.3, .9, .9); X.fillStyle = col('#d8eef8', 0, 0); X.fill(); X.lineWidth = 4 / S; X.stroke(); X.beginPath(); X.moveTo(x - .3, -1.6); X.lineTo(x - .1, -2.1); X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = .04; X.stroke(); }
function tap(x, y, z, drip = 0) { setLayer(z, 0); rect(x - .05, y - .25, .1, .25); X.fillStyle = col('#b8c0cc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); rect(x - .05, y - .25, .35, .08); X.fill(); X.stroke(); rect(x + .24, y - .2, .07, .1); X.fill(); X.stroke();
  ell(x, y - .3, .1, .05); X.fillStyle = col('#c83a3a', 0, 0); X.fill(); X.stroke();
  if (drip) for (let i = 0; i < 3; i++) { const u = (T * 1.4 + i / 3) % 1; ell(x + .275, y - .08 + u * .5, .025, .035); X.fillStyle = 'rgba(140,200,250,.9)'; X.fill(); } }
function wallet(x, y, z, s, k = 1, scale = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.3, 1, .6); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); rect(-.5, -.3, 1, .14); X.fillStyle = col('#5a3420', 0, 0); X.fill(); X.stroke();
  rect(-.4, -.5, .5, .25); X.fillStyle = '#9ad08a'; X.fill(); X.stroke(); rect(-.05, -.47, .4, .22); X.fillStyle = '#c8e8b0'; X.fill(); X.stroke();
  if (scale > 0) { const sy = lerp(-1.2, -.38, eob(clamp(scale, 0, 1))); X.save(); X.translate(.25, sy); X.rotate(.3); scaleL(.22); X.restore(); }
  X.restore(); }
function scaleL(r) { X.beginPath(); X.moveTo(-r, r * .4); X.quadraticCurveTo(-r, -r, 0, -r); X.quadraticCurveTo(r, -r, r, r * .4); X.quadraticCurveTo(0, r * .9, -r, r * .4); X.closePath();
  const g = X.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#d8e4f0'); g.addColorStop(1, '#f6e6a8'); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .12; X.stroke();
  for (let i = 1; i < 4; i++) { X.beginPath(); X.arc(0, r * .5, r * i * .32, -PI * .85, -PI * .15); X.strokeStyle = 'rgba(120,140,170,.6)'; X.lineWidth = r * .05; X.stroke(); } }
function plateFood(x, z, kind, k = 1) { setLayer(z, 0); ell(x, -.88, .42, .1); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  if (kind === 'ham') { X.beginPath(); X.ellipse(x, -.98, .28, .16, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#c8603a', 0, 0); X.fill(); X.stroke(); rect(x + .2, -1.1, .2, .06); X.fillStyle = '#f2ece0'; X.fill(); X.stroke(); }
  else { X.save(); setLayer(z, 0); X.translate(x, -.97); carpL(.6, { wig: .05, expr: 'smile' }); X.restore(); } }
function tubM(x, z, s = 1, water = '#4a8ac8') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); // Verkaufsbottich
  X.beginPath(); X.moveTo(-1.0, -.95); X.lineTo(1.0, -.95); X.lineTo(.9, 0); X.lineTo(-.9, 0); X.closePath(); X.fillStyle = col('#3a6a9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S / s; X.stroke();
  for (const yy of [-.7, -.3]) { rect(-.97, yy, 1.94, .07); X.fillStyle = col('#2a4a6a', 0, 0); X.fill(); }
  ell(0, -.95, 1.0, .1); X.fillStyle = col(water, 0, 0); X.fill(); X.stroke(); X.restore(); }
function shopFront(z, crossK = 0) { setLayer(z, 0); rect(-6, -6, 12, 6); X.fillStyle = col('#e8e2d6'); X.fill(); ink(3, PLUM);
  rect(-3.2, -5.2, 6.4, 1.0); X.fillStyle = col('#3a8a5a'); X.fill(); ink(3, PLUM); X.font = '800 .7px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('SUPERMARKT', 0, -4.45); X.textAlign = 'left';
  for (const xx of [-4.5, -1.5, 1.5, 4.5]) { rect(xx - 1.3, -3.7, 2.6, 2.6); X.fillStyle = col('#9ac8e8'); X.fill(); ink(3, PLUM); X.beginPath(); X.moveTo(xx - .9, -1.4); X.lineTo(xx - .3, -3.4); X.strokeStyle = 'rgba(255,255,255,.6)'; lw(6); X.stroke(); } }
function priceSign(x, y, z, k, txt = '€/kg') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(-.05);
  rect(-.5, -.35, 1, .7); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('KARPFEN', 0, -.12);
  X.fillStyle = '#c8282e'; X.font = '800 .24px Poppins'; X.fillText(txt, 0, .2); X.restore(); X.textAlign = 'left'; }
function arrowUp(x, y, z, k, s = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.beginPath(); X.moveTo(-.12, .4); X.lineTo(-.12, 0); X.lineTo(-.3, 0); X.lineTo(0, -.4); X.lineTo(.3, 0); X.lineTo(.12, 0); X.lineTo(.12, .4); X.closePath();
  X.fillStyle = '#e8354a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore(); }

// ---------- Hüte / Kleidung ----------
const _hatK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tonsure') { for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .42 * hw, top + .34 * HH, .14 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .1 * HH, .36 * hw, .08 * HH, 0, PI, 2 * PI); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'feather') { X.beginPath(); X.ellipse(0, top + .12 * HH, .7 * hw, .1 * HH, 0, 0, 2 * PI); X.fillStyle = col('#2a2a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .06 * HH, .42 * hw, .32 * HH, 0, PI, 2 * PI); X.closePath(); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.2 * hw, top - .05 * HH); X.quadraticCurveTo(-.7 * hw, top - .7 * HH, -.25 * hw, top - .9 * HH); X.quadraticCurveTo(-.3 * hw, top - .4 * HH, -.05 * hw, top - .1 * HH); X.closePath(); X.fillStyle = col('#d83a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5e6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .13 * HH, .34 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#44474f', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'specs') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .28 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#8a8a96', 0, 0); X.fill(); X.stroke();
    for (const dx of [-.04, .22]) { ell(dx * hw + .08 * hw, hy, .1 * hw, .09 * HH); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); } X.restore(); return; }
  if (t === 'grey') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .3 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#c8c8d0', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'greybun') { X.beginPath(); X.ellipse(0, top + .25 * HH, .52 * hw, .36 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#d0ccd4', 0, 0); X.fill(); X.stroke(); ell(-.1 * hw, top - .08 * HH, .17 * hw, .14 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'ushanka') { X.beginPath(); X.ellipse(0, top + .16 * HH, .5 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#6a4a3a', 0, 0); X.fill(); X.stroke();
    rect(-.54 * hw, top + .08 * HH, 1.08 * hw, .16 * HH); X.fillStyle = col('#d8c8a8', 0, 0); X.fill(); X.stroke(); for (const s of [-1, 1]) { rect(s > 0 ? .4 * hw : -.54 * hw, top + .2 * HH, .14 * hw, .4 * HH); X.fill(); X.stroke(); } X.restore(); return; }
  X.restore(); return _hatK(t, hy, HH, hw, f, lift);
};
const _itemK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'net') { X.beginPath(); X.moveTo(r[0] - .1, r[1] + .3); X.lineTo(r[0] + .55, r[1] - .9); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke();
    X.save(); X.translate(r[0] + .62, r[1] - 1.0); ell(0, 0, .22, .08); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.beginPath(); X.moveTo(-.22, 0); X.quadraticCurveTo(0, .45, .22, 0); X.fillStyle = 'rgba(240,240,230,.35)'; X.fill(); X.stroke();
    for (let i = -2; i <= 2; i++) { X.beginPath(); X.moveTo(i * .08, -.02); X.lineTo(i * .04, .3); X.lineWidth = .01; X.stroke(); } if (p.netFish) { X.translate(0, .14); carpL(.32, { wig: .4, speed: 12 }); } X.restore(); return; }
  if (t === 'carp') { X.save(); X.translate((l[0] + r[0]) / 2 + .08, Math.min(l[1], r[1]) - .05); X.rotate(-.1); carpL(.62, { wig: .35, speed: 10, expr: p.carpExpr || 'shock' }); X.restore(); return; }
  if (t === 'bagfish') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.04, 0); X.lineTo(.04, 0); X.lineTo(.22, .55); X.quadraticCurveTo(0, .7, -.22, .55); X.closePath(); X.fillStyle = 'rgba(200,230,250,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    X.translate(0, .42); X.rotate(-1.2); carpL(.38, { wig: .3, speed: 9, expr: 'shock' }); X.restore(); return; }
  if (t === 'bucket') { X.save(); X.translate((l[0] + r[0]) / 2, Math.max(l[1], r[1]) + .05); X.beginPath(); X.moveTo(-.22, 0); X.lineTo(.22, 0); X.lineTo(.17, .38); X.lineTo(-.17, .38); X.closePath(); X.fillStyle = col('#c8ccd4', 0, 0); X.fill(); X.stroke();
    ell(0, 0, .22, .05); X.fillStyle = '#5ab0e0'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'fork') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.lineTo(r[0] + .1, r[1] - .32); X.strokeStyle = '#c0c4cc'; X.lineWidth = .03; X.stroke(); ell(r[0] + .11, r[1] - .36, .07, .05); X.fillStyle = '#f0e0c0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); return; }
  if (t === 'clip') { const cx = r[0] + .05, cy = r[1] - .2; rect(cx - .17, cy - .24, .34, .44); X.fillStyle = col('#a8743a', 0, 0); X.fill(); X.stroke(); rect(cx - .13, cy - .19, .26, .34); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .1, cy - .14 + i * .07, .2, .02); X.fillStyle = '#8a8496'; X.fill(); } return; }
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .2; rect(cx - .32, cy - .4, .64, .5); X.fillStyle = '#f4efe0'; X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { rect(cx - .26, cy - .2 + i * .07, .52 - (i % 2) * .15, .025); X.fillStyle = '#8a8496'; X.fill(); } rect(cx - .26, cy - .34, .52, .08); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'shovel') { X.beginPath(); X.moveTo(r[0] - .05, r[1] - .5); X.lineTo(r[0] + .25, r[1] + .8); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke(); X.save(); X.translate(r[0] + .27, r[1] + .9); X.rotate(-.2); rect(-.1, 0, .2, .25); X.fillStyle = '#9aa0aa'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); X.restore(); return; }
  if (t === 'wallet') { X.save(); X.translate(r[0] + .05, r[1] - .1); rect(-.16, -.1, .32, .2); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  return _itemK(t, hands, h, p);
};
// ---------- Figuren ----------
const vater = (o) => Object.assign({ c: '#3a6a9a', hat: 'hair', must: '#3a2620', belt: null, shoe: '#2a1e18', seed: 11, h: 1.8, expr: 'smile' }, o);
const mutter = (o) => Object.assign({ c: '#b04a5a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 13, h: 1.68, expr: 'smile' }, o);
const kind = (o) => Object.assign({ c: '#e0a030', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 17, h: 1.2, kid: true, expr: 'grin' }, o);
const opa = (o) => Object.assign({ c: '#6a5a4a', hat: 'grey', must: '#e8e8ec', belt: null, shoe: '#2a1e18', seed: 19, h: 1.74, expr: 'grin' }, o);
const oma = (o) => Object.assign({ c: '#7a8a5a', hat: 'greybun', belt: null, shoe: '#2a1e18', seed: 23, h: 1.62, expr: 'smile' }, o);
const moench = (o) => Object.assign({ c: '#6a4a30', hat: 'tonsure', belt: '#d8c08a', shoe: '#3a2a1e', seed: 29, h: 1.76, expr: 'smile' }, o);
const adel = (o) => Object.assign({ c: '#7a2a4a', hat: 'feather', must: '#2a1e18', belt: '#e8c040', shoe: '#1a1a22', seed: 31, h: 1.8, expr: 'grin' }, o);
const arbeiter = (o) => Object.assign({ c: '#8a7a5a', hat: 'wool', belt: '#4a3420', shoe: '#2a1e18', seed: 37, h: 1.76, expr: 'neutral' }, o);
const haendler = (o) => Object.assign({ c: '#2a5a7a', hat: 'ushanka', belt: '#e8e8ec', shoe: '#1a1a22', seed: 41, h: 1.82, expr: 'grin' }, o);
const expertin = (o) => Object.assign({ c: '#3a8a6a', hat: 'specs', belt: null, shoe: '#2a2230', seed: 43, h: 1.72, expr: 'neutral' }, o);
const beamter = (o) => Object.assign({ c: '#4a4a5a', hat: 'fedora', belt: null, shoe: '#111', seed: 47, h: 1.78, expr: 'neutral' }, o);

// ---------- Welt ----------
function tiles(z, c1, c2, top = -16) { setLayer(z, 0); rect(-40, top, 80, -top); X.fillStyle = col(c1); X.fill(); X.beginPath();
  for (let x = -40; x < 40; x += .5) { X.moveTo(x, top); X.lineTo(x, 0); } for (let y = 0; y > top; y -= .5) { X.moveTo(-40, y); X.lineTo(40, y); } X.strokeStyle = col(c2); lw(2.4); X.stroke(); }
function church(x, z, s) { setLayer(z); rect(x - 3 * s, -3 * s, 6 * s, 3 * s); fillInk(col('#e8dcc4'), 2.4, PLUM); X.beginPath(); X.moveTo(x - 3.3 * s, -3 * s); X.lineTo(x, -5 * s); X.lineTo(x + 3.3 * s, -3 * s); X.closePath(); fillInk(col('#a8483a'), 2.4, PLUM);
  rect(x + 1.5 * s, -7 * s, 1.6 * s, 7 * s); fillInk(col('#efe4cc'), 2.4, PLUM); X.beginPath(); X.moveTo(x + 1.3 * s, -7 * s); X.lineTo(x + 2.3 * s, -9.5 * s); X.lineTo(x + 3.3 * s, -7 * s); X.closePath(); fillInk(col('#4a6a5a'), 2.4, PLUM);
  for (const wx of [-1.8, -.6, .6]) { X.beginPath(); X.arc(x + wx * s, -1.6 * s, .3 * s, PI, 0); X.lineTo(x + (wx + .3) * s, -.6 * s); X.lineTo(x + (wx - .3) * s, -.6 * s); X.closePath(); X.fillStyle = col(GOLD > .3 || NIGHT > .3 ? '#ffd27a' : '#5a6a8a'); X.fill(); ink(2, PLUM); } }
function reeds(z, x0, x1, n = 10) { setLayer(z); for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * rnd(i * 13 + z), h = .6 + rnd(i * 3) * .6, sw = Math.sin(T * 1.5 + i) * .05; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + sw, -h * .6, x + sw * 2, -h); X.strokeStyle = col('#4a7a3a'); lw(4); X.stroke();
  ell(x + sw * 2, -h - .08, .04, .12); X.fillStyle = col('#6a4a2a'); X.fill(); } }
function pondWater(z0, z1, c) { for (let z = z0; z >= z1; z = z * .62) { lawn(z, z === z0 ? c : c); } }
function bareTree(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.lineTo(x, -3 * s); for (const [a, l] of [[-.6, 1.4], [.5, 1.2], [-.2, 1.6], [.9, .9]]) { X.moveTo(x, -2 * s - l * .3 * s); X.lineTo(x + Math.sin(a) * l * s, -2 * s - l * .3 * s - Math.cos(a) * l * s); } X.strokeStyle = col('#4a3a32'); lw(5); X.stroke(); }
function farWorld(o = {}) {
  const w = o.w || 'bath';
  if (w === 'bath') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a3a44'); X.fillRect(0, 0, W, H); tiles(8, o.wall || '#b8e0d8', o.wall2 || '#98c8c0'); setLayer(8, 0); rect(-40, -1.2, 80, .12); X.fillStyle = col('#4a8a9a'); X.fill();
    lawn(8, '#d8dce4', -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#b0b8c4'); lw(2.4); X.stroke(); } return; }
  if (w === 'room') { parlor({ wall: o.wall || '#7d5f7a', wall2: o.wall2 || '#6c4f69' }); return; }
  if (w === 'under') { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a8a6a'); g.addColorStop(.6, '#3a5a3a'); g.addColorStop(1, '#2a3a22'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.save(); X.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x = W * (i / 5) + Math.sin(T * .5 + i) * 40; X.beginPath(); X.moveTo(x - 30, 0); X.lineTo(x + 30, 0); X.lineTo(x + 160, H); X.lineTo(x + 40, H); X.closePath(); X.fillStyle = 'rgba(200,240,200,.08)'; X.fill(); } X.restore();
    lawn(30, '#5a4630', -60, 60, 0); lawn(6, '#4a3a26', -40, 40, 0); for (let i = 0; i < 14; i++) { setLayer(6, 0); ell(-6 + rnd(i) * 12, -.05, .2 + rnd(i * 3) * .3, .08); X.fillStyle = col('#3a2e1e'); X.fill(); } return; }
  sky();
  if (w === 'pond' || w === 'dam' || w === 'dry') {
    ridge(2400, '#6f8aa8', -60, 70, 0.0016, 2.1, .4); ridge(900, w === 'dry' ? '#9a9a5a' : '#5a8a5a', -30, 40, 0.004, 7.1, .3); lawn(400, w === 'dry' ? '#a8a060' : '#6a9a58');
    if (o.church) church(-18, 160, 1.6);
    for (const [x, s] of [[-30, 1.4], [26, 1.6], [40, 1.2]]) pine(200, x, s * 3);
    if (w === 'dam') { lawn(150, '#3f7fb4'); setLayer(60); X.beginPath(); X.moveTo(-200, 0); X.lineTo(-200, -1.6); X.lineTo(200, -1.6); X.lineTo(200, 0); X.closePath(); fillInk(col('#7aa85a'), 2.4, PLUM);
      for (let i = 0; i < 18; i++) roundTreeK(60, -60 + i * 7, .9, -1.6); lawn(40, '#3f7fb4'); }
    else if (w === 'dry') { lawn(120, '#b89a6a'); lawn(25, '#c8a878'); for (let i = 0; i < 26; i++) { setLayer(4 + rnd(i) * 20); const x = (rnd(i * 3) - .5) * 30; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + .5, 0); X.lineTo(x + .9, 0); X.strokeStyle = col('#7a5a3a'); lw(3); X.stroke(); }
      for (const z of [18, 10, 6, 3, 1]) { setLayer(z); for (let i = 0; i < 6; i++) { const x = (rnd(i * 7 + z) - .5) * 10 * (z + 10) / 10; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + .6, 0); X.lineTo(x + .9, 0); X.strokeStyle = col('#7a5a3a'); lw(4); X.stroke(); } } lawn(4, '#d0b080'); return; }
    else { lawn(150, '#3f7fb4'); }
    for (const z of [100, 60, 35, 20, 12]) { setLayer(z); for (let i = 0; i < 8; i++) { const x = ((rnd(i * 3 + z) - .5) * 26 * (z + 12) / 12) + ((T * .4) % 6) - 3, ww = (.4 + rnd(i * 7 + z) * .8) * (1 + z * .08);
      X.beginPath(); X.moveTo(x - ww, .02); X.quadraticCurveTo(x, -.02, x + ww, .02); X.strokeStyle = col('#9ad0f0'); lw(3); X.stroke(); } }
    reeds(9, -8, -3, 8); reeds(9, 3.5, 9, 8); lawn(8, '#6a9a58', -60, 60); reeds(4, -4, -2.2, 6); reeds(4, 2.3, 4.5, 6); lawn(1.5, '#78a85e', -40, 40); return; }
  if (w === 'river') { ridge(2400, '#5a6a8a', -60, 70, 0.0016, 2.1, .4); ridge(900, '#dfe6ee', -30, 40, 0.004, 7.1, .3); lawn(400, '#e3e9f0'); for (let i = 0; i < 10; i++) bareTree(120, -60 + i * 13 + rnd(i) * 5, 2.4);
    lawn(90, '#3a6a9a'); for (const z of [60, 35, 20, 12]) { setLayer(z); for (let i = 0; i < 8; i++) { const x = ((rnd(i * 3 + z) - .5) * 26 * (z + 12) / 12) + ((T * .8) % 6) - 3, ww = (.4 + rnd(i * 7 + z) * .8) * (1 + z * .08);
      X.beginPath(); X.moveTo(x - ww, .02); X.quadraticCurveTo(x, -.02, x + ww, .02); X.strokeStyle = col('#8ab8e0'); lw(3); X.stroke(); } }
    lawn(5, '#eef2f6', -40, 40); bareTree(7, -3.2, 1.1); bareTree(9, 3.6, 1.3); return; }
  if (w === 'market') { street(); for (const x of [-2.6, 2.8]) { setLayer(12); lamp(x * 2, 12, NIGHT > .3 || GOLD > .3); } return; }
  if (w === 'prag') { ridge(2400, '#6a7aa0', -40, 50, 0.0016, 2.1, .4); lawn(600, '#cfd8e6'); setLayer(300);
    for (let i = 0; i < 16; i++) { const x = -120 + i * 16 + rnd(i) * 6, h = 18 + rnd(i * 3) * 16; rect(x - 5, -h, 10, h); fillInk(col(['#c8a88a', '#b89878', '#d8c0a0', '#a88870'][i % 4]), 2, PLUM);
      if (i % 3 === 0) { for (const dx of [-3, 3]) { rect(x + dx - 1.5, -h - 14, 3, 14); fillInk(col('#8a7a6a'), 2, PLUM); X.beginPath(); X.moveTo(x + dx - 2, -h - 14); X.lineTo(x + dx, -h - 26); X.lineTo(x + dx + 2, -h - 14); X.closePath(); fillInk(col('#3a4a4a'), 2, PLUM); } }
      else { X.beginPath(); X.moveTo(x - 5.5, -h); X.lineTo(x, -h - 6); X.lineTo(x + 5.5, -h); X.closePath(); fillInk(col('#b0483a'), 2, PLUM); } }
    lawn(40, '#9aa4b4'); lawn(8, '#b8c0cc', -40, 40); return; }
  if (w === 'shop') { ridge(2400, '#6a7aa0', -40, 50, 0.0016, 2.1, .4); lawn(600, '#cfd8e6'); shopFront(9); lawn(9, '#b8c0cc', -40, 40); return; }
}
function roundTreeK(z, x, s, y0 = 0) { setLayer(z); rect(x - .25 * s, y0 - 2.2 * s, .5 * s, 2.2 * s); fillInk(col('#7a5a3c'), 2.4, PLUM); ell(x, y0 - 3.2 * s, 1.6 * s, 1.4 * s); fillInk(col('#4f9440'), 2.6, PLUM); }
function xmasTree(x, z, s) { setLayer(z, 0); rect(x - .12 * s, -.5 * s, .24 * s, .5 * s); X.fillStyle = col('#5a3a22'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.0 - k * .55) * s, yb = -.4 * s - k * .8 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 1.3 * s); X.lineTo(x + w / 2, yb); X.closePath(); fillInk(col(['#24603a', '#2a6a42', '#30744a'][k]), 2.4, PLUM); }
  for (let i = 0; i < 9; i++) { ell(x + (rnd(i) - .5) * 1.2 * s * (1 - (i % 3) * .25), -.6 * s - (i % 3) * .8 * s - rnd(i * 4) * .3 * s, .07 * s, .07 * s); X.fillStyle = ['#e03a3a', '#f0c030', '#3a8ad0'][i % 3]; X.fill(); }
  star(x, -2.95 * s, z, .16 * s, 1); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bm = B('monks'), bp = B('pond'), bu = B('mud'), bt = B('tub'), bf = B('family'), br = B('release'), bd = B('today'), bx = B('payoff');
  const tBaden = w('Baden'), tKeiner = w('keiner'), tUnd = w('Und', bh.s), tFrueher = w('früher', bh.s), tNormal = w('normal'),
    tWeisst = w('Weißt'), tAdvent = w('Advent'), tFasten = w('Fastenzeit'), tAn = w('An', bw.s), tFleisch = w('Fleisch'), tFisch = w('Fisch', bw.s), tErlaubt = w('erlaubt'),
    tMittel = w('Mittelalter'), tMoenche = w('Mönche'), tKloster = w('Klosterteichen'), tSpaeter = w('Später'), tAdel = w('Adel'), tRiesig = w('riesige'),
    tSued = w('Südböhmen'), t1590 = w('1590'), tRosen = w('Rosenberg-Teich'), tMit = w('mit', bp.s), tDamm = w('Damm'), tKm = w('Kilometern'),
    tDoch = w('Doch', bu.s), tWuehlt = w('wühlt'), tSchlamm = w('Schlamm'), tDarum = w('Darum'), tModrig = w('modrig'),
    tTrick = w('Trick'), tKlar = w('klarem'), tAlso = w('Also'), tLebend = w('lebend'), tUnd2 = w('Und', bt.s), tWanne = w('Wanne'),
    tTage = w('Tagelang'), tZahn = w('Zahnbürste'), tEnte = w('Quietscheente'), tUnd3 = w('Und', bf.s), tHeilig2 = w('Heiligabend', bf.s), tHerz = w('Herz'),
    tFluss = w('Fluss'), tFrei = w('frei'), tKaufen = w('kaufen', br.s), tZweiten = w('zweiten'), tDoch2 = w('Doch', br.s), tWarnen = w('warnen'), tStirbt = w('stirbt'), tBald = w('bald'),
    tPrag = w('Prag'), tBadew = w('Badewanne', bd.s), tLeitung = w('Leitungswasser'), tChlor = w('Chlor'), tUnd4 = w('Und', bd.s), tSuper = w('Supermarktketten'), tKeine = w('keine', bd.s), tMehr = w('mehr', bd.s),
    tWas = w('Was'), tSchuppe = w('Schuppe'), tGeldb = w('Geldbeutel'), tSie2 = w('Sie', bx.s), tGeld = w('Geld', bx.s), tPasst = w('Passt'), tDuerre = w('Dürre-Sommer'), tWird = w('wird', bx.s), tTeurer = w('teurer');
  KICKS = [{ t: tBaden, a: 8 }, { t: tKeiner, a: 10 }, { t: tNormal, a: 8 }, { t: tFasten, a: 8 }, { t: tFleisch, a: 10 }, { t: tErlaubt, a: 9 }, { t: tMoenche, a: 7 }, { t: tRiesig, a: 9 }, { t: t1590, a: 8 }, { t: tKm, a: 10 },
    { t: tWuehlt, a: 9 }, { t: tModrig, a: 12 }, { t: tKlar, a: 8 }, { t: tLebend, a: 9 }, { t: tWanne, a: 14 }, { t: tEnte, a: 8 }, { t: tHerz, a: 10 }, { t: tFrei, a: 9 }, { t: tZweiten, a: 11 }, { t: tStirbt, a: 12 },
    { t: tPrag, a: 8 }, { t: tChlor, a: 12 }, { t: tMehr, a: 10 }, { t: tSchuppe, a: 9 }, { t: tGeld, a: 10 }, { t: tDuerre, a: 10 }, { t: tTeurer, a: 16 }];
  TREMORS = [{ a: tKeiner - .1, b: tKeiner + .7, amp: 1.4 }, { a: tFleisch - .1, b: tFleisch + .7, amp: 1.4 }, { a: tModrig - .1, b: tModrig + .8, amp: 2.0 }, { a: tWanne - .1, b: tWanne + .7, amp: 2.2 },
    { a: tStirbt - .1, b: tStirbt + 1.0, amp: 1.8 }, { a: tChlor - .1, b: tChlor + .8, amp: 1.8 }, { a: tDuerre - .1, b: tDuerre + 1.0, amp: 1.6 }, { a: tTeurer - .1, b: tTeurer + 1.2, amp: 2.4 }];
  DANGER = [tFleisch, tModrig, tStirbt, tChlor];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .05 }), GOLDL = () => ({ gold: .45 }), ROOM = () => ({ gold: .2 }), EVE = () => ({ gold: .35, night: .45 }), DUSK = () => ({ gold: .3, night: .3 }), HOT = () => ({ gold: .7 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const jumpAt = (t0, d = .7) => { const u = (T - t0) / d; return u > 0 && u < 1 ? Math.sin(u * PI) * .7 : 0; };
  const hop = (per = 2.2, ph = 0) => { const u = ((T + ph) % per) / .6; return u < 1 ? Math.sin(u * PI) * .45 : 0; };
  SHOTS = [
    // H1 Badewanne mit lebendem Karpfen
    { s: 0, e: tBaden - .05, light: ROOM, cam: C(0, tBaden, -10.2, -9.5, -2), fx: () => { splash(0, -1.5, -2.3, .9, .9); splash(0, -1.5, -2.3, 2.2, .9); },
      draw: t => { bgPass({ w: 'bath' }); sink(1.3, -1.6); tubCarp(-.1, -2.3, 2.0, .05 + Math.sin(t * .8) * .3, { jump: hop(1.3, .4), face: Math.cos(t * .8) > 0 ? 1 : -1, expr: 'smile' });
        P(kind, { x: -1.3, face: 1, pose: 'point', expr: 'grin', z: -2.0 }); L1(.1, 'VOR WEIHNACHTEN:', .48); L2(t, 1.6, 'KARPFEN IN DER WANNE!', .42, '#ffe14d'); } },
    // H2 Baden darf keiner
    { s: tBaden - .05, e: tUnd - .05, light: ROOM, cam: C(tBaden, tUnd, -9.9, -9.4, 2), fx: () => { splash(-.6, -1.5, -2.3, tKeiner - .15, 1.1); },
      draw: t => { bgPass({ w: 'bath' }); P(vater, { x: 1.05, face: -1, pose: t > tKeiner ? 'shock' : 'hold', item: t > tKeiner ? null : 'paper', c: '#e8e2f0', expr: t > tKeiner ? 'shock' : 'smile', z: -2.7 });
        duck(1.55, -1.75, -2.6, .2); tubCarp(-.35, -2.3, 1.7, -.4, { jump: jumpAt(tKeiner - .3, .8), face: 1, expr: t > tKeiner ? 'wink' : 'smile' });
        L1(tBaden, 'BADEN?', .6); L2(t, tKeiner - .1, 'VERBOTEN!', .7, '#ff5a4a'); } },
    // H3 Auch bei uns früher normal (Oma & Opa, Tüte mit Karpfen)
    { s: tUnd - .05, e: bw.s, light: () => ({ gold: .55 }), cam: C(tUnd, bw.s, -10.0, -9.4, -2), fx: () => sparkle(0, -2.6, -2.3, tNormal, .6, 7),
      draw: t => { bgPass({ w: 'room', wall: '#8a7a5a', wall2: '#7a6a4a' }); P(opa, { x: -.7, face: 1, pose: 'hold', item: 'bagfish', expr: 'grin' }); P(oma, { x: .75, face: -1, pose: 'point', expr: 'grin', z: -2.5 });
        L1(tUnd, 'AUCH BEI UNS', .52); L2(t, tFrueher - .1, 'FRÜHER GANZ NORMAL', .44, '#ffe14d'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tAdvent - .3, light: ROOM, cam: C(bw.s, tAdvent, -10.0, -9.5, 2), fx: () => qmarks(0, -2.9, -2.3, tWeisst + .1, 3, .45),
      draw: t => { bgPass({ w: 'bath' }); tubCarp(0, -2.3, 2.0, Math.sin(t) * .3, { face: 1, expr: 'smile' }); P(kind, { x: -1.3, face: 1, pose: 'shock', expr: 'shock', z: -2.0 }); L1(tWeisst, 'WEISST DU, WARUM?', .5); } },
    // W2 Advent = Fastenzeit
    { s: tAdvent - .3, e: tAn - .05, light: EVE, cam: C(tAdvent, tAn, -10.0, -9.4, -2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); wallCal(1.05, -2.75, -2.25, .8, 'ADVENT', 'DEZEMBER', gk(tAdvent - .2), '#7a3a8a'); table(0, -2.3, 2.0);
        P(moench, { x: -.85, face: 1, pose: 'point', expr: 'smile' }); L1(tAdvent - .2, 'DER ADVENT WAR', .5); L2(t, tFasten - .1, 'FASTENZEIT!', .62, '#ffe14d'); } },
    // W3 Kein Fleisch, Fisch erlaubt
    { s: tAn - .05, e: bm.s, light: EVE, cam: C(tAn, bm.s, -9.9, -9.4, 2), fx: () => { flash(tFleisch, .3, '255,60,60'); sparkle(.55, -1.2, -2.25, tErlaubt, .25, 7); },
      draw: t => { bgPass({ w: 'room' }); xmasTree(-1.35, -1.2, .95); table(0, -2.3, 2.2); plateFood(-.5, -2.3, 'ham'); cross(-.5, -1.05, -2.25, .32, clamp((t - tFleisch) / .4, 0, 1));
        if (t > tFisch - .2) plateFood(.55, -2.3, 'fish');
        P(vater, { x: .1, face: 1, pose: t > tFisch ? 'cheer' : 'shock', expr: t > tFisch ? 'grin' : 'worried', z: -1.9 });
        L1(tAn, 'AN HEILIGABEND', .5); L2(t, tFleisch - .1, t < tFisch - .1 ? 'KEIN FLEISCH!' : 'FISCH: ERLAUBT!', .52, t < tFisch - .1 ? '#ff5a4a' : '#7aff8a'); } },
    // M1 Mönche, Klosterteich
    { s: bm.s, e: tSpaeter - .05, light: DAY, cam: C(bm.s, tSpaeter, -10.2, -9.5, -2), fx: () => { splash(.15, -.2, 0, tKloster - .3, .8); },
      draw: t => { bgPass({ w: 'pond', church: 1 }); carp(.15, -.5 - jumpAt(tKloster - .35, .9) * 1.8, 0, 1.0, -1, { rot: .4, expr: 'grin' });
        P(moench, { x: -.85, face: 1, pose: 'hold', item: 'net', expr: 'grin' }); P(moench, { x: .95, face: -1, pose: 'cheer', expr: 'grin', z: -2.45, seed: 33, c: '#5a3e28' });
        L1(bm.s, 'IM MITTELALTER', .52); L2(t, tMoenche - .1, 'MÖNCHE ZÜCHTEN KARPFEN', .4, '#ffe14d'); } },
    // M2 Adel baut riesige Teiche
    { s: tSpaeter - .05, e: bp.s, light: DAY, cam: C(tSpaeter, bp.s, -10.0, -9.4, 2), fx: () => { puff(.7, -2.2, tRiesig - .1, .25); puff(1.4, -2.2, tRiesig + .3, .25); },
      draw: t => { bgPass({ w: 'pond' }); P(arbeiter, { x: .75, face: -1, pose: 'push', item: 'shovel', expr: 'neutral', walk: T * 5 }); P(arbeiter, { x: 1.4, face: -1, pose: 'push', item: 'shovel', expr: 'neutral', z: -2.45, seed: 39, c: '#7a6a4a', walk: T * 5 + 1 });
        P(adel, { x: -.75, face: 1, pose: 'point', expr: 'grin' }); L1(tSpaeter, 'SPÄTER: DER ADEL', .48); L2(t, tRiesig - .1, 'RIESIGE TEICHE!', .56, '#ffe14d'); } },
    // P1 Südböhmen 1590
    { s: bp.s, e: tMit - .05, light: GOLDL, cam: C(bp.s, tMit, -10.2, -9.5, -2), fx: () => sparkle(0, -2.8, -2.2, t1590, .6, 8),
      draw: t => { bgPass({ w: 'pond' }); wallCal(.05, -2.9, -2.25, 1.0, '1590', 'BIS', gk(t1590 - .15), '#3a7ac8'); P(adel, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin', z: -2.45 });
        L1(bp.s, 'SÜDBÖHMEN', .58); L2(t, tRosen - .1, 'DER ROSENBERG-TEICH', .44, '#ffe14d'); } },
    // P2 Damm > 2 km
    { s: tMit - .05, e: bu.s, light: GOLDL, cam: C(tMit, bu.s, -10.2, -9.6, 2, -.3, .3), fx: () => {},
      draw: t => { bgPass({ w: 'dam' }); const k = clamp((t - tDamm) / 1.0, 0, 1); setLayer(-2.25, 0); X.beginPath(); X.moveTo(-1.45, -2.6); X.lineTo(-1.45 + 2.9 * k, -2.6); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke();
        if (k > .95) { for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * 1.45, -2.75); X.lineTo(s * 1.45, -2.45); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke(); } }
        P(arbeiter, { x: -.9, face: 1, pose: 'cheer', expr: 'grin' }); P(adel, { x: .9, face: -1, pose: 'point', expr: 'grin', z: -2.45 });
        L1(tMit, 'MIT EINEM DAMM VON', .44); L2(t, w('zwei', bp.s) - .1, 'ÜBER 2 KILOMETERN!', .48, '#ffe14d'); } },
    // U1 wühlt im Schlamm
    { s: bu.s, e: tDarum - .05, light: () => ({}), cam: C(bu.s, tDarum, -10.0, -9.4, -2), fx: () => {},
      draw: t => { bgPass({ w: 'under' }); const dig = Math.sin(t * 9) * .08;
        setLayer(-2.3, 0); for (let i = 0; i < 6; i++) { const u = ((t - bu.s) * .6 + i / 6) % 1; ell(-.2 + (rnd(i) - .5) * 1.4 * u, -.2 - u * .9, .2 + u * .5, .15 + u * .3); X.fillStyle = `rgba(110,80,40,${.55 * (1 - u)})`; X.fill(); }
        carp(0, -.38, -2.3, 1.35, 1, { rot: .45 + dig, expr: 'grin', speed: 12 }); bubbles(.6, -.9, -2.3, 6, .8);
        L1(bu.s, 'DOCH DER KARPFEN…', .5); L2(t, tWuehlt - .1, 'WÜHLT IM SCHLAMM', .5, '#ffe14d'); } },
    // U2 schmeckt modrig
    { s: tDarum - .05, e: bt.s, light: ROOM, cam: C(tDarum, bt.s, -9.8, -9.3, 3), fx: () => { flash(tModrig, .3, '120,200,80'); },
      draw: t => { bgPass({ w: 'room' }); table(.2, -2.3, 2.0); plateFood(.5, -2.3, 'fish'); stink(.5, -1.15, -2.25, tDarum); stink(-.65, -2.3, -2.25, tModrig);
        P(vater, { x: -.7, face: 1, pose: t > tModrig ? 'shock' : 'hold', item: t > tModrig ? null : 'fork', expr: t > tModrig ? 'shock' : 'smile' }); if (t > tModrig) sweat(-.5, -2.05, -2.5, tModrig);
        L1(tDarum, 'SCHMECKT OFT', .54); L2(t, tModrig - .1, 'MODRIG! BÄH!', .62, '#9aff6a'); } },
    // T1 Trick klares Wasser
    { s: bt.s, e: tAlso - .05, light: DAY, cam: C(bt.s, tAlso, -10.0, -9.5, 2), fx: () => { bubbles(0, -2.2, -2.3, 10, 1.4); },
      draw: t => { X.setTransform(1, 0, 0, 1, 0, 0); bgPass({ w: 'under' }); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(110,200,250,${.75 * clamp((t - tKlar + .3) / .6, 0, 1)})`; X.fillRect(0, 0, W, H);
        carp(Math.sin(t * 1.2) * .5, -1.6, -2.3, 1.3, Math.cos(t * 1.2) > 0 ? 1 : -1, { expr: t > tKlar ? 'grin' : 'smile', speed: 6 }); bubbles(-.6, -.3, -2.3, 8, 1); bubbles(.8, -.3, -2.3, 6, 1);
        L1(bt.s, 'DER TRICK:', .56); L2(t, tKlar - .1, 'TAGE IN KLAREM WASSER', .42, '#8ad8ff'); } },
    // T2 lebend gekauft (Markt)
    { s: tAlso - .05, e: tUnd2 - .05, light: DUSK, cam: C(tAlso, tUnd2, -10.0, -9.4, -2), fx: () => { snowfall(60); splash(.55, -1.0, -2.2, tLebend - .2, .7); },
      draw: t => { bgPass({ w: 'market' }); tubM(.55, -2.2, .6); for (let i = 0; i < 3; i++) carp(.25 + i * .3, -.62 - (i === 1 ? jumpAt(tLebend - .25, .6) : 0), -2.2, .45, i % 2 ? -1 : 1, { ph: i, expr: 'shock' }); tubM(.55, -2.19, .6); setLayer(-2.19, 0); rect(.55 - .6, -.66, 1.2, .66); X.fillStyle = col('#3a6a9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
        P(haendler, { x: 1.35, face: -1, pose: 'hold', item: 'net', netFish: t > tLebend, expr: 'grin', z: -2.45 }); P(vater, { x: -.9, face: 1, pose: t > tLebend ? 'hold' : 'idle', item: t > tLebend ? 'bagfish' : null, c: '#5a4a6a', hat: 'ushanka', expr: 'grin' });
        L1(tAlso, 'GEKAUFT WIRD ER', .5); L2(t, tLebend - .1, 'LEBEND!', .74, '#ffe14d'); } },
    // T3 ab in die Wanne
    { s: tUnd2 - .05, e: bf.s, light: ROOM, cam: C(tUnd2, bf.s, -9.7, -9.2, 3), fx: () => { splash(0, -1.4, -2.3, tWanne, 1.6); flash(tWanne, .25, '150,210,255'); },
      draw: t => { bgPass({ w: 'bath' }); const u = clamp((t - tUnd2) / (tWanne - tUnd2 + .05), 0, 1);
        if (u < 1) scaled(1.45, 0, () => { tubBack(0, -2.3, 2.0); tubFront(0, -2.3, 2.0); carp(-.7 + u * .7, -2.2 + u * u * 1.2, -2.3, .85, 1, { rot: 1.2 * u, expr: 'shock', speed: 14 }); });
        else tubCarp(0, -2.3, 2.0, Math.sin(t * 2) * .2, { jump: jumpAt(tWanne + .2, .5), expr: 'grin' });
        P(vater, { x: -1.35, face: 1, pose: 'up', expr: 'grin', z: -2.0, c: '#5a4a6a' }); L2(t, tWanne - .1, 'AB IN DIE WANNE!', .56, '#ffe14d'); } },
    // F1 Tagelang neben Zahnbürste & Quietscheente
    { s: bf.s, e: tUnd3 - .05, light: ROOM, cam: C(bf.s, tUnd3, -10.2, -9.5, -2), fx: () => { sparkle(-.9, -1.3, -2.3, tEnte - .1, .4, 6); },
      draw: t => { bgPass({ w: 'bath' }); sink(1.2, -2.3); const d = 20 + Math.min(3, Math.floor((t - bf.s) / .7));
        wallCal(-.2, -3.0, -2.25, .7, String(d), 'DEZEMBER', 1, '#c8282e'); tubCarp(-.35, -2.3, 1.7, -.2 + Math.sin(t * .9) * .25, { duck: -.95 + Math.sin(t * .6) * .05, expr: 'grin', s: .75 }); P(kind, { x: 1.25, face: -1, pose: 'point', expr: 'grin', z: -2.0 });
        L1(bf.s, 'TAGELANG', .58); if (t > tZahn - .1) L2(t, tZahn - .1, t < tEnte - .1 ? 'NEBEN DER ZAHNBÜRSTE…' : '…UND DER QUIETSCHEENTE', .4, '#ffe14d'); } },
    // F2 Heiligabend, nicht übers Herz
    { s: tUnd3 - .05, e: br.s, light: EVE, cam: C(tUnd3, br.s, -10.0, -9.4, 2), fx: () => { heartIcon(0, -2.7, -2.2, .7, gk(tHerz - .2), clamp((T - tHerz - .2) / .4, 0, 1) * 0); sparkle(0, -2.7, -2.2, tHerz, .5, 7); },
      draw: t => { bgPass({ w: 'room' }); xmasTree(-1.35, -1.0, 1.0); tubM(0, -2.3, .5, '#5ab0e0'); carp(0, -.55, -2.3, .5, 1, { expr: 'sad', wig: .1 }); setLayer(-2.3, 0); rect(-.47, -.45, .94, .45); X.fillStyle = col('#3a6a9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
        P(kind, { x: -.75, face: 1, pose: 'hold', expr: 'worried', z: -2.6 }); P(mutter, { x: .85, face: -1, pose: 'idle', expr: 'worried', z: -2.6 }); P(vater, { x: 1.4, face: -1, pose: 'idle', expr: 'worried', z: -2.7 });
        L1(tUnd3, 'AN HEILIGABEND', .5); L2(t, tHerz - .5, 'NICHT ÜBERS HERZ', .5, '#ff8aa0'); } },
    // R1 im Fluss freilassen
    { s: br.s, e: tKaufen - .05, light: DUSK, cam: C(br.s, tKaufen, -10.2, -9.5, -2), fx: () => { snowfall(50); splash(.55, -.05, -2.3, tFrei - .05, 1.0); },
      draw: t => { bgPass({ w: 'river' }); const u = clamp((t - tFluss + .2) / .8, 0, 1); if (u > 0 && u < 1) carp(-.1 + u * .9, -1.0 - Math.sin(u * PI) * .8 + u * 1.0, -2.3, .55, 1, { rot: u * 1.2, expr: 'grin', speed: 14 });
        if (u >= 1) carp(.9 + (t - tFrei) * .6, -.05, -2.3, .55, 1, { expr: 'grin', wig: .4 });
        P(kind, { x: -.95, face: 1, pose: 'wave', expr: 'grin', hat: 'beanie', z: -2.6 }); P(mutter, { x: -.3, face: 1, pose: 'hold', item: 'bucket', expr: 'smile', z: -2.7 });
        L1(br.s, 'IM FLUSS…', .56); L2(t, tFrei - .1, 'FREIGELASSEN!', .56, '#7aff8a'); } },
    // R2 und einen zweiten kaufen
    { s: tKaufen - .05, e: tDoch2 - .05, light: DUSK, cam: C(tKaufen, tDoch2, -10.0, -9.4, 2), fx: () => { snowfall(60); sparkle(-.5, -2.3, -2.3, tZweiten, .5, 6); },
      draw: t => { bgPass({ w: 'market' }); tubM(.6, -2.2, .6); P(haendler, { x: 1.35, face: -1, pose: 'hold', item: 'net', netFish: true, expr: 'grin', z: -2.45 });
        P(vater, { x: -.85, face: 1, pose: t > tZweiten ? 'cheer' : 'point', expr: 'grin', c: '#5a4a6a', hat: 'ushanka' });
        L1(tKaufen, 'FÜRS ESSEN KAUFEN SIE', .4); L2(t, tZweiten - .2, 'EINEN ZWEITEN!', .58, '#ffe14d'); } },
    // R3 Experten warnen: stirbt meist bald
    { s: tDoch2 - .05, e: bd.s, light: () => ({ night: .5 }), cam: C(tDoch2, bd.s, -10.0, -9.4, -2), fx: () => { flash(tStirbt, .35, '255,60,60'); },
      draw: t => { bgPass({ w: 'river' }); carp(.55, -.1, -2.3, .6, -1, { expr: t > tStirbt ? 'shock' : 'worried', wig: .08, speed: 3, sick: t > tStirbt });
        P(expertin, { x: -.75, face: 1, pose: t > tWarnen ? 'point' : 'hold', item: t > tWarnen ? null : 'clip', expr: t > tStirbt ? 'worried' : 'neutral' }); if (t > tWarnen) qmarks(.55, -1.0, -2.3, tWarnen + .2, 1, .18);
        L1(tDoch2, 'EXPERTEN WARNEN:', .5); L2(t, tStirbt - .1, 'STIRBT MEIST BALD', .5, '#ff5a4a'); } },
    // D1 Prag 2026
    { s: bd.s, e: tLeitung - .05, light: DAY, cam: C(bd.s, tLeitung, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'prag' }); P(beamter, { x: -.75, face: 1, pose: 'hold', item: 'paper', expr: 'neutral' }); P(oma, { x: .85, face: -1, pose: 'idle', expr: t > tBadew ? 'shock' : 'smile', z: -2.5 });
        L1(bd.s, 'PRAG, DIESES JAHR:', .5); L2(t, tBadew - .2, 'BITTE KEINE BADEWANNE', .4, '#ffe14d'); } },
    // D2 Leitungswasser enthält Chlor
    { s: tLeitung - .05, e: tUnd4 - .05, light: ROOM, cam: C(tLeitung, tUnd4, -9.8, -9.3, -3), fx: () => { if (T > tChlor - .1) label(.9, -2.7, -2.25, tChlor - .1, 'CHLOR', .4, '#9aff6a'); },
      draw: t => { bgPass({ w: 'bath' }); scaled(1.45, 0, () => { tubBack(0, -2.3, 2.0, t > tChlor ? '#8ad0b0' : '#5ab0e0'); carp(-.1, -.97, -2.3, .85, -1, { expr: t > tChlor ? 'shock' : 'worried' }); tubFront(0, -2.3, 2.0); tap(.8, -.92, -2.3, 1); }); P(mutter, { x: -1.3, face: 1, pose: t > tChlor ? 'shock' : 'idle', expr: t > tChlor ? 'shock' : 'worried', z: -1.9 });
        L1(tLeitung - .1, 'LEITUNGSWASSER', .52); L2(t, tChlor - .1, 'ENTHÄLT CHLOR!', .56, '#9aff6a'); } },
    // D3 Supermärkte: keine lebenden Karpfen
    { s: tUnd4 - .05, e: bx.s, light: DAY, cam: C(tUnd4, bx.s, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'shop' }); tubM(0, -2.3, .7); carp(-.2, -.7, -2.3, .45, 1, { expr: 'grin' }); carp(.25, -.7, -2.3, .45, -1, { expr: 'grin', ph: 2 }); tubM(0, -2.29, .7); setLayer(-2.29, 0); rect(-.67, -.62, 1.34, .62); X.fillStyle = col('#3a6a9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
        cross(0, -.8, -2.25, .6, clamp((t - tKeine) / .4, 0, 1)); P(haendler, { x: -1.2, face: 1, pose: t > tKeine ? 'shock' : 'idle', expr: t > tKeine ? 'shock' : 'smile', z: -2.45, c: '#3a8a5a', hat: 'cap' });
        L1(tUnd4, 'ERSTE SUPERMÄRKTE', .48); L2(t, tKeine - .1, 'KEINE LEBENDEN KARPFEN', .4, '#ff5a4a'); } },
    // X1 Schuppe im Geldbeutel
    { s: bx.s, e: tSie2 - .05, light: EVE, cam: C(bx.s, tSie2, -10.0, -9.5, -2), fx: () => { sparkle(.2, -2.7, -2.2, tGeldb - .1, .6, 8); },
      draw: t => { bgPass({ w: 'room' }); xmasTree(1.4, -1.0, 1.0); wallet(.1, -2.4, -2.25, 1.6, gk(bx.s), clamp((t - tSchuppe + .3) / .6, 0, 1));
        P(kind, { x: -1.0, face: 1, pose: 'point', expr: 'grin', z: -2.6 }); L1(bx.s, 'WAS BLEIBT:', .56); L2(t, tSchuppe - .1, 'EINE SCHUPPE IM GELDBEUTEL', .36, '#ffe14d'); } },
    // X2 Geld im neuen Jahr
    { s: tSie2 - .05, e: tPasst - .05, light: GOLDL, cam: C(tSie2, tPasst, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'room' }); coinRain(tGeld - .3, -2.3, 26, 0, 2.6); P(vater, { x: -.75, face: 1, pose: 'cheer', expr: 'grin', c: '#5a4a6a' }); P(mutter, { x: .7, face: -1, pose: 'cheer', expr: 'grin', z: -2.5 }); P(kind, { x: 0, face: 1, pose: 'cheer', expr: 'grin', z: -2.4, jump: -.08 * Math.abs(Math.sin(t * 7)) });
        L1(tSie2, 'SIE SOLL BRINGEN:', .48); L2(t, tGeld - .1, 'GELD IM NEUEN JAHR!', .48, '#ffe14d'); } },
    // X3 Dürre-Sommer 2026
    { s: tPasst - .05, e: tWird - .05, light: HOT, cam: C(tPasst, tWird, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'dry' }); carp(.45, -.15, -2.3, .9, -1, { expr: 'worried', wig: .06, rot: .1 }); sweat(.7, -.5, -2.3, tDuerre);
        P(haendler, { x: -.75, face: 1, pose: 'shock', expr: 'worried', c: '#6a7a5a', hat: 'wool' }); sweat(-.55, -2.05, -2.5, tDuerre);
        L1(tPasst, 'NACH DEM', .56); L2(t, tDuerre - .1, 'DÜRRE-SOMMER 2026', .5, '#ffb04d'); } },
    // X4 Karpfen wird teurer – Pointe
    { s: tWird - .05, e: 999, light: DUSK, cam: C(tWird, tWird + 4, -10.0, -9.4, 2), fx: () => { snowfall(50); flash(tTeurer, .3); if (T > tTeurer + .2) qmarks(-.75, -2.4, -2.3, tTeurer + .3, 3, .22); },
      draw: t => { bgPass({ w: 'market' }); priceSign(.75, -2.55, -2.25, 1.1, t > tTeurer ? '€€€ / kg' : '€ / kg'); arrowUp(1.45, -2.6 - clamp(t - tTeurer, 0, 1) * .3, -2.25, clamp((t - tTeurer) / .3, 0, 1), .8);
        tubM(.75, -2.3, .55); P(vater, { x: -.75, face: 1, pose: 'hold', item: 'wallet', expr: t > tTeurer ? 'shock' : 'smile', c: '#5a4a6a', hat: 'ushanka' });
        wallet(-.4, -1.9, -2.2, .5, t > tTeurer + .4 ? gk(tTeurer + .4) : 0, 1);
        L1(tWird, 'DER KARPFEN WIRD', .5); L2(t, tTeurer - .1, 'TEURER!', .8, '#ff5a4a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}

build();
window.render = render;
