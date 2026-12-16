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
// Darf man Salz streuen? Berlins Glatteis-Winter 2026: Salzverbot, Senats-Ausnahme, Gericht, Bäume, Gesetz.
// ---------- hats ----------
const _hatZ = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'barett') { X.beginPath(); X.ellipse(0, top + .12 * HH, .52 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#16141c', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .09 * HH); X.fillStyle = col('#2a2834', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'fire') { X.beginPath(); X.ellipse(0, top + .16 * HH, .5 * hw, .4 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#d8dce4', 0, 0); X.fill(); X.stroke();
    rect(-.06 * hw, top - .24 * HH, .12 * hw, .4 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .08 * HH); X.fillStyle = col('#b8bcc6', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .17 * HH, 1.04 * hw, .05 * HH); X.fillStyle = '#f2e23a'; X.fill(); X.restore(); return; }
  if (t === 'ocap') { rect(-.42 * hw, top - .12 * HH, .84 * hw, .3 * HH); X.fillStyle = col('#24304a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.18 * hw, top + .18 * HH, .5 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#141a28', 0, 0); X.fill(); X.stroke();
    rect(-.42 * hw, top + .06 * HH, .84 * hw, .06 * HH); X.fillStyle = '#e0c040'; X.fill(); X.restore(); return; }
  if (t === 'nabu') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a8a44', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#2a6a34', 0, 0); X.fill(); X.stroke(); ell(0, top - .24 * HH, .12 * hw, .12 * hw); X.fillStyle = '#e8f0d0'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bob') { X.beginPath(); X.ellipse(0, top + .3 * HH, .56 * hw, .5 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke();
    rect(-.56 * hw, top + .25 * HH, .14 * hw, .5 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'side') { X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5a62', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatZ(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemZ = item;
function bagShape(cx, cy, w, h, c, txt, f) { X.beginPath(); X.moveTo(cx - w / 2, cy - h / 2); X.lineTo(cx + w / 2, cy - h / 2); X.lineTo(cx + w / 2 + .03, cy + h / 2); X.lineTo(cx - w / 2 - .03, cy + h / 2); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  rect(cx - w / 2, cy - h / 2, w, h * .14); X.fillStyle = col('#3a7ac8', 0, 0); X.fill();
  if (txt) { X.save(); X.translate(cx, cy + h * .12); X.scale(f, 1); X.font = `800 ${h * .26}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#2a3a6a'; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; } }
function grains(x, y, t0, n = 18, spread = .3, drop = 1.6) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const u = ((d * 1.4 + rnd(i * 3)) % 1); const yy = y + u * drop, xx = x + (rnd(i * 7) - .3) * spread * u * 2; if (yy > -.02) continue;
    rect(xx - .012, yy - .012, .024, .024); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = 'rgba(40,30,60,.5)'; X.lineWidth = .006; X.stroke(); } }
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S; const f = p.face || 1;
  if (t === 'saltbag') { bagShape(r[0] + .04, r[1] + .12, .42, .5, '#f4f4f0', 'SALZ', f); return; }
  if (t === 'pack') { bagShape(r[0] + .02, r[1] - .14, .3, .36, '#e8f2fa', 'SALZ', f); return; }
  if (t === 'shaker') { X.save(); X.translate(r[0], r[1]); X.rotate(p.shake ? 2.6 + Math.sin(T * 26) * .25 : 0);
    rect(-.07, -.22, .14, .24); X.fillStyle = '#f6f6f6'; X.fill(); X.stroke(); X.beginPath(); X.ellipse(0, -.22, .07, .05, 0, PI, 2 * PI); X.fillStyle = '#c8ccd6'; X.fill(); X.stroke(); X.restore();
    if (p.shake) grains(r[0] + .1, r[1] + .1, 0, 14, .15, 2.0); return; }
  if (t === 'gavel') { X.save(); X.translate(r[0], r[1]); X.rotate(p.hit ? .9 : -.3); X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.42); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#7a4a28', 0, 0); X.lineWidth = .04; X.stroke();
    rect(-.14, -.52, .28, .13); X.fillStyle = col('#6a3a20', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); return; }
  if (t === 'placard') { X.beginPath(); X.moveTo(r[0], r[1] + .4); X.lineTo(r[0], r[1] - 1.0); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .035; X.stroke();
    rect(r[0] - .5, r[1] - 1.45, 1.0, .6); X.fillStyle = col('#fbf6e6', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    X.save(); X.translate(r[0], r[1] - 1.08); X.scale(f, 1); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a7a34'; X.fillText(p.txt || 'KLAGE!', 0, 0); X.restore(); X.textAlign = 'left'; return; }
  if (t === 'ticket') { X.save(); X.translate(r[0] + .05, r[1] - .12); X.rotate(-.15); rect(-.13, -.18, .26, .34); X.fillStyle = '#fff8d8'; X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { rect(-.09, -.12 + i * .07, .18, .015); X.fillStyle = '#7a6a8a'; X.fill(); } X.restore(); return; }
  if (t === 'phone') { X.save(); X.translate(r[0], r[1] - .1); rect(-.08, -.15, .16, .28); X.fillStyle = '#26222e'; X.fill(); X.stroke(); rect(-.06, -.12, .12, .2); X.fillStyle = '#8ad0ff'; X.fill(); X.restore(); return; }
  if (t === 'shovel') { X.beginPath(); X.moveTo(r[0], r[1] - .5); X.lineTo(r[0] + .1, r[1] + .9); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .035; X.stroke();
    X.beginPath(); X.moveTo(r[0] - .12, r[1] + .85); X.lineTo(r[0] + .32, r[1] + .85); X.lineTo(r[0] + .26, r[1] + 1.25); X.lineTo(r[0] - .06, r[1] + 1.25); X.closePath(); X.fillStyle = col('#e05a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); return; }
  return _itemZ(t, hands, h, p);
};
// ---------- characters ----------
const ben = (o) => Object.assign({ c: '#3a6a9a', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 11, h: 1.76, expr: 'smile' }, o);
const lina = (o) => Object.assign({ c: '#a8445a', hat: 'bob', belt: null, shoe: '#3a2228', seed: 23, h: 1.68, expr: 'smile' }, o);
const opa = (o) => Object.assign({ c: '#6a5a3a', hat: 'side', belt: null, shoe: '#2a2018', seed: 31, h: 1.72, expr: 'neutral' }, o);
const fire = (o) => Object.assign({ c: '#2a3446', hat: 'fire', belt: '#f2e23a', shoe: '#111', seed: 41, h: 1.82, expr: 'neutral' }, o);
const official = (o) => Object.assign({ c: '#2e3446', hat: 'hair', belt: null, shoe: '#111', seed: 51, h: 1.8, expr: 'smile' }, o);
const nabu = (o) => Object.assign({ c: '#5a7a3a', hat: 'nabu', belt: null, shoe: '#3a2a1e', seed: 61, h: 1.74, expr: 'neutral' }, o);
const judge = (o) => Object.assign({ c: '#16141c', hat: 'barett', belt: null, shoe: '#111', seed: 71, h: 1.78, expr: 'neutral' }, o);
const ordnung = (o) => Object.assign({ c: '#2a3a5a', hat: 'ocap', belt: '#e0c040', shoe: '#111', seed: 81, h: 1.8, expr: 'neutral' }, o);

// ---------- props ----------
function faceTree(x, z, s, o = {}) { // Straßenbaum mit Gesicht
  setLayer(z, 0); const mood = o.mood || 'smile', summer = !!o.summer, brown = o.brown || 0;
  X.beginPath(); X.moveTo(x - .22 * s, 0); X.quadraticCurveTo(x - .14 * s, -1.0 * s, x - .12 * s, -2.0 * s); X.lineTo(x + .12 * s, -2.0 * s); X.quadraticCurveTo(x + .14 * s, -1.0 * s, x + .22 * s, 0); X.closePath(); fillInk(col('#7a5636', 0, 0), 3, PLUM);
  X.beginPath(); for (const [a, L, y0] of [[-.7, .9, -1.8], [.65, .95, -1.85], [-.2, 1.1, -2.0], [.25, .8, -1.95], [-1.1, .6, -1.6], [1.1, .6, -1.65]]) { X.moveTo(x, y0 * s); X.lineTo(x + Math.sin(a) * L * s, y0 * s - Math.cos(a) * L * s); }
  X.strokeStyle = PLUM; lw(9); X.stroke(); X.strokeStyle = col('#7a5636', 0, 0); lw(5.5); X.stroke();
  if (summer) { const keep = 1 - (o.bare || 0);
    if (keep > .02) for (const [dx, dy, r] of [[0, -2.75, .75], [-.55, -2.35, .55], [.55, -2.4, .58], [-.25, -3.15, .48], [.3, -3.1, .5]]) { ell(x + dx * s, dy * s, r * s * (.55 + .45 * keep), r * s * .85 * (.55 + .45 * keep));
      X.fillStyle = col('#4e9a44', 0, 0); X.fill(); if (brown > 0) { X.strokeStyle = `rgba(150,90,40,${brown})`; X.lineWidth = .12 * s * brown + .01; X.stroke(); } X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    if (o.bare > 0) for (let i = 0; i < 22; i++) { const d = (T - (o.t0 || 0)) - rnd(i * 3) * 1.2; if (d < 0) continue; const py = -2.8 * s + rnd(i * 5) * .9 * s + d * d * 1.5; if (py > -.04) continue;
      X.save(); X.translate(x + (rnd(i * 7) - .5) * 1.8 * s + Math.sin(d * 4 + i) * .3, py); X.rotate(d * 5 + i); ell(0, 0, .08, .05); X.fillStyle = ['#a8783a', '#8a5a2a', '#c8a050'][i % 3]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); }
  } else { for (const [dx, dy] of [[-.55, -2.55], [.55, -2.6], [-.1, -2.95], [.25, -2.75]]) { ell(x + dx * s, dy * s, .2 * s, .06 * s); X.fillStyle = '#f4f8fc'; X.fill(); } }
  // Gesicht
  const fy = -1.15 * s, fx = x + .01 * s, er = .045 * s;
  for (const sd of [-1, 1]) { if (mood === 'shock') { ell(fx + sd * .07 * s, fy, er * 1.5, er * 1.7); X.fillStyle = '#fff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); ell(fx + sd * .07 * s, fy + .01 * s, er * .6, er * .7); X.fillStyle = PLUM; X.fill(); }
    else { ell(fx + sd * .07 * s, fy, er * .8, er * 1.1); X.fillStyle = PLUM; X.fill(); }
    X.beginPath(); const by = fy - .1 * s + (mood === 'worried' || mood === 'sad' ? sd * .02 * s : 0); X.moveTo(fx + sd * .03 * s, by + (mood === 'worried' || mood === 'sad' ? .02 * s : 0)); X.lineTo(fx + sd * .11 * s, by); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke(); }
  X.beginPath(); const my = fy + .14 * s;
  if (mood === 'smile') { X.arc(fx, my - .05 * s, .06 * s, .2 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = .018 * s; X.stroke(); }
  else if (mood === 'shock') { ell(fx, my, .035 * s, .05 * s); X.fillStyle = '#4a1d2c'; X.fill(); }
  else if (mood === 'sad') { X.arc(fx, my + .05 * s, .06 * s, 1.2 * PI, 1.8 * PI); X.strokeStyle = PLUM; X.lineWidth = .018 * s; X.stroke(); }
  else { X.moveTo(fx - .05 * s, my); X.quadraticCurveTo(fx - .02 * s, my - .02 * s, fx, my); X.quadraticCurveTo(fx + .02 * s, my + .02 * s, fx + .05 * s, my); X.strokeStyle = PLUM; X.lineWidth = .018 * s; X.stroke(); }
  if (o.sweat) { const u = (T * 1.2) % 1; X.beginPath(); X.ellipse(fx + .2 * s, fy - .05 * s + u * .25 * s, .025 * s, .04 * s, 0, 0, 2 * PI); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); }
}
function iceSheen(a = 1) { for (const z of [4, 2, .5, -.8, -1.8]) { setLayer(z, 0); for (let i = 0; i < 6; i++) { const x = (rnd(i * 3 + z * 7) - .5) * 9, w = .6 + rnd(i * 5 + z) * 1.4;
  X.beginPath(); X.ellipse(x, .03, w, .03, 0, 0, 2 * PI); X.fillStyle = `rgba(225,242,255,${.55 * a})`; X.fill(); X.beginPath(); X.moveTo(x - w * .5, .02); X.lineTo(x + w * .2, .02); X.strokeStyle = `rgba(255,255,255,${.9 * a})`; X.lineWidth = .012; X.stroke(); } } }
function slush(z, x0, x1) { setLayer(z, 0); for (let i = 0; i < 8; i++) { const x = lerp(x0, x1, i / 7) + (rnd(i) - .5) * .3; ell(x, .02, .35 + rnd(i * 3) * .2, .05); X.fillStyle = col('#9a8a78', 0, 0); X.fill(); ell(x - .05, .0, .18, .025); X.fillStyle = col('#c8c0b4', 0, 0); X.fill(); } }
function fireTruck(x, z, s = 1, flip = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * flip, s);
  rect(-2.4, -1.9, 3.4, 1.5); fillInk(col('#c8282e', 0, 0), 3, PLUM); rect(1.0, -1.7, 1.1, 1.3); fillInk(col('#c8282e', 0, 0), 3, PLUM);
  rect(1.15, -1.55, .75, .55); X.fillStyle = col('#a8d0ec', 0, 0); X.fill(); ink(2.4, PLUM); rect(-2.4, -.75, 4.5, .18); X.fillStyle = '#f4f4f4'; X.fill();
  for (let i = 0; i < 4; i++) { rect(-2.2 + i * .75, -1.7, .6, .7); X.fillStyle = col('#a81e24', 0, 0); X.fill(); ink(2, PLUM); }
  rect(-2.3, -2.15, 3.1, .12); X.fillStyle = '#c8ccd6'; X.fill(); ink(2, PLUM); for (let i = 0; i < 9; i++) { rect(-2.2 + i * .34, -2.15, .05, .12); X.fillStyle = PLUM; X.fill(); }
  const bl = Math.sin(T * 18) > 0; rect(1.2, -1.86, .3, .16); X.fillStyle = bl ? '#3a8aff' : '#1a3a8a'; X.fill(); ink(2, PLUM); if (bl) lightPool(1.35 * s * flip + x, -1.8, z, 1.0, '80,150,255', .6); setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * flip, s);
  for (const wx of [-1.7, -.9, 1.5]) { ell(wx, -.35, .34, .34); X.fillStyle = '#26222e'; X.fill(); ink(2.4, PLUM); ell(wx, -.35, .13, .13); X.fillStyle = '#9aa0ad'; X.fill(); }
  X.restore(); X.restore(); }
function bigNum(x, y, z, txt, size, c = '#ffe14d') { setLayer(z, 0); X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .2; X.strokeStyle = PLUM; X.strokeText(txt, x, y); X.fillStyle = c; X.fillText(txt, x, y); X.textAlign = 'left'; }
function bars(z, k1, k2) { setLayer(z, 0); const base = -1.5; X.save(); X.translate(.45, 0);
  rect(-1.0, base - 1.0 * k1, .7, 1.0 * k1); X.fillStyle = '#8ab0d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(.2, base - 2.1 * k2, .7, 2.1 * k2); X.fillStyle = '#ff6a4a'; X.fill(); X.stroke();
  bigNum(-.65, base + .28, z, 'SONST', .2, '#ffffff'); bigNum(.55, base + .28, z, 'JAN 2026', .2, '#ffffff');
  if (k1 > .9) bigNum(-.65, base - 1.1, z, '~1400', .22, '#ffffff'); if (k2 > .9) { setLayer(z, 0); X.translate(.45, 0); bigNum(.55, base - 2.2, z, '~3000', .26, '#ffe14d'); } X.restore(); }
function ticker(x, y, z, t0, to, d = .9, suffix = '') { if (T < t0) return; const u = sst((T - t0) / d); bigNum(x, y, z, Math.round(to * u).toLocaleString('de-DE') + suffix, .62); }
function decree(x, y, z, k, l1, l2, c2 = '#2a9a4a') { sheet(x, y, z, 1.25, .9, k, () => { txtC('ALLGEMEIN-', 0, -.24, .12); txtC('VERFÜGUNG', 0, -.1, .12); txtC(l1, 0, .12, .16, c2); if (l2) txtC(l2, 0, .3, .12, c2); }); }
function micro(t, salt) { // Wasser-/Eis-Molekülansicht
  setLayer(-2.3, 0);
  for (let r = 0; r < 4; r++) for (let c = -7; c <= 7; c++) { const x = c * .22 + (r % 2) * .11, y = -.7 - r * .19; mol(x, y, '#bfe4ff', 0); }
  for (let i = 0; i < 16; i++) { const x = -1.5 + rnd(i) * 3 + Math.sin(T * 2 + i) * .08, y = -1.65 - rnd(i * 3) * .45 + Math.cos(T * 2.3 + i) * .06; mol(x, y, '#5ab0f0', Math.sin(T * 3 + i)); }
  if (salt > 0) for (let i = 0; i < 6; i++) { const fall = clamp(salt * 1.6 - i * .08, 0, 1), x = -1.2 + i * .5, y = lerp(-3.0, -1.75, fall), dis = clamp((salt - .55 - i * .03) * 3, 0, 1);
    if (dis < 1) { rect(x - .08 * (1 - dis), y - .08 * (1 - dis), .16 * (1 - dis), .16 * (1 - dis)); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); }
    if (dis > 0) for (const [k, cc, sg] of [[0, '#b07ae0', '+'], [1, '#6ad07a', '−']]) { const xx = x + (k ? .18 : -.15) * dis + Math.sin(T * 3 + i + k) * .05, yy = y + .12 * dis + Math.cos(T * 2.5 + i * 2 + k) * .05;
      ell(xx, yy, .075, .075); X.fillStyle = cc; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(sg, xx, yy + .035); X.textAlign = 'left'; } }
}
function mol(x, y, c, a) { X.save(); X.translate(x, y); X.rotate(a * .5); ell(0, 0, .065, .065); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .013; X.stroke();
  for (const sd of [-1, 1]) { ell(sd * .06, .05, .03, .03); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); } X.restore(); }
function thermoC(x, y, z, s, v) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.09, -1.3, .18, 1.25); X.fillStyle = '#f6f6f2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, 0, .16, .16); X.fillStyle = '#3a8ae0'; X.fill(); X.stroke(); rect(-.045, -.05 - 1.15 * v, .09, 1.15 * v + .05); X.fillStyle = '#3a8ae0'; X.fill();
  X.font = '800 .12px Poppins'; for (const [tv, lab] of [[.85, '0°'], [.45, '−5°'], [.08, '−10°']]) { X.beginPath(); X.moveTo(.09, -.05 - tv * 1.15); X.lineTo(.18, -.05 - tv * 1.15); X.lineWidth = .02; X.stroke(); X.fillStyle = PLUM; X.fillText(lab, .22, -.01 - tv * 1.15); } X.restore(); }
function soil(z, t, o = {}) { // Querschnitt Boden
  setLayer(z, 0); rect(-3, 0, 6, 4); X.fillStyle = col('#6a4a32', 0, 0); X.fill(); rect(-3, 0, 6, .14); X.fillStyle = col(o.summer ? '#5a9a44' : '#d8d2c8', 0, 0); X.fill();
  rect(-3, 1.4, 6, 3); X.fillStyle = col('#5a3e2a', 0, 0); X.fill();
  for (let i = 0; i < 26; i++) { ell(-2.6 + rnd(i) * 5.2, .3 + rnd(i * 3) * 2.6, .05 + rnd(i * 5) * .06, .035 + rnd(i * 7) * .03); X.fillStyle = col('#8a7058', 0, 0); X.fill(); }
  const rx = o.x ?? .6, red = o.red || 0; X.lineCap = 'round';
  const roots = [[-.9, 1.3], [-.4, 1.7], [.1, 1.9], [.6, 1.6], [1.0, 1.1], [-1.3, .8], [1.3, .7]];
  for (const [dx, dy] of roots) { X.beginPath(); X.moveTo(rx, .05); X.quadraticCurveTo(rx + dx * .4, dy * .5, rx + dx, dy); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke();
    X.strokeStyle = col(red > 0 ? [lerp(160, 210, red), lerp(120, 90, red), lerp(80, 80, red)] : '#a07850', 0, 0); X.lineWidth = .05; X.stroke(); }
  if (o.drops) for (let i = 0; i < 14; i++) { const [dx, dy] = roots[i % roots.length], u = ((T - (o.t0 || 0)) * .45 + rnd(i * 3)) % 1, sx = -1.8 + rnd(i * 5) * 2.4;
    if (T < (o.t0 || 0)) continue; const px = lerp(sx, rx + dx, u), py = lerp(.05, dy, u); X.beginPath(); X.moveTo(px, py - .1); X.quadraticCurveTo(px + .06, py, px, py + .05); X.quadraticCurveTo(px - .06, py, px, py - .1);
    X.fillStyle = '#7ac0ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke(); rect(px - .015, py - .02, .03, .03); X.fillStyle = '#ffffff'; X.fill(); }
  if (o.up !== undefined) for (let i = 0; i < 6; i++) { const u = (T * .6 + i / 6) % 1, [dx, dy] = roots[i], px = lerp(rx + dx, rx, u), py = lerp(dy, -.3, u); const a = o.up * (1 - u * .3);
    ell(px, py, .05, .07); X.fillStyle = `rgba(90,170,255,${a})`; X.fill(); }
  if (o.salt) { const k = o.salt; rect(-3, .14, 6, .25 * k); X.fillStyle = 'rgba(245,245,250,.85)'; X.fill(); for (let i = 0; i < 40 * k; i++) { rect(-2.8 + rnd(i * 9) * 5.6, .2 + rnd(i * 4) * .5 * k, .03, .03); X.fillStyle = '#ffffff'; X.fill(); } }
}
function phoneBig(x, y, z, s, typed, t0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.04);
  rect(-.7, -1.25, 1.4, 2.5); X.fillStyle = '#1e1c26'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); rect(-.62, -1.12, 1.24, 2.24); X.fillStyle = '#f4f6fb'; X.fill();
  rect(-.52, -.85, 1.04, .26); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = '#8a90a8'; X.lineWidth = .02; X.stroke();
  ell(-.42, -.72, .05, .05); X.strokeStyle = '#5a6078'; X.lineWidth = .02; X.stroke(); X.beginPath(); X.moveTo(-.38, -.68); X.lineTo(-.34, -.64); X.stroke();
  const full = 'Darf man Salz streuen?', n = Math.floor(full.length * typed); X.font = '800 .085px Poppins'; X.fillStyle = '#2a2a3a'; X.fillText(full.slice(0, n) + (Math.sin(T * 10) > 0 && typed < 1 ? '|' : ''), -.33, -.69);
  for (let i = 0; i < 5; i++) { rect(-.52, -.4 + i * .28, .9 - rnd(i) * .3, .06); X.fillStyle = typed >= 1 ? '#c0c6d8' : '#eceff6'; X.fill(); rect(-.52, -.3 + i * .28, .7 - rnd(i * 3) * .3, .04); X.fill(); }
  X.restore(); }
function ribbon(x, y, z, t0, txt, c = '#c8282e') { if (T < t0) return; const k = eob((T - t0) / .35); setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(k, k);
  X.font = '800 .26px Poppins'; X.textAlign = 'center'; const w = X.measureText(txt).width; rect(-w / 2 - .2, -.24, w + .4, .36); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.fillStyle = '#ffffff'; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; }
function benchJ(x, z) { setLayer(z, 0); rect(x - 1.3, -1.25, 2.6, 1.25); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const px of [-.85, 0, .85]) { rect(x + px - .32, -1.05, .64, .85); X.strokeStyle = col('#4a2e1a', 0, 0); X.lineWidth = .025; X.stroke(); } rect(x - 1.4, -1.35, 2.8, .12); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
function hands_up(z, n, k, seed = 0) { for (let i = 0; i < n; i++) person(Object.assign({ x: -1.6 + i * (3.2 / (n - 1)), z, face: i % 2 ? -1 : 1, pose: k > rnd(i + seed) * .6 ? 'up' : 'idle', expr: 'neutral', h: 1.7, seed: 90 + i + seed, hat: ['hair', 'side', 'bob', 'hair'][i % 4], c: ['#2e3446', '#4a3a5a', '#3a4a5a', '#5a3a3a'][i % 4], shoe: '#111' })); }
function sunDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(T * .3); for (let i = 0; i < 10; i++) { X.rotate(PI / 5); X.beginPath(); X.moveTo(r * 1.2, 0); X.lineTo(r * 1.6, 0); X.strokeStyle = '#ffd23a'; X.lineWidth = r * .15; X.lineCap = 'round'; X.stroke(); }
  ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); X.restore(); }

// ---------- Welten ----------
function altbau(x, z, w, h, c) { setLayer(z); rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  for (let fl = 0; fl < Math.floor(h / 3); fl++) { const y = -h + 1.2 + fl * 3; rect(x - w / 2, y + 2.0, w, .25); X.fillStyle = col(lighterC(c, -25)); X.fill();
    for (let k = 0; k < 4; k++) { const wx = x - w / 2 + w * (k + .5) / 4; rect(wx - .55, y, 1.1, 1.6); X.fillStyle = NIGHT > .3 ? (rnd(fl * 7 + k + x) > .4 ? '#ffd27a' : col('#3a3456')) : col('#3a4466'); X.fill(); ink(2, PLUM); rect(wx - .65, y - .25, 1.3, .2); X.fillStyle = col(lighterC(c, 30)); X.fill(); } }
  rect(x - w / 2 - .3, -h - .5, w + .6, .5); fillInk(col(lighterC(c, -30)), 2.2, PLUM); rect(x - w / 2 - .3, -h - .6, w + .6, .12); X.fillStyle = col('#f4f6fa'); X.fill(); }
function tvTower(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.moveTo(-.6, 0); X.lineTo(-.25, -20); X.lineTo(.25, -20); X.lineTo(.6, 0); X.closePath(); X.fillStyle = col('#b8c0cc'); X.fill();
  ell(0, -21.5, 1.6, 1.6); X.fillStyle = col('#a8b0bc'); X.fill(); rect(-.12, -27, .24, 4.5); X.fillStyle = col('#b8c0cc'); X.fill(); rect(-.12, -27, .24, .8); X.fillStyle = col('#d84a4a'); X.fill(); X.restore(); }
function berlin(o = {}) { sky(); ridge(2400, '#7a8aa8', -60, 60, 0.0016, 2.1, .4); tvTower(-60, 900, 9); lawn(800, o.summer ? '#8ab868' : '#d8e0ea');
  const cols = ['#d8b890', '#c8a0a0', '#a8b8c8', '#e0c8a0', '#b8a8c0', '#c8b088'];
  for (let i = 0; i < 7; i++) altbau(-27 + i * 9, 60, 8.6, 15 + rnd(i) * 3, cols[i % 6]);
  lawn(40, o.summer ? '#9aa0a8' : '#e8edf3');
  for (let i = 0; i < 6; i++) { altbau(-14 + i * 5.8, 24 + (i % 2) * 2, 5.4, 11 + rnd(i * 5) * 3, cols[(i + 3) % 6]); }
  lawn(14, o.summer ? '#8a929c' : '#edf1f6', -80, 80);
  setLayer(10); for (const x of [-9, -3, 3, 9]) { rect(x - .08, -3.6, .16, 3.6); X.fillStyle = col('#2a2a34'); X.fill(); ell(x, -3.7, .35, .2); X.fill(); }
  lawn(6, o.summer ? '#b8b0a4' : (o.slush ? '#c8c0b4' : '#f2f5f9'), -80, 80);
  setLayer(6, 0); for (let i = -20; i < 20; i++) { X.beginPath(); X.moveTo(i * 1.1, 0); X.lineTo(i * 1.1 + .2, 3); X.strokeStyle = col(o.summer ? '#9a948a' : '#d4dbe4'); lw(2); X.stroke(); } }
function office(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#c8b89a'); X.fill(); rect(-40, -1.1, 80, 1.1); X.fillStyle = col('#8a6a4a'); X.fill();
  windowAt(-2.4, -1.4, 8, 1.6, 2.2, '#c8d8ea'); for (let i = 0; i < 12; i++) { ell(-3.1 + rnd(i) * 1.4, -1.6 - rnd(i * 3) * 2, .03, .03); X.fillStyle = '#ffffff'; X.fill(); }
  setLayer(8, 0); rect(1.6, -3.9, .9, .55); X.fillStyle = col('#e8d080'); X.fill(); ink(2.4, PLUM); rect(1.75, -3.8, .6, .35); X.fillStyle = col('#c8282e'); X.fill();
  floorBoards('#8a6a4a', '#6a4e34'); }
function court() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#a8946e'); X.fill(); for (let i = -12; i < 12; i++) { rect(i * 1.3 + .1, -3.2, 1.1, 2.2); X.strokeStyle = col('#7a6648'); lw(3); X.stroke(); }
  rect(-40, -1, 80, 1); X.fillStyle = col('#6a5038'); X.fill();
  rect(-.9, -5.6, 1.8, 1.6); X.fillStyle = col('#e8e0c8'); X.fill(); ink(2.4, PLUM); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2a22'); X.fillText('§', 0, -4.6); X.textAlign = 'left';
  floorBoards('#5a4030', '#45301f'); }
function microW() { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16224a'); g.addColorStop(1, '#2a4a7a'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { X.beginPath(); X.arc(rnd(i) * W, (rnd(i * 3) * H - T * 20 * (1 + rnd(i))) % H + H * (rnd(i * 3) * H - T * 20 < 0 ? 1 : 0), 3 + rnd(i * 5) * 6, 0, 2 * PI); X.fillStyle = 'rgba(160,200,255,.18)'; X.fill(); } }
function parl() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#24304a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a6a9a'); X.fill(); for (let i = -10; i < 10; i++) { rect(i * 2, -12, .3, 12); X.fillStyle = col('#5a7aaa'); X.fill(); }
  rect(-1.4, -6.2, 2.8, 1.2); X.fillStyle = col('#e8eef6'); X.fill(); ink(2.4, PLUM); X.font = '800 .34px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#24304a'); X.fillText('PARLAMENT', 0, -5.45); X.textAlign = 'left';
  floorBoards('#3a5a8a', '#2a4a7a'); }
function farWorld(o = {}) { if (o.office) return office(o); if (o.court) return court(); if (o.micro) return microW(); if (o.parl) return parl(); return berlin(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bi = B('ice'), bse = B('senate'), bco = B('court'), bwh = B('why'), bro = B('roots'), bsu = B('summer'), bfi = B('fine'), bla = B('law'), bpa = B('payoff');
  const t2026 = w('2026'), tEis = w('Eisbahn'), tUnd = w('Und'), tNiemand = w('niemand'), tSalz0 = w('Salz'), tStreuen = w('streuen'),
    tWochen = w('Wochenlang'), tSpiegel = w('spiegelglatt'), tFeuer = w('Feuerwehr'), t3000 = w('3000'), tSturz = w('Sturz-Einsätze'), tMehr = w('mehr', bi.s), tDoppelt = w('doppelt'),
    t30 = w('30', bse.s), tErlaubt = w('erlaubt'), tSenat = w('Senat', bse.s), tAusn = w('ausnahmsweise'), tSogar = w('Sogar'), tSpeise = w('Speisesalz'), tSpuel = w('Spülmaschinensalz'),
    tDoch = w('Doch'), tNatur = w('Naturschutzverband'), tKlagt = w('klagt'), tVier = w('Vier'), tKippt = w('kippt'), tVG = w('Verwaltungsgericht'), tKeine = w('keine'),
    tWeisst = w('Weißt'), tVerb = w('verboten'), tErst = w('Erst'), tWirkt = w('wirkt'), tSalz2 = w('Salz', bwh.s + 3), tFilm = w('Wasserfilm'), tHindert = w('hindert'), tGefr = w('gefrieren'), tAllerd = w('Allerdings'), tMinus = w('minus'), tZehn = w('zehn'),
    tProb = w('Problem'), tSpaet = w('später', bro.s), tSchmelz = w('Schmelzwasser'), tBoden = w('Boden'), tWurzeln = w('Wurzeln'), tBaum = w('Baum'), tKaum = w('kaum'), tEr = w('Er', bro.s), tVerd = w('verdurstet'), tMatsch = w('Matsch'),
    tSicht = w('Sichtbar'), tSommer = w('Sommer'), tBraune = w('braune'), tFrueh = w('früher'), tUnd3 = w('Und', bsu.s), tJeden = w('jeden'), tNeues = w('neues'), tDazu = w('dazu'),
    tDeshalb = w('Deshalb'), t10000 = w('10000'), tBuss = w('Bußgeld'),
    tEnde = w('Ende'), tGesetz = w('Gesetz', bla.s), tBei = w('Bei'), tExtrem = w('extremem'), tSenat2 = w('Senat', bla.s), tKuenftig = w('künftig'), tErlauben = w('erlauben'),
    tDarf = w('Darf', bpa.s), tMeist = w('meistgegoogelte'), tDF = w('Darf-Frage'), tJ2026 = w('2026', bpa.s), tAntw = w('Antwort'), tJetzt = w('jetzt'), tManch = w('manchmal'), tDas = w('Das', bpa.s + 4), tPuenkt = w('pünktlich'), tWinter = w('Winter', bpa.s + 4);
  window.TT = { tEis, tSpiegel, t3000, tDoppelt, tSpuel, tKippt, tWirkt, tZehn, tVerd, tSommer, t10000, tGesetz, tManch, tWinter };
  KICKS = [{ t: t2026, a: 8 }, { t: tEis, a: 12 }, { t: tNiemand, a: 9 }, { t: tSalz0, a: 10 }, { t: tWochen, a: 6 }, { t: tSpiegel, a: 11 }, { t: tFeuer, a: 7 }, { t: t3000, a: 12 }, { t: tDoppelt, a: 11 },
    { t: t30, a: 7 }, { t: tErlaubt, a: 9 }, { t: tSpeise, a: 7 }, { t: tSpuel, a: 9 }, { t: tDoch, a: 7 }, { t: tKlagt, a: 9 }, { t: tVier, a: 6 }, { t: tKippt, a: 13 }, { t: tKeine, a: 9 },
    { t: tVerb, a: 7 }, { t: tWirkt, a: 9 }, { t: tFilm, a: 6 }, { t: tGefr, a: 7 }, { t: tMinus, a: 7 }, { t: tZehn, a: 10 }, { t: tProb, a: 9 }, { t: tBoden, a: 8 }, { t: tWurzeln, a: 7 }, { t: tKaum, a: 9 },
    { t: tVerd, a: 12 }, { t: tSommer, a: 8 }, { t: tBraune, a: 8 }, { t: tFrueh, a: 8 }, { t: tNeues, a: 8 }, { t: t10000, a: 14 }, { t: tBuss, a: 9 }, { t: tGesetz, a: 10 }, { t: tExtrem, a: 8 }, { t: tErlauben, a: 9 },
    { t: tDarf, a: 8 }, { t: tDF, a: 9 }, { t: tJ2026, a: 8 }, { t: tManch, a: 12 }, { t: tPuenkt, a: 8 }, { t: tWinter, a: 14 }];
  TREMORS = [{ a: tEis - .1, b: tEis + .8, amp: 1.8 }, { a: tSpiegel - .1, b: tSpiegel + .7, amp: 1.6 }, { a: tDoppelt - .1, b: tDoppelt + .9, amp: 1.8 }, { a: tKippt - .1, b: tKippt + .8, amp: 2.0 },
    { a: tVerd - .1, b: tVerd + .9, amp: 1.8 }, { a: t10000 - .1, b: t10000 + .9, amp: 2.0 }, { a: tWinter - .1, b: tWinter + 1.2, amp: 2.2 }];
  DANGER = [tNiemand, tDoppelt, tKippt, tVerd, t10000];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), a = a > -10.3 ? a - .4 : a, t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const CU = (t0, t1, a, b, r) => t => keys(t, [{ t: t0, x: 0, y: .35, z: a, hy: 0, roll: r }, { t: t1, x: .1, y: .3, z: b, hy: 0, roll: r * 1.6 }]);
  const gk = (t0) => eob((T - t0) / .35);
  const WINT = () => ({ gold: .05, night: .12 }), GREY = () => ({ night: .25 }), NIGHTL = () => ({ night: .75, gold: .05 }), INDOOR = () => ({ gold: .3 }), SUMMER = () => ({ gold: .45 }), MICRO = () => ({});
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const L1u = (t0, txt, s = .4) => label(0, -2.05, -2.2, t0, txt, s, '#ffffff');
  const L2u = (t, t0, txt, s = .44, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -1.45, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const slip = (t, ph) => Math.sin(t * 5 + ph) * 12;
  const fallK = (t, t0) => sst((t - t0) / .45);
  SHOTS = [
    // H1 Berlin Eisbahn
    { s: 0, e: tUnd - .05, light: WINT, cam: C(0, tUnd, -9.8, -9.2, -2, -.2, .2), fx: () => { snowfall(90); sparkle(0, -3.5, -2.2, tEis, .5, 8); },
      draw: t => { bgPass({}); iceSheen(1); faceTree(1.25, -1.6, 1.0, { mood: 'smile' });
        P(ben, { x: -1.0 + (t * .35) % 0, face: 1, lean: slip(t, 0), pose: 'cheer', expr: t > tEis ? 'shock' : 'worried' });
        P(lina, { x: .35, face: -1, lean: -slip(t, 1.5), pose: 'shock', expr: 'shock', z: -2.4 });
        L1(.1, 'BERLIN, WINTER 2026', .42); L2(t, tEis, 'EINE EISBAHN!', .58, '#8ad8ff'); } },
    // H2 trotzdem kein Salz
    { s: tUnd - .05, e: bi.s, light: WINT, cam: C(tUnd, bi.s, -10.2, -9.4, 2), fx: () => { snowfall(60); cross(-.42, -.55, -2.2, .38, sst((T - tSalz0) / .4)); },
      draw: t => { bgPass({}); iceSheen(1); P(opa, { x: -.6, face: 1, pose: 'hold', item: 'saltbag', expr: t > tSalz0 ? 'shock' : 'smile' });
        L1(tUnd, 'UND TROTZDEM:', .52); L2(t, tNiemand, 'KEIN SALZ ERLAUBT!', .46, '#ff5a4a'); } },
    // I1 spiegelglatt, Sturz
    { s: bi.s, e: tFeuer - .3, light: GREY, cam: C(bi.s, tFeuer, -9.9, -9.3, -2), fx: () => { snowfall(50); sparkle(-.2, -.3, -2.3, tSpiegel, .5, 7); },
      draw: t => { bgPass({}); iceSheen(1.2); const fk = fallK(t, tSpiegel - .2);
        P(ben, { x: -.2 + fk * .4, face: 1, lean: fk * 78 + (1 - fk) * slip(t, 0), y: -fk * .05, pose: fk > .1 ? 'shock' : 'cheer', expr: 'shock' });
        if (fk > .9) qmarks(.6, -1.2, -2.3, tSpiegel + .4, 3, .2);
        P(lina, { x: 1.15, face: -1, pose: 'shock', expr: 'shock', z: -2.35 });
        L1(tWochen, 'WOCHENLANG', .52); L2(t, tSpiegel, 'SPIEGELGLATT!', .56, '#8ad8ff'); } },
    // I2 Feuerwehr zählt 3000
    { s: tFeuer - .3, e: tMehr - .05, light: GREY, cam: C(tFeuer, tMehr, -10.4, -9.6, 2), fx: () => snowfall(40),
      draw: t => { bgPass({}); iceSheen(.8); fireTruck(.9, -1.2, .9, -1); P(fire, { x: -.8, face: 1, pose: 'point', expr: t > t3000 ? 'shock' : 'neutral' });
        ticker(.2, -3.1, -2.2, t3000 - .2, 3000, .9); if (t > tSturz - .1) label(.2, -2.55, -2.2, tSturz, 'STURZ-EINSÄTZE / WOCHE', .24, '#ffffff');
        L1(tFeuer - .3, 'DIE FEUERWEHR ZÄHLT:', .42); } },
    // I3 mehr als doppelt
    { s: tMehr - .05, e: bse.s, light: GREY, cam: C(tMehr, bse.s, -9.8, -9.3, -2), fx: () => {},
      draw: t => { bgPass({}); bars(-2.25, sst((t - tMehr + .2) / .4), sst((t - tDoppelt + .2) / .5)); P(fire, { x: -1.4, face: 1, pose: 'shock', expr: 'shock' });
        L1(tMehr, 'MEHR ALS', .52); L2(t, tDoppelt, 'DOPPELT SO VIELE!', .5, '#ff5a4a'); } },
    // S1 Senat erlaubt Salz
    { s: bse.s, e: tSogar - .05, light: INDOOR, cam: C(bse.s, tSogar, -10.2, -9.4, 2), fx: () => sparkle(.45, -2.6, -2.2, tErlaubt, .45, 7),
      draw: t => { bgPass({ office: true }); deskT(.5, -2.3, 1.9); wallCal(-1.05, -3.3, -2.26, .9, '30', 'JANUAR', gk(bse.s));
        decree(.5, -2.65, -2.24, gk(tErlaubt - .2), 'SALZ', 'ERLAUBT!');
        P(official, { x: -.55, face: 1, pose: t > tErlaubt ? 'point' : 'hold', item: t > tErlaubt ? null : 'quill', expr: 'grin' });
        L1(t30 - .2, 'AM 30. JANUAR', .5); L2(t, tSenat - .1, 'SENAT ERLAUBT SALZ', .46, '#7aff8a'); if (t > tAusn - .1) label(0, -3.75, -2.15, tAusn, 'AUSNAHMSWEISE', .28, '#ffffff'); } },
    // S2 sogar Speise- & Spülmaschinensalz
    { s: tSogar - .05, e: bco.s, light: WINT, cam: C(tSogar, bco.s, -9.9, -9.3, -2), fx: () => { snowfall(50); sparkle(0, -2.0, -2.2, tSpuel, .5, 8); },
      draw: t => { bgPass({}); iceSheen(.9); P(lina, { x: -.85, face: 1, pose: 'point', item: 'shaker', shake: t > tSpeise, expr: 'grin' });
        P(ben, { x: .85, face: -1, pose: t > tSpuel ? 'point' : 'hold', item: t > tSpuel - .2 ? 'pack' : null, expr: t > tSpuel ? 'grin' : 'smile' });
        if (t > tSpuel) grains(.45, -1.4, tSpuel, 16, .2, 1.5);
        L1(tSogar, 'SOGAR', .56); L2(t, tSpeise, t < tSpuel ? 'SPEISESALZ!' : 'SPÜLMASCHINENSALZ!', .46, '#ffffff'); } },
    // C1 Naturschutzverband klagt
    { s: bco.s, e: tVier - .05, light: WINT, cam: C(bco.s, tVier, -10.2, -9.4, 2), fx: () => snowfall(40),
      draw: t => { bgPass({}); faceTree(.9, -2.1, 1.05, { mood: t > tKlagt ? 'smile' : 'worried' }); P(nabu, { x: -.6, face: 1, pose: t > tKlagt - .2 ? 'wave' : 'idle', item: t > tKlagt - .2 ? 'placard' : null, txt: 'KLAGE!', expr: 'neutral' });
        L1(tDoch, 'DOCH:', .56); L2(t, tNatur, 'NATURSCHÜTZER KLAGEN', .44, '#7aff8a'); } },
    // C2 Gericht kippt
    { s: tVier - .05, e: bwh.s, light: INDOOR, cam: C(tVier, bwh.s, -9.8, -9.2, -2), fx: () => { flash(tKippt, .35); },
      draw: t => { bgPass({ court: true }); const hit = t > tKippt - .05 && t < tKippt + .25; P(judge, { x: 0, z: -2.05, y: -.35, face: 1, pose: 'hold', item: 'gavel', hit, expr: t > tKippt ? 'neutral' : 'smile' }); benchJ(0, -2.15);
        decree(-1.05, -2.6, -2.24, 1, 'SALZ', 'ERLAUBT!'); if (t > tKippt) cross(-1.05, -2.6, -2.2, .4, sst((t - tKippt) / .35));
        L1(tVier, '4 TAGE SPÄTER', .5); L2(t, tKippt, 'GERICHT KIPPT ES!', .5, '#ff5a4a'); if (t > tKeine - .1) label(0, -3.62, -2.15, tKeine, 'KEINE RECHTSGRUNDLAGE', .27, '#ffffff'); } },
    // W1 Weißt du warum
    { s: bwh.s, e: tErst - .05, light: GREY, cam: C(bwh.s, tErst, -10.0, -9.4, 2), fx: () => { snowfall(40); qmarks(-.1, -3.4, -2.3, tVerb - .1, 3, .3); },
      draw: t => { bgPass({}); iceSheen(.7); faceTree(1.0, -2.0, 1.05, { mood: 'worried' }); P(ben, { x: -.7, face: 1, pose: 'idle', item: 'saltbag', expr: 'worried' });
        L1(tWeisst, 'WEISST DU, WARUM…?', .46); } },
    // W2 Es wirkt
    { s: tErst - .05, e: tSalz2 - .05, light: WINT, cam: C(tErst, tSalz2, -9.7, -9.2, -2), fx: () => { snowfall(30); sparkle(.4, -.4, -2.3, tWirkt, .5, 8); },
      draw: t => { bgPass({}); const melt = sst((t - tErst) / 1.0); setLayer(-2.3, 0); ell(.45, .02, .9 * (1 - melt * .8), .07); X.fillStyle = 'rgba(200,235,255,.95)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
        if (melt > .3) { ell(.45, .03, .9, .05); X.fillStyle = `rgba(120,150,180,${.5 * melt})`; X.fill(); }
        P(lina, { x: -.55, face: 1, pose: 'point', item: 'shaker', shake: true, expr: 'grin' });
        L1(tErst, 'ERST MAL:', .52); L2(t, tWirkt, 'ES WIRKT!', .62, '#7aff8a'); } },
    // W3 Mikro: Wasserfilm
    { s: tSalz2 - .05, e: tAllerd - .05, light: MICRO, cam: C(tSalz2, tAllerd, -9.9, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ micro: true }); micro(t, clamp((t - tSalz2) / 2.2, 0, 1));
        label(0, -.15, -2.2, tSalz2, 'EIS', .3, '#bfe4ff'); if (t > tFilm - .1) label(1.05, -2.25, -2.2, tFilm, 'WASSERFILM', .2, '#5ab0f0');
        L1(tSalz2, 'SALZ LÖST SICH…', .5); L2(t, tHindert, 'UND STÖRT DAS GEFRIEREN', .4, '#ffe14d'); } },
    // W4 nur bis -10 Grad
    { s: tAllerd - .05, e: bro.s, light: NIGHTL, cam: C(tAllerd, bro.s, -10.0, -9.4, -2), fx: () => snowfall(120),
      draw: t => { bgPass({}); iceSheen(1); thermoC(.75, -1.5, -2.25, 1.15, lerp(.9, .08, sst((t - tMinus + .3) / .8))); P(opa, { x: -.6, face: 1, pose: 'hold', item: 'saltbag', lean: Math.sin(T * 40) * 2, expr: t > tZehn ? 'shock' : 'worried' });
        L1(tAllerd, 'ALLERDINGS NUR BIS', .46); L2(t, tMinus, 'ETWA −10 °C', .6, '#8ad8ff'); } },
    // R1 Problem kommt später
    { s: bro.s, e: tSchmelz - .05, light: GREY, cam: C(bro.s, tSchmelz, -10.2, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ slush: true }); slush(-1.9, -1.6, 1.6); faceTree(.7, -2.2, 1.1, { mood: t > tSpaet ? 'worried' : 'smile' }); P(ben, { x: -.8, face: 1, pose: 'idle', expr: 'neutral' });
        L1(tProb - .1, 'DAS PROBLEM', .54); L2(t, tSpaet, 'KOMMT SPÄTER…', .54, '#ff8a6a'); } },
    // R2 Schmelzwasser in den Boden
    { s: tSchmelz - .05, e: tWurzeln - .05, light: GREY, cam: CU(tSchmelz, tWurzeln, -10.3, -9.7, -1.5), capY: 1500, fx: () => {},
      draw: t => { bgPass({ slush: true }); soil(-2.3, t, { x: .6, drops: true, t0: tSchmelz - .3 }); faceTree(.6, -2.3, .75, { mood: 'worried' }); slush(-2.25, -1.6, 0);
        L1u(tSchmelz, 'SCHMELZWASSER', .42); L2u(t, tBoden, 'SALZ IN DEN BODEN', .42, '#ffffff'); } },
    // R3 Wurzeln nehmen Salz auf
    { s: tWurzeln - .05, e: tEr - .05, light: GREY, cam: CU(tWurzeln, tEr, -9.9, -9.5, 1.5), capY: 1500, fx: () => {},
      draw: t => { bgPass({ slush: true }); const red = sst((t - tWurzeln) / 1.2); soil(-2.3, t, { x: .6, drops: true, t0: tSchmelz, red, up: 1 - sst((t - tKaum + .2) / .6) }); faceTree(.6, -2.3, .75, { mood: t > tKaum ? 'shock' : 'worried' });
        L1u(tWurzeln, 'DIE WURZELN SAUGEN ES AUF', .34); L2u(t, tKaum, 'KAUM NOCH WASSER!', .44, '#ff8a6a'); } },
    // R4 verdurstet im Matsch
    { s: tEr - .05, e: bsu.s, light: GREY, cam: C(tEr, bsu.s, -10.2, -9.5, 2, .2, .3), fx: () => {},
      draw: t => { bgPass({ slush: true }); slush(-2.2, -1.4, 1.6); faceTree(.3, -2.3, 1.15, { mood: 'sad', sweat: true });
        L1(tEr, 'DER BAUM VERDURSTET', .44); L2(t, tMatsch - .2, 'MITTEN IM MATSCH!', .5, '#ff5a4a'); } },
    // U1 Sommer: braune Ränder, Laubfall
    { s: bsu.s, e: tUnd3 - .05, light: SUMMER, cam: C(bsu.s, tUnd3, -10.4, -9.6, -2), fx: () => {},
      draw: t => { bgPass({ summer: true }); sunDisc(-1.1, -4.0, -2.4, .22); const br = sst((t - tBraune + .2) / .6), ba = clamp((t - tFrueh + .1) / 2.5, 0, .7);
        faceTree(.55, -2.25, 1.0, { summer: true, brown: br, bare: ba, t0: tFrueh, mood: t > tBraune ? 'sad' : 'smile' }); P(lina, { x: -.9, face: 1, pose: t > tBraune ? 'point' : 'idle', expr: t > tBraune ? 'shock' : 'smile', hat: 'bob', c: '#e8a040' });
        L1(tSicht, 'ERST IM SOMMER:', .5); L2(t, tBraune, t < tFrueh ? 'BRAUNE BLATTRÄNDER' : 'FRÜHER LAUBFALL', .46, '#ffb04a'); } },
    // U2 jeden Winter mehr Salz
    { s: tUnd3 - .05, e: bfi.s, light: GREY, cam: CU(tUnd3, bfi.s, -10.0, -9.5, 1.5), capY: 1500, fx: () => snowfall(50),
      draw: t => { bgPass({ slush: true }); const k = clamp((t - tJeden) / 1.3, 0, 1); soil(-2.3, t, { x: .6, salt: .3 + k * 1.2, red: .6 }); faceTree(.6, -2.3, .75, { mood: 'sad' });
        for (let i = 0; i < 3; i++) if (t > tJeden + i * .45) label(-1.15, .8 + i * .45, -2.2, tJeden + i * .45, '+ SALZ', .22, '#ffffff');
        L1u(tJeden, 'JEDEN WINTER', .46); L2u(t, tNeues, 'NEUES SALZ!', .5, '#ffffff'); } },
    // F1 Bußgeld
    { s: bfi.s, e: bla.s, light: WINT, cam: C(bfi.s, bla.s, -10.2, -9.4, 2), fx: () => { snowfall(40); coinRain(t10000, -2.25, 26, .1, 2.6); },
      draw: t => { bgPass({}); iceSheen(.8); P(opa, { x: .9, face: -1, pose: t > t10000 ? 'shock' : 'hold', item: t > t10000 ? null : 'saltbag', expr: t > t10000 ? 'shock' : 'smile' });
        P(ordnung, { x: -.85, face: 1, pose: 'hold', item: 'ticket', expr: 'neutral' });
        L1(tDeshalb, 'IN BERLIN DROHEN', .48); L2(t, t10000 - .1, 'BIS 10.000 € BUSSGELD', .46, '#ff5a4a'); } },
    // G1 Gesetz geändert
    { s: bla.s, e: tBei - .05, light: INDOOR, cam: C(bla.s, tBei, -10.4, -9.6, -2), fx: () => sparkle(0, -3.0, -2.2, tGesetz, .5, 8),
      draw: t => { bgPass({ parl: true }); hands_up(-1.0, 6, sst((t - tGesetz + .4) / .6), 3); sheet(0, -2.8, -2.24, 1.3, .85, gk(tGesetz - .2), () => { txtC('GESETZ', 0, -.12, .2); txtC('GEÄNDERT', 0, .16, .18, '#2a9a4a'); });
        L1(tEnde, 'ENDE FEBRUAR', .52); L2(t, tGesetz, 'BERLIN ÄNDERT DAS GESETZ', .4, '#7aff8a'); } },
    // G2 bei extremem Glatteis
    { s: tBei - .05, e: bpa.s, light: WINT, cam: C(tBei, bpa.s, -9.9, -9.3, 2), fx: () => snowfall(70),
      draw: t => { bgPass({}); iceSheen(1.3); decree(.7, -2.75, -2.24, gk(tSenat2 - .2), 'SALZ OK', '*NUR BEI EXTREMEM GLATTEIS', '#c8282e');
        P(ben, { x: -.75, face: 1, lean: slip(t, 0), pose: 'cheer', expr: t > tErlauben ? 'grin' : 'worried' });
        L1(tBei, 'BEI EXTREMEM GLATTEIS', .42); L2(t, tKuenftig, 'DARF DER SENAT ES ERLAUBEN', .36, '#7aff8a'); } },
    // P1 Google-Frage
    { s: bpa.s, e: tAntw - .2, light: INDOOR, cam: C(bpa.s, tAntw, -10.2, -9.5, -2), fx: () => sparkle(.3, -3.2, -2.2, tDF, .6, 10),
      draw: t => { bgPass({ office: true, wall: '#9ab0c8' }); phoneBig(.35, -2.55, -2.25, 1.0, clamp((t - bpa.s) / .9, 0, 1)); P(lina, { x: -1.15, face: 1, pose: 'point', expr: t > tDF ? 'grin' : 'smile' });
        ribbon(.35, -3.55, -2.2, tMeist, '#1 DARF-FRAGE 2026'); L1(bpa.s + .05, 'DARF MAN SALZ STREUEN?', .4); } },
    // P2 jetzt manchmal
    { s: tAntw - .2, e: tDas - .05, light: WINT, cam: C(tAntw, tDas, -9.9, -9.3, 2), fx: () => { snowfall(40); qmarks(.6, -2.6, -2.3, tManch, 3, .25); },
      draw: t => { bgPass({}); iceSheen(.9); P(opa, { x: -.5, face: 1, pose: t > tManch ? 'shock' : 'hold', item: t > tManch ? null : 'saltbag', expr: t > tManch ? 'worried' : 'smile' }); faceTree(1.15, -1.9, 1.0, { mood: 'worried' });
        L1(tAntw - .1, 'DIE ANTWORT:', .52); L2(t, tJetzt, 'JETZT: MANCHMAL', .54, '#ffe14d'); } },
    // P3 Gesetz kam pünktlich zum nächsten Winter
    { s: tDas - .05, e: 999, light: t => ({ gold: .05, night: .12 + .3 * sst((t - tWinter + .3) / .8) }), cam: C(tDas, tDas + 5, -10.4, -9.6, -2), fx: () => { if (T > tWinter - .2) snowfall(220); flash(tWinter, .45); sparkle(-.1, -3.0, -2.2, tWinter, .8, 10); },
      draw: t => { bgPass({}); if (t > tWinter) iceSheen(1); const fl = sst((t - tWinter + .25) / .35);
        wallCal(-.05, -3.05, -2.25, 1.3, fl < .5 ? 'FEB' : 'DEZ', fl < .5 ? 'GESETZ' : 'WINTER', 1, fl < .5 ? '#2a9a4a' : '#3a7ac8');
        P(ben, { x: -1.2, face: 1, pose: t > tWinter ? 'cheer' : 'idle', item: t > tWinter ? null : null, lean: t > tWinter ? slip(t, 0) : 0, expr: t > tWinter ? 'shock' : 'smile' });
        faceTree(1.25, -1.8, 1.0, { mood: t > tWinter ? 'shock' : 'smile' });
        L1(tDas, 'DAS GESETZ KAM PÜNKTLICH', .4); L2(t, tPuenkt + .3, 'ZUM NÄCHSTEN WINTER!', .48, '#8ad8ff'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
