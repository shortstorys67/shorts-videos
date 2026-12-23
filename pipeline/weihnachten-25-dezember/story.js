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
// Warum Weihnachten am 25. Dezember? Generische Familie, frühe Christen, Gelehrter, Römer, Forscher, orthodoxe Familie.
// Keine realen Personen als Figuren (kein Kaiser, kein Papst gezeichnet), keine Marken.
// ---------- Hüte ----------
const _hatB = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .2 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; ell(Math.cos(a) * .48 * hw, top + .2 * HH + Math.sin(a) * .28 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'veil') { X.beginPath(); X.ellipse(0, top + .32 * HH, .6 * hw, .56 * HH, 0, PI * .88, PI * 2.12); X.fillStyle = col('#e8dcc0', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'fur') { rect(-.5 * hw, top - .22 * HH, hw, .42 * HH); X.fillStyle = col('#6a4a34', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(-.44 * hw + i * .18 * hw, top - .2 * HH); X.lineTo(-.4 * hw + i * .18 * hw, top + .1 * HH); X.strokeStyle = col('#4a3222', 0, 0); X.lineWidth = 2 / S; X.stroke(); } X.restore(); return; }
  if (t === 'scholar') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#5a3a6a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatB(t, hy, HH, hw, f, lift);
};
// ---------- Figuren ----------
const christ1 = o => Object.assign({ c: '#a8865a', hat: 'hood', belt: '#5a3a22', shoe: '#5a3a22', seed: 401, h: 1.76, expr: 'grin' }, o);
const christ2 = o => Object.assign({ c: '#7a8aa0', hat: 'veil', belt: '#5a3a22', shoe: '#5a3a22', seed: 403, h: 1.66, expr: 'grin' }, o);
const gelehrt = o => Object.assign({ c: '#4a3a6a', hat: 'scholar', must: '#d8d4dc', belt: '#c8a040', shoe: '#2a2230', seed: 405, h: 1.78, expr: 'grin' }, o);
const roemer = o => Object.assign({ c: '#f2ece0', hat: 'laurel', belt: '#c8282e', shoe: '#7a4e2e', seed: 301, h: 1.78, expr: 'grin' }, o);
const forsch = o => Object.assign({ c: '#f4f4f6', hat: 'hair', belt: null, shoe: '#2a2230', seed: 407, h: 1.76, expr: 'neutral' }, o);
const forsch2 = o => Object.assign({ c: '#eef2f6', hat: 'bun', belt: null, shoe: '#2a2230', seed: 409, h: 1.68, expr: 'neutral' }, o);
const ortho = o => Object.assign({ c: '#2a5a8a', hat: 'fur', must: '#4a3020', belt: '#c8282e', shoe: '#2a1e18', seed: 411, h: 1.8, expr: 'grin' }, o);
const ortho2 = o => Object.assign({ c: '#a83a4a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 413, h: 1.66, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function cake(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.5, -.42, 1, .42); X.fillStyle = '#f4c8d8'; X.fill(); X.stroke(); rect(-.5, -.44, 1, .12); X.fillStyle = '#fff4f8'; X.fill(); X.stroke();
  for (let i = 0; i < 3; i++) { const cx = -.25 + i * .25; rect(cx - .03, -.72, .06, .28); X.fillStyle = ['#3a8ad0', '#f0c030', '#e03a3a'][i]; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(cx - .03, -.74); X.quadraticCurveTo(cx + Math.sin(T * 14 + i) * .02, -.9, cx + .03, -.74); X.fillStyle = '#ffb030'; X.fill(); }
  X.restore(); }
function openBook(x, y, z, s, k = 1, empty = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.moveTo(0, -.05); X.quadraticCurveTo(-.5, -.2, -.95, -.1); X.lineTo(-.95, .55); X.quadraticCurveTo(-.5, .45, 0, .6); X.quadraticCurveTo(.5, .45, .95, .55); X.lineTo(.95, -.1); X.quadraticCurveTo(.5, -.2, 0, -.05); X.closePath();
  X.fillStyle = '#7a2a2a'; X.fill(); X.stroke();
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(0, -.1); X.quadraticCurveTo(sg * .45, -.25, sg * .88, -.16); X.lineTo(sg * .88, .45); X.quadraticCurveTo(sg * .45, .36, 0, .5); X.closePath(); X.fillStyle = '#f8f0dc'; X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { const yy = -.08 + i * .09; rect(sg > 0 ? .12 : -.78, yy, .66 * (i === 5 ? .5 : 1), .025); X.fillStyle = '#9a8a76'; X.fill(); } }
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; if (empty) X.fillText('DATUM: ???', .45, .44); X.restore(); X.textAlign = 'left'; }
function sunDisc(x, y, z, r, k = 1, face = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '255,210,90', .55 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * .3);
  for (let i = 0; i < 12; i++) { X.rotate(PI / 6); X.beginPath(); X.moveTo(-r * .18, -r * 1.05); X.lineTo(0, -r * 1.55); X.lineTo(r * .18, -r * 1.05); X.closePath(); X.fillStyle = '#ffb030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke(); }
  X.restore(); X.save(); X.translate(x, y); X.scale(k, k); ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .07; X.stroke();
  if (face) { for (const sx of [-.32, .32]) { ell(sx * r, -.12 * r, .08 * r, .11 * r); X.fillStyle = PLUM; X.fill(); } X.beginPath(); X.arc(0, .08 * r, .38 * r, .15 * PI, .85 * PI); X.lineWidth = r * .07; X.stroke(); }
  X.restore(); }
function cross2(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); rect(-.08, -.7, .16, 1.4); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); rect(-.45, -.4, .9, .16); X.fill(); X.stroke(); X.restore(); }
function babyCrib(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y - .3 * s, z, 1.2 * s, '255,220,140', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.moveTo(-.5, -.45); X.lineTo(.5, -.45); X.lineTo(.36, 0); X.lineTo(-.36, 0); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 7; i++) { X.beginPath(); X.moveTo(-.48 + i * .16, -.45); X.lineTo(-.44 + i * .16, -.58); X.strokeStyle = '#e8c040'; X.lineWidth = .04; X.stroke(); }
  ell(0, -.55, .26, .12); X.fillStyle = '#f4f0e8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); ell(.2, -.6, .1, .1); X.fillStyle = '#f2c9a0'; X.fill(); X.stroke(); X.restore(); }
function arrowR(x0, x1, y, z, k, c = '#ffe14d') { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k); X.beginPath(); X.moveTo(x0, y); X.lineTo(xe, y); X.lineCap = 'round'; X.strokeStyle = PLUM; X.lineWidth = .16; X.stroke(); X.strokeStyle = c; X.lineWidth = .09; X.stroke();
  X.beginPath(); X.moveTo(xe + .12, y); X.lineTo(xe - .12, y - .14); X.lineTo(xe - .12, y + .14); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
function giftBox(x, y, z, s, k = 1, c = '#d83a3a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.4, -.6, .8, .6); X.fillStyle = c; X.fill(); X.stroke(); rect(-.46, -.72, .92, .16); X.fill(); X.stroke(); rect(-.07, -.72, .14, .72); X.fillStyle = '#ffe14d'; X.fill(); X.stroke();
  for (const sg of [-1, 1]) { X.beginPath(); X.ellipse(sg * .15, -.82, .16, .09, sg * .4, 0, 2 * PI); X.fillStyle = '#ffe14d'; X.fill(); X.stroke(); } X.restore(); }
function crownS(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath();
  X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); for (const [cx, cc] of [[-.25, '#c8282e'], [0, '#2f6fd0'], [.25, '#3d8a5a']]) { ell(cx, -.1, .06, .06); X.fillStyle = cc; X.fill(); } X.restore(); }
const MON = ['MÄRZ', 'APRIL', 'MAI', 'JUNI', 'JULI', 'AUGUST', 'SEPT.', 'OKTOBER', 'NOVEMBER', 'DEZEMBER'];
// ---------- Welten ----------
function onion(x, z, s, c = '#3a8ad0') { setLayer(z); const w = 2.4 * s, h = 4 * s; rect(x - w / 2, -h, w, h); fillInk(col('#f2ece0'), 2.4, PLUM);
  for (const wx of [-.25, .25]) { X.beginPath(); X.rect(x + wx * w - .22 * s, -h * .8, .44 * s, .9 * s); X.fillStyle = NIGHT > .3 || GOLD > .3 ? '#ffd27a' : col('#7a8aa8'); X.fill(); ink(2, PLUM); }
  rect(x - .4 * s, -1.3 * s, .8 * s, 1.3 * s); fillInk(col('#7a4e2e'), 2.2, PLUM);
  rect(x - .5 * s, -h - 1.6 * s, 1 * s, 1.6 * s); fillInk(col('#f2ece0'), 2.2, PLUM);
  const cy = -h - 2.3 * s; X.beginPath(); X.moveTo(x, cy - 1.3 * s); X.bezierCurveTo(x + .3 * s, cy - .7 * s, x + 1.0 * s, cy - .5 * s, x + .62 * s, cy + .7 * s); X.lineTo(x - .62 * s, cy + .7 * s); X.bezierCurveTo(x - 1.0 * s, cy - .5 * s, x - .3 * s, cy - .7 * s, x, cy - 1.3 * s); X.closePath(); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x, cy - 1.3 * s); X.lineTo(x, cy - 2.0 * s); X.moveTo(x - .25 * s, cy - 1.75 * s); X.lineTo(x + .25 * s, cy - 1.75 * s); X.strokeStyle = col('#f0c030'); lw(4); X.stroke(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'room') { parlor({ wall: '#6a3a3e', wall2: '#5a2e34' }); windowAt(-2.6, -1.4, 8, 1.4, 1.9, NIGHT > .3 ? '#1e2a60' : '#bcd3ea');
    setLayer(8, 0); for (let i = 0; i < 9; i++) { ell(-3.6 + i * .9, -3.3 + Math.sin(i * 1.3) * .1, .07, .07); X.fillStyle = ['#ffd84a', '#ff6a6a', '#7ad0ff'][(i + Math.floor(T * 2)) % 3]; X.fill(); }
    xmasTree(3.0, 6, 1.0); return; }
  if (w === 'desert') { sky(); ridge(1800, '#c8a070', -60, 60, .0026, 5.3, .3); lawn(600, '#e0c08a');
    setLayer(60); for (let i = 0; i < 5; i++) { const x = -22 + i * 11, hh = 3 + rnd(i) * 2; rect(x - 2.4, -hh, 4.8, hh); fillInk(col(['#e8d4a8', '#dcc496', '#f0dcb4'][i % 3]), 2.2, PLUM); rect(x - .5, -1.6, 1, 1.6); X.fillStyle = col('#5a3a22'); X.fill(); rect(x + 1, -hh + .8, .8, .7); X.fillStyle = col(NIGHT > .3 || GOLD > .3 ? '#ffd27a' : '#5a4a3a'); X.fill(); }
    lawn(30, '#e6c890'); for (const [x, s] of [[-12, 2.4], [13, 2.8]]) { setLayer(28); rect(x - .15, -s * 2.4, .3, s * 2.4); X.fillStyle = col('#6a4a2a'); X.fill(); for (let j = 0; j < 6; j++) { const a = -PI / 2 + (j - 2.5) * .45; X.beginPath(); X.ellipse(x + Math.cos(a) * s * .7, -s * 2.4 + Math.sin(a) * s * .35 + .2, s * .8, s * .16, a, 0, 2 * PI); fillInk(col('#3a7a3a'), 1.8, PLUM); } }
    lawn(12, '#dcbc84', -60, 60); return; }
  if (w === 'study') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2430'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a6a4e'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a5a40'); lw(4); X.stroke();
    for (const sy of [-3.4, -2.5, -1.6]) { setLayer(8, 0); rect(-5, sy, 10, .1); fillInk(col('#5a3a22'), 2, PLUM); for (let i = 0; i < 12; i++) { const xx = -4.6 + i * .8; ell(xx, sy - .13, .32, .12); X.fillStyle = col('#f2e6c4'); X.fill(); ink(1.6, PLUM); ell(xx - .32, sy - .13, .06, .12); X.fillStyle = col('#c8a868'); X.fill(); } }
    floorBoards('#5a3e2a', '#4a3020'); return; }
  if (w === 'rome') { sky(); ridge(1800, '#b89a7a', -60, 60, .0026, 5.3, .3); lawn(600, '#d8c08a'); setLayer(120);
    for (let i = 0; i < 3; i++) { const x = -40 + i * 40; for (let c = 0; c < 6; c++) { rect(x - 13 + c * 5, -16, 2, 16); fillInk(col('#efe6d2'), 2.2, PLUM); } X.beginPath(); X.moveTo(x - 15, -16); X.lineTo(x, -23); X.lineTo(x + 15, -16); X.closePath(); fillInk(col('#e4d8bc'), 2.4, PLUM); rect(x - 15, -17, 30, 1.2); fillInk(col('#d8cab0'), 2, PLUM); }
    if (o.sun) { setLayer(120); const r = 5; ell(0, -20.2, r * .8, r * .8); X.fillStyle = col('#ffd84a', 0, 0); X.fill(); ink(2.4, PLUM); }
    lawn(60, '#e2cc98'); for (const [x, s] of [[-14, 3], [16, 3.4]]) { setLayer(40); rect(x - .2, -s * 3, .4, s * 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -s * 3.4, s * .6, s * 1.3); fillInk(col('#3a6a3a'), 2.2, PLUM); }
    lawn(14, '#d6bc86', -60, 60); setLayer(-.5, 0); for (let i = 0; i < 12; i++) { rect(-5 + i * .9, -.02, .85, .05); X.fillStyle = col('#c4a874'); X.fill(); } return; }
  if (w === 'snow') { sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5); for (let i = 0; i < 20; i++) pine(1500, -1100 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
    ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee'); onion(0, 70, 2.2, o.dome || '#3a8ad0'); onion(-22, 90, 1.6, '#3a9a5a'); onion(24, 95, 1.5, '#d8a030');
    lhouse(-12, 40, 1.1, '#c9b48a'); lhouse(13, 44, 1.2, '#b9a07a'); for (const [x, s] of [[-20, 1.6], [-16, 1.2], [18, 1.4], [24, 1.8]]) pine(30, x, s); lawn(12, '#e9eef4', -60, 60); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bd = B('death'), bc = B('calc'), bs = B('sun'), br = B('rome'), be = B('east'), bp = B('payoff');
  const tBibel = w('Bibel'), tKein = w('kein'), tGeb = w('Geburtstag'), tTrotz = w('Trotzdem'), tHalbe = w('halbe'), t25a = w('25'), tDez1 = w('Dezember'),
    tWarum = w('warum'), tDie = w('Die', bw.s), tChr = w('Christen'), tKeine = w('keine'), tGebs = w('Geburtstage', bw.s), tDer = w('Der', bw.s), tOrig = w('Origenes'), tSpot = w('spottete'), tGebs2 = w('Geburtstage', tSpot), tPhar = w('Pharao'), tHer = w('Herodes'),
    tWicht = w('Wichtiger'), tTod = w('Todestag'), tManche = w('Manche'), t25M = w('25', bd.s), tGest = w('gestorben'), tUnd = w('Und', bd.s), tEmpf = w('empfangen'),
    tAlso = w('Also'), t25c = w('25', bc.s), tPlus = w('plus'), tMon = w('Monate'), tErg = w('Ergebnis'), t25d = w('25', tErg), tDezc = w('Dezember', tErg),
    tDazu = w('Dazu'), tSonne = w('Sonne'), tIm = w('Im', bs.s), t274 = w('274'), tKais = w('Kaiser'), tTemp = w('Tempel'), tUnb = w('unbesiegten'), tUndS = w('Und', bs.s), tDessen = w('dessen'), tRoem = w('Römer'), t25s = w('25', bs.s),
    tWelche = w('Welche'), tStreit = w('streiten'), tSicher = w('Sicher'), t336 = w('336'), tErst = w('ersten', br.s), t25r = w('25', br.s),
    tDoch = w('Doch', be.s), tOsten = w('Osten'), t6 = w('6'), tUndE = w('Und', be.s), tPapst = w('Papst'), t1582 = w('1582'), tKal = w('Kalender', be.s), tMach = w('machten'), tNicht = w('nicht', be.s),
    tDesh = w('Deshalb'), t7 = w('7'), tFuer = w('Für', bp.s), t25p = w('25', bp.s), tNur = w('nur', bp.s), tAlt = w('alten', bp.s), tUndP = w('Und', bp.s), tEcht = w('echten'), tKennt = w('Kennt'), tNiem = w('niemand'), tFrohe = w('Frohe');
  KICKS = [[tBibel, 8], [tKein, 12], [tTrotz, 6], [t25a, 14], [tWarum, 8], [tKeine, 12], [tOrig, 8], [tSpot, 8], [tPhar, 10], [tTod, 8], [t25M, 12], [tEmpf, 10], [tAlso, 6], [tPlus, 10], [tErg, 8], [t25d, 16],
    [tSonne, 12], [t274, 8], [tTemp, 8], [tUnb, 10], [t25s, 14], [tStreit, 10], [t336, 12], [t25r, 12], [tOsten, 8], [t6, 10], [t1582, 10], [tNicht, 14], [t7, 14], [t25p, 14], [tAlt, 8], [tEcht, 8], [tNiem, 16], [tFrohe, 10]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tKein - .1, b: tKein + .6, amp: 1.4 }, { a: t25d - .1, b: t25d + .7, amp: 1.7 }, { a: tUnb - .1, b: tUnb + .7, amp: 1.5 }, { a: tNicht - .1, b: tNicht + .6, amp: 1.5 }, { a: tNiem - .1, b: tNiem + .7, amp: 1.6 }];
  DANGER = [tKein, tNicht];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const ROOM = () => ({ gold: .5, night: .3 }), NIGHTL = () => ({ gold: .2, night: .6 }), SUN = () => ({ gold: .45 }), DAY = () => ({ gold: .15 }), STUDY = () => ({ gold: .55, night: .2 }), DUSK = () => ({ gold: .35, night: .35 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const monthAt = (t, a, b) => MON[Math.min(9, Math.max(0, Math.floor(clamp((t - a) / (b - a), 0, 1) * 9.99)))];
  SHOTS = [
    // hook
    { s: 0, e: tTrotz - .05, light: ROOM, cam: C(0, tTrotz, -10.4, -9.7, -2), fx: () => { sparkle(.2, -2.6, -2.3, tBibel, .4, 6); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: 'hold', expr: t > tKein ? 'shock' : 'grin' }); P(kind, { x: 1.05, z: -2.75, face: -1, pose: t > tKein ? 'shock' : 'idle', expr: t > tKein ? 'shock' : 'grin' }); openBook(.1, -2.75, -2.3, .95, gk(tBibel - .2), t > tKein);
        L1(-1, 'DIE BIBEL', .62); L2(t, tKein, 'KEIN GEBURTSDATUM!', .48, '#ff5a4a'); } },
    { s: tTrotz - .05, e: bw.s, light: NIGHTL, cam: C(tTrotz, bw.s, -10.1, -9.5, 2), fx: () => { flash(t25a - .05, .45); sparkle(0, -2.8, -2.3, t25a, .6, 8); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.15, face: 1, pose: 'cheer' }); P(mutter, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.3, z: -2.75, face: 1, pose: 'cheer', jump: hop(t) }); bigCal(.35, -2.8, -2.3, .85, '25', 'DEZEMBER', gk(t25a - .15));
        L1(tTrotz - .05, 'TROTZDEM FEIERN ALLE', .46); L2(t, t25a, 'AM 25. DEZEMBER', .52); } },
    // why
    { s: bw.s, e: tDer - .05, light: SUN, cam: C(bw.s, tDer, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.2, -2.4, bw.s + .1, 3, .38); },
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: t > tKeine ? 'push' : 'idle', expr: 'neutral' }); P(christ2, { x: 1.1, face: -1, pose: 'idle' }); cake(0, -1.3, -2.4, .9, gk(tChr - .2)); cross(0, -1.65, -2.35, .55, clamp((t - tKeine) / .4, 0, 1));
        L1(bw.s, 'WEISST DU, WARUM?'); L2(t, tKeine, 'KEINE GEBURTSTAGE!', .48, '#ff5a4a'); } },
    { s: tDer - .05, e: bd.s, light: STUDY, cam: C(tDer, bd.s, -10.1, -9.5, 2), fx: () => { if (T > tPhar) sparkle(.4, -3.0, -2.3, tPhar, .4, 5); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.05, face: 1, pose: t > tSpot ? 'point' : 'hold', item: t > tSpot ? null : 'scroll', expr: 'grin' });
        thought(.45, -2.85, -2.3, tGebs2 - .1, .95, () => { crownS(-.28, .12, .5); crownS(.28, .12, .5); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('PHARAO', -.3, .3); X.fillText('HERODES', .3, .3); });
        L1(tDer - .05, 'GELEHRTER ORIGENES', .46); L2(t, tSpot, '„NUR FÜR TYRANNEN!“', .46, '#ff9a4a'); } },
    // death
    { s: bd.s, e: tManche - .05, light: DUSK, cam: C(bd.s, tManche, -10.4, -9.7, -2), fx: () => {},
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: 'point' }); P(christ2, { x: 1.1, face: -1, pose: 'hold' }); cross2(0, -2.6, -2.3, 1.1, gk(tTod - .2));
        L1(bd.s, 'WICHTIGER:', .58); L2(t, tTod, 'DER TODESTAG', .56); } },
    { s: tManche - .05, e: tUnd - .05, light: DUSK, cam: C(tManche, tUnd, -10.1, -9.5, 2), fx: () => { sparkle(.3, -2.7, -2.3, t25M, .5, 7); },
      draw: t => { bgPass({ w: 'desert' }); P(christ2, { x: -1.1, face: 1, pose: 'point' }); P(christ1, { x: 1.15, face: -1, pose: 'idle', seed: 415 }); bigCal(.15, -2.75, -2.3, .85, '25', 'MÄRZ', gk(t25M - .15), '#3a9a5a');
        L1(tManche - .05, 'MANCHE GLAUBTEN:', .52); L2(t, t25M, 'GESTORBEN AM 25. MÄRZ', .42); } },
    { s: tUnd - .05, e: bc.s, light: SUN, cam: C(tUnd, bc.s, -10.3, -9.6, -2), fx: () => { sparkle(.2, -2.9, -2.3, tEmpf, .5, 8); },
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: t > tEmpf ? 'cheer' : 'idle' }); P(christ2, { x: 1.1, face: -1, pose: t > tEmpf ? 'cheer' : 'idle' }); bigCal(.0, -2.75, -2.3, .75, '25', 'MÄRZ', 1, '#3a9a5a'); star(.0, -3.55, -2.3, .22, gk(tEmpf - .1));
        L1(tUnd - .05, 'AM SELBEN TAG', .56); L2(t, tEmpf, 'AUCH EMPFANGEN', .54, '#9ae04a'); } },
    // calc
    { s: bc.s, e: tErg - .05, light: STUDY, cam: C(bc.s, tErg, -10.4, -9.7, 2), fx: () => { if (T > tPlus) sparkle(0, -2.5, -2.3, tPlus, .4, 5); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.15, face: 1, pose: 'point', seed: 417, c: '#5a4a3a', must: '#3a2a22' }); P(christ2, { x: 1.15, face: -1, pose: 'idle' });
        bigCal(-.05, -2.7, -2.3, .8, '25', t > tPlus ? monthAt(t, tPlus, tErg - .1) : 'MÄRZ', gk(t25c - .15), t > tErg - .3 ? '#c8282e' : '#3a9a5a');
        L1(bc.s, 'ALSO RECHNETEN SIE:', .48); L2(t, tPlus, '+ 9 MONATE', .58); } },
    { s: tErg - .05, e: bs.s, light: ROOM, cam: C(tErg, bs.s, -10.1, -9.5, -2), fx: () => { flash(t25d - .05, .55); sparkle(0, -2.8, -2.3, t25d, .7, 10); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.15, face: 1, pose: t > t25d ? 'cheer' : 'idle', seed: 417, c: '#5a4a3a', must: '#3a2a22' }); P(christ2, { x: 1.15, face: -1, pose: t > t25d ? 'cheer' : 'idle' });
        bigCal(0, -2.75, -2.3, .95, '25', 'DEZEMBER', gk(t25d - .1)); babyCrib(0, -1.35, -2.4, .8, gk(t25d + .2));
        L1(tErg - .05, 'ERGEBNIS:', .6); L2(t, t25d, '25. DEZEMBER!', .58); } },
    // sun
    { s: bs.s, e: tUndS - .05, light: SUN, cam: C(bs.s, tUndS, -10.4, -9.7, 2), fx: () => { if (T > tUnb) flash(tUnb - .05, .4, '255,220,120'); },
      draw: t => { bgPass({ w: 'rome' }); P(roemer, { x: -1.15, face: 1, pose: t > tTemp ? 'up' : 'point' }); P(roemer, { x: 1.15, face: -1, pose: 'cheer', seed: 305, c: '#e8dcc8' }); sunDisc(0, -2.75, -2.3, .5, gk(tSonne - .2));
        if (t < tTemp - .1) bigCal(0, -1.5, -2.35, .55, '274', 'IM JAHR', gk(t274 - .1), '#c8a040');
        L1(bs.s, 'DAZU KAM DIE SONNE', .5); if (t < tTemp - .1) L2(t, t274, 'ROM, JAHR 274', .54); else L2(t, tUnb, 'UNBESIEGTER SONNENGOTT', .4, '#ff9a4a'); } },
    { s: tUndS - .05, e: br.s, light: SUN, cam: C(tUndS, br.s, -10.1, -9.5, -2), fx: () => { flash(t25s - .05, .4, '255,220,120'); sparkle(.4, -2.7, -2.3, t25s, .5, 7); },
      draw: t => { bgPass({ w: 'rome', sun: 1 }); P(roemer, { x: -1.15, face: 1, pose: 'cheer', jump: hop(t) }); P(roemer, { x: 1.2, face: -1, pose: 'cheer', seed: 305, c: '#e8dcc8' }); sunDisc(-.35, -3.1, -2.3, .38, 1); bigCal(.45, -2.45, -2.3, .7, '25', 'DEZEMBER', gk(t25s - .15));
        L1(tUndS - .05, 'SEIN GEBURTSTAG:', .52); L2(t, t25s, 'AUCH AM 25.12.!', .56); } },
    // rome
    { s: br.s, e: tSicher - .05, light: DAY, cam: C(br.s, tSicher, -10.4, -9.7, 2), fx: () => { qmarks(0, -3.0, -2.4, tStreit, 3, .38); },
      draw: t => { bgPass({ w: 'study' }); P(forsch, { x: -1.1, face: 1, pose: 'point', expr: t > tStreit ? 'worried' : 'neutral' }); P(forsch2, { x: 1.1, face: -1, pose: t > tStreit ? 'push' : 'idle', expr: t > tStreit ? 'worried' : 'neutral' });
        if (t > tStreit) { cross2(-.45, -2.4, -2.35, .4, 1); sunDisc(.45, -2.4, -2.35, .22, 1, 0); }
        L1(br.s, 'RECHNUNG ODER SONNE?', .46); L2(t, tStreit, 'FORSCHER STREITEN', .5, '#ff9a4a'); } },
    { s: tSicher - .05, e: be.s, light: ROOM, cam: C(tSicher, be.s, -10.1, -9.5, -2), fx: () => { flash(t336 - .05, .4); sparkle(0, -2.9, -2.3, t336, .6, 8); },
      draw: t => { bgPass({ w: 'rome' }); P(christ1, { x: -1.15, face: 1, pose: 'cheer' }); P(roemer, { x: 1.15, face: -1, pose: 'cheer', seed: 309, c: '#f4e8d0' }); P(christ2, { x: -.35, z: -2.75, face: 1, pose: 'hold', item: 'sparkler' });
        bigCal(.4, -2.75, -2.3, .75, t > t25r - .1 ? '25.12.' : '336', t > t25r - .1 ? 'WEIHNACHTEN' : 'UM DAS JAHR', gk(t336 - .15), t > t25r - .1 ? '#c8282e' : '#c8a040');
        L1(tSicher - .05, 'SICHER IST:', .58); L2(t, t336, 'ROM, UM 336', .58); } },
    // east
    { s: be.s, e: tUndE - .05, light: DAY, cam: C(be.s, tUndE, -10.4, -9.7, 2), fx: () => { snowfall(100); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.1, face: 1, pose: 'point' }); P(ortho2, { x: 1.1, face: -1, pose: 'cheer' }); bigCal(.05, -2.75, -2.3, .8, '6', 'JANUAR', gk(t6 - .15), '#2f6fd0');
        L1(be.s, 'DER OSTEN FEIERTE', .52); L2(t, t6, 'LANGE AM 6. JANUAR', .48); } },
    { s: tUndE - .05, e: bp.s, light: DUSK, cam: C(tUndE, bp.s, -10.1, -9.5, -2), fx: () => { snowfall(100); if (T > tNicht) puff(0, -2.4, tNicht, .2, -2.6); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.1, face: 1, pose: t > tNicht ? 'push' : 'idle', expr: t > tMach ? 'neutral' : 'grin' }); P(ortho2, { x: 1.1, face: -1, pose: t > tNicht ? 'push' : 'idle' });
        if (t < tNicht) wallCal(0, -2.7, -2.3, 1.1, '1582', 'NEUER KALENDER', gk(t1582 - .1), '#c8a040'); else { wallCal(0, -2.7, -2.3, 1.1, '1582', 'NEUER KALENDER', 1, '#c8a040'); cross(0, -2.7, -2.25, .55, clamp((t - tNicht) / .4, 0, 1)); }
        L1(tUndE - .05, '1582: NEUER KALENDER', .46); L2(t, tNicht, 'NICHT MIT UNS!', .56, '#ff5a4a'); } },
    // payoff
    { s: bp.s, e: tUndP - .05, light: NIGHTL, cam: C(bp.s, tUndP, -10.4, -9.7, 2), fx: () => { snowfall(110); if (T > t25p) sparkle(0, -2.7, -2.3, t25p, .5, 8); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.15, face: 1, pose: 'cheer' }); P(ortho2, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.35, z: -2.75, face: 1, pose: 'cheer', hat: 'fur', jump: hop(t) });
        if (t < tFuer - .1) bigCal(.4, -2.75, -2.3, .8, '7', 'JANUAR', gk(t7 - .15), '#2f6fd0'); else { bigCal(.0, -2.95, -2.3, .55, '7 JAN', 'NEU', 1, '#2f6fd0', -.06); label(.0, -2.25, -2.3, t25p - .2, '=', .4, '#ffffff'); bigCal(.0, -1.55, -2.35, .55, '25 DEZ', 'ALT', gk(t25p - .15), '#c8282e', .05); }
        L1(bp.s, 'HEUTE: 7. JANUAR', .54); if (t > t25p - .1) L2(t, t25p, '= DER ALTE 25.12.!', .46, '#ffe14d'); } },
    { s: tUndP - .05, e: tFrohe - .05, light: ROOM, cam: C(tUndP, tFrohe, -10.1, -9.5, -2), fx: () => { qmarks(.1, -3.4, -2.4, tEcht + .1, 3, .4); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: t > tKennt ? 'shock' : 'idle', expr: t > tKennt ? 'shock' : 'grin' }); P(mutter, { x: 1.1, face: -1, pose: t > tKennt ? 'shock' : 'idle', expr: t > tKennt ? 'shock' : 'grin' }); P(kind, { x: .35, z: -2.75, face: -1, pose: 'hold', expr: 'worried' });
        bigCal(.0, -2.6, -2.3, .8, '??', 'GEBURTSTAG', gk(tEcht - .1), '#7a3a9a');
        L1(tUndP - .05, 'DER ECHTE GEBURTSTAG?', .46); L2(t, tNiem, 'KENNT NIEMAND!', .58, '#ff5a4a'); } },
    { s: tFrohe - .05, e: 9999, light: NIGHTL, cam: C(tFrohe, tFrohe + 4, -10.3, -9.6, 2), fx: () => { sparkle(0, -3.3, -2.4, tFrohe, .6, 9); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.15, face: 1, pose: 'cheer' }); P(mutter, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.3, z: -2.75, face: 1, pose: 'cheer', hat: 'party', jump: hop(t) }); giftBox(.4, -.02, -2.7, .55, 1); star(0, -3.25, -2.35, .3, gk(tFrohe));
        L1(tFrohe - .1, 'FROHE WEIHNACHTEN', .56); L2(t, tFrohe + .4, 'EGAL WANN!', .62, '#9ae04a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
