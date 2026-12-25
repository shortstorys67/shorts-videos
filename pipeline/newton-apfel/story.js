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
// Isaac Newton: Weihnachtsbaby, Pest-Ferien, Apfel. Historische Figur (gest. 1727) als generische Bohnenkopf-Figur,
// keine realen lebenden Personen, keine Marken/Logos.
// ---------- hats ----------
const _hatNW = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  const longHair = (c) => { X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .36 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .5 * hw, top + .15 * HH); X.quadraticCurveTo(s * .66 * hw, top + .6 * HH, s * .5 * hw, top + .98 * HH); X.lineTo(s * .38 * hw, top + .9 * HH); X.quadraticCurveTo(s * .46 * hw, top + .5 * HH, s * .4 * hw, top + .2 * HH); X.closePath(); X.fill(); X.stroke(); } };
  if (t === 'newton') { longHair('#6a4a2e'); X.restore(); return; }
  if (t === 'wig') { longHair('#f2f0ec'); for (const s of [-1, 1]) for (const k of [0, 1, 2]) { ell(s * .55 * hw, top + (.35 + k * .22) * HH, .09 * hw, .08 * HH); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'wigb') { longHair('#8a6a46'); for (const s of [-1, 1]) for (const k of [0, 1]) { ell(s * .55 * hw, top + (.4 + k * .24) * HH, .09 * hw, .08 * HH); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'coif') { X.beginPath(); X.ellipse(0, top + .22 * HH, .56 * hw, .44 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#f6f2ea', 0, 0); X.fill(); X.stroke();
    rect(-.56 * hw, top + .2 * HH, 1.12 * hw, .07 * HH); X.fillStyle = col('#e2dccf', 0, 0); X.fill(); X.restore(); return; }
  X.restore(); return _hatNW(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemNW = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'baby') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; babyAt(cx, cy, .5); return; }
  if (t === 'apple') { appleAt(r[0], r[1] - .06, .07); return; }
  if (t === 'quill') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .2, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#f6f2ea'; X.fill(); X.stroke(); return; }
  if (t === 'cup') { rect(r[0] - .05, r[1] - .1, .1, .09); X.fillStyle = '#f6f2ea'; X.fill(); X.stroke(); return; }
  if (t === 'bookh') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .06; rect(cx - .17, cy - .12, .34, .22); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.stroke(); return; }
  if (t === 'bag') { rect(r[0] - .1, r[1], .2, .22); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.stroke(); return; }
  return _itemNW(t, hands, h, p);
};
// ---------- Figuren ----------
const newton = o => Object.assign({ c: '#3a3446', hat: 'newton', belt: null, shoe: '#1e1a20', seed: 601, h: 1.72, expr: 'neutral' }, o);
const oldNewton = o => Object.assign({ c: '#5a2a3a', hat: 'wig', belt: null, shoe: '#1e1a20', seed: 603, h: 1.68, expr: 'smile' }, o);
const friend = o => Object.assign({ c: '#2a4a6a', hat: 'wigb', belt: null, shoe: '#1e1a20', seed: 605, h: 1.74, expr: 'grin' }, o);
const mother = o => Object.assign({ c: '#5a6a3a', hat: 'coif', belt: '#3a2a1e', shoe: '#2a1e18', seed: 607, h: 1.62, expr: 'smile' }, o);
const midwife = o => Object.assign({ c: '#7a4a5a', hat: 'coif', belt: null, shoe: '#2a1e18', seed: 609, h: 1.56, expr: 'worried' }, o);
const student = o => Object.assign({ c: '#26222e', hat: 'hair', belt: null, shoe: '#1e1a20', seed: 611, h: 1.74, expr: 'worried' }, o);
const towns = o => Object.assign({ c: '#7a6a4a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e18', seed: 613, h: 1.76, expr: 'shock' }, o);
const histo = o => Object.assign({ c: '#f2f2f4', hat: 'hair', must: '#d8d4dc', belt: null, shoe: '#2a2230', seed: 615, h: 1.76, expr: 'neutral' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function babyAt(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .05;
  X.beginPath(); X.ellipse(0, .1, .3, .2, 0, 0, 2 * PI); X.fillStyle = '#f2ecde'; X.fill(); X.stroke();
  ell(-.22, -.02, .17, .16); X.fillStyle = '#fdf3ea'; X.fill(); X.stroke(); for (const dx of [-.27, -.17]) { ell(dx, -.04, .015, .02); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(-.22, .03, .04, .2, PI - .2); X.lineWidth = .025; X.stroke(); X.restore(); }
function appleAt(x, y, r, c = '#d83a2a') { X.save(); X.strokeStyle = PLUM; X.lineWidth = Math.max(.012, r * .18);
  X.beginPath(); X.moveTo(x, y - r * .1); X.bezierCurveTo(x - r * 1.3, y - r * 1.2, x - r * 1.3, y + r * 1.1, x, y + r * .9); X.bezierCurveTo(x + r * 1.3, y + r * 1.1, x + r * 1.3, y - r * 1.2, x, y - r * .1); X.fillStyle = c; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(x, y - r * .1); X.lineTo(x + r * .15, y - r * .7); X.stroke(); X.beginPath(); X.ellipse(x + r * .45, y - r * .6, r * .32, r * .14, -.5, 0, 2 * PI); X.fillStyle = '#4a9a3a'; X.fill(); X.stroke();
  ell(x - r * .4, y + r * .05, r * .14, r * .22, .3); X.fillStyle = 'rgba(255,255,255,.55)'; X.fill(); X.restore(); }
function apple(x, y, z, r, c) { setLayer(z, 0); appleAt(x, y, r, c); }
function appleTree(x, z, s = 1, apples = true, old = false) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.moveTo(-.22, 0); X.quadraticCurveTo(-.1, -1.0, old ? -.5 : -.15, -1.9); X.lineTo(old ? -.2 : .15, -1.9); X.quadraticCurveTo(.1, -1.0, .24, 0); X.closePath(); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke();
  if (old) { X.beginPath(); X.moveTo(-.1, -1.2); X.quadraticCurveTo(.5, -1.5, .9, -1.4); X.lineWidth = .14; X.strokeStyle = col('#6a4a30', 0, 0); X.stroke(); }
  for (const [cx, cy, r, c] of [[-.7, -2.3, .7, '#3a7a3a'], [.6, -2.4, .75, '#3a7a3a'], [0, -2.9, .85, '#46884a'], [-.3, -2.1, .6, '#4a904e'], [.4, -2.0, .55, '#4a904e']]) { ell(cx, cy, r, r * .85); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  if (apples) for (let i = 0; i < 9; i++) appleAt(-.9 + rnd(i * 3 + 1) * 1.8, -2.0 - rnd(i * 7 + 2) * 1.2, .09, i % 3 ? '#d83a2a' : '#8ac83a');
  X.restore(); }
function jug(x, y, z, s, k = 1, baby = true) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.ellipse(.5, -.55, .16, .26, 0, -PI / 2, PI / 2); X.lineWidth = .08; X.strokeStyle = col('#8a5a32', 0, 0); X.stroke(); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.moveTo(-.38, -1.0); X.lineTo(.38, -1.0); X.quadraticCurveTo(.62, -.4, .4, 0); X.lineTo(-.4, 0); X.quadraticCurveTo(-.62, -.4, -.38, -1.0); X.closePath(); X.fillStyle = col('#b8743e', 0, 0); X.fill(); X.stroke();
  rect(-.42, -1.06, .84, .1); X.fillStyle = col('#9a5a2e', 0, 0); X.fill(); X.stroke();
  if (baby) { ell(0, -1.12, .24, .22); X.fillStyle = '#fdf3ea'; X.fill(); X.stroke(); for (const dx of [-.08, .08]) { ell(dx, -1.15, .022, .03); X.fillStyle = PLUM; X.fill(); } X.beginPath(); X.arc(0, -1.06, .06, .2, PI - .2); X.lineWidth = .025; X.stroke();
    ell(0, -1.03, .3, .08); X.fillStyle = '#f2ecde'; X.fill(); X.lineWidth = .03; X.stroke(); }
  X.restore(); }
function cradle(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035; const rk = Math.sin(T * 2) * .05; X.rotate(rk);
  X.beginPath(); X.moveTo(-.6, -.7); X.lineTo(.6, -.7); X.lineTo(.5, -.2); X.lineTo(-.5, -.2); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.arc(0, -.05, .7, PI * 1.15, PI * 1.85); X.lineWidth = .07; X.stroke(); babyAt(.05, -.82, .7); X.restore(); }
function candle(x, y, z, s = 1) { setLayer(z, 0); lightPool(x, y - .3 * s, z, .9 * s, '255,190,90', .45); setLayer(z, 0); rect(x - .05 * s, y - .3 * s, .1 * s, .3 * s); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.beginPath(); X.moveTo(x, y - .3 * s); X.quadraticCurveTo(x + .05 * s + Math.sin(T * 13) * .01, y - .38 * s, x, y - .48 * s); X.quadraticCurveTo(x - .05 * s, y - .38 * s, x, y - .3 * s); X.fillStyle = '#ffb030'; X.fill(); }
function redCross(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.lineCap = 'round';
  X.beginPath(); X.moveTo(0, -.45); X.lineTo(0, .45); X.moveTo(-.33, -.1); X.lineTo(.33, -.1); X.strokeStyle = PLUM; X.lineWidth = .2; X.stroke(); X.strokeStyle = '#d0202a'; X.lineWidth = .13; X.stroke(); X.restore(); }
function college() { sky(); ridge(1800, '#6f8aa8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#7fae5a');
  setLayer(30); const c1 = '#cdbb94', c2 = '#b8a47c';
  rect(-12, -9, 24, 9); fillInk(col(c1), 2.6, PLUM);
  for (const tx of [-12.5, 12.5]) { rect(tx - 2, -14, 4, 14); fillInk(col(c2), 2.6, PLUM); for (let i = 0; i < 4; i++) { rect(tx - 2 + i * 1.1, -14.8, .6, .8); fillInk(col(c2), 2, PLUM); } }
  for (let i = 0; i < 7; i++) { const wx = -9 + i * 3; X.beginPath(); X.moveTo(wx - .7, -2.5); X.lineTo(wx - .7, -6); X.quadraticCurveTo(wx, -7.4, wx + .7, -6); X.lineTo(wx + .7, -2.5); X.closePath(); X.fillStyle = col('#3a4a6a'); X.fill(); ink(2, PLUM); }
  for (let i = 0; i < 12; i++) { rect(-12 + i * 2.05, -9.8, 1.1, .8); fillInk(col(c1), 2, PLUM); }
  lawn(30, '#86b660'); }
function gate(x, z, closed = 1) { setLayer(z, 0); for (const dx of [-1.6, 1.6]) { rect(x + dx - .25, -3.0, .5, 3.0); fillInk(col('#b8a47c', 0, 0), 2.6, PLUM); ell(x + dx, -3.1, .3, .2); X.fillStyle = col('#a8946c', 0, 0); X.fill(); ink(2, PLUM); }
  if (closed > 0) { X.save(); X.globalAlpha = closed; for (let i = 0; i < 9; i++) { rect(x - 1.35 + i * .33, -2.4, .06, 2.4); X.fillStyle = '#2a2630'; X.fill(); } rect(x - 1.35, -2.4, 2.7, .08); X.fill(); rect(x - 1.35, -1.2, 2.7, .08); X.fill(); X.restore(); } }
function manor(o = {}) { sky(); ridge(4200, '#6f8f6a', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#86a870', -60, 60, 0.0026, 5.3, .3); lawn(600, '#8ab85a');
  setLayer(40); const c = '#b8ac94';
  rect(-8, -6, 16, 6); fillInk(col(c), 2.6, PLUM);
  X.beginPath(); X.moveTo(-8.6, -6); X.lineTo(-6, -9.4); X.lineTo(6, -9.4); X.lineTo(8.6, -6); X.closePath(); fillInk(col('#7a5a4a'), 2.6, PLUM);
  for (const cx of [-5.5, 5.5]) { rect(cx - .5, -10.6, 1, 1.6); fillInk(col('#a89c84'), 2.2, PLUM); }
  for (const [wx, wy] of [[-5, -4.6], [-1.7, -4.6], [1.7, -4.6], [5, -4.6], [-5, -2.0], [5, -2.0]]) { rect(wx - .7, wy, 1.4, 1.5); X.fillStyle = NIGHT > .4 ? '#ffd27a' : col('#4a5a7a'); X.fill(); ink(2, PLUM); }
  rect(-.8, -2.6, 1.6, 2.6); fillInk(col('#5a3a26'), 2.2, PLUM);
  for (let i = 0; i < 10; i++) { const tx = -26 + i * 5.6 + (i > 4 ? 18 : 0); if (Math.abs(tx) < 10) continue; setLayer(36); appleTreeFar(tx, 1.6 + rnd(i) * .6); }
  lawn(14, '#94c062', -80, 80); }
function appleTreeFar(x, s) { rect(x - .2 * s, -2 * s, .4 * s, 2 * s); X.fillStyle = col('#6a4a30'); X.fill(); ell(x, -2.6 * s, 1.3 * s, 1.1 * s); X.fillStyle = col('#4a884a'); X.fill(); ink(2, PLUM); }
function plagueStreet() { sky(); ridge(1800, '#4a4a6a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#6a6a5a');
  const cols = ['#9a6a52', '#a48a64', '#7a6a6a', '#8a7a52', '#6a7a8a']; setLayer(40);
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3;
    rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 3.3, -h); X.lineTo(x, -h - 2.6); X.lineTo(x + 3.3, -h); X.closePath(); fillInk(col('#4a4058'), 2.4, PLUM);
    for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6]]) { rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = col('#2a2840'); X.fill(); ink(2.4, PLUM); }
    rect(x - 1, -3.2, 2, 3.2); fillInk(col('#4a3222'), 2.2, PLUM); }
  lawn(30, '#7a7a68'); }
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards('#6a4630', '#523522'); }
function sofa(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.roundRect(-1.4, -1.25, 2.8, .7, .2); X.fillStyle = '#7a4a6a'; X.fill(); X.stroke(); X.beginPath(); X.roundRect(-1.5, -.65, 3.0, .5, .15); X.fillStyle = '#8a5a7a'; X.fill(); X.stroke();
  for (const dx of [-1.5, 1.2]) { X.beginPath(); X.roundRect(dx, -.95, .3, .8, .12); X.fillStyle = '#6a3a5a'; X.fill(); X.stroke(); } X.restore(); }
function moonDisc(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '200,215,255', .45 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = '#f4f0d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const [cx, cy, cr] of [[-.3, -.2, .18], [.25, .1, .14], [-.05, .35, .1]]) { ell(cx * r, cy * r, cr * r, cr * r); X.fillStyle = '#d8d2b4'; X.fill(); }
  for (const dx of [-.28, .28]) { ell(dx * r, -.05 * r, .06 * r, .1 * r); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(0, .15 * r, .25 * r, .2, PI - .2); X.lineWidth = .03; X.stroke(); X.restore(); }
function prism(x, y, z, s, k = 1, beam = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  if (beam > 0) { X.globalAlpha = beam; X.beginPath(); X.moveTo(-2.2, -.32); X.lineTo(-.15, -.05); X.lineTo(-.15, .05); X.lineTo(-2.2, -.22); X.closePath(); X.fillStyle = 'rgba(255,255,240,.95)'; X.fill();
    const cs = ['#ff3a3a', '#ff9a2a', '#ffe23a', '#4ad04a', '#3a8aff', '#5a4ad8', '#a04ad8'], L = 1.6 * k;
    cs.forEach((c, i) => { X.beginPath(); X.moveTo(.12, -.02 + i * .012); X.lineTo(.12 + L, .05 + i * .13 * k); X.lineTo(.12 + L, .05 + (i + 1) * .13 * k); X.lineTo(.12, -.02 + (i + 1) * .012); X.closePath(); X.fillStyle = c; X.fill(); });
    X.globalAlpha = 1; }
  X.beginPath(); X.moveTo(0, -.42); X.lineTo(.36, .22); X.lineTo(-.36, .22); X.closePath(); X.fillStyle = 'rgba(200,230,255,.75)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); X.restore(); }
function formulaSheets(x, y, z, k, t0) { const sy = ['ẋ', '∫', 'dx', 'ẏ', '∞', 'x²', '+', '='];
  for (let i = 0; i < 6; i++) { const u = clamp((T - t0 - i * .18) / .5, 0, 1); if (u <= 0) continue; const px = x + (i - 2.5) * .55, py = y - Math.sin(i * 2) * .25 - Math.sin(T * 1.5 + i) * .05;
    sheet(px, py, z, .5, .62, eob(u) * k, (w, h) => { txtC(sy[i % 8], 0, -.04, .2); txtC(sy[(i + 3) % 8], 0, .2, .14, '#3a5ab0'); }); } }
function arrowDown(x, y0, y1, z, k = 1) { if (k <= 0) return; setLayer(z, 0); const y = lerp(y0, y1, k); X.beginPath(); X.moveTo(x, y0); X.lineTo(x, y); X.strokeStyle = PLUM; X.lineWidth = .11; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(x - .14, y - .16); X.lineTo(x, y + .02); X.lineTo(x + .14, y - .16); X.strokeStyle = PLUM; X.lineWidth = .11; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke(); }
function dashedPull(x0, y0, x1, y1, z, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.setLineDash([.12, .09]); X.lineDashOffset = -T * .5; X.beginPath(); X.moveTo(x0, y0); X.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); X.restore(); }
function teaTable(x, z) { deskT(x, z, 1.4); setLayer(z, 0); for (const dx of [-.35, .3]) { rect(x + dx - .09, -1.06, .18, .14); X.fillStyle = '#f6f2ea'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  for (let i = 0; i < 2; i++) { const u = (T * .5 + i * .5 + dx) % 1; ell(x + dx + Math.sin(u * 6) * .04, -1.12 - u * .35, .04 + u * .04, .03 + u * .03); X.fillStyle = `rgba(255,255,255,${.6 * (1 - u)})`; X.fill(); } }
  rect(x - .05, -1.16, .2, .24); X.fillStyle = '#e8e0f0'; X.fill(); X.stroke(); }
function fence(x0, x1, z) { setLayer(z, 0); for (let x = x0; x <= x1; x += .4) { rect(x - .04, -.7, .08, .7); X.fillStyle = col('#e8dcc0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } rect(x0, -.55, x1 - x0, .06); X.fill(); X.stroke(); rect(x0, -.25, x1 - x0, .06); X.fill(); X.stroke(); }
function bauble(x, y, z, r, c = '#d8322e') { setLayer(z, 0); ell(x, y, r, r); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); rect(x - r * .3, y - r * 1.25, r * .6, r * .3); X.fillStyle = '#e8c860'; X.fill(); X.stroke(); ell(x - r * .35, y - r * .3, r * .2, r * .3, .4); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); }
function stars(n = 40) { X.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const a = .4 + .6 * Math.abs(Math.sin(T * 2 + i)); X.fillStyle = `rgba(255,250,220,${a * NIGHT})`; X.fillRect(rnd(i * 3) * W, rnd(i * 5) * H * .45, 4, 4); } }
// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'birth') { stoneRoom({ wall: '#8a7a62', wall2: '#74664e', sky: '#141a40' }); setLayer(8, 0); for (let i = 0; i < 5; i++) star(1.9 + rnd(i) * 1.0, -3.2 + rnd(i * 3) * .9, 8, .06, 1); return; }
  if (w === 'xmas') { stoneRoom({ wall: '#8a7a62', wall2: '#74664e', sky: '#141a40' }); setLayer(8, 0); for (let i = 0; i < 8; i++) { ell(-3.4 + i * .5, -3.6 + Math.sin(i) * .1, .12, .06); X.fillStyle = col('#3a7a3a'); X.fill(); ell(-3.4 + i * .5, -3.55, .04, .04); X.fillStyle = '#d02a2a'; X.fill(); } return; }
  if (w === 'college') { college(); return; }
  if (w === 'plague') { plagueStreet(); stars(30); return; }
  if (w === 'study') { stoneRoom({ wall: '#a8987a', wall2: '#8a7a60' }); setLayer(8, 0); rect(-3.4, -3.1, 1.6, .08); X.fillStyle = col('#5a3a22'); X.fill(); for (let i = 0; i < 4; i++) { rect(-3.3 + i * .35, -3.5, .22, .4); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#a86a3a'][i]); X.fill(); ink(1.6, PLUM); } return; }
  if (w === 'dark') { stoneRoom({ wall: '#4a4054', wall2: '#3a3244', win: false }); setLayer(8, 0); rect(-3.0, -2.7, .4, .4); X.fillStyle = '#fffbe0'; X.fill(); ink(2, PLUM); return; }
  if (w === 'manor') { manor(); stars(40); return; }
  if (w === 'library') { stoneRoom({ wall: '#6a5a48', wall2: '#5a4a3a', win: false }); setLayer(8, 0); for (let r = 0; r < 3; r++) { rect(-4, -1.2 - r * 1.1, 8, .08); X.fillStyle = col('#4a3020'); X.fill(); for (let i = 0; i < 22; i++) { rect(-3.9 + i * .36, -2.1 - r * 1.1 + rnd(i + r * 30) * .2, .26, .9 - rnd(i + r * 30) * .2); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#a86a3a', '#6a4a7a'][(i + r) % 5]); X.fill(); ink(1.4, PLUM); } } return; }
  if (w === 'modern') { modernRoom(); setLayer(8, 0); for (let i = 0; i < 10; i++) { ell(-3.8 + i * .85, -3.4 + Math.sin(i * 1.3) * .1, .06, .06); X.fillStyle = ['#ffd84a', '#ff9a6a', '#ffe9a0'][(i + Math.floor(T * 2)) % 3]; X.fill(); } return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bc = B('cal'), bw = B('why'), bh = B('home'), ba = B('apple'), bm = B('myth'), bwa = B('wait'), bp = B('payoff');
  const t384 = w('384'), tBaby = w('Baby'), tWinzig = w('winzig'), tKrug = w('Krug'), tNiemand = w('Niemand'), tUeberl = w('überlebt'), tSein = w('Sein'), tIsaac = w('Isaac'),
    tWeihn = w('Weihnachten', bc.s), tFast = w('Fast'), tEngland = w('England', bc.s), tAlten = w('alten'), tNach = w('Nach', bc.s), t4 = w('4', bc.s), t1643 = w('1643'),
    tSeuche = w('Seuche'), tSchwer = w('Schwerkraft', bw.s), t1665 = w('1665'), tPest = w('Pest'), tDie = w('Die', tPest), tCamb = w('Cambridge'), tDicht = w('dicht'), tUnd = w('und', tDicht), tHause = w('Hause'), tBauern = w('Bauernhof'),
    tKeine = w('Keine', bh.s), tVorl = w('Vorlesungen'), tNur = w('Nur', bh.s), tZeit = w('Zeit', bh.s), tErf = w('erfindet'), tMathe = w('Mathematik'), tMit = w('Mit', bh.s), tPrisma = w('Prisma'), tWeiss = w('weißes'), tRegen = w('Regenbogenfarben'),
    tGarten = w('Garten'), tApfel = w('Apfel', ba.s), tFragt = w('fragt'), tWarum = w('Warum', ba.s), tSenk = w('senkrecht'), tUnten = w('unten'), tUndM = w('Und', tUnten), tKraft = w('Kraft', ba.s), tMond = w('Mond'),
    tKopf = w('Kopf'), tNie = w('nie', bm.s), tDas = w('Das', bm.s), tQuelle = w('Quelle'), tNewtonE = w('Newton', bm.s), tSech = w('sechzig'), tAlter = w('alter'), tTee = w('Tee'),
    tGes = w('Gesetze'), t1687 = w('1687'), tUeber = w('über', bwa.s), tZwanzig = w('zwanzig'), tUndB = w('Und', tZwanzig), tBaum = w('Baum', bwa.s), tHeuteB = w('heute', bwa.s),
    tFaul = w('faul'), tWbaum = w('Weihnachtsbaum'), tSag = w('Sag'), tForsch = w('forschst'), tBei = w('Bei', bp.s), tGekl = w('geklappt');
  KICKS = [[t384, 10], [tWinzig, 8], [tKrug, 14], [tUeberl, 10], [tIsaac, 14], [tWeihn, 12], [tFast, 10], [tAlten, 8], [t4, 12], [t1643, 10], [tSeuche, 10], [tSchwer, 12], [t1665, 10], [tPest, 16], [tDicht, 14],
    [tBauern, 8], [tVorl, 8], [tZeit, 8], [tMathe, 12], [tPrisma, 8], [tRegen, 12], [tApfel, 16], [tSenk, 10], [tMond, 12], [tKopf, 10], [tNie, 16], [tQuelle, 10], [tSech, 10], [tTee, 8], [t1687, 12], [tZwanzig, 10], [tHeuteB, 10],
    [tFaul, 10], [tForsch, 12], [tGekl, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tUeberl - .1, b: tUeberl + .6, amp: 1.3 }, { a: tPest - .1, b: tPest + .9, amp: 1.9 }, { a: tDicht - .1, b: tDicht + .6, amp: 1.5 }, { a: tApfel - .05, b: tApfel + .5, amp: 1.5 }, { a: tNie - .1, b: tNie + .6, amp: 1.6 }, { a: tGekl - .05, b: tGekl + .6, amp: 1.6 }];
  DANGER = [tUeberl, tPest, tNie];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .1, night: .9 }), DAY = () => ({ gold: .15 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const fallY = (t, t0, y0, y1, d = .45) => { const u = clamp((t - t0) / d, 0, 1); return lerp(y0, y1, u * u); };
  SHOTS = [
    // hook
    { s: 0, e: tNiemand - .05, light: ROOM, cam: C(0, tNiemand, -10.4, -9.7, -2), fx: () => { sparkle(0, -2.4, -2.3, tKrug, .5, 8); },
      draw: t => { bgPass({ w: 'birth' }); deskT(0, -2.35, 1.6); candle(-.6, -.97, -2.36, .8); jug(.15, -.97, -2.3, .75, gk(tBaby - .2)); P(midwife, { x: -1.25, face: 1, pose: t > tKrug ? 'shock' : 'point', expr: t > tKrug ? 'shock' : 'smile' }); P(mother, { x: 1.25, face: -1, pose: 'hold', expr: 'smile' });
        L1(-1, 'HEUTE VOR 384 JAHREN', .5); L2(t, tKrug, 'PASST IN EINEN KRUG!', .48); } },
    { s: tNiemand - .05, e: tSein - .05, light: NITE, cam: C(tNiemand, tSein, -10.1, -9.5, 2), fx: () => { },
      draw: t => { bgPass({ w: 'birth' }); cradle(0, -2.4, 1); candle(.9, -1.0, -2.45, .8); P(midwife, { x: -1.2, face: 1, pose: 'shock', expr: 'worried' }); P(midwife, { x: 1.2, face: -1, pose: 'idle', c: '#4a5a7a', seed: 621, expr: 'worried' });
        L1(tNiemand - .05, 'NIEMAND GLAUBTE …', .52); L2(t, tUeberl, '… DASS ES ÜBERLEBT', .48, '#ff9a4a'); } },
    { s: tSein - .05, e: bc.s, light: ROOM, cam: C(tSein, bc.s, -10.3, -9.6, -2), fx: () => { sparkle(0, -2.6, -2.3, tIsaac, .6, 9); },
      draw: t => { bgPass({ w: 'birth' }); P(mother, { x: -.2, face: 1, pose: 'hold', item: 'baby', expr: 'grin' }); P(midwife, { x: 1.2, face: -1, pose: t > tIsaac ? 'cheer' : 'idle', expr: 'grin' }); star(-.2, -2.9, -2.3, .18, gk(tIsaac - .1));
        L1(tSein - .05, 'SEIN NAME:', .58); L2(t, tIsaac, 'ISAAC NEWTON', .58); } },
    // cal
    { s: bc.s, e: tFast - .05, light: ROOM, cam: C(bc.s, tFast, -10.4, -9.7, 2), fx: () => { if (T > tWeihn) sparkle(.9, -3.0, -2.3, tWeihn, .5, 7); },
      draw: t => { bgPass({ w: 'xmas' }); P(mother, { x: -1.0, face: 1, pose: 'hold', item: 'baby', expr: 'grin' }); bigCal(.9, -2.9, -2.3, .75, '25', 'DEZEMBER', gk(bc.s), '#2f8a4a');
        L1(bc.s, 'GEBOREN AN', .58); L2(t, tWeihn, 'WEIHNACHTEN!', .58, '#9ae04a'); } },
    { s: tFast - .05, e: tNach - .05, light: ROOM, cam: C(tFast, tNach, -10.1, -9.5, -2), fx: () => { qmarks(0, -3.25, -2.4, tFast, 3, .32); },
      draw: t => { bgPass({ w: 'xmas' }); bigCal(0, -2.55, -2.3, .7, '25', 'DEZ · ALT', 1, '#7a6a5a', Math.sin(T * 3) * .05); P(midwife, { x: -1.2, face: 1, pose: 'point', expr: 'neutral' }); P(mother, { x: 1.2, face: -1, pose: 'shock', item: 'baby', expr: 'worried' });
        L1(tFast - .05, 'FAST JEDENFALLS …', .52); L2(t, tAlten, 'ALTER KALENDER!', .54, '#ff9a4a'); } },
    { s: tNach - .05, e: bw.s, light: DAY, cam: C(tNach, bw.s, -10.3, -9.6, 2), fx: () => { if (T > t4) sparkle(.7, -2.8, -2.3, t4, .6, 8); },
      draw: t => { bgPass({ w: 'xmas' }); const fl = clamp((t - t4 + .3) / .5, 0, 1); if (fl < 1) bigCal(-.1 - fl * 1.3, -2.7 + fl * fl * 1.5, -2.3, .65, '25', 'DEZEMBER', 1, '#2f8a4a', -fl * 1.2);
        bigCal(.6, -2.75, -2.3, .7, '4', 'JANUAR', gk(t4 - .1), '#c8282e'); if (t > t1643) label(.6, -3.45, -2.25, t1643, '1643', .3); P(mother, { x: -1.25, face: 1, pose: t > t4 ? 'shock' : 'idle', item: 'baby', expr: t > t4 ? 'shock' : 'smile' });
        L1(tNach - .05, 'NACH UNSEREM KALENDER:', .44); L2(t, t4, '4. JANUAR 1643', .54); } },
    // why
    { s: bw.s, e: t1665 - .05, light: DAY, cam: C(bw.s, t1665, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.4, -2.4, bw.s + .1, 3, .34); },
      draw: t => { bgPass({ w: 'college' }); P(newton, { x: -.9, face: 1, pose: 'hold', item: 'bookh' }); P(student, { x: 1.1, face: -1, pose: 'idle', expr: 'grin' }); if (t > tSchwer - .2) apple(.1, -2.75, -2.3, .22);
        L1(bw.s, 'WEISST DU, WARUM?', .52); L2(t, tSeuche, 'EINE SEUCHE …', .54, '#ff9a4a'); } },
    { s: t1665 - .05, e: tDie - .05, light: DUSK, cam: C(t1665, tDie, -10.1, -9.5, 2), fx: () => { if (T > tPest) flash(tPest - .05, .45, '255,120,100'); },
      draw: t => { bgPass({ w: 'plague' }); for (const [x, i] of [[-1.0, 0], [.95, 1]]) redCross(x, -2.75, -2.25, .55, gk(tPest - .2 + i * .25)); P(towns, { x: -.95, z: -2.6, face: 1, pose: t > tPest ? 'shock' : 'idle', expr: t > tPest ? 'shock' : 'worried' }); P(midwife, { x: .95, face: -1, pose: t > tPest ? 'shock' : 'idle', c: '#5a4a6a', seed: 623, expr: 'shock' });
        L1(t1665 - .05, 'ENGLAND 1665', .56); L2(t, tPest, 'DIE PEST!', .66, '#ff5a4a'); } },
    { s: tDie - .05, e: tUnd - .05, light: DAY, cam: C(tDie, tUnd, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'college' }); gate(0, -2.0, clamp((t - tDicht + .4) / .3, 0, 1)); P(student, { x: -1.25, face: 1, pose: t > tDicht ? 'shock' : 'idle' }); P(newton, { x: 1.25, face: -1, pose: t > tDicht ? 'shock' : 'hold', item: 'bookh', expr: t > tDicht ? 'shock' : 'neutral' });
        if (t > tDicht) banSign(0, -2.9, -2.3, .45, gk(tDicht - .05));
        L1(tDie - .05, 'UNI CAMBRIDGE:', .54); L2(t, tDicht, 'GESCHLOSSEN!', .6, '#ff5a4a'); } },
    { s: tUnd - .05, e: bh.s, light: DAY, cam: C(tUnd, bh.s, -10.4, -9.7, 2, -.2, .3), fx: () => { if (T > tBauern) sparkle(.9, -2.6, -2.3, tBauern, .5, 6); },
      draw: t => { bgPass({ w: 'manor' }); const wx = lerp(-1.6, -.4, clamp((t - tUnd) / 2.2, 0, 1)); P(newton, { x: wx, face: 1, pose: 'idle', item: 'bag', walk: t < tUnd + 2.2 ? t * 9 : null }); P(mother, { x: 1.1, face: -1, pose: t > tBauern ? 'wave' : 'idle', expr: 'grin' });
        L1(tUnd - .05, 'AB NACH HAUSE', .56); L2(t, tBauern, 'AUF DEN BAUERNHOF', .5, '#9ae04a'); } },
    // home
    { s: bh.s, e: tNur - .05, light: DAY, cam: C(bh.s, tNur, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'study' }); deskT(.4, -2.35, 1.8); ghost(.5, () => P(histo, { x: -.9, z: -2.5, face: 1, pose: 'point', c: '#26222e', hat: 'tophat' })); cross(-.9, -1.6, -2.2, .55, clamp((t - tKeine - .2) / .4, 0, 1));
        P(newton, { x: 1.15, face: -1, pose: 'idle', expr: 'smile' });
        L1(bh.s, 'KEINE PROFESSOREN', .5); L2(t, tVorl, 'KEINE VORLESUNGEN', .5, '#ff9a4a'); } },
    { s: tNur - .05, e: tMit - .05, light: DAY, cam: C(tNur, tMit, -10.1, -9.5, 2), fx: () => { if (T > tMathe) sparkle(0, -3.0, -2.3, tMathe, .6, 8); },
      draw: t => { bgPass({ w: 'study' }); deskT(0, -2.35, 1.8); formulaSheets(0, -3.0, -2.3, 1, tErf - .3); P(newton, { x: -.6, face: 1, pose: t > tMathe ? 'cheer' : 'hold2', item: t > tMathe ? null : 'quill', expr: 'grin', jump: t > tMathe ? hop(t) : 0 });
        L1(tNur - .05, 'NUR ZEIT.', .6); L2(t, tMathe, 'NEUE MATHEMATIK!', .54); } },
    { s: tMit - .05, e: ba.s, light: DARK, cam: C(tMit, ba.s, -10.3, -9.6, -2), fx: () => { if (T > tRegen) sparkle(.9, -2.3, -2.3, tRegen, .5, 8); },
      draw: t => { bgPass({ w: 'dark' }); deskT(-.5, -2.35, 1.4); prism(-.6, -1.28, -2.32, .85, clamp((t - tWeiss + .2) / .8, 0, 1), clamp((t - tPrisma + .1) / .3, 0, 1)); P(newton, { x: 1.0, face: -1, pose: t > tRegen ? 'cheer' : 'point', expr: t > tRegen ? 'grin' : 'neutral' });
        L1(tMit - .05, 'EIN PRISMA:', .58); L2(t, tRegen - .2, 'WEISS = ALLE FARBEN', .48, '#ffe14d'); } },
    // apple
    { s: ba.s, e: tWarum - .05, light: WARM, cam: C(ba.s, tWarum, -10.4, -9.7, 2), fx: () => { if (T > tApfel + .45) puff(.35, -2.3, tApfel + .4, .5); },
      draw: t => { bgPass({ w: 'manor' }); appleTree(.55, -2.2, .85); const ay = fallY(t, tApfel - .2, -2.2, -.08); apple(.35, ay, -2.25, .13);
        P(newton, { x: -.65, face: 1, pose: t > tApfel + .2 ? 'point' : 'idle', expr: t > tApfel + .2 ? 'shock' : 'smile' });
        L1(ba.s, 'IM GARTEN …', .58); L2(t, tApfel, 'FÄLLT EIN APFEL!', .54); } },
    { s: tWarum - .05, e: tUndM - .05, light: WARM, cam: C(tWarum, tUndM, -10.1, -9.5, -2), fx: () => { qmarks(-.6, -3.15, -2.4, tWarum, 2, .3); },
      draw: t => { bgPass({ w: 'manor' }); appleTree(.75, -2.1, .8, true); const u = ((t - tWarum) % 1.2) / 1.2; apple(.55, lerp(-2.3, -.1, u * u), -2.2, .12); arrowDown(.95, -2.6, -.5, -2.25, clamp((t - tSenk + .2) / .5, 0, 1));
        P(newton, { x: -.7, face: 1, pose: 'point', expr: 'neutral' });
        L1(tWarum - .05, 'WARUM IMMER', .56); L2(t, tSenk, 'SENKRECHT NACH UNTEN?', .44); } },
    { s: tUndM - .05, e: bm.s, light: NITE, cam: C(tUndM, bm.s, -10.3, -9.6, 2), fx: () => { if (T > tMond) sparkle(.85, -3.25, -2.3, tMond, .5, 7); },
      draw: t => { bgPass({ w: 'manor' }); appleTree(-.6, -2.0, .7, true); moonDisc(.85, -3.25, -2.3, .35, gk(tUndM)); dashedPull(.85, -2.9, .1, -.6, -2.3, clamp((t - tKraft + .1) / .6, 0, 1)); apple(-.1, -1.6, -2.3, .11);
        P(newton, { x: -.2, face: 1, pose: 'up', item: 'apple', expr: t > tMond ? 'shock' : 'neutral' });
        L1(tUndM - .05, 'DIESELBE KRAFT …', .54); L2(t, tMond, '… AUCH FÜR DEN MOND?', .46); } },
    // myth
    { s: bm.s, e: tDas - .05, light: WARM, cam: C(bm.s, tDas, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'manor' }); appleTree(1.0, -2.1, .85); const u = clamp((t - tKopf + .3) / .5, 0, 1); ghost(t > tNie ? .45 : 1, () => { apple(-.05, lerp(-2.4, -2.05, u * u), -2.25, .12); P(newton, { x: -.05, face: 1, pose: u >= 1 ? 'shock' : 'idle', expr: u >= 1 ? 'shock' : 'neutral' }); });
        cross(-.05, -1.75, -2.2, .7, clamp((t - tNie) / .35, 0, 1));
        L1(bm.s, 'AUF DEN KOPF?', .58); L2(t, tNie, 'NIE!', .74, '#ff5a4a'); } },
    { s: tDas - .05, e: tNewtonE - .05, light: ROOM, cam: C(tDas, tNewtonE, -10.1, -9.5, 2), fx: () => { qmarks(.2, -3.35, -2.4, tQuelle - .2, 2, .28); },
      draw: t => { bgPass({ w: 'library' }); scrollSheet(.15, -2.65, -2.3, .55, gk(tDas - .1), [['DER APFEL …', .2], ['… FIEL AUF', .2], ['DEN KOPF?', .2, '#c8282e']]); P(histo, { x: -1.2, face: 1, pose: 'hold', expr: 'neutral' }); P(student, { x: 1.25, face: -1, pose: 'shock', expr: 'shock', c: '#3a5a4a', seed: 625 });
        L1(tDas - .05, 'STEHT IN KEINER', .54); L2(t, tQuelle, 'QUELLE!', .64, '#ff9a4a'); } },
    { s: tNewtonE - .05, e: bwa.s, light: WARM, cam: C(tNewtonE, bwa.s, -10.3, -9.6, -2), fx: () => { if (T > tTee) sparkle(0, -2.0, -2.3, tTee, .4, 6); },
      draw: t => { bgPass({ w: 'manor' }); appleTree(-1.7, -1.6, .8, true); appleTree(1.8, -1.5, .75, true); teaTable(0, -2.35); P(oldNewton, { x: -.95, face: 1, pose: 'hold', item: 'cup', expr: 'grin' }); P(friend, { x: .95, face: -1, pose: t > tTee ? 'hold' : 'idle', item: t > tTee ? 'cup' : null });
        L1(tNewtonE - .05, '60 JAHRE SPÄTER', .54); L2(t, tTee, 'BEIM TEE', .62); } },
    // wait
    { s: bwa.s, e: tUeber - .05, light: ROOM, cam: C(bwa.s, tUeber, -10.4, -9.7, 2), fx: () => { if (T > t1687) sparkle(.6, -2.9, -2.3, t1687, .6, 8); },
      draw: t => { bgPass({ w: 'study' }); book(.6, -2.75, -2.3, .75, gk(tGes - .1), 'PRINCIPIA|1687'); P(oldNewton, { x: -.9, face: 1, pose: 'point', expr: 'grin' });
        L1(bwa.s, 'DIE GESETZE DER SCHWERKRAFT', .4); L2(t, t1687, 'ERST 1687!', .6, '#ff9a4a'); } },
    { s: tUeber - .05, e: tUndB - .05, light: ROOM, cam: C(tUeber, tUndB, -10.1, -9.5, -2), fx: () => { if (T > tZwanzig) sparkle(0, -2.8, -2.3, tZwanzig, .6, 8); },
      draw: t => { bgPass({ w: 'study' }); bigCal(0, -2.75, -2.3, .72, '20+', 'JAHRE', gk(tZwanzig - .1), '#8a4ab0'); apple(-.7, -2.8, -2.3, .2); P(newton, { x: -1.25, face: 1, pose: 'idle', expr: 'neutral' }); P(oldNewton, { x: 1.25, face: -1, pose: 'shock', expr: 'shock' });
        L1(tUeber - .05, 'ÜBER 20 JAHRE', .56); L2(t, tZwanzig + .3, 'NACH DEM APFEL', .52); } },
    { s: tUndB - .05, e: bp.s, light: DAY, cam: C(tUndB, bp.s, -10.3, -9.6, 2), fx: () => { if (T > tHeuteB) sparkle(.3, -3.0, -2.3, tHeuteB, .6, 8); },
      draw: t => { bgPass({ w: 'manor' }); appleTree(.3, -2.1, .9, true, true); fence(-1.0, 1.6, -2.15); P(fan, { x: -1.25, face: 1, pose: t > tHeuteB ? 'cheer' : 'point', expr: 'grin' }); P(typ, { x: 1.35, face: -1, pose: 'hold', item: 'camera' });
        L1(tUndB - .05, 'UND DER BAUM?', .56); L2(t, tHeuteB, 'STEHT BIS HEUTE!', .52, '#9ae04a'); } },
    // payoff
    { s: bp.s, e: tSag - .05, light: ROOM, cam: C(bp.s, tSag, -10.4, -9.7, -2), fx: () => { if (T > tFaul) qmarks(-1.0, -3.3, -2.4, tFaul, 2, .3); },
      draw: t => { bgPass({ w: 'modern' }); xmasTree(1.25, -2.0, .9); sofa(0, -1.9, .9); P(fan, { x: -1.15, face: 1, pose: 'point', expr: 'worried' }); P(typ, { x: .3, z: -2.5, face: -1, pose: 'idle', expr: 'neutral' });
        L1(bp.s, 'FAUL UNTERM', .58); L2(t, tWbaum, 'WEIHNACHTSBAUM?', .52, '#ff9a4a'); } },
    { s: tSag - .05, e: tBei - .05, light: ROOM, cam: C(tSag, tBei, -10.1, -9.5, 2), fx: () => { if (T > tForsch) sparkle(.3, -2.6, -2.3, tForsch, .5, 7); },
      draw: t => { bgPass({ w: 'modern' }); xmasTree(1.25, -2.0, .9); sofa(0, -1.9, .9); P(fan, { x: -1.15, face: 1, pose: 'shock', expr: 'shock' }); P(typ, { x: .3, z: -2.5, face: -1, pose: t > tForsch ? 'up' : 'hold', item: 'bookh', expr: 'grin' });
        L1(tSag - .05, 'SAG EINFACH:', .58); L2(t, tForsch, 'ICH FORSCHE!', .62); } },
    { s: tBei - .05, e: 9999, light: ROOM, cam: C(tBei, tBei + 4, -10.3, -9.6, -2), fx: () => { if (T > tGekl + .1) sparkle(.35, -2.4, -2.3, tGekl + .1, .5, 8); },
      draw: t => { bgPass({ w: 'modern' }); xmasTree(1.25, -2.0, .9); sofa(0, -1.9, .9); const hit = tGekl - .05, by = fallY(t, hit - .45, -2.9, -2.12); bauble(.35 + clamp((t - hit) / .6, 0, 1) * .45, t > hit ? lerp(-2.12, -.1, clamp((t - hit) / .5, 0, 1)) : by, -2.4, .1);
        P(typ, { x: .3, z: -2.5, face: -1, pose: t > hit ? 'shock' : 'idle', expr: t > hit + .6 ? 'grin' : (t > hit ? 'shock' : 'neutral') }); P(fan, { x: -1.15, face: 1, pose: t > hit ? 'cheer' : 'idle', expr: 'grin' });
        L1(tBei - .05, 'BEI NEWTON …', .58); L2(t, tGekl, 'HAT ES GEKLAPPT!', .54); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
