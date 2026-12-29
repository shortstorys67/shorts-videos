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
// Die 12 Glückstrauben. Nur generische Bohnenkopf-Figuren (keine realen Personen), keine Marken/Logos.
// ---------- hats ----------
const _hatGT = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'beret') { X.beginPath(); X.ellipse(-.05 * hw, top + .1 * HH, .58 * hw, .2 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
    rect(-.02 * hw, top - .14 * HH, .05 * hw, .1 * HH); X.fill(); X.restore(); return; }
  if (t === 'mantilla') { X.beginPath(); X.ellipse(0, top + .3 * HH, .62 * hw, .56 * HH, 0, PI * .88, PI * 2.12); X.fillStyle = 'rgba(30,20,34,.85)'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.3 * hw, top - .02 * HH); X.lineTo(0, top - .5 * HH); X.lineTo(.3 * hw, top - .02 * HH); X.closePath(); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatGT(t, hy, HH, hw, f, lift);
};
// ---------- Trauben ----------
function grapeBunch(x, y, z, s, k = 1, c = '#a8d05a') { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, -.05); X.quadraticCurveTo(.03, -.18, .1, -.22); X.strokeStyle = col('#6a4a2a', 0, 0); X.lineWidth = .04; X.stroke();
  X.beginPath(); X.ellipse(.12, -.2, .09, .04, -.5, 0, 2 * PI); X.fillStyle = col('#4a9a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const rows = [4, 4, 3, 3, 2, 1]; for (let r = 0; r < rows.length; r++) for (let i = 0; i < rows[r]; i++) { const gx = (i - (rows[r] - 1) / 2) * .09, gy = r * .075;
    ell(gx, gy, .055, .055); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .014; X.stroke(); ell(gx - .015, gy - .018, .014, .014); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  X.restore(); }
function grape(x, y, z, r, c = '#a8d05a', k = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); ell(x, y, r * k, r * k); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  ell(x - r * .3 * k, y - r * .35 * k, r * .25 * k, r * .25 * k); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
const _itemGT = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'bunch') { grapeBunch(r[0] + .02, r[1] - .02, null, .9, 1); return; }
  if (t === 'grape') { grape(r[0] + .03, r[1] - .04, null, .05); return; }
  if (t === 'bunch2') { grapeBunch((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .1, null, 1.1, 1); return; }
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .2; rect(cx - .26, cy - .3, .52, .4); X.fillStyle = '#f2ecdc'; X.fill(); X.stroke();
    rect(cx - .2, cy - .25, .4, .07); X.fillStyle = '#3a2a2a'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .2, cy - .14 + i * .055, .4 - (i % 2) * .12, .02); X.fillStyle = '#8a7a6a'; X.fill(); } return; }
  if (t === 'bag') { const cx = r[0] + .03, cy = r[1] - .12; X.beginPath(); X.moveTo(cx - .17, cy - .26); X.lineTo(cx + .17, cy - .26); X.lineTo(cx + .22, cy + .22); X.lineTo(cx - .22, cy + .22); X.closePath(); X.fillStyle = '#efe6cf'; X.fill(); X.stroke(); return; }
  if (t === 'phone') { const cx = r[0] + .02, cy = r[1] - .14; rect(cx - .07, cy - .13, .14, .26); X.fillStyle = '#1e1b24'; X.fill(); X.stroke(); rect(cx - .055, cy - .11, .11, .2); X.fillStyle = '#6ac8ff'; X.fill(); return; }
  if (t === 'flute') { X.save(); X.translate(r[0] + .02, r[1] - .14); X.beginPath(); X.moveTo(-.04, -.16); X.lineTo(.04, -.16); X.lineTo(.015, .04); X.lineTo(-.015, .04); X.closePath(); X.fillStyle = 'rgba(255,225,130,.95)'; X.fill(); X.stroke();
    rect(-.006, .04, .012, .1); X.fillStyle = '#e8eef4'; X.fill(); ell(0, .14, .04, .012); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { ell(-.01 + i * .01, -.05 - ((T * .6 + i * .3) % 1) * .1, .006, .006); X.fillStyle = '#ffffff'; X.fill(); } X.restore(); return; }
  return _itemGT(t, hands, h, p);
};
// Gesichts-Overlays: volle Backen, Tränen
function headPos(p) { const h = p.h || 1.75, HH = h / (p.kid ? 3 : 3.5), hw = HH / .94, hy = (p.y || 0) + (p.jump || 0) + (p.kid ? -2.0 * HH : -2.5 * HH) - HH * .5 + .02; return { x: p.x, y: hy, HH, hw, f: p.face || 1 }; }
function cheeks(p, k = 1) { if (k <= 0) return; const q = headPos(p); setLayer(p.z, 0); const pf = 1 + .06 * Math.sin(T * 18);
  for (const sd of [-1, 1]) { ell(q.x + q.f * (.03 * q.hw + sd * .33 * q.hw), q.y + .26 * q.HH, .2 * q.hw * k * pf, .17 * q.HH * k * pf); X.fillStyle = 'rgba(255,150,150,.65)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); } }
function tears(p, t0) { if (T < t0) return; const q = headPos(p); setLayer(p.z, 0);
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.6 + i * .5 + (sd > 0 ? .25 : 0)) % 1, ex = q.x + q.f * (.05 * q.hw + sd * .2 * q.hw), ey = q.y + .02 * q.HH + u * .5 * q.HH;
    X.beginPath(); X.moveTo(ex, ey - .03); X.quadraticCurveTo(ex + .025, ey + .01, ex, ey + .025); X.quadraticCurveTo(ex - .025, ey + .01, ex, ey - .03); X.fillStyle = `rgba(110,200,255,${1 - u * .6})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.4 / S; X.stroke(); } }
// ---------- Figuren ----------
const richM = o => Object.assign({ c: '#26222e', hat: 'tophat', must: '#3a2620', belt: null, shoe: '#111', seed: 911, h: 1.8, expr: 'smile' }, o);
const richW = o => Object.assign({ c: '#8a2a5a', hat: 'mantilla', belt: '#c89a3a', shoe: '#2a1e18', seed: 913, h: 1.68, expr: 'smile' }, o);
const pueblo = o => Object.assign({ c: '#7a5a3a', hat: 'beret', belt: '#4a3020', shoe: '#3a2a20', seed: 915, h: 1.74, expr: 'grin' }, o);
const puebla = o => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#3a2a20', seed: 917, h: 1.64, expr: 'grin' }, o);
const winzer = o => Object.assign({ c: '#3a6a9a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 919, h: 1.74, expr: 'grin', must: '#3a2a22' }, o);
const newsboy = o => Object.assign({ c: '#6a6a7a', hat: 'cap', belt: '#4a3020', shoe: '#2a1e18', seed: 921, h: 1.25, kid: true, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c85a8a', hat: 'bun', belt: null, shoe: '#2a2230', seed: 617, h: 1.66, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 619, h: 1.78, expr: 'grin' }, o);
const pal = o => Object.assign({ c: '#6a8a4a', hat: 'party', belt: null, shoe: '#2a2230', seed: 621, h: 1.72, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); if (p.full) cheeks(p, p.full); if (p.cry !== undefined) tears(p, p.cry); return p; };
const EAT = [-.22, 2.85];
// ---------- Requisiten ----------
function clockFace(x, y, z, r, min = 59, k = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r * 1.08, r * 1.08); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke();
  ell(0, 0, r, r); X.fillStyle = '#fbf6e8'; X.fill(); X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.sin(a) * r * .8, -Math.cos(a) * r * .8); X.lineTo(Math.sin(a) * r * .92, -Math.cos(a) * r * .92); X.strokeStyle = PLUM; X.lineWidth = r * (i % 3 ? .03 : .07); X.stroke(); }
  const ma = min / 60 * 2 * PI, ha = (11 + min / 60) / 12 * 2 * PI;
  X.lineCap = 'round'; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5); X.strokeStyle = PLUM; X.lineWidth = r * .09; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(ma) * r * .78, -Math.cos(ma) * r * .78); X.lineWidth = r * .05; X.stroke(); ell(0, 0, r * .07, r * .07); X.fillStyle = '#c8282e'; X.fill(); X.restore(); }
// Uhrturm-Gebäude am großen Platz (generisch)
function clockHall(x, z, s, min = 50) { setLayer(z); const w = 16 * s, h = 6 * s;
  rect(x - w / 2, -h, w, h); fillInk(col('#d8a888'), 2.6, PLUM); rect(x - w / 2, -h - .5 * s, w, .5 * s); fillInk(col('#c8c0b0'), 2.4, PLUM);
  for (let i = 0; i < 9; i++) for (const yy of [-h * .82, -h * .42]) { const wx = x - w / 2 + (i + .5) * w / 9; rect(wx - .45 * s, yy, .9 * s, 1.5 * s); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#4a4a62'); X.fill(); ink(2, PLUM);
    rect(wx - .6 * s, yy - .2 * s, 1.2 * s, .2 * s); X.fillStyle = col('#e8e0d0'); X.fill(); }
  rect(x - 1.3 * s, -2.6 * s, 2.6 * s, 2.6 * s); X.fillStyle = col('#4a3a32'); X.fill(); ink(2, PLUM);
  const tw = 3.4 * s, th = 4.2 * s, ty = -h - .5 * s; rect(x - tw / 2, ty - th, tw, th); fillInk(col('#e0b898'), 2.6, PLUM);
  rect(x - tw / 2 - .2 * s, ty - th - .3 * s, tw + .4 * s, .3 * s); fillInk(col('#c8c0b0'), 2.2, PLUM);
  clockFace(x, ty - th * .55, null, 1.15 * s, min);
  rect(x - .9 * s, ty - th - 2.0 * s, 1.8 * s, 1.7 * s); fillInk(col('#9a9aa8'), 2.2, PLUM);
  rect(x - .06 * s, ty - th - 3.6 * s, .12 * s, 1.6 * s); X.fillStyle = col('#3a3440'); X.fill();
  ell(x, ty - th - 3.2 * s, .5 * s, .5 * s); fillInk(col('#c8a040'), 2.2, PLUM);
  if (NIGHT > .3) lightPool(x, ty - th * .55, z, 4 * s, '255,220,140', .35); setLayer(z); }
function plaza(o = {}) { sky(); ridge(1800, '#6a7a9a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#b8b0a8');
  const cols = ['#c87a5a', '#d4a474', '#9a7a8a', '#b88a5a', '#8a9aaa']; setLayer(70);
  for (let i = 0; i < 14; i++) { const x = -60 + i * 9.5; if (Math.abs(x) < 13) continue; const h = 11 + rnd(i) * 4; rect(x - 4.5, -h, 9, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    for (let r = 0; r < 3; r++) for (const wx of [-2.4, 0, 2.4]) { rect(x + wx - .7, -h + 1.5 + r * 3.3, 1.4, 2); X.fillStyle = NIGHT > .3 ? (rnd(i * 9 + r * 3 + wx) > .4 ? '#ffd27a' : '#3a3456') : col('#3a3456'); X.fill(); ink(2, PLUM); } }
  clockHall(0, 34, 1.55, o.min ?? 50);
  lawn(22, '#a8a098', -80, 80); if (o.crowd) bgCrowd(20, o.crowd, 31);
  lawn(8, '#bab2a6', -60, 60); setLayer(5, 0); for (let i = 0; i < 40; i++) { ell(-20 + i + rnd(i) * .5, -.01, .4, .05); X.fillStyle = col('#a49c90'); X.fill(); }
  for (const lx of [-3.4, 3.6]) lamp(lx, 3, NIGHT > .3); }
function salon() { parlor({ wall: '#7a3a4a', wall2: '#6a2e3e' }); setLayer(7.9, 0);
  for (const fx of [-3.2, 3.6]) { rect(fx - .6, -3.2, 1.2, 1.6); X.fillStyle = col('#c89a3a'); X.fill(); ink(2, PLUM); rect(fx - .5, -3.1, 1.0, 1.4); X.fillStyle = col('#5a7a8a'); X.fill(); }
  setLayer(6, 0); X.beginPath(); X.moveTo(0, -6); X.lineTo(0, -3.9); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke(); ell(0, -3.7, .9, .25); fillInk(col('#c89a3a'), 2.4, PLUM);
  for (let i = 0; i < 5; i++) { const cx = -.7 + i * .35; rect(cx - .04, -4.05, .08, .25); X.fillStyle = '#f6f0e0'; X.fill(); ell(cx, -4.12, .04, .07); X.fillStyle = '#ffd040'; X.fill(); }
  lightPool(0, -3.8, 6, 3.2, '255,210,130', .3); }
function vineyard(o = {}) { sky(); ridge(3000, '#8aa0c0', -220, 180, 0.0014, 1.3, .5); ridge(1200, '#9a8a5a', -70, 70, 0.003, 3.1, .3); lawn(500, '#b8a060');
  for (const z of [140, 90, 60, 40, 26, 16, 9]) { setLayer(z); const k = 4 / Math.max(1, z / 12); for (let i = -30; i <= 30; i++) { const x = i * 2.2 + (z % 3) * .7;
      rect(x - .04, -1.4, .08, 1.4); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -1.1, 1.0, .55); X.fillStyle = col(o.winter ? '#8a7a4a' : (i + z) % 2 ? '#4a8a3a' : '#5a9a42'); X.fill(); ink(1.6, PLUM);
      if (z < 50) { if (o.bags) { for (const dx of [-.4, .35]) { rect(x + dx - .13, -.95, .26, .36); X.fillStyle = col('#efe6cf'); X.fill(); ink(1.4, PLUM); } }
        else for (const dx of [-.45, .3]) grapeBunch(x + dx, -.95, null, 1.2, 1); } } lawn(z - .5, z < 20 ? '#a89050' : '#b09858', -200, 200); }
  lawn(5, '#9a8448', -60, 60); }
function home(o = {}) { modernRoom(); setLayer(7.5, 0); rect(-1.9, -2.6, 1.7, 1.15); fillInk(col('#1a1820'), 2.4, PLUM); rect(-1.8, -2.5, 1.5, .95);
  X.fillStyle = o.on ? '#2a3a6a' : '#2a2a30'; X.fill(); if (o.on) { clockFace(-1.05, -2.03, null, .38, o.min ?? 59); } rect(-1.2, -1.45, .3, .15); X.fillStyle = col('#2a2a30'); X.fill();
  rect(-2.2, -1.3, 2.3, .12); fillInk(col('#7a5a3a'), 2, PLUM);
  setLayer(7.9, 0); for (let i = 0; i < 12; i++) { ell(1.0 + i * .28, -3.4 + Math.sin(i) * .1, .08, .08); X.fillStyle = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a'][i % 4]; X.fill(); } }
function stall(x, z, s, txt) { setLayer(z, 0); rect(x - 1.3 * s, -.95 * s, 2.6 * s, .95 * s); fillInk(col('#8a5a32'), 2.6, PLUM);
  for (let i = 0; i < 5; i++) grapeBunch(x - 1.0 * s + i * .5 * s, -1.08 * s, null, 1.3 * s, 1);
  for (const dx of [-1.25, 1.15]) { rect(x + dx * s, -2.6 * s, .1 * s, 1.65 * s); X.fillStyle = col('#5a3a22'); X.fill(); }
  X.beginPath(); X.moveTo(x - 1.5 * s, -2.6 * s); X.lineTo(x + 1.5 * s, -2.6 * s); X.lineTo(x + 1.3 * s, -2.2 * s); X.lineTo(x - 1.3 * s, -2.2 * s); X.closePath(); fillInk(col('#c8282e'), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { rect(x - 1.3 * s + i * .43 * s, -2.6 * s, .22 * s, .4 * s); X.fillStyle = '#f4efe0'; X.fill(); }
  label(x, -2.8 * s, z - .01, -1, txt, .3 * s, '#ffe14d'); }
function monthRing(x, y, z, r, t0, step = .12) { setLayer(z, 0); const ms = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
  for (let i = 0; i < 12; i++) { const k = eob(clamp((T - t0 - i * step) / .25, 0, 1)); if (k <= 0) continue; const a = i / 12 * 2 * PI, gx = x + Math.sin(a) * r, gy = y - Math.cos(a) * r;
    grape(gx, gy, null, .17, '#a8d05a', k); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(ms[i], gx, gy + .035); X.textAlign = 'left'; } }
function strikeCount(x, y, z, t0, t1, n = 12) { if (T < t0) return; const c = Math.min(n, 1 + Math.floor((T - t0) / ((t1 - t0) / n))); setLayer(z, 0); X.font = '800 .42px Poppins'; X.textAlign = 'center'; X.lineJoin = 'round';
  const txt = c + ' / 12'; X.lineWidth = .09; X.strokeStyle = PLUM; X.strokeText(txt, x, y); X.fillStyle = '#ffe14d'; X.fillText(txt, x, y); X.textAlign = 'left'; }
function hearts(x, y, z, t0, n = 6) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < n; i++) { const u = ((T - t0) * .7 + i / n) % 1, hx_ = x + Math.sin(i * 2.3 + u * 4) * .3, hy_ = y - u * 1.2, s = .08 * (1 - u * .4);
    X.save(); X.translate(hx_, hy_); X.scale(s, s); X.beginPath(); X.moveTo(0, .3); X.bezierCurveTo(-1, -.4, -.4, -1, 0, -.4); X.bezierCurveTo(.4, -1, 1, -.4, 0, .3); X.fillStyle = `rgba(255,74,106,${1 - u})`; X.fill(); X.restore(); } }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'plaza') { plaza(o); return; }
  if (w === 'salon') { salon(); return; }
  if (w === 'vine') { vineyard(o); return; }
  if (w === 'home') { home(o); return; }
  if (w === 'street') { street(); return; }
  if (w === 'parlor') { parlor(); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const br = B('rich'), bm = B('mock'), bp = B('press'), bw = B('why'), bse = B('sell'), bb = B('bags'), bru = B('rules'), btv = B('tv'), bpo = B('payoff');
  const tTrau = w('Trauben'), tMund = w('Mund'), tUnd = w('Und'), tReich = w('Reichen'), tAus = w('auszulachen'),
    tEnde = w('Ende', br.s), tReiche = w('Reiche', br.s), tFrank = w('Frankreich'), tChamp = w('Champagner'),
    tAlb = w('albern'), tEine = w('Eine', bm.s), t1882 = w('1882'), tPuerta = w('Puerta'), tUndE = w('Und', tPuerta), tMitt = w('Mitternachtsglocke'), tSpott = w('Spott', bm.s),
    t1890 = w('1890er'), tZeit = w('Zeitungen'), tFam = w('Familien', bp.s), tGlock = w('Glockenschlag'),
    tSpan = w('Spanien'), tWegen = w('Wegen'), t1909 = w('1909'), tAlic = w('Alicante'), tRies = w('riesige'), tViel = w('Viel', bw.s), tVerk = w('Verkaufen'),
    tGlTr = w('Glückstrauben'), tZw = w('Zwölf', bse.s), tMonat = w('Monat'),
    tVina = w('Vinalopó-Tal'), tPap = w('Papiertüten'), tSo = w('So', bb.s), tSil2 = w('Silvester', bb.s),
    tRegel = w('Regel'), t12 = w('12'), tEtwa = w('Etwa'), t3 = w('3'), tSek = w('Sekunden'), tWer = w('Wer', bru.s), tGl1 = w('Glück', bru.s),
    t1962 = w('1962'), tFern = w('Fernsehen'), tUndT = w('Und', btv.s), tTik = w('TikTok'), tManche = w('Manche', btv.s), tTisch = w('Tisch'),
    tSpott2 = w('Spott', bpo.s), tReich2 = w('Reichen', bpo.s), tHeute = w('Heute', bpo.s), tWelt = w('Welt'), tBack = w('Backen'), tTraen = w('Tränen'), tUndN = w('Und', tTraen), tGlE = w('Glück', tTraen);
  KICKS = [[tTrau, 12], [tMund, 14], [tReich, 10], [tAus, 16], [tEnde, 8], [tFrank, 10], [tChamp, 14], [tAlb, 12], [t1882, 12], [tPuerta, 10], [tMitt, 14], [tSpott, 18], [t1890, 10], [tZeit, 12], [tGlock, 12],
    [tSpan, 10], [tWegen, 12], [t1909, 14], [tAlic, 8], [tRies, 12], [tVerk, 18], [tGlTr, 14], [tZw, 12], [tMonat, 10], [tVina, 8], [tPap, 12], [tSil2, 12], [tRegel, 10], [t12, 12], [t3, 14], [tSek, 10], [tGl1, 16],
    [t1962, 12], [tFern, 10], [tTik, 14], [tTisch, 14], [tSpott2, 12], [tReich2, 10], [tWelt, 10], [tBack, 12], [tTraen, 12], [tGlE, 18]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tAus - .05, b: tAus + .7, amp: 1.4 }, { a: tSpott - .05, b: tSpott + .7, amp: 1.8 }, { a: tRies - .05, b: tRies + .8, amp: 1.8 }, { a: tVerk - .05, b: tVerk + .8, amp: 2.2 },
    { a: t3 - .05, b: tSek + .6, amp: 1.6 }, { a: tTisch - .05, b: tTisch + .6, amp: 1.4 }, { a: tGlE - .05, b: tGlE + .7, amp: 1.8 }];
  DANGER = [tSpott, tVerk, t3];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#9aff6a';
  const eatArm = (t, t0) => t > t0 ? (Math.sin((t - t0) * 7) > 0 ? EAT : [-.22, 2.2]) : null;
  const minAt = (t, t0, t1, m0 = 57, m1 = 60) => lerp(m0, m1, clamp((t - t0) / (t1 - t0), 0, 1));
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { fireworks(.2, 5, .3); if (T > tMund) sparkle(.5, -1.7, -2.3, tMund, .4, 7); },
      draw: t => { bgPass({ w: 'plaza', min: minAt(t, 0, tUnd), crowd: 40 }); P(pal, { x: -.7, face: 1, arms: eatArm(t, tTrau), pose: 'hold', item: 'grape', full: t > tMund ? 1 : 0 }); P(fan, { x: .85, face: -1, pose: 'hold2', item: 'bunch2', expr: t > tMund ? 'shock' : 'grin' });
        L1(-1, 'ZWÖLF TRAUBEN', .62); L2(t, tMund, 'IN DEN MUND!', .66, green); } },
    { s: tUnd - .05, e: br.s, light: ROOM, cam: C(tUnd, br.s, -10.1, -9.4, 2), fx: () => { if (T > tAus) flash(tAus, .3, '255,230,160'); },
      draw: t => { bgPass({ w: 'salon' }); table(.9, -2.5, 1.6, '#6a3a2a'); grapeBunch(.7, -.95, -2.52, 1.4, 1); P(richM, { x: .95, face: -1, z: -2.65, pose: 'hold', item: 'flute', expr: t > tAus ? 'shock' : 'smile', hatLift: t > tAus ? .1 : 0 });
        P(pueblo, { x: -.95, face: 1, pose: t > tReich ? 'point' : 'idle', expr: 'grin', jump: t > tAus ? hop(t) : 0 });
        L1(tUnd - .05, 'ANGEFANGEN, UM …', .5); L2(t, tReich, 'REICHE AUSLACHEN!', .5, red); } },
    // rich
    { s: br.s, e: tReiche - .05, light: DUSK, cam: C(br.s, tReiche, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'plaza', min: 20 }); bigCal(0, -2.85, -2.3, .55, 'ENDE 19. JH.', 'MADRID', gk(tEnde - .1), '#c8282e'); for (const [x, fn, s, f] of [[-1.3, pueblo, 931, 1], [1.25, puebla, 933, -1]]) P(fn, { x: x + (t - br.s) * .15 * f, face: f, seed: s, walk: t * 8, expr: 'smile' });
        L1(br.s, 'MADRID', .7); } },
    { s: tReiche - .05, e: bm.s, light: ROOM, cam: C(tReiche, bm.s, -10.1, -9.5, 2), fx: () => { if (T > tChamp) sparkle(0, -2.0, -2.3, tChamp, .5, 9); },
      draw: t => { bgPass({ w: 'salon' }); table(0, -2.45, 1.4, '#6a3a2a'); grapeBunch(-.15, -.95, -2.47, 1.5, 1); grapeBunch(.25, -.95, -2.47, 1.3, 1, '#7a3a8a');
        P(richM, { x: -1.0, face: 1, pose: t > tChamp ? 'wave' : 'hold', item: 'flute', expr: 'grin' }); P(richW, { x: 1.0, face: -1, pose: 'hold', item: 'flute', expr: 'grin' });
        L1(tReiche - .05, 'WIE IN FRANKREICH:', .52); L2(t, tChamp, 'CHAMPAGNER & TRAUBEN', .44, gold); } },
    // mock
    { s: bm.s, e: tEine - .05, light: DAY, cam: C(bm.s, tEine, -10.4, -9.7, -2), fx: () => { if (T > tAlb) bubbleText(.0, -2.7, -2.3, tAlb - .1, 'HAHA!', .8); },
      draw: t => { bgPass({ w: 'street' }); P(pueblo, { x: -1.0, face: 1, pose: t > tAlb ? 'cheer' : 'point', expr: 'grin', jump: t > tAlb ? hop(t) : 0 }); P(puebla, { x: 1.0, face: -1, pose: t > tAlb ? 'cheer' : 'idle', expr: 'grin', jump: t > tAlb ? hop(t + .3) : 0 });
        L1(bm.s, 'DIE EINFACHEN LEUTE', .48); L2(t, tAlb, 'FINDEN DAS ALBERN', .52, gold); } },
    { s: tEine - .05, e: tUndE - .05, light: NITE, cam: C(tEine, tUndE, -10.3, -9.5, 2), fx: () => { },
      draw: t => { bgPass({ w: 'plaza', min: 45, crowd: 30 }); bigCal(0, -2.85, -2.3, .55, '1882', 'EINE VERSION', gk(t1882 - .1), '#8a4ab0');
        for (const [x, fn, s] of [[-1.5, pueblo, 941], [-.85, puebla, 943], [1.3, pueblo, 945]]) P(fn, { x: x + (t > tPuerta - .8 ? (t - tPuerta + .8) * .25 : 0), face: 1, seed: s, walk: t > tPuerta - .8 ? t * 8 : null, pose: 'hold', item: 'bunch', expr: 'grin' });
        L1(tEine - .05, 'EINE VERSION:', .56); L2(t, tPuerta, 'ZUR PUERTA DEL SOL', .5, gold); } },
    { s: tUndE - .05, e: bp.s, light: NITE, cam: C(tUndE, bp.s, -10.2, -9.5, -2), fx: () => { if (T > tMitt) { flash(tMitt + .1, .25); flash(tMitt + .65, .2); } if (T > tSpott) { flash(tSpott, .35, '255,90,70'); } },
      draw: t => { bgPass({ w: 'plaza', min: minAt(t, tUndE, tMitt + .3, 58, 60), crowd: 40 }); clockFace(0, -2.85, -2.3, .5, minAt(t, tUndE, tMitt + .3, 58, 60), 1);
        P(pueblo, { x: -1.0, face: 1, arms: eatArm(t, tMitt), pose: 'hold', item: 'grape', full: t > tMitt + .3 ? 1 : 0, expr: 'grin' }); P(puebla, { x: 1.0, face: -1, arms: eatArm(t, tMitt + .2), pose: 'hold', item: 'grape', full: t > tSpott ? 1 : 0, expr: 'grin', jump: t > tSpott ? hop(t) : 0 });
        L1(tUndE - .05, 'ZUR MITTERNACHTSGLOCKE', .44); L2(t, tSpott, 'AUS SPOTT!', .74, red); } },
    // press
    { s: bp.s, e: tFam - .05, light: DAY, cam: C(bp.s, tFam, -10.4, -9.7, -2), fx: () => { if (T > tZeit) sparkle(.4, -2.6, -2.3, tZeit, .5, 8); },
      draw: t => { bgPass({ w: 'street' }); sheet(.45, -2.75, -2.3, 1.5, 1.0, gk(tZeit - .2), (w_, h_) => { txtC('DIARIO', 0, -h_ / 2 + .2, .16); rect(-.6, -.25, 1.2, .02); X.fillStyle = PLUM; X.fill(); txtC('¡LAS UVAS', 0, -.02, .17, '#c8282e'); txtC('DE LA SUERTE!', 0, .2, .15, '#c8282e'); for (let i = 0; i < 3; i++) { rect(-.6, .3 + i * .055, 1.2 - (i % 2) * .3, .02); X.fillStyle = '#8a7a6a'; X.fill(); } });
        bigCal(-.75, -2.75, -2.31, .42, '1890er', 'JAHRE', gk(t1890 - .1), '#5a6a8a'); P(newsboy, { x: -1.1, face: 1, pose: 'hold2', item: 'paper', expr: 'grin', jump: hop(t) }); P(richW, { x: 1.2, face: -1, pose: 'point', expr: 'smile' });
        L1(bp.s, 'IN DEN 1890ER JAHREN', .46); L2(t, tZeit, 'ZEITUNGEN BERICHTEN', .48, gold); } },
    { s: tFam - .05, e: bw.s, light: ROOM, cam: C(tFam, bw.s, -10.1, -9.5, 2), fx: () => { if (T > tGlock) flash(tGlock, .25, '255,230,160'); },
      draw: t => { bgPass({ w: 'parlor' }); clockFace(.0, -3.0, -2.35, .4, minAt(t, tFam, tGlock, 59, 60), 1); P(richM, { x: -1.15, face: 1, arms: eatArm(t, tGlock), pose: 'hold', item: 'grape', full: t > tGlock + .4 ? 1 : 0, expr: 'grin', c: '#3a4a6a', hat: 'beret' });
        P(richW, { x: 1.15, face: -1, arms: eatArm(t, tGlock + .2), pose: 'hold', item: 'grape', full: t > tGlock + .6 ? 1 : 0, c: '#5a7a4a', hat: 'bun' }); P(newsboy, { x: .1, face: 1, pose: 'hold', item: 'bunch', expr: 'grin', c: '#c8642a' });
        L1(tFam - .05, 'FAMILIEN ESSEN', .54); L2(t, tGlock, 'BEIM GLOCKENSCHLAG', .5, gold); } },
    // why
    { s: bw.s, e: tWegen - .05, light: DUSK, cam: C(bw.s, tWegen, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.0, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'plaza', min: 30 }); P(pueblo, { x: -1.1, face: 1, pose: 'idle', expr: 'worried' }); P(puebla, { x: 1.1, face: -1, pose: 'idle', expr: 'worried' });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tSpan, '… GANZ SPANIEN?', .54, gold); } },
    { s: tWegen - .05, e: tViel - .05, light: WARM, cam: C(tWegen, tViel, -10.1, -9.4, 2), fx: () => { if (T > tRies) { sparkle(0, -2.0, -2.3, tRies, .6, 10); } },
      draw: t => { bgPass({ w: 'vine' }); bigCal(0, -2.85, -2.3, .5, '1909', 'ERNTE', gk(t1909 - .1), '#3d8a5a');
        const pile = clamp((t - tRies + .2) / 1.0, 0, 1); for (let i = 0; i < 10 * pile; i++) grapeBunch(-.15 + ((i % 4) - 1.5) * .3, -.25 - Math.floor(i / 4) * .25, -2.5, 1.5, 1, i % 3 ? '#a8d05a' : '#b8d86a');
        P(winzer, { x: -1.15, face: 1, pose: t > tRies ? 'cheer' : 'hold', item: t > tRies ? null : 'bunch', expr: 'grin', jump: t > tRies ? hop(t) : 0 }); P(winzer, { x: 1.15, face: -1, seed: 951, c: '#8a4a3a', hat: 'straw', pose: t > tRies ? 'cheer' : 'idle', expr: 'grin' });
        L1(tWegen - .05, 'ZU VIELE TRAUBEN!', .54); L2(t, tAlic, 'RUND UM ALICANTE', .52, green); } },
    { s: tViel - .05, e: bse.s, light: WARM, cam: C(tViel, bse.s, -10.3, -9.5, -2), fx: () => { if (T > tVerk) flash(tVerk, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'vine' }); const hh = clamp((t - tViel) / 1.2, 0, 1); for (let c = 0; c < 3; c++) for (let r = 0; r < 1 + Math.round(hh * 3); r++) { crate(-.2 + (c - 1) * .62, -2.45 - r * .01, .5, ''); grapeBunch(-.2 + (c - 1) * .62, -.6 - 0, -2.46, 1.2, r === 0 ? 1 : 0); }
        for (let c = 0; c < 3; c++) for (let r = 1; r < 1 + Math.round(hh * 3); r++) { setLayer(-2.45, 0); rect(-.2 + (c - 1) * .62 - .28, -.55 - r * .55, .56, .55); fillInk(col('#b8844a', 0, 0), 2.4, PLUM); grapeBunch(-.2 + (c - 1) * .62, -.6 - r * .55, null, 1.2, 1); }
        P(winzer, { x: 1.2, face: -1, pose: t > tVerk ? 'shock' : 'point', expr: t > tVerk ? 'shock' : 'worried', hatLift: t > tVerk ? .1 : 0 }); if (t > tVerk) sweat(1.2, -1.85, -2.6, tVerk);
        L1(tViel - .05, 'VIEL ZU VIEL', .62); L2(t, tVerk, 'ZUM VERKAUFEN', .6, red); } },
    // sell
    { s: bse.s, e: tZw - .05, light: DAY, cam: C(bse.s, tZw, -10.4, -9.7, -2), fx: () => { if (T > tGlTr) { sparkle(.4, -2.6, -2.3, tGlTr, .7, 10); flash(tGlTr, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'street' }); stall(.5, -2.4, 1.0, 'GLÜCKSTRAUBEN'); P(winzer, { x: -.3, face: 1, pose: t > tGlTr ? 'wave' : 'point', expr: 'grin', z: -2.7 }); P(puebla, { x: -1.35, face: 1, pose: t > tGlTr ? 'cheer' : 'idle', expr: 'grin', z: -2.65 });
        L1(bse.s, 'ALSO PREISEN SIE AN:', .5); L2(t, tGlTr, 'GLÜCKSTRAUBEN!', .64, green); } },
    { s: tZw - .05, e: bb.s, light: WARM, cam: C(tZw, bb.s, -10.1, -9.5, 2), fx: () => { if (T > tMonat) sparkle(0, -2.8, -2.3, tMonat, .6, 10); },
      draw: t => { bgPass({ w: 'vine' }); monthRing(0, -2.8, -2.3, .78, tZw - .1, .1); P(winzer, { x: -1.2, face: 1, pose: 'point', expr: 'grin' }); P(pueblo, { x: 1.2, face: -1, pose: t > tMonat ? 'cheer' : 'idle', expr: 'grin', jump: t > tMonat ? hop(t) : 0 });
        L1(tZw - .05, 'ZWÖLF STÜCK', .64); L2(t, tMonat, 'EINE PRO MONAT', .6, gold); } },
    // bags
    { s: bb.s, e: tSo - .05, light: DAY, cam: C(bb.s, tSo, -10.4, -9.6, -2), fx: () => { if (T > tPap) sparkle(.6, -1.6, -2.3, tPap, .5, 8); },
      draw: t => { bgPass({ w: 'vine', bags: t > tPap - .3 }); P(winzer, { x: -.6, face: 1, pose: 'hold', item: 'bag', expr: 'grin' }); P(winzer, { x: 1.1, face: -1, seed: 953, c: '#8a4a3a', pose: t > tPap ? 'wave' : 'hold', item: t > tPap ? null : 'bag', expr: 'grin' });
        L1(bb.s, 'IM VINALOPÓ-TAL:', .54); L2(t, tPap, 'TRAUBEN IN PAPIERTÜTEN', .44, gold); } },
    { s: tSo - .05, e: bru.s, light: DUSK, cam: C(tSo, bru.s, -10.1, -9.4, 2), fx: () => { snowfall(60); if (T > tSil2) sparkle(.3, -2.5, -2.3, tSil2, .6, 10); },
      draw: t => { bgPass({ w: 'vine', bags: true, winter: true }); const op = clamp((t - tSil2 + .3) / .4, 0, 1);
        setLayer(-2.4, 0); rect(.33, -2.6, .04, 1.2); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.beginPath(); X.moveTo(-.4, -2.6); X.quadraticCurveTo(.35, -2.75, 1.4, -2.55); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke(); X.save(); X.translate(.35, -1.95); X.rotate(-op * .6); X.beginPath(); X.moveTo(-.32, -.45); X.lineTo(.32, -.45); X.lineTo(.4, .45); X.lineTo(-.4, .45); X.closePath(); X.fillStyle = '#efe6cf'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
        if (op > 0) grapeBunch(.3, -2.05, -2.41, 3.2 * op, 1);
        P(winzer, { x: -1.15, face: 1, pose: t > tSil2 ? 'cheer' : 'point', expr: 'grin', jump: t > tSil2 ? hop(t) : 0 });
        L1(tSo - .05, 'SO HALTEN SIE', .6); L2(t, tSil2, 'BIS SILVESTER!', .62, green); } },
    // rules
    { s: bru.s, e: tEtwa - .05, light: NITE, cam: C(bru.s, tEtwa, -10.4, -9.7, -2), fx: () => { if (T > t12) strikeCount(0, -2.0, -2.3, t12, tEtwa - .1); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 40 }); P(pal, { x: -1.0, face: 1, arms: eatArm(t, t12), pose: 'hold', item: 'grape', full: t > t12 + .5 ? 1 : 0 }); P(fan, { x: 1.0, face: -1, arms: eatArm(t, t12 + .2), pose: 'hold', item: 'grape', full: t > t12 + .7 ? 1 : 0 });
        L1(bru.s, 'DIE REGEL:', .66); L2(t, t12, '1 SCHLAG = 1 TRAUBE', .48, gold); } },
    { s: tEtwa - .05, e: tWer - .05, light: NITE, cam: C(tEtwa, tWer, -10.0, -9.3, 2), fx: () => { if (T > t3) flash(t3, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 40 }); bigCal(.55, -2.8, -2.3, .5, '3 SEK.', 'PRO TRAUBE', gk(t3 - .1), '#c8282e'); P(fan, { x: -.7, face: 1, arms: eatArm(t, tEtwa), pose: 'hold', item: 'grape', full: 1.25, expr: 'shock', lean: Math.sin(T * 14) * 3 }); if (t > t3) sweat(-.7, -1.75, -2.6, t3);
        L1(tEtwa - .05, 'ETWA ALLE', .62); L2(t, t3, '3 SEKUNDEN!', .7, red); } },
    { s: tWer - .05, e: btv.s, light: DARK, cam: C(tWer, btv.s, -10.3, -9.6, -2), fx: () => { fireworks(tWer, 6, .3); if (T > tGl1) confetti(tGl1 - .1, 60); },
      draw: t => { bgPass({ w: 'plaza', min: 1, crowd: 40 }); P(pal, { x: -1.0, face: 1, pose: t > tGl1 ? 'cheer' : 'wave', expr: 'grin', jump: t > tGl1 ? hop(t) : 0 }); P(fan, { x: 1.0, face: -1, pose: 'cheer', expr: 'grin', jump: t > tGl1 ? hop(t + .3) : 0 });
        L1(tWer - .05, 'WER ES SCHAFFT:', .58); L2(t, tGl1, 'EIN JAHR GLÜCK!', .62, green); } },
    // tv
    { s: btv.s, e: tUndT - .05, light: ROOM, cam: C(btv.s, tUndT, -10.4, -9.7, -2), fx: () => { if (T > tFern) sparkle(-1.05, -2.0, -2.3, tFern, .4, 7); },
      draw: t => { bgPass({ w: 'home', on: t > btv.s + .2, min: 59.5 }); bigCal(.75, -2.85, -2.3, .5, '1962', 'SEIT', gk(t1962 - .1), '#3a7ab0'); P(typ, { x: -.15, face: -1, pose: 'point', expr: 'grin' }); P(fan, { x: 1.15, face: -1, pose: 'hold', item: 'bunch', expr: 'grin' });
        L1(btv.s, 'SEIT 1962', .66); L2(t, tFern, 'LIVE IM TV', .62, skyC); } },
    { s: tUndT - .05, e: tManche - .05, light: NITE, cam: C(tUndT, tManche, -10.1, -9.4, 2), fx: () => { if (T > tTik) { hearts(-.65, -1.6, -2.3, tTik, 7); sparkle(-.6, -1.6, -2.3, tTik, .4, 6); } },
      draw: t => { bgPass({ w: 'home', on: true, min: 59.8 }); P(typ, { x: -.75, face: 1, pose: 'hold', item: 'phone', expr: 'grin' }); P(pal, { x: .95, face: -1, pose: t > tTik ? 'cheer' : 'idle', expr: 'grin', jump: t > tTik ? hop(t) : 0 });
        L1(tUndT - .05, 'JETZT AUCH AUF', .56); L2(t, tTik, 'SOCIAL MEDIA!', .62, skyC); } },
    { s: tManche - .05, e: bpo.s, light: NITE, cam: C(tManche, bpo.s, -10.3, -9.6, -2), fx: () => { if (T > tTisch) sparkle(.2, -.5, -2.3, tTisch, .4, 7); },
      draw: t => { bgPass({ w: 'home', on: true, min: 60 }); P(fan, { x: .25, face: 1, z: -2.55, h: 1.0, pose: 'hold', arms: eatArm(t, tTisch), item: 'grape', full: t > tTisch + .3 ? 1 : 0, expr: 'grin' }); table(.2, -2.75, 2.2, '#9a6a42');
        P(typ, { x: -1.35, face: 1, pose: t > tTisch ? 'point' : 'idle', expr: 'grin' }); P(pal, { x: 1.45, face: -1, pose: t > tTisch ? 'cheer' : 'idle', expr: 'grin' });
        L1(tManche - .05, 'MANCHE SOGAR', .62); L2(t, tTisch, 'UNTER DEM TISCH!', .58, gold); }, capY: 1730 },
    // payoff
    { s: bpo.s, e: tHeute - .05, light: ROOM, cam: C(bpo.s, tHeute, -10.4, -9.7, -2), fx: () => { if (T > tReich2) bubbleText(-.9, -2.75, -2.3, tReich2 - .1, 'HAHA!', .8); },
      draw: t => { bgPass({ w: 'salon' }); P(richM, { x: .95, face: -1, pose: 'hold', item: 'flute', expr: t > tReich2 ? 'worried' : 'smile' }); P(pueblo, { x: -.95, face: 1, pose: t > tSpott2 ? 'point' : 'idle', item: null, expr: 'grin', jump: t > tReich2 ? hop(t) : 0 });
        L1(bpo.s, 'BEGANN ALS SPOTT', .56); L2(t, tReich2, 'ÜBER DIE REICHEN', .58, red); } },
    { s: tHeute - .05, e: tUndN - .05, light: DARK, cam: C(tHeute, tUndN, -10.1, -9.4, 2), fx: () => { fireworks(tHeute, 6, .3); },
      draw: t => { bgPass({ w: 'plaza', min: 60, crowd: 50 }); for (const [x, fn, s, f, d] of [[-1.3, pal, 961, 1, 0], [-.4, fan, 963, 1, .2], [.5, typ, 965, -1, .1], [1.35, pueblo, 967, -1, .3]])
          P(fn, { x, face: f, seed: s, arms: t < tBack ? eatArm(t, tHeute + d) : null, pose: t > tBack ? 'idle' : 'hold', item: t < tBack ? 'grape' : null, full: t > tBack - .2 ? 1.15 : (t > tHeute + .6 ? .8 : 0), cry: tTraen, expr: t > tTraen ? 'worried' : 'grin' });
        L1(tHeute - .05, t > tBack - .1 ? 'VOLLE BACKEN …' : 'HEUTE: DIE HALBE WELT', .5); L2(t, tTraen, '… & TRÄNEN IN DEN AUGEN', .4, skyC); } },
    { s: tUndN - .05, e: 9999, light: DARK, cam: C(tUndN, tUndN + 6, -10.3, -9.6, -2), fx: () => { fireworks(tUndN, 7, .3); if (T > tGlE) confetti(tGlE - .1, 80); },
      draw: t => { bgPass({ w: 'plaza', min: 1, crowd: 50 }); for (const [x, fn, s, f] of [[-1.2, pal, 961, 1], [-.35, pueblo, 967, 1], [.5, fan, 963, -1], [1.35, richM, 969, -1]])
          P(fn, { x, face: f, seed: s, pose: t > tGlE ? 'cheer' : 'hold', item: t > tGlE ? null : (fn === richM ? 'flute' : 'bunch'), expr: 'grin', jump: t > tGlE ? hop(t + x) : 0 });
        L1(tUndN - .05, 'UND NENNT DAS …', .58); L2(t, tGlE, 'GLÜCK!', .9, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
