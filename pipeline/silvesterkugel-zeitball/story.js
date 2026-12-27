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
// Times-Square-Silvesterkugel & Zeitball von Greenwich. Historische Personen (Ochs gest. 1935, Elektriker, Metallbauer) als generische
// Bohnenkopf-Figuren, keine lebenden Personen, keine Marken/Logos (Leuchtreklamen ohne Schrift).
// ---------- hats ----------
const _hatSK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'bowler') { rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#1e1c24', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .1 * HH, .4 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#24222c', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'captain') { X.beginPath(); X.ellipse(0, top + .12 * HH, .52 * hw, .16 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f4f4f0', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .08 * HH, .92 * hw, .14 * HH); X.fillStyle = col('#1e2a4a', 0, 0); X.fill(); X.stroke(); rect(.0, top + .2 * HH, .55 * hw, .05 * HH); X.fillStyle = '#1a1a22'; X.fill();
    ell(0, top + .14 * HH, .07 * hw, .05 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'cop') { X.beginPath(); X.ellipse(0, top + .14 * HH, .44 * hw, .4 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#22305a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .1 * HH, hw, .08 * HH); X.fill(); X.stroke(); ell(0, top - .05 * HH, .08 * hw, .09 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'ecap') { X.beginPath(); X.ellipse(0, top + .1 * HH, .5 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a4a6a', 0, 0); X.fill(); X.stroke();
    rect(0, top + .06 * HH, .62 * hw, .07 * HH); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatSK(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemSK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .1; rect(cx - .26, cy - .2, .52, .34); X.fillStyle = '#f2eee2'; X.fill(); X.stroke();
    rect(cx - .2, cy - .15, .4, .06); X.fillStyle = '#3a3440'; X.fill(); for (let i = 0; i < 3; i++) { rect(cx - .2, cy - .05 + i * .06, .4, .02); X.fillStyle = '#8a8490'; X.fill(); } return; }
  if (t === 'watch') { ell(r[0], r[1] - .06, .1, .1); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); ell(r[0], r[1] - .06, .075, .075); X.fillStyle = '#fbf7ee'; X.fill();
    X.beginPath(); X.moveTo(r[0], r[1] - .06); X.lineTo(r[0], r[1] - .12); X.moveTo(r[0], r[1] - .06); X.lineTo(r[0] + .04, r[1] - .06); X.lineWidth = .012; X.stroke(); return; }
  if (t === 'bulb') { const g = X.createRadialGradient(r[0], r[1] - .2, .02, r[0], r[1] - .2, .4); g.addColorStop(0, 'rgba(255,230,120,.8)'); g.addColorStop(1, 'rgba(255,230,120,0)'); X.fillStyle = g; X.fillRect(r[0] - .4, r[1] - .6, .8, .8);
    ell(r[0], r[1] - .2, .1, .12); X.fillStyle = '#fff2a0'; X.fill(); X.stroke(); rect(r[0] - .05, r[1] - .1, .1, .08); X.fillStyle = '#9a9aa4'; X.fill(); X.stroke(); return; }
  if (t === 'rocket') { X.save(); X.translate(r[0], r[1] - .1); X.rotate(.15); rect(-.05, -.4, .1, .32); X.fillStyle = '#d8322e'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.07, -.4); X.lineTo(0, -.52); X.lineTo(.07, -.4); X.closePath(); X.fillStyle = '#2f6fd0'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, -.08); X.lineTo(0, .4); X.strokeStyle = col('#c8a06a', 0, 0); X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'stick') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0] + .05, r[1] - .9); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke();
    const bx = r[0] + .05, by = r[1] - .9 + sbDrop * .75; ell(bx, by, .1, .1); X.fillStyle = '#ffe680'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); return; }
  return _itemSK(t, hands, h, p);
};
let sbDrop = 0;
// ---------- Figuren ----------
const ochs = o => Object.assign({ c: '#2a2a36', hat: 'bowler', must: '#4a3a2e', belt: null, shoe: '#1e1a20', seed: 731, h: 1.74, expr: 'neutral' }, o);
const palmer = o => Object.assign({ c: '#3a5a8a', hat: 'ecap', belt: '#2a2a30', shoe: '#2a1e18', seed: 733, h: 1.78, expr: 'grin' }, o);
const starr = o => Object.assign({ c: '#9a6a3a', hat: 'cap', belt: '#4a3020', shoe: '#2a1e18', seed: 735, h: 1.7, expr: 'grin' }, o);
const capt = o => Object.assign({ c: '#1e2a4a', hat: 'captain', must: '#e8e4dc', belt: null, shoe: '#1e1a20', seed: 737, h: 1.76, expr: 'neutral' }, o);
const sailor = o => Object.assign({ c: '#f2f2f2', hat: 'wool', belt: '#2a3a6a', shoe: '#1e1a20', seed: 739, h: 1.72, expr: 'smile' }, o);
const cop = o => Object.assign({ c: '#22305a', hat: 'cop', belt: '#1a1a22', shoe: '#1e1a20', seed: 741, h: 1.8, expr: 'neutral' }, o);
const lady = o => Object.assign({ c: '#9a4a6a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 743, h: 1.64, expr: 'grin' }, o);
const gent = o => Object.assign({ c: '#5a4a3a', hat: 'fedora', must: '#3a2a20', belt: null, shoe: '#2a2230', seed: 745, h: 1.76, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const nachbar = o => Object.assign({ c: '#6a8a4a', hat: 'scarf', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'neutral' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
// Kugel: lit 0..1, modern = Kristallkugel, skel = nur Gerippe (Bau), nb = Anteil leuchtender Birnen
function tball(x, y, r, o = {}) { const lit = o.lit ?? 1, nb = o.nb ?? 1; X.save(); X.translate(x, y);
  if (lit > 0) { const g = X.createRadialGradient(0, 0, r * .2, 0, 0, r * 2.6); g.addColorStop(0, o.modern ? `rgba(200,230,255,${.6 * lit})` : `rgba(255,220,120,${.6 * lit})`); g.addColorStop(1, 'rgba(255,220,120,0)'); X.fillStyle = g; X.fillRect(-r * 2.6, -r * 2.6, r * 5.2, r * 5.2); }
  ell(0, 0, r, r); if (!o.skel) { X.fillStyle = o.modern ? '#2a3a6a' : (lit > .3 ? '#5a4a3a' : '#3a3440'); X.fill(); }
  if (o.modern) { for (let i = 0; i < 46; i++) { const a = rnd(i * 3) * 2 * PI, rr = Math.sqrt(rnd(i * 7)) * r * .9, px = Math.cos(a) * rr, py = Math.sin(a) * rr, s = r * .17;
      X.beginPath(); X.moveTo(px, py - s); X.lineTo(px + s * .9, py + s * .6); X.lineTo(px - s * .9, py + s * .6); X.closePath();
      const hue = ['255,90,160', '90,200,255', '255,220,90', '160,255,170', '200,140,255'][(i + Math.floor(T * 3)) % 5]; X.fillStyle = `rgba(${hue},${.55 + .45 * Math.abs(Math.sin(T * 3 + i))})`; X.fill(); }
    const sh = X.createRadialGradient(-r * .35, -r * .4, r * .05, -r * .35, -r * .4, r * .8); sh.addColorStop(0, 'rgba(255,255,255,.75)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ell(0, 0, r, r); X.fillStyle = sh; X.fill(); }
  else { X.strokeStyle = o.skel ? col('#3a3440', 0, 0) : '#2a2228'; X.lineWidth = r * .07;
    for (const k of [-.6, 0, .6]) { X.beginPath(); X.ellipse(0, 0, r * Math.sqrt(1 - k * k * .0) * Math.abs(Math.cos(k * 1.2)), r, 0, 0, 2 * PI); X.stroke(); }
    for (const k of [-.55, 0, .55]) { X.beginPath(); X.ellipse(0, k * r, r * Math.sqrt(1 - k * k), r * .18 * Math.sqrt(1 - k * k), 0, 0, 2 * PI); X.stroke(); }
    if (o.skel) { X.strokeStyle = col('#8a5a32', 0, 0); X.lineWidth = r * .05; for (const k of [-.3, .3]) { X.beginPath(); X.ellipse(0, k * r, r * Math.sqrt(1 - k * k), r * .15, 0, 0, 2 * PI); X.stroke(); } }
    const nB = 30; for (let i = 0; i < nB; i++) { if (i / nB >= nb) continue; const a = i * 2.39996, rr = Math.sqrt((i + .5) / nB) * r * .86, px = Math.cos(a) * rr, py = Math.sin(a) * rr;
      ell(px, py, r * .075, r * .075); X.fillStyle = lit > .3 ? `rgba(255,240,170,${.7 + .3 * Math.sin(T * 8 + i)})` : '#6a6470'; X.fill(); } }
  ell(0, 0, r, r); X.strokeStyle = PLUM; X.lineWidth = Math.max(r * .05, 2.6 / S); X.stroke(); X.restore(); }
// Times-Turm (keilförmiges Hochhaus) mit Mast; drop 0..1 = Kugelposition, lit = Fenster/Kugel an
function timesTower(x, z, s, o = {}) { setLayer(z); const w = 5 * s, h = 9 * s, lit = o.lit ?? (NIGHT > .4 ? 1 : 0), dark = o.dark || 0;
  rect(x - w / 2, -h, w, h); fillInk(col(o.modern ? '#4a5068' : '#c8b898'), 2.4, PLUM);
  rect(x - w * .38, -h - 1.6 * s, w * .76, 1.6 * s); fillInk(col(o.modern ? '#4a5068' : '#bcae8e'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w * .3, -h - 1.6 * s); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w * .3, -h - 1.6 * s); X.closePath(); fillInk(col('#6a7a8a'), 2.2, PLUM);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { const wx = x - w / 2 + .45 * s + c * .74 * s, wy = -h + .4 * s + r * .92 * s; rect(wx, wy, .4 * s, .55 * s);
    const on = lit * (1 - dark) > .3 && rnd(r * 11 + c * 3 + (o.seed || 0)) > .3; X.fillStyle = on ? `rgba(255,205,110,${.7 + .3 * NIGHT})` : col(o.modern ? '#2a3044' : '#5a6478'); X.fill(); }
  if (o.modern) { const cs = ['#ff4a8a', '#3ac8ff', '#ffd23a', '#7aff8a', '#b07aff']; for (let i = 0; i < 4; i++) { rect(x - w / 2 - .2 * s, -h + 1.2 * s + i * 1.9 * s, w + .4 * s, 1.5 * s);
      X.fillStyle = cs[(i + Math.floor(T * 1.5)) % 5]; X.globalAlpha = .9; X.fill(); X.globalAlpha = 1; ink(2.2, PLUM);
      for (let k = 0; k < 5; k++) { rect(x - w / 2 + (k * 1.05 + ((T * .8 + i) % 1)) * s, -h + 1.6 * s + i * 1.9 * s, .6 * s, .7 * s); X.fillStyle = 'rgba(255,255,255,.35)'; X.fill(); } } }
  const pTop = -h - 2.4 * s - 3.2 * s, pBot = -h - 2.4 * s - .3 * s; rect(x - .07 * s, pTop, .14 * s, pBot - pTop + .3 * s); X.fillStyle = col('#8a8f9a'); X.fill(); ink(1.6, PLUM);
  const r = (o.modern ? 1.5 : 1.1) * s, by = lerp(pTop + r * .2, pBot - r * .6, clamp(o.drop || 0, 0, 1));
  if (o.noball !== true) tball(x, by, r, { lit: o.ballLit ?? (lit * (1 - dark)), modern: o.modern });
  return [x, by]; }
function skyline(z, seed = 1) { setLayer(z); for (let i = 0; i < 16; i++) { const x = -60 + i * 8 + rnd(i + seed) * 3, h = 10 + rnd(i * 3 + seed) * 18, w = 5 + rnd(i * 5) * 3;
    rect(x - w / 2, -h, w, h); X.fillStyle = col(['#7a8098', '#6a7088', '#8a8ea4'][i % 3]); X.fill(); ink(1.6, PLUM);
    for (let k = 0; k < 12; k++) { const wx = x - w / 2 + 1 + (k % 3) * (w - 2) / 3, wy = -h + 1.5 + Math.floor(k / 3) * 3; rect(wx, wy, 1, 1.4); X.fillStyle = NIGHT > .4 && rnd(i * 7 + k) > .45 ? 'rgba(255,205,110,.8)' : col('#4a5068'); X.fill(); } } }
function nycStreet(o = {}) { sky(); skyline(140, 3); setLayer(80); for (const x of [-16, 16]) { rect(x - 4, -16, 8, 16); fillInk(col('#9a8a7a'), 2, PLUM); }
  const p = timesTower(0, 40, 1, o); lawn(30, '#6a6470'); setLayer(30); rect(-60, 0, 120, .4); X.fillStyle = col('#8a8490'); X.fill();
  if (o.crowd) bgCrowd(14, o.crowd, 5); lawn(6, '#7a7480', -60, 60); return p; }
function observatory(x, z, s, drop = 0) { setLayer(z); const w = 6 * s, h = 4 * s;
  rect(x - w / 2, -h, w, h); fillInk(col('#b0583a'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { rect(x - w / 2 + .7 * s + i * 1.4 * s, -h + .9 * s, .7 * s, 1.2 * s); X.fillStyle = col('#e8e0d0'); X.fill(); ink(1.8, PLUM); }
  for (const dx of [-w / 2, w / 2]) { rect(x + dx - .6 * s, -h - 1.6 * s, 1.2 * s, 1.6 * s); fillInk(col('#a84e34'), 2.2, PLUM); X.beginPath(); X.ellipse(x + dx, -h - 1.6 * s, .7 * s, .7 * s, 0, PI, 2 * PI); X.closePath(); fillInk(col('#4a7a7a'), 2.2, PLUM); }
  rect(x - w / 2 - .1 * s, -h - .25 * s, w + .2 * s, .25 * s); X.fillStyle = col('#e8e0d0'); X.fill(); ink(1.6, PLUM);
  const pTop = -h - 5.2 * s, pBot = -h - .3 * s; rect(x - .08 * s, pTop, .16 * s, pBot - pTop); X.fillStyle = col('#3a3440'); X.fill(); ink(1.4, PLUM);
  rect(x - .5 * s, pTop + .1 * s, 1 * s, .12 * s); X.fillStyle = col('#3a3440'); X.fill();
  const r = .75 * s, by = lerp(pTop + r + .2 * s, pBot - r - .9 * s, clamp(drop, 0, 1)); ell(x, by, r, r); fillInk(col('#e02a2a'), 2.4, PLUM);
  X.beginPath(); X.ellipse(x, by, r, r * .3, 0, 0, 2 * PI); X.strokeStyle = col('#a81a1a'); lw(2); X.stroke(); X.beginPath(); X.ellipse(x, by, r * .35, r, 0, 0, 2 * PI); X.stroke(); return [x, by]; }
function sailShip(x, z, s, c = '#7a4a2a') { setLayer(z); X.beginPath(); X.moveTo(x - 3 * s, -.6 * s); X.lineTo(x + 3.2 * s, -.6 * s); X.lineTo(x + 2.4 * s, .2 * s); X.lineTo(x - 2.4 * s, .2 * s); X.closePath(); fillInk(col(c), 2.2, PLUM);
  for (const [dx, hh] of [[-1.1, 4.2], [1.0, 3.6]]) { rect(x + dx * s - .06 * s, -.6 * s - hh * s, .12 * s, hh * s); X.fillStyle = col('#4a3020'); X.fill();
    X.beginPath(); X.moveTo(x + dx * s - .1 * s, -.6 * s - hh * s * .95); X.quadraticCurveTo(x + dx * s + 1.4 * s, -.6 * s - hh * s * .6, x + dx * s - .1 * s, -.9 * s); X.closePath(); fillInk(col('#f2ecdc'), 2, PLUM); } }
function greenwich(drop = 0) { sky(); ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(400, '#4a7ab0');
  setLayer(300); for (let i = 0; i < 6; i++) { rect(-150 + i * 55, -14, 20, 14); X.fillStyle = col('#9aa4b8'); X.fill(); }
  lawn(220, '#4a7ab0'); sailShip(-30, 180, 3.4); sailShip(34, 200, 3.0, '#5a3a2a');
  setLayer(60); X.beginPath(); X.moveTo(-80, 0); X.quadraticCurveTo(0, -16, 80, 0); X.closePath(); X.fillStyle = col('#5a9a4a'); X.fill(); ink(2.4, PLUM);
  const p = observatory(0, 42, 1.25, drop); setLayer(60); for (const tx of [-12, -9, 11, 14]) { rect(tx - .3, -6.5 - rnd(tx + 30) * 2, .6, 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(tx, -7 - rnd(tx + 30) * 2, 2.2, 1.8); X.fillStyle = col('#3a7a3a'); X.fill(); ink(1.8, PLUM); }
  lawn(14, '#6aaa52', -60, 60); return p; }
function deckWorld(drop = 0) { sky(); lawn(500, '#4a7ab0'); setLayer(260); X.beginPath(); X.moveTo(-60, 0); X.quadraticCurveTo(30, -28, 120, 0); X.closePath(); X.fillStyle = col('#5a9a4a'); X.fill();
  const p = observatory(30, 260, 1.4, drop); sailShip(-44, 320, 3.2);
  lawn(40, '#3a6aa0'); setLayer(-1.2, 0); rect(-40, -.9, 80, .9); X.fillStyle = col('#8a5a32'); X.fill(); ink(2, PLUM);
  lawn(-1.5, '#a87a4a', -40, 40, 0); for (const z of [-1.8, -2.2, -2.8]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#7a5232'); lw(2.5); X.stroke(); }
  setLayer(-1.9, 0); rect(1.9, -9, .18, 9); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); ink(2.2, PLUM); X.beginPath(); X.moveTo(1.99, -6); X.lineTo(-3, 0); X.moveTo(1.99, -6); X.lineTo(4, 0); X.strokeStyle = col('#c8b08a', 0, 0); lw(2); X.stroke(); return p; }
function workshop() { stoneRoom({ wall: '#6a5a50', wall2: '#5a4a42', win: true, wx: -2.4, floor: '#5a5258', floor2: '#4a4248' }); setLayer(8, 0);
  for (let i = 0; i < 5; i++) { rect(1.2 + i * .35, -3.2, .06, .8); X.fillStyle = col('#4a4450'); X.fill(); ink(1.4, PLUM); } rect(1.0, -3.25, 2, .08); X.fillStyle = col('#5a3a22'); X.fill(); }
function anvil(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.moveTo(-.5, -.78); X.lineTo(.55, -.78); X.quadraticCurveTo(.3, -.62, .2, -.55); X.lineTo(.25, -.3); X.lineTo(-.25, -.3); X.lineTo(-.2, -.55); X.lineTo(-.4, -.62); X.closePath();
  X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.3, -.3, .6, .3); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.stroke(); X.restore(); }
function clockFace(x, y, z, s, hh, mm, k = 1, night = false) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, 0, .6, .6); X.fillStyle = night ? '#2a3466' : '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(0, 0, .52, .52); X.strokeStyle = '#c8a030'; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.sin(a) * .42, -Math.cos(a) * .42); X.lineTo(Math.sin(a) * .48, -Math.cos(a) * .48); X.strokeStyle = night ? '#fbf7ee' : PLUM; X.lineWidth = .03; X.stroke(); }
  const ah = (hh % 12 + mm / 60) / 12 * 2 * PI, am = mm / 60 * 2 * PI; X.lineCap = 'round';
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ah) * .28, -Math.cos(ah) * .28); X.lineWidth = .06; X.strokeStyle = night ? '#ffe14d' : PLUM; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(am) * .42, -Math.cos(am) * .42); X.lineWidth = .04; X.stroke(); ell(0, 0, .05, .05); X.fillStyle = '#d8322e'; X.fill(); X.restore(); }
function blueprint(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.03);
  rect(-.9, -.75, 1.8, 1.5); X.fillStyle = '#2a5aa0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = .025; X.strokeRect(-.25, -.1, .5, .75); X.beginPath(); X.moveTo(0, -.1); X.lineTo(0, -.6); X.stroke();
  X.beginPath(); X.arc(0, -.5, .11, 0, 2 * PI); X.stroke(); X.setLineDash([.05, .04]); X.beginPath(); X.moveTo(.2, -.5); X.lineTo(.2, -.18); X.stroke(); X.setLineDash([]);
  X.beginPath(); X.moveTo(.15, -.24); X.lineTo(.2, -.16); X.lineTo(.25, -.24); X.stroke(); X.font = '800 .13px Poppins'; X.fillStyle = '#ffffff'; X.fillText('00:00', .3, -.3); X.restore(); }
function confetti(t0, n = 90) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); const cs = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a', '#ffffff', '#c87aff'];
  for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * 1.5; if (d < 0) continue; const x = (rnd(i) * W + Math.sin(d * 2 + i) * 40) % W, y = -40 + d * (160 + rnd(i * 5) * 140);
    if (y > H) continue; X.save(); X.translate(x, y); X.rotate(d * 4 + i); X.fillStyle = cs[i % 6]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
function searchLight(a) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (const [x0, ph] of [[.2, 0], [.8, 1.7]]) { const ang = -PI / 2 + Math.sin(T * .6 + ph) * .35; X.beginPath(); X.moveTo(W * x0, H * .7); X.lineTo(W * x0 + Math.cos(ang - .05) * 2200, H * .7 + Math.sin(ang - .05) * 2200); X.lineTo(W * x0 + Math.cos(ang + .05) * 2200, H * .7 + Math.sin(ang + .05) * 2200); X.closePath(); X.fillStyle = `rgba(200,210,255,${.12 * a})`; X.fill(); }
  X.restore(); }
function balcony(x, z, w = 2.4) { setLayer(z, 0); rect(x - w / 2, -1.0, w, .08); X.fillStyle = col('#3a3440', 0, 0); X.fill(); ink(2, PLUM); for (let i = 0; i <= 10; i++) { rect(x - w / 2 + i * w / 10 - .02, -1, .04, 1); X.fill(); } }
// ---------- Welten ----------
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards(o.floor || '#6a4630', o.floor2 || '#523522'); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'nyc') { nycStreet(o); return; }
  if (w === 'greenwich') { greenwich(o.drop || 0); return; }
  if (w === 'deck') { deckWorld(o.drop || 0); return; }
  if (w === 'office') { stoneRoom({ wall: '#7a6a5a', wall2: '#6a5a4a', wx: 2.4 }); setLayer(8, 0); rect(-3.6, -3.6, 1.8, 1.2); X.fillStyle = col('#f2eee2'); X.fill(); ink(2, PLUM); rect(-3.5, -3.5, 1.6, .25); X.fillStyle = col('#3a3440'); X.fill(); return; }
  if (w === 'shop') { workshop(); return; }
  if (w === 'de') { street(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bo = B('ochs'), bb = B('ban'), bw = B('why'), bp = B('palmer'), bu = B('build'), bd = B('drop'), bk = B('war'), bt = B('today'), by = B('payoff');
  const tKugel = w('Silvester-Kugel'), tWelt = w('Welt'), tFeu = w('Feuerwerk'), tVerb = w('verboten'),
    tYork = w('York'), t1904 = w('1904'), tZeit = w('Zeitungsverleger'), tOchs = w('Ochs'), tTurm = w('Turm', bo.s), tPlatz = w('Platz'), tSquare = w('Square'), tAnS = w('An', bo.s), tFeu2 = w('Feuerwerk', bo.s + 6),
    tZwei = w('zwei', bb.s), tVerbi = w('verbietet'), tOchs2 = w('Ochs', bb.s), tLeucht = w('leuchtet'), tKnallt = w('knallt'),
    tIdee = w('Idee'), tKugW = w('Kugel', bw.s), tSee = w('Seefahrt'), t1833 = w('1833'), tGreen = w('Greenwich', bw.s), t13 = w('13'), tRote = w('rote'), tMast = w('Mast', bw.s), tHin = w('hinunter', bw.s), tLeute = w('Seeleute'), tThemse = w('Themse'), tUhren = w('Uhren'),
    tChef = w('Chefelektriker'), tZk = w('Zeitkugel'), tPlan = w('Plan'), tTurmP = w('Turm', bp.s), tNur = w('Nur', bp.s), tMittags = w('mittags'), tMitter = w('Mitternacht'),
    tMetall = w('Metallbauer'), tAus = w('Aus', bu.s), tHolz = w('Holz'), tEin = w('eineinhalb'), t320 = w('320'), tHundert = w('hundert'), tGlueh = w('Glühbirnen'),
    t1907 = w('1907'), tRutscht = w('rutscht'), tMastD = w('Mast', bd.s), tMenge = w('Menge'), tJubelt = w('jubelt'), tHurra = w('Hurra'), t1908 = w('1908'),
    t1942 = w('1942'), t1943 = w('1943'), tDunkel = w('dunkel', bk.s), tVerd = w('Verdunkelung'), tKrieg = w('Krieg'),
    tSechs = w('sechs'), tTonnen = w('Tonnen'), tKrist = w('Kristalle'), tUnd2 = w('Und', bt.s + 2), tOrig = w('Original'), tFaellt = w('Fällt', bt.s), tTag = w('Tag', bt.s + 3),
    tBoell = w('Böllerverbot'), tGestr = w('gestritten'), tEinf = w('Einfach'), tFallen = w('fallen', by.s), tHat = w('Hat', by.s), tGekl = w('geklappt');
  KICKS = [[tKugel, 10], [tFeu, 10], [tVerb, 16], [t1904, 10], [tOchs, 8], [tSquare, 12], [tFeu2, 14], [tVerbi, 16], [tKnallt, 12], [tSee, 12], [t1833, 10], [t13, 10], [tHin, 12], [tUhren, 10],
    [tZk, 10], [tPlan, 8], [tMitter, 14], [tMetall, 8], [tHolz, 8], [t320, 14], [tGlueh, 12], [t1907, 10], [tRutscht, 10], [tHurra, 16], [t1908, 12], [t1942, 10], [tDunkel, 14], [tKrieg, 12],
    [tSechs, 12], [tTonnen, 14], [tKrist, 10], [tOrig, 10], [tFaellt, 12], [tBoell, 12], [tGestr, 14], [tEinf, 10], [tFallen, 12], [tGekl, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tVerb - .05, b: tVerb + .7, amp: 1.8 }, { a: tFeu2, b: tFeu2 + 1.2, amp: 1.4 }, { a: tVerbi - .05, b: tVerbi + .7, amp: 2.0 }, { a: tMitter - .05, b: tMitter + .6, amp: 1.4 },
    { a: t320 - .05, b: t320 + .6, amp: 1.6 }, { a: tHurra - .05, b: tHurra + 1.0, amp: 1.8 }, { a: tDunkel - .05, b: tDunkel + .6, amp: 1.5 }, { a: tTonnen - .05, b: tTonnen + .6, amp: 1.8 }, { a: tGestr - .1, b: tGestr + .8, amp: 2.0 }];
  DANGER = [tVerb, tVerbi, tKrieg, tGestr];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', sea = '#7ad0ff';
  const crowd1907 = (t, cheer, z = -2.9) => { for (const [x, fn, s] of [[-1.55, gent, 901], [-.5, lady, 903], [.55, gent, 905], [1.55, lady, 907]]) P(fn, { x, z: z - (s % 4) * .05, face: x < 0 ? 1 : -1, seed: s, c: ['#5a4a3a', '#7a3a5a', '#3a4a5a', '#4a6a5a'][(s - 901) / 2], pose: cheer ? (s % 4 ? 'cheer' : 'wave') : 'idle', expr: cheer ? 'grin' : 'smile', jump: cheer ? hop(t + s) : 0, hatLift: cheer && s % 4 === 1 ? .12 + .1 * Math.abs(Math.sin(t * 5)) : 0 }); };
  SHOTS = [
    // hook
    { s: 0, e: tFeu - .05, light: NITE, cam: C(0, tFeu, -10.4, -9.7, -2), fx: () => { confetti(.2, 70); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .15, crowd: 60 }); P(typ, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(fan, { x: 1.2, face: -1, pose: 'cheer', expr: 'grin', jump: hop(t) });
        L1(-1, 'DIE BERÜHMTESTE', .54); L2(t, tKugel, 'SILVESTERKUGEL', .58, gold); } },
    { s: tFeu - .05, e: bo.s, light: DARK, cam: C(tFeu, bo.s, -10.1, -9.4, 2), fx: () => { fireworks(tFeu - .4, 4, .3); if (T > tVerb) flash(tVerb, .5, '255,80,80'); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .15 }); banSign(0, -2.4, -2.3, 1.0, gk(tVerb - .2)); const sh = t > tVerb; P(typ, { x: -1.25, face: 1, pose: sh ? 'shock' : 'hold', item: sh ? null : 'rocket', expr: sh ? 'shock' : 'grin' }); P(fan, { x: 1.25, face: -1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'smile' });
        L1(tFeu - .05, 'GIBT ES NUR WEGEN', .5); L2(t, tVerb, 'FEUERWERKSVERBOT!', .5, red); } },
    // ochs
    { s: bo.s, e: tZeit - .05, light: DAY, cam: C(bo.s, tZeit, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); for (const [x, fn, s, f] of [[-1.3, gent, 911, 1], [1.2, lady, 913, -1]]) P(fn, { x: x + (t - bo.s) * .25 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(bo.s, 'NEW YORK', .66); L2(t, t1904, '1904', .7, gold); } },
    { s: tZeit - .05, e: tPlatz - .05, light: DAY, cam: C(tZeit, tPlatz, -10.1, -9.5, 2), fx: () => { if (T > tTurm) sparkle(.3, -2.6, -2.3, tTurm, .5, 7); },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); P(ochs, { x: -.75, face: 1, pose: t > tTurm ? 'point' : 'hold', item: t > tTurm ? null : 'paper', expr: 'grin' }); P(gent, { x: 1.2, face: -1, seed: 915, pose: 'idle', expr: 'smile', c: '#4a5a6a' });
        L1(tZeit - .05, 'VERLEGER ADOLPH OCHS', .44); L2(t, tTurm, 'ZIEHT IN EINEN TURM', .48, gold); } },
    { s: tPlatz - .05, e: tAnS - .05, light: DAY, cam: C(tPlatz, tAnS, -10.3, -9.6, -2), fx: () => { if (T > tSquare) sparkle(.0, -2.2, -2.3, tSquare, .6, 9); },
      draw: t => { bgPass({ w: 'nyc', noball: true, lit: 0 }); const k = gk(tSquare - .35); if (k > 0) { setLayer(-2.35, 0); X.save(); X.translate(0, -1.2 * (1 - k) * 0); signpost(0, -2.35, 'TIMES SQUARE'); X.restore(); }
        P(ochs, { x: -1.15, face: 1, pose: t > tSquare ? 'cheer' : 'point', expr: 'grin', jump: t > tSquare ? hop(t) : 0 }); P(lady, { x: 1.2, face: -1, seed: 917, pose: t > tSquare ? 'wave' : 'idle', expr: 'grin' });
        L1(tPlatz - .05, 'DER PLATZ HEISST JETZT', .44); L2(t, tSquare, 'TIMES SQUARE', .6, gold); } },
    { s: tAnS - .05, e: bb.s, light: DARK, cam: C(tAnS, bb.s, -10.1, -9.5, 2), fx: () => { fireworks(tFeu2 - .3, 7, .3); if (T > tFeu2) flash(tFeu2, .35, '255,220,160'); },
      draw: t => { bgPass({ w: 'nyc', noball: true, crowd: 50 }); P(ochs, { x: -.6, face: 1, pose: t > tFeu2 ? 'cheer' : 'wave', expr: 'grin', jump: t > tFeu2 ? hop(t) : 0 }); P(lady, { x: .75, face: -1, seed: 919, pose: 'cheer', expr: 'grin' });
        L1(tAnS - .05, 'SILVESTER 1904', .5); L2(t, tFeu2, 'GROSSES FEUERWERK!', .5, gold); } },
    // ban
    { s: bb.s, e: tOchs2 - .05, light: DUSK, cam: C(bb.s, tOchs2, -10.4, -9.7, -2), fx: () => { if (T > tVerbi) flash(tVerbi, .45, '255,80,80'); },
      draw: t => { bgPass({ w: 'nyc', noball: true }); banSign(.1, -2.3, -2.3, .9, gk(tVerbi - .2)); P(cop, { x: 1.2, face: -1, pose: t > tVerbi ? 'point' : 'idle', expr: 'neutral' }); P(ochs, { x: -1.2, face: 1, pose: t > tVerbi ? 'shock' : 'idle', expr: t > tVerbi ? 'shock' : 'smile', hatLift: t > tVerbi ? .12 : 0 });
        L1(bb.s, '2 JAHRE SPÄTER:', .54); L2(t, tVerbi, 'FEUERWERK VERBOTEN!', .48, red); } },
    { s: tOchs2 - .05, e: bw.s, light: ROOM, cam: C(tOchs2, bw.s, -10.1, -9.5, 2), fx: () => { if (T > tKnallt) { sparkle(.5, -2.9, -2.3, tKnallt, .5, 8); } },
      draw: t => { bgPass({ w: 'office' }); P(ochs, { x: -.85, face: 1, pose: t > tKnallt ? 'point' : 'idle', expr: t > tLeucht ? 'grin' : 'worried', lean: Math.sin(T * 3) * 3 });
        thought(.55, -2.75, -2.3, tLeucht - .3, .9, () => { X.save(); X.scale(1.4, 1.4); ell(0, -.03, .14, .16); X.fillStyle = '#fff2a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); rect(-.06, .12, .12, .08); X.fillStyle = '#9a9aa4'; X.fill(); X.stroke();
          if (T > tKnallt - .1) { X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#d02a2a'; X.fillText('KEIN BUMM', 0, -.24); } X.restore(); });
        L1(tOchs2 - .05, 'ETWAS, DAS LEUCHTET …', .46); L2(t, tKnallt, '… ABER NICHT KNALLT', .46, gold); } },
    // why
    { s: bw.s, e: tSee - .05, light: ROOM, cam: C(bw.s, tSee, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'office' }); P(ochs, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(palmer, { x: 1.1, face: -1, pose: 'idle', expr: 'neutral' });
        L1(bw.s, 'WEISST DU, WOHER …', .5); L2(t, tKugW, '… DIE KUGEL KOMMT?', .48, gold); } },
    { s: tSee - .05, e: t1833 - .05, light: DAY, cam: C(tSee, t1833, -10.1, -9.5, 2), fx: () => { sparkle(0, -2.8, -2.3, tSee, .5, 7); },
      draw: t => { bgPass({ w: 'deck', drop: 0 }); P(capt, { x: -.9, face: 1, pose: 'point', expr: 'grin' }); P(sailor, { x: 1.0, face: -1, pose: 'wave', expr: 'grin' });
        L1(tSee - .05, 'VON DER …', .58); L2(t, tSee, 'SEEFAHRT!', .7, sea); } },
    { s: t1833 - .05, e: tLeute - .05, light: DAY, cam: C(t1833, tLeute, -10.4, -9.6, -2), fx: () => { if (T > tHin) puff(.0, -2.3, tHin, .4, -2.6); },
      draw: t => { const dr = clamp((t - tMast) / .5, 0, 1); bgPass({ w: 'greenwich', drop: sst(dr) }); clockFace(-1.0, -2.75, -2.3, .7, 12 + (t > t13 ? 1 : 0), t > t13 ? 0 : 55 + 5 * clamp((t - t1833) / 2.5, 0, 1), gk(t13 - .3));
        P(capt, { x: 1.15, face: -1, pose: t > tHin ? 'point' : 'hold', item: t > tHin ? null : 'watch', expr: t > tHin ? 'grin' : 'neutral' });
        L1(t1833 - .05, 'GREENWICH, SEIT 1833', .44); L2(t, t13, 'TÄGLICH 13 UHR', .54, red); } },
    { s: tLeute - .05, e: bp.s, light: DAY, cam: C(tLeute, bp.s, -10.1, -9.5, 2), fx: () => { if (T > tUhren) sparkle(-.6, -1.3, -2.3, tUhren, .4, 6); },
      draw: t => { bgPass({ w: 'deck', drop: sst(clamp((t - tLeute - .4) / .6, 0, 1)) }); P(capt, { x: -.7, face: 1, pose: 'hold', item: 'watch', expr: t > tUhren ? 'grin' : 'neutral' }); P(sailor, { x: .7, face: -1, seed: 751, pose: 'hold', item: 'watch', expr: 'smile' });
        L1(tLeute - .05, 'SEELEUTE AUF DER THEMSE', .42); L2(t, tUhren, 'STELLEN IHRE UHREN', .5, sea); } },
    // palmer
    { s: bp.s, e: tPlan - .05, light: ROOM, cam: C(bp.s, tPlan, -10.4, -9.7, -2), fx: () => { if (T > tZk) sparkle(.55, -2.8, -2.3, tZk, .5, 7); },
      draw: t => { bgPass({ w: 'office' }); P(palmer, { x: -.9, face: 1, pose: 'hold', item: 'bulb', expr: 'grin' });
        thought(.6, -2.8, -2.3, tZk - .2, .9, () => { X.save(); rect(-.02, -.4, .04, .7); X.fillStyle = '#3a3440'; X.fill(); const d = clamp((T - tZk) / .8, 0, 1); ell(0, -.25 + d * .35, .14, .14); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); });
        L1(bp.s, 'DER CHEFELEKTRIKER', .48); L2(t, tZk, 'KENNT DIE ZEITKUGEL', .48, gold); } },
    { s: tPlan - .05, e: tNur - .05, light: ROOM, cam: C(tPlan, tNur, -10.1, -9.5, 2), fx: () => { if (T > tTurmP) sparkle(.1, -2.7, -2.3, tTurmP, .5, 7); },
      draw: t => { bgPass({ w: 'office' }); blueprint(.1, -2.7, -2.4, .85, gk(tPlan - .2)); P(palmer, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(ochs, { x: 1.25, face: -1, pose: t > tTurmP ? 'cheer' : 'idle', expr: t > tTurmP ? 'grin' : 'neutral' });
        L1(tPlan - .05, 'SEIN PLAN:', .6); L2(t, tTurmP, 'KUGEL AUF DEN TURM', .5, gold); } },
    { s: tNur - .05, e: bu.s, light: t => T < tMitter - .1 ? { gold: .1 } : { gold: .05, night: .9 }, cam: C(tNur, bu.s, -10.3, -9.6, -2), fx: () => { if (T > tMitter) sparkle(.6, -2.6, -2.3, tMitter, .6, 9); },
      draw: t => { bgPass({ w: 'nyc', drop: 0 }); const m = t > tMitter - .1; clockFace(-.6, -2.7, -2.3, .75, 12, 0, gk(tMittags - .2), m); if (!m && t > tMittags) cross(-.6, -2.7, -2.25, .5, clamp((t - tMittags - .2) / .3, 0, 1));
        P(palmer, { x: 1.15, face: -1, pose: m ? 'cheer' : 'point', expr: 'grin' });
        L1(tNur - .05, 'NICHT MITTAGS …', .54); L2(t, tMitter, 'UM MITTERNACHT!', .56, gold); } },
    // build
    { s: bu.s, e: tAus - .05, light: WARM, cam: C(bu.s, tAus, -10.4, -9.7, -2), fx: () => { for (let i = 0; i < 4; i++) embers(.25, -1.0, -2.3, bu.s + .3 + i * .7, .5); },
      draw: t => { bgPass({ w: 'shop' }); anvil(.3, -2.4, .9); P(starr, { x: -.55, face: 1, pose: 'hold', item: 'hammer', expr: 'grin', lean: Math.sin(T * 8) * 4 });
        L1(bu.s, 'EIN JUNGER', .6); L2(t, tMetall, 'METALLBAUER', .64, gold); } },
    { s: tAus - .05, e: t320 - .05, light: WARM, cam: C(tAus, t320, -10.1, -9.5, 2), fx: () => { if (T > tEin) sparkle(.45, -2.3, -2.3, tEin, .5, 6); },
      draw: t => { bgPass({ w: 'shop' }); setLayer(-2.35, 0); tball(.45, -1.55, .76, { lit: 0, skel: true, nb: 0 }); if (t > tEin) { setLayer(-2.3, 0); X.beginPath(); X.moveTo(-.31, -2.5); X.lineTo(1.21, -2.5); X.moveTo(-.31, -2.6); X.lineTo(-.31, -2.4); X.moveTo(1.21, -2.6); X.lineTo(1.21, -2.4); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); label(.45, -2.65, -2.3, tEin, '1,5 M', .3); }
        P(starr, { x: -1.2, face: 1, pose: 'point', expr: 'grin' });
        L1(tAus - .05, 'EISEN + HOLZ', .6); L2(t, tEin, 'EINEINHALB METER', .52, gold); } },
    { s: t320 - .05, e: bd.s, light: ROOM, cam: C(t320, bd.s, -10.3, -9.6, -2), fx: () => { if (T > tGlueh) sparkle(.45, -1.6, -2.3, tGlueh, .7, 10); },
      draw: t => { bgPass({ w: 'shop' }); const nb = clamp((t - tHundert + .2) / 1.0, 0, 1); setLayer(-2.35, 0); tball(.45, -1.6, .76, { lit: nb > .05 ? .4 + .6 * nb : 0, nb });
        bigCal(-.85, -2.95, -2.3, .6, '320 KG', 'GEWICHT', gk(t320 - .1), '#8a4ab0'); P(starr, { x: -1.25, face: 1, pose: t > tGlueh ? 'cheer' : 'idle', expr: 'grin', jump: t > tGlueh ? hop(t) : 0 });
        L1(t320 - .05, 'RUND 320 KILO', .54); L2(t, tHundert, '100 GLÜHBIRNEN', .54, gold); } },
    // drop
    { s: bd.s, e: tMenge - .05, light: DARK, cam: C(bd.s, tMenge, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', drop: sst(clamp((t - tRutscht) / 1.6, 0, 1)), crowd: 70 }); crowd1907(t, false);
        L1(bd.s, 'SILVESTER 1907', .54); L2(t, tRutscht, 'DIE KUGEL FÄLLT!', .56, gold); } },
    { s: tMenge - .05, e: bk.s, light: DARK, cam: C(tMenge, bk.s, -10.1, -9.4, 2), fx: () => { if (T > tHurra) { flash(tHurra, .35, '255,230,160'); sparkle(0, -3.0, -2.3, tHurra, .9, 12); } },
      draw: t => { bgPass({ w: 'nyc', drop: 1, crowd: 70 }); crowd1907(t, t > tJubelt - .1);
        L1(tMenge - .05, 'DIE MENGE JUBELT:', .5); L2(t, tHurra, 'HURRA FÜR 1908!', .56, gold); } },
    // war
    { s: bk.s, e: tVerd - .05, light: DARK, cam: C(bk.s, tVerd, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'nyc', drop: 0, dark: 1, ballLit: 0 }); bigCal(-.75, -2.85, -2.3, .55, '1942', 'JAHR', gk(t1942 - .1), '#5a4a6a', -.06); bigCal(.75, -2.85, -2.3, .55, '1943', 'JAHR', gk(t1943 - .1), '#5a4a6a', .05);
        P(gent, { x: -1.2, face: 1, seed: 921, c: '#3a3a4a', pose: 'idle', expr: 'worried' }); P(lady, { x: 1.2, face: -1, seed: 923, c: '#4a3a4a', pose: t > tDunkel ? 'shock' : 'idle', expr: 'worried' });
        L1(bk.s, '1942 UND 1943', .54); L2(t, tDunkel, 'DER TURM BLEIBT DUNKEL', .44, '#c8c4d8'); } },
    { s: tVerd - .05, e: bt.s, light: DARK, cam: C(tVerd, bt.s, -10.1, -9.5, 2), fx: () => { searchLight(clamp((T - tVerd) / .6, 0, 1)); },
      draw: t => { bgPass({ w: 'nyc', drop: 0, dark: 1, ballLit: 0, crowd: 40 }); crowd1907(t, false);
        L1(tVerd - .05, 'VERDUNKELUNG', .58); L2(t, tKrieg, 'IM KRIEG', .64, red); } },
    // today
    { s: bt.s, e: tUnd2 - .05, light: NITE, cam: C(bt.s, tUnd2, -10.4, -9.7, -2), fx: () => { confetti(tKrist - .3, 90); if (T > tTonnen) sparkle(0, -2.5, -2.3, tTonnen, .7, 10); },
      draw: t => { bgPass({ w: 'nyc', modern: true, drop: .1, crowd: 70 }); setLayer(-2.4, 0); tball(0, -2.3, .7 * gk(tHeute()), { modern: true }); P(typ, { x: -1.25, face: 1, pose: t > tTonnen ? 'shock' : 'point', expr: t > tTonnen ? 'shock' : 'grin' }); P(fan, { x: 1.25, face: -1, pose: 'cheer', expr: 'grin', jump: hop(t) });
        L1(bt.s, 'HEUTE: FAST 6 TONNEN', .46); L2(t, tKrist, 'VOLLER KRISTALLE', .54, sea); } },
    { s: tUnd2 - .05, e: by.s, light: DAY, cam: C(tUnd2, by.s, -10.1, -9.5, 2), fx: () => { if (T > tFaellt + .3) puff(0, -2.3, tFaellt + .3, .4, -2.6); },
      draw: t => { bgPass({ w: 'greenwich', drop: sst(clamp((t - tFaellt) / .5, 0, 1)) }); P(capt, { x: -1.15, face: 1, pose: 'point', expr: 'grin' }); P(lady, { x: 1.2, face: -1, seed: 925, c: '#4a6a8a', pose: t > tFaellt ? 'wave' : 'idle', expr: 'smile' });
        L1(tUnd2 - .05, 'UND DAS ORIGINAL?', .52); L2(t, tFaellt, 'FÄLLT JEDEN TAG!', .54, red); } },
    // payoff
    { s: by.s, e: tEinf - .05, light: DUSK, cam: C(by.s, tEinf, -10.4, -9.7, -2), fx: () => { if (T > tGestr) { sweat(-.9, -2.1, -2.3, tGestr); flash(tGestr, .3, '255,80,80'); } },
      draw: t => { bgPass({ w: 'de' }); const g = t > tGestr - .2; P(typ, { x: -1.0, face: 1, pose: 'hold', item: 'rocket', expr: g ? 'shock' : 'grin', lean: g ? Math.sin(T * 14) * 5 : 0 }); P(nachbar, { x: 1.0, face: -1, pose: g ? 'point' : 'idle', expr: g ? 'shock' : 'worried', lean: g ? Math.sin(T * 13 + 1) * 5 : 0 });
        if (t > tBoell) banSign(.0, -3.5, -2.35, .45, gk(tBoell - .1));
        L1(by.s, 'BÖLLERVERBOT?', .58); L2(t, tGestr, 'STREIT!', .74, red); } },
    { s: tEinf - .05, e: 9999, light: DARK, cam: C(tEinf, tEinf + 6, -10.3, -9.6, 2), fx: () => { if (T > tFallen + .8) sparkle(.15, -.6, -2.3, tFallen + .8, .5, 9); if (T > tGekl) confetti(tGekl - .1, 60); },
      draw: t => { bgPass({ w: 'de' }); sbDrop = sst(clamp((t - tFallen) / .8, 0, 1)); P(typ, { x: -1.15, face: 1, pose: t > tHat ? 'cheer' : 'idle', expr: 'grin', jump: t > tHat ? hop(t) : 0 }); { setLayer(-2.4, 0); rect(.12, -2.7, .07, 2.7); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); ink(2, PLUM); const gy = lerp(-2.55, -.45, sbDrop); X.save(); X.translate(0, 0); tball(.155, gy, .26, { lit: 1 }); X.restore(); }
        P(nachbar, { x: 1.05, face: -1, pose: t > tFallen ? 'cheer' : 'point', expr: 'grin', jump: t > tHat ? hop(t + .4) : 0 });
        L1(tEinf - .05, 'EINFACH KUGEL FALLEN LASSEN', .42); L2(t, tHat, 'HAT SCHON MAL GEKLAPPT!', .44, gold); } },
  ];
  function tHeute() { return bt.s - .2; }
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
