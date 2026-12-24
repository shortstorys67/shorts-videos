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
// Rauhnächte: keine Wäsche aufhängen. Generische Bauernfamilie, Geisterheer (Wilde Jagd, Anführer mit Schlapphut = Sagengestalt),
// Räuchern, Mond/Sonne-Lücke, Lostage, moderne Rauhnacht-Fans, Pointe mit Wäscheberg. Keine realen Personen, keine Marken/Logos.
// ---------- Figuren ----------
const bauer2 = o => Object.assign({ c: '#6a4a3a', hat: 'wool', must: '#5a3a26', belt: '#3a2a1e', shoe: '#2a1e18', seed: 501, h: 1.8, expr: 'grin' }, o);
const baeuerin = o => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 503, h: 1.66, expr: 'grin' }, o);
const bub = o => Object.assign({ c: '#c84a3a', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 505, h: 1.2, kid: true, expr: 'grin' }, o);
const oma = o => Object.assign({ c: '#5a4a6a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 507, h: 1.58, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 509, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'hair', belt: null, shoe: '#2a2230', seed: 511, h: 1.78, expr: 'grin' }, o);
const histo = o => Object.assign({ c: '#f2f2f4', hat: 'hair', must: '#d8d4dc', belt: null, shoe: '#2a2230', seed: 513, h: 1.76, expr: 'neutral' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
const MONTHS = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
// Wäscheleine mit Laken; sheets: [{x, w, a (0..1 sichtbar), lift (0..1 weggezogen)}]
function clothesline(x0, x1, z, sheets = [], wind = 1) {
  setLayer(z, 0);
  for (const x of [x0, x1]) { rect(x - .06, -2.5, .12, 2.5); X.fillStyle = col('#6a4a2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  const ry = x => -2.35 + .18 * (1 - Math.pow((2 * (x - x0) / (x1 - x0) - 1), 2));
  X.beginPath(); for (let i = 0; i <= 20; i++) { const x = lerp(x0, x1, i / 20); i ? X.lineTo(x, ry(x)) : X.moveTo(x, ry(x)); } X.strokeStyle = '#e8e0d0'; X.lineWidth = .025; X.stroke();
  for (const s of sheets) { if ((s.a ?? 1) <= 0) continue; const lift = s.lift || 0;
    X.save(); X.globalAlpha = s.a ?? 1; X.translate(lift * 2.2, -lift * 2.6); X.rotate(-lift * .5);
    const xa = s.x - s.w / 2, xb = s.x + s.w / 2, h = s.h || 1.0, ya = ry(xa), yb = ry(xb);
    X.beginPath(); X.moveTo(xa, ya);
    for (let i = 0; i <= 10; i++) { const x = lerp(xa, xb, i / 10); X.lineTo(x, ry(x)); }
    for (let i = 10; i >= 0; i--) { const u = i / 10, x = lerp(xa, xb, u) + Math.sin(T * 5 + u * 4) * .08 * wind, y = ry(lerp(xa, xb, u)) + h + Math.sin(T * 6 + u * 7 + s.x) * .07 * wind - u * .15 * wind; X.lineTo(x, y); }
    X.closePath(); X.fillStyle = s.c || '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    for (const u of [.33, .66]) { X.beginPath(); X.moveTo(lerp(xa, xb, u), ry(lerp(xa, xb, u)) + .05); X.quadraticCurveTo(lerp(xa, xb, u) + Math.sin(T * 5) * .05, ry(lerp(xa, xb, u)) + h * .6, lerp(xa, xb, u) + .05, ry(lerp(xa, xb, u)) + h * .9); X.strokeStyle = 'rgba(160,150,170,.5)'; X.lineWidth = .02; X.stroke(); }
    for (const x of [xa + .05, xb - .05]) { rect(x - .03, ry(x) - .06, .06, .12); X.fillStyle = '#c8a060'; X.fill(); }
    X.restore(); }
}
// Geist mit Schweif
function spook(x, y, z, s, a = 1, tilt = 0) { if (a <= 0) return; setLayer(z, 0);
  for (let k = 1; k <= 5; k++) { ell(x - k * .16 * s, y - .25 * s + Math.sin(T * 5 + k) * .03, (.24 - k * .035) * s, (.18 - k * .025) * s); X.fillStyle = `rgba(230,236,255,${.35 * a * (1 - k / 6)})`; X.fill(); }
  X.save(); X.translate(x, y); X.rotate(tilt); X.translate(-x, -y); ghostSpirit(x, y, z, s, a); X.restore(); }
// Anführer der Wilden Jagd (Sagengestalt): großer Geist mit Schlapphut und Speer
function huntLeader(x, y, z, s, a = 1) { if (a <= 0) return; spook(x, y, z, s, a);
  setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y + Math.sin(T * 4 + x) * .06); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .03;
  ell(0, -.6, .46, .09); X.fillStyle = '#2a3050'; X.fill(); X.stroke(); X.beginPath(); X.ellipse(0, -.62, .22, .2, 0, PI, 2 * PI); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.36, .1); X.lineTo(.6, -1.05); X.strokeStyle = '#8a6a4a'; X.lineWidth = .045; X.stroke(); X.beginPath(); X.moveTo(.6, -1.05); X.lineTo(.55, -.88); X.lineTo(.67, -.9); X.closePath(); X.fillStyle = '#c8ccd8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.restore(); }
function hunt(z, n, y0, speed, s = .5, a = .9, dir = 1) {
  for (let i = 0; i < n; i++) { const span = 16, x = dir * ((((T * speed + i * span / n + rnd(i) * 1.2) % span) + span) % span - span / 2); const y = y0 + Math.sin(i * 1.7) * .55 + Math.sin(T * 2.3 + i) * .12;
    spook(x, y, z, s * (.8 + .4 * rnd(i + 3)), a, -.15 * dir); }
}
function stormClouds(a = .5) { X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 9; i++) { const x = ((rnd(i) * 1500 + T * (30 + i * 9)) % 1600) - 260, y = 120 + rnd(i * 3) * 520;
    for (let j = 0; j < 4; j++) { X.beginPath(); X.ellipse(x + j * 90, y + Math.sin(j * 2) * 30, 140, 70, 0, 0, 2 * PI); X.fillStyle = `rgba(28,26,52,${a * .55})`; X.fill(); } } }
function pan(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .7 * s, '255,140,60', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.moveTo(-.4, -.05); X.quadraticCurveTo(0, .32, .4, -.05); X.closePath(); X.fillStyle = '#5a5a66'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.38, -.04); X.lineTo(.85, -.22); X.lineWidth = .07; X.strokeStyle = '#3a2a22'; X.stroke();
  for (let i = 0; i < 5; i++) { ell(-.25 + i * .12, -.06, .07, .04); X.fillStyle = i % 2 ? '#ff7a2a' : '#ffc04a'; X.fill(); }
  for (let i = 0; i < 4; i++) { ell(-.2 + i * .14, -.12, .06, .025, .4); X.fillStyle = '#3a6a3a'; X.fill(); }
  X.restore(); }
function bigSmoke(x, y, z, s, a = .7) { setLayer(z, 0); for (let i = 0; i < 9; i++) { const u = ((T * .35 + i / 9) % 1); ell(x + Math.sin(u * 6 + i) * .5 * s, y - u * 2.6 * s, (.25 + u * .8) * s, (.2 + u * .55) * s); X.fillStyle = `rgba(200,196,210,${a * (1 - u) * .7})`; X.fill(); } }
function moonDisc(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '200,215,255', .45 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = '#f4f0d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const [cx, cy, cr] of [[-.3, -.2, .18], [.25, .1, .14], [-.05, .35, .1]]) { ell(cx * r, cy * r, cr * r, cr * r); X.fillStyle = '#d8d2b4'; X.fill(); }
  for (const dx of [-.28, .28]) { ell(dx * r, -.05 * r, .06 * r, .1 * r); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(0, .15 * r, .25 * r, .2, PI - .2); X.lineWidth = .03; X.stroke(); X.restore(); }
function sunFace(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '255,210,90', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * .4);
  for (let i = 0; i < 12; i++) { X.save(); X.rotate(i * PI / 6); X.beginPath(); X.moveTo(-.12 * r, -1.05 * r); X.lineTo(0, -1.5 * r); X.lineTo(.12 * r, -1.05 * r); X.closePath(); X.fillStyle = '#ffb030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }
  X.rotate(-T * .4); ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const dx of [-.3, .3]) { ell(dx * r, -.1 * r, .07 * r, .11 * r); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(0, .1 * r, .35 * r, .2, PI - .2); X.lineWidth = .035; X.stroke(); X.restore(); }
function yearBar(x, y, z, len, k, c, txt) { if (k <= 0) return; setLayer(z, 0); const L = len * k; rect(x, y - .14, L, .28); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  if (k > .6) { X.font = `800 ${fitSize(txt, .19, Math.max(.3, L - .1))}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, x + L / 2, y + .07); X.textAlign = 'left'; } }
function nightRow(x, y, z, n, k, s = .16) { setLayer(z, 0); for (let i = 0; i < n; i++) { const kk = clamp(k * n - i, 0, 1); if (kk <= 0) continue; const xx = x + (i - (n - 1) / 2) * s * 2.3;
  X.save(); X.translate(xx, y + Math.sin(T * 3 + i) * .03); X.scale(eob(kk), eob(kk)); ell(0, 0, s, s); X.fillStyle = '#1e2350'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.arc(.02, 0, s * .6, -PI * .6, PI * .6); X.arc(-.08 * s / .16, 0, s * .5, PI * .5, -PI * .5, true); X.closePath(); X.fillStyle = '#ffe9a0'; X.fill(); X.restore(); } }
function monthCard(x, y, z, s, txt, k = 1, sun = 0, c = '#2f5fb0') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * eob(k), s * eob(k)); X.rotate(Math.sin(x * 3) * .06);
  rect(-.4, -.46, .8, .92); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.4, -.46, .8, .26); X.fillStyle = c; X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText(txt, 0, -.27);
  if (sun) { for (let i = 0; i < 8; i++) { X.save(); X.translate(0, .12); X.rotate(i * PI / 4 + T); rect(-.025, -.27, .05, .09); X.fillStyle = '#ffb030'; X.fill(); X.restore(); } ell(0, .12, .16, .16); X.fillStyle = '#ffd84a'; X.fill(); X.stroke(); }
  else { ell(0, .12, .13, .13); X.fillStyle = '#ffe9a0'; X.fill(); X.stroke(); }
  X.restore(); X.textAlign = 'left'; }
function bookStack(x, z, n, s = 1) { setLayer(z, 0); const cs = ['#c8323a', '#2f6fd0', '#3a9a5a', '#e8b830', '#8a4ab0', '#e0703a'];
  for (let i = 0; i < n; i++) { const w = (.9 + rnd(i) * .3) * s, h = .16 * s, y = -(i + 1) * h; X.save(); X.translate(x + (rnd(i * 5) - .5) * .12 * s, y); X.rotate((rnd(i * 7) - .5) * .08);
    rect(-w / 2, 0, w, h); X.fillStyle = cs[i % 6]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); rect(-w / 2 + .06, h * .35, w * .55, h * .25); X.fillStyle = 'rgba(255,240,200,.7)'; X.fill(); X.restore(); } }
function phoneR(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.05);
  X.beginPath(); X.roundRect(-.32, -.6, .64, 1.2, .1); X.fillStyle = '#22202a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.roundRect(-.27, -.52, .54, 1.04, .05); X.fillStyle = '#3a2a5a'; X.fill();
  rect(-.05, -.02, .1, .26); X.fillStyle = '#f4ead0'; X.fill(); X.beginPath(); X.moveTo(-.04, -.03); X.quadraticCurveTo(Math.sin(T * 12) * .03, -.2, .04, -.03); X.fillStyle = '#ffb030'; X.fill();
  for (let i = 0; i < 3; i++) { const u = ((T * .6 + i / 3) % 1); X.save(); X.translate(.12 + i * .03, .3 - u * .7); X.scale(.6, .6); X.globalAlpha = 1 - u; X.beginPath(); X.moveTo(0, .06); X.bezierCurveTo(-.12, -.04, -.04, -.14, 0, -.06); X.bezierCurveTo(.04, -.14, .12, -.04, 0, .06); X.fillStyle = '#ff5a7a'; X.fill(); X.restore(); }
  X.restore(); }
function cards(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  for (let i = -1; i <= 1; i++) { X.save(); X.rotate(i * .3); X.translate(0, -.3); rect(-.2, -.32, .4, .64); X.fillStyle = '#2a2a6a'; X.fill(); X.strokeStyle = '#e8c860'; X.lineWidth = .03; X.stroke(); star(0, 0, z, .08, 1); X.restore(); }
  X.restore(); }
function basket(x, z, s, over = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  const cs = ['#3a7ab0', '#e05a5a', '#f0c030', '#6aa84a', '#f4f0e8', '#8a5ab0'];
  for (let i = 0; i < 9 * over; i++) { ell((rnd(i) - .5) * .9, -.75 - rnd(i * 3) * .45 * over, .22, .14, rnd(i * 5) * 2); X.fillStyle = cs[i % 6]; X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-.55, -.8); X.lineTo(.55, -.8); X.lineTo(.45, 0); X.lineTo(-.45, 0); X.closePath(); X.fillStyle = '#b8884a'; X.fill(); X.stroke();
  for (let j = 1; j < 4; j++) { X.beginPath(); X.moveTo(-.55 + j * .025, -.8 + j * .2); X.lineTo(.55 - j * .025, -.8 + j * .2); X.strokeStyle = '#8a5a2a'; X.lineWidth = .025; X.stroke(); }
  X.restore(); }
function sofa(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.roundRect(-1.4, -1.25, 2.8, .7, .2); X.fillStyle = '#7a4a6a'; X.fill(); X.stroke(); X.beginPath(); X.roundRect(-1.5, -.65, 3.0, .5, .15); X.fillStyle = '#8a5a7a'; X.fill(); X.stroke();
  for (const dx of [-1.5, 1.2]) { X.beginPath(); X.roundRect(dx, -.95, .3, .8, .12); X.fillStyle = '#6a3a5a'; X.fill(); X.stroke(); } X.restore(); }
function door(x, z, s = 1, lit = 1) { setLayer(z); X.save(); rect(x - .6 * s, -2.1 * s, 1.2 * s, 2.1 * s); fillInk(col('#6a4228'), 2.4, PLUM); if (lit) { rect(x - .3 * s, -1.8 * s, .6 * s, .5 * s); X.fillStyle = '#ffd27a'; X.fill(); ink(2, PLUM); } X.restore(); }
// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'farm') { village(); setLayer(9); rect(-5, -4.2, 10, 4.2); fillInk(col('#c9b48a'), 2.6, PLUM); X.beginPath(); X.moveTo(-5.6, -4.2); X.lineTo(0, -7.4); X.lineTo(5.6, -4.2); X.closePath(); fillInk(col('#7a4a3a'), 2.6, PLUM);
    for (const wx of [-3, 3]) { rect(wx - .6, -3.2, 1.2, 1.1); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#5a6a8a'); X.fill(); ink(2, PLUM); }
    door(0, 9, 1.4, NIGHT > .3); setLayer(6, 0); for (let i = 0; i < 12; i++) { ell(-4 + i * .7, -.02, .5, .06); X.fillStyle = col('#eef2f8'); X.fill(); } return; }
  if (w === 'storm') { village(); return; }
  if (w === 'stube') { parlor({ wall: '#7a5a3e', wall2: '#6a4a32' }); windowAt(-2.4, -1.5, 8, 1.6, 2.0, '#141a40');
    setLayer(8, 0); rect(1.8, -3.1, 1.2, .08); X.fillStyle = col('#5a3a22'); X.fill(); for (let i = 0; i < 3; i++) { rect(1.95 + i * .35, -3.45, .2, .35); X.fillStyle = col(['#c8a868', '#3a6a3a', '#a86a3a'][i]); X.fill(); ink(1.6, PLUM); }
    return; }
  if (w === 'cosmos') { sky(); ridge(4200, '#2a3460', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#3a4878', -60, 60, 0.0026, 5.3, .3); lawn(600, '#cfd8e8');
    for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)); lawn(30, '#dde4ee', -60, 60); return; }
  if (w === 'modern') { modernRoom(); setLayer(8, 0); for (let i = 0; i < 10; i++) { ell(-3.8 + i * .85, -3.4 + Math.sin(i * 1.3) * .1, .06, .06); X.fillStyle = ['#ffd84a', '#ff9a6a', '#ffe9a0'][(i + Math.floor(T * 2)) % 3]; X.fill(); } return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bsh = B('sheet'), bsm = B('smoke'), bg = B('gap'), bl = B('los'), bt = B('today'), bp = B('payoff');
  const tRauh = w('Rauhnächte'), tUnd = w('Und'), tStreng = w('strenge'), tBlo = w('Bloß'), tKeine = w('keine'), tWae = w('Wäsche'),
    tWeis = w('Weißt'), tIn = w('In', bw.s), tZw = w('zwölf', bw.s), tRast = w('rast'), tWild = w('Wilde'), tEin = w('Ein', bw.s), tToten = w('Toten'), tDaem = w('Dämonen'), tWotan = w('Wotan'), tWer = w('Wer', bw.s), tDrin = w('drinnen'), tFenst = w('Fenster'),
    tFlat = w('Flatterte'), tLaken = w('Laken'), tGeist = w('Geist', bsh.s), tVerf = w('verfangen'), tSchl = w('Schlimmer'), tNimmt = w('nimmt'), tAls = w('Als', bsh.s), tLeich = w('Leichentuch'), tHaus = w('Haus', bsh.s),
    tAlso = w('Also', bsm.s), tLeer = w('leer'), tStatt = w('Stattdessen'), tRaeu = w('räucherten'), tWach = w('Wacholder'), tWeih = w('Weihrauch'), tViel = w('Vielleicht'), tName = w('Name'), tRauch = w('Rauchnächte'),
    tAber = w('Aber', bg.s), tGenau = w('genau'), tEine = w('Eine', bg.s), tMond = w('Mondmonate'), t354 = w('354'), tDas = w('Das', bg.s), tElf = w('elf', bg.s), tDiese = w('Diese', bg.s), tLuecke = w('Lücke'), tZwN = w('zwölf', tLuecke), tZwJ = w('zwischen', bg.s),
    tJede = w('jede', bl.s), tMonat = w('Monat', bl.s), tSchien = w('Schien'), tSonne = w('Sonne', bl.s), tGut = w('gut', bl.s),
    tHeute = w('Heute', bt.s), tRies = w('riesiges'), tCome = w('Comeback'), tSeit = w('Seit'), t2007 = w('2007'), t350 = w('350'), tSuch = w('Suchanfragen'), tVerz = w('verzehnfacht'), tDazu = w('Dazu', bt.s), tOrak = w('Orakelkarten'), tTik = w('TikTok'),
    tOb = w('Ob', bp.s), tGerm = w('Germanen'), tUns = w('unsicher'), tAberP = w('Aber', bp.s), tGar = w('garantiert'), tZwischenP = w('Zwischen', bp.s), tKeineP = w('keine', bp.s), tNur = w('Nur', bp.s), tGeistP = w('Geist', bp.s), tFaul = w('Faulheit');
  KICKS = [[tRauh, 8], [tStreng, 8], [tBlo, 12], [tWae, 14], [tWeis, 8], [tWild, 12], [tDaem, 10], [tWotan, 14], [tDrin, 8], [tFenst, 10], [tLaken, 8], [tVerf, 10], [tNimmt, 14], [tLeich, 16],
    [tLeer, 8], [tRaeu, 10], [tWeih, 8], [tRauch, 12], [tGenau, 8], [t354, 12], [tElf, 12], [tLuecke, 10], [tZwJ, 14], [tJede, 8], [tMonat, 10], [tSonne, 10], [tGut, 8],
    [tRies, 10], [tCome, 12], [t350, 10], [tVerz, 14], [tOrak, 8], [tTik, 8], [tUns, 10], [tGar, 10], [tKeineP, 12], [tGeistP, 8], [tFaul, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tWild - .1, b: tWild + .8, amp: 1.5 }, { a: tWotan - .1, b: tWotan + .7, amp: 1.7 }, { a: tNimmt - .1, b: tNimmt + .6, amp: 1.5 }, { a: tLeich - .1, b: tLeich + .8, amp: 1.8 }, { a: tFaul - .1, b: tFaul + .7, amp: 1.5 }];
  DANGER = [tKeine, tWotan, tLeich];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .1, night: .9 }), DAY = () => ({ gold: .25 }), WARM = () => ({ gold: .55, night: .2 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const SH = (xs, lift = []) => xs.map((x, i) => ({ x, w: .95, lift: lift[i] || 0 }));
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { snowfall(120); sparkle(0, -3.1, -2.3, tRauh, .5, 8); },
      draw: t => { bgPass({ w: 'farm' }); P(bauer2, { x: -1.1, face: 1, pose: 'point' }); P(baeuerin, { x: 1.1, face: -1, pose: 'hold' }); P(bub, { x: .1, z: -2.75, face: 1, pose: 'cheer', jump: hop(t) });
        nightRow(0, -3.0, -2.3, 12, clamp((t - tRauh + .2) / 1.4, 0, 1), .13);
        L1(-1, 'DIE RAUHNÄCHTE', .6); L2(t, tRauh + .3, 'BEGINNEN JETZT!', .54); } },
    { s: tUnd - .05, e: bw.s, light: NITE, cam: C(tUnd, bw.s, -10.1, -9.5, 2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -1.9, t < tBlo ? SH([-.6]) : []); P(baeuerin, { x: -.9, face: 1, pose: t > tBlo ? 'shock' : 'hold', expr: t > tBlo ? 'shock' : 'grin' }); P(oma, { x: 1.1, face: -1, pose: t > tBlo ? 'push' : 'point', expr: 'worried' });
        banSign(.2, -3.15, -2.3, .75, gk(tKeine - .1));
        L1(tUnd - .05, 'STRENGE REGEL:', .54); L2(t, tKeine, 'KEINE WÄSCHE!', .58, '#ff5a4a'); } },
    // why
    { s: bw.s, e: tIn - .05, light: ROOM, cam: C(bw.s, tIn, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.2, -2.4, bw.s + .1, 3, .38); },
      draw: t => { bgPass({ w: 'stube' }); P(bub, { x: -.6, z: -2.75, face: 1, pose: 'idle', expr: 'worried' }); P(oma, { x: 1.0, face: -1, pose: 'point' });
        L1(bw.s, 'WEISST DU, WARUM?', .52); } },
    { s: tIn - .05, e: tEin - .05, light: DARK, cam: C(tIn, tEin, -10.3, -9.6, 2), fx: () => { stormClouds(.8); snowfall(90); },
      draw: t => { bgPass({ w: 'storm' }); hunt(-1.2, 7, -3.5, 4.2, .75, clamp((t - tRast + .3) / .5, 0, 1)); P(bauer2, { x: -1.15, face: 1, pose: t > tWild ? 'shock' : 'point', expr: t > tWild ? 'shock' : 'neutral' }); P(bub, { x: 1.0, z: -2.75, face: -1, pose: t > tWild ? 'shock' : 'idle', expr: 'shock' });
        if (t < tRast) nightRow(0, -3.0, -2.3, 12, 1, .13);
        L1(tIn - .05, '12 NÄCHTE LANG', .52); L2(t, tWild, 'DIE WILDE JAGD!', .56, '#ff9a4a'); } },
    { s: tEin - .05, e: tWer - .05, light: DARK, cam: C(tEin, tWer, -10.0, -9.5, -2), fx: () => { stormClouds(.9); if (T > tWotan) flash(tWotan - .05, .5, '200,210,255'); },
      draw: t => { bgPass({ w: 'storm' }); hunt(-1.4, 8, -2.4, 5.0, .75, 1); huntLeader(.15, -2.95, -2.3, 1.05, gk(tWotan - .3)); P(oma, { x: -1.2, face: 1, pose: 'shock', expr: 'shock' }); P(bub, { x: 1.15, z: -2.75, face: -1, pose: 'shock', expr: 'shock' });
        L1(tEin - .05, 'TOTE & DÄMONEN', .52); L2(t, tWotan, 'ANGEFÜHRT VON WOTAN', .44, '#ff5a4a'); } },
    { s: tWer - .05, e: bsh.s, light: ROOM, cam: C(tWer, bsh.s, -10.2, -9.6, 2), fx: () => { if (T > tFenst) sparkle(-1.4, -2.6, -2.4, tFenst, .3, 5); },
      draw: t => { bgPass({ w: 'stube' }); setLayer(7.9, 0); ghost(.9, () => { for (let i = 0; i < 3; i++) spook(-3.4 + ((T * 1.6 + i * 1.1) % 3.2), -2.2 + Math.sin(i * 2) * .3, 7.9, .35, .9); });
        P(baeuerin, { x: 1.0, face: -1, pose: 'push', expr: 'worried' }); P(bub, { x: -.2, z: -2.75, face: -1, pose: 'shock', expr: 'shock' }); deskT(0, -2.3, 2.0);
        L1(tWer - .05, 'DRINNEN BLEIBEN!', .54); L2(t, tFenst, 'NICHT RAUSSCHAUEN!', .48, '#ff9a4a'); } },
    // sheet
    { s: bsh.s, e: tSchl - .05, light: NITE, cam: C(bsh.s, tSchl, -10.4, -9.7, -2), fx: () => { snowfall(100); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -2.2, SH([-.7, .6]), 1.8); spook(lerp(-3.5, .4, clamp((t - tGeist + .3) / .9, 0, 1)), -2.9, -2.25, .55, clamp((t - tGeist + .4) / .4, 0, 1));
        P(bauer2, { x: -1.4, face: 1, pose: t > tVerf ? 'shock' : 'idle', expr: t > tVerf ? 'shock' : 'grin' });
        L1(bsh.s, 'EIN WEISSES LAKEN …', .5); L2(t, tVerf, 'GEIST VERFÄNGT SICH!', .46, '#ff9a4a'); } },
    { s: tSchl - .05, e: tAls - .05, light: DARK, cam: C(tSchl, tAls, -10.1, -9.5, 2), fx: () => { snowfall(100); stormClouds(.6); },
      draw: t => { bgPass({ w: 'farm' }); const lf = clamp((t - tNimmt + .1) / 1.2, 0, 1); clothesline(-1.9, 1.9, -2.2, SH([-.7, .6], [0, lf]), 2.2); spook(.6 + lf * 2.2, -2.95 - lf * 2.6, -2.25, .6, 1, -.3);
        P(bauer2, { x: -1.05, face: 1, pose: 'shock', expr: 'shock' }); P(baeuerin, { x: -.2, z: -2.7, face: 1, pose: t > tNimmt ? 'shock' : 'idle', expr: 'shock' });
        L1(tSchl - .05, 'SCHLIMMER NOCH:', .52); L2(t, tNimmt, 'ER NIMMT ES MIT!', .54, '#ff5a4a'); } },
    { s: tAls - .05, e: bsm.s, light: DARK, cam: C(tAls, bsm.s, -10.3, -9.6, -2), fx: () => { if (T > tLeich) flash(tLeich - .05, .4, '200,210,255'); },
      draw: t => { bgPass({ w: 'stube' }); P(bauer2, { x: -1.15, face: 1, pose: 'shock', expr: 'worried' }); P(baeuerin, { x: 1.15, face: -1, pose: 'shock', expr: 'worried' }); P(bub, { x: .1, z: -2.75, face: 1, pose: 'idle', expr: 'worried' });
        setLayer(-2.3, 0); X.save(); const k = gk(tLeich - .2); if (k > 0) { X.translate(0, -3.0 + Math.sin(T * 3) * .05); X.scale(k, k); X.beginPath(); X.moveTo(-.55, -.4); X.quadraticCurveTo(0, -.75, .55, -.4); X.lineTo(.6, .45); for (let i = 0; i < 5; i++) X.quadraticCurveTo(.6 - i * .24 - .12, .58 + (i % 2) * .08, .6 - (i + 1) * .24, .45); X.closePath(); X.fillStyle = '#eef0f4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); for (const dx of [-.16, .16]) { ell(dx, -.25, .05, .08); X.fillStyle = PLUM; X.fill(); } } X.restore();
        L1(tAls - .05, 'ALS LEICHENTUCH', .54); L2(t, tHaus - .2, 'FÜR JEMANDEN IM HAUS', .44, '#ff5a4a'); } },
    // smoke
    { s: bsm.s, e: tStatt - .05, light: NITE, cam: C(bsm.s, tStatt, -10.4, -9.7, 2), fx: () => { snowfall(80); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -2.2, []); P(baeuerin, { x: -1.0, face: 1, pose: 'cheer' }); P(oma, { x: 1.1, face: -1, pose: 'point', expr: 'grin' }); basket(.2, -2.55, .7, .6);
        L1(bsm.s, 'ALSO:', .6); L2(t, tLeer, 'DIE LEINE BLEIBT LEER', .46, '#9ae04a'); } },
    { s: tStatt - .05, e: tViel - .05, light: WARM, cam: C(tStatt, tViel, -10.1, -9.5, -2), fx: () => { if (T > tWeih) sparkle(.6, -2.6, -2.3, tWeih, .4, 6); },
      draw: t => { bgPass({ w: 'stube' }); bigSmoke(.55, -1.4, -2.35, .8, clamp((t - tRaeu + .3) / .6, 0, 1)); P(bauer2, { x: -.9, face: 1, pose: 'hold' }); pan(-.15, -1.15, -2.4, .7, gk(tRaeu - .3)); P(bub, { x: 1.2, z: -2.75, face: -1, pose: 'cheer', jump: hop(t) });
        L1(tStatt - .05, 'HAUS AUSRÄUCHERN', .5); L2(t, tWach, t < tWeih - .1 ? 'MIT WACHOLDER' : '… UND WEIHRAUCH', .5, '#ffe14d'); } },
    { s: tViel - .05, e: bg.s, light: WARM, cam: C(tViel, bg.s, -10.3, -9.6, 2), fx: () => { },
      draw: t => { bgPass({ w: 'stube' }); bigSmoke(-1.2, -1.2, -2.2, 1.1, .8); bigSmoke(1.2, -1.2, -2.2, 1.1, .8); P(oma, { x: -1.0, face: 1, pose: 'point' }); P(bauer2, { x: 1.05, face: -1, pose: 'hold' }); pan(.5, -1.15, -2.4, .7, 1);
        if (t > tName) qmarks(0, -3.1, -2.4, tName, 2, .3);
        L1(tViel - .05, 'DER NAME?', .6); L2(t, tRauch, 'RAUCH-NÄCHTE!', .58, '#ff9a4a'); } },
    // gap
    { s: bg.s, e: tMond - .3, light: NITE, cam: C(bg.s, tMond, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.5, -2.4, tGenau, 3, .34); },
      draw: t => { bgPass({ w: 'cosmos' }); P(bub, { x: -.9, z: -2.75, face: 1, pose: 'point', expr: 'worried' }); P(oma, { x: 1.0, face: -1, pose: 'idle' }); nightRow(0, -2.7, -2.3, 12, clamp((t - bg.s) / 1.2, 0, 1), .13);
        L1(bg.s, 'WARUM 12 NÄCHTE?', .52); } },
    { s: tMond - .3, e: tDas - .05, light: NITE, cam: C(tMond, tDas, -10.2, -9.6, 2), fx: () => { sparkle(.5, -2.7, -2.3, t354, .5, 7); },
      draw: t => { bgPass({ w: 'cosmos' }); moonDisc(-.5, -2.9, -2.3, .45, gk(tMond - .4)); bigCal(.55, -2.75, -2.3, .7, '354', 'TAGE', gk(t354 - .15), '#4a5ab0'); P(oma, { x: -1.2, face: 1, pose: 'up' }); P(bub, { x: 1.2, z: -2.75, face: -1, pose: 'cheer' });
        L1(tMond - .3, '12 MONDMONATE =', .5); L2(t, t354, 'NUR 354 TAGE', .56); } },
    { s: tDas - .05, e: tDiese - .05, light: DAY, cam: C(tDas, tDiese, -10.4, -9.7, -2), fx: () => { if (T > tElf) flash(tElf - .05, .35, '255,220,120'); },
      draw: t => { bgPass({ w: 'cosmos' }); sunFace(-.5, -2.9, -2.3, .42, gk(tDas - .1)); bigCal(.55, -2.75, -2.3, .7, '365', 'TAGE', gk(tDas + .1), '#e0a030'); P(bauer2, { x: -1.2, face: 1, pose: 'point' }); P(bub, { x: 1.2, z: -2.75, face: -1, pose: t > tElf ? 'shock' : 'idle', expr: t > tElf ? 'shock' : 'grin' });
        L1(tDas - .05, 'DAS SONNENJAHR:', .52); L2(t, tElf, '+ 11 TAGE', .62, '#ff9a4a'); } },
    { s: tDiese - .05, e: bl.s, light: NITE, cam: C(tDiese, bl.s, -10.2, -9.6, 2), fx: () => { if (T > tZwJ) sparkle(1.0, -2.6, -2.3, tZwJ, .5, 8); },
      draw: t => { bgPass({ w: 'cosmos' }); const L = 2.6, x0 = -1.3; yearBar(x0, -3.05, -2.3, L * 354 / 365, gk(tDiese - .2), '#a8b4f0', 'MONDJAHR'); yearBar(x0, -2.6, -2.3, L, gk(tDiese), '#ffd84a', 'SONNENJAHR');
        if (t > tLuecke - .2) { setLayer(-2.3, 0); const a = .55 + .45 * Math.sin(T * 8); rect(x0 + L * 354 / 365, -3.19, L * 11 / 365 + .02, .28); X.fillStyle = `rgba(255,70,70,${a})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); nightRow(x0 + L + .1, -3.5, -2.3, 3, clamp((t - tZwN + .2) / .5, 0, 1), .07); }
        P(oma, { x: -1.2, face: 1, pose: 'point' }); P(bauer2, { x: 1.25, face: -1, pose: t > tZwJ ? 'cheer' : 'idle' });
        L1(tDiese - .05, 'DIE LÜCKE: 12 NÄCHTE', .44); L2(t, tZwJ, 'ZWISCHEN DEN JAHREN', .46); } },
    // los
    { s: bl.s, e: tSchien - .05, light: NITE, cam: C(bl.s, tSchien, -10.4, -9.7, -2), fx: () => { snowfall(60); },
      draw: t => { bgPass({ w: 'cosmos' }); for (let i = 0; i < 12; i++) monthCard(-1.25 + (i % 6) * .5, -3.15 + Math.floor(i / 6) * .62, -2.3, .5, MONTHS[i], clamp((t - tJede + .1 - i * .12) / .3, 0, 1));
        P(oma, { x: -1.25, face: 1, pose: 'point' }); P(bub, { x: 1.25, z: -2.75, face: -1, pose: 'cheer' });
        L1(bl.s, 'JEDE NACHT =', .56); L2(t, tMonat, 'EIN MONAT IM NEUEN JAHR', .4); } },
    { s: tSchien - .05, e: bt.s, light: DAY, cam: C(tSchien, bt.s, -10.2, -9.6, 2), fx: () => { if (T > tGut) sparkle(0, -2.8, -2.3, tGut, .6, 8); },
      draw: t => { bgPass({ w: 'cosmos' }); monthCard(0, -2.85, -2.3, 1.2, 'MAI', gk(tSchien - .1), t > tSonne - .1); P(bauer2, { x: -1.1, face: 1, pose: t > tGut ? 'cheer' : 'point' }); P(baeuerin, { x: 1.1, face: -1, pose: t > tGut ? 'cheer' : 'idle' });
        L1(tSchien - .05, 'SCHIEN DIE SONNE?', .5); L2(t, tGut, 'GUTER MONAT!', .58, '#9ae04a'); } },
    // today
    { s: bt.s, e: tSeit - .05, light: ROOM, cam: C(bt.s, tSeit, -10.4, -9.7, -2), fx: () => { sparkle(0, -3.0, -2.3, tCome, .6, 8); },
      draw: t => { bgPass({ w: 'modern' }); bigSmoke(1.0, -1.2, -2.3, .5, .6); P(fan, { x: -1.0, face: 1, pose: 'cheer', jump: hop(t) }); P(typ, { x: 1.1, face: -1, pose: 'hold', expr: 'grin' }); cards(0.1, -2.75, -2.3, .9, gk(tRies - .2));
        L1(bt.s, 'HEUTE:', .6); L2(t, tCome, 'RIESIGES COMEBACK', .5); } },
    { s: tSeit - .05, e: tDazu - .05, light: ROOM, cam: C(tSeit, tDazu, -10.2, -9.6, 2), fx: () => { if (T > tVerz) sparkle(.5, -3.0, -2.3, tVerz, .6, 8); },
      draw: t => { bgPass({ w: 'modern' }); bookStack(-.5, -2.3, Math.floor(clamp((t - t2007) / 1.4, 0, 1) * 14)); if (t > tSuch - .1) bigCal(.75, -2.9, -2.3, .7, '× 10', 'SUCHANFRAGEN', gk(tSuch), '#8a4ab0');
        P(fan, { x: -1.35, face: 1, pose: 'point' }); P(typ, { x: 1.35, face: -1, pose: t > tVerz ? 'shock' : 'idle', expr: t > tVerz ? 'shock' : 'grin' });
        L1(tSeit - .05, 'SEIT 2007:', .58); if (t < tSuch - .1) L2(t, t350, 'ÜBER 350 BÜCHER', .52); else L2(t, tVerz, 'VERZEHNFACHT!', .58, '#ff9a4a'); } },
    { s: tDazu - .05, e: bp.s, light: ROOM, cam: C(tDazu, bp.s, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'modern' }); bigSmoke(-.6, -1.6, -2.35, .5, .7); pan(-.6, -1.55, -2.35, .6, gk(tDazu - .2)); cards(.0, -2.85, -2.3, .75, gk(tOrak - .2)); phoneR(.6, -2.6, -2.3, .7, gk(tTik - .2));
        P(fan, { x: -1.2, face: 1, pose: 'hold' }); P(typ, { x: 1.25, face: -1, pose: 'cheer' });
        L1(tDazu - .05, 'RÄUCHERSETS & KARTEN', .44); L2(t, tTik, 'RITUALE IM NETZ', .52); } },
    // payoff
    { s: bp.s, e: tAberP - .05, light: WARM, cam: C(bp.s, tAberP, -10.4, -9.7, 2), fx: () => { qmarks(.2, -3.4, -2.4, tUns - .2, 3, .34); },
      draw: t => { bgPass({ w: 'stube' }); ghost(.45, () => P(bauer2, { x: .4, z: -2.5, face: -1, pose: 'idle', hat: 'hood', c: '#7a6a4a', seed: 521 })); P(histo, { x: -1.15, face: 1, pose: 'hold', item: 'scroll', expr: t > tUns ? 'worried' : 'neutral' });
        L1(bp.s, 'SCHON DIE GERMANEN?', .46); L2(t, tUns, 'UNSICHER!', .62, '#ff9a4a'); } },
    { s: tAberP - .05, e: tNur - .05, light: ROOM, cam: C(tAberP, tNur, -10.2, -9.6, -2), fx: () => { if (T > tKeineP) sparkle(0, -2.9, -2.3, tKeineP, .5, 7); },
      draw: t => { bgPass({ w: 'modern' }); sofa(0, -2.0, .9); basket(1.25, -2.4, .9, 1.4); P(typ, { x: -.4, z: -2.55, face: 1, pose: t > tKeineP ? 'cheer' : 'idle', expr: 'grin' }); banSign(1.25, -3.6, -2.3, .5, gk(tKeineP - .1));
        L1(tAberP - .05, 'ÜBERLEBT HAT:', .54); L2(t, tKeineP, 'KEINE WÄSCHE!', .58, '#ff5a4a'); } },
    { s: tNur - .05, e: 9999, light: ROOM, cam: C(tNur, tNur + 4, -10.3, -9.6, 2), fx: () => { sparkle(.9, -2.6, -2.35, tFaul, .5, 8); },
      draw: t => { bgPass({ w: 'modern' }); sofa(0, -2.0, .9); basket(1.2, -2.4, 1.0, 1.6); P(typ, { x: -.6, z: -2.55, face: 1, pose: 'cheer', expr: 'grin' });
        spook(1.0, -2.45 + Math.sin(T * 2) * .05, -2.35, .85, gk(tGeistP - .2)); if (t > tFaul - .2) { setLayer(-2.35, 0); X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a7ab0'; X.fillText('z Z z', 1.45, -2.75 - Math.sin(T * 2) * .05); X.textAlign = 'left'; }
        L1(tNur - .05, 'DER GEIST HEUTE:', .52); L2(t, tFaul, 'FAULHEIT!', .66, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
