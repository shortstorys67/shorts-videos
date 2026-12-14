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
// NORAD-Santa-Tracker (1955): Ein Kind ruft den Weihnachtsmann an – und landet am geheimen Telefon der Luftverteidigung
// ---------- hats ----------
const _hatN = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'officer') { // Schirmmütze (Oberst)
    X.beginPath(); X.ellipse(0, top + .02 * HH, .58 * hw, .2 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2e3c5a', 0, 0); X.fill(); X.stroke();
    rect(-.47 * hw, top + .0 * HH, .94 * hw, .17 * HH); X.fillStyle = col('#1e2638', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.18 * hw, top + .19 * HH, .42 * hw, .07 * HH, 0, 0, PI); X.fillStyle = '#121418'; X.fill(); X.stroke();
    ell(0, top - .05 * HH, .07 * hw, .07 * hw); X.fillStyle = '#e8c040'; X.fill(); X.restore(); return; }
  if (t === 'garrison') { // Schiffchen (Soldat)
    X.beginPath(); X.moveTo(-.5 * hw, top + .16 * HH); X.lineTo(-.42 * hw, top - .08 * HH); X.lineTo(.46 * hw, top - .02 * HH); X.lineTo(.5 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#3a4a6c', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'headset') { // Freiwillige mit Headset
    X.beginPath(); X.ellipse(0, top + .16 * HH, .44 * hw, .22 * HH, 0, PI, 2 * PI); X.fillStyle = col('#4a3024', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, hy - .05 * HH, .54 * hw, .58 * HH, 0, PI * 1.08, PI * 1.92); X.lineWidth = .06 * hw; X.strokeStyle = '#1a1a22'; X.stroke();
    ell(.52 * hw, hy - .02 * HH, .1 * hw, .14 * HH); X.fillStyle = '#2a2a34'; X.fill(); X.lineWidth = 2.6 / S; X.strokeStyle = PLUM; X.stroke();
    X.beginPath(); X.moveTo(.5 * hw, hy + .08 * HH); X.quadraticCurveTo(.4 * hw, hy + .35 * HH, .12 * hw, hy + .36 * HH); X.lineWidth = .03 * hw; X.strokeStyle = '#1a1a22'; X.stroke();
    ell(.1 * hw, hy + .36 * HH, .05 * hw, .05 * hw); X.fillStyle = '#1a1a22'; X.fill(); X.restore(); return; }
  if (t === 'phones') { // Radio-Kopfhörer
    X.beginPath(); X.ellipse(0, top + .18 * HH, .44 * hw, .22 * HH, 0, PI, 2 * PI); X.fillStyle = col('#2a1e1a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, hy - .05 * HH, .56 * hw, .6 * HH, 0, PI * 1.05, PI * 1.95); X.lineWidth = .09 * hw; X.strokeStyle = '#3a3a44'; X.stroke();
    for (const s of [-1, 1]) { ell(s * .55 * hw, hy, .14 * hw, .2 * HH); X.fillStyle = '#3a3a44'; X.fill(); X.lineWidth = 2.6 / S; X.strokeStyle = PLUM; X.stroke(); } X.restore(); return; }
  if (t === 'pigtails') { X.beginPath(); X.ellipse(0, top + .18 * HH, .48 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#7a4a26', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .58 * hw, top + .4 * HH, .13 * hw, .2 * HH); X.fill(); X.stroke(); ell(s * .52 * hw, top + .24 * HH, .05 * hw, .05 * hw); X.fillStyle = '#e04a6a'; X.fill(); X.fillStyle = col('#7a4a26', 0, 0); } X.restore(); return; }
  X.restore(); return _hatN(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemN = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'handset') { X.save(); X.translate(r[0], r[1] - .02); X.rotate(-1.2);
    X.beginPath(); X.moveTo(-.2, 0); X.quadraticCurveTo(0, -.07, .2, 0); X.lineWidth = .075; X.strokeStyle = col(p.phoneC || '#c8282e', 0, 0); X.stroke();
    for (const s of [-1, 1]) { ell(s * .21, .03, .07, .05, s * .4); X.fillStyle = col(p.phoneC || '#c8282e', 0, 0); X.fill(); X.lineWidth = .015; X.strokeStyle = PLUM; X.stroke(); }
    X.restore(); return; }
  if (t === 'marker') { X.save(); rect(r[0] - .03, r[1] - .28, .06, .3); X.fillStyle = '#f2f2f2'; X.fill(); X.lineWidth = .012; X.stroke(); rect(r[0] - .03, r[1] - .32, .06, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  return _itemN(t, hands, h, p);
};
// ---------- characters ----------
const shoup = (o) => Object.assign({ c: '#34466a', hat: 'officer', belt: '#1e2638', shoe: '#14141a', seed: 21, h: 1.82, expr: 'neutral', must: '#5a4030' }, o);
const airman = (o) => Object.assign({ c: '#3e5278', hat: 'garrison', belt: '#1e2638', shoe: '#14141a', seed: 41, h: 1.74, expr: 'smile' }, o);
const kidG = (o) => Object.assign({ c: '#e07a9a', hat: 'pigtails', belt: null, shoe: '#f2e0e8', seed: 81, h: 1.22, expr: 'grin' }, o);
const mom = (o) => Object.assign({ c: '#4a7a6a', hat: 'bun', belt: null, shoe: '#2a2228', seed: 91, h: 1.7, expr: 'smile' }, o);
const dj = (o) => Object.assign({ c: '#8a4a3a', hat: 'phones', belt: null, shoe: '#2a2228', seed: 61, h: 1.76, expr: 'grin' }, o);
const vol = (o) => Object.assign({ c: '#3a6a8a', hat: 'headset', belt: null, shoe: '#2a2228', seed: 71, h: 1.72, expr: 'grin' }, o);

// ---------- props ----------
function phoneSet(x, y, z, s, c, ring = false, lifted = false) {
  setLayer(z, 0); const j = ring ? Math.sin(T * 70) * .025 * s : 0; X.save(); X.translate(x + j, y - Math.abs(j) * .6); X.scale(s, s); X.strokeStyle = PLUM; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.34, 0); X.lineTo(-.24, -.3); X.lineTo(.24, -.3); X.lineTo(.34, 0); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.lineWidth = .025; X.stroke();
  ell(0, -.15, .12, .09); X.fillStyle = '#f2efe4'; X.fill(); X.lineWidth = .015; X.stroke(); for (let i = 0; i < 8; i++) { ell(Math.cos(i * .7) * .08, -.15 + Math.sin(i * .7) * .06, .015, .012); X.fillStyle = PLUM; X.fill(); }
  if (!lifted) { X.beginPath(); X.moveTo(-.28, -.36); X.quadraticCurveTo(0, -.44, .28, -.36); X.lineWidth = .09; X.strokeStyle = col(c, 0, 0); X.stroke();
    for (const sx of [-1, 1]) { ell(sx * .29, -.34, .09, .06); X.fillStyle = col(c, 0, 0); X.fill(); X.lineWidth = .02; X.strokeStyle = PLUM; X.stroke(); } }
  X.restore();
  if (ring) { setLayer(z, 0); X.save(); X.strokeStyle = '#ffe14d'; X.lineWidth = .04 * s; X.lineCap = 'round';
    for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { const rr = (.45 + k * .18 + (T * 2 % 1) * .1) * s; X.beginPath(); X.arc(x, y - .2 * s, rr, sx > 0 ? -.6 : PI - .6 + 1.2 - 1.2, sx > 0 ? .0 : PI + .6 - .6); X.stroke(); }
    X.restore(); }
}
function deskN(x, z, w = 2.6) { setLayer(z, 0); rect(x - w / 2, -1.0, w, .14); X.fillStyle = col('#5a5e6a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(x - w / 2 + .1, -.86, .7, .86); X.fill(); X.stroke(); rect(x + w / 2 - .8, -.86, .7, .86); X.fill(); X.stroke(); }
function scope(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  rect(-.6, -1.3, 1.2, 1.3); X.fillStyle = col('#4a5060', 0, 0); X.fill(); X.stroke(); rect(-.7, -1.42, 1.4, .14); X.fillStyle = col('#5a6070', 0, 0); X.fill(); X.stroke();
  ell(0, -1.95, .45, .45); X.fillStyle = '#0e2a1a'; X.fill(); X.stroke();
  X.save(); X.beginPath(); X.arc(0, -1.95, .43, 0, 2 * PI); X.clip(); const a = T * 2.4 + x;
  for (let k = 0; k < 12; k++) { X.beginPath(); X.moveTo(0, -1.95); X.arc(0, -1.95, .43, a - (k + 1) * .06, a - k * .06); X.closePath(); X.fillStyle = `rgba(90,255,140,${.4 * (1 - k / 12)})`; X.fill(); }
  ell(.15, -2.1, .03, .03); X.fillStyle = '#9affb0'; X.fill(); X.restore();
  for (const r of [.15, .3]) { ell(0, -1.95, r, r); X.strokeStyle = 'rgba(120,255,160,.35)'; X.lineWidth = .01; X.stroke(); }
  X.restore(); }
// Luftlagekarte (Glasplatte): stilisiert, ohne echte Kartendetails
function mapPanel(x, y, z, w, h, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.strokeStyle = PLUM; X.lineJoin = 'round';
  rect(-w / 2 - .08, -h / 2 - .08, w + .16, h + .16); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.lineWidth = .05; X.stroke();
  rect(-w / 2, -h / 2, w, h); X.fillStyle = 'rgba(40,110,140,.92)'; X.fill();
  X.beginPath(); for (let i = 1; i < 8; i++) { X.moveTo(-w / 2 + i * w / 8, -h / 2); X.lineTo(-w / 2 + i * w / 8, h / 2); } for (let i = 1; i < 5; i++) { X.moveTo(-w / 2, -h / 2 + i * h / 5); X.lineTo(w / 2, -h / 2 + i * h / 5); }
  X.strokeStyle = 'rgba(200,240,255,.22)'; X.lineWidth = .015; X.stroke();
  // Landmasse (stilisiert)
  X.beginPath(); const L = [[-.45, -.1], [-.3, -.32], [-.05, -.38], [.15, -.3], [.3, -.36], [.42, -.2], [.35, .02], [.2, .12], [.1, .34], [-.05, .5], [-.12, .3], [-.3, .2], [-.42, .1]];
  L.forEach(([a, b], i) => i ? X.lineTo(a * w, b * h) : X.moveTo(a * w, b * h)); X.closePath(); X.fillStyle = 'rgba(120,190,150,.55)'; X.fill(); X.strokeStyle = 'rgba(230,255,240,.7)'; X.lineWidth = .02; X.stroke();
  // Nordpol oben
  ell(0, -h / 2 + .12 * h / 2, Math.min(.05 * w, .1), Math.min(.05 * w, .1)); X.fillStyle = '#ffffff'; X.fill();
  X.font = `800 ${.07 * h}px Poppins`; X.textAlign = 'center'; X.fillStyle = 'rgba(255,255,255,.85)'; X.fillText(o.np || 'NORD', 0, -h / 2 + .27 * h / 2);
  if (o.dots) for (let i = 0; i < 6; i++) { const px = (rnd(i * 7) - .5) * w * .7, py = (rnd(i * 3) - .5) * h * .6; ell(px, py, .025 * w, .025 * w); X.fillStyle = `rgba(255,240,120,${.5 + .5 * Math.sin(T * 4 + i)})`; X.fill(); }
  X.restore(); X.textAlign = 'left'; }
function bomberIcon(x, y, s, a = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.rotate(PI); X.globalAlpha *= a;
  X.beginPath(); X.moveTo(0, -.5); X.lineTo(.08, -.1); X.lineTo(.5, .1); X.lineTo(.08, .08); X.lineTo(.06, .35); X.lineTo(.2, .45); X.lineTo(-.2, .45); X.lineTo(-.06, .35); X.lineTo(-.08, .08); X.lineTo(-.5, .1); X.lineTo(-.08, -.1); X.closePath();
  X.fillStyle = '#ff5a4a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore(); }
function reindeer(x, y, s, ph) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#7a4a2a'; X.strokeStyle = PLUM; X.lineWidth = .05;
  ell(0, 0, .36, .16); X.fill(); X.stroke(); X.beginPath(); X.moveTo(.28, -.06); X.lineTo(.42, -.34); X.lineTo(.56, -.3); X.lineTo(.4, -.04); X.closePath(); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.47, -.33); X.lineTo(.44, -.55); X.moveTo(.45, -.45); X.lineTo(.36, -.5); X.moveTo(.52, -.33); X.lineTo(.62, -.52); X.moveTo(.58, -.44); X.lineTo(.68, -.46); X.lineWidth = .04; X.stroke();
  for (const lx of [-.24, -.12, .14, .24]) { X.beginPath(); X.moveTo(lx, .1); X.lineTo(lx + Math.sin(ph + lx * 9) * .1, .36); X.lineWidth = .05; X.stroke(); }
  X.restore(); }
function sleighIcon(x, y, s, n = 8, prog = 1) { X.save(); X.translate(x, y); X.scale(s, s); const ph = T * 9;
  // Schlitten
  X.beginPath(); X.moveTo(-1.6, -.1); X.lineTo(-.7, -.1); X.quadraticCurveTo(-.6, -.6, -.9, -.7); X.lineTo(-1.5, -.7); X.quadraticCurveTo(-1.7, -.4, -1.6, -.1); X.closePath();
  X.fillStyle = '#c8282e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-1.8, .05); X.lineTo(-.55, .05); X.quadraticCurveTo(-.4, .05, -.4, -.15); X.strokeStyle = '#f0c030'; X.lineWidth = .06; X.stroke();
  ell(-1.25, -.85, .22, .2); X.fillStyle = '#7a3a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); // Geschenksack
  for (let i = 0; i < n * prog; i++) { const rx = -.1 + Math.floor(i / 2) * .75, ry = -.32 + (i % 2) * .32; reindeer(rx, ry - (i % 2 ? .0 : .1), .72, ph + i); }
  X.beginPath(); X.moveTo(-.7, -.3); X.lineTo(-.1 + Math.floor((n * prog - 1) / 2) * .75, -.35); X.strokeStyle = '#3a2a1a'; X.lineWidth = .025; X.stroke();
  X.restore(); }
function santaFace(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.ellipse(0, .25, .42, .45, 0, 0, PI); X.lineTo(-.42, .1); X.fillStyle = '#fafafa'; X.fill(); X.stroke();
  ell(0, 0, .36, .34); X.fillStyle = '#fbe0d0'; X.fill(); X.stroke();
  ell(-.12, -.04, .04, .05); X.fillStyle = PLUM; X.fill(); ell(.12, -.04, .04, .05); X.fill(); ell(0, .07, .07, .06); X.fillStyle = '#e88a8a'; X.fill();
  X.beginPath(); X.moveTo(-.4, -.18); X.quadraticCurveTo(0, -.9, .55, -.55); X.lineTo(.4, -.18); X.closePath(); X.fillStyle = '#d0282e'; X.fill(); X.stroke();
  rect(-.44, -.26, .88, .13); X.fillStyle = '#fafafa'; X.fill(); X.stroke(); ell(.58, -.55, .09, .09); X.fill(); X.stroke(); X.restore(); }
function adSheet(x, y, z, s, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04); X.scale(s * k, s * k); X.strokeStyle = PLUM;
  rect(-1, -1.3, 2, 2.6); X.fillStyle = '#efe8d4'; X.fill(); X.lineWidth = .035; X.stroke();
  X.beginPath(); for (let i = 0; i < 10; i++) { X.moveTo(-.9, .55 + i * .065); X.lineTo(i % 3 === 2 ? .2 : .9, .55 + i * .065); } X.strokeStyle = 'rgba(60,50,60,.35)'; X.lineWidth = .02; X.stroke();
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText('RUF DEN', 0, -1.08); X.fillText('WEIHNACHTSMANN AN!', 0, -.92);
  santaFace(0, -.42, .62);
  X.font = '800 .09px Poppins'; X.fillStyle = PLUM; X.fillText('TAG UND NACHT', 0, .12);
  rect(-.6, .2, 1.2, .26); X.fillStyle = '#fff6c8'; X.fill(); X.lineWidth = .02; X.strokeStyle = PLUM; X.stroke();
  X.font = '800 .14px Poppins'; X.fillStyle = PLUM; X.fillText(o.num || 'TEL. ▒▒ ▒-▒▒▒▒', 0, .38);
  if (o.circle) { X.beginPath(); X.ellipse(0, .33, .75, .22, 0, 0, 2 * PI); X.strokeStyle = '#e02a2a'; X.lineWidth = .045; X.stroke(); }
  X.restore(); X.textAlign = 'left'; }
function radarDish(x, z, s = 1) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.15, -3, .3, 3); X.fillStyle = col('#5a6070'); X.fill(); ink(2.2, PLUM);
  const a = Math.sin(T * 1.2) * .9; X.save(); X.translate(0, -3.2); X.scale(Math.cos(a) * .8 + .2, 1);
  X.beginPath(); X.ellipse(0, 0, 1.6, .9, 0, 0, 2 * PI); X.fillStyle = col('#c8ccd6'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); X.moveTo(0, 0); X.lineTo(.0, -.9); X.strokeStyle = col('#5a6070'); lw(3); X.stroke(); X.restore(); X.restore(); }
function bunker(x, z, w, h, sign) { setLayer(z); rect(x - w / 2, -h, w, h); X.fillStyle = col('#7a8078'); X.fill(); ink(2.6, PLUM);
  rect(x - w / 2 - .2, -h - .35, w + .4, .35); X.fillStyle = col('#4a5048'); X.fill(); ink(2.2, PLUM);
  for (let i = 0; i < Math.floor(w / 1.6); i++) { rect(x - w / 2 + .5 + i * 1.6, -h + .8, .9, .7); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#3a4456'); X.fill(); ink(2, PLUM); }
  rect(x - .5, -1.7, 1.0, 1.7); X.fillStyle = col('#3a3e48'); X.fill(); ink(2.2, PLUM);
  if (sign) { const k = typeof sign === 'object' ? sign.k : 1, txt = typeof sign === 'object' ? sign.t : sign; if (k > 0) { X.save(); X.translate(x, -h - 1.1); X.scale(k, k);
    rect(-2.2, -.6, 4.4, 1.0); X.fillStyle = '#f2efe4'; X.fill(); ink(2.4, PLUM); X.font = '800 .62px Poppins'; X.textAlign = 'center'; X.fillStyle = '#1e2a4a'; X.fillText(txt, 0, .18); X.textAlign = 'left'; X.restore(); } } }
function onAir(x, y, z, on) { setLayer(z, 0); rect(x - .7, y - .25, 1.4, .5); X.fillStyle = on ? (Math.sin(T * 6) > -.3 ? '#ff3a3a' : '#a02020') : '#5a2a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.font = '800 .26px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText('ON AIR', x, y + .1); X.textAlign = 'left'; if (on) lightPool(x, y, z, 1.4, '255,60,60', .3); }
function mic(x, z) { setLayer(z, 0); rect(x - .02, -1.6, .04, .6); X.fillStyle = '#2a2a30'; X.fill(); ell(x, -1.68, .1, .15); X.fillStyle = '#9aa0ad'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
function screenDesk(x, z) { setLayer(z, 0); rect(x - .9, -.85, 1.8, .1); X.fillStyle = col('#d8d4cc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  rect(x - .05, -1.1, .1, .25); X.fillStyle = '#2a2a30'; X.fill(); rect(x - .45, -1.6, .9, .55); X.fillStyle = '#1e2a3a'; X.fill(); X.stroke();
  rect(x - .4, -1.55, .8, .45); X.fillStyle = '#3a7aa8'; X.fill(); ell(x + .1 + Math.sin(T + x) * .1, -1.35, .04, .04); X.fillStyle = '#ff5a4a'; X.fill();
  rect(x - .8, -.75, .08, .75); X.fillStyle = col('#9a968c', 0, 0); X.fill(); rect(x + .72, -.75, .08, .75); X.fill(); }
function steam(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 4; i++) { const u = ((T - t0) * 1.6 + i / 4) % 1, sx = x + (i % 2 ? 1 : -1) * (.25 + u * .3), sy = y - u * .7;
  ell(sx, sy, .08 + u * .12, .07 + u * .1); X.fillStyle = `rgba(240,240,245,${.8 * (1 - u)})`; X.fill(); } }
function counter(t, t0, d, max) { return Math.min(max, Math.round(sst((t - t0) / d) * max)); }

// ---------- Welten ----------
function town(o = {}) { sky(); ridge(4200, '#4f6488', -200, 230, 0.0012, 2.1, .5); ridge(1800, '#7088a8', -60, 90, 0.0026, 5.3, .3);
  lawn(600, '#cdd8e6'); for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#d8e0ea');
  if (o.base) { radarDish(-9, 36, 1.6); bunker(4, 30, 14, 5.5, o.sign); radarDish(14, 44, 1.3); }
  else { lhouse(-14, 40, 1.1, '#c9b48a'); lhouse(14, 46, 1.2, '#b9a07a'); lhouse(-4, 60, 1.0, '#d0bc92'); lhouse(4, 20, 1.0, '#d8c49a'); }
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  lawn(12, '#e3e9f0', -60, 60); }
function hq(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1e2a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2e3648'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 2.2) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#262c3c'); lw(5); X.stroke();
  rect(-40, -.8, 80, .8); X.fillStyle = col('#3a3e4a'); X.fill(); ink(2, PLUM);
  if (o.board !== false) mapPanel(o.bx || 0, -4.6, 7.9, 11, 5.2, { dots: true });
  floorBoards('#3e4250', '#2e323e');
  if (o.scopes) for (const sx of [-4.2, 4.2]) scope(sx, 3, 1.1); }
function home() { parlor({ wall: '#7a5a6a', wall2: '#6a4a5a' }); pine(5, -3.2, .95);
  for (let i = 0; i < 7; i++) { setLayer(4.98, 0); ell(-3.2 + (rnd(i) - .5) * 1.6, -1.2 - rnd(i * 3) * 2.2, .1, .1); X.fillStyle = ['#ff5a4a', '#ffe14d', '#5ab0ff'][i % 3]; X.fill(); } }
function radioRoom() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#24182a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a3a4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .7) for (let y = -16; y < 0; y += .7) { X.rect(x, y, .32, .32); } X.fillStyle = col('#4a2e3c'); X.fill();
  floorBoards('#4a3428', '#3a281e'); }
function callCenter() { modernRoom(); setLayer(7.9, 0); rect(-6, -6.2, 12, 2.6); X.fillStyle = 'rgba(40,110,140,.9)'; X.fill(); ink(3, PLUM);
  for (let i = 0; i < 3; i++) { mapPanel(-4 + i * 4, -4.9, 7.88, 3.4, 2.1, { dots: true, np: 'NORDPOL' }); }
  for (const dx of [-4.5, -1.5, 1.5, 4.5]) screenDesk(dx, 4); }
function farWorld(o = {}) { if (o.hq) return hq(o.hq); if (o.home) return home(); if (o.radio) return radioRoom(); if (o.call) return callCenter(); return town(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bco = B('cold'), bph = B('phone'), bri = B('ring'), bwh = B('why'), bpl = B('play'), bsl = B('sleigh'), bno = B('norad'), bto = B('today'), bpa = B('payoff');
  const tWeih = w('Weihnachtsmann'), tUnd = w('Und'), tGeheim = w('geheimen'), tLuft = w('Luftverteidigung'),
    tColo = w('Colorado'), t1955 = w('1955'), tKalter = w('Kalter'), tKrieg = w('Krieg'), tIn = w('In'), tKomm = w('Kommandozentrale'), tSie = w('Sie', bco.s), tBomber = w('Bomber'), tNorden = w('Norden'),
    tOberst = w('Oberst'), tRotes = w('rotes'), tDie = w('Die', bph.s), tWenige = w('wenige'), tWenn = w('Wenn'), tErnst = w('ernst'),
    tKling = w('klingelt', bri.s), tReisst = w('reißt'), tEine = w('Eine', bri.s), tBist = w('Bist'),
    tWeiss = w('Weißt'), tEin = w('Ein', bwh.s), tAnz = w('Anzeige'), tRuf = w('Ruf'), tDoch = w('Doch'), tMil = w('Militär'), tDruck = w('Druckfehler'), tVerw = w('verwählt'), tUnklar = w('unklar'),
    tWuet = w('wütend'), tDann = w('Dann', bpl.s), tHo = w('Ho', bpl.s), tUnd3 = w('Und', bpl.s), tKinder = w('Kinder', bpl.s), tAlso = w('Also'), tSold = w('Soldaten', bpl.s),
    tHeilig = w('Heiligabend'), tSchl = w('Schlitten', bsl.s), tAcht = w('acht'), tKarte = w('Luftlagekarte'), tShoup3 = w('Shoup', w('Luftlagekarte')), tRadio = w('Radio'), tWir = w('Wir'), tUnbek = w('unbekanntes'), tFlug = w('Flugobjekt'), tSieht = w('Sieht'), tSchl2 = w('Schlitten', w('Sieht')),
    t1958 = w('1958'), tNorad = w('NORAD'), tDie2 = w('Die', bno.s), tTrad = w('Tradition'),
    tHeute = w('Heute', bto.s), tTausend = w('tausend', bto.s), tFrei = w('Freiwillige'), tZul = w('Zuletzt'), t380 = w('dreihundertachtzigtausend'), tAnrufe = w('Anrufe'),
    tWarnen = w('warnen'), tAngr = w('Angriffen'), tJetzt = w('Jetzt'), tEind = w('Eindringling'), tNordpol = w('Nordpol'), tUnd4 = w('Und', bpa.s), tFreuen = w('freuen');
  KICKS = [{ t: tWeih, a: 7 }, { t: tGeheim, a: 9 }, { t: tLuft, a: 12 }, { t: t1955, a: 6 }, { t: tKrieg, a: 10 }, { t: tKomm, a: 6 }, { t: tBomber, a: 9 }, { t: tNorden, a: 8 },
    { t: tRotes, a: 9 }, { t: tWenige, a: 6 }, { t: tErnst, a: 11 }, { t: tKling, a: 12 }, { t: tReisst, a: 8 }, { t: tBist, a: 8 }, { t: tWeiss, a: 6 }, { t: tAnz, a: 7 }, { t: tRuf, a: 7 },
    { t: tMil, a: 12 }, { t: tDruck, a: 7 }, { t: tVerw, a: 7 }, { t: tUnklar, a: 8 }, { t: tWuet, a: 11 }, { t: tHo, a: 9 }, { t: tKinder, a: 8 }, { t: tSold, a: 7 },
    { t: tHeilig, a: 6 }, { t: tAcht, a: 7 }, { t: tKarte, a: 6 }, { t: tUnbek, a: 9 }, { t: tFlug, a: 10 }, { t: tSchl2, a: 12 }, { t: t1958, a: 7 }, { t: tNorad, a: 10 },
    { t: tTrad, a: 6 }, { t: tTausend, a: 8 }, { t: t380, a: 12 }, { t: tWarnen, a: 7 }, { t: tEind, a: 12 }, { t: tNordpol, a: 9 }, { t: tFreuen, a: 10 }];
  TREMORS = [{ a: tLuft - .1, b: tLuft + .9, amp: 2.2 }, { a: tErnst - .1, b: tErnst + .7, amp: 1.6 }, { a: tKling - .1, b: tKling + 1.2, amp: 2.4 }, { a: tMil - .1, b: tMil + .8, amp: 2 },
    { a: tWuet - .1, b: tWuet + .6, amp: 1.8 }, { a: tFlug - .1, b: tFlug + .7, amp: 1.6 }, { a: tEind - .1, b: tEind + .8, amp: 2 }];
  DANGER = [tLuft, tErnst, tKling, tMil, tFlug, tEind];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const HQL = () => ({ night: .5 }), HOMEL = () => ({ night: .45, gold: .35 }), OUTL = () => ({ night: .72 });
  const redPhone = (t, ring, lifted) => { deskN(.2, -1.7); phoneSet(.7, -1.0, -1.72, .9, '#c8282e', ring, lifted); phoneSet(-.3, -1.0, -1.72, .75, '#22222a'); };
  SHOTS = [
    // H1 Kind will Weihnachtsmann anrufen
    { s: 0, e: tUnd - .05, light: HOMEL, cam: C(0, tUnd, -9.4, -8.8, -2), fx: () => sparkle(.3, -3.0, -2.3, tWeih, .35, 7),
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(.9, -1.6, 1.4, '#7a4e2e'); phoneSet(.9, -.82, -1.62, .8, '#22222a', false, true);
        person(kidG({ x: -.3, z: -2.6, face: 1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin' }));
        label(0, -4.4, -2.2, -.3, 'ANRUF BEIM', .46, '#ffffff');
        if (t > tWeih - .1) stampText(0, -3.75, -2.15, tWeih, 'WEIHNACHTSMANN', .5, '#ffe14d'); } },
    // H2 landet am geheimen Telefon der Luftverteidigung
    { s: tUnd - .05, e: bco.s, light: HQL, cam: C(tUnd, bco.s, -10.6, -9.6, 2), fx: () => flash(tLuft, .35, '255,90,80'),
      draw: t => { bgPass({ hq: {} }); redPhone(t, t > tGeheim && t < tLuft + .4, false);
        person(shoup({ x: -1.15, z: -2.6, face: 1, pose: t > tLuft ? 'shock' : 'idle', expr: t > tLuft ? 'shock' : 'neutral' }));
        person(airman({ x: 1.15, z: -2.62, face: -1, pose: t > tLuft ? 'shock' : 'idle', expr: t > tLuft ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tUnd, 'GEHEIMES TELEFON', .46, '#ffffff');
        if (t > tLuft - .1) stampText(0, -4.15, -2.15, tLuft, 'LUFTVERTEIDIGUNG!', .46, '#ff8a6a'); } },
    // C1 Colorado 1955, Kalter Krieg
    { s: bco.s, e: tIn - .05, light: OUTL, cam: C(bco.s, tIn, -11.2, -9.8, -1.5), fx: () => snowfall(130),
      draw: t => { bgPass({ base: true }); const wk = (t - bco.s) * 6;
        person(airman({ x: -1.4 + (t - bco.s) * .25, z: -2.6, face: 1, walk: wk, expr: 'neutral' })); person(airman({ x: 1.2, z: -2.62, face: -1, seed: 42, pose: 'idle', expr: 'neutral', c: '#44587e' }));
        label(0, -4.85, -2.2, tColo - .1, t > t1955 - .1 ? 'COLORADO, 1955' : 'COLORADO', .5, '#ffffff');
        if (t > tKalter - .1) stampText(0, -4.15, -2.15, tKalter, 'KALTER KRIEG', .5, '#ff8a6a'); } },
    // C2 Kommandozentrale, Soldaten beobachten den Himmel
    { s: tIn - .05, e: tSie - .05, light: HQL, cam: C(tIn, tSie, -10.6, -9.6, 2),
      draw: t => { bgPass({ hq: { scopes: true } }); scope(-.05, -1.4, 1.0);
        person(airman({ x: -1.15, z: -2.6, face: 1, pose: 'point', expr: 'neutral' })); person(airman({ x: 1.15, z: -2.62, face: -1, seed: 43, pose: 'hold', item: 'paper', expr: 'neutral', c: '#44587e' }));
        label(0, -4.85, -2.2, tKomm - .1, 'KOMMANDOZENTRALE', .44, '#ffffff');
        if (t > w('Himmel') - .1) label(0, -4.3, -2.2, w('Himmel'), 'BLICK AUF DEN HIMMEL', .3, '#ffe14d'); } },
    // C3 Bomber aus dem Norden
    { s: tSie - .05, e: bph.s, light: () => ({ night: .6 }), cam: C(tSie, bph.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ hq: { board: false } }); mapPanel(0, -2.55, -1.8, 4.6, 2.8, {});
        setLayer(-1.79, 0); for (let i = 0; i < 3; i++) { const u = clamp((t - tBomber + .3 - i * .15) / 2.0, 0, 1); bomberIcon(-1 + i * 1, -3.7 + u * 1.3, .32, u > 0 ? 1 : 0); }
        person(shoup({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        label(0, -4.85, -2.2, tSie - .05, 'SIE WARTEN AUF…', .44, '#ffffff');
        if (t > tBomber - .1) stampText(0, -4.15, -2.15, tBomber, 'BOMBER AUS DEM NORDEN', .4, '#ff8a6a'); } },
    // P1 Oberst Harry Shoup – rotes Telefon
    { s: bph.s, e: tDie - .05, light: HQL, cam: C(bph.s, tDie, -10.4, -9.6, 2), fx: () => { if (T > tRotes) sparkle(.7, -1.5, -2.0, tRotes, .3, 6); },
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, false);
        person(shoup({ x: -1.15, z: -2.6, face: 1, pose: 'idle', expr: 'neutral' }));
        label(0, -4.85, -2.2, tOberst - .1, 'OBERST HARRY SHOUP', .42, '#ffffff');
        if (t > tRotes - .1) stampText(0, -4.15, -2.15, tRotes, 'ROTES TELEFON', .5, '#ff5a4a'); } },
    // P2 Nummer kennen nur wenige
    { s: tDie - .05, e: tWenn - .05, light: () => ({ night: .6 }), cam: C(tDie, tWenn, -9.8, -9.2, -2),
      draw: t => { bgPass({ hq: {} }); deskN(0, -1.9, 2.2); phoneSet(0, -1.0, -1.92, 1.3, '#c8282e'); padlock(1.0, -1.9, -1.95, .5 * gk(w('Nummer', bph.s)));
        person(airman({ x: -1.3, z: -2.6, face: 1, pose: 'idle', expr: 'neutral', seed: 44 }));
        label(0, -4.85, -2.2, tDie - .05, 'DIE NUMMER:', .46, '#ffffff');
        if (t > tWenige - .4) stampText(0, -4.15, -2.15, tWenige - .3, 'STRENG GEHEIM', .5, '#ff5a4a'); } },
    // P3 Wenn es klingelt, ist es ernst
    { s: tWenn - .05, e: bri.s, light: () => ({ night: .62 }), cam: C(tWenn, bri.s, -10.2, -9.6, 2),
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, false); lightPool(0, -3, -2.3, 5, '255,40,40', .15 + .12 * Math.sin(T * 8));
        person(shoup({ x: -1.15, z: -2.6, face: 1, pose: 'idle', expr: 'worried' })); person(airman({ x: 1.15, z: -2.62, face: -1, expr: 'worried' }));
        label(0, -4.85, -2.2, tWenn - .05, 'WENN ES KLINGELT…', .44, '#ffffff');
        if (t > tErnst - .1) stampText(0, -4.15, -2.15, tErnst, 'IST ES ERNST!', .52, '#ff5a4a'); } },
    // R1 Dann klingelt es – Shoup reißt den Hörer hoch
    { s: bri.s, e: tEine - .05, light: () => ({ night: .55 }), cam: C(bri.s, tEine, -10.0, -9.2, -2), fx: () => flash(tKling, .3, '255,80,80'),
      draw: t => { bgPass({ hq: {} }); const up = t > tReisst; redPhone(t, t > tKling - .2 && !up, up); lightPool(0, -3, -2.3, 5, '255,40,40', .2);
        person(shoup({ x: -0.75, z: -2.6, face: 1, pose: up ? 'wave' : 'shock', item: up ? 'handset' : null, expr: up ? 'neutral' : 'shock' }));
        if (t > tKling - .1) stampText(0, -4.6, -2.15, tKling, 'RRRRING!', .62, '#ffe14d'); } },
    // R2 Eine kleine Stimme: Bist du der Weihnachtsmann?
    { s: tEine - .05, e: bwh.s, light: HOMEL, cam: C(tEine, bwh.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(.9, -1.6, 1.4, '#7a4e2e'); phoneSet(.9, -.82, -1.62, .8, '#22222a', false, true);
        person(kidG({ x: -.3, z: -2.6, face: 1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin' }));
        label(0, -4.85, -2.2, tEine - .05, 'EINE KLEINE STIMME:', .42, '#ffffff');
        if (t > tBist - .1) { label(0, -4.3, -2.2, tBist, '„BIST DU DER', .38, '#ffe14d'); label(0, -3.8, -2.2, tBist + .2, 'WEIHNACHTSMANN?“', .38, '#ffe14d'); } } },
    // Y1 Weißt du, wie das Kind an die Nummer kam?
    { s: bwh.s, e: tEin - .05, light: HQL, cam: C(bwh.s, tEin, -10.2, -9.6, -2),
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, true); qmarks(-.4, -2.6, -2.3, tWeiss + .2, 3, .26);
        person(shoup({ x: -0.5, z: -2.6, face: 1, pose: 'wave', item: 'handset', expr: 'worried' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WEISST DU, WIE DAS KIND', .38, '#ffffff');
        if (t > w('Nummer', bwh.s) - .3) label(0, -4.3, -2.2, w('Nummer', bwh.s) - .3, 'AN DIE NUMMER KAM?', .34, '#ffe14d'); } },
    // Y2 Kaufhaus-Anzeige
    { s: tEin - .05, e: tDoch - .05, light: HOMEL, cam: C(tEin, tDoch, -10.4, -9.6, 2), fx: () => sparkle(.3, -2.9, -2.3, tRuf, .35, 6),
      draw: t => { bgPass({ home: true }); adSheet(.35, -2.55, -2.4, .95, gk(tEin));
        person(mom({ x: -1.35, z: -2.62, face: 1, pose: 'point', expr: 'smile' })); person(kidG({ x: 1.35, z: -2.6, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tEin, 'ANZEIGE EINES KAUFHAUSES', .34, '#ffffff'); } },
    // Y3 Doch die Nummer führte zum Militär
    { s: tDoch - .05, e: tDruck - .05, light: () => ({ night: .55 }), cam: C(tDoch, tDruck, -10.0, -9.4, -2), fx: () => flash(tMil, .3, '255,90,80'),
      draw: t => { bgPass({ hq: {} }); redPhone(t, t > tMil - .3, false);
        person(shoup({ x: -1.15, z: -2.6, face: 1, pose: t > tMil ? 'shock' : 'idle', expr: t > tMil ? 'shock' : 'neutral' })); person(airman({ x: 1.15, z: -2.62, face: -1, pose: t > tMil ? 'shock' : 'idle', expr: 'shock' }));
        label(0, -4.85, -2.2, tDoch - .05, 'DOCH DIE NUMMER FÜHRTE…', .38, '#ffffff');
        if (t > tMil - .1) stampText(0, -4.15, -2.15, tMil, 'ZUM MILITÄR!', .56, '#ff5a4a'); } },
    // Y4 Druckfehler oder verwählt? Bis heute unklar
    { s: tDruck - .05, e: bpl.s, light: HOMEL, cam: C(tDruck, bpl.s, -10.2, -9.6, 2),
      draw: t => { bgPass({ home: true }); adSheet(.6, -2.6, -2.4, .8, 1, { circle: true }); qmarks(-.4, -3.25, -2.3, tUnklar - .1, 3, .22);
        person(kidG({ x: -1.2, z: -2.6, face: 1, pose: 'hold', item: 'handset', phoneC: '#22222a', expr: 'worried' }));
        label(0, -4.85, -2.2, tDruck - .05, t > tVerw - .1 ? 'DRUCKFEHLER? VERWÄHLT?' : 'DRUCKFEHLER?', .4, '#ffffff');
        if (t > tUnklar - .3) stampText(0, -4.15, -2.15, tUnklar - .2, 'BIS HEUTE UNKLAR', .44, '#ffe14d'); } },
    // PL1 Shoup ist erst wütend
    { s: bpl.s, e: tDann - .05, light: () => ({ night: .5 }), cam: C(bpl.s, tDann, -9.8, -9.2, -2), fx: () => flash(tWuet, .25, '255,90,80'),
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, true); steam(-.6, -2.1, -2.55, tWuet - .1);
        person(shoup({ x: -0.6, z: -2.6, face: 1, pose: 'wave', item: 'handset', expr: t > tWuet - .1 ? 'shock' : 'neutral', skin: t > tWuet - .1 ? '#f8c8c0' : undefined }));
        label(0, -4.85, -2.2, bpl.s, 'SHOUP IST ERST…', .46, '#ffffff');
        if (t > tWuet - .1) stampText(0, -4.15, -2.15, tWuet, 'WÜTEND!', .62, '#ff5a4a'); } },
    // PL2 Dann spielt er mit: Ho, ho, ho!
    { s: tDann - .05, e: tUnd3 - .05, light: () => ({ night: .4, gold: .3 }), cam: C(tDann, tUnd3, -10.0, -9.4, 2), fx: () => sparkle(-.4, -2.6, -2.3, tHo, .4, 8),
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, true);
        person(shoup({ x: -0.6, z: -2.6, face: 1, pose: 'wave', item: 'handset', expr: 'grin' }));
        label(0, -4.85, -2.2, tDann - .05, 'DANN SPIELT ER MIT:', .42, '#ffffff');
        if (t > tHo - .1) bubbleText(.1, -3.4, -2.2, tHo, 'HO, HO, HO!', .75, '#ffe14d'); } },
    // PL3 Immer mehr Kinder rufen an
    { s: tUnd3 - .05, e: tAlso - .05, light: () => ({ night: .4, gold: .2 }), cam: C(tUnd3, tAlso, -10.4, -9.6, -2),
      draw: t => { bgPass({ hq: {} }); deskN(0, -1.7, 3.4); for (let i = 0; i < 4; i++) phoneSet(-1.2 + i * .8, -1.0, -1.72, .65, i % 2 ? '#22222a' : '#c8282e', t > tUnd3 + i * .25);
        person(airman({ x: -1.35, z: -2.62, face: 1, pose: 'shock', expr: 'shock', seed: 45 })); person(airman({ x: 1.35, z: -2.6, face: -1, pose: 'shock', expr: 'grin', seed: 46, c: '#44587e' }));
        label(0, -4.85, -2.2, tUnd3, 'IMMER MEHR KINDER', .44, '#ffffff');
        if (t > tKinder - .1) stampText(0, -4.15, -2.15, tKinder, 'RUFEN AN!', .56, '#ffe14d'); } },
    // PL4 Soldaten spielen Weihnachtsmann
    { s: tAlso - .05, e: bsl.s, light: () => ({ night: .35, gold: .35 }), cam: C(tAlso, bsl.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ hq: {} }); deskN(0, -1.7, 3.4); phoneSet(-.4, -1.0, -1.72, .65, '#22222a', false, true); phoneSet(.4, -1.0, -1.72, .65, '#22222a', false, true);
        person(airman({ x: -1.15, z: -2.6, face: 1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin', seed: 47 })); person(airman({ x: 1.15, z: -2.62, face: -1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin', seed: 48, c: '#44587e' }));
        label(0, -4.85, -2.2, tAlso, 'SOLDATEN AM TELEFON', .42, '#ffffff');
        if (t > w('Weihnachtsmann', tAlso) - .1) { bubbleText(-.6, -3.2, -2.2, w('Weihnachtsmann', tAlso), 'HO HO HO!', .5, '#ffe14d'); bubbleText(.7, -3.6, -2.2, w('Weihnachtsmann', tAlso) + .25, 'HO HO!', .5, '#ffffff'); } } },
    // S1 Heiligabend: Schlitten auf der Luftlagekarte
    { s: bsl.s, e: tShoup3 - .05, light: () => ({ night: .55, gold: .15 }), cam: C(bsl.s, tShoup3, -10.4, -9.6, -2), fx: () => { snowfall(40); sparkle(.4, -3.0, -1.7, tAcht, .3, 6); },
      draw: t => { bgPass({ hq: { board: false } }); mapPanel(.3, -2.6, -1.8, 4.4, 2.8, {});
        const pr = clamp((t - tSchl + .3) / 1.6, 0, 1); if (pr > 0) { setLayer(-1.79, 0); sleighIcon(.05, -3.1, .55, 8, pr); }
        person(airman({ x: -1.2, z: -2.6, face: 1, pose: 'point', item: 'marker', expr: 'grin', seed: 49 }));
        label(0, -4.85, -2.2, tHeilig - .1, 'HEILIGABEND 1955', .46, '#ffffff');
        if (t > tAcht - .1) stampText(0, -4.15, -2.15, tAcht, '8 RENTIERE', .5, '#ffe14d');
        if (t > tKarte - .1) label(.3, -3.6, -2.2, tKarte, 'AUF DER LUFTLAGEKARTE', .26, '#ffffff'); } },
    // S2 Shoup ruft beim Radio an
    { s: tShoup3 - .05, e: tWir - .05, light: HQL, cam: C(tShoup3, tWir, -10.2, -9.6, 2),
      draw: t => { bgPass({ hq: {} }); redPhone(t, false, true);
        person(shoup({ x: -0.6, z: -2.6, face: 1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin' }));
        label(0, -4.85, -2.2, tShoup3, 'SHOUP RUFT AN:', .46, '#ffffff');
        if (t > tRadio - .1) stampText(0, -4.15, -2.15, tRadio, 'BEIM RADIO', .52, '#ffe14d'); } },
    // S3 Wir sehen ein unbekanntes Flugobjekt
    { s: tWir - .05, e: tSieht - .05, light: () => ({ night: .45 }), cam: C(tWir, tSieht, -10.2, -9.6, -2), fx: () => flash(tFlug, .3, '255,90,80'),
      draw: t => { bgPass({ radio: true }); onAir(0, -3.4, -2.3, true); deskN(.5, -1.6, 2.4); mic(.2, -1.62);
        person(dj({ x: -.2, z: -2.6, face: 1, pose: t > tFlug ? 'shock' : 'hold', expr: t > tFlug ? 'shock' : 'grin' }));
        label(0, -4.85, -2.2, tWir - .05, 'UNBEKANNTES', .5, '#ffffff');
        if (t > tFlug - .1) stampText(0, -4.15, -2.15, tFlug, 'FLUGOBJEKT!', .56, '#ff5a4a'); } },
    // S4 Sieht aus wie ein Schlitten
    { s: tSieht - .05, e: bno.s, light: OUTL, cam: C(tSieht, bno.s, -10.6, -9.6, 2), fx: () => { snowfall(120); sparkle(0, -3.2, -2.3, tSchl2, .45, 8); },
      draw: t => { bgPass({}); setLayer(-1.0, 0); ell(1.2, -3.6, .8, .8); X.fillStyle = '#fff6d0'; X.fill(); lightPool(1.2, -3.6, -1.0, 2.2, '255,240,200', .3);
        setLayer(-1.05, 0); const u = (t - tSieht) / 1.6; sleighIcon(-2.6 + u * 3.4, -3.0 - u * .5, .42, 8, 1);
        person(kidG({ x: -1.0, z: -2.6, face: 1, pose: 'point', expr: 'grin', c: '#c86a8a' })); person(mom({ x: 1.2, z: -2.62, face: -1, pose: 'shock', expr: 'grin', hat: 'beanie' }));
        label(0, -4.85, -2.2, tSieht - .05, 'SIEHT AUS WIE…', .46, '#ffffff');
        if (t > tSchl2 - .1) stampText(0, -4.15, -2.15, tSchl2, 'EIN SCHLITTEN!', .54, '#ffe14d'); } },
    // N1 1958 wird aus der Zentrale NORAD
    { s: bno.s, e: tDie2 - .05, light: OUTL, cam: C(bno.s, tDie2, -11.0, -9.8, -1.5), fx: () => { snowfall(110); sparkle(0, -3.6, -2.3, tNorad, .4, 8); },
      draw: t => { bgPass({ base: true, sign: { t: 'NORAD', k: gk(tNorad - .1) } });
        person(airman({ x: -1.15, z: -2.6, face: 1, pose: t > tNorad ? 'cheer' : 'idle', expr: 'grin', seed: 50 })); person(shoup({ x: 1.15, z: -2.62, face: -1, pose: t > tNorad ? 'point' : 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, t1958 - .1, '1958', .6, '#ffffff');
        if (t > tNorad - .1) stampText(0, -4.15, -2.15, tNorad, 'NEUER NAME: NORAD', .44, '#ffe14d'); } },
    // N2 Die Tradition bleibt
    { s: tDie2 - .05, e: bto.s, light: () => ({ night: .45, gold: .25 }), cam: C(tDie2, bto.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ hq: { scopes: true } }); scope(0, -1.4, 1.0);
        person(airman({ x: -1.15, z: -2.6, face: 1, pose: 'wave', item: 'handset', phoneC: '#22222a', expr: 'grin', seed: 51 })); person(airman({ x: 1.15, z: -2.62, face: -1, pose: 'point', expr: 'grin', seed: 52, c: '#44587e' }));
        label(0, -4.85, -2.2, tDie2, 'DIE TRADITION', .48, '#ffffff');
        if (t > w('bleibt') - .1) stampText(0, -4.15, -2.15, w('bleibt'), 'BLEIBT!', .56, '#ffe14d'); } },
    // T1 über tausend Freiwillige
    { s: bto.s, e: tZul - .05, light: () => ({ night: .2, gold: .2 }), cam: C(bto.s, tZul, -10.6, -9.6, -2),
      draw: t => { bgPass({ call: true }); screenDesk(0, -1.6);
        person(vol({ x: -1.15, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); person(vol({ x: 1.15, z: -2.62, face: -1, pose: 'hold', expr: 'grin', c: '#8a4a6a', seed: 72, hat: 'headset' }));
        const n = counter(t, tTausend - .4, .6, 1000);
        label(0, -4.85, -2.2, tHeute - .05, 'HEUTE:', .5, '#ffffff');
        if (t > tTausend - .4) stampText(0, -4.15, -2.15, tTausend - .3, `ÜBER ${n.toLocaleString('de-DE')} FREIWILLIGE`, .4, '#ffe14d'); } },
    // T2 rund 380.000 Anrufe
    { s: tZul - .05, e: bpa.s, light: () => ({ night: .2, gold: .25 }), cam: C(tZul, bpa.s, -10.4, -9.6, 2), fx: () => sparkle(0, -3.6, -2.3, t380 + .8, .45, 8),
      draw: t => { bgPass({ call: true }); deskN(0, -1.7, 3.4); for (let i = 0; i < 4; i++) phoneSet(-1.2 + i * .8, -1.0, -1.72, .6, ['#c8282e', '#22222a', '#2a6ab0', '#e0a020'][i], true);
        person(vol({ x: -1.35, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', c: '#3a8a6a', seed: 73 })); person(vol({ x: 1.35, z: -2.62, face: -1, pose: 'wave', expr: 'grin', c: '#8a6a3a', seed: 74 }));
        const n = counter(t, t380 - .2, 1.3, 380000);
        label(0, -4.85, -2.2, tZul - .05, 'ZULETZT RUND', .48, '#ffffff');
        if (t > t380 - .2) stampText(0, -4.15, -2.15, t380 - .1, `${n.toLocaleString('de-DE')} ANRUFE`, .46, '#ffe14d'); } },
    // PA1 Die Zentrale sollte vor Angriffen aus dem Norden warnen
    { s: bpa.s, e: tJetzt - .05, light: () => ({ night: .6 }), cam: C(bpa.s, tJetzt, -10.4, -9.6, -2),
      draw: t => { bgPass({ hq: { board: false, scopes: true } }); mapPanel(.2, -2.6, -1.8, 4.4, 2.8, {});
        setLayer(-1.79, 0); for (let i = 0; i < 3; i++) { const u = clamp((t - tAngr + .2 - i * .15) / 2.0, 0, 1); bomberIcon(-.8 + i * .9, -3.7 + u * 1.2, .3, u > 0 ? 1 : 0); }
        person(shoup({ x: -1.4, z: -2.6, face: 1, pose: 'point', expr: 'neutral' }));
        label(0, -4.85, -2.2, bpa.s, 'AUFGABE: WARNEN VOR', .42, '#ffffff');
        if (t > tAngr - .1) stampText(0, -4.15, -2.15, tAngr, 'ANGRIFFEN AUS DEM NORDEN', .36, '#ff8a6a'); } },
    // PA2 Jetzt meldet sie jedes Jahr einen Eindringling vom Nordpol
    { s: tJetzt - .05, e: tUnd4 - .05, light: () => ({ night: .5, gold: .2 }), cam: C(tJetzt, tUnd4, -10.2, -9.4, 2), fx: () => flash(tEind, .3, '255,90,80'),
      draw: t => { bgPass({ hq: { board: false, scopes: true } }); mapPanel(.2, -2.6, -1.8, 4.4, 2.8, { np: 'NORDPOL' });
        setLayer(-1.79, 0); const u = clamp((t - tJetzt) / 2.6, 0, 1); sleighIcon(-.2 + u * .4, -3.45 + u * .9, .34, 8, 1);
        if (t > tEind) { X.beginPath(); X.arc(.2 + u * .4, -3.65 + u * .9, .6 + .08 * Math.sin(T * 10), 0, 2 * PI); X.strokeStyle = '#ff3a3a'; X.lineWidth = .06; X.stroke(); }
        person(airman({ x: -1.4, z: -2.6, face: 1, pose: t > tEind ? 'shock' : 'point', expr: t > tEind ? 'shock' : 'neutral', seed: 53 }));
        label(0, -4.85, -2.2, tJetzt - .05, 'JEDES JAHR EIN…', .46, '#ffffff');
        if (t > tEind - .1) stampText(0, -4.15, -2.15, tEind, 'EINDRINGLING!', .54, '#ff5a4a'); } },
    // PA3 Und alle freuen sich
    { s: tUnd4 - .05, e: 999, light: () => ({ night: .35, gold: .45 }), cam: C(tUnd4, tFreuen + 2, -10.8, -9.6, -2), fx: () => { snowfall(90); sparkle(0, -3.0, -2.3, tFreuen, .5, 9); },
      draw: t => { bgPass({ hq: { scopes: true } }); scope(0, -1.3, 1.0);
        const ch = t > tFreuen - .2;
        person(shoup({ x: -1.15, z: -2.62, face: 1, pose: ch ? 'cheer' : 'idle', expr: 'grin' })); person(kidG({ x: -.35, z: -2.55, face: 1, pose: ch ? 'cheer' : 'wave', expr: 'grin' }));
        person(airman({ x: 1.12, z: -2.6, face: -1, pose: ch ? 'cheer' : 'wave', expr: 'grin', seed: 54 }));
        label(0, -4.85, -2.2, tUnd4, 'UND ALLE…', .5, '#ffffff');
        if (ch) stampText(0, -4.15, -2.15, tFreuen, 'FREUEN SICH!', .56, '#ffe14d'); } },
  ];
  SHOTS[0].capY = 1150;
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
