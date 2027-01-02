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
// ===== Quadrantiden: Welten + Requisiten (eigene, generische Zeichnungen; Sternbilder stilisiert) =====
// ---- Bildschirm-Himmel (ohne Mond: Mondsichel geht erst nach dem Maximum auf) ----
const SKYSTARS = Array.from({ length: 320 }, (_, i) => ({ x: rnd(i * 3 + 1), y: rnd(i * 5 + 2), r: .8 + 2.2 * Math.pow(rnd(i * 7 + 3), 3), p: rnd(i * 11) * 6 }));
function skyOff() { return { px: -cam.x * 26 + (cam.sx || 0), py: cam.hy * .35 + (cam.sy || 0) }; }
function nightSky(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060a24'); g.addColorStop(.45, '#121a4a'); g.addColorStop(.8, '#2c3474'); g.addColorStop(1, '#4a4a88');
  X.fillStyle = g; X.fillRect(0, 0, W, H); HOR = hx('#3a4284');
  const { px, py } = skyOff();
  // Milchstraßen-Schleier
  X.save(); X.globalAlpha = .18; X.translate(W * .5 + px * .5, 500 + py * .5); X.rotate(-.5);
  const mg = X.createLinearGradient(0, -160, 0, 160); mg.addColorStop(0, 'rgba(160,170,255,0)'); mg.addColorStop(.5, 'rgba(200,200,255,1)'); mg.addColorStop(1, 'rgba(160,170,255,0)');
  X.fillStyle = mg; X.fillRect(-1400, -160, 2800, 320); X.restore();
  for (const s of SKYSTARS) { const x = ((s.x * (W + 300) + px * .6) % (W + 300) + W + 300) % (W + 300) - 150, y = s.y * 1250 - 80 + py * .6, tw = .55 + .45 * Math.sin(T * 2.6 + s.p);
    X.fillStyle = `rgba(255,248,225,${tw})`; X.beginPath(); X.arc(x, y, s.r, 0, 2 * PI); X.fill(); }
  if (o.cons) constellations(o.cons, px, py);
  if (o.comet) comet(o.comet, px, py);
  if (o.met) meteorShower(o.met, px, py, o.metBig || 1);
}
// Sternbild-Punkte (Bildschirm, relativ zum Zentrum), stilisiert
const CONS = {
  boot: { at: [-270, 150], pts: [[0, 190], [-60, 80], [70, 70], [-80, -40], [50, -60], [-10, -170]], ln: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]], main: 0, name: 'BÄRENHÜTER' },
  drac: { at: [250, -60], pts: [[-120, 210], [-60, 150], [-90, 70], [-20, 20], [60, 40], [120, -20], [90, -110], [150, -180], [210, -150], [190, -90]], ln: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 6]], name: 'DRACHE' },
  quad: { at: [-10, -20], pts: [[-80, -70], [90, -70], [-80, 100], [40, 45], [78, -5]], ln: [[0, 1], [0, 2], [1, 4], [4, 3], [3, 2]], name: 'MAUERQUADRANT' },
};
const RADIANT = [-10 + 0, -20 + 10];
function constellations(c, px, py) {
  const cx = W * .5 + px * .6, cy = (c.cy || 560) + py * .6; X.save(); X.lineCap = 'round';
  for (const key of ['boot', 'drac', 'quad']) { const k = c[key] || 0; if (k <= 0) continue; const C0 = CONS[key], ox = cx + C0.at[0], oy = cy + C0.at[1];
    const a = clamp(k, 0, 1), gone = key === 'quad' ? (c.gone || 0) : 0;
    X.globalAlpha = a * (1 - gone * .75);
    if (key === 'quad') { // Instrumenten-Silhouette: Viertelkreis
      X.beginPath(); X.moveTo(ox - 80, oy - 70); X.arc(ox - 80, oy - 70, 170, 0, PI / 2); X.closePath(); X.fillStyle = 'rgba(255,214,120,.16)'; X.fill();
      X.strokeStyle = 'rgba(255,214,120,.55)'; X.lineWidth = 3; X.setLineDash([10, 10]); X.stroke(); X.setLineDash([]); }
    X.strokeStyle = key === 'quad' ? 'rgba(255,220,130,.9)' : 'rgba(170,200,255,.8)'; X.lineWidth = 4;
    const n = Math.ceil(C0.ln.length * clamp(k * 1.2, 0, 1));
    X.beginPath(); for (const [i, j] of C0.ln.slice(0, n)) { X.moveTo(ox + C0.pts[i][0], oy + C0.pts[i][1]); X.lineTo(ox + C0.pts[j][0], oy + C0.pts[j][1]); } X.stroke();
    C0.pts.forEach((p, i) => { const r = i === C0.main ? 13 : 8; const gg = X.createRadialGradient(ox + p[0], oy + p[1], 1, ox + p[0], oy + p[1], r * 3);
      gg.addColorStop(0, 'rgba(255,250,230,1)'); gg.addColorStop(.3, 'rgba(255,240,200,.6)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = gg; X.fillRect(ox + p[0] - r * 3, oy + p[1] - r * 3, r * 6, r * 6);
      X.fillStyle = '#fffbe8'; X.beginPath(); X.arc(ox + p[0], oy + p[1], r * .5, 0, 2 * PI); X.fill(); });
    if (c.names) { X.globalAlpha = a * (1 - gone); X.font = '800 30px Poppins'; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = 7; X.strokeStyle = '#0d0a18';
      const ny = key === 'boot' ? oy + 260 : (key === 'drac' ? oy - 230 : oy - 110), nx = key === 'quad' ? ox + 10 : ox;
      X.strokeText(C0.name, nx, ny); X.fillStyle = key === 'quad' ? '#ffd86a' : '#bcd4ff'; X.fillText(C0.name, nx, ny); X.textAlign = 'left'; }
    if (key === 'quad' && c.cross > 0) { X.globalAlpha = 1; const s = 130, u = clamp(c.cross, 0, 1); X.lineWidth = 20; X.strokeStyle = '#0d0a18';
      const seg = (x0, y0, x1, y1, v) => { X.beginPath(); X.moveTo(x0, y0); X.lineTo(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v); X.stroke(); X.save(); X.lineWidth = 12; X.strokeStyle = '#ff3a3a'; X.stroke(); X.restore(); };
      seg(ox - s, oy - s + 10, ox + s, oy + s + 10, Math.min(1, u * 2)); if (u > .5) seg(ox + s, oy - s + 10, ox - s, oy + s + 10, (u - .5) * 2); }
  }
  X.restore();
}
// Meteore, die vom Radianten (im alten Mauerquadranten) ausstrahlen
function meteorShower(rate, px, py, big = 1, cy0 = 560) {
  const rx = W * .5 + px * .6 + RADIANT[0], ry = cy0 + py * .6 + RADIANT[1]; const n = Math.round(14 * rate);
  X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const per = 1.1 + rnd(i * 13) * 1.4, ph = ((T + rnd(i * 17) * per) % per) / per; if (ph > .32) continue; const u = ph / .32;
    const cyc = Math.floor((T + rnd(i * 17) * per) / per), a = rnd(i * 7 + cyc * 3.1) * 2 * PI, d0 = 90 + rnd(i * 5 + cyc) * 420, len = (160 + rnd(i * 9 + cyc) * 260) * big;
    const d1 = d0 + len * u, hx_ = rx + Math.cos(a) * d1, hy_ = ry + Math.sin(a) * d1 * .9, tl = len * .55 * Math.min(1, u * 2.5);
    const tx = hx_ - Math.cos(a) * tl, ty = hy_ - Math.sin(a) * tl * .9, fade = Math.sin(u * PI);
    const gg = X.createLinearGradient(tx, ty, hx_, hy_); gg.addColorStop(0, 'rgba(160,200,255,0)'); gg.addColorStop(.7, `rgba(200,225,255,${.55 * fade})`); gg.addColorStop(1, `rgba(255,255,255,${fade})`);
    X.strokeStyle = gg; X.lineWidth = (3 + 4 * rnd(i * 3)) * big; X.beginPath(); X.moveTo(tx, ty); X.lineTo(hx_, hy_); X.stroke();
    X.fillStyle = `rgba(255,255,240,${fade})`; X.beginPath(); X.arc(hx_, hy_, 4 * big + 3 * rnd(i), 0, 2 * PI); X.fill(); }
  X.restore();
}
function comet(o, px, py) { const k = o.k ?? 1; if (k <= 0) return; const x = o.x + px * .6, y = o.y + py * .6; X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = k;
  for (let j = 0; j < 3; j++) { X.save(); X.translate(x, y); X.rotate(-.55 + j * .12); const L = 620 - j * 120; const gg = X.createLinearGradient(0, 0, L, 0);
    gg.addColorStop(0, j === 2 ? 'rgba(140,200,255,.8)' : 'rgba(255,240,200,.75)'); gg.addColorStop(1, 'rgba(120,160,255,0)');
    X.fillStyle = gg; X.beginPath(); X.moveTo(0, -18); X.quadraticCurveTo(L * .5, -60 - j * 20 + Math.sin(T * 2 + j) * 8, L, -80 - j * 30); X.lineTo(L, 60 + j * 10); X.quadraticCurveTo(L * .5, 40, 0, 18); X.closePath(); X.fill(); X.restore(); }
  const cg = X.createRadialGradient(x, y, 2, x, y, 80); cg.addColorStop(0, 'rgba(255,255,255,1)'); cg.addColorStop(.25, 'rgba(210,240,255,.8)'); cg.addColorStop(1, 'rgba(140,200,255,0)');
  X.fillStyle = cg; X.fillRect(x - 80, y - 80, 160, 160); X.restore(); }
// ---- Winterlandschaft bei Nacht (Figuren stehen im Schnee) ----
function winterNight(o = {}) {
  nightSky(o);
  ridge(4200, '#1e2648', -200, 170, 0.0012, 2.1, .2);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#3a4670', -60, 60, 0.0026, 5.3, .15);
  lawn(600, '#8a9ac4');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#9aa8d0');
  if (o.houses !== false) { lhouse(-14, 40, 1.1, '#c9b48a', false); lhouse(14, 46, 1.2, '#b9a07a', false); }
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  lawn(12, '#b4c0e0', -60, 60);
  if (o.scope) telescopeProp(o.scope, 2.2, 1.0);
}
// ---- Pariser Sternwarte 1795: Steinraum mit Mauerquadrant ----
function muralQuadrant(x, y, z, r, aim = .6) { setLayer(z, 0); X.save(); X.translate(x, y); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, 0, PI / 2); X.closePath(); X.fillStyle = col('#6a4a2a'); X.fill(); ink(3, PLUM);
  X.beginPath(); X.arc(0, 0, r, 0, PI / 2); X.arc(0, 0, r * .86, PI / 2, 0, true); X.closePath(); X.fillStyle = col('#d8b050'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); for (let i = 0; i <= 45; i++) { const a = i / 45 * PI / 2, l = i % 5 ? .05 : .1; X.moveTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86); X.lineTo(Math.cos(a) * r * (.86 + l), Math.sin(a) * r * (.86 + l)); } X.strokeStyle = col('#4a3018'); lw(2); X.stroke();
  for (const a of [PI / 8, PI / 4, 3 * PI / 8]) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86); X.strokeStyle = col('#b89040'); lw(6); X.stroke(); }
  X.save(); X.rotate(aim); rect(-.06 * r, -.05 * r, r * 1.02, .1 * r); fillInk(col('#c89a3a'), 2.6, PLUM); rect(r * .9, -.07 * r, r * .14, .14 * r); fillInk(col('#4a3a2a'), 2.2, PLUM); X.restore();
  ell(0, 0, r * .06, r * .06); fillInk(col('#8a6a2a'), 2, PLUM);
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, r * .8); X.strokeStyle = col('#2a2026'); lw(1.6); X.stroke(); ell(0, r * .82, r * .025, r * .035); X.fillStyle = col('#2a2026'); X.fill();
  X.restore(); }
function observatory(o = {}) {
  stoneRoom({ wall: '#8a7a6a', wall2: '#766858', win: false, floor: '#5a4030', floor2: '#4a3424' });
  // hohes Fenster mit Sternenhimmel
  setLayer(8, 0); rect(1.0, -6.6, 2.6, 4.2); X.fillStyle = col('#0e1440'); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 24; i++) { ell(1.1 + rnd(i * 3) * 2.4, -6.5 + rnd(i * 5) * 4.0, .03, .03); X.fillStyle = `rgba(255,248,220,${.6 + .4 * Math.sin(T * 3 + i)})`; X.fill(); }
  X.beginPath(); X.moveTo(2.3, -6.6); X.lineTo(2.3, -2.4); X.moveTo(1.0, -4.5); X.lineTo(3.6, -4.5); X.strokeStyle = col('#3a2a20'); lw(5); X.stroke();
  muralQuadrant(-3.2, -6.4, 7.9, 4.6, o.aim ?? .55);
  // Kerzenlicht-Tisch mit Sternkatalog
  if (o.desk !== false) { deskT(3.1, 6.5, 2.2); setLayer(6.5, 0); candle(2.6, -.97, 6.5, 1.3); rect(3.0, -1.02, .9, .12); X.fillStyle = col('#f0e6cc'); X.fill(); ink(1.5, PLUM); }
}
// ---- Versammlungssaal Rom 1922 ----
function chartBoard(x, y, z, s, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1.5, -1.0, 3.0, 2.0); X.fillStyle = col('#182050', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-1.56, -1.06, 3.12, 2.12); X.strokeStyle = col('#8a5a2a', 0, 0); X.lineWidth = .06; X.stroke();
  const n = o.n ?? 24; for (let i = 0; i < 24; i++) { const cx = -1.28 + (i % 6) * .51, cy = -.75 + Math.floor(i / 6) * .5; if (i >= n) break;
    X.beginPath(); for (let k = 0; k < 4; k++) { const a = rnd(i * 9 + k) * 6.28, r = .08 + rnd(i * 5 + k) * .1; const xx = cx + Math.cos(a) * r, yy = cy + Math.sin(a) * r * .8; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }
    X.strokeStyle = 'rgba(180,205,255,.9)'; X.lineWidth = .02; X.stroke(); }
  if (o.quad !== undefined) { const cx = -1.28 + 3 * .51, cy = -.75 + 1 * .5; X.beginPath(); X.moveTo(cx - .12, cy - .1); X.arc(cx - .12, cy - .1, .24, 0, PI / 2); X.closePath(); X.fillStyle = 'rgba(255,214,120,.9)'; X.fill();
    if (o.quad > 0) { const u = clamp(o.quad, 0, 1); X.lineCap = 'round'; X.strokeStyle = '#ff3a3a'; X.lineWidth = .07; X.beginPath(); X.moveTo(cx - .24, cy - .2); X.lineTo(cx - .24 + .48 * Math.min(1, u * 2), cy - .2 + .4 * Math.min(1, u * 2));
      if (u > .5) { X.moveTo(cx + .24, cy - .2); X.lineTo(cx + .24 - .48 * (u - .5) * 2, cy - .2 + .4 * (u - .5) * 2); } X.stroke(); } }
  if (o.title) { X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffd86a'; X.fillText(o.title, 0, .92); X.textAlign = 'left'; }
  X.restore(); }
function assembly(o = {}) { hallWorld({ wall: '#b8a888', wall2: '#a89878', win: false });
  for (const x of [-3.6, 3.6]) column(x, 7.5, 6, .7);
  setLayer(7.8, 0); rect(-2.6, -6.4, 5.2, .7); fillInk(col('#8a2a3a'), 2.4, PLUM); X.font = '800 .4px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#ffe8b0'); X.fillText('ROMA 1922', 0, -5.9); X.textAlign = 'left'; }
// ---- Ostasien 1490: Dächer vor Nachthimmel mit Komet ----
function eastNight(o = {}) { nightSky(o); ridge(1800, '#1e2648', -40, 60, 0.0026, 5.3, .15); lawn(600, '#2a3050');
  pagoda(-30, 120, 2.2, '#8a3a3a'); pagoda(34, 150, 2.6, '#7a3a4a'); hall(2, 60, 1.0); lawn(40, '#3a3a52'); lantern(-4, -2.2, 12, .8); lantern(4.5, -2.2, 12, .8);
  lawn(10, '#4a4660', -60, 60); }
// ---- Teleskop-Kontrollraum 2003 ----
function monitorQ(x, y, z, s, fn) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-1.4, -.95, 2.8, 1.9); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-1.3, -.85, 2.6, 1.7); X.fillStyle = '#04061a'; X.fill(); X.save(); X.beginPath(); X.rect(-1.3, -.85, 2.6, 1.7); X.clip();
  for (let i = 0; i < 40; i++) { X.fillStyle = `rgba(255,255,240,${.4 + .5 * rnd(i)})`; X.fillRect(-1.3 + rnd(i * 3) * 2.6, -.85 + rnd(i * 5) * 1.7, .012, .012); }
  fn(); X.restore(); rect(-.15, .95, .3, .35); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.stroke(); X.restore(); }
function rockShape(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI, rr = r * (.75 + .3 * rnd(i * 7 + 3)); i ? X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8) : X.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); }
  X.closePath(); X.fillStyle = '#4a4248'; X.fill(); X.strokeStyle = '#9a8e96'; X.lineWidth = r * .08; X.stroke(); ell(-r * .2, -r * .1, r * .18, r * .12); X.fillStyle = '#332e34'; X.fill(); ell(r * .3, r * .2, r * .12, r * .08); X.fill(); X.restore(); }
function controlRoom() { modernRoom(); setLayer(7.9, 0); for (let i = 0; i < 5; i++) { rect(-3.6 + i * .5, -3.6, .3, 2.6); fillInk(col('#3a4458'), 2, PLUM); for (let k = 0; k < 6; k++) { ell(-3.45 + i * .5, -3.3 + k * .4, .04, .04); X.fillStyle = k % 2 ? '#7aff8a' : '#ff5a4a'; X.fill(); } } }
function telescopeProp(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(0, -1.0); X.lineTo(-.45, 0); X.moveTo(0, -1.0); X.lineTo(.45, 0); X.moveTo(0, -1.0); X.lineTo(.05, 0); X.strokeStyle = col('#3a2a22'); lw(6); X.stroke();
  X.save(); X.translate(0, -1.05); X.rotate(-.7); rect(-.5, -.1, 1.3, .2); fillInk(col('#c8a040'), 2.6, PLUM); rect(.75, -.13, .14, .26); fillInk(col('#8a6a2a'), 2.2, PLUM); X.restore(); X.restore(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'winter') return winterNight(o);
  if (w === 'sky') return nightSky(o);
  if (w === 'obs') return observatory(o);
  if (w === 'rome') return assembly(o);
  if (w === 'east') return eastNight(o);
  if (w === 'ctrl') return controlRoom(o);
}
function hallWorld(o = {}) { stoneRoom({ wall: o.wall || '#c8b89a', wall2: o.wall2 || '#b4a486', win: o.win ?? true, sky: '#bcd3ea', wx: 2.8, floor: '#8a6a4e', floor2: '#7a5a40' }); }
// Quadrantiden: generische Bohnenkopf-Figuren (Astronom 1795, Italiener 1825, Astronomen 1922, Sterngucker 1490, Forscherin 2003, Familie) –
// keine Porträts realer Personen, keine Marken. Sternbilder stilisiert.
const astronom = o => Object.assign({ c: '#2a3a6a', hat: 'tricorn', belt: '#c89a3a', shoe: '#2a2230', seed: 951, h: 1.78, expr: 'smile', must: '#e8e4ea' }, o);
const gehilfe = o => Object.assign({ c: '#7a4a3a', hat: 'beret', belt: null, shoe: '#2a2230', seed: 953, h: 1.62, expr: 'grin' }, o);
const italiener = o => Object.assign({ c: '#2a6a4a', hat: 'fedora', belt: null, shoe: '#3a2a1e', seed: 955, h: 1.76, expr: 'neutral', must: '#2a1e18' }, o);
const bauerin = o => Object.assign({ c: '#a84a3a', hat: 'scarf', belt: null, shoe: '#3a2a1e', seed: 957, h: 1.66, expr: 'neutral' }, o);
const prof1 = o => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1a1a22', seed: 959, h: 1.8, expr: 'neutral', must: '#5a5a5a' }, o);
const prof2 = o => Object.assign({ c: '#4a3a5a', hat: 'hair', belt: null, shoe: '#1a1a22', seed: 961, h: 1.74, expr: 'neutral' }, o);
const prof3 = o => Object.assign({ c: '#3a4a3a', hat: 'fedora', belt: null, shoe: '#1a1a22', seed: 963, h: 1.78, expr: 'neutral' }, o);
const guck1 = o => Object.assign({ c: '#a8323a', hat: 'futou', belt: '#2a2026', shoe: '#1e1b22', seed: 965, h: 1.76, expr: 'neutral' }, o);
const guck2 = o => Object.assign({ c: '#3a6a9a', hat: 'hood', belt: '#c89a3a', shoe: '#2a2230', seed: 967, h: 1.7, expr: 'neutral' }, o);
const guck3 = o => Object.assign({ c: '#5a7a3a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 969, h: 1.72, expr: 'neutral' }, o);
const forscherin = o => Object.assign({ c: '#e8eef4', hat: 'bun', belt: null, shoe: '#2a2230', seed: 971, h: 1.68, expr: 'smile' }, o);
const papa = o => Object.assign({ c: '#3a6a9a', hat: 'beanie', belt: null, shoe: '#2a1e18', seed: 973, h: 1.8, expr: 'grin' }, o);
const mama = o => Object.assign({ c: '#b04a5a', hat: 'scarf', belt: null, shoe: '#3a2228', seed: 975, h: 1.68, expr: 'grin' }, o);
const kid = o => Object.assign({ c: '#e0a030', hat: 'wool', belt: null, shoe: '#2a2230', seed: 977, h: 1.2, kid: true, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bpar = B('paris'), bsk = B('sky'), bit = B('italy'), bro = B('rome'), bwh = B('why'), brk = B('rock'), bgl = B('glow'), bto = B('tonight'), bpa = B('payoff');
  const tNicht = w('nicht'), tUnd = w('Und'), tMontag = w('Montag'), tRegnen = w('regnen'),
    t1795 = w('1795'), tAstro = w('Astronom'), tZehn = w('zehntausende'), tMit = w('mit', bpar.s), tViertel = w('Viertelkreis'), tWand = w('Wand'), tMQ = w('Mauerquadranten'),
    tDank = w('Dankbarkeit'), tHimmel = w('Himmel', bsk.s), tDrache = w('Drache'), tBaer = w('Bärenhüter'), tEin = w('Ein', bsk.s + 2), tGeb = w('geboren'), tMQ2 = w('Mauerquadrant', bsk.s + 2),
    t1825 = w('1825'), tItal = w('Italiener'), tPloetz = w('plötzlich'), tSchwarm = w('Schwarm'), tEcke = w('Ecke'), tNach = w('Nach', bit.s), tQuad = w('Quadrantiden'),
    t1922 = w('1922'), tRaeum = w('räumen'), tRom = w('Rom'), tNur = w('Nur', bro.s), t88 = w('88'), tBleiben = w('bleiben'), tDer = w('Der', bro.s + 4), tFliegt = w('fliegt'), tRaus = w('raus'),
    tWeisst = w('Weißt'), tWirk = w('wirklich'), t1490 = w('1490'), tChina = w('China'), tKomet = w('Kometen', bwh.s), tDanach = w('Danach'), tVersch = w('verschwunden', bwh.s),
    t2003 = w('2003'), tTele = w('Teleskop'), tDunkel = w('dunklen'), tKreist = w('kreist'), tVerm = w('Vermutlich'), tRest = w('Überrest'), tSeine = w('Seine'), tStaub = w('Staubspur'), tKreuzt = w('kreuzt'), tJan = w('Januar', brk.s),
    tRasen = w('rasen'), t41 = w('41'), tSek = w('Sekunde'), tVergl = w('verglühen'),
    tHoeh = w('Höhepunkt'), tWenige = w('wenige'), tMo = w('Montag', bto.s), tHalb = w('halb'), tAlso = w('Also'), tWarm = w('warm'), tOben = w('oben'),
    tGel = w('gelöscht'), tKomet2 = w('Komet', bpa.s), tVersch2 = w('verschwunden', bpa.s), tNur2 = w('Nur', bpa.s), tKeiner = w('keiner'), tGesagt = w('gesagt');
  KICKS = [[tNicht, 18], [tRegnen, 12], [t1795, 12], [tZehn, 10], [tWand, 10], [tMQ, 14], [tHimmel, 10], [tDrache, 10], [tBaer, 10], [tGeb, 16], [t1825, 12], [tPloetz, 14], [tSchwarm, 12], [tQuad, 18],
    [t1922, 12], [tRaeum, 12], [t88, 14], [tBleiben, 8], [tRaus, 22], [tWeisst, 10], [t1490, 12], [tKomet, 12], [tVersch, 18], [t2003, 12], [tDunkel, 14], [tRest, 12], [tKreuzt, 14],
    [t41, 16], [tVergl, 14], [tHalb, 12], [tOben, 14], [tGel, 16], [tVersch2, 12], [tKeiner, 22]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tNicht - .05, b: tNicht + .6, amp: 1.8 }, { a: tRaus - .1, b: tRaus + .7, amp: 2.6 }, { a: tVersch - .05, b: tVersch + .6, amp: 1.6 },
    { a: tRasen - .1, b: tVergl + .6, amp: 1.2 }, { a: tGel - .05, b: tGel + .5, amp: 1.6 }, { a: tKeiner - .05, b: tKeiner + 1.2, amp: 2.2 }];
  DANGER = [tNicht, tRaus, tVersch, tGel];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  // Himmels-Kamera: Figuren unten, viel Himmel
  const SKY = (t0, t1, a, b, r, x0 = 0, x1 = .15) => t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.6 }]);
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .05, night: .72 }), WARM = () => ({ gold: .55, night: .2 }), DAY = () => ({ gold: .08 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  // Himmels-Shots: Texte unten über den Köpfen
  const S1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const S2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const LX = (x, t0, txt, s = .5) => label(x, -4.85, -2.2, t0, txt, s, '#ffffff');
  const LX2 = (x, t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(x, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', green = '#9aff6a', skyC = '#7ad0ff';
  const K = (t0, d = .9) => clamp((T - t0) / d, 0, 1);
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: SKY(0, tUnd, -10.4, -9.8, -2), fx: () => { if (T > tNicht) flash(tNicht, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'winter', met: 1.0, cons: { quad: 1, boot: .6, drac: .6, cross: K(tNicht, .35) } });
        P(papa, { x: -1.0, face: 1, pose: t > tNicht ? 'shock' : 'point', expr: t > tNicht ? 'shock' : 'grin', arms: t > tNicht ? null : [-.2, -2.6] }); P(kid, { x: .55, face: -1, pose: t > tNicht ? 'shock' : 'up', expr: t > tNicht ? 'shock' : 'grin', z: -2.5 });
        S1(0, t > w('Sternbild') ? 'AUS EINEM STERNBILD,' : 'DIESE STERNSCHNUPPEN …', .56); S2(t, tNicht, 'DAS ES NICHT MEHR GIBT!', .52, red); } },
    { s: tUnd - .05, e: bpar.s, light: NITE, cam: SKY(tUnd, bpar.s, -10.2, -9.6, 2), fx: () => { if (T > tRegnen) sparkle(0, -2.9, -2.3, tRegnen, .7, 10); },
      draw: t => { bgPass({ w: 'winter', met: t > tRegnen - .2 ? 2.6 : 1.2, metBig: 1.2 });
        P(mama, { x: -1.05, face: 1, pose: t > tRegnen ? 'cheer' : 'wave', expr: 'grin', jump: t > tRegnen ? hop(t) : 0 }); P(kid, { x: .2, face: 1, pose: 'up', expr: 'grin', z: -2.45, jump: t > tRegnen ? hop(t + .4) : 0 }); P(papa, { x: 1.15, face: -1, pose: t > tRegnen ? 'cheer' : 'idle', expr: 'grin' });
        S1(tUnd - .05, 'IN DER NACHT AUF MONTAG', .5); S2(t, tRegnen, 'REGNEN SIE WIEDER!', .56, gold); } },
    // paris 1795
    { s: bpar.s, e: tMit - .05, light: WARM, cam: C(bpar.s, tMit, -10.4, -9.7, -2, -.1, .1), fx: () => { if (T > tZehn) twinkleStars(tZehn); },
      draw: t => { bgPass({ w: 'obs', aim: .5 }); bigCal(-.2, -3.35, -2.3, .46, '1795', 'PARIS', gk(t1795 - .1), '#2a3a8a');
        P(astronom, { x: -1.15, face: 1, pose: t > tZehn ? 'point' : 'hold', item: t > tZehn ? null : 'quill', expr: 'grin' }); P(gehilfe, { x: 1.2, face: -1, pose: t > tZehn ? 'shock' : 'hold', item: 'book', expr: t > tZehn ? 'shock' : 'smile' });
        L1(bpar.s, 'PARIS, 1795', .62); L2(t, tZehn, 'ZEHNTAUSENDE STERNE!', .52, gold); } },
    { s: tMit - .05, e: bsk.s, light: WARM, cam: C(tMit, bsk.s, -10.0, -9.95, 2, -.5, -.4), fx: () => { if (T > tMQ) sparkle(-2.0, -4.0, -2.35, tMQ, .7, 10); },
      draw: t => { bgPass({ w: 'obs', aim: .35 + .3 * Math.sin(clamp((t - tViertel) / 1.5, 0, 1) * PI / 2) , desk: false });
        P(astronom, { x: -.55, face: -1, pose: t > tViertel ? 'point' : 'idle', expr: 'grin', arms: t > tViertel ? [-.2, -2.4] : null }); P(gehilfe, { x: .75, face: -1, pose: t > tMQ ? 'cheer' : 'idle', expr: 'grin', jump: t > tMQ ? hop(t) : 0 });
        LX(-.45, tMit - .05, 'SEIN WERKZEUG:', .6); LX2(-.45, t, tMQ, 'DER MAUERQUADRANT', .56, gold); } },
    // sky: ans Firmament
    { s: bsk.s, e: tEin - .05, light: NITE, cam: SKY(bsk.s, tEin, -10.4, -9.8, -2), fx: () => { if (T > tHimmel) sparkle(-.9, -2.2, -2.35, tHimmel, .5, 8); },
      draw: t => { bgPass({ w: 'winter', houses: false, scope: -2.4, cons: { boot: K(tBaer - .2, .6), drac: K(tDrache - .2, .6), names: 1 } });
        P(astronom, { x: -1.0, face: 1, pose: 'up', item: null, expr: 'grin' }); P(gehilfe, { x: 1.05, face: -1, pose: t > tBaer ? 'point' : 'idle', expr: 'grin', arms: t > tBaer ? [-.2, -2.5] : null });
        S1(bsk.s, 'AUS DANKBARKEIT: AN DEN HIMMEL!', .4); S2(t, tDrache, t > tBaer ? 'ZWISCHEN DRACHE & BÄRENHÜTER' : 'ZWISCHEN DRACHE …', .44, skyC); } },
    { s: tEin - .05, e: bit.s, light: NITE, cam: SKY(tEin, bit.s, -10.2, -9.6, 2), fx: () => { if (T > tGeb) { flash(tGeb, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'winter', houses: false, scope: -2.4, cons: { boot: 1, drac: 1, quad: K(tEin, 1.0), names: 1 } });
        P(astronom, { x: -1.0, face: 1, pose: t > tGeb ? 'cheer' : 'up', expr: 'grin', jump: t > tGeb ? hop(t) : 0 }); P(gehilfe, { x: 1.05, face: -1, pose: t > tGeb ? 'cheer' : 'idle', expr: 'grin', jump: t > tGeb ? hop(t + .3) : 0 });
        S1(tEin - .05, 'EIN NEUES STERNBILD:', .56); S2(t, tMQ2, 'DER MAUERQUADRANT!', .56, gold); } },
    // italy 1825
    { s: bit.s, e: tNach - .05, light: NITE, cam: SKY(bit.s, tNach, -10.4, -9.8, -2), fx: () => { if (T > tPloetz) flash(tPloetz, .2, '200,220,255'); },
      draw: t => { bgPass({ w: 'winter', met: t > tSchwarm - .3 ? 2.6 : .2, cons: { quad: t > tEcke - .2 ? .7 : 0 } }); bigCal(0, -3.15, -2.3, .4, '1825', 'JANUAR', gk(t1825 - .1), '#2a7a4a');
        P(italiener, { x: -1.05, face: 1, pose: t > tPloetz ? 'shock' : 'idle', expr: t > tPloetz ? 'shock' : 'neutral', hatLift: t > tPloetz && t < tPloetz + .6 ? .12 : 0 }); P(bauerin, { x: 1.1, face: -1, pose: t > tEcke ? 'point' : (t > tSchwarm ? 'shock' : 'idle'), expr: t > tSchwarm ? 'shock' : 'neutral', arms: t > tEcke ? [-.2, -2.5] : null });
        S1(bit.s, t > tItal ? 'EIN ITALIENER SIEHT …' : 'JANUAR 1825', .5); S2(t, tSchwarm, t > tEcke ? 'GENAU AUS DIESER ECKE!' : 'EINEN SCHWARM STERNSCHNUPPEN!', .42, skyC); } },
    { s: tNach - .05, e: bro.s, light: NITE, cam: SKY(tNach, bro.s, -10.2, -9.6, 2), fx: () => { if (T > tQuad) { sparkle(0, -2.7, -2.35, tQuad, .9, 12); flash(tQuad, .25, '255,240,200'); } },
      draw: t => { bgPass({ w: 'winter', met: 2.2, cons: { quad: 1, names: 1 } });
        P(italiener, { x: -1.05, face: 1, pose: t > tQuad ? 'cheer' : 'point', expr: 'grin', arms: t > tQuad ? null : [-.2, -2.5], jump: t > tQuad ? hop(t) : 0 }); P(bauerin, { x: 1.1, face: -1, pose: t > tQuad ? 'cheer' : 'idle', expr: 'grin', jump: t > tQuad ? hop(t + .3) : 0 });
        S1(tNach - .05, 'BENANNT NACH DEM STERNBILD:', .44); S2(t, tQuad, 'QUADRANTIDEN!', .72, gold); } },
    // rome 1922
    { s: bro.s, e: tNur - .05, light: DAY, cam: C(bro.s, tNur, -10.4, -9.7, -2), fx: () => { if (T > tRaeum) sparkle(0, -3.0, -2.35, tRaeum, .5, 8); },
      draw: t => { bgPass({ w: 'rome' });
        P(prof1, { x: -1.25, face: 1, pose: t > tRaeum ? 'point' : 'idle', expr: 'neutral' }); P(prof2, { x: 1.25, face: -1, pose: t > tRaeum ? 'hold' : 'idle', item: t > tRaeum ? 'scroll' : null, expr: 'smile' });
        L1(bro.s, 'ROM, 1922', .62); L2(t, tRaeum, 'DER HIMMEL WIRD AUFGERÄUMT', .46, gold); } },
    { s: tNur - .05, e: tDer - .05, light: DAY, cam: C(tNur, tDer, -10.2, -9.6, 2), fx: () => { if (T > tBleiben) sparkle(0, -2.9, -2.3, tBleiben, .6, 8); },
      draw: t => { bgPass({ w: 'rome' }); chartBoard(0, -2.85, -2.3, .78, { n: Math.floor(24 * K(t88 - .3, 1.2)), quad: 0, title: '88 STERNBILDER' });
        P(prof1, { x: -1.45, face: 1, pose: 'point', expr: 'neutral', z: -2.7 }); P(prof3, { x: 1.45, face: -1, pose: t > tBleiben ? 'wave' : 'idle', expr: 'smile', z: -2.7 });
        L1(tNur - .05, 'NUR 88 STERNBILDER …', .52); L2(t, tBleiben, '… DÜRFEN BLEIBEN', .56, green); } },
    { s: tDer - .05, e: bwh.s, light: DAY, cam: C(tDer, bwh.s, -10.2, -9.95, -2), fx: () => { if (T > tRaus) flash(tRaus, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'rome' }); chartBoard(0, -2.85, -2.3, .78, { n: 24, quad: K(tRaus - .3, .45), title: '88 STERNBILDER' });
        if (t > tRaus) stampText(.2, -2.4, -2.25, tRaus, 'GESTRICHEN!', .5, red);
        P(prof1, { x: -1.45, face: 1, pose: t > tFliegt ? 'point' : 'idle', expr: 'neutral', z: -2.7 }); P(prof2, { x: 1.45, face: -1, pose: t > tRaus ? 'shock' : 'idle', expr: t > tRaus ? 'shock' : 'neutral', z: -2.7 });
        L1(tDer - .05, 'DER MAUERQUADRANT …', .54); L2(t, tFliegt, '… FLIEGT RAUS!', .66, red); } },
    // why
    { s: bwh.s, e: t1490 - .05, light: NITE, cam: SKY(bwh.s, t1490, -10.4, -9.8, -2), fx: () => { qmarks(0, -3.2, -2.4, bwh.s + .2, 3, .3); },
      draw: t => { bgPass({ w: 'winter', met: 1.4 });
        P(kid, { x: -.7, face: 1, pose: 'up', expr: 'neutral', z: -2.5 }); P(papa, { x: .9, face: -1, pose: t > tWirk ? 'shock' : 'idle', expr: t > tWirk ? 'worried' : 'neutral' });
        S1(bwh.s, 'WEISST DU, WOHER …', .54); S2(t, tWirk, 'SIE WIRKLICH KOMMEN?', .56, gold); } },
    { s: t1490 - .05, e: tDanach - .05, light: NITE, cam: SKY(t1490, tDanach, -10.2, -9.6, 2), fx: () => { if (T > tKomet) sparkle(1.2, -3.6, -2.35, tKomet, .8, 10); },
      draw: t => { bgPass({ w: 'east', comet: { x: 700, y: 420, k: K(tKomet - .8, .8) } }); bigCal(0, -3.0, -2.3, .4, '1490', 'OSTASIEN', gk(t1490 - .1), '#a8323a');
        P(guck1, { x: -1.35, face: 1, pose: t > tKomet ? 'point' : 'idle', expr: t > tKomet ? 'shock' : 'neutral', arms: t > tKomet ? [-.2, -2.5] : null }); P(guck2, { x: -.2, face: 1, pose: t > tKomet ? 'up' : 'idle', expr: t > tKomet ? 'grin' : 'neutral', z: -2.5 }); P(guck3, { x: 1.2, face: -1, pose: t > tKomet ? 'shock' : 'hold', item: t > tKomet ? null : 'scroll', expr: t > tKomet ? 'shock' : 'neutral' });
        S1(t1490 - .05, t > tChina ? 'CHINA, JAPAN, KOREA' : '1490', .56); S2(t, tKomet, 'EIN KOMET!', .68, skyC); } },
    { s: tDanach - .05, e: brk.s, light: NITE, cam: SKY(tDanach, brk.s, -10.2, -9.9, -2), fx: () => { if (T > tVersch) { flash(tVersch, .3, '255,90,70'); qmarks(1.0, -3.6, -2.4, tVersch + .2, 3, .3); } },
      draw: t => { bgPass({ w: 'east', comet: { x: 700, y: 420, k: 1 - K(tVersch - .1, .5) } });
        P(guck1, { x: -1.35, face: 1, pose: t > tVersch ? 'shock' : 'point', expr: t > tVersch ? 'shock' : 'grin' }); P(guck2, { x: -.2, face: 1, pose: t > tVersch ? 'shock' : 'up', expr: t > tVersch ? 'worried' : 'grin', z: -2.5 }); P(guck3, { x: 1.2, face: -1, pose: 'shock', expr: 'shock' });
        S1(tDanach - .05, 'DANACH …', .6); S2(t, tVersch, 'SPURLOS VERSCHWUNDEN!', .52, red); } },
    // rock 2003
    { s: brk.s, e: tVerm - .05, light: () => ({ night: .35 }), cam: C(brk.s, tVerm, -10.4, -9.7, -2), fx: () => { if (T > tDunkel) sparkle(.35, -3.0, -2.35, tDunkel, .5, 8); },
      draw: t => { bgPass({ w: 'ctrl' }); bigCal(1.2, -1.75, -2.28, .42, '2003', 'TELESKOP', gk(t2003 - .1), '#2a6ad0');
        monitorQ(.35, -2.95, -2.32, .62, () => { const k = K(tDunkel - .3, .5); X.beginPath(); X.ellipse(0, 0, 1.1, .45, -.2, 0, 2 * PI); X.strokeStyle = 'rgba(122,208,255,.6)'; X.lineWidth = .02; X.setLineDash([.06, .05]); X.stroke(); X.setLineDash([]);
          if (t > tKreist) { X.beginPath(); X.ellipse(0, 0, 1.12, .47, -.2, 0, 2 * PI); X.strokeStyle = 'rgba(255,214,120,.85)'; X.lineWidth = .05; X.stroke(); }
          const a = (t - brk.s) * .8; if (k > 0) rockShape(Math.cos(a) * 1.1 * Math.cos(-.2) - Math.sin(a) * .45 * Math.sin(-.2), Math.cos(a) * 1.1 * Math.sin(-.2) + Math.sin(a) * .45 * Math.cos(-.2), .16 * k, t); });
        P(forscherin, { x: -1.35, face: 1, pose: t > tDunkel ? 'point' : 'idle', expr: t > tDunkel ? 'grin' : 'smile', z: -2.7 });
        L1(brk.s, t > tTele ? 'EIN TELESKOP ENTDECKT …' : '2003', .52); L2(t, tDunkel, t > tKreist ? 'KREIST WIE DER SCHWARM!' : 'EINEN DUNKLEN BROCKEN', .48, t > tKreist ? gold : skyC); } },
    { s: tVerm - .05, e: tSeine - .05, light: () => ({ night: .35 }), cam: C(tVerm, tSeine, -10.2, -9.6, 2), fx: () => { if (T > tRest) sparkle(.35, -3.0, -2.35, tRest, .6, 10); },
      draw: t => { bgPass({ w: 'ctrl' }); monitorQ(.35, -2.95, -2.32, .62, () => { const g = K(tRest - .2, .6); X.save(); X.globalAlpha = .6 * g; X.translate(-.15, .05); X.scale(.0024, .0024); X.translate(-W / 2, -H * .3);
            comet({ x: W / 2, y: H * .3, k: 1 }, 0, 0); X.restore(); rockShape(-.15, .05, .2, t * .6); });
        P(forscherin, { x: -1.35, face: 1, pose: t > tRest ? 'cheer' : 'hold', item: t > tRest ? null : 'book', expr: 'grin', z: -2.7, jump: t > tRest ? hop(t) : 0 });
        L1(tVerm - .05, 'VERMUTLICH …', .6); L2(t, tRest, 'EIN REST DES KOMETEN!', .5, gold); } },
    { s: tSeine - .05, e: bgl.s, light: () => ({ night: .35 }), cam: C(tSeine, bgl.s, -10.4, -9.7, -2), fx: () => { if (T > tKreuzt) flash(tKreuzt, .2, '255,230,160'); },
      draw: t => { bgPass({ w: 'ctrl' }); monitorQ(.35, -2.95, -2.32, .62, () => {
          const sg = X.createRadialGradient(0, 0, .01, 0, 0, .2); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(.4, '#ffc840'); sg.addColorStop(1, 'rgba(255,160,40,0)'); X.fillStyle = sg; X.fillRect(-.2, -.2, .4, .4);
          X.beginPath(); X.ellipse(0, 0, .75, .5, 0, 0, 2 * PI); X.strokeStyle = 'rgba(122,208,255,.8)'; X.lineWidth = .02; X.stroke();
          const sk = K(tStaub - .2, .8); X.save(); X.rotate(1.2); for (let i = 0; i < 160 * sk; i++) { const a = i / 160 * 2 * PI, r = .95 + rnd(i) * .05; X.fillStyle = 'rgba(255,214,120,.85)'; X.fillRect(Math.cos(a) * 1.15 * r - .55, Math.sin(a) * .22 * r, .018, .018); } X.restore();
          const ea = -PI * .5 - .9 + 1.6 * K(tSeine, tJan - tSeine); const ex = Math.cos(ea) * .75, ey = Math.sin(ea) * .5; ell(ex, ey, .07, .07); X.fillStyle = '#3a8ad8'; X.fill(); X.strokeStyle = '#ffffff'; X.lineWidth = .012; X.stroke();
          if (t > tKreuzt) { X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('ERDE', ex, ey - .12); X.textAlign = 'left'; } });
        P(forscherin, { x: -1.35, face: 1, pose: t > tKreuzt ? 'point' : 'idle', expr: 'grin', z: -2.7 });
        L1(tSeine - .05, 'SEINE STAUBSPUR …', .56); L2(t, tKreuzt, 'KREUZT DIE ERDE IM JANUAR', .46, gold); } },
    // glow
    { s: bgl.s, e: bto.s, light: NITE, cam: SKY(bgl.s, bto.s, -10.0, -9.95, 2), fx: () => { if (T > tVergl) { flash(tVergl, .35, '255,240,220'); sparkle(0, -2.6, -2.35, tVergl, .8, 12); } },
      draw: t => { bgPass({ w: 'winter', met: 3.0, metBig: 1.7 });
        P(kid, { x: -.75, face: 1, pose: t > tRasen ? 'shock' : 'up', expr: t > tRasen ? 'shock' : 'grin', z: -2.5 }); P(mama, { x: .85, face: -1, pose: t > tVergl ? 'cheer' : 'point', expr: 'grin', arms: t > tVergl ? null : [-.2, -2.5] });
        S1(bgl.s, 'DIE KÖRNCHEN RASEN MIT', .5); S2(t, t41, t > tVergl ? '… UND VERGLÜHEN!' : '41 KM PRO SEKUNDE!', .56, t > tVergl ? gold : skyC); } },
    // tonight
    { s: bto.s, e: tAlso - .05, light: NITE, cam: C(bto.s, tAlso, -10.4, -9.7, -2), fx: () => { if (T > tHalb) sparkle(0, -3.1, -2.3, tHalb, .6, 8); },
      draw: t => { bgPass({ w: 'winter', met: .8 }); bigCal(0, -3.1, -2.3, .5, t > tHalb ? '4:30' : 'MO', t > tHalb ? 'UHR FRÜH' : '4. JANUAR', gk(tMo - .2), '#2a4a9a');
        P(papa, { x: -1.2, face: 1, pose: t > tWenige ? 'point' : 'idle', expr: 'grin' }); P(mama, { x: 1.2, face: -1, pose: 'hold', item: 'cup', expr: 'grin' }); P(kid, { x: .45, face: -1, pose: t > tHalb ? 'shock' : 'idle', expr: t > tHalb ? 'shock' : 'grin', z: -2.45 });
        L1(bto.s, 'NUR WENIGE STUNDEN!', .56); L2(t, tMo, 'MONTAG, CA. 4:30 UHR', .54, gold); } },
    { s: tAlso - .05, e: bpa.s, light: NITE, cam: SKY(tAlso, bpa.s, -10.2, -9.6, 2), fx: () => { if (T > tOben) sparkle(0, -2.9, -2.3, tOben, .7, 10); },
      draw: t => { bgPass({ w: 'winter', met: t > tOben - .3 ? 2.6 : 1 });
        P(papa, { x: -1.2, face: 1, pose: t > tOben ? 'up' : 'hold', expr: 'grin' }); P(kid, { x: -.2, face: 1, pose: t > tOben ? 'cheer' : 'idle', expr: 'grin', z: -2.45, jump: t > tOben ? hop(t) : 0 }); P(mama, { x: 1.15, face: -1, pose: t > tOben ? 'up' : 'wave', expr: 'grin' });
        S1(tAlso - .05, 'WARM ANZIEHEN …', .6); S2(t, tOben, '… UND NACH OBEN SCHAUEN!', .5, gold); } },
    // payoff
    { s: bpa.s, e: tNur2 - .05, light: NITE, cam: SKY(bpa.s, tNur2, -10.4, -9.8, -2), fx: () => { if (T > tGel) flash(tGel, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'winter', cons: { quad: 1, boot: .5, drac: .5, cross: K(tGel - .2, .4), gone: K(tGel + .3, .8), names: 0 }, comet: { x: 820, y: 330, k: .9 * (1 - K(tVersch2 - .2, .5)) } });
        P(astronom, { x: -1.05, face: 1, pose: t > tGel ? 'shock' : 'point', expr: t > tGel ? 'shock' : 'neutral', arms: t > tGel ? null : [-.2, -2.5] }); P(guck1, { x: 1.1, face: -1, pose: t > tVersch2 ? 'shock' : 'idle', expr: t > tVersch2 ? 'worried' : 'neutral' });
        S1(bpa.s, 'STERNBILD GELÖSCHT,', .56); S2(t, tKomet2, 'KOMET VERSCHWUNDEN …', .56, red); } },
    { s: tNur2 - .05, e: 9999, light: NITE, cam: SKY(tNur2, tNur2 + 5, -10.6, -9.8, -2), fx: () => { if (T > tKeiner) { flash(tKeiner, .4, '255,240,200'); sparkle(0, -2.9, -2.3, tKeiner, 1, 14); } },
      draw: t => { bgPass({ w: 'winter', met: t > tKeiner - .3 ? 3.4 : 2, metBig: 1.4 });
        for (const [x, fn, f] of [[-1.35, astronom, 1], [-.45, kid, 1], [.45, italiener, -1], [1.35, papa, -1]]) P(fn, { x, face: f, pose: t > tKeiner ? 'cheer' : 'up', expr: 'grin', jump: t > tKeiner ? hop(t + x) : 0, z: fn === kid ? -2.5 : -2.6 });
        S1(tNur2 - .05, 'NUR DEN STERNSCHNUPPEN …', .48); S2(t, tKeiner, 'HAT DAS KEINER GESAGT!', .52, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || (sh.cam === undefined ? 1560 : 1560);
}
const _spk = sparkle; sparkle = (x, y, z, t0, s = 1, n = 5) => _spk(x, y, z, t0, s * .45, n);
function twinkleStars(t0) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const d = T - t0 - rnd(i * 3) * 1.2; if (d < 0) continue; const x = 90 + rnd(i * 5) * 900, y = 150 + rnd(i * 7) * 500, a = Math.max(0, Math.sin(d * 5 + i)) * Math.min(1, d * 3);
    X.fillStyle = `rgba(255,240,180,${a})`; X.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 3 : 12, an = j * PI / 4; X.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } X.fill(); } X.restore(); }
build();
window.render = render;
