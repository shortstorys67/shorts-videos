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
// Der Stern von Bethlehem: Jesus wurde wohl "vor Christus" geboren – Dionysius, Kepler, Jupiter+Saturn 7 v. Chr., Herodes.
function lighterC(c, d) { const a = hx(c); return [clamp(a[0] + d, 0, 255), clamp(a[1] + d, 0, 255), clamp(a[2] + d, 0, 255)]; }
// ---------- hats (inkl. Bärte/Kragen) ----------
const _hatS = hat;
function beard(hy, HH, hw, c, long = 1) {
  X.beginPath(); X.moveTo(-.16 * hw, hy + .3 * HH); X.quadraticCurveTo(.06 * hw, hy + (.62 + .25 * long) * HH, .3 * hw, hy + .28 * HH);
  X.quadraticCurveTo(.08 * hw, hy + .4 * HH, -.16 * hw, hy + .3 * HH); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
}
function hairCap(top, HH, hw, c) { X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); }
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tonsure') { // Mönch: Haarkranz + Kapuze im Nacken
    X.beginPath(); X.ellipse(0, top + .28 * HH, .5 * hw, .2 * HH, 0, PI * .95, PI * 2.05); X.lineWidth = .09 * hw; X.strokeStyle = col('#5a3a26', 0, 0); X.stroke();
    X.beginPath(); X.ellipse(-.38 * hw, hy + .45 * HH, .3 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#5a3e2a', 0, 0); X.fill(); X.lineWidth = 3 / S; X.strokeStyle = PLUM; X.stroke(); X.restore(); return; }
  if (t === 'kepler') { // dunkles Haar, Spitzbart, weiße Halskrause
    hairCap(top, HH, hw, '#3a2a22'); beard(hy, HH, hw, '#3a2a22', .8);
    X.beginPath(); X.moveTo(.02 * hw, hy + .2 * HH); X.quadraticCurveTo(.1 * hw, hy + .14 * HH, .22 * hw, hy + .2 * HH); X.lineWidth = .05 * hw; X.strokeStyle = col('#3a2a22', 0, 0); X.stroke();
    X.lineWidth = 3 / S; X.strokeStyle = PLUM;
    for (let i = 0; i < 9; i++) { const a = PI * (i / 8); ell(Math.cos(a) * .44 * hw, hy + .58 * HH + Math.sin(a) * .05 * HH, .1 * hw, .09 * HH); X.fillStyle = col('#f4f2ec', 0, 0); X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'hood') { // Hirte: Kopftuch
    X.beginPath(); X.ellipse(0, top + .32 * HH, .56 * hw, .5 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#c8b48a', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .18 * HH, 1.04 * hw, .1 * HH); X.fillStyle = col('#8a3a2a', 0, 0); X.fill(); X.stroke(); beard(hy, HH, hw, '#6a4a32', .5); X.restore(); return; }
  if (t === 'babylon') { // hohe Kappe, schwarzer Bart
    rect(-.4 * hw, top - .45 * HH, .8 * hw, .65 * HH); X.fillStyle = col('#2a4a8a', 0, 0); X.fill(); X.stroke();
    rect(-.4 * hw, top - .1 * HH, .8 * hw, .08 * HH); X.fillStyle = '#e0b040'; X.fill(); beard(hy, HH, hw, '#1e1a22', 1.2); X.restore(); return; }
  if (t === 'king') { // Herodes: Krone + grauer Bart
    hairCap(top, HH, hw, '#8a8a90'); beard(hy, HH, hw, '#9a9aa2', 1);
    X.save(); X.translate(0, top + .05 * HH); X.scale(hw * .9, HH * .8);
    X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath();
    X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.lineWidth = 3 / S / hw; X.stroke(); X.restore(); X.restore(); return; }
  if (t === 'turban') { const c = ['#c83a3a', '#3a6ac8', '#3a9a5a'][Math.abs(Math.round(hw * 1000)) % 3];
    X.beginPath(); X.ellipse(0, top + .1 * HH, .52 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.45 * hw, top + .05 * HH); X.quadraticCurveTo(0, top - .3 * HH, .45 * hw, top + .05 * HH); X.lineWidth = .08 * hw; X.strokeStyle = col('#e0b040', 0, 0); X.stroke();
    ell(0, top - .2 * HH, .07 * hw, .07 * hw); X.fillStyle = '#d42a6a'; X.fill(); X.restore(); return; }
  if (t === 'scholar') { hairCap(top, HH, hw, '#b8b0a8');
    for (const s2 of [-1, 1]) { ell(.08 * hw + s2 * .13 * hw, hy, .1 * hw, .1 * hw); X.lineWidth = 2.6 / S; X.stroke(); } X.restore(); return; }
  X.restore(); return _hatS(t, hy, HH, hw, f, lift);
};
const _itemS = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'staff') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(0, .9); X.lineTo(0, -.8); X.arc(-.14, -.8, .14, 0, PI, true); X.strokeStyle = PLUM; X.lineWidth = .07; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .04; X.stroke(); X.restore(); return; }
  if (t === 'tablet') { X.save(); X.translate(r[0] + .05, r[1] - .15); X.rotate(-.12); rect(-.2, -.26, .4, .5); X.fillStyle = col('#c89a62', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { X.beginPath(); X.moveTo(-.14 + j * .08, -.18 + i * .09); X.lineTo(-.1 + j * .08, -.15 + i * .09); X.lineTo(-.14 + j * .08, -.13 + i * .09); X.strokeStyle = col('#6a4a2a', 0, 0); X.lineWidth = .015; X.stroke(); } X.restore(); return; }
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(.5); X.beginPath(); X.moveTo(0, .05); X.quadraticCurveTo(.12, -.25, .05, -.5); X.quadraticCurveTo(-.05, -.25, 0, .05); X.fillStyle = '#f4f2ec'; X.fill(); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'gift') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .1; rect(cx - .17, cy - .17, .34, .3); X.fillStyle = col('#e0b040', 0, 0); X.fill(); X.stroke(); rect(cx - .03, cy - .17, .06, .3); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'pointer') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .55, r[1] - .45); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .035; X.stroke(); return; }
  return _itemS(t, hands, h, p);
};
// ---------- characters ----------
const monk = (o) => Object.assign({ c: '#6a4a32', hat: 'tonsure', belt: '#d8c08a', shoe: '#3a2a1e', seed: 11, h: 1.72, expr: 'smile' }, o);
const kepler = (o) => Object.assign({ c: '#26242e', hat: 'kepler', belt: null, shoe: '#1a1418', seed: 23, h: 1.8, expr: 'neutral' }, o);
const shepherd = (o) => Object.assign({ c: '#8a7a5a', hat: 'hood', belt: '#5a3a22', shoe: '#4a3428', seed: 35, h: 1.74, expr: 'smile' }, o);
const babylonian = (o) => Object.assign({ c: '#c87a3a', hat: 'babylon', belt: '#e0b040', shoe: '#4a3428', seed: 45, h: 1.78, expr: 'smile' }, o);
const herod = (o) => Object.assign({ c: '#7a2a6a', hat: 'king', belt: '#f0c030', shoe: '#2a1a22', seed: 55, h: 1.8, expr: 'neutral' }, o);
const magus = (o) => Object.assign({ c: '#6a3aa0', hat: 'turban', belt: '#e0b040', shoe: '#3a2a1e', seed: 65, h: 1.78, expr: 'smile' }, o);
const historian = (o) => Object.assign({ c: '#3a6a8a', hat: 'scholar', belt: null, shoe: '#2a2228', seed: 75, h: 1.76, expr: 'smile' }, o);
const kid = (o) => Object.assign({ c: '#d23a3a', hat: 'beanie', belt: null, shoe: '#e8e0d8', seed: 85, h: 1.3, kid: true, expr: 'grin' }, o);

// ---------- Himmel-Objekte ----------
function glow(x, y, z, r, rgb, a) { lightPool(x, y, z, r, rgb, a); }
function planet(x, y, z, r, c, o = {}) { setLayer(z, 0); glow(x, y, z, r * 4, o.rgb || '255,240,200', .55 * (o.g ?? 1)); setLayer(z, 0);
  if (o.ring) { X.beginPath(); X.ellipse(x, y, r * 2.1, r * .55, -.35, PI, 2 * PI); X.strokeStyle = col('#e8d8a8', 0, 0); X.lineWidth = r * .25; X.stroke(); }
  ell(x, y, r, r); const g = X.createRadialGradient(x - r * .4, y - r * .4, r * .1, x, y, r); g.addColorStop(0, col(lighterC(c, 50), 0, 0)); g.addColorStop(1, col(c, 0, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .12; X.stroke();
  if (o.bands) { X.save(); ell(x, y, r, r); X.clip(); for (const by of [-.35, .05, .4]) { rect(x - r, y + by * r, 2 * r, r * .14); X.fillStyle = 'rgba(160,90,50,.45)'; X.fill(); } X.restore(); }
  if (o.ring) { X.beginPath(); X.ellipse(x, y, r * 2.1, r * .55, -.35, 0, PI); X.strokeStyle = col('#e8d8a8', 0, 0); X.lineWidth = r * .25; X.stroke(); }
  if (o.label) { X.font = `800 ${r * 1.1}px Poppins`; X.textAlign = 'center'; X.lineWidth = r * .25; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(o.label, x, y + r * 2.6); X.fillStyle = '#ffffff'; X.fillText(o.label, x, y + r * 2.6); X.textAlign = 'left'; } }
function star(x, y, z, r, k = 1, c = '#fff4c0') { if (k <= 0) return; setLayer(z, 0); glow(x, y, z, r * 5 * k, '255,240,180', .7); setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(Math.sin(T * .7) * .05); X.scale(k, k);
  for (let j = 0; j < 4; j++) { X.rotate(PI / 4); X.beginPath(); X.moveTo(-r * (j % 2 ? 2.2 : 3.6), 0); X.lineTo(0, -r * .12); X.lineTo(r * (j % 2 ? 2.2 : 3.6), 0); X.lineTo(0, r * .12); X.closePath(); X.fillStyle = 'rgba(255,248,210,.8)'; X.fill(); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r; X.lineTo(Math.cos(j * PI / 5 - PI / 2) * rr, Math.sin(j * PI / 5 - PI / 2) * rr); } X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .1; X.stroke(); X.restore(); }
function comet(t0, z, x0 = 2.6, y0 = -5.4, x1 = -2.6, y1 = -3.2, d = 1.6) { const u = (T - t0) / d; if (u < 0 || u > 1) return; const x = lerp(x0, x1, u), y = lerp(y0, y1, u); setLayer(z, 0);
  const g = X.createLinearGradient(x, y, x + (x0 - x1) * .35, y + (y0 - y1) * .35); g.addColorStop(0, 'rgba(200,240,255,.9)'); g.addColorStop(1, 'rgba(200,240,255,0)');
  X.beginPath(); X.moveTo(x, y - .06); X.lineTo(x + (x0 - x1) * .35, y + (y0 - y1) * .35); X.lineTo(x, y + .06); X.closePath(); X.fillStyle = g; X.fill(); ell(x, y, .08, .08); X.fillStyle = '#ffffff'; X.fill(); }
function pisces(z, k) { if (k <= 0) return; setLayer(z, 0); const P = [[-1.5, -4.0], [-1.1, -3.7], [-.6, -3.5], [-.1, -3.25], [.4, -3.05], [.9, -3.0], [1.3, -3.25], [1.5, -3.6], [1.25, -3.85], [.95, -3.6]];
  const n = Math.max(2, Math.ceil(P.length * k)); X.beginPath(); X.moveTo(...P[0]); for (let i = 1; i < n; i++) X.lineTo(...P[i]); X.strokeStyle = 'rgba(180,210,255,.7)'; X.lineWidth = .025; X.setLineDash([.06, .05]); X.stroke(); X.setLineDash([]);
  for (let i = 0; i < n; i++) { ell(P[i][0], P[i][1], .035, .035); X.fillStyle = '#ffffff'; X.fill(); } }
// ---------- Props ----------
function manger(x, z, s, glowA = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .5, 0); X.lineTo(sd * .2, -.5); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = col('#8a5a32', 0, 0); X.lineWidth = .05; X.stroke(); }
  X.beginPath(); X.moveTo(-.55, -.62); X.lineTo(.55, -.62); X.lineTo(.4, -.35); X.lineTo(-.4, -.35); X.closePath(); X.fillStyle = col('#9a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  for (let i = 0; i < 12; i++) { X.beginPath(); const hx_ = -.5 + i * .09; X.moveTo(hx_, -.6); X.lineTo(hx_ + (rnd(i) - .5) * .2, -.78 - rnd(i * 3) * .1); X.strokeStyle = col('#f0d070', 0, 0); X.lineWidth = .03; X.stroke(); }
  X.restore(); if (glowA > 0) { glow(x, -.8 * s, z, 1.6 * s, '255,220,140', .6 * glowA); } }
function stable(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-2.2, -2.4, 4.4, 2.4); X.fillStyle = col('#2a1a14'); X.fill(); ink(2.4, PLUM);
  for (const px of [-2.1, 2.1]) { rect(px - .12, -2.6, .24, 2.6); fillInk(col('#7a5232'), 2.2, PLUM); }
  X.beginPath(); X.moveTo(-2.7, -2.3); X.lineTo(0, -3.5); X.lineTo(2.7, -2.3); X.lineTo(2.5, -2.0); X.lineTo(0, -3.1); X.lineTo(-2.5, -2.0); X.closePath(); fillInk(col('#c8a050'), 2.4, PLUM);
  X.restore(); }
function flatHouse(x, z, w, h, c) { setLayer(z); rect(x - w / 2, -h, w, h); fillInk(col(c), 2.2, PLUM); rect(x - w / 2 - .1, -h - .15, w + .2, .15); fillInk(col(lighterC(c, -20)), 2, PLUM);
  rect(x - w * .15, -h * .55, w * .3, h * .55); X.fillStyle = col('#3a2a22'); X.fill(); rect(x + w * .22, -h * .8, w * .16, h * .16); X.fillStyle = NIGHT > .4 ? '#ffd27a' : col('#3a2a22'); X.fill(); }
function cypress(x, z, s) { setLayer(z); X.beginPath(); X.ellipse(x, -2.2 * s, .45 * s, 2.3 * s, 0, 0, 2 * PI); fillInk(col('#2a4a2a'), 2, PLUM); }
function palm(x, z, s) { setLayer(z); X.lineCap = 'round'; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .6 * s, -3 * s, x + .3 * s, -6 * s); X.strokeStyle = PLUM; lw(14); X.stroke(); X.strokeStyle = col('#8a6a4a'); lw(9); X.stroke();
  const tx = x + .3 * s, ty = -6 * s; for (let k = 0; k < 7; k++) { const a = -PI + k * PI / 6 + Math.sin(T * 1.5 + k) * .05, ex = tx + Math.cos(a) * 2.2 * s, ey = ty + Math.sin(a) * 1.0 * s + 1.0 * s * Math.abs(Math.cos(a));
    X.beginPath(); X.moveTo(tx, ty); X.quadraticCurveTo((tx + ex) / 2, ty - .9 * s, ex, ey); X.quadraticCurveTo((tx + ex) / 2, ty - .3 * s, tx, ty); X.fillStyle = col(k % 2 ? '#2f7a3a' : '#3a8a44'); X.fill(); ink(2, PLUM); } }
function temple(x, z, s, c = '#e8dcc0') { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-3, -.4, 6, .4); fillInk(col(lighterC(c, -25)), 2, PLUM); for (let i = 0; i < 6; i++) { rect(-2.6 + i * 1.02, -3.4, .4, 3.0); fillInk(col(c), 2, PLUM); }
  rect(-3, -3.8, 6, .45); fillInk(col(c), 2, PLUM); X.beginPath(); X.moveTo(-3.1, -3.8); X.lineTo(0, -5); X.lineTo(3.1, -3.8); X.closePath(); fillInk(col(lighterC(c, -10)), 2, PLUM); X.restore(); }
function dome(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); rect(-2.5, -2.6, 5, 2.6); fillInk(col('#d8b890'), 2, PLUM);
  for (let i = 0; i < 4; i++) { X.beginPath(); X.arc(-1.8 + i * 1.2, -1.2, .35, PI, 2 * PI); X.lineTo(-1.45 + i * 1.2, 0); X.lineTo(-2.15 + i * 1.2, 0); X.closePath(); X.fillStyle = col('#5a4030'); X.fill(); }
  X.beginPath(); X.arc(0, -2.6, 1.8, PI, 2 * PI); X.closePath(); fillInk(col('#b8a080'), 2, PLUM); X.restore(); }
function ziggurat(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); const cs = ['#c8a066', '#d4ae74', '#deba82', '#e8c690'];
  for (let i = 0; i < 4; i++) { const w = 8 - i * 1.8, y0 = -i * 1.4; rect(-w / 2, y0 - 1.4, w, 1.4); fillInk(col(cs[i]), 2.2, PLUM); }
  rect(-.3, -5.6, .6, 5.6); X.fillStyle = col('#b08a56'); X.fill(); X.restore(); }
function palace(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s); rect(-5, -4.2, 10, 4.2); fillInk(col('#e6d6b0'), 2.4, PLUM);
  for (let i = 0; i < 7; i++) { rect(-4.3 + i * 1.43, -3.6, .45, 3.6); fillInk(col('#f4ead0'), 2, PLUM); }
  rect(-5.3, -4.7, 10.6, .55); fillInk(col('#c8a060'), 2.2, PLUM); for (let i = 0; i < 12; i++) { rect(-5.2 + i * .9, -5.1, .5, .4); fillInk(col('#c8a060'), 2, PLUM); }
  X.restore(); }
function throne(x, z) { setLayer(z, 0); rect(x - .55, -2.3, 1.1, 2.3); fillInk(col('#c8282e', 0, 0), 2.6, PLUM); rect(x - .7, -1.0, 1.4, .2); fillInk(col('#f0c030', 0, 0), 2.6, PLUM);
  ell(x, -2.3, .55, .25); X.fillStyle = col('#f0c030', 0, 0); X.fill(); ink(2.6, PLUM); }
function candle(x, y, z, s = 1) { setLayer(z, 0); rect(x - .05 * s, y - .35 * s, .1 * s, .35 * s); X.fillStyle = '#f4ecd8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const fl = 1 + Math.sin(T * 13 + x) * .12; X.beginPath(); X.ellipse(x, y - .42 * s, .04 * s, .08 * s * fl, 0, 0, 2 * PI); X.fillStyle = '#ffd24a'; X.fill(); glow(x, y - .42 * s, z, .9 * s, '255,200,110', .5); }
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
function timeline(z, t0, hl) { setLayer(z, 0); const k = sst((T - t0) / .6); const x0 = -1.5, x1 = 1.5;
  rect(x0, -3.2, (x1 - x0) * k, .08); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  const yrs = [-8, -7, -6, -5, -4, -3, -2, -1, 1, 2], px = i => x0 + (x1 - x0) * i / 9;
  if (hl > 0) { rect(px(2) - .1, -3.5, (px(4) - px(2) + .2) * hl, .7); X.fillStyle = 'rgba(255,225,77,.55)'; X.fill(); }
  X.font = '800 .13px Poppins'; X.textAlign = 'center';
  yrs.forEach((y, i) => { if (i / 9 > k) return; rect(px(i) - .012, -3.28, .024, .24); X.fillStyle = PLUM; X.fill(); X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText(String(Math.abs(y)), px(i), -2.88); X.fillStyle = y < 0 ? '#ffe14d' : '#8ad8ff'; X.fillText(String(Math.abs(y)), px(i), -2.88); });
  X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText('v. Chr.', -.5, -2.62); X.fillStyle = '#ffe14d'; X.fillText('v. Chr.', -.5, -2.62); X.strokeText('n. Chr.', 1.2, -2.62); X.fillStyle = '#8ad8ff'; X.fillText('n. Chr.', 1.2, -2.62);
  X.textAlign = 'left'; }

// ---------- Welten ----------
function hills(o = {}) { sky(); ridge(3000, '#4a5a7a', -200, 160, 0.0012, 3.1, .45); ridge(900, '#6a6a5a', -50, 50, 0.003, 1.3, .3); lawn(400, '#8a7a5a');
  for (let i = 0; i < 9; i++) flatHouse(-40 + i * 10 + rnd(i) * 4, 120 + rnd(i * 3) * 40, 4 + rnd(i) * 2, 3 + rnd(i * 5) * 2, ['#d8c098', '#c8b088', '#e0cca4'][i % 3]);
  lawn(60, '#9a8a62'); for (let i = 0; i < 5; i++) palm(-22 + i * 11 + rnd(i) * 3, 40 + rnd(i * 2) * 10, 1.2);
  if (o.stable) stable(o.sx ?? 1.6, o.sz ?? 6, 1.1);
  lawn(4, '#a8946a', -60, 60); }
function rome(o = {}) { sky(); ridge(2400, '#7a8a9a', -120, 120, 0.0016, 2.1, .4); lawn(500, '#b8a878');
  dome(-14, 90, 3); temple(16, 70, 2.2); for (let i = 0; i < 8; i++) cypress(-28 + i * 8 + rnd(i) * 3, 40 + rnd(i) * 8, 1.4);
  lawn(30, '#c8b88a'); temple(-5, 22, 1.1, '#f0e4c8'); for (const x of [-9, 7, 10]) cypress(x, 14, 1.1); lawn(10, '#d2c29a', -60, 60);
  setLayer(9, 0); for (let i = -10; i < 10; i++) { X.beginPath(); X.moveTo(i * 1.2, 0); X.lineTo(i * 1.2 + .1, 3); X.strokeStyle = col('#b8a880'); lw(2); X.stroke(); } }
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a7a6a'); X.fill();
  for (let r = 0; r < 18; r++) for (let c = -12; c < 12; c++) { rect(c * 1.6 + (r % 2) * .8, -r * .8 - .8, 1.6, .8); X.strokeStyle = col(lighterC(o.wall || '#8a7a6a', -22)); lw(2); X.stroke(); }
  // Bogenfenster
  const wx = o.wx ?? 2.6; X.beginPath(); X.moveTo(wx - .9, -2.0); X.lineTo(wx - .9, -4.2); X.arc(wx, -4.2, .9, PI, 2 * PI); X.lineTo(wx + .9, -2.0); X.closePath(); X.fillStyle = col(NIGHT > .4 ? '#1a2458' : '#e8c890'); X.fill(); ink(3, PLUM);
  if (NIGHT > .4) for (let i = 0; i < 8; i++) { ell(wx - .7 + rnd(i) * 1.4, -2.3 - rnd(i * 3) * 2.4, .03, .03); X.fillStyle = '#fff8d0'; X.fill(); }
  lawn(8, '#5a4a3a', -40, 40); for (const z of [6, 4, 2, 0, -2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#4a3a2c'); lw(2); X.stroke(); } }
function nightTown(o = {}) { village(); }
function babylon(o = {}) { sky(); ridge(2400, '#a88a6a', -80, 80, 0.0016, 2.1, .4); lawn(500, '#d8b880'); ziggurat(-4, 120, 7); for (let i = 0; i < 7; i++) palm(-30 + i * 10 + rnd(i) * 4, 45 + rnd(i) * 10, 1.3);
  lawn(30, '#e0c48c'); for (let i = 0; i < 5; i++) flatHouse(-12 + i * 6 + rnd(i) * 2, 20 + rnd(i) * 4, 3, 2.4, '#d8b480'); lawn(10, '#e6cc96', -60, 60); }
function palaceW(o = {}) { sky(); ridge(2400, '#9a8a7a', -80, 80, 0.0016, 2.1, .4); lawn(500, '#c8b080'); palace(0, 26, 1.6); for (const x of [-11, 11]) palm(x, 22, 1.2); lawn(12, '#b8343a', -1.6, 1.6); lawn(10, '#d8c49a', -60, 60);
  setLayer(9.9, 0); rect(-1.6, 0, 3.2, 3); X.fillStyle = col('#b8343a'); X.fill(); }
function desert(o = {}) { sky(); ridge(2600, '#3a3a5a', -120, 100, 0.0014, 4.1, .4); lawn(500, '#6a5a6a'); for (let i = 0; i < 5; i++) flatHouse(10 + i * 9, 300, 6, 4, '#8a7a8a');
  ridge(120, '#8a7a72', -6, 6, 0.02, 1.7, .1); lawn(60, '#9a8a7a'); lawn(10, '#a89884', -60, 60); }
function farWorld(o = {}) { if (o.rome) return rome(o); if (o.room) return stoneRoom(o); if (o.town) return nightTown(o); if (o.babylon) return babylon(o); if (o.palace) return palaceW(o); if (o.desert) return desert(o); if (o.modern) return modernRoom(o); return hills(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bmo = B('monk'), bke = B('kepler'), bno = B('nova'), bwh = B('why'), bca = B('calc'), bta = B('tablet'), bhe = B('herod'), ber = B('error'), bst = B('star'), bpa = B('payoff');
  const tVor = w('vor'), tChr = w('Christus'), tGeb = w('geboren'), tSchuld = w('Schuld'), tRechen = w('Rechenfehler'), t1500 = w('fünfzehnhundert'), tAlt = w('alt'),
    tUm = w('Um'), t525 = w('525'), tZaehlt = w('zählt'), tMoench = w('Mönch'), tRom = w('Rom'), tNeu = w('neu'), tAb = w('ab'), tGeburt = w('Geburt'), tSo = w('So'), tKal = w('Kalender'),
    tDez = w('Dezember', bke.s), t1603 = w('1603'), tKurz = w('kurz'), tSonnen = w('Sonnenaufgang'), tBlickt = w('blickt'), tAstro = w('Astronom'), tKepler = w('Kepler'), tHimmel = w('Himmel'), tJup = w('Jupiter', bke.s), tSat = w('Saturn', bke.s), tNah = w('nah'), tBei = w('beieinander'),
    tHerbst = w('Herbst'), t1604 = w('1604'), tMars = w('Mars'), tUnd = w('Und', bno.s), tPloetz = w('plötzlich'), tNeuer = w('neuer'), tStern = w('Stern', bno.s),
    tWeisst = w('Weißt'), tLos = w('loslässt'), tEr = w('Er', bwh.s), tTreffen = w('Treffen'), tJesus = w('Jesus', bwh.s), tUndR = w('Und', bwh.s + 3), tRechnet = w('rechnet'), tZur = w('zurück'),
    tErg = w('Ergebnis'), t7 = w('7'), tTrafen = w('trafen'), tDrei = w('dreimal'), tIm = w('im', bca.s), tFische = w('Fische'), tMai = w('Mai'), tDezC = w('Dezember', bca.s),
    tBaby = w('Babylon'), tBeg = w('Begegnung'), tTon = w('Tontafeln'), tFest = w('festgehalten'),
    tPasst = w('passt'), tMatt = w('Matthäus'), tKoenig = w('König'), tHer1 = w('Herodes', bhe.s), tDoch = w('Doch', bhe.s), tStarb = w('starb'), t4 = w('4', bhe.s),
    tMoench2 = w('Mönch', ber.s), tMehr = w('mehrere'), tVerr = w('verrechnet'), tDie = w('Die', ber.s), tHist = w('Historiker'), t6 = w('6', ber.s), t4b = w('4', ber.s + 3),
    tWar = w('War'), tBeth = w('Bethlehem'), tJupS = w('Jupiter', bst.s), tBew = w('Bewiesen'), tNicht = w('nicht', bst.s + 2), tKomet = w('Komet'), tKand = w('Kandidat'),
    tSicher = w('Sicher'), tEhrlich = w('Ehrlich'), t2026 = w('2026'), tSondern = w('sondern'), tMind = w('mindestens'), t2030 = w('2030');
  window.TT = { tChr, tRechen, t525, tKal, t1603, tJup, tStern, tRechnet, t7, tDrei, tTon, tStarb, tVerr, t6, tBew, tKomet, t2030 };
  KICKS = [{ t: tVor, a: 8 }, { t: tChr, a: 12 }, { t: tRechen, a: 11 }, { t: t1500, a: 7 }, { t: t525, a: 8 }, { t: tMoench, a: 6 }, { t: tRom, a: 6 }, { t: tGeburt, a: 8 }, { t: tKal, a: 9 },
    { t: t1603, a: 8 }, { t: tSonnen, a: 6 }, { t: tKepler, a: 8 }, { t: tJup, a: 6 }, { t: tSat, a: 6 }, { t: tNah, a: 8 }, { t: t1604, a: 7 }, { t: tMars, a: 8 }, { t: tNeuer, a: 10 }, { t: tStern, a: 12 },
    { t: tLos, a: 6 }, { t: tTreffen, a: 7 }, { t: tJesus, a: 7 }, { t: tRechnet, a: 8 }, { t: tErg, a: 7 }, { t: t7, a: 12 }, { t: tDrei, a: 10 }, { t: tFische, a: 7 }, { t: tMai, a: 5 },
    { t: tBaby, a: 7 }, { t: tTon, a: 9 }, { t: tMatt, a: 6 }, { t: tHer1, a: 8 }, { t: tStarb, a: 11 }, { t: t4, a: 10 }, { t: tVerr, a: 12 }, { t: tHist, a: 6 }, { t: t6, a: 8 }, { t: t4b, a: 8 },
    { t: tBeth, a: 7 }, { t: tBew, a: 8 }, { t: tNicht, a: 9 }, { t: tKomet, a: 9 }, { t: t2026, a: 9 }, { t: tMind, a: 7 }, { t: t2030, a: 14 }];
  TREMORS = [{ a: tChr - .1, b: tGeb + .6, amp: 1.8 }, { a: tRechen - .1, b: tRechen + .8, amp: 1.6 }, { a: tNeuer - .2, b: tStern + 1.0, amp: 2.2 }, { a: t7 - .1, b: t7 + .9, amp: 1.8 },
    { a: tStarb - .1, b: tStarb + .8, amp: 1.6 }, { a: tVerr - .1, b: tVerr + .9, amp: 2.0 }, { a: t2030 - .1, b: t2030 + 1.1, amp: 2.2 }];
  DANGER = [tRechen, tStarb, tVerr];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), a = a > -10.3 ? a - .4 : a, t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .15 }), GOLDL = () => ({ gold: .7 }), NIGHTL = () => ({ night: .8, gold: .05 }), DAWN = () => ({ night: .5, gold: .5 }), CANDLE = () => ({ night: .55, gold: .45 }), WARM = () => ({ gold: .35 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => person(f(Object.assign({ z: -2.55 }, o)));
  const pair = (t, k, x = 0, y = -3.2, sep = .9, z = -2.25, lab = true) => { planet(x - sep / 2, y, z, .17, '#e8c49a', { bands: true, label: lab && sep > .75 ? 'JUPITER' : '', rgb: '255,230,190' }); planet(x + sep / 2, y + .05, z, .13, '#e0cc8a', { ring: true, label: lab && sep > .75 ? 'SATURN' : '', rgb: '255,240,190' }); };
  SHOTS = [
    // H1 Krippe + Stern: "vor Christus geboren"
    { s: 0, e: tSchuld - .05, light: NIGHTL, cam: C(0, tSchuld, -9.8, -9.2, -2), fx: () => sparkle(0, -3.6, -2.2, tChr, .5, 8),
      draw: t => { bgPass({ stable: true, sx: .2, sz: 4 }); star(.25, -4.0, -2.2, .2, 1); manger(.35, -2.35, 1, 1);
        P(shepherd, { x: -1.2, face: 1, pose: 'hold', item: 'staff', expr: t > tChr ? 'shock' : 'smile' });
        L1(.1, 'JESUS WURDE…', .52); L2(t, tVor, 'VOR CHRISTUS GEBOREN?!', .42, '#ff8a6a'); } },
    // H2 Rechenfehler
    { s: tSchuld - .05, e: bmo.s, light: CANDLE, cam: C(tSchuld, bmo.s, -10.2, -9.4, 2), fx: () => cross(.55, -2.95, -2.2, .3, sst((T - tRechen - .1) / .4)),
      draw: t => { bgPass({ room: true, wall: '#7a6a5a' }); deskT(.6, -2.3, 1.8); candle(1.3, -.85, -2.3, 1);
        sheet(.55, -2.95, -2.24, 1.3, .8, gk(tSchuld), (w, h) => { txtC('I + I = III', 0, -.1, .2); txtC('DXXV…', 0, .2, .16, '#6a3a2a'); });
        P(monk, { x: -.8, face: 1, pose: t > tRechen ? 'shock' : 'hold', item: 'quill', expr: t > tRechen ? 'shock' : 'smile' });
        L1(tSchuld, 'SCHULD:', .54); L2(t, tRechen, 'EIN RECHENFEHLER!', .48, '#ff5a4a'); if (t > t1500 - .1) label(0, -3.75, -2.15, t1500, 'FAST 1500 JAHRE ALT', .28, '#ffffff'); } },
    // M1 Rom um 525
    { s: bmo.s, e: tZaehlt - .05, light: GOLDL, cam: C(bmo.s, tZaehlt, -10.4, -9.6, -2, -.3, .2), fx: () => {},
      draw: t => { bgPass({ rome: true }); P(monk, { x: -.6 + (t - bmo.s) * .3, face: 1, walk: t * 7, expr: 'smile' });
        L1(tUm, 'ROM, UM DAS JAHR', .48); L2(t, t525, '525', .6, '#ffe14d'); } },
    // M2 zählt die Jahre neu: ab Christi Geburt
    { s: tZaehlt - .05, e: tSo - .05, light: CANDLE, cam: C(tZaehlt, tSo, -9.9, -9.3, 2), fx: () => sparkle(.6, -2.95, -2.2, tGeburt, .4, 7),
      draw: t => { bgPass({ room: true, wall: '#8a7a64' }); deskT(.6, -2.3, 1.8); candle(1.35, -.85, -2.3, 1);
        sheet(.55, -2.95, -2.24, 1.3, .8, gk(tZaehlt), (w, h) => { txtC('ANNO DOMINI', 0, -.12, .15); if (T > tAb) txtC('JAHR 1', 0, .2, .24, '#c8282e'); });
        P(monk, { x: -.75, face: 1, pose: 'hold', item: 'quill', expr: 'grin' });
        L1(tZaehlt, 'EIN MÖNCH ZÄHLT NEU:', .44); L2(t, tAb, 'AB CHRISTI GEBURT', .46); } },
    // M3 unser Kalender
    { s: tSo - .05, e: bke.s, light: WARM, cam: C(tSo, bke.s, -10.2, -9.6, -2), fx: () => sparkle(0, -3.0, -2.2, tKal, .6, 9),
      draw: t => { bgPass({ modern: true }); xmasTree(1.6, -1.2, .9); wallCal(-.1, -3.0, -2.25, 1.3, '1', 'JAHR', gk(tSo - .05));
        P(kid, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin' }); P(monk, { x: 1.0, face: -1, pose: 'wave', expr: 'grin' });
        L1(tSo, 'SO ENTSTEHT', .5); L2(t, tKal, 'UNSER KALENDER', .5, '#7aff8a'); } },
    // K1 Dezember 1603, vor Sonnenaufgang
    { s: bke.s, e: tBlickt - .05, light: DAWN, cam: C(bke.s, tBlickt, -10.6, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ town: true }); pair(t, 1, .2, -3.4, 1.0, -2.25, false); P(kepler, { x: -.9, face: 1, walk: t < tKurz ? t * 7 : null, x: -1.0 + Math.min(t - bke.s, 1.5) * .25, expr: 'neutral' });
        L1(tDez, 'DEZEMBER', .52); L2(t, t1603, '1603', .6); if (t > tSonnen - .1) label(0, -3.6, -2.15, tSonnen, 'KURZ VOR SONNENAUFGANG', .26, '#ffffff'); } },
    // K2 Johannes Kepler
    { s: tBlickt - .05, e: tJup - .05, light: DAWN, cam: C(tBlickt, tJup, -9.7, -9.2, -2, .2, .3), fx: () => sparkle(-.2, -3.3, -2.2, tKepler, .4, 6),
      draw: t => { bgPass({ town: true }); pair(t, 1, .9, -3.6, .7, -2.25, false); P(kepler, { x: -.2, face: 1, pose: 'point', expr: 'smile' });
        L1(tBlickt, 'ASTRONOM', .52); L2(t, tJohan = tKepler - .4, 'JOHANNES KEPLER', .5, '#8ad8ff'); } },
    // K3 Jupiter & Saturn nah beieinander
    { s: tJup - .05, e: bno.s, light: NIGHTL, cam: C(tJup, bno.s, -10.0, -9.4, 2), fx: () => sparkle(0, -3.2, -2.2, tNah, .5, 8),
      draw: t => { bgPass({ town: true }); const sep = lerp(1.6, .55, sst((t - tJup) / (tNah - tJup + .3))); pair(t, 1, 0, -3.2, sep);
        P(kepler, { x: -.95, face: 1, pose: 'point', expr: t > tNah ? 'shock' : 'smile' });
        L1(tJup, 'JUPITER + SATURN', .48); L2(t, tNah, 'GANZ NAH!', .62); } },
    // N1 Herbst 1604: Mars kommt dazu
    { s: bno.s, e: tUnd - .05, light: NIGHTL, cam: C(bno.s, tUnd, -9.8, -9.3, -2), fx: () => {},
      draw: t => { bgPass({ town: true }); pair(t, 1, -.3, -3.2, .55, -2.25, false); const mx = lerp(1.6, .55, sst((t - bno.s) / (tMars - bno.s + .4)));
        planet(mx, -3.0, -2.25, .1, '#d0482a', { label: 'MARS', rgb: '255,120,90' }); P(kepler, { x: -.95, face: 1, pose: 'point', expr: 'smile' });
        L1(tHerbst, 'HERBST 1604', .52); L2(t, tMars, 'MARS KOMMT DAZU', .5, '#ff8a6a'); } },
    // N2 neuer Stern
    { s: tUnd - .05, e: bwh.s, light: NIGHTL, cam: C(tUnd, bwh.s, -10.3, -9.4, 2), fx: () => { flash(tNeuer, .55, '255,250,220'); },
      draw: t => { bgPass({ town: true }); pair(t, 1, -.5, -3.2, .55, -2.25, false); planet(.2, -3.05, -2.25, .1, '#d0482a', { rgb: '255,120,90' });
        star(.9, -3.7, -2.2, .2, gk(tNeuer - .15) * (1 + .1 * Math.sin(T * 9))); P(kepler, { x: -.95, face: 1, pose: t > tNeuer ? 'shock' : 'point', expr: t > tNeuer - .1 ? 'shock' : 'smile' });
        L1(tUnd, 'UND PLÖTZLICH:', .52); L2(t, tNeuer, 'EIN NEUER STERN!', .52); } },
    // W1 Weißt du, warum…
    { s: bwh.s, e: tEr - .05, light: CANDLE, cam: C(bwh.s, tEr, -9.9, -9.3, -2), fx: () => qmarks(-.3, -3.6, -2.3, tLos - .2, 3, .3),
      draw: t => { bgPass({ room: true, wall: '#6a5a6a' }); deskT(.8, -2.3, 1.6); candle(1.4, -.85, -2.3, 1); P(kepler, { x: -.4, face: 1, pose: 'idle', expr: 'worried' });
        L1(tWeisst, 'WEISST DU, WARUM…?', .46); } },
    // W2 Gab es so ein Treffen auch bei Jesus?
    { s: tEr - .05, e: tUndR - .05, light: CANDLE, cam: C(tEr, tUndR, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ room: true, wall: '#6a5a6a' }); deskT(1.0, -2.3, 1.6); candle(1.5, -.85, -2.3, 1); P(kepler, { x: -.6, face: 1, pose: 'point', expr: 'neutral' });
        thought(.55, -3.35, -2.22, tEr + .1, 1.25, () => {}); if (T > tTreffen - .2) { planet(.3, -3.37, -2.21, .12, '#e8c49a', { bands: true }); planet(.65, -3.35, -2.21, .1, '#e0cc8a', { ring: true }); } if (T > tJesus - .1) star(.98, -3.45, -2.21, .09);
        L1(tEr, 'GAB ES DAS AUCH,', .48); L2(t, tJesus - .1, 'ALS JESUS KAM?', .54); } },
    // W3 er rechnet zurück
    { s: tUndR - .05, e: bca.s, light: CANDLE, cam: C(tUndR, bca.s, -9.8, -9.3, -2), fx: () => {},
      draw: t => { bgPass({ room: true, wall: '#6a5a6a' }); deskT(.6, -2.3, 1.8); candle(1.35, -.85, -2.3, 1);
        const u = sst((t - tRechnet) / 1.0), yr = Math.round(lerp(1603, -7, u));
        sheet(.55, -3.0, -2.24, 1.3, .8, gk(tUndR), (w, h) => { txtC(yr > 0 ? yr + ' n. Chr.' : (-yr) + ' v. Chr.', 0, .08, .19, yr > 0 ? PLUM : '#c8282e'); });
        P(kepler, { x: -.75, face: 1, pose: 'hold', item: 'quill', expr: 'grin' });
        L1(tUndR, 'UND ER RECHNET', .5); L2(t, tZur, 'ZURÜCK!', .7); } },
    // C1 Ergebnis: 7 v. Chr.
    { s: bca.s, e: tTrafen - .05, light: NIGHTL, cam: C(bca.s, tTrafen, -10.4, -9.6, 2), fx: () => sparkle(0, -3.6, -2.2, t7, .7, 10),
      draw: t => { bgPass({ desert: true }); pair(t, 1, 0, -2.9, .6);
        P(kepler, { x: -.95, face: 1, pose: 'cheer', expr: 'grin' });
        L1(tErg, 'ERGEBNIS: IM JAHR', .46); L2(t, t7, '7 VOR CHRISTUS', .58); } },
    // C2 dreimal getroffen
    { s: tTrafen - .05, e: tIm - .05, light: NIGHTL, cam: C(tTrafen, tIm, -9.9, -9.3, -2), fx: () => {},
      draw: t => { bgPass({ desert: true }); const ph = clamp((t - tTrafen) / (tDrei + .6 - tTrafen), 0, 1) * 3, n = Math.min(3, Math.floor(ph + .35));
        const sep = .25 + .75 * Math.abs(Math.cos(ph * PI)); pair(t, 1, 0, -3.0, sep);
        if (n >= 1) label(0, -3.7, -2.15, tTrafen, n + '×', .5, '#7aff8a');
        P(kepler, { x: -.95, face: 1, pose: 'point', expr: n >= 3 ? 'shock' : 'smile' });
        L1(tTrafen, 'JUPITER + SATURN TRAFEN SICH', .34); L2(t, tDrei, 'GLEICH DREIMAL!', .54, '#7aff8a'); } },
    // C3 Sternbild Fische, Mai bis Dezember
    { s: tIm - .05, e: bta.s, light: NIGHTL, cam: C(tIm, bta.s, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ desert: true }); pisces(-2.26, sst((t - tFische + .3) / .8)); pair(t, 1, .1, -3.35, .35, -2.25, false);
        P(kepler, { x: -.95, face: 1, pose: 'point', expr: 'smile' });
        L1(tIm, 'IM STERNBILD FISCHE', .46); L2(t, tMai, 'MAI BIS DEZEMBER', .48, '#8ad8ff'); } },
    // B1 Babylon, Tontafeln
    { s: bta.s, e: bhe.s, light: GOLDL, cam: C(bta.s, bhe.s, -10.4, -9.5, -2), fx: () => sparkle(.15, -2.3, -2.2, tTon, .4, 7),
      draw: t => { bgPass({ babylon: true }); P(babylonian, { x: -.6, face: 1, pose: t > tTon - .2 ? 'hold' : 'point', item: t > tTon - .2 ? 'tablet' : null, expr: 'grin' });
        P(babylonian, { x: 1.0, face: -1, pose: 'point', expr: 'smile', c: '#3a7a6a', seed: 9 }); pair(t, 1, .2, -3.4, .35, -2.25, false);
        L1(tBaby - .1, 'STERNDEUTER IN BABYLON', .4); L2(t, tTon, 'AUF TONTAFELN!', .54); } },
    // R1 Matthäus: unter König Herodes
    { s: bhe.s, e: tDoch - .05, light: WARM, cam: C(bhe.s, tDoch, -10.0, -9.3, 2), fx: () => sparkle(.3, -3.0, -2.2, tHer1, .4, 6),
      draw: t => { bgPass({ palace: true }); throne(.35, -2.0); P(herod, { x: .35, z: -2.5, face: -1, pose: 'idle', expr: 'neutral' });
        P(shepherd, { x: -1.25, face: 1, pose: 'point', expr: 'smile' });
        L1(tMatt - .2, 'LAUT MATTHÄUS:', .5); L2(t, tKoenig, 'UNTER KÖNIG HERODES', .44); } },
    // R2 Herodes starb 4 v. Chr.
    { s: tDoch - .05, e: ber.s, light: () => ({ gold: .3, night: .35 }), cam: C(tDoch, ber.s, -9.8, -9.3, -2), fx: () => flash(tStarb, .3, '40,20,40'),
      draw: t => { bgPass({ palace: true }); throne(.35, -2.0); const fall = sst((t - tStarb) / .5);
        if (fall < 1) ghost(1 - fall, () => P(herod, { x: .35, z: -2.5, face: -1, pose: 'idle', expr: 'shock' }));
        crown(.35 + fall * .4, lerp(-2.05, -.1, fall * fall), -2.45, .55, 1); P(shepherd, { x: -1.25, face: 1, pose: 'shock', expr: 'shock' });
        L1(tDoch, 'DOCH HERODES STARB', .48); L2(t, t4, 'SCHON 4 v. CHR.', .56, '#ff8a6a'); } },
    // E1 Mönch verrechnet
    { s: ber.s, e: tDie - .05, light: CANDLE, cam: C(ber.s, tDie, -10.2, -9.4, 2), fx: () => cross(.55, -2.95, -2.2, .32, sst((T - tVerr) / .4)),
      draw: t => { bgPass({ room: true, wall: '#7a6a5a' }); deskT(.6, -2.3, 1.8); candle(1.35, -.85, -2.3, 1);
        sheet(.55, -2.95, -2.24, 1.3, .8, 1, (w, h) => { txtC('ANNO DOMINI', 0, -.12, .15); txtC('JAHR 1', 0, .2, .24, '#c8282e'); });
        P(monk, { x: -.8, face: 1, pose: t > tVerr ? 'shock' : 'idle', expr: t > tMehr ? 'shock' : 'worried' });
        L1(ber.s, 'DER MÖNCH HAT SICH', .48); L2(t, tVerr, 'VERRECHNET!', .66, '#ff5a4a'); if (t > tMehr) label(0, -3.75, -2.15, tMehr, 'UM MEHRERE JAHRE', .28, '#ffffff'); } },
    // E2 Historiker: 6 bis 4 v. Chr.
    { s: tDie - .05, e: bst.s, light: DAY, cam: C(tDie, bst.s, -9.9, -9.3, -2), fx: () => {},
      draw: t => { bgPass({ modern: true }); timeline(-2.24, tDie, sst((t - t6 + .1) / .6)); P(historian, { x: -1.1, face: 1, pose: 'point', item: 'pointer', expr: 'smile' });
        P(historian, { x: 1.15, face: -1, pose: 'idle', expr: 'grin', c: '#8a4a6a', hat: 'hair', seed: 4 });
        L1(tHist - .2, 'HISTORIKER TIPPEN AUF', .42); L2(t, t6, '6 BIS 4 v. CHR.', .56); } },
    // S1 Stern von Bethlehem = Jupiter+Saturn?
    { s: bst.s, e: tBew - .05, light: NIGHTL, cam: C(bst.s, tBew, -10.4, -9.5, 2, -.2, .2), fx: () => {},
      draw: t => { bgPass({ desert: true }); pair(t, 1, .3, -3.5, .4, -2.25, false); star(.3, -3.5, -2.26, .12, .9);
        for (let i = 0; i < 3; i++) P(magus, { x: -1.4 + i * .9 + (t - bst.s) * .12, z: -2.55 - i * .05, face: 1, walk: t * 6 + i, pose: 'hold', item: 'gift', c: ['#6a3aa0', '#2a6a8a', '#a0602a'][i], seed: 3 + i });
        L1(tWar, 'STERN VON BETHLEHEM =', .44); L2(t, tJupS, 'JUPITER + SATURN?', .5); } },
    // S2 nicht bewiesen, Komet?
    { s: tBew - .05, e: bpa.s, light: NIGHTL, cam: C(tBew, bpa.s, -9.9, -9.3, -2), fx: () => { comet(tKomet - .5, -2.3, 2.4, -5.0, -1.8, -3.4, 1.8); },
      draw: t => { bgPass({ desert: true }); pair(t, 1, .3, -3.2, .4, -2.25, false);
        for (let i = 0; i < 3; i++) P(magus, { x: -1.2 + i * .85, z: -2.55 - i * .05, face: 1, pose: t > tKomet ? 'point' : 'idle', expr: t > tKomet ? 'shock' : 'worried', c: ['#6a3aa0', '#2a6a8a', '#a0602a'][i], seed: 3 + i });
        if (t > tBew) qmarks(.2, -2.6, -2.3, tBew + .2, 3, .2);
        L1(tBew, 'NICHT BEWIESEN!', .52); L2(t, tKomet, 'ODER EIN KOMET?', .52, '#8ad8ff'); } },
    // P1 ehrlich nachgezählt: nicht 2026
    { s: bpa.s, e: tSondern - .05, light: WARM, cam: C(bpa.s, tSondern, -10.2, -9.4, 2), fx: () => cross(-.1, -3.0, -2.2, .5, sst((T - t2026 - .2) / .4)),
      draw: t => { bgPass({ modern: true }); xmasTree(1.7, -1.2, .9); wallCal(-.1, -3.0, -2.25, 1.3, '2026', 'JAHR', 1);
        P(kid, { x: -1.2, face: 1, pose: 'point', expr: 'smile' });
        L1(tSicher, 'EHRLICH NACHGEZÄHLT:', .44); L2(t, t2026 - .1, 'NICHT 2026…', .56); } },
    // P2 sondern mindestens 2030
    { s: tSondern - .05, e: 999, light: WARM, cam: C(tSondern, tSondern + 4, -10.4, -9.6, -2), fx: () => { sparkle(-.1, -3.0, -2.2, t2030, .8, 10); flash(t2030, .3, '255,230,150'); },
      draw: t => { bgPass({ modern: true }); xmasTree(1.7, -1.2, .9); const fl = sst((t - t2030 + .25) / .35);
        wallCal(-.1, -3.0, -2.25, 1.3, fl < .5 ? '2026' : '2030', 'JAHR', 1, fl < .5 ? '#c8282e' : '#2a9a4a');
        P(kid, { x: -1.2, face: 1, pose: t > t2030 ? 'shock' : 'idle', expr: t > t2030 ? 'shock' : 'neutral' }); P(monk, { x: 1.05, face: -1, pose: 'idle', expr: t > t2030 + .3 ? 'worried' : 'smile' });
        L1(tSondern, 'SONDERN MINDESTENS', .48); L2(t, t2030, '2030!', .66, '#7aff8a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
let tJohan = 0;
build();
window.render = render;
