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
// Schornsteinfeger als Glücksbringer. Nur generische Bohnenkopf-Figuren (keine realen Personen), keine Marken/Logos.
// ---------- hats ----------
const _hatSF = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'sweepcap') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1c1a22', 0, 0); X.fill(); X.stroke();
    rect(0, top + .08 * HH, .6 * hw, .07 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .22 * HH, .56 * hw, .46 * HH, 0, PI * .92, PI * 2.08); X.closePath(); X.fillStyle = col('#6a5a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'coif') { X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .42 * HH, 0, PI * .9, PI * 2.1); X.closePath(); X.fillStyle = col('#f2efe6', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatSF(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemSF = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'brush') { // Kugelbesen an der Leine
    const sw = Math.sin(T * 3 + (p.seed || 0)) * .05, bx = r[0] + sw, by = r[1] + .55;
    X.beginPath(); X.moveTo(r[0], r[1]); X.quadraticCurveTo(r[0] + .04, r[1] + .3, bx, by); X.strokeStyle = col('#c8b08a', 0, 0); X.lineWidth = .02; X.stroke();
    ell(bx, by + .05, .05, .05); X.fillStyle = '#3a3440'; X.fill();
    X.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; X.moveTo(bx, by + .12); X.lineTo(bx + Math.cos(a) * .15, by + .12 + Math.sin(a) * .15); } X.strokeStyle = '#1a181e'; X.lineWidth = .025; X.stroke();
    ell(bx, by + .12, .06, .06); X.fillStyle = '#9a9aa4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    // Leinen-Rolle über der Schulter
    ell(l[0] + .02, l[1] - .05, .12, .12); X.strokeStyle = col('#c8b08a', 0, 0); X.lineWidth = .03; X.stroke(); return; }
  if (t === 'ladder') { const x0 = r[0] - .05, y0 = r[1] + .5, x1 = r[0] + .25, y1 = r[1] - 1.25;
    for (const dx of [0, .2]) { X.beginPath(); X.moveTo(x0 + dx, y0); X.lineTo(x1 + dx, y1); X.strokeStyle = col('#9a6a3a', 0, 0); X.lineWidth = .045; X.stroke(); }
    for (let i = 1; i < 7; i++) { const u = i / 7; X.beginPath(); X.moveTo(lerp(x0, x1, u), lerp(y0, y1, u)); X.lineTo(lerp(x0, x1, u) + .2, lerp(y0, y1, u)); X.strokeStyle = col('#8a5a2a', 0, 0); X.lineWidth = .03; X.stroke(); } return; }
  if (t === 'clover') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; cloverPot(cx, cy, .8, p.clK ?? 1); return; }
  if (t === 'wood') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; for (let i = 0; i < 3; i++) { rect(cx - .4, cy - .1 - i * .09, .8, .08); X.fillStyle = col(['#9a6a3a', '#8a5a2e', '#a87a48'][i], 0, 0); X.fill(); X.stroke(); } return; }
  if (t === 'coins') { const cx = r[0], cy = r[1] - .04; ell(cx, cy, .12, .1); X.fillStyle = col('#8b5e3c', 0, 0); X.fill(); X.stroke(); rect(cx - .04, cy - .14, .08, .05); X.fill(); X.stroke(); return; }
  return _itemSF(t, hands, h, p);
};
function cloverPot(x, y, s, k = 1) { X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.16, 0); X.lineTo(.16, 0); X.lineTo(.12, .22); X.lineTo(-.12, .22); X.closePath(); X.fillStyle = col('#c8643a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  rect(-.18, -.03, .36, .06); X.fillStyle = col('#b0542e', 0, 0); X.fill(); X.stroke();
  for (let j = 0; j < 3; j++) { const sx = (j - 1) * .1, sy = -.22 - (j % 2) * .06; X.beginPath(); X.moveTo(sx * .4, 0); X.lineTo(sx, sy); X.strokeStyle = col('#3a7a3a', 0, 0); X.lineWidth = .018; X.stroke();
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4 + Math.sin(T * 2 + j) * .1; X.save(); X.translate(sx, sy); X.rotate(a); X.scale(k, k); X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-.08, -.04, -.07, -.12, 0, -.09); X.bezierCurveTo(.07, -.12, .08, -.04, 0, 0); X.fillStyle = col(j === 1 ? '#4aa84a' : '#3a9a42', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke();
      ell(0, -.05, .02, .015); X.fillStyle = 'rgba(120,40,30,.55)'; X.fill(); X.restore(); } }
  X.restore(); }
// ---------- Figuren ----------
const sweepM = o => Object.assign({ c: '#24222a', hat: 'sweepcap', belt: '#5a3a22', shoe: '#1a1820', seed: 811, h: 1.74, expr: 'grin', btn: 1, sooty: 1 }, o);   // mittelalterlicher Kaminfeger
const sweepT = o => Object.assign({ c: '#1c1a22', hat: 'tophat', belt: null, shoe: '#1a1820', seed: 813, h: 1.78, expr: 'grin', btn: 1 }, o);                   // heutiger Schornsteinfeger mit Zylinder
const kidS = o => Object.assign({ c: '#3a3440', hat: 'cap', belt: '#5a3a22', shoe: '#2a1e18', seed: 815, h: 1.2, kid: true, expr: 'neutral', sooty: 1 }, o);
const burgher = o => Object.assign({ c: '#7a4a32', hat: 'hood', belt: '#4a3020', shoe: '#3a2a20', seed: 821, h: 1.74, expr: 'smile' }, o);
const maid = o => Object.assign({ c: '#4a6a8a', hat: 'coif', belt: null, shoe: '#3a2a20', seed: 823, h: 1.64, expr: 'smile' }, o);
const farmer = o => Object.assign({ c: '#6a7a3a', hat: 'wool', belt: '#4a3020', shoe: '#3a2a20', seed: 825, h: 1.72, expr: 'smile' }, o);
const fan = o => Object.assign({ c: '#c85a8a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.66, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const pal = o => Object.assign({ c: '#6a8a4a', hat: 'party', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); if (p.btn) buttons(p); if (p.sooty) soot(p); return p; };
function buttons(p) { const h = p.h || 1.75, HH = h / (p.kid ? 3 : 3.5), f = p.face || 1; setLayer(p.z, 0);
  const y0 = (p.y || 0) + (p.jump || 0) - 2.5 * HH + .14, y1 = (p.y || 0) + (p.jump || 0) - 1.4 * HH - .02;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const yy = lerp(y0, y1, i / 3), xx = p.x + f * (s * .07 * h / 1.75 + .01);
    ell(xx, yy, .028, .028); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); } }
// ---------- Requisiten ----------
function fhouse(x, z, s, c, o = {}) { setLayer(z); const w = 4 * s, h = 3.4 * s, burn = o.burn || 0;
  rect(x - w / 2, -h, w, h); fillInk(col(burn > .6 ? '#6a4a3a' : c), 2.4, PLUM);
  X.beginPath(); for (const xx of [-.5, -.17, .17, .5]) { X.moveTo(x + xx * w, -h); X.lineTo(x + xx * w, 0); } X.moveTo(x - w / 2, -h / 2); X.lineTo(x + w / 2, -h / 2);
  X.moveTo(x - w / 2, -h / 2); X.lineTo(x - w * .17, -h); X.moveTo(x + w / 2, -h / 2); X.lineTo(x + w * .17, -h); X.moveTo(x - w * .17, 0); X.lineTo(x - w / 2, -h / 2); X.strokeStyle = col('#4a3226'); lw(4); X.stroke();
  const lit = GOLD > .3 || NIGHT > .3 || burn > .3; for (const wx of [-.33, .33]) for (const wy of [.82, .38]) { rect(x + wx * w - .3 * s, -h * wy, .6 * s, .5 * s); X.fillStyle = burn > .3 ? '#ffb040' : lit ? '#ffd27a' : col('#c9dcef'); X.fill(); ink(2, PLUM); }
  rect(x - .35 * s, -1.2 * s, .7 * s, 1.2 * s); fillInk(col('#5a3a22'), 2, PLUM);
  const rh = (o.tall || 2.9) * s; X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - rh); X.lineTo(x + w / 2 + .35 * s, -h); X.closePath(); fillInk(col(o.roof || '#9a4a32'), 2.4, PLUM);
  X.beginPath(); for (let i = 1; i < 5; i++) { const u = i / 5; X.moveTo(x - (w / 2 + .35 * s) * (1 - u), -h - rh * u); X.lineTo(x + (w / 2 + .35 * s) * (1 - u), -h - rh * u); } X.strokeStyle = col('#7a3626'); lw(2); X.stroke();
  const cx = x + w * .22, cy = -h - rh * .55; rect(cx, cy - 1.0 * s, .55 * s, 1.0 * s + .3 * s); fillInk(col('#8a4a3a'), 2, PLUM); rect(cx - .06 * s, cy - 1.08 * s, .67 * s, .14 * s); fillInk(col('#6a3a2e'), 1.8, PLUM);
  if (o.smoke !== false && burn <= 0) for (let i = 0; i < 4; i++) { const u = ((T * .25 + i / 4 + x * .13) % 1), sx = cx + .27 * s + Math.sin(u * 5 + x) * .4 * s, sy = cy - 1.1 * s - u * 3 * s, r = (.22 + u * .55) * s;
    ell(sx, sy, r, r * .8); X.fillStyle = `rgba(225,225,232,${.6 * (1 - u)})`; X.fill(); }
  if (burn > 0) { flames(cx + .27 * s, cy - 1.05 * s, z - .01, 1.1 * s * Math.min(1, burn * 2), 1); if (burn > .45) { flames(x - w * .15, -h - rh * .2, z - .01, 1.8 * s * (burn - .3), 1); flames(x + w * .3, -h - .1 * s, z - .01, 1.4 * s * (burn - .3), 1); } smoke(cx, cy - 2 * s, z, 1.8 * s, .55); } }
function town(o = {}) { sky(); ridge(1800, '#7a90a8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#7a9a5a');
  const cs = ['#e8d8b0', '#d8c49a', '#c9b48a', '#e0c8a0', '#d0b890']; const fire = o.fire || 0;
  for (let i = 0; i < 10; i++) fhouse(-60 + i * 13, 90, 2.6, cs[i % 5], { burn: fire > .7 && i % 3 === 1 ? fire - .3 : 0, roof: i % 2 ? '#8a4a36' : '#9a5a3a' });
  for (let i = 0; i < 7; i++) { const x = -27 + i * 9, b = fire * clamp((fire * 7 - Math.abs(i - 3) * 1.6) / 2, 0, 1); fhouse(x, 34, 1.9, cs[(i + 2) % 5], { burn: (o.burnOne !== undefined ? (i === 4 ? o.burnOne : i === 5 ? o.burnTwo || 0 : 0) : b), tall: 2.6 + rnd(i) * .8 }); }
  lawn(18, '#8a8076', -80, 80); setLayer(14); for (let i = 0; i < 50; i++) { ell(-40 + i * 1.7 + rnd(i) * .6, -.02, .55, .08); X.fillStyle = col('#7a7068'); X.fill(); }
  lawn(6, '#958a7e', -60, 60);
  if (fire > 0) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createLinearGradient(0, H * .2, 0, H * .7); g.addColorStop(0, 'rgba(255,90,30,0)'); g.addColorStop(1, `rgba(255,110,40,${.4 * fire})`); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore(); } }
function roofWorld() { sky(); ridge(1800, '#7a90a8', -60, 60, 0.0026, 5.3, .3);
  const cs = ['#e8d8b0', '#d8c49a', '#c9b48a']; for (let i = 0; i < 9; i++) fhouse(-50 + i * 12, 80, 2.4, cs[i % 3], { tall: 3 });
  setLayer(30); for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(-40 + i * 15, 0); X.lineTo(-33 + i * 15, -9); X.lineTo(-26 + i * 15, 0); X.closePath(); fillInk(col(i % 2 ? '#8a4a36' : '#a05a3e'), 2.4, PLUM); }
  lawn(10, '#9a4a32', -60, 60); for (const z of [9, 6, 3.5, 1.5, 0, -1.2, -2.2, -3.2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6e2e22'); lw(3); X.stroke();
    for (let i = 0; i < 60; i++) { X.beginPath(); X.moveTo(-30 + i + (z * 3 % 1), 0); X.lineTo(-30 + i + (z * 3 % 1), -.0001); } } }
function stack(x, z, s, o = {}) { setLayer(z, 0); const w = .9 * s, h = 2.4 * s; rect(x - w / 2, -h, w, h); fillInk(col('#a04a36', 0, 0), 3, PLUM);
  X.beginPath(); for (let r = 1; r < 12; r++) { X.moveTo(x - w / 2, -r * h / 12); X.lineTo(x + w / 2, -r * h / 12); } for (let r = 0; r < 12; r++) { const off = r % 2 ? w / 4 : -w / 4; X.moveTo(x + off, -r * h / 12); X.lineTo(x + off, -(r + 1) * h / 12); } X.strokeStyle = col('#7a3426', 0, 0); lw(2); X.stroke();
  rect(x - w / 2 - .08 * s, -h - .16 * s, w + .16 * s, .18 * s); fillInk(col('#6a3a2e', 0, 0), 2.4, PLUM);
  if (o.fire) { flames(x, -h - .1 * s, z - .01, 1.2 * s * o.fire, 1); smoke(x, -h - 1.2 * s, z, 1.2 * s, .6); embers(x, -h - .6 * s, z - .02, o.t0 || 0, 1.1); }
  else if (o.smoke !== false) smoke(x, -h - .2 * s, z, .7 * s, .45); }
// Schornstein im Schnitt: Ruß-Schichten k (0..1), Glut g (0..1)
function cutaway(x, y, z, s, k, g = 0, inside) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const ww = .55, wt_ = .22, hh = 2.6;
  rect(-ww - wt_, -hh, ww * 2 + wt_ * 2, hh); X.fillStyle = col('#2a1e22', 0, 0); X.fill();
  const g2 = X.createLinearGradient(0, 0, 0, -hh); g2.addColorStop(0, 'rgba(255,140,60,.55)'); g2.addColorStop(1, 'rgba(60,40,50,0)'); rect(-ww, -hh, ww * 2, hh); X.fillStyle = g2; X.fill();
  if (inside) { inside(); setLayer(z, 0); X.translate(x, y); X.scale(s, s); }
  // Rußschichten an beiden Innenwänden
  for (let i = 0; i < 4; i++) { const ki = clamp(k * 4 - i, 0, 1); if (ki <= 0) continue; const th = .07 * ki;
    for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * ww, 0); for (let j = 0; j <= 16; j++) { const yy = -j / 16 * hh; X.lineTo(sd * (ww - (i * .07 + th) * (1 + .3 * Math.sin(j * 1.7 + i))), yy); } X.lineTo(sd * ww, -hh); X.closePath();
      X.fillStyle = ['#3a3236', '#2a2428', '#1e1a1e', '#141014'][i]; X.fill(); } }
  if (g > 0) for (let i = 0; i < 14; i++) { const yy = -rnd(i * 3) * hh * .9 - .1, sd = i % 2 ? 1 : -1; ell(sd * (ww - .18), yy, .05 + .04 * Math.sin(T * 9 + i), .07); X.fillStyle = `rgba(255,${120 + (i % 3) * 40},40,${g * (.6 + .4 * Math.sin(T * 7 + i))})`; X.fill(); }
  if (g > .5) flames(0, -hh + .05, z, .8 * (g - .4), 1);
  for (const sd of [-1, 1]) { rect(sd < 0 ? -ww - wt_ : ww, -hh, wt_, hh); X.fillStyle = col('#b0583a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    X.beginPath(); for (let r = 1; r < 14; r++) { X.moveTo(sd < 0 ? -ww - wt_ : ww, -r * hh / 14); X.lineTo(sd < 0 ? -ww : ww + wt_, -r * hh / 14); } X.strokeStyle = col('#8a3a2a', 0, 0); X.lineWidth = .012; X.stroke(); }
  // Herd unten
  rect(-ww - .4, -.35, ww * 2 + .8, .35); X.fillStyle = col('#6a6470', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  flames(0, -.3, z, .45, 1); setLayer(z, 0); X.restore(); }
function hearthRoom() { stoneRoom({ wall: '#8a7a62', wall2: '#76664e', win: true, wx: 2.6 }); setLayer(7.9, 0);
  rect(-4.2, -2.4, 2.8, 2.4); X.fillStyle = col('#5a4a44'); X.fill(); ink(2, PLUM); rect(-3.9, -1.5, 2.2, 1.5); X.fillStyle = col('#2a1e22'); X.fill(); flames(-2.8, -.05, 7.9, 1.0, 1);
  rect(-4.0, -7, 2.4, 4.6); X.fillStyle = col('#6a5a50'); X.fill(); ink(2, PLUM); }
function road() { sky(); ridge(3000, '#8aa0c0', -260, 200, 0.0014, 1.3, .5); ridge(1400, '#7a9a7a', -90, 90, 0.003, 3.1, .3); lawn(500, '#8aba5a');
  for (let i = 0; i < 18; i++) { const x = -90 + i * 11 + rnd(i) * 5; setLayer(90); rect(x - .4, -6, .8, 6); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -7.5, 3.2, 2.8); fillInk(col(['#4a8a3a', '#5a9a4a'][i % 2]), 2, PLUM); }
  lawn(40, '#9aca62'); setLayer(20); X.beginPath(); X.moveTo(-60, 0); X.lineTo(60, 0); X.lineTo(60, .01); X.closePath(); lawn(12, '#c8b48a', -60, 60); lawn(2, '#bca878', -60, 60); }
function alps() { sky(); ridge(4200, '#5f7a98', -320, 220, 0.0012, 2.1, .5);
  setLayer(2600); for (let i = 0; i < 5; i++) { const x = -1800 + i * 900; X.beginPath(); X.moveTo(x - 700, 0); X.lineTo(x, -900 - rnd(i) * 300); X.lineTo(x + 700, 0); X.closePath(); X.fillStyle = col('#7088a8'); X.fill(); X.beginPath(); X.moveTo(x - 180, -680 - rnd(i) * 230); X.lineTo(x, -900 - rnd(i) * 300); X.lineTo(x + 180, -680 - rnd(i) * 230); X.closePath(); X.fillStyle = col('#f2f5fa'); X.fill(); }
  for (let i = 0; i < 22; i++) pine(1400, -1300 + i * 120 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  lawn(600, '#dfe6ee'); for (let i = 0; i < 12; i++) pine(240, -160 + i * 28 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(130, '#e3e9f0'); lhouse(-12, 40, 1.1, '#a89a8a'); lhouse(13, 46, 1.2, '#9a8a7a'); lhouse(-2, 64, 1.0, '#b0a090');
  for (const [x, s] of [[-20, 1.6], [-15, 1.2], [18, 1.4], [24, 1.8]]) pine(30, x, s); lawn(12, '#e9eef4', -60, 60); }
function devilThought(x, y, z, t0, s) { thought(x, y, z, t0, s, () => { X.save(); X.scale(1.2, 1.2);
  bean(0, -.02, .32, .34); X.fillStyle = '#1e1a22'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .07, -.15); X.quadraticCurveTo(sd * .17, -.22, sd * .19, -.33); X.quadraticCurveTo(sd * .11, -.24, sd * .02, -.17); X.closePath(); X.fillStyle = '#e02a2a'; X.fill(); X.stroke(); }
  for (const sd of [-1, 1]) { ell(sd * .055, -.03, .025, .03); X.fillStyle = '#ffe14d'; X.fill(); }
  X.beginPath(); X.moveTo(-.06, .06); X.quadraticCurveTo(0, .1, .06, .06); X.strokeStyle = '#ffe14d'; X.lineWidth = .015; X.stroke(); X.restore(); }); }
function bigButton(x, y, z, s, rot, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  const g = X.createRadialGradient(-.15, -.15, .05, 0, 0, .6); g.addColorStop(0, '#fff2a0'); g.addColorStop(.5, '#f0c030'); g.addColorStop(1, '#b8861a');
  ell(0, 0, .5, .5); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); ell(0, 0, .38, .38); X.strokeStyle = '#c8901a'; X.lineWidth = .03; X.stroke();
  for (const [dx, dy] of [[-.1, -.1], [.1, -.1], [-.1, .1], [.1, .1]]) { ell(dx, dy, .05, .05); X.fillStyle = '#6a4a1a'; X.fill(); }
  X.beginPath(); X.moveTo(-.3, -.32); X.quadraticCurveTo(-.1, -.44, .12, -.42); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .05; X.stroke(); X.restore(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'town') { town(o); return; }
  if (w === 'roof') { roofWorld(); return; }
  if (w === 'hearth') { hearthRoom(); return; }
  if (w === 'road') { road(); return; }
  if (w === 'alps') { alps(); return; }
  if (w === 'parlor') { parlor(); return; }
  if (w === 'modern') { modernRoom(); return; }
  if (w === 'street') { street(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bc = B('city'), bso = B('soot'), bf = B('fire'), bw = B('why'), bk = B('kids'), bd = B('devil'), bn = B('newyear'), bt = B('touch'), by = B('payoff');
  const tSchm = w('schmutzigste'), tGlueck = w('Glück'), tWeil = w('Weil'), tStaedte = w('Städte'), tFeuer = w('Feuer'),
    tMittel = w('Mittelalter'), tDicht = w('dicht', bc.s), tViele = w('Viele', bc.s), tHolz = w('Holz'), tGek = w('Gekocht'), tOff = w('offenem'),
    tSchorn = w('Schornstein', bso.s), tRuss = w('Ruß', bso.s), tSch1 = w('Schicht', bso.s), tSch2 = w('Schicht', tSch1 + .2), tUndS = w('Und', bso.s), tBrenn = w('brennen'),
    tFlam = w('Flammen'), tKamin = w('Kamin'), tFunk = w('Funken'), tNach = w('Nachbardach'), tUndF = w('Und', bf.s), tHaus = w('Haus', bf.s), tViert = w('Viertel'),
    tWer = w('wer', bw.s), tVerh = w('verhindert'), tDerM = w('Der', bw.s + 1), tBesen = w('Besen'), tDieE = w('Die', bw.s + 2), tNord = w('Norditalien'), tStadt2 = w('Stadt', bw.s + 3), tUm = w('Um', bw.s), t1500 = w('1500'), tSess = w('sesshaft'),
    tEngst = w('engsten'), tKinder = w('Kinder', bk.s), tJungen = w('Jungen'), t8 = w('8'), t12 = w('12'), tTessin = w('Tessin'),
    tSchw = w('Schwarz'), tDaech = w('Dächern'), tManche = w('Manche'), tTeuf = w('Teufels'), tAndere = w('Andere'), tGeist = w('Geister'), tUngl = w('Unglück', bd.s),
    tNeuj = w('Neujahr', bn.s), tEine = w('Eine', bn.s), tJw = w('Jahreswechsel'), tLohn = w('Lohn'), tUndN = w('Und', tLohn), tGutes = w('gutes'), tJahr = w('Jahr', tGutes),
    tBis = w('Bis', bt.s), tFassen = w('fassen'), tDrehen = w('drehen'), tGold = w('goldenen'), tKnoepf = w('Knöpfen'), tDamit = w('Damit'), tAbf = w('abfärbt'),
    tKlee1 = w('Glücksklee'), tIst = w('Ist', by.s), tKein = w('kein', by.s), tSondern = w('Sondern'), tSauer = w('Sauerklee'), tMex = w('Mexiko'), tUnser = w('Unser'), tMann = w('Mann', by.s), tRussE = w('Ruß', by.s), tKeiner = w('keiner');
  KICKS = [[tSchm, 10], [tGlueck, 14], [tStaedte, 10], [tFeuer, 16], [tMittel, 10], [tDicht, 8], [tHolz, 10], [tOff, 12], [tRuss, 12], [tSch1, 8], [tSch2, 8], [tBrenn, 16], [tFlam, 16], [tFunk, 12], [tNach, 12], [tViert, 18],
    [tVerh, 10], [tBesen, 14], [tNord, 10], [tStadt2, 8], [t1500, 10], [tSess, 8], [tKinder, 14], [t8, 8], [t12, 8], [tTessin, 10], [tDaech, 10], [tTeuf, 16], [tGeist, 12], [tNeuj, 12], [tLohn, 12], [tGutes, 10],
    [tFassen, 10], [tKnoepf, 12], [tAbf, 12], [tKlee1, 10], [tKein, 16], [tSauer, 10], [tMex, 14], [tRussE, 10], [tKeiner, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tFeuer - .05, b: tFeuer + .7, amp: 1.6 }, { a: tBrenn - .05, b: tBrenn + .6, amp: 1.6 }, { a: tFlam - .05, b: tFlam + 1.0, amp: 2.0 }, { a: tNach - .05, b: tNach + .8, amp: 1.6 },
    { a: tViert - .1, b: tViert + 1.2, amp: 2.4 }, { a: tTeuf - .05, b: tTeuf + .7, amp: 1.6 }, { a: tKein - .05, b: tKein + .6, amp: 1.8 }];
  DANGER = [tFeuer, tBrenn, tViert, tTeuf, tKein];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 }), FIRE = () => ({ gold: .7, night: .55 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#7aff8a';
  const shake = (a = 5) => Math.sin(T * 14) * a;
  SHOTS = [
    // hook
    { s: 0, e: tWeil - .05, light: NITE, cam: C(0, tWeil, -10.4, -9.7, -2), fx: () => { fireworks(.1, 5, .3); qmarks(.0, -3.1, -2.4, tGlueck - .1, 3, .3); if (T > tGlueck) sparkle(-.5, -2.2, -2.3, tGlueck, .5, 8); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -.55, face: 1, pose: 'wave', expr: 'grin' }); P(fan, { x: .95, face: -1, pose: t > tGlueck ? 'point' : 'idle', expr: t > tGlueck ? 'shock' : 'smile' });
        L1(-1, 'DER SCHMUTZIGSTE MANN', .46); L2(t, tGlueck, 'BRINGT GLÜCK?', .62, gold); } },
    { s: tWeil - .05, e: bc.s, light: FIRE, cam: C(tWeil, bc.s, -10.1, -9.4, 2), fx: () => { if (T > tFeuer) flash(tFeuer, .45, '255,120,60'); },
      draw: t => { bgPass({ w: 'town', fire: t > tFeuer - .3 ? 1 : .55 }); P(sweepM, { x: -1.15, face: 1, pose: 'hold', item: 'brush', expr: 'grin' }); P(maid, { x: 1.15, face: -1, pose: t > tFeuer ? 'shock' : 'idle', expr: t > tFeuer ? 'shock' : 'worried' });
        L1(tWeil - .05, 'WEIL ER STÄDTE', .54); L2(t, tFeuer, 'VOR FEUER BEWAHRT', .5, red); } },
    // city
    { s: bc.s, e: tViele - .05, light: DAY, cam: C(bc.s, tViele, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'town' }); for (const [x, fn, s, f] of [[-1.3, burgher, 831, 1], [1.2, maid, 833, -1]]) P(fn, { x: x + (t - bc.s) * .2 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(bc.s, 'IM MITTELALTER', .6); L2(t, tDicht, 'DICHT AN DICHT', .62, gold); } },
    { s: tViele - .05, e: tGek - .05, light: WARM, cam: C(tViele, tGek, -10.1, -9.5, 2), fx: () => { if (T > tHolz) sparkle(-.9, -1.6, -2.3, tHolz, .4, 6); },
      draw: t => { bgPass({ w: 'town' }); P(farmer, { x: -.9, face: 1, pose: 'carry', item: 'wood', expr: 'grin', walk: t * 7 }); P(burgher, { x: 1.15, face: -1, seed: 835, pose: 'point', expr: 'smile' });
        L1(tViele - .05, 'VIELE HÄUSER', .58); L2(t, tHolz, 'AUS HOLZ', .7, gold); } },
    { s: tGek - .05, e: bso.s, light: ROOM, cam: C(tGek, bso.s, -10.3, -9.6, -2), fx: () => { if (T > tOff) embers(.9, -1.0, -2.3, tOff, .7); },
      draw: t => { bgPass({ w: 'hearth' }); cauldron(.8, -2.35, 1.1, 1, '#8a6a3a'); P(maid, { x: -.75, face: 1, pose: 'spoon', expr: 'grin' });
        L1(tGek - .05, 'KOCHEN & HEIZEN', .56); L2(t, tOff, 'MIT OFFENEM FEUER', .5, red); } },
    // soot
    { s: bso.s, e: tUndS - .05, light: ROOM, cam: C(bso.s, tUndS, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'hearth' }); cutaway(.55, -.02, -2.4, .95, clamp((t - tRuss + .2) / 2.2, 0, .5) + (t > tSch1 ? .25 : 0) + (t > tSch2 ? .25 : 0), 0);
        P(burgher, { x: -1.2, face: 1, pose: 'point', expr: t > tRuss ? 'worried' : 'neutral' });
        L1(bso.s, 'IM SCHORNSTEIN:', .58); L2(t, tRuss, t > tSch1 ? 'SCHICHT UM SCHICHT' : 'RUSS!', t > tSch1 ? .5 : .74, '#c8c4d8'); } },
    { s: tUndS - .05, e: bf.s, light: DUSK, cam: C(tUndS, bf.s, -10.1, -9.3, 2), fx: () => { if (T > tBrenn) flash(tBrenn, .4, '255,120,60'); },
      draw: t => { bgPass({ w: 'hearth' }); cutaway(.55, -.02, -2.4, .95, 1, clamp((t - tBrenn + .3) / .5, 0, 1)); P(burgher, { x: -1.2, face: 1, pose: t > tBrenn ? 'shock' : 'idle', expr: t > tBrenn ? 'shock' : 'worried', hatLift: t > tBrenn ? .1 : 0 });
        L1(tUndS - .05, 'UND RUSS …', .6); L2(t, tBrenn, '… KANN BRENNEN!', .56, red); } },
    // fire
    { s: bf.s, e: tFunk - .05, light: FIRE, cam: C(bf.s, tFunk, -10.4, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'roof' }); stack(.5, -2.4, .95, { fire: t > tFlam - .2 ? 1 : 0, t0: tFlam }); P(farmer, { x: -1.15, face: 1, pose: t > tFlam ? 'shock' : 'idle', expr: t > tFlam ? 'shock' : 'smile', lean: t > tFlam ? shake(3) : 0 });
        L1(bf.s, 'FÄNGT ER FEUER:', .56); L2(t, tFlam, 'FLAMMEN AUS DEM KAMIN', .44, red); } },
    { s: tFunk - .05, e: tUndF - .05, light: FIRE, cam: C(tFunk, tUndF, -10.1, -9.5, 2), fx: () => { for (let i = 0; i < 3; i++) embers(-.2, -2.6, -2.3, tFunk + i * .6, 1.2); },
      draw: t => { bgPass({ w: 'town', burnOne: 1, burnTwo: clamp((t - tNach) / .6, 0, 1) }); P(maid, { x: -1.15, face: 1, pose: t > tNach ? 'shock' : 'point', expr: t > tNach ? 'shock' : 'worried' }); P(burgher, { x: 1.15, face: -1, seed: 837, pose: 'shock', expr: 'shock' });
        L1(tFunk - .05, 'FUNKEN FLIEGEN', .58); L2(t, tNach, 'AUFS NACHBARDACH', .54, red); } },
    { s: tUndF - .05, e: bw.s, light: FIRE, cam: C(tUndF, bw.s, -10.4, -9.4, -2), fx: () => { if (T > tViert) { flash(tViert, .5, '255,90,40'); for (let i = 0; i < 4; i++) embers((i - 1.5) * .8, -2.5, -2.3, tViert + i * .3, 1.3); } },
      draw: t => { bgPass({ w: 'town', fire: t > tViert - .2 ? 1 : .5 }); for (const [x, fn, s, f] of [[-1.25, farmer, 841, 1], [-.35, maid, 843, 1], [.6, burgher, 845, -1], [1.35, farmer, 847, -1]]) P(fn, { x: x + (t > tViert ? (t - tViert) * .5 * f : 0), face: f, seed: s, pose: 'shock', expr: 'shock', walk: t > tViert ? t * 10 : null });
        L1(tUndF - .05, 'NICHT EIN HAUS …', .56); L2(t, tViert, 'EIN GANZES VIERTEL!', .52, red); } },
    // why
    { s: bw.s, e: tDerM - .05, light: DUSK, cam: C(bw.s, tDerM, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'town' }); P(burgher, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(maid, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bw.s, 'WEISST DU, WER …', .54); L2(t, tVerh, '… DAS VERHINDERT?', .5, gold); } },
    { s: tDerM - .05, e: tDieE - .05, light: WARM, cam: C(tDerM, tDieE, -10.1, -9.4, 2), fx: () => { if (T > tBesen) { sparkle(-.2, -2.3, -2.3, tBesen, .7, 10); flash(tBesen, .3, '255,230,160'); } },
      draw: t => { bgPass({ w: 'town' }); P(sweepM, { x: -.3 + Math.max(0, tBesen - t) * .4, face: 1, pose: t > tBesen ? 'cheer' : 'hold', item: t > tBesen ? null : 'brush', expr: 'grin', jump: t > tBesen ? hop(t) : 0 }); P(maid, { x: 1.2, face: -1, pose: t > tBesen ? 'cheer' : 'idle', expr: 'grin' });
        L1(tDerM - .05, 'DER MANN', .66); L2(t, tBesen, 'MIT DEM BESEN!', .6, gold); } },
    { s: tDieE - .05, e: tUm - .05, light: DAY, cam: C(tDieE, tUm, -10.3, -9.6, -2), fx: () => { if (T > tNord) sparkle(1.0, -2.0, -2.3, tNord, .4, 6); },
      draw: t => { bgPass({ w: 'road' }); signpost(.7, -2.4, 'NORDEN'); for (const [x, s, it] of [[-1.45, 851, 'ladder'], [-.7, 853, 'brush']]) P(sweepM, { x: x + (t - tDieE) * .05, face: 1, seed: s, walk: t * 8, pose: it === 'ladder' ? 'hold' : 'hold', item: it, expr: 'grin' });
        L1(tDieE - .05, 'AUS NORDITALIEN', .56); L2(t, tStadt2, 'VON STADT ZU STADT', .5, gold); } },
    { s: tUm - .05, e: bk.s, light: DAY, cam: C(tUm, bk.s, -10.1, -9.5, 2), fx: () => { if (T > tSess) sparkle(0, -2.4, -2.3, tSess, .5, 8); },
      draw: t => { bgPass({ w: 'town' }); bigCal(0, -2.85, -2.3, .55, 'UM 1500', 'JAHR', gk(t1500 - .1), '#8a4ab0'); P(sweepM, { x: -1.15, face: 1, pose: 'wave', item: null, expr: 'grin' }); P(burgher, { x: 1.15, face: -1, seed: 855, pose: t > tSess ? 'wave' : 'idle', expr: 'grin' });
        L1(tUm - .05, 'IN DEUTSCHEN STÄDTEN', .46); L2(t, tSess, 'SESSHAFT', .7, gold); } },
    // kids
    { s: bk.s, e: tJungen - .05, light: ROOM, cam: C(bk.s, tJungen, -10.4, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'hearth' }); const up = clamp((t - bk.s) / (tJungen - bk.s), 0, 1);
        cutaway(.45, -.02, -2.4, 1.15, .6, 0, () => { P(kidS, { x: .45, y: -.3 - up * 1.1, z: -2.4, face: 1, pose: 'up', expr: 'worried', h: 1.25, c: '#6a5a4a', skin: '#fdf3e6', sooty: 0 }); });
        P(sweepM, { x: -1.25, face: 1, pose: 'point', expr: 'neutral' });
        L1(bk.s, 'IN DIE ENGSTEN SCHLOTE', .46); L2(t, tKinder, 'KLETTERN KINDER', .54, red); } },
    { s: tJungen - .05, e: bd.s, light: DAY, cam: C(tJungen, bd.s, -10.1, -9.5, 2), fx: () => { if (T > tTessin) sparkle(0, -2.3, -2.3, tTessin, .5, 7); },
      draw: t => { bgPass({ w: 'alps' }); bigCal(0, -2.75, -2.3, .5, '8–12', 'JAHRE', gk(t8 - .1), '#5a6a8a'); for (const [x, s] of [[-1.1, 861], [1.05, 863]]) P(kidS, { x: x + (t - tJungen) * .15, face: 1, seed: s, walk: t * 8, pose: 'hold', item: 'brush', expr: s === 861 ? 'neutral' : 'worried' });
        L1(tJungen - .05, 'JUNGEN VON 8 BIS 12', .48); L2(t, tTessin, 'AUS DEM TESSIN', .58, skyC); } },
    // devil
    { s: bd.s, e: tManche - .05, light: DUSK, cam: C(bd.s, tManche, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'roof' }); stack(.75, -2.4, .9, {}); P(sweepM, { x: -.55, face: 1, pose: 'wave', item: null, expr: 'grin' });
        L1(bd.s, 'SCHWARZ VOM RUSS', .56); L2(t, tDaech, 'OBEN AUF DEN DÄCHERN', .46, gold); } },
    { s: tManche - .05, e: tAndere - .05, light: () => ({ gold: .2, night: .7 }), cam: C(tManche, tAndere, -10.1, -9.4, 2), fx: () => { if (T > tTeuf) flash(tTeuf, .4, '255,60,60'); },
      draw: t => { bgPass({ w: 'town' }); devilThought(.75, -2.9, -2.3, tManche + .3, .9); P(farmer, { x: -1.15, face: 1, pose: t > tTeuf ? 'shock' : 'point', expr: t > tTeuf ? 'shock' : 'worried', lean: t > tTeuf ? shake(3) : 0 }); P(sweepM, { x: 1.2, face: -1, pose: 'idle', expr: 'neutral' });
        L1(tManche - .05, 'MANCHE GLAUBEN:', .56); L2(t, tTeuf, 'IM BUND MIT DEM TEUFEL', .44, red); } },
    { s: tAndere - .05, e: bn.s, light: DUSK, cam: C(tAndere, bn.s, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'town' }); for (let i = 0; i < 3; i++) { const u = clamp((t - tGeist + .2 - i * .15) / 1.2, 0, 1); ghostSpirit(.4 + i * .45 + u * 2.4, -2.4 - i * .35 - u * .8, -2.3, .7, 1 - u); }
        P(sweepM, { x: -.25, face: 1, pose: t > tGeist ? 'push' : 'hold', item: t > tGeist ? null : 'brush', expr: 'grin' }); P(maid, { x: -1.3, face: 1, pose: t > tUngl ? 'cheer' : 'idle', expr: 'grin' });
        L1(tAndere - .05, 'ANDERE: ER VERTREIBT', .46); L2(t, tGeist, 'GEISTER & UNGLÜCK', .5, skyC); } },
    // newyear
    { s: bn.s, e: tEine - .05, light: NITE, cam: C(bn.s, tEine, -10.4, -9.7, -2), fx: () => { snowfall(110); qmarks(0, -3.0, -2.4, bn.s + .3, 3, .32); },
      draw: t => { bgPass({ w: 'alps' }); P(burgher, { x: -1.1, face: 1, pose: 'idle', expr: 'neutral' }); P(maid, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bn.s, 'UND WARUM', .66); L2(t, tNeuj, 'AN NEUJAHR?', .64, gold); } },
    { s: tEine - .05, e: tUndN - .05, light: ROOM, cam: C(tEine, tUndN, -10.1, -9.5, 2), fx: () => { if (T > tLohn) { coinRain(tLohn, -2.35, 18, .2, 1.2); sparkle(.2, -1.5, -2.3, tLohn, .4, 6); } },
      draw: t => { bgPass({ w: 'parlor' }); wallCal(.2, -3.0, -2.35, .55, '1. JAN', 'NEUJAHR', gk(tJw - .1)); P(sweepM, { x: -1.0, face: 1, pose: t > tLohn ? 'cheer' : 'point', item: null, expr: 'grin', jump: t > tLohn ? hop(t) : 0 }); P(burgher, { x: 1.15, face: -1, seed: 871, pose: 'hold', item: 'coins', expr: 'smile' });
        L1(tEine - .05, 'ZUM JAHRESWECHSEL', .52); L2(t, tLohn, 'HOLT ER SEINEN LOHN', .48, gold); } },
    { s: tUndN - .05, e: bt.s, light: ROOM, cam: C(tUndN, bt.s, -10.3, -9.6, -2), fx: () => { if (T > tGutes) sparkle(0, -2.4, -2.3, tGutes, .6, 9); },
      draw: t => { bgPass({ w: 'parlor' }); bubbleText(-.5, -2.75, -2.3, tGutes - .1, 'PROSIT NEUJAHR!', .9); P(sweepM, { x: -1.0, face: 1, pose: 'wave', item: null, expr: 'grin' }); P(burgher, { x: 1.15, face: -1, seed: 871, pose: t > tJahr ? 'cheer' : 'idle', expr: 'grin', jump: t > tJahr ? hop(t) : 0 });
        L1(tUndN - .05, 'UND WÜNSCHT GLEICH', .5); L2(t, tGutes, 'EIN GUTES NEUES JAHR', .46, gold); } },
    // touch
    { s: bt.s, e: tDrehen - .05, light: DAY, cam: C(bt.s, tDrehen, -10.4, -9.7, -2), fx: () => { if (T > tFassen) sparkle(-.25, -1.6, -2.3, tFassen, .4, 6); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -.6, face: 1, pose: 'idle', expr: 'grin' }); P(fan, { x: .45, face: -1, pose: t > tFassen ? 'point' : 'idle', expr: 'grin' }); P(typ, { x: 1.35, face: -1, pose: 'wave', expr: 'grin' });
        L1(bt.s, 'BIS HEUTE:', .64); L2(t, tFassen, 'ANFASSEN!', .7, gold); } },
    { s: tDrehen - .05, e: tDamit - .05, light: WARM, cam: C(tDrehen, tDamit, -10.1, -9.5, 2), fx: () => { if (T > tKnoepf) sparkle(.55, -2.6, -2.3, tKnoepf, .6, 9); },
      draw: t => { bgPass({ w: 'street' }); bigButton(.55, -2.6, -2.3, 1.1, (t - tDrehen) * 2.2, gk(tGold - .3)); P(sweepT, { x: -1.0, face: 1, pose: 'idle', expr: 'grin' }); P(fan, { x: -.05, face: -1, pose: 'point', expr: 'grin' });
        L1(tDrehen - .05, 'AN DEN KNÖPFEN DREHEN', .44); L2(t, tGold, 'GOLDENE KNÖPFE', .56, gold); } },
    { s: tDamit - .05, e: by.s, light: WARM, cam: C(tDamit, by.s, -10.3, -9.6, -2), fx: () => { if (T > tAbf) { sparkle(0, -2.0, -2.3, tAbf, .45, 10); flash(tAbf, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'street' }); const c = t > tAbf - .1; P(sweepT, { x: -.75, face: 1, pose: c ? 'cheer' : 'idle', expr: 'grin', jump: c ? hop(t) : 0 }); P(fan, { x: .75, face: -1, pose: c ? 'cheer' : 'point', expr: 'grin', jump: c ? hop(t + .3) : 0 });
        if (c) soot({ x: .75, z: -2.6, h: 1.66, face: -1, jump: hop(t + .3) });
        L1(tDamit - .05, 'DAMIT EIN BISSCHEN', .5); L2(t, tAbf, 'GLÜCK ABFÄRBT', .6, gold); } },
    // payoff
    { s: by.s, e: tIst - .05, light: NITE, cam: C(by.s, tIst, -10.4, -9.7, -2), fx: () => { if (T > tKlee1) sparkle(-.3, -1.9, -2.3, tKlee1, .4, 7); },
      draw: t => { bgPass({ w: 'modern' }); P(pal, { x: -.85, face: 1, pose: 'hold2', item: 'clover', expr: 'grin' }); P(fan, { x: 1.05, face: -1, pose: 'wave', expr: 'grin', hat: 'party', c: '#c85a8a' });
        L1(by.s, 'UND DER GLÜCKSKLEE', .52); L2(t, tKlee1, 'ZUM VERSCHENKEN?', .54, green); } },
    { s: tIst - .05, e: tSondern - .05, light: NITE, cam: C(tIst, tSondern, -10.1, -9.3, 2), fx: () => { if (T > tKein) flash(tKein, .4, '255,60,60'); },
      draw: t => { bgPass({ w: 'modern' }); setLayer(-2.35, 0); cloverPot(.45, -2.5, 2.2, 1); if (t > tKein) cross(.45, -2.85, -2.3, .55, clamp((t - tKein) / .3, 0, 1));
        P(pal, { x: -.95, face: 1, pose: t > tKein ? 'shock' : 'point', expr: t > tKein ? 'shock' : 'grin', hatLift: t > tKein ? .1 : 0 });
        L1(tIst - .05, 'IST GAR …', .62); L2(t, tKein, 'KEIN KLEE!', .74, red); } },
    { s: tSondern - .05, e: tUnser - .05, light: DAY, cam: C(tSondern, tUnser, -10.3, -9.6, -2), fx: () => { if (T > tMex) sparkle(.5, -2.4, -2.3, tMex, .6, 9); },
      draw: t => { bgPass({ w: 'road' }); signpost(.95, -2.4, 'MEXIKO'); setLayer(-2.35, 0); cloverPot(.1, -1.05, 1.6, 1); P(pal, { x: -1.15, face: 1, pose: t > tMex ? 'cheer' : 'point', expr: 'grin', jump: t > tMex ? hop(t) : 0 });
        L1(tSondern - .05, 'SONDERN SAUERKLEE', .5); L2(t, tMex, 'AUS MEXIKO', .7, green); } },
    { s: tUnser - .05, e: 9999, light: DARK, cam: C(tUnser, tUnser + 6, -10.3, -9.6, 2), fx: () => { fireworks(tUnser, 6, .3); if (T > tKeiner) confetti(tKeiner - .1, 70); },
      draw: t => { bgPass({ w: 'street' }); P(sweepT, { x: -1.05, face: 1, pose: t > tKeiner ? 'cheer' : 'wave', expr: 'grin', jump: t > tKeiner ? hop(t) : 0 }); P(pal, { x: .95, face: -1, pose: 'hold2', item: 'clover', expr: t > tKeiner ? 'grin' : 'neutral', jump: t > tKeiner ? hop(t + .4) : 0 });
        L1(tUnser - .05, t > tMann - .1 ? 'EIN MANN VOLLER RUSS' : 'UNSER SILVESTERGLÜCK:', .46); L2(t, tKeiner, 'UND EIN KLEE, DER KEINER IST', .38, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
