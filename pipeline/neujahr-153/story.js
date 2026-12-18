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
// Warum beginnt das Jahr am 1. Januar? Römisches Jahr im März, Dezember = der Zehnte, Konsuln im März, Aufstand in Spanien 154 v. Chr.,
// Amtsantritt ab 153 v. Chr. am 1. Januar, Hinterhalt + Elefanten, Cäsar behält 1.1., Mittelalter Weihnachten/März, England 1752 (1751 = 282 Tage),
// britisches Steuerjahr endet 5. April. Pointe: Silvester im "zehnten" Monat – weil Rom schneller in den Krieg wollte.
function star(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath();
  for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore(); }
function sweat(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.3 + i * .5) % 1; X.save(); X.translate(x + i * .14, y + u * .25); X.beginPath(); X.moveTo(0, -.07); X.quadraticCurveTo(.05, 0, 0, .03); X.quadraticCurveTo(-.05, 0, 0, -.07); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); } }

// ---------- Kalender / Tafeln ----------
function bigCal(x, y, z, s, txt, sub, k = 1, tc = '#c8282e', rot = -.03) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  rect(-.6, -.62, 1.2, 1.24); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.6, -.62, 1.2, .32); X.fillStyle = tc; X.fill(); X.stroke();
  for (const rx of [-.35, .35]) { rect(rx - .04, -.7, .08, .16); X.fillStyle = '#9aa0aa'; X.fill(); X.stroke(); }
  X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.font = `800 ${fitSize(sub, .17, 1.05)}px Poppins`; X.fillText(sub, 0, -.4);
  X.fillStyle = PLUM; X.font = `800 ${fitSize(txt, .42, 1.05)}px Poppins`; X.fillText(txt, 0, .2); X.restore(); X.textAlign = 'left'; }
function tablet(x, y, z, s, rows, shown, hl = -1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1.05, -1.25, 2.1, 2.5); X.fillStyle = col('#e6dcc6', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.95, -1.15, 1.9, 2.3); X.strokeStyle = col('#b8aa8a', 0, 0); X.lineWidth = .025; X.stroke();
  rows.forEach((r, i) => { const k = eob(clamp(shown - i, 0, 1)); if (k <= 0) return; const yy = -.82 + i * .55; X.save(); X.translate(0, yy); X.scale(k, k);
    if (i === hl) { rect(-.92, -.25, 1.84, .4); X.fillStyle = '#ffe14d'; X.fill(); }
    X.font = '800 .24px Poppins'; X.textAlign = 'left'; X.fillStyle = PLUM; X.fillText(r[0], -.82, .03);
    X.textAlign = 'right'; X.fillStyle = '#b02a3a'; X.font = '800 .3px Poppins'; X.fillText(r[1], .82, .05); X.restore(); });
  X.restore(); X.textAlign = 'left'; }
function monthStrip(x, y, z, s, hl, k = 1, labels) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  for (let i = 0; i < 12; i++) { const cx = -1.1 + (i % 4) * .73, cy = -.75 + Math.floor(i / 4) * .62; rect(cx - .3, cy - .25, .6, .5); X.fillStyle = i === hl ? '#ffe14d' : '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = i === hl ? '#b02a3a' : PLUM; X.fillText(labels ? labels[i] : String(i + 1), cx, cy + .07); }
  X.restore(); X.textAlign = 'left'; }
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
function cypress(z, x, s) { setLayer(z); rect(x - .1 * s, -.6 * s, .2 * s, .6 * s); X.fillStyle = col('#4a3424'); X.fill(); X.beginPath(); X.moveTo(x, -4.2 * s); X.quadraticCurveTo(x + .75 * s, -2 * s, x + .3 * s, -.5 * s); X.lineTo(x - .3 * s, -.5 * s); X.quadraticCurveTo(x - .75 * s, -2 * s, x, -4.2 * s); fillInk(col('#2f5a38'), 2.2, PLUM); }
function oak(z, x, s, c = '#4f8440') { setLayer(z); rect(x - .25 * s, -2.4 * s, .5 * s, 2.4 * s); fillInk(col('#6a4a32'), 2.4, PLUM); for (const [dx, dy, r] of [[-.9, -3.0, 1.2], [.9, -3.1, 1.2], [0, -3.9, 1.4]]) { ell(x + dx * s, dy * s, r * s, r * .85 * s); fillInk(col(c), 2.4, PLUM); } }
function campfire(x, z, s = 1) { setLayer(z, 0); for (const a of [-.5, .5]) { X.save(); X.translate(x, -.06 * s); X.rotate(a); rect(-.3 * s, -.04 * s, .6 * s, .08 * s); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); }
  for (let i = 0; i < 3; i++) { const fl = Math.sin(T * 13 + i * 2) * .05; X.beginPath(); X.moveTo(x - (.2 - i * .05) * s, -.08 * s); X.quadraticCurveTo(x - .2 * s, -(.45 - i * .08) * s, x + fl, -(.7 - i * .15) * s); X.quadraticCurveTo(x + .2 * s, -(.4 - i * .08) * s, x + (.2 - i * .05) * s, -.08 * s); X.closePath(); X.fillStyle = ['#e8542a', '#f5a030', '#ffe070'][i]; X.fill(); }
  lightPool(x, -.4 * s, z, 1.6 * s, '255,170,80', .35); }

// ---------- Elefant ----------
function elephant(x, z, s, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(face * s, s); X.lineJoin = 'round';
  const step = Math.sin(T * (o.speed || 10)) * .12, gC = col('#8f8a96', 0, 0), dk = col('#76717e', 0, 0), lwp = 3.4 / S / s;
  for (const [lx, ph] of [[-.55, 0], [-.25, PI], [.25, PI], [.5, 0]]) { X.save(); X.translate(lx, -.6); X.rotate(Math.sin(T * (o.speed || 10) + ph) * .25); rect(-.11, 0, .22, .62); X.fillStyle = ph ? dk : gC; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwp; X.stroke(); X.restore(); }
  ell(0, -.95 + step * .2, .85, .5); X.fillStyle = gC; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwp; X.stroke();
  X.beginPath(); X.moveTo(-.82, -1.0); X.quadraticCurveTo(-1.05, -.85, -1.0, -.6); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(.8, -1.25, .38, .36); X.fillStyle = gC; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwp; X.stroke();
  X.beginPath(); X.moveTo(1.08, -1.2); X.quadraticCurveTo(1.35 + step, -.9, 1.25 + step * 2, -.45 + (o.trunkUp ? -.6 : 0)); X.lineTo(1.13 + step * 2, -.47 + (o.trunkUp ? -.6 : 0)); X.quadraticCurveTo(1.18, -.95, .95, -1.05); X.closePath(); X.fillStyle = gC; X.fill(); X.stroke();
  X.save(); X.translate(.62, -1.22); X.rotate(Math.sin(T * 7) * .15); ell(0, 0, .2, .3); X.fillStyle = col('#a7a1ae', 0, 0); X.fill(); X.stroke(); X.restore();
  X.beginPath(); X.moveTo(1.0, -1.02); X.quadraticCurveTo(1.25, -.95, 1.3, -1.15); X.lineWidth = .05; X.strokeStyle = '#f4efe0'; X.stroke();
  ell(.92, -1.36, .05, .06); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = 2 / S / s; X.strokeStyle = PLUM; X.stroke(); ell(.935, -1.35, .025, .03); X.fillStyle = PLUM; X.fill();
  if (o.mad) { X.beginPath(); X.moveTo(.84, -1.46); X.lineTo(1.0, -1.42); X.lineWidth = .025; X.stroke(); }
  if (o.blanket) { X.beginPath(); X.moveTo(-.45, -1.42); X.lineTo(.35, -1.42); X.lineTo(.3, -.85); X.lineTo(-.4, -.85); X.closePath(); X.fillStyle = col('#b02a3a', 0, 0); X.fill(); X.lineWidth = lwp; X.stroke(); }
  X.restore(); }
function dust(x, z, t0, s = 1) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 6; i++) { const u = ((T - t0) * 1.2 + i / 6) % 1; ell(x - u * 1.2 * s + rnd(i) * .3, -.15 - u * .4 * s, (.15 + u * .35) * s, (.1 + u * .2) * s); X.fillStyle = `rgba(200,180,140,${.6 * (1 - u)})`; X.fill(); } }

// ---------- Feuerwerk (Bildschirmkoordinaten) ----------
function fireworks(t0, n = 7) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const per = 1.6, tt = T - t0 - i * .45; if (tt < 0) continue; const cyc = Math.floor(tt / per), u = (tt % per) / per, sd = i * 13 + cyc * 7;
    const cx = W * (.15 + .7 * rnd(sd)), cy = H * (.08 + .28 * rnd(sd + 1)), hue = ['255,90,90', '255,220,90', '120,200,255', '160,255,140', '255,140,230'][(i + cyc) % 5];
    if (u < .25) { const v = u / .25; X.fillStyle = `rgba(255,230,180,.9)`; X.beginPath(); X.arc(cx, H * .62 - (H * .62 - cy) * v, 5, 0, 2 * PI); X.fill(); continue; }
    const v = (u - .25) / .75, r = 40 + 230 * Math.sqrt(v);
    for (let j = 0; j < 22; j++) { const a = j / 22 * 2 * PI; X.fillStyle = `rgba(${hue},${(1 - v) * .95})`; X.beginPath(); X.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r + v * v * 60, 6 * (1 - v * .6), 0, 2 * PI); X.fill(); } }
  X.restore(); }

// ---------- Hüte / Kleidung ----------
const _hatN = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'galea' || t === 'galeaR') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .4 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#c89a48', 0, 0); X.fill(); X.stroke();
    rect(-.56 * hw, top + .14 * HH, 1.12 * hw, .1 * HH); X.fillStyle = col('#a87a30', 0, 0); X.fill(); X.stroke();
    for (const sg of [-1, 1]) { rect(sg * .5 * hw - .06 * hw, top + .2 * HH, .12 * hw, .38 * HH); X.fillStyle = col('#b88a3a', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.38 * hw, top - .14 * HH); X.quadraticCurveTo(0, top - (t === 'galeaR' ? .75 : .55) * HH, .38 * hw, top - .14 * HH); X.quadraticCurveTo(0, top - .3 * HH, -.38 * hw, top - .14 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .22 * HH, .46 * hw, .22 * HH, 0, PI, 2 * PI); X.fillStyle = col('#8a8a92', 0, 0); X.fill();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; X.save(); X.translate(Math.cos(a) * .5 * hw, top + .28 * HH + Math.sin(a) * .3 * HH); X.rotate(a + PI / 2); ell(0, 0, .09 * hw, .04 * HH); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.lineWidth = 1.6 / S; X.stroke(); X.restore(); } X.restore(); return; }
  if (t === 'specs') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .28 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#8a8a96', 0, 0); X.fill(); X.stroke();
    for (const dx of [-.04, .22]) { ell(dx * hw + .08 * hw, hy, .1 * hw, .09 * HH); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); } X.restore(); return; }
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
  if (t === 'shield') { _itemN('spear', hands, h, p); X.save(); X.translate(l[0] + .05, l[1] - .15); rect(-.22, -.38, .44, .76); X.fillStyle = col('#b8323a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    rect(-.22, -.38, .44, .76); X.strokeStyle = col('#e8c040', 0, 0); X.lineWidth = .025; X.stroke(); ell(0, 0, .07, .07); X.fillStyle = col('#e8c040', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'clip') { const cx = r[0] + .05, cy = r[1] - .2; rect(cx - .17, cy - .24, .34, .44); X.fillStyle = col('#a8743a', 0, 0); X.fill(); X.stroke(); rect(cx - .13, cy - .19, .26, .34); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .1, cy - .14 + i * .07, .2, .02); X.fillStyle = '#8a8496'; X.fill(); } return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .02, r[1] - .12); X.beginPath(); X.moveTo(-.07, -.14); X.lineTo(.07, -.14); X.lineTo(.02, .02); X.lineTo(-.02, .02); X.closePath(); X.fillStyle = 'rgba(255,230,140,.9)'; X.fill(); X.stroke(); rect(-.01, .02, .02, .1); X.fill(); rect(-.05, .11, .1, .02); X.fill(); X.restore(); return; }
  if (t === 'sparkler') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .15, r[1] - .55); X.strokeStyle = '#9aa0aa'; X.lineWidth = .02; X.stroke(); const sx = r[0] + .15, sy = r[1] - .55;
    for (let i = 0; i < 10; i++) { const a = rnd(i + Math.floor(T * 20)) * 2 * PI, rr = .05 + rnd(i * 3 + Math.floor(T * 20)) * .18; X.beginPath(); X.moveTo(sx, sy); X.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); X.strokeStyle = '#ffe48a'; X.lineWidth = .012; X.stroke(); } return; }
  return _itemN(t, hands, h, p);
};
// ---------- Figuren ----------
const senator = (o) => Object.assign({ c: '#f2ece0', hat: 'grey', belt: '#7a2a5a', shoe: '#6a4a2a', seed: 11, h: 1.78, expr: 'smile' }, o);
const konsul = (o) => Object.assign({ c: '#f2ece0', hat: 'galeaR', belt: '#b02a3a', shoe: '#6a4a2a', seed: 13, h: 1.82, expr: 'grin' }, o);
const soldat = (o) => Object.assign({ c: '#b8323a', hat: 'galea', belt: '#8a6a3a', shoe: '#5a3a22', seed: 17, h: 1.76, expr: 'neutral', item: 'shield' }, o);
const kelt = (o) => Object.assign({ c: '#5a7a4a', hat: 'wool', must: '#8a5a2a', belt: '#4a3420', shoe: '#3a2a1e', seed: 19, h: 1.78, expr: 'grin', item: 'spear' }, o);
const caesarF = (o) => Object.assign({ c: '#f2ece0', hat: 'laurel', belt: '#6a2a8a', shoe: '#6a4a2a', seed: 23, h: 1.8, expr: 'grin' }, o);
const bauer = (o) => Object.assign({ c: '#7a5a3a', hat: 'hood', belt: '#4a3420', shoe: '#2a1e18', seed: 29, h: 1.76, expr: 'grin' }, o);
const baeuerin = (o) => Object.assign({ c: '#8a3a3a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 31, h: 1.66, expr: 'grin' }, o);
const gentleman = (o) => Object.assign({ c: '#2a2a3a', hat: 'tophat', must: '#5a3a2a', belt: null, shoe: '#111', seed: 37, h: 1.84, expr: 'neutral' }, o);
const clerk = (o) => Object.assign({ c: '#4a4a5a', hat: 'specs', belt: null, shoe: '#111', seed: 41, h: 1.74, expr: 'neutral', item: 'clip' }, o);
const vater = (o) => Object.assign({ c: '#3a6a9a', hat: 'hair', must: '#3a2620', belt: null, shoe: '#2a1e18', seed: 43, h: 1.8, expr: 'grin' }, o);
const mutter = (o) => Object.assign({ c: '#b04a5a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 47, h: 1.68, expr: 'grin' }, o);
const kind = (o) => Object.assign({ c: '#e0a030', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 53, h: 1.2, kid: true, expr: 'grin' }, o);

// ---------- Welt ----------
function marbleFloor(c = '#d8ccb4', cl = '#c0b498') { lawn(8, c, -40, 40, 0); for (const z of [6, 4, 2.5, 1, -.3, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col(cl); lw(2.4); X.stroke(); } }
function farWorld(o = {}) {
  const w = o.w || 'rome';
  if (w === 'room') { parlor({ wall: o.wall || '#6a5a8a', wall2: o.wall2 || '#5a4a7a' }); return; }
  if (w === 'curia') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2e28'); X.fillRect(0, 0, W, H); setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#c8b48e'); X.fill();
    rect(-40, -16, 80, 9.5); X.fillStyle = col('#a8946e'); X.fill(); rect(-40, -6.6, 80, .3); X.fillStyle = col('#8a7656'); X.fill();
    for (let i = -5; i <= 5; i++) column(i * 2.3, 8.5, 6.2, .55); marbleFloor(); return; }
  if (w === 'office') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2a30'); X.fillRect(0, 0, W, H); plankWall(8, '#6a4a3a', '#5a3c2e');
    for (const x of [-3.2, 3.4]) { setLayer(8, 0); rect(x - .9, -3.6, 1.8, 2.4); X.fillStyle = col('#8a6a48'); X.fill(); ink(2.4, PLUM); for (let j = 0; j < 4; j++) { rect(x - .8, -3.5 + j * .58, 1.6, .5); X.fillStyle = col(['#b02a3a', '#3a6a9a', '#3a7a4a', '#c8a040'][j]); X.fill(); ink(1.5, PLUM); } }
    floorBoards('#5a3e2a', '#4a3220'); return; }
  sky();
  if (w === 'rome') { ridge(2400, '#7f8fb0', -60, 60, 0.0016, 2.1, .4); ridge(900, '#8aa070', -20, 30, 0.004, 7.1, .3); lawn(400, '#b8a878');
    temple(-28, 160, 2.2); temple(30, 200, 2.0, '#f2e8d8', '#a84a3a'); for (const [x, s] of [[-52, 2.6], [-8, 2.2], [12, 2.4], [60, 2.8]]) cypress(150, x, s);
    lawn(60, '#c8b888'); temple(-1, 45, .9); for (const x of [-12, 11]) cypress(30, x, 1.4); lawn(10, '#d8c8a0', -60, 60); return; }
  if (w === 'spain' || w === 'march') { ridge(2400, '#9a8aa0', -60, 90, 0.0016, 4.1, .4); ridge(900, '#b8946a', -30, 50, 0.004, 3.3, .3); lawn(400, '#c8a86a');
    for (let i = 0; i < 9; i++) oak(220, -120 + i * 30 + rnd(i) * 10, 2.2 + rnd(i * 3), '#6a8a4a');
    lawn(60, '#d0b070'); for (const x of [-11, 13]) oak(28, x, 1.1, '#6a8a4a'); lawn(10, '#d8bc80', -60, 60); if (w === 'march') { setLayer(9, 0); rect(-40, -.02, 80, .05); X.fillStyle = col('#b89a6a'); X.fill(); } return; }
  if (w === 'forest') { ridge(900, '#3a5a4a', -20, 40, 0.004, 3.3, .3); lawn(400, '#3a5a3a');
    for (let i = 0; i < 14; i++) oak(80, -60 + i * 9 + rnd(i) * 4, 1.6 + rnd(i * 3) * .6, '#3a6a3a'); lawn(30, '#4a6a3a');
    for (const [x, z] of [[-4.5, 14], [5.2, 16], [-7.5, 22], [8, 24], [-2.4, 26], [2.8, 30]]) oak(z, x, 1.0 + rnd(x) * .3, '#3f7a3a'); lawn(8, '#5a7a40', -60, 60); return; }
  if (w === 'snow') { village(); return; }
  if (w === 'london') { street(); for (const x of [-2.6, 2.8]) { setLayer(12); lamp(x * 2, 12, NIGHT > .3 || GOLD > .3); } return; }
  if (w === 'party') { ridge(1800, '#2a3058', -30, 40, 0.0026, 5.3, .3); lawn(600, '#2a3048');
    setLayer(60); for (let i = 0; i < 14; i++) { const x = -40 + i * 6.2, h = 6 + rnd(i) * 9; rect(x - 2.6, -h, 5.2, h); fillInk(col(['#3a3a5a', '#4a3a5a', '#34405a'][i % 3]), 2, PLUM);
      for (let j = 0; j < 6; j++) { const wx = x - 1.8 + (j % 2) * 2.4, wy = -h + 1 + Math.floor(j / 2) * 2; if (wy > -.8) continue; rect(wx, wy, 1.2, 1.0); X.fillStyle = rnd(i * 9 + j) > .35 ? '#ffd27a' : col('#2a2a40'); X.fill(); } }
    lawn(20, '#3a4058'); lawn(6, '#4a4e64', -40, 40); return; }
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bm = B('months'), bk = B('consul'), bs = B('spain'), bj = B('jan'), bf = B('fail'), bc = B('caesar'), bd = B('middle'), bt = B('tax'), bx = B('payoff');
  const tZehnte = w('Zehnte'), tTrotz = w('Trotzdem'), tZwoelf = w('zwölfter'), tSchuld = w('Schuld'), tKrieg = w('Krieg', bh.s), tSpanien0 = w('Spanien', bh.s),
    tWeisst = w('Weißt'), tBei = w('Bei'), tRoemern = w('Römern'), tMaerz = w('März', bw.s), tDem = w('dem', bw.s), tKriegsgott = w('Kriegsgottes'), tMars = w('Mars'),
    tSep = w('September'), tSiebte = w('siebte'), tOkt = w('Oktober'), tAchte = w('achte'), tNov = w('November'), tNeunte = w('neunte'), tDez = w('Dezember', bm.s), tZehnte2 = w('zehnte', bm.s),
    tKonsuln = w('Konsuln'), tRoms = w('Roms'), tFeld = w('Feldherren'),
    t154 = w('154'), tErhoben = w('erhoben'), tKelt = w('Keltiberer'), tSpanien2 = w('Spanien', tKelt), tWeit = w('weit'), tWer = w('Wer'), tMaerz3 = w('März', tWer), tSpaet = w('spät'),
    tSenat = w('Senat'), tAmts = w('Amtsantritt'), t153 = w('153'), tErsten = w('ersten', bj.s), tJanuar = w('Januar', bj.s), tUnd = w('Und', bj.s), tJahresanf = w('Jahresanfang'),
    tWenig = w('wenig'), tDer = w('Der', bf.s), tHinter = w('Hinterhalt'), tSechs = w('sechstausend'), tStarben = w('starben'), tSpaeter = w('Später', bf.s), tEle = w('Kriegselefanten'), tDurch = w('durch', bf.s), tReihen = w('Reihen'),
    tHundert = w('hundert'), tJulius = w('Julius'), tCaesar = w('Cäsar'), tKalender = w('Kalenderreform'),
    tMittel = w('Mittelalter'), tWeihn = w('Weihnachten', bd.s), tMal2 = w('mal', w('Weihnachten', bd.s)), tMaerz4 = w('März', bd.s), tEngland = w('England'), t1752 = w('1752'), tDas = w('Das', bd.s), t282 = w('282'),
    tBrit = w('britische'), tSteuer = w('Steuerjahr'), tFuenften = w('fünften'), tApril = w('April'), tDas2 = w('das', w('April')), tAlte = w('alte', bt.s), tPlus = w('plus'), tElf = w('elf'), tVersch = w('verschwundene'),
    tSilv = w('Silvester'), tZehnten = w('zehnten', bx.s), tNur = w('Nur', bx.s), tRom = w('Rom', bx.s), t2100 = w('2100'), tSchneller = w('schneller'), tKrieg2 = w('Krieg', bx.s), tWollte = w('wollte');
  KICKS = [{ t: tZehnte, a: 9 }, { t: tZwoelf, a: 10 }, { t: tKrieg, a: 12 }, { t: tMaerz, a: 8 }, { t: tMars, a: 10 }, { t: tSiebte, a: 6 }, { t: tAchte, a: 6 }, { t: tNeunte, a: 6 }, { t: tZehnte2, a: 11 },
    { t: tKonsuln, a: 8 }, { t: tFeld, a: 9 }, { t: t154, a: 8 }, { t: tErhoben, a: 11 }, { t: tWeit, a: 8 }, { t: tSpaet, a: 12 }, { t: tSenat, a: 7 }, { t: tJanuar, a: 13 }, { t: tJahresanf, a: 10 },
    { t: tWenig, a: 8 }, { t: tHinter, a: 13 }, { t: tStarben, a: 10 }, { t: tEle, a: 12 }, { t: tReihen, a: 11 }, { t: tCaesar, a: 9 }, { t: tKalender, a: 8 }, { t: tWeihn, a: 8 }, { t: tMaerz4, a: 7 },
    { t: t1752, a: 10 }, { t: t282, a: 12 }, { t: tSteuer, a: 8 }, { t: tApril, a: 10 }, { t: tElf, a: 11 }, { t: tSilv, a: 9 }, { t: tZehnten, a: 12 }, { t: tSchneller, a: 10 }, { t: tKrieg2, a: 16 }];
  TREMORS = [{ a: tKrieg - .1, b: tKrieg + .8, amp: 1.8 }, { a: tErhoben - .1, b: tErhoben + .9, amp: 1.6 }, { a: tSpaet - .1, b: tSpaet + .6, amp: 1.4 }, { a: tHinter - .1, b: tHinter + .9, amp: 2.2 },
    { a: tEle - .1, b: tReihen + .9, amp: 2.6 }, { a: t282 - .1, b: t282 + .8, amp: 1.4 }, { a: tKrieg2 - .1, b: tKrieg2 + 1.2, amp: 2.4 }];
  DANGER = [tKrieg, tErhoben, tHinter, tEle];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .08 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .2 }), EVE = () => ({ gold: .3, night: .5 }), DUSK = () => ({ gold: .35, night: .3 }), HOT = () => ({ gold: .3 }), NIGHTL = () => ({ night: .85 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const MONTHS = ['MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ', 'JAN', 'FEB'];
  const MONTHS2 = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
  SHOTS = [
    // H1 Dezember heißt "der Zehnte"
    { s: 0, e: tTrotz - .05, light: EVE, cam: C(0, tTrotz, -10.2, -9.5, -2), fx: () => { sparkle(.55, -2.7, -2.25, tZehnte, .5, 7); },
      draw: t => { bgPass({ w: 'room' }); xmasTree(-1.3, -1.2, .95); bigCal(.5, -2.65, -2.25, 1.05, 'DEZEMBER', 'DECEM = ZEHN', gk(.1)); P(kind, { x: -.55, face: 1, pose: 'point', expr: t > tZehnte ? 'shock' : 'grin', z: -2.4 });
        L1(.1, 'DEZEMBER HEISST', .5); L2(t, tZehnte - .1, '„DER ZEHNTE“!', .66, '#ffe14d'); } },
    // H2 Trotzdem 12. Monat
    { s: tTrotz - .05, e: tSchuld - .05, light: EVE, cam: C(tTrotz, tSchuld, -9.9, -9.4, 2), fx: () => { qmarks(-.95, -2.55, -2.4, tZwoelf + .1, 3, .3); },
      draw: t => { bgPass({ w: 'room' }); monthStrip(.35, -2.55, -2.25, .9, t > tZwoelf - .1 ? 11 : -1, gk(tTrotz), MONTHS2); P(kind, { x: -.95, face: 1, pose: 'shock', expr: 'shock', z: -2.4 });
        L1(tTrotz, 'TROTZDEM IST ER', .5); L2(t, tZwoelf - .1, 'MONAT NR. 12?!', .6, '#ffe14d'); } },
    // H3 Schuld: Krieg in Spanien
    { s: tSchuld - .05, e: bw.s, light: HOT, cam: C(tSchuld, bw.s, -10.2, -9.5, -3), fx: () => { flash(tKrieg, .35, '255,60,60'); puff(0, -2.4, tKrieg, .25, -.2); },
      draw: t => { bgPass({ w: 'spain' }); const k = clamp((t - tSchuld) / 1.0, 0, 1);
        P(soldat, { x: -1.15 + k * .35, face: 1, pose: 'hold', expr: 'neutral', walk: t * 7, z: -2.65 }); P(soldat, { x: -.75 + k * .35, face: 1, pose: 'hold', expr: 'neutral', walk: t * 7 + 1, z: -2.45, seed: 18 });
        P(kelt, { x: 1.15 - k * .35, face: -1, pose: 'hold', expr: 'grin', walk: t * 7 + 2, z: -2.6 }); P(kelt, { x: .75 - k * .35, face: -1, pose: t > tKrieg ? 'cheer' : 'hold', item: t > tKrieg ? null : 'spear', expr: 'grin', z: -2.45, seed: 21, c: '#6a5a3a' });
        L1(tSchuld - .05, 'SCHULD IST', .54); L2(t, tKrieg - .1, 'EIN KRIEG IN SPANIEN!', .46, '#ff5a4a'); } },
    // W1 Weißt du warum – Rom
    { s: bw.s, e: tBei - .05, light: GOLDL, cam: C(bw.s, tBei, -10.0, -9.5, 2), fx: () => qmarks(0, -2.75, -2.4, tWeisst + .1, 3, .42),
      draw: t => { bgPass({ w: 'rome' }); P(senator, { x: -.8, face: 1, pose: 'shock', expr: 'shock' }); P(senator, { x: .85, face: -1, pose: 'hold', item: 'scroll', expr: 'smile', z: -2.45, seed: 12, hat: 'hair' });
        L1(tWeisst, 'WEISST DU, WARUM?', .5); } },
    // W2 Bei den Römern: Jahr begann im März
    { s: tBei - .05, e: tDem - .05, light: GOLDL, cam: C(tBei, tDem, -10.2, -9.5, -2), fx: () => sparkle(.65, -2.6, -2.25, tMaerz, .5, 7),
      draw: t => { bgPass({ w: 'rome' }); bigCal(.65, -2.6, -2.25, .95, 'MÄRZ', 'MONAT NR. 1', gk(tJahrStart()), '#3a8a5a'); P(senator, { x: -.75, face: 1, pose: 'point', expr: 'grin' });
        L1(tBei, 'BEI DEN RÖMERN', .52); L2(t, tMaerz - .1, 'JAHRESBEGINN: MÄRZ', .48, '#ffe14d'); } },
    // W3 Monat des Kriegsgottes Mars
    { s: tDem - .05, e: bm.s, light: () => ({ gold: .7 }), cam: C(tDem, bm.s, -9.9, -9.3, 2), fx: () => { flash(tMars, .25, '255,120,60'); sparkle(.55, -3.0, -2.6, tMars, .5, 7); },
      draw: t => { bgPass({ w: 'rome' }); label(.55, -.12, -2.6, 0, 'STATUE DES MARS', .16, '#ffffff');
        person(soldat({ x: .55, y: 0, z: -2.6, face: -1, pose: 'cheer', item: null, hat: 'galeaR', c: '#c8c0b0', belt: '#a89a80', skin: '#ddd6c8', expr: t > tMars ? 'grin' : 'neutral', h: 1.4 }));
        P(senator, { x: -.85, face: 1, pose: 'up', expr: 'grin', z: -2.3 });
        L1(tDem, 'MONAT DES KRIEGSGOTTES', .4); L2(t, tMars - .1, 'MARS!', .6, '#ff7a4a'); } },
    // M1 September 7, Oktober 8, November 9
    { s: bm.s, e: tDez - .05, light: GOLDL, cam: C(bm.s, tDez, -10.3, -9.6, -2, .1, .2), fx: () => {},
      draw: t => { bgPass({ w: 'curia' }); const sh = (t > tSep - .1 ? 1 : 0) + (t > tOkt - .1 ? 1 : 0) + (t > tNov - .1 ? 1 : 0), hl = (t > tSiebte - .1 ? 0 : -1) + (t > tAchte - .1 ? 1 : 0) + (t > tNeunte - .1 ? 1 : 0);
        tablet(.5, -2.5, -2.3, .82, [['SEPTEMBER', '7.'], ['OKTOBER', '8.'], ['NOVEMBER', '9.'], ['DEZEMBER', '10.']], sh, hl);
        P(senator, { x: -1.0, face: 1, pose: 'point', expr: 'grin' }); L1(bm.s, 'SEPTEM = SIEBEN', .48); } },
    // M2 Dezember der zehnte
    { s: tDez - .05, e: bk.s, light: GOLDL, cam: C(tDez, bk.s, -9.8, -9.3, 2, .2, .3), fx: () => { sparkle(.5, -3.1, -2.25, tZehnte2, .6, 8); },
      draw: t => { bgPass({ w: 'curia' }); tablet(.5, -2.5, -2.3, .82, [['SEPTEMBER', '7.'], ['OKTOBER', '8.'], ['NOVEMBER', '9.'], ['DEZEMBER', '10.']], 4, t > tZehnte2 - .1 ? 3 : -1);
        P(senator, { x: -1.0, face: 1, pose: 'cheer', expr: 'grin' }); L1(tDez, 'DECEM = ZEHN', .5); L2(t, tZehnte2 - .1, 'DEZEMBER = 10.', .56, '#ffe14d'); } },
    // K1 Im März neue Konsuln
    { s: bk.s, e: tRoms - .05, light: GOLDL, cam: C(bk.s, tRoms, -10.2, -9.5, -2), fx: () => { sparkle(0, -2.6, -2.4, tKonsuln, .5, 7); },
      draw: t => { bgPass({ w: 'rome' }); bigCal(0, -2.85, -2.2, .7, 'MÄRZ', 'AMTSANTRITT', gk(bk.s), '#3a8a5a');
        P(konsul, { x: -.75, face: 1, pose: 'wave', expr: 'grin', hat: 'grey' }); P(konsul, { x: .8, face: -1, pose: 'wave', expr: 'grin', hat: 'hair', seed: 14 });
        L1(bk.s, 'IM MÄRZ KOMMEN', .5); L2(t, tKonsuln - .1, 'NEUE KONSULN', .56, '#ffe14d'); } },
    // K2 Roms oberste Feldherren
    { s: tRoms - .05, e: bs.s, light: GOLDL, cam: C(tRoms, bs.s, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'march' }); P(soldat, { x: .55, face: 1, pose: 'hold', z: -2.9, seed: 61 }); P(soldat, { x: 1.25, face: 1, pose: 'hold', z: -2.95, seed: 62 });
        P(konsul, { x: -.45, face: 1, pose: t > tFeld ? 'cheer' : 'hold', item: t > tFeld ? null : 'spear', expr: 'grin', z: -2.5 });
        L1(tRoms, 'ROMS OBERSTE', .54); L2(t, tFeld - .1, 'FELDHERREN!', .66, '#ffe14d'); } },
    // S1 154 v. Chr. Aufstand der Keltiberer
    { s: bs.s, e: tSpanien2 - .05, light: DUSK, cam: C(bs.s, tSpanien2, -10.2, -9.4, -2), fx: () => { flash(tErhoben, .3, '255,60,60'); },
      draw: t => { bgPass({ w: 'spain' }); campfire(0, -2.2, 1.1); const up = t > tErhoben;
        P(kelt, { x: -.95, face: 1, pose: up ? 'cheer' : 'hold', item: up ? null : 'spear', expr: up ? 'grin' : 'neutral' }); P(kelt, { x: .95, face: -1, pose: 'hold', expr: up ? 'grin' : 'neutral', seed: 22, c: '#7a5a3a', must: null, hat: 'scarf' });
        P(kelt, { x: .3, face: -1, pose: up ? 'up' : 'idle', item: null, expr: 'grin', seed: 24, c: '#4a6a6a', z: -2.85 });
        L1(bs.s, '154 VOR CHRISTUS', .5); L2(t, tErhoben - .1, 'AUFSTAND IN SPANIEN!', .46, '#ff5a4a'); } },
    // S2 Spanien war weit weg
    { s: tSpanien2 - .05, e: tWer - .05, light: GOLDL, cam: C(tSpanien2, tWer, -9.9, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ w: 'curia' }); mapSheet(0, -2.55, -2.25, 1.1, gk(tSpanien2 - .05), clamp((t - tSpanien2) / 1.0, 0, 1)); P(senator, { x: -1.15, face: 1, pose: 'point', expr: t > tWeit ? 'worried' : 'neutral', z: -2.1 });
        L1(tSpanien2, 'SPANIEN WAR', .54); L2(t, tWeit - .1, 'WEIT WEG!', .7, '#ffe14d'); } },
    // S3 Wer erst im März aufbrach, kam zu spät
    { s: tWer - .05, e: bj.s, light: HOT, cam: C(tWer, bj.s, -10.0, -9.4, -2, -.3, .3), fx: () => { dust(-.9, -2.6, tWer); },
      draw: t => { bgPass({ w: 'march' }); bigCal(.75, -2.75, -2.2, .8, 'MÄRZ', 'AUFBRUCH', gk(tMaerz3 - .1), '#3a8a5a'); const mv = (t - tWer) * .35;
        P(soldat, { x: -1.0 + mv, face: 1, pose: 'hold', walk: t * 9, expr: t > tSpaet ? 'worried' : 'neutral', z: -2.75, seed: 63 }); P(konsul, { x: -.4 + mv, face: 1, pose: t > tSpaet ? 'shock' : 'hold', item: t > tSpaet ? null : 'spear', walk: t > tSpaet ? null : t * 9, expr: t > tSpaet ? 'shock' : 'neutral', z: -2.5 });
        if (t > tSpaet) sweat(-.2 + mv, -2.2, -2.5, tSpaet);
        L1(tWer, 'AUFBRUCH IM MÄRZ?', .5); L2(t, tSpaet - .15, 'ZU SPÄT!', .76, '#ff5a4a'); } },
    // J1 Senat legt Amtsantritt vor
    { s: bj.s, e: t153 - .05, light: GOLDL, cam: C(bj.s, t153, -10.2, -9.5, 2), fx: () => { sparkle(0, -2.6, -2.4, tAmts, .4, 6); },
      draw: t => { bgPass({ w: 'curia' }); P(senator, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin', z: -2.75, seed: 71, hat: 'hair' }); P(senator, { x: 1.15, face: -1, pose: 'cheer', expr: 'grin', z: -2.75, seed: 72 });
        P(senator, { x: 0, face: 1, pose: 'hold', item: 'scroll', expr: 'grin', z: -2.4, belt: '#b02a3a' });
        L1(bj.s, 'DER SENAT', .6); L2(t, tAmts - .1, 'AMTSANTRITT VORVERLEGT', .42, '#ffe14d'); } },
    // J2 ab 153 v. Chr. auf den 1. Januar
    { s: t153 - .05, e: tUnd - .05, light: GOLDL, cam: C(t153, tUnd, -10.0, -9.4, -2), fx: () => { flash(tJanuar, .25); sparkle(.45, -2.6, -2.25, tJanuar, .7, 8); },
      draw: t => { bgPass({ w: 'curia' }); const flip = t > tErsten - .15; bigCal(.45, -2.6, -2.25, 1.05, flip ? '1. JANUAR' : 'MÄRZ', flip ? 'NEU AB 153 V. CHR.' : 'ALT', flip ? gk(tErsten - .15) : 1, flip ? '#2f6fd0' : '#3a8a5a', flip ? .03 : -.03);
        P(senator, { x: -.9, face: 1, pose: flip ? 'point' : 'hold', item: flip ? null : 'scroll', expr: 'grin' });
        L1(t153, '153 VOR CHRISTUS', .5); L2(t, tErsten - .1, 'AB 1. JANUAR!', .64, '#8ad8ff'); } },
    // J3 Januar wird Jahresanfang
    { s: tUnd - .05, e: bf.s, light: GOLDL, cam: C(tUnd, bf.s, -10.2, -9.5, 2), fx: () => { sparkle(-.8, -2.6, -2.4, tJahresanf, .5, 7); sparkle(.9, -2.6, -2.4, tJahresanf + .2, .5, 7); },
      draw: t => { bgPass({ w: 'rome' }); monthStrip(0, -2.75, -2.2, .75, t > tJahresanf - .1 ? 0 : -1, gk(tUnd), MONTHS2);
        P(senator, { x: -.95, face: 1, pose: 'cheer', expr: 'grin', z: -2.5 }); P(konsul, { x: .95, face: -1, pose: 'cheer', expr: 'grin', z: -2.5, hat: 'hair' });
        L1(tUnd, 'DER JANUAR WIRD', .5); L2(t, tJahresanf - .1, 'JAHRESANFANG!', .6, '#ffe14d'); } },
    // F1 Gebracht hat es wenig
    { s: bf.s, e: tDer - .05, light: DUSK, cam: C(bf.s, tDer, -9.9, -9.4, -2), fx: () => {},
      draw: t => { bgPass({ w: 'march' }); P(konsul, { x: -.2, face: 1, pose: 'idle', expr: 'worried' }); P(soldat, { x: .75, face: -1, pose: 'hold', expr: 'worried', seed: 64, z: -2.75 });
        L1(bf.s, 'GEBRACHT HAT ES', .5); L2(t, tWenig - .1, 'WENIG!', .8, '#ff5a4a'); } },
    // F2 Hinterhalt
    { s: tDer - .05, e: tSpaeter - .05, light: () => ({ gold: .2, night: .4 }), cam: C(tDer, tSpaeter, -10.2, -9.4, 3), fx: () => { flash(tHinter, .35, '255,60,60'); puff(-1.2, -2.8, tHinter - .1, .3, -.2); puff(1.2, -2.8, tHinter, .3, -.2); },
      draw: t => { bgPass({ w: 'forest' }); const pop = clamp((t - tHinter + .2) / .4, 0, 1);
        P(kelt, { x: -1.2 + pop * .15, face: 1, pose: 'cheer', item: null, jump: -Math.sin(pop * PI) * .5, expr: 'grin', z: -2.9, seed: 25 }); P(kelt, { x: 1.2 - pop * .15, face: -1, pose: 'hold', jump: -Math.sin(pop * PI) * .5, expr: 'grin', z: -2.9, seed: 26, c: '#6a5a3a' });
        P(soldat, { x: -.35, face: 1, pose: t > tHinter ? 'shock' : 'hold', item: t > tHinter ? null : 'shield', expr: t > tHinter ? 'shock' : 'neutral', z: -2.4, walk: t > tHinter ? null : t * 7 });
        P(konsul, { x: .4, face: -1, pose: t > tHinter ? 'shock' : 'hold', item: null, expr: t > tHinter ? 'shock' : 'neutral', z: -2.45, walk: t > tHinter ? null : t * 7 + 1 });
        L1(tDer, 'HINTERHALT!', .62); L2(t, tSechs - .1, 'RUND 6.000 RÖMER TOT', .44, '#ff5a4a'); } },
    // F3 Elefanten gehen durch
    { s: tSpaeter - .05, e: bc.s, light: HOT, cam: C(tSpaeter, bc.s, -10.3, -9.6, -3), fx: () => { dust(0, -2.5, tEle); },
      draw: t => { bgPass({ w: 'spain' }); const run = t > tEle - .1; const ex = run ? -2.4 + (t - tEle + .1) * 1.6 : -2.4;
        elephant(ex, -2.75, .8, 1, { mad: run, speed: run ? 16 : 6, trunkUp: run, blanket: true });
        const jp = (x0) => { const u = clamp((ex + 1.1 - x0) / 1.4, 0, 1); return -Math.sin(u * PI) * .55; };
        P(soldat, { x: -.75, face: 1, pose: run ? 'shock' : 'hold', item: run ? null : 'shield', expr: run ? 'shock' : 'grin', jump: jp(-.75), z: -2.3 });
        P(soldat, { x: .7, face: -1, pose: run ? 'up' : 'hold', item: run ? null : 'shield', expr: run ? 'shock' : 'grin', jump: jp(.7), z: -2.35, seed: 65 });
        L1(tSpaeter, 'DANN: KRIEGSELEFANTEN', .42); L2(t, tDurch - .1, 'IN DIE EIGENEN REIHEN!', .42, '#ff5a4a'); } },
    // C1 gut 100 Jahre später
    { s: bc.s, e: tJulius - .05, light: GOLDL, cam: C(bc.s, tJulius, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'rome' }); P(senator, { x: -.8, face: 1, pose: 'idle', expr: 'smile', hat: 'hair', seed: 73 }); P(senator, { x: .8, face: -1, pose: 'hold', item: 'scroll', expr: 'smile', seed: 74 });
        L1(bc.s, 'GUT 100 JAHRE', .54); L2(t, tHundert + .4, 'SPÄTER…', .6, '#ffe14d'); } },
    // C2 Cäsar behält den 1. Januar
    { s: tJulius - .05, e: bd.s, light: GOLDL, cam: C(tJulius, bd.s, -10.0, -9.4, -2), fx: () => { sparkle(.55, -2.7, -2.25, tKalender, .6, 8); },
      draw: t => { bgPass({ w: 'rome' }); bigCal(.6, -2.7, -2.25, .95, '1. JANUAR', 'BLEIBT!', gk(tJulius), '#2f6fd0'); P(caesarF, { x: -.75, face: 1, pose: t > tKalender ? 'cheer' : 'point', expr: 'grin' });
        L1(tJulius, 'JULIUS CÄSAR', .54); L2(t, tKalender - .1, 'KALENDERREFORM', .54, '#ffe14d'); } },
    // D1 Mittelalter: Weihnachten oder März
    { s: bd.s, e: tEngland - .05, light: DUSK, cam: C(bd.s, tEngland, -10.2, -9.5, 2), fx: () => { snowfall(70); if (T > tMal2) sparkle(0, -2.7, -2.3, tMaerz4, .5, 6); },
      draw: t => { bgPass({ w: 'snow' }); xmasTree(.2, -2.0, .8); P(bauer, { x: -.95, face: 1, pose: 'cheer', expr: 'grin' }); P(baeuerin, { x: 1.05, face: -1, pose: t > tMal2 ? 'shock' : 'cheer', expr: t > tMal2 ? 'shock' : 'grin' });
        L1(bd.s, 'IM MITTELALTER: NEUJAHR', .4); L2(t, tWeihn - .1, t < tMal2 - .1 ? 'ZU WEIHNACHTEN…' : '…ODER IM MÄRZ?!', .5, t < tMal2 - .1 ? '#ffe14d' : '#8aff8a'); } },
    // D2 England erst 1752
    { s: tEngland - .05, e: tDas - .05, light: DAY, cam: C(tEngland, tDas, -10.0, -9.4, -2), fx: () => { sparkle(.5, -2.7, -2.25, t1752, .5, 7); },
      draw: t => { bgPass({ w: 'london' }); bigCal(.55, -2.7, -2.25, .95, '1752', 'ENDLICH 1. JANUAR', gk(t1752 - .2), '#2a3a6a'); P(gentleman, { x: -.75, face: 1, pose: 'point', expr: 'neutral' });
        L1(tEngland, 'ENGLAND WECHSELT', .5); L2(t, t1752 - .1, 'ERST 1752!', .66, '#ffe14d'); } },
    // D3 1751: nur 282 Tage
    { s: tDas - .05, e: bt.s, light: DAY, cam: C(tDas, bt.s, -9.9, -9.3, 3), fx: () => { flash(t282, .25); },
      draw: t => { bgPass({ w: 'london' }); const n = Math.round(lerp(365, 282, clamp((t - tDas) / (t282 - tDas + .3), 0, 1)));
        bigCal(.5, -2.7, -2.25, .95, String(n), '1751 – TAGE', 1, '#c8282e'); for (let i = 0; i < 5; i++) { const u = ((t - tDas) * .9 + i / 5) % 1; if (t < tDas) continue; setLayer(-2.3, 0); X.save(); X.translate(1.0 + u * .8, -2.9 + u * 1.5); X.rotate(u * 4 + i); rect(-.15, -.15, .3, .3); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); }
        P(gentleman, { x: -.8, face: 1, pose: t > t282 ? 'shock' : 'idle', expr: t > t282 ? 'shock' : 'neutral' });
        L1(tDas, 'DAS JAHR DAVOR:', .52); L2(t, t282 - .1, 'NUR 282 TAGE!', .6, '#ff5a4a'); } },
    // T1 britisches Steuerjahr endet 5. April
    { s: bt.s, e: tDas2 - .05, light: ROOM, cam: C(bt.s, tDas2, -10.2, -9.5, -2), fx: () => { sparkle(.55, -2.65, -2.25, tApril, .5, 7); },
      draw: t => { bgPass({ w: 'office' }); bigCal(.55, -2.65, -2.25, .95, '5. APRIL', 'STEUERJAHR-ENDE', gk(tFuenften - .2), '#2a3a6a'); P(clerk, { x: -.8, face: 1, pose: 'hold', expr: 'neutral' });
        L1(bt.s, 'BRITISCHES STEUERJAHR', .42); L2(t, tFuenften - .1, 'BIS HEUTE: 5. APRIL', .5, '#ffe14d'); } },
    // T2 altes Neujahr + 11 Tage
    { s: tDas2 - .05, e: bx.s, light: ROOM, cam: C(tDas2, bx.s, -10.0, -9.4, 2), fx: () => { sparkle(0, -2.6, -2.25, tElf, .6, 8); },
      draw: t => { bgPass({ w: 'office' }); bigCal(-.55, -2.7, -2.25, .62, '25. MÄRZ', 'ALTES NEUJAHR', gk(tAlte - .1), '#3a8a5a'); if (t > tPlus - .1) { label(.05, -2.6, -2.25, tPlus - .1, '+11', .4, '#ffe14d'); }
        if (t > tElf + .2) bigCal(.68, -2.7, -2.25, .62, '5. APRIL', '= STEUERJAHR', gk(tElf + .2), '#2a3a6a', .03);
        P(clerk, { x: -.3, face: 1, pose: t > tElf ? 'cheer' : 'hold', item: t > tElf ? null : 'clip', expr: 'grin', z: -2.0 });
        L1(tDas2, 'ALTES NEUJAHR', .5); L2(t, tElf - .1, '+ 11 VERSCHWUNDENE TAGE', .4, '#ffe14d'); } },
    // P1 Silvester im zehnten Monat
    { s: bx.s, e: tNur - .05, light: NIGHTL, cam: C(bx.s, tNur, -10.2, -9.5, -2), fx: () => { fireworks(bx.s - .3, 6); },
      draw: t => { bgPass({ w: 'party' }); bigCal(0, -2.95, -2.2, .62, 'DEZEMBER', '„DER ZEHNTE“', gk(tZehnten - .2), '#c8282e');
        P(vater, { x: -.9, face: 1, pose: 'cheer', item: null, hat: 'party', expr: 'grin' }); P(mutter, { x: .95, face: -1, pose: 'hold', item: 'glass', expr: 'grin' }); P(kind, { x: .1, face: 1, pose: 'hold', item: 'sparkler', expr: 'grin', z: -2.35, jump: -.08 * Math.abs(Math.sin(t * 6)) });
        L1(bx.s, 'WIR FEIERN SILVESTER', .44); L2(t, tZehnten - .1, 'IM ZEHNTEN MONAT!', .52, '#ffe14d'); } },
    // P2 Pointe: weil Rom schneller in den Krieg wollte
    { s: tNur - .05, e: 999, light: NIGHTL, cam: C(tNur, tNur + 5, -10.0, -9.4, 2), fx: () => { fireworks(tNur - 1, 5); flash(tKrieg2, .3); if (T > tWollte + .3) qmarks(-.9, -2.35, -2.5, tWollte + .3, 3, .25); },
      draw: t => { bgPass({ w: 'party' }); const k = clamp((t - tRom + .2) / 2.4, 0, 1);
        P(vater, { x: -.9, face: 1, pose: t > tKrieg2 ? 'shock' : 'cheer', hat: 'party', expr: t > tKrieg2 ? 'shock' : 'grin' }); P(mutter, { x: -1.4, face: 1, pose: 'hold', item: 'glass', expr: t > tKrieg2 ? 'shock' : 'grin', z: -2.75 });
        P(konsul, { x: 1.6 - k * 1.7, face: -1, pose: 'hold', item: 'spear', walk: t * 10, expr: 'grin', z: -2.35 });
        L1(tNur, t < t2100 + .6 ? 'NUR WEIL ROM' : 'VOR ÜBER 2100 JAHREN', .46); L2(t, tSchneller - .1, 'SCHNELLER IN DEN KRIEG WOLLTE', .34, '#ff5a4a'); } },
  ];
  function tJahrStart() { return tMaerz - .2; }
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}

build();
window.render = render;
