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
function envShape(w, c = '#f6f0de', v = 0, lines = null) {
  const hh = w * .64; rect(-w / 2, -hh / 2, w, hh); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(.012, w * .045); X.stroke();
  X.beginPath(); X.moveTo(-w / 2, -hh / 2); X.lineTo(0, hh * .08); X.lineTo(w / 2, -hh / 2); X.lineWidth = Math.max(.008, w * .03); X.stroke();
  rect(w * .28, -hh * .42, w * .16, w * .18); X.fillStyle = ['#d8352e', '#2f6fd0', '#3d8a5a', '#e08a2a'][v % 4]; X.fill(); X.lineWidth = Math.max(.006, w * .02); X.stroke();
  if (lines) { X.font = `800 ${w * .085}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#2a3a8a'; lines.forEach((ln, i) => X.fillText(ln, 0, hh * .12 + i * w * .11)); X.textAlign = 'left'; }
}
function envelope(x, y, z, s, k = 1, rot = 0, v = 0, lines = null, c = '#f6f0de') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); envShape(s, c, v, lines); X.restore(); }
const ENVC = ['#f6f0de', '#f2d6d0', '#d6e6f2', '#f2ecc0', '#e0f0d6'];
function letterRain(t0, z, n = 30, spread = 4.4, speed = 2.6, y0 = -6.8, stopY = -.2) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.6; if (dd < 0) continue; const y = y0 + dd * speed * (.8 + rnd(i) * .5); if (y > stopY) continue;
    envelope((rnd(i * 3) - .5) * spread + Math.sin(dd * 2 + i) * .3, y, z - rnd(i * 7) * .2, .42, 1, Math.sin(dd * 3 + i) * .6, i, null, ENVC[i % 5]); } }
function letterPile(x, z, amt, w = 1.6) { const n = Math.floor(amt); for (let i = 0; i < n; i++) { const row = Math.floor(Math.sqrt(i * 1.3)); const xx = x + (rnd(i * 3) - .5) * w * Math.max(.25, 1 - row * .12);
  envelope(xx, -.12 - row * .1 - rnd(i * 7) * .05, z + rnd(i) * .05, .38, 1, (rnd(i * 9) - .5) * .9, i, null, ENVC[i % 5]); } }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function parchment(x, y, z, w, h, k = 1, rot = -.03, c = '#f6efdc') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-w / 2, -h / 2, w, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-w / 2 + .08, -h / 2 + .08, w - .16, h - .16); X.strokeStyle = 'rgba(140,100,60,.5)'; X.lineWidth = .02; X.stroke(); X.restore(); }
function arrow(x0, y0, x1, y1, z, k = 1) { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0);
  X.beginPath(); X.moveTo(x0, y0); X.lineTo(xe, ye); X.moveTo(xe - Math.cos(a - .5) * .16, ye - Math.sin(a - .5) * .16); X.lineTo(xe, ye); X.lineTo(xe - Math.cos(a + .5) * .16, ye - Math.sin(a + .5) * .16);
  X.strokeStyle = PLUM; X.lineWidth = .09; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .045; X.stroke(); }
function heartIcon(x, y, z, s, k = 1, c = '#ff4a6a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, .35); X.bezierCurveTo(-.6, -.05, -.45, -.6, 0, -.3); X.bezierCurveTo(.45, -.6, .6, -.05, 0, .35); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.restore(); }
function bulb(x, y, z, t0) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); lightPool(x, y, z, .9 * k, '255,230,120', .6); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * .55, k * .55);
  ell(0, 0, .42, .45); X.fillStyle = '#ffe96a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); rect(-.18, .38, .36, .26); X.fillStyle = '#9aa0ad'; X.fill(); X.stroke(); X.restore(); }
function mailbox(x, z, s = 1, open = 0) { setLayer(z, 0); rect(x - .05 * s, -1.1 * s, .1 * s, 1.1 * s); fillInk(col('#3a3a44'), 2.4, PLUM);
  rect(x - .32 * s, -1.75 * s, .64 * s, .7 * s); fillInk(col('#f0c030'), 2.8, PLUM); X.beginPath(); X.ellipse(x, -1.75 * s, .32 * s, .14 * s, 0, PI, 2 * PI); fillInk(col('#e0ac1e'), 2.8, PLUM);
  rect(x - .2 * s, -1.6 * s, .4 * s, .06 * s); X.fillStyle = PLUM; X.fill(); }
function signHP(x, z, txt = 'HIMMELPFORT') { setLayer(z, 0); for (const dx of [-.75, .75]) { rect(x + dx - .05, -1.9, .1, 1.9); fillInk(col('#5a5a5a'), 2.2, PLUM); }
  X.font = '800 .3px Poppins'; const w = X.measureText(txt).width + .4; rect(x - w / 2, -2.5, w, .6); fillInk(col('#f0c030', 0, 0), 2.8, PLUM); X.textAlign = 'center'; X.fillStyle = '#1a1a1a'; X.fillText(txt, x, -2.08); X.textAlign = 'left'; }
function wreath(x, z, s, lit) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  for (let i = 0; i < 4; i++) { const cx = -.6 + i * .4, on = i < lit; rect(cx - .07, -1.55, .14, .5); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    if (on) { const fl = 1 + Math.sin(T * 13 + i) * .12; X.beginPath(); X.ellipse(cx, -1.66, .05, .1 * fl, 0, 0, 2 * PI); X.fillStyle = '#ffb02a'; X.fill(); X.beginPath(); X.ellipse(cx, -1.64, .025, .05 * fl, 0, 0, 2 * PI); X.fillStyle = '#fff2a0'; X.fill(); } }
  X.beginPath(); X.ellipse(0, -1.02, .95, .16, 0, 0, 2 * PI); X.fillStyle = col('#2f6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 14; i++) { ell(-.85 + i * .13, -1.02 + Math.sin(i * 2.3) * .08, .09, .06); X.fillStyle = col(i % 3 ? '#3a7a44' : '#26583a', 0, 0); X.fill(); }
  X.restore(); for (let i = 0; i < lit; i++) lightPool(x + (-.6 + i * .4) * s, -1.66 * s, z, .5, '255,190,90', .45); }
function firework(x, y, z, t0, c = '#ffd24a', s = 1) { const u = (T - t0) / 1.3; if (u < 0 || u > 1) return; setLayer(z, 0);
  if (u < .25) { const k = u / .25; ell(x, lerp(-.5, y, k), .04, .1); X.fillStyle = '#fff0b0'; X.fill(); return; }
  const v = (u - .25) / .75; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = s * (.2 + 1.1 * Math.sqrt(v)); X.globalAlpha = 1 - v;
    ell(x + Math.cos(a) * r, y + Math.sin(a) * r + v * v * .4, .06 * s, .06 * s); X.fillStyle = c; X.fill(); } X.globalAlpha = 1; lightPool(x, y, z, 1.6 * s, '255,220,140', .35 * (1 - v)); }
function globe(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, 0, 1, 1); X.fillStyle = col('#3a7ad0', 0, 0); X.fill(); X.save(); X.clip();
  const sh = T * .25; for (const [cx, cy, rx, ry] of [[-.4, -.3, .35, .28], [.2, .1, .3, .45], [.6, -.45, .4, .2], [-.6, .45, .3, .2], [.9, .5, .25, .18]]) { ell(((cx + sh + 1.6) % 3.2) - 1.6, cy, rx, ry); X.fillStyle = col('#5aa04a', 0, 0); X.fill(); }
  X.restore(); ell(0, 0, 1, 1); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.ellipse(0, 0, 1, .35, 0, 0, 2 * PI); X.moveTo(0, -1); X.lineTo(0, 1); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = .025; X.stroke(); X.restore(); }
function numberCount(x, y, z, t0, d, target, size = .5, c = '#ffe14d', suffix = '') { if (T < t0) return; const v = Math.round(target * sst((T - t0) / d)); const s = v.toLocaleString('de-DE') + suffix;
  setLayer(z, 0); const k = eob((T - t0) / .3); X.save(); X.translate(x, y); X.scale(k, k); X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(s, 0, 0); X.fillStyle = c; X.fillText(s, 0, 0); X.restore(); X.textAlign = 'left'; }
function desk(x, z, w = 2.6, lampOn = true) { setLayer(z, 0); rect(x - w / 2, -.92, w, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - w / 2 + .1, -.8, .1, .8); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.8, .1, .8); X.fill(); ink(2, PLUM);
  if (lampOn) { rect(x + w / 2 - .45, -1.5, .05, .6); X.fillStyle = col('#2a2a34'); X.fill(); X.beginPath(); X.moveTo(x + w / 2 - .7, -1.4); X.lineTo(x + w / 2 - .45, -1.62); X.lineTo(x + w / 2 - .25, -1.45); X.closePath(); fillInk(col('#2a6a4a'), 2.4, PLUM); lightPool(x + w / 2 - .5, -1.2, z, 1.4, '255,220,150', .5); } }
function counter(z, x0 = -3, x1 = 3) { setLayer(z, 0); rect(x0, -1.15, x1 - x0, 1.15); fillInk(col('#8a5a34'), 3, PLUM); rect(x0 - .05, -1.22, x1 - x0 + .1, .1); fillInk(col('#a8744a'), 3, PLUM);
  for (let x = x0 + .5; x < x1; x += 1.2) { rect(x, -.95, .8, .75); X.strokeStyle = col('#6a4226'); lw(3); X.stroke(); } }
function garland(z, y0, x0, x1) { setLayer(z, 0); X.beginPath(); for (let x = x0; x <= x1; x += .1) X.lineTo(x, y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .18); X.strokeStyle = col('#2f6a3a'); X.lineWidth = .12; X.stroke();
  for (let i = 0; x0 + i * .5 <= x1; i++) { const x = x0 + i * .5, yy = y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .18 + .06, on = .6 + .4 * Math.sin(T * 4 + i);
    ell(x, yy, .06, .06); X.fillStyle = ['#ffd24a', '#ff5a5a', '#5ad0ff'][i % 3]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1; } }
function wingsBack(x, z, h = 1.75, face = 1) { setLayer(z + .01, 0); const y = -h * .62; for (const s of [-1, 1]) { X.beginPath(); X.moveTo(x + s * .1, y); X.quadraticCurveTo(x + s * .7, y - .55 + Math.sin(T * 4) * .05, x + s * .55, y + .25); X.quadraticCurveTo(x + s * .35, y + .1, x + s * .1, y + .15); X.closePath(); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); } }

// ---------- worlds ----------
function room(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#5f8a86'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#557c78'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? 3.2, -1.6, 8, 1.6, 2.0, NIGHT > .3 ? '#24306a' : '#bcd3ea');
  if (NIGHT > .3 || o.snow) { setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? 3.2) - .7 + rnd(i * 3) * 1.4, -3.5 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); } }
  floorBoards(o.floor || '#7a5034', o.floor2 || '#5a3a24');
}
// Die Weihnachtsgurke – Amerikas „deutscher" Brauch, den in Deutschland kaum jemand kennt
// ---------- hats ----------
const _hatG = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'kepi') { // generic 19th c. soldier cap: tilted blue cylinder + visor
    X.beginPath(); X.moveTo(-.44 * hw, top + .16 * HH); X.lineTo(-.36 * hw, top - .42 * HH); X.lineTo(.32 * hw, top - .32 * HH); X.lineTo(.46 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#2e3e6e', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .06 * HH, .92 * hw, .1 * HH); X.fillStyle = col('#1e2a4e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .18 * HH, .28 * hw, .06 * HH, 0, 0, PI); X.fillStyle = col('#141a2e', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'curly') { // curly dark hair
    for (let i = 0; i < 7; i++) { const a = PI + i / 6 * PI; ell(Math.cos(a) * .4 * hw, top + .22 * HH + Math.sin(a) * .3 * HH, .14 * hw, .12 * HH); X.fillStyle = col('#3a2418', 0, 0); X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'blond') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#e8c050', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.5 * hw, top + .2 * HH); X.quadraticCurveTo(.7 * hw, hy + .1 * HH, .5 * hw, hy + .45 * HH); X.lineTo(.42 * hw, hy); X.closePath(); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'goggles') { // glassblower: headband with goggles
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .1 * HH, hw, .09 * HH); X.fillStyle = col('#2a2a30', 0, 0); X.fill();
    for (const s of [-1, 1]) { ell(.1 * hw + s * .16 * hw, top + .12 * HH, .12 * hw, .1 * HH); X.fillStyle = 'rgba(120,200,230,.85)'; X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'press') { // reporter: hat with press card
    rect(-.6 * hw, top + .12 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#6a5a44', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .13 * HH); X.lineTo(-.3 * hw, top - .22 * HH); X.quadraticCurveTo(0, top - .12 * HH, .3 * hw, top - .22 * HH); X.lineTo(.36 * hw, top + .13 * HH); X.closePath(); X.fillStyle = col('#7a6a52', 0, 0); X.fill(); X.stroke();
    rect(.08 * hw, top - .14 * HH, .22 * hw, .16 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatG(t, hy, HH, hw, f, lift);
};
// ---------- props ----------
function pickleShape(L, glow = 0) { // centred, horizontal, length L
  const r = L * .2;
  X.beginPath(); X.moveTo(-L / 2 + r, -r);
  for (let i = 0; i <= 8; i++) { const x = -L / 2 + r + i * (L - 2 * r) / 8; X.lineTo(x, -r - Math.sin(i * 1.9) * r * .12); }
  X.arc(L / 2 - r, 0, r, -PI / 2, PI / 2);
  for (let i = 8; i >= 0; i--) { const x = -L / 2 + r + i * (L - 2 * r) / 8; X.lineTo(x, r + Math.sin(i * 2.3) * r * .1); }
  X.arc(-L / 2 + r, 0, r, PI / 2, PI * 1.5); X.closePath();
  const g = X.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#9ae05a'); g.addColorStop(.45, '#4aa83a'); g.addColorStop(1, '#2a6a2a');
  X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = L * .045; X.stroke();
  for (let i = 0; i < 6; i++) { ell(-L * .32 + i * L * .13, (i % 2 ? .3 : -.25) * r, r * .1, r * .1); X.fillStyle = '#2f7a2a'; X.fill(); }
  X.beginPath(); X.ellipse(-L * .05, -r * .5, L * .28, r * .14, -.05, 0, 2 * PI); X.fillStyle = 'rgba(255,255,255,.65)'; X.fill();
  rect(-L / 2 - r * .5, -r * .35, r * .55, r * .7); X.fillStyle = '#d8b040'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = L * .03; X.stroke();
  X.beginPath(); X.arc(-L / 2 - r * .75, 0, r * .25, 0, 2 * PI); X.strokeStyle = '#c8a030'; X.lineWidth = L * .025; X.stroke();
  if (glow > 0) { X.save(); X.globalCompositeOperation = 'screen'; const gg = X.createRadialGradient(0, 0, 0, 0, 0, L); gg.addColorStop(0, `rgba(255,170,60,${.8 * glow})`); gg.addColorStop(1, 'rgba(255,120,30,0)'); X.fillStyle = gg; X.fillRect(-L, -L, 2 * L, 2 * L); X.restore(); }
}
function pickle(x, y, z, L, rot = 0, k = 1, glow = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); pickleShape(L, glow); X.restore(); }
function bauble(x, y, r, c) { ell(x, y, r, r); const g = X.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, col(c, 0, 0)); g.addColorStop(1, col(c, .5, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .12; X.stroke();
  rect(x - r * .25, y - r * 1.2, r * .5, r * .3); X.fillStyle = '#d8b040'; X.fill(); }
// decorated christmas tree, base at y=0, height 3.4*s
function xtree(x, z, s = 1, o = {}) {
  setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.12, -.35, .24, .35); X.fillStyle = col('#5a3a22'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(-.32, -.32, .64, .32); X.fillStyle = col('#a8282e'); X.fill(); X.stroke();
  const tiers = [[1.5, -.3, 1.2], [1.2, -1.05, 1.05], [.9, -1.75, .95], [.6, -2.4, .85]];
  for (const [w, yb, h] of tiers) { X.beginPath(); X.moveTo(-w, yb); for (let i = 0; i <= 8; i++) X.lineTo(-w + i * w / 4, yb + (i % 2 ? -.06 : .06)); X.lineTo(0, yb - h * 1.2); X.closePath();
    const g = X.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, col('#2f7a46')); g.addColorStop(.6, col('#246a3c')); g.addColorStop(1, col('#184a2a')); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); }
  // garland of lights
  for (let r = 0; r < 4; r++) { const yb = -.6 - r * .68, w = 1.25 - r * .28; for (let i = 0; i < 7; i++) { const u = i / 6, lx = -w + u * 2 * w, ly = yb - u * .3 + Math.sin(u * PI) * .12;
    const on = .55 + .45 * Math.sin(T * 5 + i * 1.7 + r); ell(lx, ly, .04, .04); X.fillStyle = ['#ffd24a', '#ff6a5a', '#6ad0ff', '#ffffff'][(i + r) % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1; } }
  if (o.baubles !== false) { const B2 = [[-.9, -.55, '#d23a3a'], [.7, -.62, '#f0c030'], [-.2, -.9, '#3a6ad0'], [.4, -1.3, '#d23a3a'], [-.55, -1.45, '#f0c030'], [.1, -1.95, '#c04ac0'], [-.3, -2.3, '#3a6ad0'], [.35, -2.55, '#f0c030']];
    for (const [bx, by, c] of B2) bauble(bx, by, .12, c); }
  // star
  X.save(); X.translate(0, -3.4); X.rotate(Math.sin(T * 1.5) * .06); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .1 : .24; X.lineTo(Math.sin(j * PI / 5) * rr, -Math.cos(j * PI / 5) * rr); } X.closePath();
  X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
  X.restore(); lightPool(x, -3.4 * s, z, .9 * s, '255,220,120', .5);
}
function giftBox(x, y, z, s, k = 1, c = '#d23a3a', rib = '#f0c030') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.8, 1, .8); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-.56, -.98, 1.12, .2); X.fillStyle = col(c, .2, 0); X.fill(); X.stroke(); rect(-.08, -.98, .16, .98); X.fillStyle = rib; X.fill(); X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * .2, -1.08, .2, .1, sd * .4, 0, 2 * PI); X.fillStyle = rib; X.fill(); X.stroke(); }
  X.restore(); }
function magnifier(x, y, z, s = 1, rot = .5) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rect(-.04, .2, .08, .45); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, 0, .22, .22); X.fillStyle = 'rgba(190,230,255,.35)'; X.fill(); X.lineWidth = .06; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .035; X.strokeStyle = '#c8a030'; X.stroke(); X.restore(); }
function ring(x, y, z, r, t0) { if (T < t0) return; const u = (T - t0); setLayer(z, 0); const p = 1 + .08 * Math.sin(u * 9); ell(x, y, r * p * eob(u / .3), r * .7 * p * eob(u / .3));
  X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .055; X.stroke(); }
function fence(z, y = -2.4) { setLayer(z, 0); for (let i = -12; i <= 12; i++) { const x = i * .7; rect(x - .07, y - .2 + rnd(i) * .2, .14, -y + .2); fillInk(col('#4a3624'), 2.4, PLUM); }
  for (const yy of [y + .3, y + 1.1, y + 1.9]) { X.beginPath(); X.moveTo(-9, yy); for (let x = -9; x <= 9; x += .35) X.lineTo(x, yy + Math.sin(x * 3) * .04); X.strokeStyle = col('#6a6a72'); X.lineWidth = .03; X.stroke(); } }
function tent(x, z, s = 1) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x, -1.8 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#cfc3a4'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .3 * s, 0); X.lineTo(x, -.9 * s); X.lineTo(x + .3 * s, 0); X.closePath(); X.fillStyle = col('#3a3226'); X.fill(); }
function campfire(x, z) { setLayer(z, 0); for (const a of [-.4, .4]) { X.save(); X.translate(x, -.06); X.rotate(a); rect(-.35, -.05, .7, .1); X.fillStyle = col('#5a3a22'); X.fill(); X.restore(); }
  for (let i = 0; i < 3; i++) { const fl = 1 + Math.sin(T * 12 + i * 2) * .15; X.beginPath(); X.ellipse(x + (i - 1) * .1, -.25, .1, .25 * fl, 0, 0, 2 * PI); X.fillStyle = ['#ff8a2a', '#ffc84a', '#ff6a2a'][i]; X.fill(); }
  lightPool(x, -.3, z, 2.2, '255,150,60', .55); }
function crate(x, z, s = 1, txt = '', open = 0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.6, -.8, 1.2, .8); fillInk(col('#b08a5a'), 2.6, PLUM); X.beginPath(); for (const yy of [-.55, -.28]) { X.moveTo(-.6, yy); X.lineTo(.6, yy); } X.strokeStyle = col('#8a6a3e'); X.lineWidth = .025; X.stroke();
  if (txt) { X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2416'); X.fillText(txt, 0, -.36); X.textAlign = 'left'; }
  X.save(); X.translate(-.6, -.8); X.rotate(-open * 1.9); rect(0, -.08, 1.2, .08); fillInk(col('#c49a64'), 2.4, PLUM); X.restore();
  X.restore(); }
function glassThing(kind, x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y + Math.sin(T * 3 + x) * .04); X.scale(s * k, s * k);
  if (kind === 'apple') { bauble(0, 0, .3, '#d8302e'); X.beginPath(); X.moveTo(0, -.3); X.lineTo(.05, -.45); X.strokeStyle = '#5a3a22'; X.lineWidth = .05; X.stroke(); }
  if (kind === 'nut') { ell(0, 0, .26, .3); const g = X.createRadialGradient(-.1, -.1, .02, 0, 0, .3); g.addColorStop(0, '#fff6c0'); g.addColorStop(.3, '#e0b040'); g.addColorStop(1, '#9a6a1a'); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(.08, 0, 0, .3); X.strokeStyle = '#8a5a14'; X.lineWidth = .025; X.stroke(); }
  if (kind === 'pear') { X.beginPath(); X.moveTo(0, -.34); X.bezierCurveTo(.18, -.3, .12, -.05, .28, .12); X.bezierCurveTo(.36, .36, -.36, .36, -.28, .12); X.bezierCurveTo(-.12, -.05, -.18, -.3, 0, -.34); X.closePath();
    const g = X.createRadialGradient(-.1, 0, .02, 0, .1, .35); g.addColorStop(0, '#ffffd0'); g.addColorStop(.3, '#e8d040'); g.addColorStop(1, '#a89a1a'); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  if (kind === 'carrot') { X.beginPath(); X.moveTo(-.1, -.3); X.lineTo(.1, -.3); X.lineTo(0, .4); X.closePath(); X.fillStyle = '#f08a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    for (const a of [-.4, 0, .4]) { X.beginPath(); X.moveTo(0, -.3); X.lineTo(Math.sin(a) * .15, -.5); X.strokeStyle = '#4aa83a'; X.lineWidth = .05; X.stroke(); } X.beginPath(); X.ellipse(-.03, -.1, .03, .12, 0, 0, 2 * PI); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); }
  X.restore(); }
function banner(x, y, z, txt, size = .28, k = 1, c = '#f6efdc', tc = '#2a6a2a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, 1);
  X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width + size * 1.4; X.beginPath(); X.moveTo(-w / 2, -size); X.lineTo(w / 2, -size); X.lineTo(w / 2 - size * .3, 0); X.lineTo(w / 2, size * .6); X.lineTo(-w / 2, size * .6); X.lineTo(-w / 2 + size * .3, 0); X.closePath();
  X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = size * .1; X.stroke(); X.textAlign = 'center'; X.fillStyle = tc; X.fillText(txt, 0, size * .3); X.textAlign = 'left'; X.restore(); }
function furnace(x, z) { setLayer(z, 0); rect(x - 1.1, -2.4, 2.2, 2.4); fillInk(col('#7a4a3a'), 2.8, PLUM);
  for (let r = 0; r < 6; r++) for (let c2 = 0; c2 < 4; c2++) { rect(x - 1.1 + c2 * .55 + (r % 2) * .27, -2.4 + r * .4, .55, .4); X.strokeStyle = col('#5a3428'); X.lineWidth = .02; X.stroke(); }
  X.beginPath(); X.arc(x, -1.0, .5, PI, 2 * PI); X.lineTo(x + .5, -.5); X.lineTo(x - .5, -.5); X.closePath(); const fl = .85 + .15 * Math.sin(T * 9); X.fillStyle = `rgb(255,${Math.round(150 * fl)},40)`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  lightPool(x, -1.0, z, 3.2, '255,140,40', .55); }
function shelf(x, z, w = 3) { setLayer(z, 0); for (let i = 0; i < 3; i++) { rect(x - w / 2, -1.2 - i * .7, w, .07); fillInk(col('#7a4e2e'), 2, PLUM);
  for (let j = 0; j < 7; j++) { const bx = x - w / 2 + .25 + j * (w - .5) / 6; if (i === 0) glassThing(['apple', 'nut', 'pear', 'carrot'][j % 4], bx, -1.42, z, .5); else { setLayer(z, 0); bauble(bx, -1.36 - i * .7, .1, ['#d23a3a', '#f0c030', '#3a6ad0', '#c04ac0'][(j + i) % 4]); } } } }
function ship(x, z, s = 1) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-3, -1.2); X.lineTo(3.2, -1.2); X.lineTo(2.6, 0); X.lineTo(-2.6, 0); X.closePath(); fillInk(col('#3a2a2a'), 2.6, PLUM);
  rect(-1.2, -2.4, 2.4, 1.2); fillInk(col('#e9e2d2'), 2.4, PLUM); rect(-.4, -3.6, .6, 1.2); fillInk(col('#c8382e'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { const u = ((T * .3 + i / 4) % 1); ell(-.1 + u * 1.2, -3.8 - u * 2, .3 + u * .5, .25 + u * .4); X.fillStyle = `rgba(80,80,90,${.6 * (1 - u)})`; X.fill(); }
  X.restore(); }
function water(z) { setLayer(z); rect(-60, -.05, 120, 40); X.fillStyle = col('#3a6a9a'); X.fill(); X.beginPath(); for (let i = 0; i < 40; i++) { const x = -30 + i * 1.5 + Math.sin(T + i) * .2; X.moveTo(x, .3 + (i % 3) * .5); X.lineTo(x + .6, .3 + (i % 3) * .5); } X.strokeStyle = col('#8abada'); X.lineWidth = .06; X.stroke(); }

// ---------- worlds ----------
function usRoom() { room({ wall: '#8a3a3a', wall2: '#7a3232', wx: 3.4 }); garland(8, -4.4, -8, 8);
  setLayer(8, 0); rect(-4.6, -1.9, 2.4, 1.9); fillInk(col('#a89a8a'), 2.6, PLUM); rect(-4.2, -1.3, 1.6, 1.3); X.fillStyle = col('#2a1a14'); X.fill(); lightPool(-3.4, -.6, 8, 1.4, '255,150,60', .4);
  for (let i = 0; i < 3; i++) { const sx = -4.3 + i * .7; rect(sx, -1.85, .35, .55); fillInk(col(['#d23a3a', '#2f7a46', '#f6f4f0'][i]), 2, PLUM); } }
function deRoom() { room({ wall: '#6a7a5a', wall2: '#5e6e50', wx: -3.4 }); setLayer(8, 0); rect(2.2, -4.2, 1.6, 1.1); fillInk(col('#e9dfc4'), 2.4, PLUM); ell(3.0, -3.65, .35, .3); X.fillStyle = col('#7a9a6a'); X.fill(); }
function camp() { sky(); ridge(1800, '#2a3058', -40, 50, 0.0026, 5.3, .3); lawn(600, '#3a3a30'); for (const [x, z] of [[-9, 30], [-3, 34], [4, 32], [11, 36]]) tent(x, z, 1.4); lawn(20, '#46443a'); }
function harbor() { sky(); ridge(1800, '#7a8aa8', -40, 50, 0.0026, 5.3, .3); water(120); ship(-14, 80, 3); lawn(40, '#a08a6a');
  setLayer(30); for (let i = 0; i < 6; i++) { const x = -10 + i * 4.2, h = 5 + rnd(i) * 2; rect(x - 1.8, -h, 3.6, h); fillInk(col(['#b06a52', '#c49a74', '#8a6a7a'][i % 3]), 2.4, PLUM); for (const wx of [-.8, .8]) { rect(x + wx - .4, -h + 1, .8, .9); X.fillStyle = col('#3a3456'); X.fill(); } }
  lawn(14, '#b89a72'); }
function shopIn() { room({ wall: '#a87a4a', wall2: '#9a6e40', wx: 3.6 }); shelf(-2.6, 6, 3.4); }
function michigan() { village(); setLayer(30); }
function deStreet() { street(); }
function workshop() { room({ wall: '#4a3a3a', wall2: '#40302f', wx: -3.6 }); furnace(2.6, 5); }
function farWorld(o = {}) { if (o.us) return usRoom(); if (o.de) return deRoom(); if (o.camp) return camp(); if (o.harbor) return harbor(); if (o.shop) return shopIn();
  if (o.mi) return michigan(); if (o.street) return deStreet(); if (o.work) return workshop(); return room(o); }

// ---------- items ----------
const _itemG = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'pickle') { X.save(); X.translate(r[0] + .1, r[1] - .05); X.rotate(-.9); pickleShape(.42, p.glow || 0); X.restore(); return; }
  if (t === 'bigpickle') { X.save(); X.translate((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .3); X.rotate(-.2); pickleShape(1.1); X.restore(); return; }
  if (t === 'clip') { X.save(); X.translate(l[0] + .05, l[1] - .1); rect(-.14, -.2, .28, .38); X.fillStyle = col('#8a5a34', 0, 0); X.fill(); X.stroke(); rect(-.1, -.15, .2, .3); X.fillStyle = '#ffffff'; X.fill();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.07, -.1 + i * .07); X.lineTo(.07, -.1 + i * .07); } X.lineWidth = .012; X.stroke(); X.restore(); X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .1, r[1] - .2); X.lineWidth = .03; X.stroke(); return; }
  if (t === 'mag') { X.save(); X.translate(r[0] + .12, r[1] - .25); X.rotate(.4); rect(-.04, .2, .08, .45); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.lineWidth = .03; X.strokeStyle = PLUM; X.stroke();
    ell(0, 0, .22, .22); X.fillStyle = 'rgba(190,230,255,.35)'; X.fill(); X.lineWidth = .06; X.stroke(); X.lineWidth = .035; X.strokeStyle = '#c8a030'; X.stroke(); X.restore(); return; }
  if (t === 'blowpipe') { const f0 = p.face || 1; X.save(); X.translate(0, 0); const y0 = -1.6 * h / 1.75; X.beginPath(); X.moveTo(.15, y0); X.lineTo(1.3, y0 + .25); X.strokeStyle = col('#7a7a82', 0, 0); X.lineWidth = .045; X.stroke();
    X.translate(1.3 + .25 * (p.blow || 1), y0 + .3); X.rotate(.15); X.scale(p.blow || 1, p.blow || 1); pickleShape(.5, p.glow ?? .8); X.restore(); return; }
  return _itemG(t, hands, h, p);
};

// ---------- characters ----------
const usDad = (o) => Object.assign({ c: '#c8282e', hat: 'hair', belt: null, shoe: '#2a1a14', seed: 21, h: 1.82, expr: 'grin' }, o);
const usMom = (o) => Object.assign({ c: '#2a7a8a', hat: 'blond', belt: null, shoe: '#2a1a14', seed: 23, h: 1.7, expr: 'smile' }, o);
const usKid = (o) => Object.assign({ kid: true, h: 1.15, c: '#2f8a4a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'grin' }, o);
const usKid2 = (o) => usKid(Object.assign({ c: '#e0a030', hat: 'curly', seed: 29 }, o));
const deMan = (o) => Object.assign({ c: '#5a6a8a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 33, h: 1.8, expr: 'neutral', must: '#6a4a30' }, o);
const deWoman = (o) => Object.assign({ c: '#8a4a6a', hat: 'bun', belt: null, shoe: '#2a1e16', seed: 35, h: 1.68, expr: 'neutral' }, o);
const soldier = (o) => Object.assign({ c: '#34467a', hat: 'kepi', belt: '#5a3a22', shoe: '#1e1410', seed: 41, h: 1.76, expr: 'worried', must: '#8a5a30' }, o);
const guard = (o) => soldier(Object.assign({ c: '#7a7a7a', seed: 43, expr: 'neutral', must: null }, o));
const merchant = (o) => Object.assign({ c: '#3a3446', hat: 'tophat', belt: null, shoe: '#1e1410', seed: 45, h: 1.8, expr: 'grin', must: '#3a2a20' }, o);
const reporter = (o) => Object.assign({ c: '#8a6a4a', hat: 'press', belt: '#4a3424', shoe: '#2a1e16', seed: 47, h: 1.76, expr: 'smile', item: 'clip', pose: 'hold' }, o);
const blower = (o) => Object.assign({ c: '#6a5a4a', hat: 'goggles', belt: '#3a2a20', shoe: '#2a1e16', seed: 49, h: 1.76, expr: 'smile', must: '#5a3a22' }, o);
const fan = (o) => Object.assign({ c: '#2f8a4a', hat: 'wool', belt: null, shoe: '#2a1e16', seed: 51, h: 1.72, expr: 'grin', pose: 'cheer' }, o);

// auto-fit text labels to the visible width (~3.2 m at the label layer)
const _label0 = label, _stamp0 = stampText, _bub0 = bubbleText;
function fitSize(txt, size, maxW = 3.1) { X.save(); X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; X.restore(); return w > maxW ? size * maxW / w : size; }
label = (x, y, z, t0, txt, size = .3, fill = '#ffe14d') => _label0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size), fill);
stampText = (x, y, z, t0, txt, size = .45, c = '#ff5a4a') => _stamp0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size, 2.4), c);
bubbleText = (x, y, z, t0, txt, s = 1, fill, tc) => { const w = fitSize(txt, .62, 3.2 / s) / .62; _bub0(x, y, z, t0, txt, s * w, fill, tc); };
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), br = B('rule'), bw = B('why'), bl = B('legend'), bs = B('shop'), bi = B('hit'), bu = B('survey'), bp = B('payoff');
  const tMil = w('Millionen'), tGurke = w('Gurke'), tBaum = w('Weihnachtsbaum'), tUnd = w('Und'), tSicher = w('sicher'), tDeutsch = w('deutscher'), tAlt = w('alter'), tBrauch = w('Brauch'), tNur = w('Nur'), tDeutschen = w('Deutschen'), tNichts = w('nichts'),
    tGruene = w('grüne', br.s), tGlas = w('Glas', br.s), tVers = w('versteckt'), tWer = w('Wer', br.s), tMorgen = w('Weihnachtsmorgen'), tFindet = w('findet'), tExtra = w('Extra-Geschenk'), tOder = w('Oder'), tAusp = w('auspacken'),
    tWeiss = w('Weißt'), tGurke3 = w('Gurke', bw.s), tGruen = w('Grün'), tGruenen = w('grünen'), tPerf = w('perfekte'), tVersteck = w('Versteck'),
    tWoher = w('woher'), tLeg = w('Legende', bl.s), tBayern = w('Bayern'), tBk = w('Bürgerkrieg'), tEr = w('Er', bl.s), tGef = w('Gefangenschaft'), tKrank = w('krank'), tEr2 = w('Er', tKrank), tSauer = w('saure'), tUnd3 = w('Und', tSauer), tGesund = w('gesund'), tBew = w('Beweise'), tKeine = w('keine', bl.s),
    tWahr = w('Wahrscheinlicher'), t1880 = w('1880'), tWool = w('Woolworth'), tDeu2 = w('Deutschland', bs.s), tAmerika = w('Amerika', bs.s), tFr = w('Früchte'), tNuesse = w('Nüsse'), tGem = w('Gemüse'), tUnd4 = w('Und', tGem), tGeschichte = w('Geschichte', bs.s), tBesser = w('besser'),
    tHit = w('Hit'), tMich = w('Michigan'), tWelt = w('Welthauptstadt'), tWg = w('Weihnachtsgurke', bi.s), tFest = w('Gurkenfest'),
    tInD = w('Deutschland', bu.s), t2016 = w('2016'), tUmfr = w('Umfrage'), t91 = w('91'), tNie = w('nie', bu.s), tGehoert = w('gehört'), tNur2 = w('Nur', bu.s), t2 = w('2', bu.s), tHaengen = w('hängen', bu.s),
    tDeutschest = w('deutscheste'), tAmer = w('Amerikas'), tEins = w('eins'), tAmerik = w('amerikanisch'), tNur3 = w('Nur', bp.s), tGlasG = w('Glasgurken'), tHeute = w('heute', bp.s), tDeu3 = w('Deutschland', bp.s), tGebl = w('geblasen'), tFuer = w('Für', bp.s), tAmi = w('Amerikaner', bp.s);
  KICKS = [{ t: tMil, a: 8 }, { t: tGurke, a: 12 }, { t: tDeutsch, a: 9 }, { t: tBrauch, a: 7 }, { t: tDeutschen, a: 8 }, { t: tNichts, a: 14 }, { t: tGlas, a: 6 }, { t: tVers, a: 8 }, { t: tFindet, a: 8 }, { t: tExtra, a: 10 }, { t: tAusp, a: 7 },
    { t: tGurke3, a: 9 }, { t: tGruen, a: 6 }, { t: tVersteck, a: 11 }, { t: tLeg, a: 9 }, { t: tBayern, a: 7 }, { t: tBk, a: 9 }, { t: tGef, a: 10 }, { t: tKrank, a: 10 }, { t: tSauer, a: 8 }, { t: tGesund, a: 10 }, { t: tBew, a: 12 },
    { t: t1880, a: 10 }, { t: tWool, a: 7 }, { t: tFr, a: 6 }, { t: tNuesse, a: 6 }, { t: tGem, a: 6 }, { t: tBesser, a: 11 }, { t: tHit, a: 9 }, { t: tWelt, a: 10 }, { t: tFest, a: 12 },
    { t: t2016, a: 8 }, { t: t91, a: 14 }, { t: tGehoert, a: 8 }, { t: t2, a: 10 }, { t: tDeutschest, a: 7 }, { t: tAmerik, a: 15 }, { t: tGebl, a: 8 }, { t: tAmi, a: 12 }];
  TREMORS = [{ a: tNichts - .1, b: tNichts + .8, amp: 2.4 }, { a: tGef - .1, b: tKrank + .7, amp: 2.2 }, { a: tBew - .1, b: tBew + .8, amp: 2.6 }, { a: t91 - .1, b: t91 + .9, amp: 2.6 }, { a: tAmerik - .1, b: tAmerik + .9, amp: 3 }];
  DANGER = [tNichts, tKrank, tBew, t91];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const L1 = -4.6, L2 = -3.95, LZ = -2.2;
  SHOTS = [
    // 0 millions of Americans hang a pickle on the tree
    { s: 0, e: tUnd - .05, light: () => ({ night: .35, gold: .3 }), cam: C(0, tUnd, -10.4, -9.4, -2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(.9, -2.1, .85);
        const u = ramp(t, tGurke - .9, .9), hx = lerp(-.4, .35, u), hy = lerp(-1.9, -2.15, u);
        person(usDad({ x: -.9, z: -2.6, face: 1, pose: u < 1 ? 'point' : 'cheer', expr: t > tGurke ? 'grin' : 'smile' }));
        pickle(u < 1 ? hx : .55, u < 1 ? hy : -1.95 + Math.sin(T * 3) * .03, -2.15, .5, u < 1 ? -.6 : .25, 1, 0);
        person(usKid({ x: -.2, z: -2.7, face: 1, pose: 'up' }));
        if (t > tMil - .1) label(0, L1, LZ, tMil, 'MILLIONEN AMERIKANER', .32, '#ffffff');
        if (t > tGurke - .1) { stampText(0, L2, -2.1, tGurke, 'EINE GURKE?!', .48, '#8aff6a'); sparkle(.55, -1.95, -2.15, tGurke, .5, 6); } } },
    // 1 they are sure: old German custom
    { s: tUnd - .05, e: tNur - .05, light: () => ({ night: .35, gold: .3 }), cam: C(tUnd, tNur, -9.6, -8.9, 2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(1.2, -2.0, .85); pickle(.95, -1.7, -2.05, .45, .25);
        person(usDad({ x: -.5, z: -2.6, face: 1, pose: t > tDeutsch ? 'wave' : 'point', expr: 'grin' })); person(usMom({ x: .35, z: -2.65, face: -1, pose: 'hold', expr: 'smile' }));
        if (t > tSicher - .1) label(0, L1, LZ, tSicher, 'GANZ SICHER:', .34, '#ffffff');
        if (t > tAlt - .1) stampText(0, L2, -2.1, tAlt, 'ALTER DEUTSCHER BRAUCH!', .3, '#ffe14d'); } },
    // 2 only the Germans know nothing about it
    { s: tNur - .05, e: br.s, light: () => ({ gold: .25 }), cam: C(tNur, br.s, -10.0, -9.0, -2),
      draw: t => { bgPass({ de: true }); xtree(0, -1.9, .8); const sh = t > tNichts - .1;
        person(deMan({ x: -1.0, z: -2.6, face: 1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'neutral' })); person(deWoman({ x: 1.0, z: -2.6, face: -1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'neutral' }));
        if (t > tDeutschen - .1) label(0, L1, LZ, tDeutschen, 'UND DIE DEUTSCHEN?', .34, '#ffffff');
        if (sh) { stampText(0, L2, -2.1, tNichts, 'KEINE AHNUNG!', .44, '#ff5a4a'); qmarks(-1.0, -2.55, -2.3, tNichts, 3, .3); qmarks(1.0, -2.45, -2.3, tNichts + .15, 3, .3); } } },
    // 3 glass pickle hidden deep in the tree
    { s: br.s, e: tWer - .05, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: br.s, x: .1, y: -1.6, z: -9.4, hy: 250, roll: -1 }, { t: tWer, x: .2, y: -1.7, z: -8.6, hy: 245, roll: 1 }]),
      draw: t => { bgPass({ us: true }); warmGlow(.3); xtree(.75, -2.0, 1.0);
        const u = ramp(t, tVers - .8, .9), px = lerp(-.3, .7, u), py = lerp(-2.0, -1.55, u);
        person(usMom({ x: -.8, z: -2.6, face: 1, pose: u < 1 ? 'point' : 'hold', expr: 'grin' }));
        pickle(px, py, -2.05, .45, lerp(-.8, .3, u), eob((t - tGruene + .2) / .3), u > .95 ? 0 : 0);
        if (t > tGlas - .1) label(0, L1, LZ, tGlas, 'GURKE AUS GLAS', .36, '#8aff6a');
        if (t > tVers - .1) stampText(0, L2, -2.1, tVers, 'TIEF IM BAUM VERSTECKT', .28, '#ffe14d'); } },
    // 4 first to find it gets an extra present
    { s: tWer - .05, e: bw.s, light: () => ({ gold: .55 }), cam: C(tWer, bw.s, -10.2, -9.4, 2),
      draw: t => { bgPass({ us: true }); warmGlow(.5); xtree(1.1, -2.0, .85); const f = t > tFindet;
        if (!f) pickle(1.0, -1.45, -2.05, .4, .3);
        person(usKid({ x: -.3, z: -2.6, face: 1, pose: f ? 'cheer' : 'idle', item: f ? 'pickle' : 'mag', walk: f ? null : t * 7, expr: f ? 'grin' : 'smile' }));
        person(usKid2({ x: -1.3, z: -2.7, face: 1, pose: f ? 'shock' : 'point', expr: f ? 'shock' : 'smile' }));
        giftBox(.55, 0, -2.3, .55, eob((t - tExtra) / .35), '#3a6ad0', '#f0c030'); giftBox(.95, 0, -2.25, .4, eob((t - tExtra - .15) / .35));
        if (t > tMorgen - .1) label(0, L1, LZ, tMorgen, 'WEIHNACHTSMORGEN', .34, '#ffffff');
        if (t > tExtra - .1) { stampText(0, L2, -2.1, tExtra, 'EXTRA-GESCHENK!', .4, '#ffe14d'); sparkle(.6, -.6, -2.3, tExtra, .5, 7); }
        if (t > tOder - .1) label(0, -3.35, LZ, tOder, 'ODER: ZUERST AUSPACKEN', .26, '#8aff6a'); } },
    // 5 why a pickle? green in green
    { s: bw.s, e: bl.s, light: () => ({ night: .3, gold: .2 }), cam: t => keys(t, [{ t: bw.s, x: .2, y: -1.8, z: -8.6, hy: 250, roll: 0 }, { t: tGruen, x: .2, y: -1.7, z: -7.4, hy: 250, roll: 2 }, { t: bl.s, x: .25, y: -1.65, z: -6.9, hy: 250, roll: -2 }]),
      draw: t => { bgPass({ us: true }); xtree(.2, -2.0, 1.1); pickle(.45, -1.5, -2.05, .45, .35);
        person(usKid2({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'mag', expr: t > tVersteck ? 'grin' : 'worried' }));
        if (t > tWeiss - .1) qmarks(-.9, -1.8, -2.3, tWeiss, 3, .28);
        if (t > tGurke3 - .1) label(0, L1 + .5, LZ, tGurke3, 'WARUM EINE GURKE?', .25, '#ffffff');
        if (t > tGruen - .1) stampText(0, L2 + .4, -2.1, tGruen, 'GRÜN IM GRÜNEN', .28, '#8aff6a');
        if (t > tPerf - .1) ring(.45, -1.5, -2.05, .38, tPerf);
        if (t > tVersteck - .1) label(.1, -.55, -2.2, tVersteck, 'PERFEKTES VERSTECK', .22, '#ffe14d'); } },
    // 6 legend: Bavarian soldier in US civil war
    { s: bl.s, e: tEr - .05, light: () => ({ night: .6 }), cam: C(bl.s, tEr, -10.4, -9.6, -2),
      draw: t => { bgPass({ camp: true }); campfire(1.2, -2.0);
        person(soldier({ x: -.4, z: -2.6, face: 1, pose: 'idle', expr: 'neutral', item: 'spear' }));
        if (t > tLeg - .1) stampText(0, L1, -2.1, tLeg, 'DIE LEGENDE', .42, '#ffe14d');
        if (t > tBayern - .1) label(0, L2, LZ, tBayern, 'SOLDAT AUS BAYERN', .32, '#ffffff');
        if (t > tBk - .1) label(0, -3.35, LZ, tBk, 'US-BÜRGERKRIEG', .3, '#ff8a6a'); } },
    // 7 captured and seriously ill
    { s: tEr - .05, e: tEr2 - .05, light: () => ({ night: .65 }), cam: C(tEr, tEr2, -9.6, -8.9, 2),
      draw: t => { bgPass({ camp: true }); fence(-1.6);
        person(guard({ x: 1.6, z: -2.0, face: -1, pose: 'idle', item: 'spear' }));
        person(soldier({ x: -.3, z: -2.6, face: 1, pose: 'idle', lean: t > tKrank ? 14 : 0, expr: t > tKrank ? 'worried' : 'neutral', c: '#4a5272' }));
        if (t > tGef - .1) stampText(0, L1, -2.1, tGef, 'GEFANGEN', .48, '#ff5a4a');
        if (t > tKrank - .1) label(0, L2, LZ, tKrank, 'SCHWER KRANK', .4, '#ffffff'); } },
    // 8 asks for a sour pickle — and recovers
    { s: tEr2 - .05, e: tBew - .05, light: () => ({ night: .6 }), cam: C(tEr2, tBew, -9.4, -8.8, -2),
      draw: t => { bgPass({ camp: true }); fence(-1.6); campfire(1.4, -2.2); const ok = t > tGesund;
        person(soldier({ x: -.5, z: -2.6, face: 1, pose: ok ? 'cheer' : 'hold', lean: ok ? 0 : 12, expr: ok ? 'grin' : 'worried', item: t > tUnd3 ? 'pickle' : null, c: '#4a5272' }));
        if (t > tSauer - .4 && t < tUnd3) bubbleText(.1, -3.0, -2.3, tSauer - .4, 'Saure Gurke, bitte…', .8);
        if (ok) { sparkle(-.5, -2.0, -2.3, tGesund, .6, 8); stampText(0, L2, -2.1, tGesund, 'WIEDER GESUND!', .42, '#8aff6a'); } } },
    // 9 no evidence
    { s: tBew - .05, e: bs.s, light: () => ({ night: .6 }), cam: C(tBew, bs.s, -9.8, -9.2, 2),
      draw: t => { bgPass({ camp: true }); fence(-1.6);
        person(soldier({ x: -.5, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', item: 'pickle', c: '#4a5272' }));
        if (t > tBew - .1) label(0, L1, LZ, tBew, 'BEWEISE?', .5, '#ffffff');
        if (t > tKeine - .1) { stampText(0, L2, -2.1, tKeine, 'KEINE!', .6, '#ff5a4a'); crossMark(-.5, -2.0, -2.2, tKeine + .1, .6); qmarks(-.5, -2.6, -2.3, tKeine, 3, .3); } } },
    // 10 more likely: around 1880 Woolworth imports German glass ornaments
    { s: bs.s, e: tFr - .05, light: () => ({ gold: .15 }), cam: C(bs.s, tFr, -10.6, -9.6, -2),
      draw: t => { bgPass({ harbor: true });
        const u = ramp(t, tDeu2 - .3, 1.0); crate(-.2, -2.25, .9, 'GLAS · ZERBRECHLICH'); crate(lerp(2.6, 1.0, u), -2.3, .8, 'AUS DEUTSCHLAND');
        person(merchant({ x: -1.3, z: -2.6, face: 1, pose: t > tAmerika ? 'cheer' : 'point' }));
        if (t > tWahr - .1) label(0, L1, LZ, tWahr, 'WAHRSCHEINLICHER:', .32, '#ffffff');
        if (t > t1880 - .1) stampText(0, L2, -2.1, t1880, 'UM 1880', .5, '#ffe14d');
        if (t > tWool - .1) label(0, -3.35, LZ, tWool, 'HÄNDLER IN DEN USA', .28, '#8ad0ff'); } },
    // 11 fruits, nuts and vegetables of glass
    { s: tFr - .05, e: tUnd4 - .05, light: () => ({ gold: .3 }), cam: C(tFr, tUnd4, -9.4, -8.8, 2),
      draw: t => { bgPass({ shop: true }); crate(0, -2.3, 1.1, 'AUS DEUTSCHLAND', ramp(t, tFr - .3, .4));
        glassThing('apple', -.8, -2.3, -2.25, 1, eob((t - tFr) / .35)); glassThing('pear', -.3, -2.6, -2.25, 1, eob((t - tFr - .2) / .35));
        glassThing('nut', .25, -2.4, -2.25, 1, eob((t - tNuesse) / .35)); glassThing('carrot', .8, -2.5, -2.25, 1, eob((t - tGem) / .35)); pickle(.1, -1.75, -2.2, .55, -.2, eob((t - tGem - .2) / .35));
        for (const [tt, x, y] of [[tFr, -.8, -2.3], [tNuesse, .25, -2.4], [tGem, .8, -2.5]]) sparkle(x, y, -2.25, tt, .4, 5);
        if (t > tFr - .1) label(0, L1, LZ, tFr, 'FRÜCHTE · NÜSSE · GEMÜSE', .26, '#ffffff');
        if (t > tGem - .1) stampText(0, L2, -2.1, tGem, 'ALLES AUS GLAS', .38, '#8ad0ff'); } },
    // 12 a glass pickle sells better with a story
    { s: tUnd4 - .05, e: bi.s, light: () => ({ gold: .45 }), cam: C(tUnd4, bi.s, -9.8, -9.0, -2),
      draw: t => { bgPass({ shop: true }); warmGlow(.3);
        person(merchant({ x: -.6, z: -2.6, face: 1, pose: 'hold', item: 'pickle', expr: t > tBesser ? 'grin' : 'smile' }));
        book(.75, -1.6, -2.3, .7, eob((t - tGeschichte) / .35), 'LEGENDE|DER|GURKE');
        if (t > tBesser - .1) coinRain(tBesser, -2.4, 26, .3, 2.6);
        if (t > tGeschichte - .1) label(0, L1, LZ, tGeschichte, 'GURKE + GESCHICHTE', .32, '#8aff6a');
        if (t > tBesser - .1) stampText(0, L2, -2.1, tBesser, 'VERKAUFT SICH!', .42, '#ffe14d'); } },
    // 13 hit – Michigan world capital, pickle festival
    { s: bi.s, e: bu.s, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bi.s, x: 0, y: -1.6, z: -11.4, hy: 250, roll: -1 }, { t: bu.s, x: 0, y: -1.6, z: -10.2, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ mi: true }); snowfall(50);
        if (t > tFest - .2) for (let i = 0; i < 4; i++) firework(-1.6 + i * 1.1, -4.2 + (i % 2) * .4, -1.6, tFest + i * .25, ['#8aff6a', '#ffd24a', '#ff6a5a', '#6ad0ff'][i], .7);
        const fest = t > tFest - .1;
        person(fan({ x: -1.4, z: -2.6, face: 1, seed: 51, pose: fest ? 'cheer' : 'wave' })); person(fan({ x: 1.4, z: -2.6, face: -1, seed: 53, c: '#c8382e', hat: 'beanie', pose: fest ? 'cheer' : 'wave' }));
        person(fan({ x: 0, z: -2.65, face: 1, seed: 55, c: '#3a6ad0', hat: 'hair', pose: 'carry', item: 'bigpickle', h: 1.78 }));
        const wl = t > tWelt - .1;
        if (!wl && t > tHit - .1) stampText(0, L1, -2.1, tHit, 'EIN HIT!', .5, '#ffe14d');
        if (!wl && t > tMich - .1) label(0, L2, LZ, tMich, 'MICHIGAN, USA', .34, '#ffffff');
        if (wl) { stampText(0, L1, -2.1, tWelt, 'WELTHAUPTSTADT', .45, '#ffe14d'); label(0, L2, LZ, tWelt + .3, 'DER WEIHNACHTSGURKE', .34, '#8aff6a'); }
        if (fest) label(0, -.45, LZ, tFest, 'MIT GURKENFEST!', .3, '#8aff6a'); } },
    // 14 and in Germany? survey 2016
    { s: bu.s, e: t91 - .05, light: () => ({ gold: .45 }), cam: C(bu.s, t91, -10.0, -9.2, -2),
      draw: t => { bgPass({ street: true });
        person(reporter({ x: -1.0, z: -2.6, face: 1 })); person(deWoman({ x: .9, z: -2.6, face: -1, pose: 'idle', expr: 'neutral', hat: 'scarf', c: '#4a6a8a' }));
        if (t > tUmfr - .4) bubbleText(0, -3.0, -2.3, tUmfr - .3, 'Weihnachtsgurke?', .8);
        if (t > tInD - .1) label(0, L1, LZ, tInD, 'UND IN DEUTSCHLAND?', .32, '#ffffff');
        if (t > t2016 - .1) stampText(0, L2, -2.1, t2016, 'UMFRAGE 2016', .42, '#ffe14d'); } },
    // 15 91 % never heard of it, only 2 % hang one
    { s: t91 - .05, e: bp.s, light: () => ({ gold: .4 }), cam: C(t91, bp.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ street: true }); const two = t > t2 - .1;
        const crowd = [[-1.5, deMan, {}], [-.75, deWoman, { hat: 'scarf', c: '#4a6a8a' }], [0, deMan, { seed: 37, c: '#7a5a3a', hat: 'fedora', must: null }], [.75, deWoman, { seed: 39, c: '#a85a3a', hat: 'hair' }], [1.5, deMan, { seed: 61, c: '#3a6a5a', hat: 'wool', must: null }]];
        crowd.forEach(([x, fn, o], i) => { const hero = i === 3 && two; person(fn(Object.assign({ x, z: -2.6 - (i % 2) * .1, face: x < 0 ? 1 : -1, pose: hero ? 'cheer' : 'shock', expr: hero ? 'grin' : 'shock', item: hero ? 'pickle' : null, h: 1.6 + rnd(i) * .2 }, o)));
          if (!hero) qmarks(x, -2.3, -2.4, t91 + .2 + i * .1, 1, .3); });
        if (two) sparkle(.75, -2.2, -2.4, t2, .5, 6);
        numberCount(0, L1 + .2, LZ, t91, .8, 91, .7, '#ff5a4a', ' %');
        if (t > tNie - .1) label(0, L2 + .35, LZ, tNie, 'NOCH NIE GEHÖRT', .32, '#ffffff');
        if (two) stampText(.75, -3.0, -2.1, t2, 'NUR 2 %', .4, '#8aff6a'); } },
    // 16 the most German custom in America is ... American
    { s: bp.s, e: tNur3 - .05, light: () => ({ night: .35, gold: .35 }), cam: C(bp.s, tNur3, -10.0, -9.0, -2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(1.0, -2.0, .85); pickle(.85, -1.6, -2.05, .45, .25);
        const am = t > tAmerik - .1;
        person(usDad({ x: -.6, z: -2.6, face: 1, pose: am ? 'shock' : 'wave', expr: am ? 'shock' : 'grin' }));
        if (t > tDeutschest - .1) label(0, L1, LZ, tDeutschest, 'TYPISCH DEUTSCH?', .36, '#ffffff');
        if (am) { crossMark(0, -4.7, -2.15, tAmerik, .9); stampText(0, L2, -2.1, tAmerik, 'AMERIKANISCH!', .46, '#ff5a4a'); } } },
    // 17 only the glass pickles are still blown in Germany – for the Americans
    { s: tNur3 - .05, e: bp.e, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tNur3, x: 0, y: -1.5, z: -10.2, hy: 250, roll: 1 }, { t: tGebl + .3, x: 0, y: -1.55, z: -9.4, hy: 245, roll: -1 }, { t: bp.e, x: 0, y: -1.6, z: -9.0, hy: 245, roll: -2 }]),
      draw: t => { bgPass({ work: true }); const b = .6 + .5 * ramp(t, tGebl - .3, 1.2);
        person(blower({ x: -.95, z: -2.6, face: 1, pose: 'push', item: 'blowpipe', blow: b, glow: clamp(1 - ramp(t, tFuer, 1), .15, 1) }));
        const n = Math.floor(clamp((t - tFuer) / .18, 0, 6)); for (let i = 0; i < 3; i++) crate(-.1 + i * .95, -2.35, .7, 'USA', 1);
        for (let i = 0; i < n; i++) pickle(-.3 + (i % 3) * .95, -.7 - Math.floor(i / 3) * .12, -2.36, .35, (rnd(i) - .5) * .6);
        if (t > tDeu3 - .1) label(0, L1, LZ, tDeu3, 'GEBLASEN IN DEUTSCHLAND', .28, '#ffffff');
        if (t > tAmi - .1) stampText(0, L2, -2.1, tAmi, 'FÜR DIE USA', .46, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
