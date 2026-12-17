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
// Moby Dick im Rhein (1966): Beluga bei Duisburg, Alkoholtest, Kloake Rhein, Zoodirektor Dr. Gewalt, Netze/Pfeile, Proteste, Rückkehr in die Nordsee.
// ---------- hats ----------
const _hatM = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'captain') { // Schiffermütze
    rect(-.44 * hw, top - .1 * HH, .88 * hw, .26 * HH); X.fillStyle = col('#1e2a44', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.2 * hw, top + .17 * HH, .46 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#111826', 0, 0); X.fill(); X.stroke();
    rect(-.44 * hw, top + .05 * HH, .88 * hw, .05 * HH); X.fillStyle = '#f2f2f2'; X.fill(); ell(0, top - .0 * HH, .07 * hw, .07 * hw); X.fillStyle = '#e8c040'; X.fill(); X.restore(); return; }
  if (t === 'police') { // grüne Polizeimütze 60er
    X.beginPath(); X.moveTo(-.46 * hw, top + .12 * HH); X.lineTo(-.52 * hw, top - .14 * HH); X.lineTo(.52 * hw, top - .14 * HH); X.lineTo(.46 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#3e6a44', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.18 * hw, top + .17 * HH, .48 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#141414', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .04 * HH, .92 * hw, .07 * HH); X.fillStyle = col('#1e1e1e', 0, 0); X.fill(); ell(0, top - .03 * HH, .08 * hw, .08 * hw); X.fillStyle = '#e8c040'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'safari') { // Tropenhelm
    X.beginPath(); X.ellipse(0, top + .14 * HH, .74 * hw, .11 * HH, 0, 0, 2 * PI); X.fillStyle = col('#c8b07a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .1 * HH, .46 * hw, .42 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#dcc690', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .02 * HH, .92 * hw, .07 * HH); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'bob') { X.beginPath(); X.ellipse(0, top + .3 * HH, .56 * hw, .5 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke();
    rect(-.56 * hw, top + .25 * HH, .14 * hw, .5 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'kopftuch') { X.beginPath(); X.ellipse(0, top + .24 * HH, .56 * hw, .5 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#d84a5a', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { ell(-.3 * hw + i * .2 * hw, top - .02 * HH + (i % 2) * .1 * HH, .04 * hw, .04 * hw); X.fillStyle = '#ffffff'; X.fill(); } X.restore(); return; }
  if (t === 'side') { X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5a62', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatM(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemM = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S; const f = p.face || 1;
  if (t === 'net') { const x0 = r[0], y0 = r[1], w = .95, hh = .8; // Tennisnetz an Stange
    X.beginPath(); X.moveTo(x0, y0 + .4); X.lineTo(x0, y0 - 1.0); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .035; X.stroke();
    X.beginPath(); for (let i = 0; i <= 6; i++) { X.moveTo(x0 + w * i / 6, y0 - 1.0); X.lineTo(x0 + w * i / 6, y0 - 1.0 + hh); } for (let j = 0; j <= 5; j++) { X.moveTo(x0, y0 - 1.0 + hh * j / 5); X.lineTo(x0 + w, y0 - 1.0 + hh * j / 5); }
    X.strokeStyle = 'rgba(40,30,50,.75)'; X.lineWidth = .014; X.stroke(); rect(x0, y0 - 1.04, w, .07); X.fillStyle = '#f6f6f6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); return; }
  if (t === 'dart') { X.save(); X.translate(r[0], r[1] - .05); X.rotate(p.aim ?? -.15); rect(-.05, -.04, .36, .08); X.fillStyle = '#2a2830'; X.fill(); X.stroke(); rect(-.04, 0, .07, .14); X.fill(); X.stroke(); rect(.3, -.025, .06, .05); X.fillStyle = '#8a8e9a'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'tube') { X.save(); X.translate(r[0] + .02, r[1] - .12); rect(-.025, -.16, .05, .26); X.fillStyle = '#e8f4f0'; X.fill(); X.stroke(); rect(-.025, -.06, .05, .06); X.fillStyle = '#f0d040'; X.fill();
    const k = p.blow || 0; ell(0, -.16 - .12 - .08 * k, .1 + .06 * k, .12 + .08 * k); X.fillStyle = 'rgba(240,250,255,.85)'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .2; rect(cx - .32, cy - .4, .64, .5); X.fillStyle = '#f4efe0'; X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { rect(cx - .26, cy - .2 + i * .07, .52 - (i % 2) * .15, .025); X.fillStyle = '#8a8496'; X.fill(); } rect(cx - .26, cy - .34, .52, .08); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'placard') { X.beginPath(); X.moveTo(r[0], r[1] + .4); X.lineTo(r[0], r[1] - 1.0); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .035; X.stroke();
    rect(r[0] - .5, r[1] - 1.45, 1.0, .6); X.fillStyle = col('#fbf6e6', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    X.save(); X.translate(r[0], r[1] - 1.08); X.scale(f, 1); X.font = '800 .19px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(p.txt || 'LASST IHN!', 0, 0); X.restore(); X.textAlign = 'left'; return; }
  if (t === 'note') { X.save(); X.translate(r[0] + .05, r[1] - .12); X.rotate(-.15); rect(-.13, -.18, .26, .34); X.fillStyle = '#fff8d8'; X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { rect(-.09, -.12 + i * .07, .18, .015); X.fillStyle = '#7a6a8a'; X.fill(); } X.restore(); return; }
  return _itemM(t, hands, h, p);
};
// ---------- characters ----------
const schiffer = (o) => Object.assign({ c: '#2a4a7a', hat: 'captain', belt: null, shoe: '#1a1a22', seed: 11, h: 1.78, expr: 'smile' }, o);
const matrose = (o) => Object.assign({ c: '#e8e0d0', hat: 'wool', belt: null, shoe: '#1a1a22', seed: 13, h: 1.7, expr: 'smile' }, o);
const polizist = (o) => Object.assign({ c: '#4a6a4e', hat: 'police', belt: '#2a2a2a', shoe: '#111', seed: 21, h: 1.82, expr: 'neutral' }, o);
const gewalt = (o) => Object.assign({ c: '#b8a478', hat: 'safari', belt: '#6a4a2a', shoe: '#3a2a1e', seed: 31, h: 1.8, expr: 'grin' }, o);
const helfer = (o) => Object.assign({ c: '#5a6a7a', hat: 'cap', belt: null, shoe: '#222', seed: 33, h: 1.74, expr: 'neutral' }, o);
const reporter = (o) => Object.assign({ c: '#6a5a4a', hat: 'fedora', belt: null, shoe: '#222', seed: 41, h: 1.76, expr: 'grin' }, o);
const frau = (o) => Object.assign({ c: '#a8445a', hat: 'kopftuch', belt: null, shoe: '#3a2228', seed: 51, h: 1.66, expr: 'smile' }, o);
const junge = (o) => Object.assign({ c: '#3a7ac8', hat: 'hair', belt: null, shoe: '#2a2230', seed: 61, h: 1.25, kid: true, expr: 'smile' }, o);
const opa = (o) => Object.assign({ c: '#6a5a3a', hat: 'side', belt: null, shoe: '#2a2018', seed: 71, h: 1.72, expr: 'neutral' }, o);
const heute = (o) => Object.assign({ c: '#3a8a6a', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 81, h: 1.74, expr: 'smile' }, o);

// ---------- props ----------
function bigNum(x, y, z, txt, size, c = '#ffe14d') { setLayer(z, 0); X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .2; X.strokeStyle = PLUM; X.strokeText(txt, x, y); X.fillStyle = c; X.fillText(txt, x, y); X.textAlign = 'left'; }
function ribbon(x, y, z, t0, txt, c = '#c8282e') { if (T < t0) return; const k = eob((T - t0) / .35); setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.06); X.scale(k, k);
  X.font = '800 .26px Poppins'; X.textAlign = 'center'; const w = X.measureText(txt).width; rect(-w / 2 - .2, -.24, w + .4, .36); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.fillStyle = '#ffffff'; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; }
function sunDisc(x, y, z, r, c = '#ffd84a') { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(T * .3); for (let i = 0; i < 10; i++) { X.rotate(PI / 5); X.beginPath(); X.moveTo(r * 1.2, 0); X.lineTo(r * 1.6, 0); X.strokeStyle = c; X.lineWidth = r * .15; X.lineCap = 'round'; X.stroke(); }
  ell(0, 0, r, r); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); X.restore(); }

// Beluga: Ursprung = Wasserlinie Mitte, Blick nach rechts (face=1)
function beluga(x, z, s, o = {}) {
  const f = o.face || 1, spots = o.spots || 0, mood = o.mood || 'smile', sub = o.sub || 0, bob = Math.sin(T * 2.2 + x) * .03, tilt = (o.tilt || 0) + Math.sin(T * 1.6) * .03;
  setLayer(z, 0); X.save(); X.translate(x, 0);
  // Wasserlinie -> Clip
  X.save(); X.beginPath(); X.rect(-40, -40, 80, 40.02); X.clip();
  X.scale(s * f, s); X.translate(0, sub + bob); X.rotate(tilt);
  const tw = Math.sin(T * 4.5) * .18;
  // Schwanzflosse
  X.save(); X.translate(-1.55, -.32); X.rotate(tw);
  X.beginPath(); X.moveTo(.1, 0); X.quadraticCurveTo(-.25, -.35, -.55, -.42); X.quadraticCurveTo(-.38, -.08, -.55, .26); X.quadraticCurveTo(-.25, .2, .1, 0); X.closePath();
  X.fillStyle = col('#e4e9ee', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s; X.stroke(); X.restore();
  // Körper
  X.beginPath(); X.moveTo(-1.6, -.3); X.quadraticCurveTo(-1.0, -.72, .2, -.78); X.quadraticCurveTo(.9, -.86, 1.2, -.92); X.quadraticCurveTo(1.75, -.95, 1.78, -.5);
  X.quadraticCurveTo(1.8, -.3, 1.95, -.26); X.quadraticCurveTo(1.98, -.12, 1.7, -.08); X.quadraticCurveTo(.6, .35, -.4, .2); X.quadraticCurveTo(-1.3, .05, -1.6, -.3); X.closePath();
  const g = X.createLinearGradient(0, -.95, 0, .2); g.addColorStop(0, col('#ffffff', 0, 0)); g.addColorStop(1, col('#c9d3de', 0, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.6 / S / s; X.stroke();
  // Melone-Glanz
  ell(1.3, -.78, .22, .07, -.2); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill();
  // Flecken (Rhein-Dreck)
  if (spots > 0) for (let i = 0; i < 14; i++) { const k = clamp(spots * 1.4 - rnd(i * 3) * .4, 0, 1); if (k <= 0) continue; ell(-1.2 + rnd(i * 7) * 2.7, -.65 + rnd(i * 11) * .55, (.06 + rnd(i * 5) * .09) * k, (.04 + rnd(i * 2) * .06) * k, rnd(i) * 2);
    X.fillStyle = `rgba(110,90,60,${.75 * k})`; X.fill(); }
  // Brustflosse
  X.save(); X.translate(.7, -.15); X.rotate(.5 + (o.wave ? Math.sin(T * 9) * .6 - .9 : Math.sin(T * 3) * .15));
  ell(.0, .18, .12, .26); X.fillStyle = col('#e8edf2', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke(); X.restore();
  // Gesicht
  const ex = 1.42, ey = -.56;
  if (mood === 'shock') { ell(ex, ey, .085, .1); X.fillStyle = '#fff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S / s; X.stroke(); ell(ex + .01, ey + .01, .04, .045); X.fillStyle = PLUM; X.fill(); }
  else if (blinking(Math.round(x * 10) + 7)) { X.beginPath(); X.moveTo(ex - .05, ey); X.lineTo(ex + .05, ey); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  else { ell(ex, ey, .045, .06); X.fillStyle = PLUM; X.fill(); ell(ex + .015, ey - .02, .015, .018); X.fillStyle = '#fff'; X.fill(); }
  if (mood === 'worried' || mood === 'sad') { X.beginPath(); X.moveTo(ex - .09, ey - .14); X.lineTo(ex + .07, ey - .1); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  X.beginPath();
  if (mood === 'shock') { ell(1.78, -.2, .06, .05); X.fillStyle = '#4a1d2c'; X.fill(); }
  else if (mood === 'sad' || mood === 'worried') { X.moveTo(1.6, -.18); X.quadraticCurveTo(1.72, -.24, 1.86, -.18); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  else { X.moveTo(1.55, -.24); X.quadraticCurveTo(1.72, -.1, 1.9, -.2); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); ell(1.5, -.36, .07, .04); X.fillStyle = 'rgba(255,150,160,.55)'; X.fill(); }
  if (o.shades) { rect(1.3, -.66, .32, .12); X.fillStyle = '#16141c'; X.fill(); X.beginPath(); X.moveTo(1.3, -.62); X.lineTo(.95, -.66); X.strokeStyle = '#16141c'; X.lineWidth = .03; X.stroke(); }
  X.restore();
  // Schaumkranz an der Wasserlinie
  const vis = clamp(1 - sub / .9, 0, 1);
  if (vis > 0) { for (let i = 0; i < 7; i++) { ell((-1.4 + i * .5) * s * f + Math.sin(T * 3 + i) * .05, .0, .28 * s * vis, .045 * s, 0); X.fillStyle = 'rgba(255,255,255,.75)'; X.fill(); } }
  X.restore();
  if (o.spout) spout(x + 1.0 * s * f, -0.95 * s + sub * s, z, s, o.spout);
}
function spout(x, y, z, s, t0) { const d = T - t0; if (d < 0 || d > 1.6) return; setLayer(z, 0);
  for (let i = 0; i < 16; i++) { const u = clamp(d * 1.4 - rnd(i) * .3, 0, 1); if (u <= 0) continue; const a = -PI / 2 + (rnd(i * 3) - .5) * 1.2, r = u * 1.3 * s;
    ell(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * (1 - u * .5) + u * u * .6 * s, .07 * s * (1 - u * .4), .07 * s * (1 - u * .4)); X.fillStyle = `rgba(200,230,255,${.9 * (1 - u * .7)})`; X.fill(); X.strokeStyle = 'rgba(60,90,140,.6)'; X.lineWidth = .01; X.stroke(); } }
function quay(z = -2.05, c = '#a49c90') { setLayer(z, 0); rect(-40, 0, 80, 30); X.fillStyle = col(c, 0, 0); X.fill();
  rect(-40, -.06, 80, .12); X.fillStyle = col('#c8c0b2', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  for (let i = -20; i < 20; i++) { rect(i * .9, .06, .9, .3); X.strokeStyle = col('#8a8276', 0, 0); X.lineWidth = 1.6 / S; X.stroke(); } }
function railing(z, x0, x1) { setLayer(z, 0); X.beginPath(); X.moveTo(x0, -.95); X.lineTo(x1, -.95); X.moveTo(x0, -.5); X.lineTo(x1, -.5); for (let x = x0; x <= x1; x += .5) { X.moveTo(x, 0); X.lineTo(x, -.95); }
  X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#3a4a5a', 0, 0); X.lineWidth = .035; X.stroke(); }
function boat(x, z, s, c = '#2e5a3a', flip = 1, txt = '') { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 2 + x) * .03); X.scale(s * flip, s);
  X.beginPath(); X.moveTo(-1.5, -.55); X.lineTo(1.4, -.55); X.lineTo(1.75, -.75); X.lineTo(1.35, .12); X.lineTo(-1.3, .12); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s; X.stroke();
  rect(-1.5, -.6, 3.2, .1); X.fillStyle = col('#f2f2ee', 0, 0); X.fill(); X.stroke();
  if (txt) { X.save(); X.scale(flip, 1); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(txt, 0, -.22); X.restore(); X.textAlign = 'left'; }
  X.restore(); setLayer(z, 0); for (let i = 0; i < 6; i++) { ell(x + (-1.4 + i * .55) * s, .1, .3 * s, .05 * s); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); } }
function cargoShip(x, z, s, flip = 1) { setLayer(z); X.save(); X.translate(x, Math.sin(T * 1.5) * .03); X.scale(s * flip, s);
  X.beginPath(); X.moveTo(-5, -1.1); X.lineTo(4.4, -1.1); X.lineTo(5, -1.4); X.lineTo(4.6, .2); X.lineTo(-4.8, .2); X.closePath(); fillInk(col('#2a2e3e'), 3, PLUM);
  rect(-5, -1.2, 10, .15); X.fillStyle = col('#c8282e'); X.fill(); for (let i = 0; i < 5; i++) { rect(-3.3 + i * 1.5, -1.9, 1.3, .7); fillInk(col(['#c8823a', '#3a7ac8', '#c8b83a'][i % 3]), 2.4, PLUM); }
  rect(-4.8, -2.7, 1.3, 1.5); fillInk(col('#f2f2ee'), 2.6, PLUM); rect(-4.65, -2.5, 1.0, .4); X.fillStyle = col('#7ab8e8'); X.fill(); ink(2, PLUM);
  rect(-4.4, -3.3, .3, .6); fillInk(col('#c8282e'), 2.4, PLUM); X.restore(); }
function dom(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); const c = col('#6a6274');
  rect(-3, -5, 6, 5); X.fillStyle = c; X.fill(); X.beginPath(); X.moveTo(-3, -5); X.lineTo(0, -7); X.lineTo(3, -5); X.fill();
  for (const tx of [-4.2, 4.2]) { rect(tx - 1.0, -11, 2.0, 11); X.fill(); X.beginPath(); X.moveTo(tx - 1.0, -11); X.lineTo(tx, -16.5); X.lineTo(tx + 1.0, -11); X.closePath(); X.fill();
    for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(tx - .3, -2 - k * 2.2); X.lineTo(tx - .3, -3.2 - k * 2.2); X.quadraticCurveTo(tx, -3.7 - k * 2.2, tx + .3, -3.2 - k * 2.2); X.lineTo(tx + .3, -2 - k * 2.2); X.fillStyle = col('#3a3446'); X.fill(); X.fillStyle = c; } }
  X.restore(); }
function chimney(x, z, s, dirty = 1) { setLayer(z); rect(x - .6 * s, -9 * s, 1.2 * s, 9 * s); fillInk(col('#9a5a46'), 2.2, PLUM); rect(x - .6 * s, -8.2 * s, 1.2 * s, .4 * s); X.fillStyle = col('#f2f2ee'); X.fill();
  for (let i = 0; i < 6; i++) { const u = ((T * .18 + i / 6) % 1); ell(x + u * 5 * s + Math.sin(u * 6 + x) * s, -9 * s - u * 7 * s, (.6 + u * 2.2) * s, (.5 + u * 1.6) * s); X.fillStyle = `rgba(${dirty ? '90,84,80' : '235,235,240'},${.75 * (1 - u)})`; X.fill(); } }
function factory(x, z, s) { setLayer(z); rect(x - 4 * s, -4 * s, 8 * s, 4 * s); fillInk(col('#7a6a6a'), 2.2, PLUM);
  X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(x - 4 * s + i * 2 * s, -4 * s); X.lineTo(x - 4 * s + i * 2 * s + 2 * s, -5.4 * s); X.lineTo(x - 4 * s + i * 2 * s + 2 * s, -4 * s); } X.fillStyle = col('#5a4e52'); X.fill(); ink(2, PLUM);
  chimney(x - 2.5 * s, z + 1, s * .9); chimney(x + 2.2 * s, z + 1, s * 1.1); }
function townRow(z, n, seed, x0 = -40, spread = 80, sc = 1) { const cols = ['#d8b890', '#c8a0a0', '#a8b8c8', '#e0c8a0', '#b8a8c0', '#c8b088'];
  for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * spread / n, w = spread / n * .9, h = (5 + rnd(i + seed) * 4) * sc; setLayer(z); rect(x - w / 2, -h, w, h); fillInk(col(cols[(i + seed) % 6]), 2, PLUM);
    X.beginPath(); X.moveTo(x - w / 2 - .2, -h); X.lineTo(x, -h - 2.2 * sc); X.lineTo(x + w / 2 + .2, -h); X.closePath(); fillInk(col('#8a4a3a'), 2, PLUM);
    for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) { rect(x - w * .3 + j * w * .4, -h + 1 + k * 2 * sc, w * .2, 1.0 * sc); X.fillStyle = NIGHT > .3 || GOLD > .5 ? '#ffd27a' : col('#3a4466'); X.fill(); } } }
function lighthouse(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.9, 0); X.lineTo(-.6, -7); X.lineTo(.6, -7); X.lineTo(.9, 0); X.closePath(); fillInk(col('#e8e0d4'), 2.4, PLUM);
  for (const y of [-1.8, -4.2]) { X.beginPath(); X.moveTo(-.84, y + .7); X.lineTo(-.7, y - .7); X.lineTo(.7, y - .7); X.lineTo(.84, y + .7); X.closePath(); fillInk(col('#c8282e'), 2, PLUM); }
  rect(-.7, -8.2, 1.4, 1.2); X.fillStyle = '#ffe08a'; X.fill(); ink(2.4, PLUM); X.beginPath(); X.moveTo(-.9, -8.2); X.lineTo(0, -9.3); X.lineTo(.9, -8.2); X.closePath(); fillInk(col('#3a3446'), 2.4, PLUM); X.restore();
  if (GOLD > .3 || NIGHT > .3) lightPool(x, -7.6 * s, z, 4 * s, '255,230,150', .5); }
function pipeOut(x, z, t0, dirty = 1) { setLayer(z, 0); rect(x - .9, -.85, 1.0, .4); X.fillStyle = col('#6a6e78', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); ell(x + .1, -.65, .08, .2); X.fillStyle = '#2a2a2a'; X.fill(); X.stroke();
  if (T < t0) return; for (let i = 0; i < 14; i++) { const u = ((T - t0) * 1.6 + i / 14) % 1; ell(x + .15 + u * .5, -.65 + u * u * .7, .07 + u * .08, .05 + u * .05); X.fillStyle = `rgba(${dirty ? '110,92,50' : '120,180,230'},${.9 - u * .3})`; X.fill(); }
  ell(x + .7, .0, .6, .07); X.fillStyle = 'rgba(110,92,50,.8)'; X.fill(); }
function heli(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, .9, .45); X.fillStyle = col('#e0a030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(.45, -.05, .35, .28); X.fillStyle = '#a8d8f0'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.8, -.1); X.lineTo(-2.0, -.2); X.lineTo(-2.0, .05); X.lineTo(-.8, .15); X.fillStyle = col('#e0a030', 0, 0); X.fill(); X.stroke();
  rect(-.05, -.7, .1, .28); X.fillStyle = '#333'; X.fill(); const rw = 1.6 * Math.abs(Math.cos(T * 30)); rect(-rw, -.74, rw * 2, .07); X.fill();
  X.beginPath(); X.moveTo(-.5, .45); X.lineTo(-.6, .65); X.moveTo(.5, .45); X.lineTo(.6, .65); X.moveTo(-.8, .65); X.lineTo(.8, .65); X.strokeStyle = '#333'; X.lineWidth = .05; X.stroke(); X.restore(); }
function orange(x, y, z, r) { setLayer(z, 0); ell(x, y, r, r); X.fillStyle = '#f08a1a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); ell(x - r * .3, y - r * .3, r * .25, r * .2); X.fillStyle = 'rgba(255,220,150,.8)'; X.fill(); }
function orangeRain(t0, z, x0, x1) { const d = T - t0; if (d < 0) return; for (let i = 0; i < 22; i++) { const dd = d - rnd(i * 5) * 1.6; if (dd < 0) continue; const x = lerp(x0, x1, rnd(i * 3)), y = -4.2 + dd * dd * 5;
  if (y < -.02) orange(x, y, z, .09); else { orange(x + Math.sin(T * 2 + i) * .05, -.02, z, .09); } } }
function newspaper(x, y, z, s, k, l1, l2) { sheet(x, y, z, 1.6 * s, 1.2 * s, k, (w, h) => { rect(-w / 2 + .06, -h / 2 + .06, w - .12, .2 * s); X.fillStyle = '#26222e'; X.fill(); txtC('ZEITUNG · JUNI 1966', 0, -h / 2 + .21 * s, .1 * s, '#ffffff');
  txtC(l1, 0, -.02 * s, .22 * s, '#c8282e'); txtC(l2, 0, .26 * s, .22 * s, '#c8282e'); for (let i = 0; i < 3; i++) { rect(-w / 2 + .1, .36 * s + i * .07 * s, w - .2, .025 * s); X.fillStyle = '#9a94a6'; X.fill(); } }); }
function clockFace(x, y, z, s, hh, mm) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, .5, .5); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.cos(a) * .4, Math.sin(a) * .4); X.lineTo(Math.cos(a) * .46, Math.sin(a) * .46); X.lineWidth = .03; X.stroke(); }
  const am = mm / 60 * 2 * PI - PI / 2, ah = (hh % 12 + mm / 60) / 12 * 2 * PI - PI / 2; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(ah) * .25, Math.sin(ah) * .25); X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(am) * .38, Math.sin(am) * .38); X.lineWidth = .035; X.stroke(); X.restore(); }
function measure(x0, x1, y, z, k, txt) { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k); X.beginPath(); X.moveTo(x0, y); X.lineTo(xe, y); X.moveTo(x0, y - .12); X.lineTo(x0, y + .12); if (k > .95) { X.moveTo(x1, y - .12); X.lineTo(x1, y + .12); }
  X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .04; X.stroke(); if (k > .9) bigNum((x0 + x1) / 2, y - .15, z, txt, .32, '#ffe14d'); }
function iceberg(x, y, s) { X.beginPath(); X.moveTo(x - .5 * s, y); X.lineTo(x - .25 * s, y - .45 * s); X.lineTo(x - .05 * s, y - .3 * s); X.lineTo(x + .15 * s, y - .6 * s); X.lineTo(x + .5 * s, y); X.closePath(); X.fillStyle = '#e8f6ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
function fish(x, y, z, s, ph) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(ph); X.scale(s, s); ell(0, 0, .3, .12); X.fillStyle = '#e8a040'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.moveTo(-.28, 0); X.lineTo(-.45, -.12); X.lineTo(-.45, .12); X.closePath(); X.fill(); X.stroke(); ell(.17, -.03, .025, .025); X.fillStyle = PLUM; X.fill(); X.restore(); }

// ---------- Welt ----------
function water(o) { const dirty = o.dirty || 0, c = o.sea ? '#2f74b4' : mix3(hx('#4a8ac0'), hx('#6e7a48'), dirty);
  lawn(o.sea ? 2000 : 140, c, -3000, 3000, o.sea ? .12 : undefined); const hi = mix3(c, [255, 255, 255], .35);
  for (const z of [100, 60, 35, 20, 12, 7, 3, .5, -1]) { setLayer(z); for (let i = 0; i < 9; i++) { const x = ((rnd(i * 3 + z) - .5) * 30 * (z + 12) / 12) + ((T * (o.flow ?? .6)) % 6) - 3, w = (.4 + rnd(i * 7 + z) * .8) * (1 + z * .08);
    X.beginPath(); X.moveTo(x - w, .02); X.quadraticCurveTo(x, -.02, x + w, .02); X.strokeStyle = col(hi); lw(3); X.stroke(); } }
  if (dirty > .3) for (let i = 0; i < 10; i++) { const z = 2 + rnd(i * 9) * 30; setLayer(z); ell((rnd(i * 4) - .5) * 20 * (z + 12) / 12 + Math.sin(T * .5 + i) * .3, .02, .5 + rnd(i) * .8, .06); X.fillStyle = `rgba(150,140,90,${.6 * dirty})`; X.fill(); } }
function rhein(o = {}) { sky();
  if (o.sea) { ridge(6000, '#7a9ab8', -10, 20, 0.001, 3.3, .5); lawn(3000, '#2a6aa8', -3000, 3000, .2); if (o.light) lighthouse(-14, 70, 1.4); water(o); return; }
  ridge(2400, o.dirty ? '#7a8a90' : '#6f8aa8', -60, 70, 0.0016, 2.1, .4); lawn(500, o.dirty ? '#7a8a62' : '#6a9a58');
  if (o.city === 'koeln') { dom(-8, 260, 1.5); townRow(240, 9, 3, -70, 120, 1.2); }
  else if (o.city === 'bonn') { ridge(900, '#5a8a5a', -30, 40, 0.004, 7.1, .3); townRow(240, 7, 5, -60, 110, 1.0); }
  else if (o.city === 'duis' || o.chem) { factory(-20, 260, 1.6); factory(26, 280, 1.4); townRow(250, 6, 9, -60, 120, 1.1); }
  else if (o.city === 'dorf') { townRow(240, 6, 2, -60, 110, 1.0); }
  else townRow(250, 8, 1, -70, 140, 1.1);
  lawn(160, o.dirty ? '#6a7a5a' : '#5a8a4a'); water(o); }
function farWorld(o = {}) { return rhein(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bf = B('find'), bb = B('beluga'), br = B('river'), bw = B('why'), bz = B('zoo'), bj = B('hunt'), bp = B('protest'), bs = B('stop'), be = B('escape'), bl = B('legacy'), bx = B('payoff');
  const tZitt = w('zitterte'), tOst = w('Ostsee'), tVor = w('Vor'), tSechzig = w('sechzig'), tMitten = w('mitten'), tKoeln = w('Köln'),
    t1966 = w('1966'), tMelden = w('melden'), tWeissen = w('weißen'), tWal1 = w('Wal', bf.s), tPolizei = w('Polizei'), tAlk = w('Alkoholtest'), tNeg = w('Negativ'),
    tBeluga = w('Beluga'), tVier = w('vier'), tEismeer = w('Eismeer'), tPresse = w('Presse'), tTauft = w('tauft'), tMoby = w('Moby', bb.s),
    tUnd = w('Und', br.s), tFluss = w('flussaufwärts'), tDuess = w('Düsseldorf'), tKoeln2 = w('Köln', br.s), tBis = w('bis', br.s), tBonn = w('Bonn'),
    tWeisst = w('Weißt'), tGef = w('gefährlich'), tRhein = w('Rhein', bw.s), tKloake = w('Kloake', bw.s), tAbw = w('Abwässer'), tChemie = w('Chemiewerken'), tBald = w('Bald'), tHaut = w('Haut'), tFlecken = w('Flecken'),
    tDann = w('Dann', bz.s), tZoo = w('Zoodirektor', bz.s), tEr = w('Er', bz.s), tFangen = w('fangen'), tDelfin = w('Delfinarium'), tSein = w('Sein', bz.s), tName = w('Name'), tGewalt = w('Gewalt', bz.s),
    tErst = w('Erst', bj.s), tTennis = w('Tennisnetzen'), tDer = w('Der', bj.s), tEntw = w('entwischt'), tDann2 = w('Dann', bj.s), tPfeile = w('Betäubungspfeilen'),
    tLeute = w('Leute'), tEmp = w('empört'), tTier = w('Tierschützer'), tLuft = w('Luft'), tOrangen = w('Orangen'), tVerw = w('verwirren'), tEine = w('Eine', bp.s), tFordert = w('fordert'), tVerh = w('Verhaftet'), tGewalt2 = w('Gewalt', bp.s + 4),
    t10 = w('10', bs.s), tGibt = w('gibt'), tAuf = w('auf', bs.s),
    tUnd2 = w('Und', be.s), tAllein = w('allein', be.s), tAm16 = w('Am', be.s + .5), t16 = w('16', be.s), t1842 = w('18', be.s + 1), tErreicht = w('erreicht'), tHoek = w('Hoek'), tNord = w('Nordsee'), tDann3 = w('Dann', be.s + 4), tSpur = w('Spur'),
    tAber = w('Aber', bl.s), tRedet = w('redet'), tDreckig = w('dreckigen'), tHeute = w('Heute'), tSauber = w('sauberer'),
    tMoby3 = w('Moby', bx.s), tUeberlebt = w('überlebt'), tUnd3 = w('Und', bx.s), tGerettet = w('gerettet'), tAllein2 = w('allein', bx.s), tVor2 = w('Vor', bx.s), tRettern = w('Rettern');
  window.TT = { tKoeln, tNeg, tMoby, tBonn, tFlecken, tGewalt, tEntw, tPfeile, tOrangen, tVerh, tAuf, tNord, tSpur, tSauber, tAllein2, tRettern };
  KICKS = [{ t: tZitt, a: 6 }, { t: tOst, a: 7 }, { t: tSechzig, a: 8 }, { t: tKoeln, a: 14 }, { t: t1966, a: 7 }, { t: tWeissen, a: 9 }, { t: tWal1, a: 10 }, { t: tAlk, a: 9 }, { t: tNeg, a: 12 },
    { t: tBeluga, a: 8 }, { t: tVier, a: 6 }, { t: tEismeer, a: 6 }, { t: tTauft, a: 7 }, { t: tMoby, a: 12 }, { t: tFluss, a: 8 }, { t: tDuess, a: 6 }, { t: tKoeln2, a: 7 }, { t: tBonn, a: 9 },
    { t: tGef, a: 8 }, { t: tKloake, a: 12 }, { t: tAbw, a: 7 }, { t: tChemie, a: 7 }, { t: tFlecken, a: 11 }, { t: tZoo, a: 8 }, { t: tFangen, a: 9 }, { t: tDelfin, a: 7 }, { t: tGewalt, a: 15 },
    { t: tTennis, a: 8 }, { t: tEntw, a: 11 }, { t: tPfeile, a: 10 }, { t: tEmp, a: 9 }, { t: tOrangen, a: 9 }, { t: tVerw, a: 7 }, { t: tVerh, a: 12 }, { t: tGewalt2, a: 10 }, { t: tAuf, a: 10 },
    { t: tAllein, a: 8 }, { t: t1842, a: 7 }, { t: tNord, a: 12 }, { t: tSpur, a: 8 }, { t: tRedet, a: 7 }, { t: tDreckig, a: 9 }, { t: tSauber, a: 10 }, { t: tUeberlebt, a: 10 }, { t: tAllein2, a: 10 }, { t: tRettern, a: 16 }];
  TREMORS = [{ a: tKoeln - .1, b: tKoeln + .8, amp: 1.8 }, { a: tNeg - .1, b: tNeg + .6, amp: 1.4 }, { a: tKloake - .1, b: tKloake + .8, amp: 1.6 }, { a: tGewalt - .1, b: tGewalt + 1.0, amp: 2.4 },
    { a: tPfeile - .1, b: tPfeile + .8, amp: 1.8 }, { a: tVerh - .1, b: tVerh + 1.0, amp: 2.0 }, { a: tNord - .1, b: tNord + .8, amp: 1.6 }, { a: tRettern - .1, b: tRettern + 1.3, amp: 2.4 }];
  DANGER = [tKloake, tFlecken, tGewalt, tPfeile, tVerh];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .05 }), DIRTY = () => ({ gold: .12, night: .12 }), GOLDL = () => ({ gold: .45 }), DUSK = () => ({ gold: .75, night: .15 }), DIM = () => ({ night: .3 }), ZOO = () => ({ gold: .25 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const swimX = (t, t0, v, x0) => x0 + (t - t0) * v;
  SHOTS = [
    // H1 2026: Wal-Drama Ostsee (Strand)
    { s: 0, e: tVor - .05, light: () => ({ gold: .15, night: .2 }), cam: C(0, tVor, -10.0, -9.4, -2), fx: () => qmarks(-.15, -3.3, -2.3, tOst + .1, 3, .25),
      draw: t => { bgPass({ sea: true }); setLayer(-1.9, 0); rect(-40, 0, 80, 30); X.fillStyle = col('#e8d8a8', 0, 0); X.fill(); rect(-40, -.03, 80, .08); X.fillStyle = col('#f4e8c0', 0, 0); X.fill();
        setLayer(30, 0); X.save(); X.translate(2.5, 0); X.rotate(Math.sin(T * 1.5) * .1); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-.2, -1, -1.2, -1.6); X.quadraticCurveTo(-.4, -1.0, 0, -1.25); X.quadraticCurveTo(.4, -1.0, 1.2, -1.6); X.quadraticCurveTo(.2, -1, 0, 0); X.fillStyle = col('#3a4456', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore();
        P(heute, { x: -1.1, face: 1, pose: 'point', expr: 'worried' }); P(frau, { x: .05, face: 1, pose: 'shock', expr: 'worried', hat: 'bob', c: '#c86a3a', z: -2.4 }); P(junge, { x: 1.05, face: -1, pose: 'up', expr: 'worried', z: -2.5 });
        L1(.1, '2026: WAL IN DER OSTSEE', .42); L2(t, tZitt, 'GANZ DEUTSCHLAND ZITTERT', .38, '#8ad8ff'); } },
    // H2 1966: Wal in Köln
    { s: tVor - .05, e: bf.s, light: DAY, capY: 1150, cam: C(tVor, bf.s, -10.4, -9.6, 2), fx: () => { sparkle(.8, -1.6, -1.0, tKoeln, .5, 8); flash(tKoeln, .4); },
      draw: t => { bgPass({ city: 'koeln' }); beluga(.35, .8, 1.0, { face: 1, mood: t > tKoeln ? 'grin' : 'smile', wave: t > tKoeln, spout: tKoeln - .1 });
        L1(tVor, 'VOR 60 JAHREN…', .5); L2(t, tKoeln, 'EIN WAL IN KÖLN?!', .56, '#ffe14d'); } },
    // F1 18. Mai 1966, Duisburg
    { s: bf.s, e: tMelden - .05, light: DAY, cam: C(bf.s, tMelden, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ city: 'duis' }); cargoShip(swimX(t, bf.s, .5, -2.5), 14, .55, 1); wallCal(.9, -2.7, -2.25, 1.0, '18.', 'MAI', gk(bf.s + .1), '#3a7ac8');
        P(schiffer, { x: -.6, face: 1, pose: 'idle', expr: 'smile' }); quay(-2.05);
        L1(bf.s + .05, 'DUISBURG', .56); L2(t, t1966, '18. MAI 1966', .52, '#ffffff'); } },
    // F2 Schiffer sehen weißen Wal
    { s: tMelden - .05, e: tPolizei - .05, light: DAY, cam: C(tMelden, tPolizei, -9.9, -9.3, 2), fx: () => { sparkle(.6, -1.5, -.8, tWal1, .5, 7); },
      draw: t => { bgPass({ city: 'duis' }); const up = sst((t - tWeissen + .5) / .6); beluga(.55, .6, .95, { face: -1, sub: (1 - up) * 1.0, mood: 'smile', spout: tWal1 });
        quay(-2.05); P(schiffer, { x: -.95, face: 1, pose: t > tWeissen ? 'point' : 'idle', expr: t > tWeissen ? 'shock' : 'smile', jump: t > tWal1 ? -.12 * Math.abs(Math.sin((t - tWal1) * 8)) * (t < tWal1 + .5) : 0 });
        P(matrose, { x: -.2, face: 1, pose: t > tWal1 ? 'shock' : 'idle', expr: t > tWal1 ? 'shock' : 'smile', z: -2.45 });
        L1(tMelden, 'SCHIFFER MELDEN:', .48); L2(t, tWeissen, 'EIN WEISSER WAL!', .54, '#ffffff'); } },
    // F3 Alkoholtest
    { s: tPolizei - .05, e: tNeg - .1, light: DAY, cam: C(tPolizei, tNeg, -10.2, -9.5, -2), fx: () => qmarks(.75, -2.55, -2.3, tPolizei + .2, 3, .22),
      draw: t => { bgPass({ city: 'duis' }); quay(-2.05); const blow = clamp(Math.sin((t - tAlk) * 5) * .5 + .5, 0, 1) * (t > tAlk);
        P(polizist, { x: .75, face: -1, pose: 'point', expr: 'neutral' }); P(schiffer, { x: -.6, face: 1, pose: 'hold', item: 'tube', blow, expr: t > tAlk ? 'worried' : 'smile' });
        L1(tPolizei, 'DIE POLIZEI:', .52); L2(t, tAlk, 'ALKOHOLTEST!', .56, '#ff8a6a'); } },
    // F4 Negativ – Wal taucht auf
    { s: tNeg - .1, e: bb.s, light: DAY, cam: C(tNeg, bb.s, -9.8, -9.3, 2), fx: () => { flash(tNeg, .3); },
      draw: t => { bgPass({ city: 'duis' }); const up = sst((t - tNeg) / .4); beluga(.1, .9, 1.0, { face: 1, sub: (1 - up) * 1.0, mood: 'grin', wave: true, spout: tNeg + .1 }); quay(-2.05);
        P(polizist, { x: .95, face: -1, pose: 'shock', expr: 'shock', hatLift: .12 * up }); P(schiffer, { x: -.95, face: 1, pose: 'cheer', expr: 'grin' });
        L2(t, tNeg, 'NEGATIV!', .7, '#7aff8a'); L1(tNeg + .2, 'DER WAL IST ECHT', .44); } },
    // B1 Beluga, 4 m, Eismeer
    { s: bb.s, e: tPresse - .05, light: DAY, cam: C(bb.s, tPresse, -10.0, -9.6, -1.5), capY: 1120, fx: () => {},
      draw: t => { bgPass({ city: 'dorf' }); beluga(.05, -.6, 1.0, { face: 1, mood: 'smile' }); measure(-1.9, 2.05, -1.35, -.65, sst((t - tVier + .2) / .5), '4 METER');
        if (t > tEismeer - .3) thought(.9, -3.0, -2.2, tEismeer - .3, .9, () => { X.fillStyle = '#bfe4ff'; rect(-.55, .0, 1.1, .2); X.fill(); iceberg(-.2, .05, .7); iceberg(.3, .05, .5); });
        L1(bb.s + .05, 'EIN BELUGA!', .56); if (t > tEismeer - .1) L2(t, tEismeer, 'EIGENTLICH AUS DEM EISMEER', .36, '#bfe4ff'); } },
    // B2 Presse tauft: Moby Dick
    { s: tPresse - .05, e: br.s, light: DAY, cam: C(tPresse, br.s, -10.2, -9.5, 2), fx: () => { flash(tPresse + .2, .5); flash(tMoby, .5); sparkle(0, -3.5, -2.2, tMoby, .6, 9); },
      draw: t => { bgPass({ city: 'dorf' }); beluga(.9, 1.2, .9, { face: -1, mood: 'grin' }); quay(-2.05); P(reporter, { x: -.8, face: 1, pose: 'hold2', item: 'camera', expr: 'grin' });
        newspaper(-.1, -3.05, -2.24, .75, gk(tTauft - .1), 'MOBY', 'DICK!'); L1(tPresse, 'DIE PRESSE TAUFT IHN:', .4); } },
    // R1 flussaufwärts: Düsseldorf, Köln, Bonn
    { s: br.s, e: tKoeln2 - .1, light: DAY, cam: C(br.s, tKoeln2, -10.2, -9.6, -2, -.3, .3), fx: () => {},
      draw: t => { bgPass({ city: 'duis', flow: -1.2 }); beluga(swimX(t, br.s, .25, -.4), .6, .9, { face: 1, mood: 'grin' }); quay(-2.05);
        P(frau, { x: -.95, face: 1, pose: 'wave', expr: 'grin' }); P(junge, { x: -.3, face: 1, pose: 'cheer', expr: 'grin', z: -2.45 });
        L1(br.s, 'FLUSSAUFWÄRTS!', .5); if (t > tDuess - .1) L2(t, tDuess, 'DÜSSELDORF', .5, '#ffffff'); } },
    { s: tKoeln2 - .1, e: tBis - .05, light: DAY, capY: 1150, cam: C(tKoeln2, tBis, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ city: 'koeln', flow: -1.2 }); beluga(swimX(t, tKoeln2, .3, -.3), .6, .9, { face: 1, mood: 'grin', wave: true }); quay(-2.05); P(opa, { x: 1.0, face: -1, pose: 'up', expr: 'shock' });
        L2(t, tKoeln2, 'KÖLN', .62, '#ffffff'); } },
    { s: tBis - .05, e: bw.s, light: GOLDL, capY: 1150, cam: C(tBis, bw.s, -10.2, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ city: 'bonn', flow: -1.2 }); beluga(swimX(t, tBis, .3, -.2), .6, .9, { face: 1, mood: 'smile' }); quay(-2.05);
        L1(tBis, 'BIS HINTER', .52); L2(t, tBonn - .1, 'BONN!', .66, '#ffe14d'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tRhein - .05, light: DIRTY, capY: 1150, cam: C(bw.s, tRhein, -10.0, -9.5, 2), fx: () => qmarks(.2, -2.4, -1.0, tGef, 3, .32),
      draw: t => { bgPass({ chem: true, dirty: .4 }); beluga(.15, .3, .95, { face: 1, mood: 'worried' }); L1(tWeisst, 'WEISST DU, WARUM…?', .46); } },
    // W2 Kloake: Abwasser
    { s: tRhein - .05, e: tBald - .05, light: DIRTY, cam: C(tRhein, tBald, -10.2, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ chem: true, dirty: 1 }); quay(-2.05, '#8a8478'); pipeOut(-.6, -2.1, tAbw - .4, 1); pipeOut(1.2, -2.1, tChemie - .3, 1);
        P(opa, { x: .35, face: -1, pose: 'shock', expr: 'worried', z: -2.6 });
        L1(tRhein, 'DER RHEIN 1966:', .48); L2(t, tKloake, t < tAbw ? 'EINE KLOAKE!' : 'UNGEKLÄRTES ABWASSER', t < tAbw ? .62 : .42, '#c8b860'); } },
    // W3 Flecken auf der Haut
    { s: tBald - .05, e: bz.s, light: DIRTY, cam: C(tBald, bz.s, -10.0, -9.6, 1.5), capY: 1120, fx: () => {},
      draw: t => { bgPass({ chem: true, dirty: 1 }); beluga(-.1, -.6, 1.0, { face: 1, mood: t > tFlecken ? 'sad' : 'worried', spots: sst((t - tHaut) / 1.4) });
        L1(tBald, 'BALD HAT DIE WEISSE HAUT', .38); L2(t, tFlecken - .2, 'DUNKLE FLECKEN!', .54, '#c8a060'); } },
    // Z1 Zoodirektor
    { s: bz.s, e: tEr - .05, light: ZOO, cam: C(bz.s, tEr, -10.2, -9.5, -2), fx: () => sparkle(-.4, -2.2, -2.3, tZoo, .5, 7),
      draw: t => { bgPass({ city: 'duis', dirty: .6 }); beluga(1.6, 2.5, .8, { face: -1, mood: 'smile', spots: .5 }); quay(-2.05); P(gewalt, { x: -.5, face: 1, pose: 'hold', item: 'note', expr: 'grin' });
        L1(tDann, 'DANN KOMMT', .52); L2(t, w('Duisburger'), 'DER ZOODIREKTOR', .5, '#ffe14d'); } },
    // Z2 fangen fürs Delfinarium
    { s: tEr - .05, e: tSein - .05, light: ZOO, cam: C(tEr, tSein, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ city: 'duis', dirty: .6 }); quay(-2.05); P(gewalt, { x: -.8, face: 1, pose: 'point', expr: 'grin' });
        thought(.55, -3.0, -2.2, tFangen - .3, 1.1, () => { rect(-.55, -.05, 1.1, .3); X.fillStyle = '#5ac0f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); rect(-.6, -.1, 1.2, .08); X.fillStyle = '#e8e0d0'; X.fill(); X.stroke();
          X.save(); X.translate(0, .05); X.scale(.16, .16); X.beginPath(); X.ellipse(0, -.3, 1.6, .55, 0, 0, 2 * PI); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = .15; X.stroke(); X.restore(); });
        L1(tEr, 'ER WILL DEN WAL FANGEN', .4); L2(t, tDelfin - .2, 'FÜRS DELFINARIUM', .48, '#5ac0f0'); } },
    // Z3 Name: Dr. Gewalt
    { s: tSein - .05, e: bj.s, light: () => ({ gold: .2, night: .35 }), cam: C(tSein, bj.s, -9.6, -9.3, -3), fx: () => { flash(tGewalt, .5, '255,60,60'); },
      draw: t => { bgPass({ city: 'duis', dirty: .6 }); beluga(1.3, 1.5, .8, { face: -1, mood: t > tGewalt ? 'shock' : 'smile', spots: .5 }); quay(-2.05); P(gewalt, { x: -.45, face: 1, pose: t > tGewalt ? 'cheer' : 'idle', expr: 'grin' });
        L1(tSein, 'SEIN NAME:', .54); L2(t, tGewalt - .1, 'DR. GEWALT', .72, '#ff5a4a'); } },
    // J1 Tennisnetze
    { s: bj.s, e: tDer - .05, light: ZOO, cam: C(bj.s, tDer, -10.2, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ city: 'dorf', dirty: .6 }); beluga(swimX(t, bj.s, -.3, 1.6), 3.0, .8, { face: -1, mood: 'worried', spots: .5 });
        P(gewalt, { x: -.55, y: -.35, face: 1, pose: 'hold', item: 'net', expr: 'grin', z: -2.5 }); P(helfer, { x: .55, y: -.35, face: -1, pose: 'hold', expr: 'neutral', z: -2.45 }); boat(0, -2.35, .8, '#2e5a3a', 1, 'POLIZEI');
        L1(bj.s, 'ERST MIT', .54); L2(t, tTennis - .3, 'TENNISNETZEN', .56, '#ffffff'); } },
    // J2 entwischt
    { s: tDer - .05, e: tDann2 - .05, light: ZOO, cam: C(tDer, tDann2, -10.0, -9.4, -2), fx: () => { sparkle(-1.2, -1.2, 1.0, tEntw + .3, .5, 7); },
      draw: t => { bgPass({ city: 'dorf', dirty: .6 }); const dv = clamp((t - tDer) / (tEntw + .4 - tDer), 0, 1); beluga(lerp(1.4, -1.4, sst((t - tDer) / 1.2)), 2.2, .8, { face: -1, sub: Math.sin(dv * PI) * 1.0, mood: t > tEntw ? 'grin' : 'smile', spots: .5 });
        P(gewalt, { x: -.3, y: -.35, face: 1, pose: 'hold', item: 'net', expr: t > tEntw ? 'shock' : 'grin', z: -2.5 }); boat(-.1, -2.35, .8, '#2e5a3a', 1, 'POLIZEI');
        L2(t, tEntw, 'ENTWISCHT!', .66, '#7aff8a'); } },
    // J3 Betäubungspfeile
    { s: tDann2 - .05, e: bp.s, light: () => ({ gold: .2, night: .3 }), cam: C(tDann2, bp.s, -9.8, -9.3, 3), fx: () => { const u = clamp((T - tPfeile - .1) / .6, 0, 1); if (u > 0 && u < 1) { setLayer(0, 0); const x = lerp(-.2, 1.6, u), y = lerp(-1.3, -.7, u); X.beginPath(); X.moveTo(x - .25, y - .05); X.lineTo(x, y); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(x - .3, y - .08, .07, .07); X.fillStyle = '#e03a3a'; X.fill(); } },
      draw: t => { bgPass({ city: 'dorf', dirty: .6 }); beluga(1.6, 1.6, .8, { face: -1, mood: t > tPfeile ? 'shock' : 'worried', spots: .5, sub: t > tPfeile + .6 ? sst((t - tPfeile - .6) / .4) * .7 : 0 });
        P(gewalt, { x: -.5, y: -.35, face: 1, pose: 'point', item: 'dart', aim: -.15, expr: 'grin', z: -2.5 }); boat(-.3, -2.35, .8, '#2e5a3a', 1, 'POLIZEI');
        L1(tDann2, 'DANN MIT', .52); L2(t, tPfeile - .1, 'BETÄUBUNGSPFEILEN!', .46, '#ff5a4a'); } },
    // P1 Leute empört
    { s: bp.s, e: tTier - .05, light: DAY, cam: C(bp.s, tTier, -10.2, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ city: 'koeln', dirty: .5 }); quay(-2.05); P(frau, { x: -1.0, face: 1, pose: 'wave', item: 'placard', txt: 'LASST IHN!', expr: 'worried' });
        P(opa, { x: .1, face: 1, pose: 'up', expr: 'shock', z: -2.45 }); P(junge, { x: 1.0, face: -1, pose: 'wave', item: 'placard', txt: 'FREI!', expr: 'worried', z: -2.5 });
        L1(bp.s, 'DIE LEUTE SIND', .52); L2(t, tEmp, 'EMPÖRT!', .66, '#ff5a4a'); } },
    // P2 Orangen aus der Luft
    { s: tTier - .05, e: tEine - .05, light: DAY, cam: C(tTier, tEine, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ city: 'dorf', dirty: .5 }); beluga(-1.4, 2.8, .7, { face: 1, mood: 'grin', spots: .5 }); orangeRain(tOrangen - .4, .5, -.6, 1.6);
        heli(lerp(2.4, .5, sst((t - tTier) / 1.2)), -3.4, .5, .7); P(gewalt, { x: .45, y: -.35, face: -1, pose: 'shock', item: 'net', expr: t > tVerw - .3 ? 'shock' : 'neutral', z: -2.5 }); boat(.6, -2.35, .8, '#2e5a3a', -1, 'POLIZEI');
        if (t > tVerw - .2) qmarks(.45, -2.5, -2.3, tVerw - .2, 3, .2);
        L1(tTier, 'TIERSCHÜTZER WERFEN', .44); L2(t, tOrangen - .1, 'ORANGEN AUS DER LUFT!', .4, '#ffb04a'); } },
    // P3 Zeitung: Verhaftet Dr. Gewalt
    { s: tEine - .05, e: bs.s, light: DAY, cam: C(tEine, bs.s, -9.8, -9.3, -2), capY: 1520, fx: () => { flash(tVerh, .35, '255,60,60'); },
      draw: t => { bgPass({ city: 'koeln', dirty: .5 }); quay(-2.05); newspaper(0, -2.75, -2.25, 1.15, gk(tEine), 'VERHAFTET', 'DR. GEWALT!');
        P(reporter, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(gewalt, { x: 1.2, face: -1, pose: 'shock', expr: 'shock', hatLift: t > tVerh ? .15 : 0 });
        L1(tEine, 'EINE ZEITUNG FORDERT:', .42); } },
    // S1 10. Juni: gibt auf
    { s: bs.s, e: be.s, light: () => ({ gold: .3, night: .25 }), cam: C(bs.s, be.s, -10.0, -9.5, 1.5), fx: () => {},
      draw: t => { bgPass({ city: 'dorf', dirty: .5 }); quay(-2.05); wallCal(.85, -2.8, -2.25, 1.0, '10.', 'JUNI', gk(bs.s + .1), '#c8282e');
        const drop = sst((t - tGibt) / .5); P(gewalt, { x: -.5, face: 1, pose: drop > .5 ? 'idle' : 'hold', item: drop > .5 ? null : 'net', lean: 10 * drop, expr: drop > .5 ? 'worried' : 'neutral' });
        if (drop > .5) { setLayer(-2.5, 0); X.save(); X.translate(.05, -.15); X.rotate(1.3); rect(0, -.5, .9, .7); X.strokeStyle = 'rgba(40,30,50,.7)'; X.lineWidth = .015; X.stroke(); X.restore(); }
        L1(bs.s, 'AM 10. JUNI', .54); L2(t, tGibt, 'ER GIBT AUF!', .58, '#ffe14d'); } },
    // E1 allein zurück
    { s: be.s, e: tAm16 - .05, light: GOLDL, capY: 1150, cam: C(be.s, tAm16, -10.2, -9.5, -2, .3, -.3), fx: () => {},
      draw: t => { bgPass({ city: 'bonn', flow: 1.2 }); beluga(swimX(t, be.s, -.35, .6), .6, .9, { face: -1, mood: 'grin', spots: .4 }); quay(-2.05);
        L1(tUnd2, 'UND MOBY DICK?', .5); L2(t, tAllein - .1, 'ALLEIN ZURÜCK!', .56, '#7aff8a'); } },
    // E2 16. Juni 18:42 Nordsee
    { s: tAm16 - .05, e: tDann3 - .05, light: DUSK, capY: 1150, cam: C(tAm16, tDann3, -10.2, -9.5, 2), fx: () => { sparkle(-.2, -1.6, .5, tNord, .6, 9); },
      draw: t => { bgPass({ sea: true, light: true }); sunDisc(2.2, -4.2, 6, .5, '#ffb04a'); beluga(swimX(t, tAm16, -.15, .4), .5, .85, { face: -1, mood: 'grin', spots: .3, spout: tNord });
        clockFace(1.0, -2.95, -2.25, .8, 18, t > t1842 ? 42 : 30 + 12 * clamp((t - tAm16) / 1.1, 0, 1));
        L1(t16 - .1, '16. JUNI, 18:42 UHR', .42); if (t > tHoek - .1) L2(t, tNord - .3, 'DIE NORDSEE!', .6, '#8ad8ff'); if (t > tHoek - .1) label(0, -3.6, -2.15, tHoek, 'HOEK VAN HOLLAND', .24, '#ffffff'); } },
    // E3 Spur verliert sich
    { s: tDann3 - .05, e: bl.s, light: () => ({ gold: .55, night: .35 }), capY: 1150, cam: C(tDann3, bl.s, -10.0, -9.4, -2), fx: () => qmarks(0, -2.4, -1.0, tSpur, 3, .3),
      draw: t => { bgPass({ sea: true }); const dv = sst((t - tDann3) / 1.0); beluga(.2, 2.0, .85, { face: -1, mood: 'smile', sub: dv * 1.2, tilt: dv * .5 });
        L1(tDann3, 'DANN VERLIERT SICH', .44); L2(t, tSpur - .2, 'SEINE SPUR…', .6, '#ffffff'); } },
    // L1 ganz Deutschland redet
    { s: bl.s, e: tHeute - .05, light: DIRTY, cam: C(bl.s, tHeute, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ chem: true, dirty: 1 }); quay(-2.05, '#8a8478'); P(frau, { x: -1.05, face: 1, pose: 'point', expr: 'worried' }); P(reporter, { x: -.2, face: 1, pose: 'hold', item: 'note', expr: 'neutral', z: -2.45 });
        P(junge, { x: .9, face: -1, pose: 'wave', item: 'placard', txt: 'SAUBER!', expr: 'worried', z: -2.5 });
        L1(tAber, 'PLÖTZLICH REDEN ALLE', .44); L2(t, tDreckig - .1, 'ÜBER DEN DRECKIGEN RHEIN', .38, '#c8b860'); } },
    // L2 heute sauberer
    { s: tHeute - .05, e: bx.s, light: () => ({ gold: .1 }), cam: C(tHeute, bx.s, -10.0, -9.5, -2), fx: () => { sparkle(0, -1.0, 0, tSauber, .6, 9); },
      draw: t => { bgPass({ city: 'koeln' }); for (let i = 0; i < 3; i++) { const u = ((t - tHeute) * .9 + i / 3) % 1; fish(-1 + i * 1.0, -Math.sin(u * PI) * .8, .5 + i, .8, -1.2 + u * 2.4); }
        quay(-2.05); P(heute, { x: -.9, face: 1, pose: 'cheer', expr: 'grin' });
        L1(tHeute, 'HEUTE:', .56); L2(t, tSauber - .2, 'VIEL SAUBERER!', .58, '#7aff8a'); } },
    // X1 überlebt
    { s: bx.s, e: tUnd3 - .05, light: GOLDL, capY: 1150, cam: C(bx.s, tUnd3, -10.2, -9.5, 2), fx: () => sparkle(.3, -1.8, -.6, tUeberlebt, .6, 9),
      draw: t => { bgPass({ sea: true }); beluga(-.1, -.4, .95, { face: 1, mood: 'grin', shades: t > tUeberlebt, spots: .2 });
        L1(bx.s, 'MOBY DICK HAT', .52); L2(t, tUeberlebt - .1, 'ÜBERLEBT!', .66, '#7aff8a'); } },
    // X2 ganz allein gerettet
    { s: tUnd3 - .05, e: tVor2 - .05, light: GOLDL, cam: C(tUnd3, tVor2, -10.0, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ sea: true }); beluga(.7, 1.6, .8, { face: -1, mood: 'grin', wave: true, shades: true, spots: .2 });
        P(gewalt, { x: -.7, y: -.35, face: 1, pose: 'hold', item: 'net', expr: 'worried', z: -2.5 }); boat(-.7, -2.35, .65, '#2e5a3a', 1, '');
        L1(tGerettet - .1, 'GERETTET HAT ER SICH', .42); L2(t, tAllein2 - .2, 'GANZ ALLEIN!', .6, '#ffe14d'); } },
    // X3 vor seinen Rettern – Wasserfontäne auf den Zoodirektor
    { s: tVor2 - .05, e: 999, light: () => ({ gold: .55 }), cam: C(tVor2, tVor2 + 4, -10.2, -9.5, 2), fx: () => { flash(tRettern, .35); sparkle(0, -3.6, -2.2, tRettern, .8, 10); },
      draw: t => { bgPass({ sea: true }); beluga(1.05, .2, .72, { face: -1, mood: 'grin', shades: true, spout: tRettern - .3 });
        const wet = t > tRettern + .2; P(gewalt, { x: -.75, y: -.35, face: 1, pose: wet ? 'shock' : 'hold', item: wet ? null : 'net', expr: wet ? 'shock' : 'neutral', z: -2.5 }); boat(-.85, -2.35, .6, '#2e5a3a', 1, '');
        if (wet) { setLayer(-2.4, 0); for (let i = 0; i < 12; i++) { const u = ((t - tRettern) * 1.5 + rnd(i)) % 1; ell(-1.15 + rnd(i * 3) * .8, -2.1 + u * 1.6, .03, .05); X.fillStyle = 'rgba(160,210,255,.9)'; X.fill(); } }
        L1(tVor2, 'VOR SEINEN', .56); L2(t, tRettern - .1, 'RETTERN!', .8, '#ff5a4a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}

build();
window.render = render;
