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
// Weiße Weihnachten stammt aus der Kleinen Eiszeit: DWD-Chance Flachland <= 20 %, Kleine Eiszeit, Themse-Frostjahrmärkte bis 1814, Dickens *1812,
// Tambora 1815 -> 1816 Jahr ohne Sommer (Schnee im Juli, Schwäbische Alb), 6 von 9 ersten Weihnachten im Schnee, Weihnachtsgeschichte 1843,
// Weihnachtskarten mit Schneedörfern, Eiszeit endet, letzte große weiße Weihnacht 2010. Pointe: Wir träumen vom Wetter aus der Kindheit eines Schriftstellers – und bekommen Nieselregen.

// ---------- Hüte / Items ----------
const _hatW = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .2 * HH, .56 * hw, .46 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#e8d8b8', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, top + .3 * HH); X.lineTo(-.18 * hw, top + .75 * HH); X.strokeStyle = col('#c8506a', 0, 0); X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .25 * HH, .58 * hw, .5 * HH, 0, PI * .85, PI * 2.15); X.fillStyle = col('#c8323a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'cap') { X.beginPath(); X.ellipse(0, top + .14 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a3a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .14 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatW(t, hy, HH, hw, f, lift);
};
const _itemW = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5 + Math.sin(T * 9) * .12); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(.08, -.25, .02, -.45); X.quadraticCurveTo(-.06, -.25, 0, 0);
    X.fillStyle = '#f4f0e6'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bookI') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .12; X.save(); X.translate(cx, cy); rect(-.26, -.17, .52, .34); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(0, -.17); X.lineTo(0, .17); X.stroke(); rect(-.22, -.13, .19, .26); X.fillStyle = '#f4efe0'; X.fill(); rect(.03, -.13, .19, .26); X.fill(); X.restore(); return; }
  if (t === 'card') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .18; X.save(); X.translate(cx, cy); miniCard(.42); X.restore(); return; }
  if (t === 'umbrella') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0], r[1] - 1.35); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.beginPath(); X.moveTo(r[0] - .6, r[1] - 1.25); X.quadraticCurveTo(r[0], r[1] - 1.95, r[0] + .6, r[1] - 1.25); for (let i = 3; i >= 0; i--) X.quadraticCurveTo(r[0] - .6 + (i + .5) * .3, r[1] - 1.36, r[0] - .6 + i * .3, r[1] - 1.25);
    X.fillStyle = col(p.uc || '#2a6ad0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); return; }
  if (t === 'swaddle') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; ell(cx, cy, .2, .12); X.fillStyle = '#f4efe6'; X.fill(); X.stroke(); ell(cx + .14, cy - .04, .08, .08); X.fillStyle = '#f2c8a8'; X.fill(); X.stroke(); return; }
  return _itemW(t, hands, h, p);
};
// ---------- Figuren ----------
const georg = (o) => Object.assign({ c: '#2e3a5a', hat: 'tophat', must: null, belt: null, shoe: '#1e1b22', seed: 101, h: 1.8, expr: 'grin' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bonnet', belt: null, shoe: '#2a1e18', seed: 103, h: 1.66, expr: 'grin' }, o);
const boyD = (o) => Object.assign({ c: '#3a5a8a', hat: 'cap', belt: '#5a3a22', shoe: '#2a1e18', seed: 107, h: 1.2, kid: true, expr: 'grin' }, o);
const writer = (o) => Object.assign({ c: '#3a2e3e', hat: 'hair', must: '#4a3226', belt: null, shoe: '#1e1b22', seed: 109, h: 1.8, expr: 'grin' }, o);
const farmer = (o) => Object.assign({ c: '#6a5a3a', hat: 'straw', belt: '#3a2a1e', shoe: '#2a1e18', seed: 113, h: 1.74, expr: 'worried' }, o);
const islander = (o) => Object.assign({ c: '#c86a3a', hat: 'hair', belt: null, shoe: '#4a3020', seed: 117, h: 1.72, expr: 'shock' }, o);

// ---------- Requisiten ----------
function miniCard(s) { X.save(); X.scale(s, s); rect(-.5, -.36, 1, .72); X.fillStyle = '#f8f2e4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.43, -.29, .86, .58); X.fillStyle = '#4a6aa8'; X.fill(); rect(-.43, .05, .86, .24); X.fillStyle = '#ffffff'; X.fill();
  for (const [hx2, hw2] of [[-.22, .2], [.12, .24]]) { rect(hx2 - hw2 / 2, -.08, hw2, .14); X.fillStyle = '#c8784a'; X.fill(); X.beginPath(); X.moveTo(hx2 - hw2 / 2 - .03, -.08); X.lineTo(hx2, -.2); X.lineTo(hx2 + hw2 / 2 + .03, -.08); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); }
  for (let i = 0; i < 10; i++) { ell(-.4 + rnd(i * 3) * .8, -.26 + rnd(i * 7) * .3, .015, .015); X.fillStyle = '#ffffff'; X.fill(); }
  X.restore(); }
function bigCard(x, y, z, s, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04 + Math.sin(T * 1.5) * .02); X.scale(s * k, s * k); miniCard(1);
  X.font = `800 ${fitSize(txt, .1, .8)}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(txt, 0, .25); X.restore(); X.textAlign = 'left'; }
function snowman(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k);
  for (const [yy, r] of [[-.3, .3], [-.78, .22], [-1.12, .15]]) { ell(0, yy, r, r); X.fillStyle = col('#f6f8fc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
  X.beginPath(); X.moveTo(.02, -1.12); X.lineTo(.2, -1.08); X.lineTo(.02, -1.07); X.closePath(); X.fillStyle = '#f08a2a'; X.fill();
  for (const ex of [-.05, .07]) { ell(ex, -1.17, .02, .02); X.fillStyle = PLUM; X.fill(); }
  rect(-.12, -1.42, .24, .18); X.fillStyle = col('#26222e', 0, 0); X.fill(); X.stroke(); rect(-.18, -1.26, .36, .04); X.fill(); X.restore(); }
function cradle(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.rotate(Math.sin(T * 2) * .04);
  X.beginPath(); X.moveTo(-.5, -.08); X.quadraticCurveTo(0, .12, .5, -.08); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(-.45, -.62); X.lineTo(-.4, -.15); X.lineTo(.4, -.15); X.lineTo(.45, -.45); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  ell(-.1, -.48, .26, .1); X.fillStyle = '#f4efe6'; X.fill(); X.stroke(); ell(.2, -.52, .09, .09); X.fillStyle = '#f2c8a8'; X.fill(); X.stroke(); ell(.2, -.58, .09, .05); X.fillStyle = '#4a3226'; X.fill(); X.restore(); }
function rainfall(n = 160, a = .55) { X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,215,235,${a})`; X.lineWidth = 2.2; X.beginPath();
  for (let i = 0; i < n; i++) { const sp = 1400 + rnd(i) * 600, x = (rnd(i * 3) * (W + 200) + T * 60) % (W + 200) - 100, y = (rnd(i * 7) * H + T * sp) % H; X.moveTo(x, y); X.lineTo(x - 8, y + 34); } X.stroke(); }
function puddles(z) { setLayer(z, 0); for (const [x, w] of [[-1.6, .7], [.9, .9], [2.6, .6]]) { ell(x, .05, w, .07); X.fillStyle = col('#6a7e98', 0, 0); X.fill();
  const u = (T * 1.3 + x) % 1; ell(x + .1, .05, .1 + u * .3, .02 + u * .03); X.strokeStyle = `rgba(220,230,245,${.6 * (1 - u)})`; X.lineWidth = .015; X.stroke(); } }
function house2(x, z, s, c, snow) { setLayer(z); const w = 4 * s, h = 2.8 * s;
  rect(x - w / 2, -h, w, h); fillInk(col(c), 2.6, PLUM);
  for (const wx of [-.28, .28]) { rect(x + wx * w - .35 * s, -h * .78, .7 * s, .7 * s); X.fillStyle = NIGHT > .3 || GOLD > .3 ? '#ffd27a' : col('#a8c0da'); X.fill(); ink(2.2, PLUM); }
  rect(x - .35 * s, -1.2 * s, .7 * s, 1.2 * s); fillInk(col('#5a3a22'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.closePath(); fillInk(col('#9a4a3a'), 2.6, PLUM);
  if (snow) { X.beginPath(); X.moveTo(x - w / 2 - .35 * s, -h); X.lineTo(x, -h - 2.4 * s); X.lineTo(x + w / 2 + .35 * s, -h); X.lineTo(x + w / 2, -h + .1); X.lineTo(x, -h - 2.0 * s); X.lineTo(x - w / 2, -h + .1); X.closePath(); X.fillStyle = col('#f2f5fa'); X.fill(); }
  // Lichterkette
  if (!snow || NIGHT > .2) for (let i = 0; i < 9; i++) { const u = i / 8; ell(x - w / 2 - .3 * s + u * (w + .6 * s), -h - .05 + Math.sin(u * PI) * .25 * s, .09 * s, .09 * s); X.fillStyle = ['#ffd27a', '#ff6a6a', '#8ad0ff'][(i + (T * 2 | 0)) % 3]; X.fill(); } }
function bareTree(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.lineTo(x, -2.4 * s); for (const [a, l] of [[-.7, 1.2], [.6, 1.1], [-.3, 1.4], [.25, 1.3]]) { const yb = -1.2 * s - l * .4 * s; X.moveTo(x, yb); X.lineTo(x + Math.sin(a) * l * s, yb - Math.cos(a) * l * s); }
  X.strokeStyle = col('#4a3a32'); lw(7); X.lineCap = 'round'; X.stroke(); }
function oldLondon(z) { setLayer(z); const cs = ['#9a8a7a', '#8a7a6e', '#a89a88'];
  for (let i = 0; i < 22; i++) { const x = -90 + i * 8.5, h = 8 + rnd(i * 4) * 8, w = 7; rect(x - w / 2, -h, w, h); fillInk(col(cs[i % 3]), 2, PLUM);
    X.beginPath(); X.moveTo(x - w / 2 - .3, -h); X.lineTo(x, -h - 3); X.lineTo(x + w / 2 + .3, -h); X.closePath(); fillInk(col('#5a5260'), 2, PLUM);
    if (i % 4 === 1) { rect(x - .5, -h - 9, 1, 6); fillInk(col('#8a7a6e'), 2, PLUM); X.beginPath(); X.moveTo(x - .7, -h - 9); X.lineTo(x, -h - 12.5); X.lineTo(x + .7, -h - 9); X.closePath(); fillInk(col('#5a5260'), 2, PLUM); } }
  // Kuppel (generisch)
  rect(-14, -26, 12, 14); fillInk(col('#b8ae9e'), 2, PLUM); X.beginPath(); X.ellipse(-8, -26, 6, 6, 0, PI, 2 * PI); fillInk(col('#a8a8b0'), 2, PLUM); rect(-8.4, -34.5, .8, 2.8); X.fill(); }
function fairTent(x, z, s, c) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x - 1.6 * s, -1.6 * s); X.lineTo(x, -2.8 * s); X.lineTo(x + 1.6 * s, -1.6 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#f2ead8'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(x - 1.6 * s + i * .8 * s, -1.6 * s); X.lineTo(x, -2.8 * s); X.lineTo(x - 1.2 * s + i * .8 * s, -1.6 * s); X.closePath(); X.fillStyle = col(c); X.fill(); }
  rect(x - .5 * s, -1.2 * s, 1 * s, 1.2 * s); X.fillStyle = col('#3a2a32'); X.fill();
  rect(x - .03 * s, -3.6 * s, .06 * s, .8 * s); X.fillStyle = col('#4a3226'); X.fill(); X.beginPath(); X.moveTo(x, -3.6 * s); X.lineTo(x + .6 * s, -3.4 * s + Math.sin(T * 4 + x) * .08 * s); X.lineTo(x, -3.2 * s); X.closePath(); X.fillStyle = col(c); X.fill(); }
function iceCracks(z) { setLayer(z, 0); X.beginPath(); for (let i = 0; i < 9; i++) { const x0 = -4 + i * 1.1; X.moveTo(x0, .1 + rnd(i) * .3); X.lineTo(x0 + .4, .25 + rnd(i * 3) * .4); X.lineTo(x0 + .2, .5); } X.strokeStyle = col('#a8c8dc'); X.lineWidth = .02; X.stroke(); }
function skater(x, z, ph, c, hatT) { person({ x: x + Math.sin(T * .9 + ph) * .5, z, face: Math.cos(T * .9 + ph) > 0 ? 1 : -1, pose: 'wave', c, hat: hatT, seed: 120 + ph * 7 | 0, h: 1.7, expr: 'grin', lean: 8 * Math.cos(T * .9 + ph) }); }
function boat(x, z, s, c) { setLayer(z); X.save(); X.translate(x, Math.sin(T * 2 + x) * .05 * s); X.beginPath(); X.moveTo(-1.4 * s, -.4 * s); X.lineTo(1.4 * s, -.4 * s); X.lineTo(1 * s, .15 * s); X.lineTo(-1 * s, .15 * s); X.closePath(); fillInk(col(c), 2.4, PLUM);
  rect(-.04 * s, -2.6 * s, .08 * s, 2.2 * s); X.fillStyle = col('#4a3226'); X.fill(); X.beginPath(); X.moveTo(0, -2.5 * s); X.lineTo(1.1 * s, -.7 * s); X.lineTo(0, -.7 * s); X.closePath(); fillInk(col('#f2ead8'), 2.2, PLUM); X.restore(); }
function waterLines(z, c = '#8ab0d0') { setLayer(z, 0); X.beginPath(); for (let i = 0; i < 14; i++) { const x0 = -6 + ((i * 1.3 + T * .4) % 12), y0 = .15 + (i % 4) * .2; X.moveTo(x0, y0); X.quadraticCurveTo(x0 + .2, y0 - .05, x0 + .4, y0); } X.strokeStyle = col(c); X.lineWidth = .025; X.stroke(); }
function volcano(z, k) { setLayer(z); X.beginPath(); X.moveTo(-90, 0); X.lineTo(-18, -52); X.lineTo(-8, -50); X.lineTo(0, -55); X.lineTo(10, -50); X.lineTo(90, 0); X.closePath(); fillInk(col('#6a5a52'), 2.6, PLUM);
  X.beginPath(); X.moveTo(-18, -52); X.lineTo(-24, -40); X.lineTo(-12, -44); X.lineTo(-6, -36); X.lineTo(2, -45); X.lineTo(14, -40); X.lineTo(10, -50); X.lineTo(0, -55); X.closePath(); X.fillStyle = col('#4a3e3a'); X.fill();
  if (k > 0) { // Lava + Asche
    X.save(); X.globalCompositeOperation = 'lighter'; ell(-4, -55, 22 * k, 10 * k); X.fillStyle = `rgba(255,120,40,${.8 * k})`; X.fill(); X.restore();
    for (let i = 0; i < 26; i++) { const u = clamp(k * 1.6 - i / 40, 0, 1); if (u <= 0) continue; const r = (14 + i * 5) * u; ell(-4 + Math.sin(i * 1.7 + T) * i * 2.2, -60 - i * 11 * u, r, r * .8); X.fillStyle = col(i < 4 ? '#8a5a4a' : ['#6a6470', '#7a7480', '#5a5462'][i % 3]); X.fill(); }
    for (let i = 0; i < 14; i++) { const u = ((T * .9 + i / 14) % 1); const ang = -PI / 2 + (rnd(i) - .5) * 1.6; ell(-4 + Math.cos(ang) * u * 70, -55 + Math.sin(ang) * u * 70 + u * u * 50, 2.4, 2.4); X.fillStyle = `rgba(255,${140 + rnd(i * 3) * 80 | 0},60,${1 - u})`; X.fill(); } } }
function palm(z, x, s) { setLayer(z); X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .6 * s, -2 * s, x + .3 * s, -4 * s); X.strokeStyle = col('#7a5a3a'); lw(9); X.stroke();
  for (let i = 0; i < 6; i++) { const a = -PI + i * PI / 5 + Math.sin(T * 2 + i) * .05; X.beginPath(); X.moveTo(x + .3 * s, -4 * s); X.quadraticCurveTo(x + .3 * s + Math.cos(a) * 1.2 * s, -4.5 * s + Math.sin(a) * .6 * s, x + .3 * s + Math.cos(a) * 2 * s, -3.6 * s + Math.sin(a + .3) * .5 * s); X.strokeStyle = col('#2a7a3a'); lw(11); X.stroke(); } }
function dimSun(x, y, z, r, dim) { setLayer(z, 0); const g = X.createRadialGradient(x, y, r * .2, x, y, r * 2.2); g.addColorStop(0, `rgba(255,240,180,${.9 * (1 - dim * .8)})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
  ell(x, y, r, r); X.fillStyle = `rgb(${255 - dim * 90 | 0},${235 - dim * 100 | 0},${150 - dim * 40 | 0})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  if (dim > 0) for (let i = 0; i < 7; i++) { ell(x - r * 2 + ((i * .8 + T * .3) % 5) * r, y - r * .6 + (i % 3) * r * .5, r * 1.1, r * .4); X.fillStyle = `rgba(150,140,130,${.55 * dim})`; X.fill(); } }
function wheat(z, x0, x1, droop) { setLayer(z, 0); X.beginPath(); for (let x = x0; x < x1; x += .18) { const h = .55 + rnd(x * 10) * .2; X.moveTo(x, 0); X.quadraticCurveTo(x + droop * .1, -h * .6, x + droop * .25, -h + droop * .2); }
  X.strokeStyle = col(droop > .5 ? '#7a7a4a' : '#c8b04a'); X.lineWidth = .03; X.stroke(); }
function nineGrid(x, y, z, s, t0) { if (T < t0 - .3) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const snowy = [0, 1, 3, 4, 6, 8];
  for (let i = 0; i < 9; i++) { const k = eob((T - t0 + .3 - i * .06) / .3); if (k <= 0) continue; const cx = (i % 3 - 1) * .62, cy = ((i / 3 | 0) - 1) * .62; X.save(); X.translate(cx, cy); X.scale(k, k);
    rect(-.27, -.27, .54, .54); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.beginPath(); X.moveTo(-.12, .14); X.lineTo(0, -.18); X.lineTo(.12, .14); X.closePath(); X.fillStyle = '#2a6a42'; X.fill();
    const sn = snowy.includes(i) && T > t0 + .6 + snowy.indexOf(i) * .12; if (sn) { X.beginPath(); X.moveTo(-.07, -.03); X.lineTo(0, -.18); X.lineTo(.07, -.03); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); rect(-.27, .14, .54, .13); X.fill();
      X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a8ad0'; X.fillText('❄', .17, -.12); }
    X.restore(); }
  X.restore(); X.textAlign = 'left'; }
function writeDesk(x, z) { deskT(x, z, 1.6); setLayer(z, 0); rect(x - .3, -.93, .6, .08); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  ell(x + .55, -.92, .08, .06); X.fillStyle = '#1e1b22'; X.fill(); const fl = 1 + .1 * Math.sin(T * 15); rect(x - .7, -1.15, .08, .28); X.fillStyle = '#f4ead0'; X.fill(); ell(x - .66, -1.2 * fl, .035, .07 * fl); X.fillStyle = '#ffc84a'; X.fill(); }

// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w || 'town';
  if (w === 'town') { const sn = !!o.snow; sky(); if (!sn) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = 'rgba(128,134,146,.62)'; X.fillRect(0, 0, W, H); } ridge(1800, sn ? '#8aa0b8' : '#6a7e7a', -60, 60, 0.0026, 5.3, .3); lawn(600, sn ? '#dfe6ee' : '#7a9268');
    for (let i = 0; i < 14; i++) sn ? pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)) : bareTree(260, -170 + i * 26 + rnd(i) * 10, 2.4 + rnd(i * 3));
    lawn(140, sn ? '#e3e9f0' : '#6e8a5e'); house2(-14, 40, 1.1, '#c9b48a', sn); house2(14, 46, 1.2, '#b9a07a', sn); house2(-3, 62, 1.0, '#d0bc92', sn);
    for (const [x, s] of [[-22, 1.6], [19, 1.4], [26, 1.8]]) sn ? pine(30, x, s) : bareTree(30, x, s);
    house2(5, 22, 1.0, '#d8c49a', sn); lawn(12, sn ? '#eef2f7' : '#5e7656', -60, 60); if (!sn) puddles(-2.2); return; }
  if (w === 'village') { village(); return; }
  if (w === 'thames') { sky(); oldLondon(420); if (o.frozen) { lawn(300, '#e6ecf2'); lawn(220, '#cfe2ee'); fairTent(-14, 70, 2.2, '#c8323a'); fairTent(8, 90, 2.4, '#2a6ad0'); fairTent(24, 64, 2.0, '#3a8a5a'); fairTent(-30, 110, 2.6, '#e0a030');
      lawn(14, '#d8e8f2', -60, 60); iceCracks(-2.1); }
    else { lawn(300, '#a8a898'); lawn(90, '#4f6f92'); boat(-7, 40, 1.6, '#7a4a32'); boat(8, 60, 2.0, '#5a3a2a'); waterLines(20, '#7a9ab8'); waterLines(12, '#7a9ab8'); lawn(5, '#8a8478', -60, 60);
      setLayer(5, 0); rect(-60, 0, 120, .3); X.fillStyle = col('#6a6458'); X.fill(); } return; }
  if (w === 'island') { sky(); lawn(900, '#3a8ab0'); volcano(700, o.erupt || 0); lawn(160, '#3a8ab0'); waterLines(160, '#8ac8e0'); lawn(40, '#e8d49a'); palm(30, -14, 2.2); palm(36, 16, 2.6); palm(22, 9, 1.6); lawn(12, '#e8d8a8', -60, 60); return; }
  if (w === 'field') { sky(); ridge(1800, '#6a7a72', -60, 70, 0.0026, 5.3, .3); lawn(600, o.snow ? '#d8e0e6' : '#7a8a5a'); house2(-12, 50, 1.1, '#c9b48a', o.snow); house2(10, 60, 1.0, '#b9a07a', o.snow);
    lawn(30, o.snow ? '#e2e8ee' : '#8a9a5a'); lawn(12, o.snow ? '#e8edf2' : '#7a8a52', -60, 60); wheat(-2.05, -4.5, 4.5, o.droop || 0); return; }
  if (w === 'parlor') { parlor({ wall: o.wall || '#7a6a52', wall2: o.wall2 || '#6a5a44' }); if (o.shelf) { shelf(-2.6, -2.2, 8, 2.4); for (let i = 0; i < 7; i++) { setLayer(7.98, 0); rect(-3.6 + i * .3, -2.75, .24, .55); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#7a5a2a'][i % 4]); X.fill(); ink(2, PLUM); } }
    return; }
  village();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bi = B('ice'), bb = B('boy'), bv = B('volcano'), bs = B('snow'), bk = B('books'), bc = B('cards'), bm = B('warm'), bp = B('payoff');
  const tTraum = w('Traum'), tWeiss = w('weißer'), tStammt = w('stammt'), tEiszeit = w('Eiszeit'),
    tWeisst = w('Weißt'), tIm = w('Im', bw.s), tFlach = w('Flachland'), tKein = w('kein'), tSchnee = w('Schnee', bw.s), tDie = w('Die', bw.s), tChance = w('Chance'), t20 = w('20'),
    tDoch = w('Doch'), tKleinen = w('Kleinen', bi.s), tEis1 = w('Eiszeit', bi.s), tDieW = w('Die', bi.s + 1), tBitter = w('bitterkalt'), tIn = w('In', bi.s), tThemse = w('Themse', bi.s), tFror = w('fror'), tJahrm = w('Jahrmärkte'),
    t1812 = w('1812'), tJunge = w('Junge'), tCharles = w('Charles'),
    t1815 = w('1815'), tTamb = w('Tambora'), tSeine = w('Seine'), tSchwefel = w('Schwefelwolken'), tDimm = w('dimmten'), t1816 = w('1816'), tOhne = w('ohne'), tImJ = w('Im', bv.s + 3), tJuli = w('Juli'), tSchneite = w('schneite'), tAlb = w('Alb'),
    tSechs = w('Sechs'), tNeun = w('neun'), tSchneeS = w('Schnee', bs.s),
    tAls = w('Als'), tSchrieb = w('schrieb'), tBuecher = w('Bücher'), t1843 = w('1843'), tGesch = w('Weihnachtsgeschichte'), tEisig = w('Eisige'), tFrost = w('Frost'), tSchneeB = w('Schnee', bk.s),
    tLeser = w('Leser'), tLiebten = w('liebten'), tKarten = w('Weihnachtskarten'), tVersch = w('verschneite'), tUnd = w('und', bc.s), tHaengen = w('hängen'),
    tNur = w('Nur'), tEnde = w('Ende'), tNach = w('Nach'), t1814 = w('1814'), tNie = w('nie'), tUndB = w('Und', bm.s), tLetzte = w('letzte'), t2010 = w('2010'),
    tTraeumen = w('träumen', bp.s), tWetter = w('Wetter'), tKindheit = w('Kindheit'), tUndP = w('Und', bp.s), tNiesel = w('Nieselregen');
  KICKS = [{ t: tWeiss, a: 7 }, { t: tEiszeit, a: 14 }, { t: tKein, a: 9 }, { t: t20, a: 10 }, { t: tEis1, a: 9 }, { t: tBitter, a: 9 }, { t: tFror, a: 8 }, { t: tJahrm, a: 9 }, { t: t1812, a: 8 }, { t: tCharles, a: 10 },
    { t: tTamb, a: 15 }, { t: tDimm, a: 8 }, { t: t1816, a: 9 }, { t: tOhne, a: 11 }, { t: tSchneite, a: 12 }, { t: tSechs, a: 8 }, { t: tSchneeS, a: 10 }, { t: tSchrieb, a: 7 }, { t: tGesch, a: 10 }, { t: tFrost, a: 8 },
    { t: tLiebten, a: 8 }, { t: tVersch, a: 9 }, { t: tHaengen, a: 8 }, { t: tEnde, a: 11 }, { t: tNie, a: 9 }, { t: t2010, a: 10 }, { t: tKindheit, a: 10 }, { t: tNiesel, a: 14 }];
  TREMORS = [{ a: tEiszeit - .1, b: tEiszeit + .7, amp: 1.4 }, { a: tTamb - .1, b: tTamb + 1.4, amp: 3.0 }, { a: tOhne - .1, b: tOhne + .7, amp: 1.4 }, { a: tEnde - .1, b: tEnde + .5, amp: 1.2 }, { a: tNiesel - .1, b: tNiesel + .6, amp: 1.4 }];
  DANGER = [tTamb, tOhne];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), GREY = () => ({ gold: .0, night: .12 }), COLD = () => ({ gold: .05, night: .1 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .5, night: .3 }), EVE = () => ({ gold: .3, night: .55 }), DIM = () => ({ gold: .2, night: .5 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.6 }, o)); person(p); return p; };
  const dreamSnow = (x, y, t0, s = 1) => thought(x, y, -2.2, t0, s, () => { rect(-.55, -.3, 1.1, .6); X.save(); X.beginPath(); X.ellipse(0, 0, .62, .38, 0, 0, 2 * PI); X.clip();
      rect(-.7, -.4, 1.4, .8); X.fillStyle = '#5a7ac0'; X.fill(); rect(-.7, .1, 1.4, .4); X.fillStyle = '#ffffff'; X.fill();
      X.beginPath(); X.moveTo(-.4, .12); X.lineTo(-.25, -.15); X.lineTo(-.1, .12); X.closePath(); X.fillStyle = '#2a6a42'; X.fill(); X.beginPath(); X.moveTo(-.33, 0); X.lineTo(-.25, -.15); X.lineTo(-.17, 0); X.closePath(); X.fillStyle = '#fff'; X.fill();
      rect(.05, -.02, .3, .16); X.fillStyle = '#c8784a'; X.fill(); X.beginPath(); X.moveTo(.0, -.02); X.lineTo(.2, -.17); X.lineTo(.4, -.02); X.closePath(); X.fillStyle = '#fff'; X.fill();
      for (let i = 0; i < 14; i++) { ell(-.55 + rnd(i * 3) * 1.1, -.35 + ((rnd(i * 7) * .7 + T * .2) % .7), .018, .018); X.fillStyle = '#fff'; X.fill(); } X.restore(); });
  const family = (t, o = {}) => { P(vater, { x: -1.15, face: 1, pose: o.vp || 'hold', item: 'umbrella', uc: '#2a6ad0', expr: o.e1 || 'worried' });
    P(mutter, { x: 1.1, face: -1, pose: o.mp || 'idle', expr: o.e2 || 'worried' }); P(kind, { x: .05, face: 1, pose: o.kp || 'idle', expr: o.e3 || 'worried', z: -2.8 }); };
  SHOTS = [
    // H1 Traum von weißer Weihnacht – Kind im Regen träumt von Schnee
    { s: 0, e: tStammt - .05, light: GREY, cam: C(0, tStammt, -10.3, -9.6, -2), fx: () => { rainfall(150, .5); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e3: 'grin', kp: 'point' }); dreamSnow(.35, -2.85, tTraum - .1, 1.2); L1(.05, 'WEISSE WEIHNACHT?', .5); } },
    // H2 Eiszeit
    { s: tStammt - .05, e: bw.s, light: COLD, cam: C(tStammt, bw.s, -9.9, -9.4, 2), fx: () => { snowfall(120); flash(tEiszeit, .45, '200,230,255'); },
      draw: t => { bgPass({ w: 'thames', frozen: 1 }); skater(-1.2, -2.6, 0, '#2e3a5a', 'tophat'); skater(1.1, -2.7, 2, '#7a3a5a', 'bonnet'); P(boyD, { x: .05, face: 1, pose: 'cheer', expr: 'grin', z: -2.8 });
        L1(tStammt - .05, 'STAMMT AUS EINER', .5); L2(t, tEiszeit - .1, 'EISZEIT!', .7, '#8ad8ff'); } },
    // W1 Weißt du warum?
    { s: bw.s, e: tIm - .05, light: GREY, cam: C(bw.s, tIm, -10.0, -9.5, -2), fx: () => { rainfall(150, .5); qmarks(0, -2.85, -2.4, tWeisst + .1, 3, .42); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'shock', e2: 'shock', e3: 'shock', kp: 'shock' }); L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Flachland: meist kein Schnee
    { s: tIm - .05, e: tDie - .05, light: GREY, cam: C(tIm, tDie, -10.3, -9.6, 2), fx: () => { rainfall(170, .55); },
      draw: t => { bgPass({ w: 'town' }); P(kind, { x: -.6, face: 1, pose: t > tKein ? 'shock' : 'idle', expr: t > tKein ? 'shock' : 'worried', z: -2.7 }); snowman(.7, -2.35, .9, t > tKein ? 1 - clamp((t - tKein) / 1.2, 0, .75) : 1);
        L1(tIm - .05, 'IM FLACHLAND:', .54); L2(t, tKein - .1, 'MEIST KEIN SCHNEE', .5, '#ff9a4a'); } },
    // W3 Chance höchstens 20 %
    { s: tDie - .05, e: bi.s, light: GREY, cam: C(tDie, bi.s, -10.0, -9.5, -2), fx: () => { rainfall(130, .45); },
      draw: t => { bgPass({ w: 'town' }); bigCal(.45, -2.75, -2.3, .85, t > t20 - .1 ? 'MAX. 20 %' : '…', 'CHANCE', gk(tChance - .1), '#3a6ad0'); P(vater, { x: -1.0, face: 1, pose: 'hold', item: 'umbrella', uc: '#c8323a', expr: t > t20 ? 'worried' : 'neutral' });
        L1(tDie - .05, 'WEISSE WEIHNACHT?', .5); } },
    // I1 Kleine Eiszeit
    { s: bi.s, e: tDieW - .05, light: COLD, cam: C(bi.s, tDieW, -10.2, -9.5, 2), fx: () => { snowfall(140); },
      draw: t => { bgPass({ w: 'village' }); P(georg, { x: -1.1, face: 1, pose: 'point', expr: 'grin' }); P(lady, { x: 1.1, face: -1, pose: 'idle', expr: 'grin' });
        L1(bi.s, 'VOR GUT 200 JAHREN', .5); L2(t, tKleinen - .1, 'KLEINE EISZEIT', .58, '#8ad8ff'); } },
    // I2 lang und bitterkalt
    { s: tDieW - .05, e: tIn - .05, light: () => ({ gold: 0, night: .35 }), cam: C(tDieW, tIn, -10.0, -9.5, -3), fx: () => { snowfall(260); },
      draw: t => { bgPass({ w: 'village' }); const sh = Math.sin(T * 40) * .02; P(georg, { x: -.95 + sh, face: 1, pose: 'shock', expr: 'worried', hat: 'wool', c: '#5a4a3a' }); P(lady, { x: .95 - sh, face: -1, pose: 'shock', expr: 'worried', hat: 'scarf' });
        if (t > tBitter) { sweat(-.8, -1.8, -2.65, tBitter); } L1(tDieW - .05, 'DIE WINTER:', .58); L2(t, tBitter - .1, 'LANG & BITTERKALT', .48, '#8ad8ff'); } },
    // I3 Themse gefroren – Jahrmarkt
    { s: tIn - .05, e: bb.s, light: () => ({ gold: .25 }), cam: C(tIn, bb.s, -10.3, -9.6, 2), fx: () => { snowfall(80); sparkle(0, -2.3, -2.3, tJahrm, .5, 8); },
      draw: t => { bgPass({ w: 'thames', frozen: 1 }); skater(-1.15, -2.6, 0, '#2e3a5a', 'tophat'); skater(1.15, -2.65, 2.5, '#7a3a5a', 'bonnet'); if (t > tJahrm - .2) P(boyD, { x: 0, face: 1, pose: 'cheer', expr: 'grin', z: -2.8, jump: -.06 * Math.abs(Math.sin(t * 6)) });
        L1(tIn - .05, 'LONDON: DIE THEMSE FRIERT ZU', .4); L2(t, tJahrm - .1, 'JAHRMARKT AUF DEM EIS!', .44, '#ffe14d'); } },
    // B1 1812 – ein Junge
    { s: bb.s, e: tCharles - .05, light: ROOM, cam: C(bb.s, tCharles, -10.1, -9.5, -2), fx: () => { sparkle(.6, -1.0, -2.3, tJunge, .45, 6); },
      draw: t => { bgPass({ w: 'parlor', wall: '#6a5a72', wall2: '#5a4a62' }); cradle(.6, -2.35, 1.0); P(lady, { x: -.9, face: 1, pose: 'point', expr: 'grin', hat: 'bun' });
        bigCal(-.1, -3.0, -2.3, .7, '1812', 'ENGLAND', gk(t1812 - .1)); L1(bb.s, 'EIN JUNGE KOMMT ZUR WELT', .42); } },
    // B2 Charles Dickens
    { s: tCharles - .05, e: bv.s, light: ROOM, cam: C(tCharles, bv.s, -9.8, -9.4, 2), fx: () => { sparkle(0, -1.0, -2.3, tCharles, .5, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#6a5a72', wall2: '#5a4a62' }); cradle(0, -2.35, 1.1); P(lady, { x: -1.0, face: 1, pose: 'cheer', expr: 'grin', hat: 'bun' }); P(georg, { x: 1.05, face: -1, pose: 'cheer', expr: 'grin' });
        L1(tCharles - .05, 'SEIN NAME:', .58); L2(t, tCharles - .1, 'CHARLES DICKENS', .56, '#ffe14d'); } },
    // V1 1815 Tambora
    { s: bv.s, e: tSeine - .05, light: () => ({ gold: .45, night: clamp((T - tTamb) / 2, 0, .3) }), cam: C(bv.s, tSeine, -10.4, -9.7, -2), fx: () => { flash(tTamb, .7, '255,170,80'); },
      draw: t => { bgPass({ w: 'island', erupt: clamp((t - tTamb + .15) / 1.6, 0, 1) }); P(islander, { x: -1.1, face: 1, pose: t > tTamb ? 'shock' : 'idle', expr: t > tTamb ? 'shock' : 'grin' }); P(islander, { x: 1.05, face: -1, pose: t > tTamb ? 'shock' : 'idle', expr: t > tTamb ? 'shock' : 'grin', c: '#3a8a7a', seed: 118, hat: 'bun' });
        L1(bv.s, '1815, INDONESIEN', .52); L2(t, tTamb - .1, 'VULKAN TAMBORA!', .54, '#ff5a4a'); } },
    // V2 Schwefelwolken dimmen die Sonne
    { s: tSeine - .05, e: t1816 - .05, light: () => ({ gold: .15, night: .2 + clamp((T - tDimm) / 1.5, 0, .3) }), cam: C(tSeine, t1816, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'field' }); dimSun(.35, -2.9, -2.3, .55, clamp((t - tSchwefel + .2) / 1.4, 0, 1)); P(farmer, { x: -1.05, face: 1, pose: 'point', expr: t > tDimm ? 'worried' : 'neutral' });
        L1(tSeine - .05, 'SCHWEFELWOLKEN', .54); L2(t, tDimm - .1, 'DIMMEN DIE SONNE', .5, '#ff9a4a'); } },
    // V3 1816 Jahr ohne Sommer
    { s: t1816 - .05, e: tImJ - .05, light: () => ({ gold: .05, night: .45 }), cam: C(t1816, tImJ, -10.2, -9.5, -2), fx: () => { flash(tOhne, .3, '160,170,200'); },
      draw: t => { bgPass({ w: 'field', droop: 1 }); P(farmer, { x: -1.05, face: 1, pose: t > tOhne ? 'shock' : 'idle', expr: t > tOhne ? 'shock' : 'worried' }); P(farmer, { x: 1.05, face: -1, pose: 'shock', expr: 'worried', hat: 'scarf', c: '#5a6a4a', seed: 114 });
        L1(t1816 - .05, '1816 IN EUROPA:', .52); L2(t, tOhne - .1, 'JAHR OHNE SOMMER', .54, '#ff5a4a'); } },
    // V4 Schnee im Juli
    { s: tImJ - .05, e: bs.s, light: () => ({ gold: .05, night: .3 }), cam: C(tImJ, bs.s, -10.0, -9.5, 2), fx: () => { if (T > tSchneite - .3) snowfall(170); },
      draw: t => { bgPass({ w: 'field', droop: 1, snow: t > tSchneite + .6 }); wallCal(.55, -2.75, -2.3, .85, 'JULI', '1816', gk(tImJ - .1)); P(farmer, { x: -1.0, face: 1, pose: t > tSchneite ? 'shock' : 'point', expr: t > tSchneite ? 'shock' : 'worried' });
        L1(tImJ - .05, 'SCHNEE IM JULI!', .58); L2(t, tAlb - .25, 'SCHWÄBISCHE ALB', .48, '#8ad8ff'); } },
    // S1 6 von 9 Weihnachten im Schnee
    { s: bs.s, e: bk.s, light: EVE, cam: C(bs.s, bk.s, -10.3, -9.6, -2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'village' }); nineGrid(.5, -2.85, -2.3, .85, tSechs); snowman(-.2, -2.32, .7); P(boyD, { x: -1.05, face: 1, pose: t > tSchneeS ? 'cheer' : 'point', expr: 'grin', jump: t > tSchneeS ? -.07 * Math.abs(Math.sin(t * 6)) : 0 });
        L1(bs.s, '6 VON 9 WEIHNACHTEN', .5); L2(t, tSchneeS - .1, 'IM SCHNEE!', .66, '#8ad8ff'); } },
    // K1 Als Erwachsener schrieb er
    { s: bk.s, e: t1843 - .05, light: ROOM, cam: C(bk.s, t1843, -10.0, -9.5, 2), fx: () => { if (T > tSchrieb) { setLayer(-2.3, 0); for (let i = 0; i < 6; i++) { const u = ((T * .5 + i / 6) % 1); ell(.2 + u * .8, -1.0 - u * 1.6 + Math.sin(u * 8 + i) * .1, .035, .035); X.fillStyle = `rgba(255,255,255,${1 - u})`; X.fill(); } } },
      draw: t => { bgPass({ w: 'parlor', shelf: 1 }); setLayer(8, 0); windowAt(2.6, -1.4, 8, 1.4, 1.9, '#2a3a78'); writeDesk(.15, -2.35); P(writer, { x: -.75, face: 1, pose: 'hold', item: 'quill', expr: 'grin' });
        L1(bk.s, 'ALS ERWACHSENER', .52); L2(t, tSchrieb - .1, 'SCHRIEB ER DIE WINTER AUF', .4, '#ffe14d'); } },
    // K2 1843 Weihnachtsgeschichte
    { s: t1843 - .05, e: tEisig - .05, light: ROOM, cam: C(t1843, tEisig, -10.0, -9.5, -2), fx: () => { sparkle(.45, -2.6, -2.3, tGesch, .55, 8); },
      draw: t => { bgPass({ w: 'parlor', shelf: 1 }); book(.45, -2.6, -2.3, 1.0, gk(t1843 - .1), 'EINE|WEIHNACHTS-|GESCHICHTE|1843'); P(writer, { x: -1.0, face: 1, pose: t > tGesch ? 'cheer' : 'point', expr: 'grin' });
        L1(t1843 - .05, '1843 ERSCHEINT', .54); L2(t, tGesch - .1, 'SEINE WEIHNACHTSGESCHICHTE', .38, '#ffe14d'); } },
    // K3 Eisige Kälte, Frost und Schnee
    { s: tEisig - .05, e: bc.s, light: EVE, cam: C(tEisig, bc.s, -9.9, -9.4, 2), fx: () => { snowfall(200); },
      draw: t => { bgPass({ w: 'village' }); P(georg, { x: -1.0, face: 1, pose: 'hold', item: 'bookI', expr: 'grin', must: '#4a3226' }); P(lady, { x: 1.0, face: -1, pose: 'hold', item: 'bookI', expr: 'grin' });
        L1(tEisig - .05, 'EISIGE KÄLTE', .56); L2(t, tFrost - .1, 'FROST & SCHNEE', .58, '#8ad8ff'); } },
    // C1 Die Leser liebten es
    { s: bc.s, e: tKarten - .05, light: ROOM, cam: C(bc.s, tKarten, -10.1, -9.5, -2), fx: () => { sparkle(0, -2.1, -2.3, tLiebten, .5, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#7a5a5a', wall2: '#6a4a4a' }); xmasTree(.1, -2.3, .85); P(georg, { x: -1.1, face: 1, pose: t > tLiebten ? 'cheer' : 'hold', item: t > tLiebten ? null : 'bookI', expr: 'grin' });
        P(lady, { x: 1.1, face: -1, pose: 'hold', item: 'bookI', expr: 'grin' }); L1(bc.s, 'DIE LESER', .62); L2(t, tLiebten - .1, 'LIEBTEN ES!', .64, '#ffe14d'); } },
    // C2 Weihnachtskarten: verschneite Dörfer
    { s: tKarten - .05, e: tUnd - .05, light: ROOM, cam: C(tKarten, tUnd, -10.0, -9.5, 2), fx: () => { sparkle(.45, -2.7, -2.3, tVersch, .55, 8); },
      draw: t => { bgPass({ w: 'parlor', wall: '#7a5a5a', wall2: '#6a4a4a' }); bigCard(.45, -2.7, -2.3, 1.9, gk(tKarten - .1), 'FROHE WEIHNACHTEN'); P(lady, { x: -1.0, face: 1, pose: 'hold', item: 'card', expr: 'grin' });
        L1(tKarten - .05, 'WEIHNACHTSKARTEN', .54); L2(t, tVersch - .1, 'VERSCHNEITE DÖRFER', .48, '#8ad8ff'); } },
    // C3 Das Bild blieb hängen
    { s: tUnd - .05, e: bm.s, light: EVE, cam: C(tUnd, bm.s, -10.2, -9.5, -2), fx: () => { snowfall(90); },
      draw: t => { bgPass({ w: 'village' }); for (let i = 0; i < 5; i++) bigCard(-1.2 + i * .6, -3.0 + (i % 2) * .35, -2.25, .7, gk(tUnd + i * .12 - .1), ''); P(kind, { x: -.7, face: 1, pose: 'cheer', expr: 'grin', z: -2.7 }); P(mutter, { x: .9, face: -1, pose: 'hold', item: 'card', expr: 'grin' });
        L1(tUnd - .05, 'DAS BILD', .62); L2(t, tHaengen - .25, 'BLIEB HÄNGEN', .62, '#ffe14d'); } },
    // M1 Die Kleine Eiszeit ging zu Ende
    { s: bm.s, e: tNach - .05, light: () => ({ gold: .35 }), cam: C(bm.s, tNach, -10.2, -9.6, 2), fx: () => { sparkle(.4, -3.0, -2.3, tEnde, .5, 7); },
      draw: t => { bgPass({ w: 'village' }); dimSun(.45, -3.0, -2.3, .5, 0); snowman(-.1, -2.33, .8, 1 - clamp((t - tEnde + .3) / 1.5, 0, .8)); P(georg, { x: -1.15, face: 1, pose: t > tEnde ? 'shock' : 'idle', expr: t > tEnde ? 'shock' : 'neutral' });
        L1(bm.s, 'DIE KLEINE EISZEIT', .52); L2(t, tEnde - .1, 'GING ZU ENDE', .6, '#ff9a4a'); } },
    // M2 Nach 1814: nie wieder Jahrmarkt auf der Themse
    { s: tNach - .05, e: tUndB - .05, light: GREY, cam: C(tNach, tUndB, -10.0, -9.5, -2), fx: () => { rainfall(90, .35); if (T > tNie) { cross(.0, -2.75, -2.2, .38, clamp((T - tNie) / .4, 0, 1)); } },
      draw: t => { bgPass({ w: 'thames' }); P(georg, { x: -1.15, face: 1, pose: 'point', expr: 'worried', hat: 'tophat' }); P(boyD, { x: 1.1, face: -1, pose: t > tNie ? 'shock' : 'idle', expr: t > tNie ? 'shock' : 'worried', z: -2.7 });
        L1(tNach - .05, 'NACH 1814:', .6); L2(t, tNie - .1, 'NIE WIEDER EIS-JAHRMARKT', .4, '#ff9a4a'); } },
    // M3 Bei uns: letzte große weiße Weihnacht 2010
    { s: tUndB - .05, e: bp.s, light: EVE, cam: C(tUndB, bp.s, -10.2, -9.5, 2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'town', snow: 1 }); bigCal(.5, -2.75, -2.3, .85, '2010', 'ZULETZT', gk(t2010 - .1), '#3a6ad0'); P(kind, { x: -.95, face: 1, pose: 'cheer', expr: 'grin', z: -2.7 }); snowman(-.15, -2.34, .7);
        L1(tUndB - .05, 'LETZTE GROSSE', .54); L2(t, tLetzte, 'WEISSE WEIHNACHT', .54, '#8ad8ff'); } },
    // P1 Wir träumen vom Wetter aus Dickens' Kindheit
    { s: bp.s, e: tUndP - .05, light: GREY, cam: C(bp.s, tUndP, -10.2, -9.5, -2), fx: () => { rainfall(110, .4); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'grin', e2: 'grin', e3: 'grin', kp: 'cheer' }); dreamSnow(.3, -2.9, bp.s + .2, 1.25);
        L1(bp.s, 'WIR TRÄUMEN VOM WETTER', .44); L2(t, tKindheit - .25, 'AUS DICKENS’ KINDHEIT', .44, '#8ad8ff'); } },
    // P2 … und bekommen Nieselregen
    { s: tUndP - .05, e: 9999, light: GREY, cam: C(tUndP, tUndP + 3.5, -9.9, -9.4, 2), fx: () => { rainfall(220, .6); },
      draw: t => { bgPass({ w: 'town' }); family(t, { e1: 'neutral', e2: 'neutral', e3: 'shock', kp: 'shock', vp: 'hold' }); snowman(1.9, -2.36, .55, .25);
        L1(tUndP - .05, 'UND BEKOMMEN…', .56); L2(t, tNiesel - .1, 'NIESELREGEN!', .7, '#8ad8ff'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}

build();
window.render = render;
