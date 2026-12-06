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
// Die erste Weihnachtskarte (London 1843) – Henry Cole, Penny Post, Horsley, Skandal um das Kind mit dem Weinglas
// ---------- hats ----------
const _hatK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'post') { // victorian postman: tall dark hat with visor and red band
    rect(-.34 * hw, top - .42 * HH, .68 * hw, .56 * HH); X.fillStyle = col('#1e2236', 0, 0); X.fill(); X.stroke();
    rect(-.34 * hw, top + .02 * HH, .68 * hw, .1 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.36 * hw, top + .15 * HH, .26 * hw, .06 * HH, 0, 0, PI); X.fillStyle = col('#141626', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'beret') { X.beginPath(); X.ellipse(-.08 * hw, top + .06 * HH, .56 * hw, .2 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.stroke();
    ell(-.08 * hw, top - .14 * HH, .05 * hw, .06 * HH); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .22 * HH, .58 * hw, .46 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#3a3048', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, hy + .1 * HH); X.quadraticCurveTo(0, hy + .5 * HH, .4 * hw, hy + .1 * HH); X.strokeStyle = col('#e9dfc4', 0, 0); X.lineWidth = .025; X.stroke(); X.restore(); return; }
  if (t === 'curly') { for (let i = 0; i < 7; i++) { const a = PI + i / 6 * PI; ell(Math.cos(a) * .4 * hw, top + .22 * HH + Math.sin(a) * .3 * HH, .14 * hw, .12 * HH); X.fillStyle = col('#c88a3a', 0, 0); X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'greytop') { rect(-.62 * hw, top + .08 * HH, 1.24 * hw, .08 * HH); X.fillStyle = col('#5a5260', 0, 0); X.fill(); X.stroke();
    rect(-.36 * hw, top - .5 * HH, .72 * hw, .6 * HH); X.fillStyle = col('#6a6270', 0, 0); X.fill(); X.stroke(); rect(-.36 * hw, top - .02 * HH, .72 * hw, .08 * HH); X.fillStyle = col('#2a2a34', 0, 0); X.fill(); X.restore(); return; }
  X.restore(); return _hatK(t, hy, HH, hw, f, lift);
};

// ---------- the 1843 card (unit width 1, height .63) ----------
function miniFig(x, y, s, c, glass = 0, grey = false) {
  ell(x, y + .055 * s, .036 * s, .05 * s); X.fillStyle = grey ? '#9a958c' : c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .004; X.stroke();
  bean(x, y - .02 * s, .05 * s, .056 * s); X.fillStyle = grey ? '#ece8de' : '#fdf3e6'; X.fill(); X.stroke();
  for (const sx of [-1, 1]) { ell(x + .004 * s + sx * .01 * s, y - .022 * s, .003 * s, .0045 * s); X.fillStyle = PLUM; X.fill(); }
  if (glass) { const gx = x + glass * .035 * s, gy = y - .03 * s; X.beginPath(); X.moveTo(gx, gy + .03 * s); X.lineTo(gx, gy); X.strokeStyle = '#8a8a90'; X.lineWidth = .003 * s; X.stroke();
    X.beginPath(); X.moveTo(gx - .012 * s, gy - .025 * s); X.lineTo(gx + .012 * s, gy - .025 * s); X.lineTo(gx, gy); X.closePath(); X.fillStyle = grey ? '#8a8580' : '#b0182a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .002 * s; X.stroke(); }
}
const CARD_KID = [.115, -.02];
function xmasCard(x, y, z, w, k = 1, o = {}) {
  if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(w * k, w * k);
  // paper
  rect(-.5 + .012, -.315 + .014, 1, .63); X.fillStyle = 'rgba(20,10,20,.35)'; X.fill();
  rect(-.5, -.315, 1, .63); X.fillStyle = '#f3ead2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .012; X.stroke();
  rect(-.48, -.295, .96, .59); X.strokeStyle = '#a8865a'; X.lineWidth = .004; X.stroke();
  const ck = o.color ?? 1, side = o.side ?? 1, cen = o.center ?? 1;
  // side panels (black & white charity scenes)
  if (side > 0) { X.globalAlpha = side;
    for (const sd of [-1, 1]) { const cx = sd * .345; rect(cx - .115, -.24, .23, .42); X.fillStyle = '#e9e4d6'; X.fill(); X.strokeStyle = '#6a6258'; X.lineWidth = .004; X.stroke();
      miniFig(cx - .05, -.02, 1.1, '#888', 0, true); miniFig(cx + .05, .04, .85, '#888', 0, true);
      if (sd < 0) { ell(cx, .01, .022, .014); X.fillStyle = '#c8b48a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .003; X.stroke(); } // bread
      else { rect(cx - .01, -.01, .045, .06); X.fillStyle = '#7a7268'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .003; X.stroke(); } // coat
      X.beginPath(); for (let i = 0; i < 6; i++) { X.moveTo(cx - .1, .13 + i * .008); X.lineTo(cx + .1, .13 + i * .008); } X.strokeStyle = 'rgba(90,80,70,.35)'; X.lineWidth = .002; X.stroke(); }
    X.globalAlpha = 1; }
  // trellis frame
  X.beginPath(); X.moveTo(-.205, .2); X.lineTo(-.205, -.17); X.quadraticCurveTo(0, -.34, .205, -.17); X.lineTo(.205, .2);
  X.strokeStyle = '#6a4a2a'; X.lineWidth = .014; X.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13; const a = u * PI; const lx = -.205 * Math.cos(a) * (u < .5 ? 1 : 1), ly = -.17 - Math.sin(a) * .075;
    ell(lx, ly, .012, .007, a); X.fillStyle = '#3a7a3a'; X.fill(); }
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { ell(sd * .205, -.12 + i * .055, .007, .012); X.fillStyle = '#3a7a3a'; X.fill(); }
  // centre panel (hand-coloured family toast)
  if (cen > 0) { X.save(); X.beginPath(); X.moveTo(-.195, .195); X.lineTo(-.195, -.165); X.quadraticCurveTo(0, -.325, .195, -.165); X.lineTo(.195, .195); X.closePath(); X.clip();
    X.globalAlpha = cen; rect(-.2, -.33, .4, .53); X.fillStyle = '#efd8a8'; X.fill();
    rect(-.2, -.33, .4, .2); X.fillStyle = '#d8b07a'; X.fill();
    const fam = [[-.15, -.03, 1, '#3a5a8a', -1], [-.09, -.05, 1.05, '#8a3a4a', 1], [-.025, -.04, 1.05, '#4a6a3a', 1], [.045, -.045, 1.0, '#6a3a7a', 1]];
    for (const [fx, fy, s, c, g] of fam) miniFig(fx, fy, s, c, g);
    miniFig(CARD_KID[0] + .02, CARD_KID[1] + .025, .72, '#c8582e', -1); // the little one with the wine glass
    rect(-.2, .07, .4, .05); X.fillStyle = '#7a4a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .004; X.stroke();
    rect(-.2, .12, .4, .08); X.fillStyle = '#f6f0e0'; X.fill();
    for (const px of [-.12, -.02, .08]) { ell(px, .065, .025, .01); X.fillStyle = '#e8e0d0'; X.fill(); X.stroke(); }
    if (ck < 1) { X.globalAlpha = (1 - ck) * .9; rect(-.2, -.33, .4, .53); X.fillStyle = '#ddd7ca'; X.fill(); }
    X.restore(); X.globalAlpha = 1; }
  // greeting
  X.save(); X.translate(0, .262); X.scale(.001, .001); X.font = '800 30px Poppins'; X.textAlign = 'center'; X.fillStyle = '#7a2230';
  X.fillText('A Merry Christmas and a Happy New Year to You', 0, 0); X.textAlign = 'left'; X.restore();
  if (o.hl) { const u = o.hl, p = 1 + .08 * Math.sin(T * 9); ell(CARD_KID[0], CARD_KID[1], .05 * p * eob(u), .05 * p * eob(u)); X.strokeStyle = PLUM; X.lineWidth = .014; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .008; X.stroke(); }
  if (o.hlSide) { for (const sd of [-1, 1]) { rect(sd * .345 - .12, -.245, .24, .43); X.strokeStyle = '#ffe14d'; X.lineWidth = .01 * o.hlSide; X.stroke(); } }
  X.restore();
}

// ---------- props ----------
function ringK(x, y, z, r, t0) { if (T < t0) return; const u = (T - t0); setLayer(z, 0); const p = 1 + .08 * Math.sin(u * 9); ell(x, y, r * p * eob(u / .3), r * .8 * p * eob(u / .3));
  X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .055; X.stroke(); }
function magnifierK(x, y, z, s = 1, rot = .5) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rect(-.04, .2, .08, .45); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, 0, .22, .22); X.fillStyle = 'rgba(190,230,255,.35)'; X.fill(); X.lineWidth = .06; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .035; X.strokeStyle = '#c8a030'; X.stroke(); X.restore(); }
function fireplace(x, z) { setLayer(z, 0); rect(x - 1.2, -1.9, 2.4, 1.9); fillInk(col('#a89a8a'), 2.6, PLUM); rect(x - .8, -1.3, 1.6, 1.3); X.fillStyle = col('#2a1a14'); X.fill();
  for (let i = 0; i < 3; i++) { const fl = 1 + Math.sin(T * 11 + i * 2) * .15; X.beginPath(); X.ellipse(x + (i - 1) * .22, -.3, .14, .3 * fl, 0, 0, 2 * PI); X.fillStyle = ['#ff8a2a', '#ffc84a', '#ff6a2a'][i]; X.fill(); }
  lightPool(x, -.5, z, 2.2, '255,150,60', .45); rect(x - 1.35, -2.0, 2.7, .14); fillInk(col('#8a7a6a'), 2.4, PLUM); }
function bookshelf(x, z) { setLayer(z, 0); rect(x - 1, -3.2, 2, 3.2); fillInk(col('#5a3a24'), 2.6, PLUM);
  for (let r = 0; r < 4; r++) { rect(x - .92, -3.05 + r * .78, 1.84, .06); X.fillStyle = col('#3a2416'); X.fill();
    for (let i = 0; i < 9; i++) { const bh = .45 + rnd(i + r * 9) * .2; rect(x - .88 + i * .2, -2.4 + r * .78 - bh + .4, .17, bh); X.fillStyle = col(['#8a2a2a', '#2a4a6a', '#3a6a3a', '#8a6a2a'][(i + r) % 4]); X.fill(); ink(1.2, PLUM); } } }
function clockK(x, y, z, s, spin = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, .5, .5); X.fillStyle = col('#f4ecd8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; rect(Math.sin(a) * .4 - .015, -Math.cos(a) * .4 - .015, .03, .03); X.fillStyle = PLUM; X.fill(); }
  const a1 = spin * 2 * PI, a2 = spin * 2 * PI / 12; X.lineCap = 'round';
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(a1) * .36, -Math.cos(a1) * .36); X.strokeStyle = '#c8282e'; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(a2) * .24, -Math.cos(a2) * .24); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.restore(); }
function easel(x, z) { setLayer(z, 0); X.lineCap = 'round';
  X.beginPath(); X.moveTo(x - .55, 0); X.lineTo(x - .05, -2.6); X.moveTo(x + .55, 0); X.lineTo(x + .05, -2.6); X.moveTo(x, -2.4); X.lineTo(x + .1, 0); X.strokeStyle = col('#7a5232'); X.lineWidth = .08; X.stroke();
  rect(x - .75, -1.05, 1.5, .08); fillInk(col('#8a6240'), 2.2, PLUM); }
function pressK(x, z, phase = 0) { setLayer(z, 0); for (const dx of [-.8, .8]) { rect(x + dx - .1, -2.6, .2, 2.6); fillInk(col('#4a3a32'), 2.6, PLUM); }
  rect(x - .95, -2.8, 1.9, .3); fillInk(col('#3a2e28'), 2.6, PLUM); const py = -1.6 + Math.abs(Math.sin(phase)) * .35;
  rect(x - .06, -2.5, .12, py + 2.5); X.fillStyle = col('#8a8a92'); X.fill(); rect(x - .6, py, 1.2, .14); fillInk(col('#6a6a72'), 2.4, PLUM);
  rect(x - .75, -1.1, 1.5, .12); fillInk(col('#7a5a3a'), 2.4, PLUM); rect(x - .7, -.98, .1, .98); X.fill(); rect(x + .6, -.98, .1, .98); X.fill();
  X.save(); X.translate(x + .95, -2.2); X.rotate(phase); X.beginPath(); for (let i = 0; i < 4; i++) { const a = i * PI / 2; X.moveTo(0, 0); X.lineTo(Math.cos(a) * .45, Math.sin(a) * .45); } X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.restore(); }
function cardStack(x, z, n, s = .5) { for (let i = 0; i < n; i++) xmasCard(x + (rnd(i) - .5) * .06, -1.15 - .02 - i * .03, z, s, 1, { rot: (rnd(i * 3) - .5) * .08, side: 1 }); }
function glassCase(x, z) { setLayer(z, 0); rect(x - .6, -1.0, 1.2, 1.0); fillInk(col('#5a3a2a'), 2.6, PLUM);
  rect(x - .7, -2.4, 1.4, 1.4); X.fillStyle = 'rgba(200,230,255,.18)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(x - .5, -2.3); X.lineTo(x - .2, -2.0); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = .04; X.stroke(); }
function podium(x, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .5, 0); X.lineTo(x - .4, -1.2); X.lineTo(x + .4, -1.2); X.lineTo(x + .5, 0); X.closePath(); fillInk(col('#6a3a2a'), 2.6, PLUM);
  rect(x - .55, -1.3, 1.1, .12); fillInk(col('#8a5a3a'), 2.4, PLUM); }
function bigCoin(x, y, z, r, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * (.75 + .25 * Math.abs(Math.cos(T * 3))), k);
  ell(0, 0, r, r); X.fillStyle = col('#d8dce4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); ell(0, 0, r * .8, r * .8); X.strokeStyle = '#9aa0ad'; X.lineWidth = r * .05; X.stroke();
  X.font = `800 ${r * .5}px Poppins`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#4a4a56'; X.fillText(txt, 0, r * .04); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }
function copperCoin(x, y, z, r, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * (.75 + .25 * Math.abs(Math.cos(T * 3))), k);
  ell(0, 0, r, r); X.fillStyle = col('#c87a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); ell(0, 0, r * .8, r * .8); X.strokeStyle = '#9a5a2a'; X.lineWidth = r * .05; X.stroke();
  X.font = `800 ${r * .55}px Poppins`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#5a2a10'; X.fillText(txt, 0, r * .04); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }

// ---------- worlds ----------
function study() { room({ wall: '#5a4a6a', wall2: '#4e405e', wx: 3.4 }); bookshelf(-3.6, 7.5); fireplace(-.2, 7.5); }
function studio() { room({ wall: '#b89a72', wall2: '#a88a64', wx: -3.2, floor: '#8a6a4a', floor2: '#6a4a30' }); setLayer(8, 0);
  for (const [px, py, c] of [[2.4, -3.6, '#6a8aaa'], [3.6, -3.9, '#aa6a5a']]) { rect(px - .45, py - .35, .9, .7); fillInk(col('#e8dcc0'), 2.2, PLUM); rect(px - .35, py - .25, .7, .5); X.fillStyle = col(c); X.fill(); } }
function printshop() { room({ wall: '#6a5a4a', wall2: '#5e4e40', wx: 3.6 }); setLayer(8, 0); X.beginPath(); X.moveTo(-6, -3.4); X.lineTo(6, -3.4); X.strokeStyle = col('#3a2a20'); X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 7; i++) { const sx = -4.5 + i * 1.5; rect(sx, -3.4, .5, .34); X.fillStyle = col('#f3ead2'); X.fill(); ink(1.6, PLUM); } }
function shopK() { room({ wall: '#7a3a3a', wall2: '#6e3232', wx: -3.4 }); garland(8, -4.3, -8, 8); }
function london() { street(); setLayer(30, 0); for (const x of [-12, -4, 4, 12]) { lamp(x, 30, NIGHT > .3 || GOLD > .3); } }
function hall() { room({ wall: '#4a5a6a', wall2: '#40505e', wx: 3.4 }); }
function auction() { room({ wall: '#7a2a32', wall2: '#6a242a', wx: 4.6 }); setLayer(8, 0);
  for (const [px, py] of [[-3.2, -3.5], [3.0, -3.6]]) { rect(px - .7, py - .55, 1.4, 1.1); fillInk(col('#c8a040'), 2.4, PLUM); rect(px - .55, py - .42, 1.1, .84); X.fillStyle = col(px < 0 ? '#5a7a6a' : '#7a6a9a'); X.fill(); } }
function museum() { room({ wall: '#3a4a5a', wall2: '#34424f', wx: 4.6 }); }
function farWorld(o = {}) { if (o.parlor) return parlor({ wall: '#7a4a5a', wall2: '#6a3e4e' }); if (o.london) return london(); if (o.study) return study(); if (o.studio) return studio();
  if (o.print) return printshop(); if (o.shop) return shopK(); if (o.hall) return hall(); if (o.village) return village(); if (o.auction) return auction(); if (o.museum) return museum(); return room(o); }

// ---------- items ----------
const _itemK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'wine') { const gx = r[0] + .02, gy = r[1] - .12; X.beginPath(); X.moveTo(gx, gy + .12); X.lineTo(gx, gy); X.strokeStyle = '#b8bcc6'; X.lineWidth = .025; X.stroke();
    X.beginPath(); X.moveTo(gx - .08, gy - .16); X.quadraticCurveTo(gx - .08, gy, gx, gy); X.quadraticCurveTo(gx + .08, gy, gx + .08, gy - .16); X.closePath(); X.fillStyle = 'rgba(220,240,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    X.beginPath(); X.moveTo(gx - .075, gy - .08); X.quadraticCurveTo(gx - .07, gy, gx, gy); X.quadraticCurveTo(gx + .07, gy, gx + .075, gy - .08); X.closePath(); X.fillStyle = '#b0182a'; X.fill();
    ell(gx, gy + .12, .06, .015); X.fillStyle = '#b8bcc6'; X.fill(); return; }
  if (t === 'bottle') { const bx = r[0] + .02, by = r[1] - .1; rect(bx - .06, by - .2, .12, .32); X.fillStyle = col('#2a4a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); rect(bx - .025, by - .32, .05, .13); X.fill(); X.stroke(); rect(bx - .05, by - .12, .1, .1); X.fillStyle = '#f3ead2'; X.fill(); return; }
  if (t === 'letter') { X.save(); X.translate(r[0] + .06, r[1] - .06); X.rotate(-.3); envShape(.34, '#f6f0de', 0); X.restore(); return; }
  if (t === 'bag') { ell(r[0] + .05, r[1] + .2, .22, .2); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); X.stroke(); X.save(); X.translate(r[0] + .05, r[1] + .05); envShape(.22, '#f6f0de', 1); X.restore();
    X.beginPath(); X.moveTo(r[0] - .1, r[1] + .05); X.lineTo(-.15, -1.25 * h / 1.75); X.strokeStyle = col('#4a3020', 0, 0); X.lineWidth = .03; X.stroke(); return; }
  if (t === 'card') { X.save(); X.translate(r[0] + .1, r[1] - .2); X.rotate(-.12); X.scale(.5, .5); X.translate(0, 0); const sv = X.getTransform(); X.restore();
    X.save(); X.translate(r[0] + .1, r[1] - .2); X.rotate(-.12); X.scale(.5, .5); rect(-.5, -.315, 1, .63); X.fillStyle = '#f3ead2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    X.beginPath(); X.moveTo(-.2, .2); X.lineTo(-.2, -.17); X.quadraticCurveTo(0, -.34, .2, -.17); X.lineTo(.2, .2); X.closePath(); X.fillStyle = '#e8c890'; X.fill(); X.strokeStyle = '#6a4a2a'; X.lineWidth = .02; X.stroke();
    for (const sd of [-1, 1]) { rect(sd * .345 - .11, -.22, .22, .38); X.fillStyle = '#ddd8cc'; X.fill(); } X.restore(); return; }
  if (t === 'pen') { X.save(); X.translate(r[0], r[1]); X.rotate(-.6 + Math.sin(T * 14) * .15 * (p.write ? 1 : 0)); X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.4); X.strokeStyle = '#3a3a3a'; X.lineWidth = .015; X.stroke();
    X.beginPath(); X.moveTo(0, -.4); X.quadraticCurveTo(.1, -.25, 0, -.05); X.quadraticCurveTo(-.06, -.25, 0, -.4); X.fillStyle = '#f4f4f4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); return; }
  if (t === 'brush') { X.save(); X.translate(r[0], r[1]); X.rotate(.5 + Math.sin(T * 10) * .25); rect(-.015, -.38, .03, .4); X.fillStyle = col('#8a5a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke();
    X.beginPath(); X.ellipse(0, -.42, .025, .05, 0, 0, 2 * PI); X.fillStyle = p.paint || '#c8282e'; X.fill(); X.stroke(); X.restore();
    ell(l[0] - .05, l[1] - .02, .2, .13); X.fillStyle = col('#c8a070', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
    for (const [dx, c] of [[-.12, '#c8282e'], [-.04, '#3a6ad0'], [.06, '#3a8a3a'], [.0, '#f0c030']]) { ell(l[0] - .05 + dx, l[1] - .05 + (dx > 0 ? .05 : 0), .025, .02); X.fillStyle = c; X.fill(); } return; }
  if (t === 'sign') { const sx = r[0], sy = r[1]; X.beginPath(); X.moveTo(sx, sy + .2); X.lineTo(sx, sy - 1.0); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke();
    X.save(); X.translate(sx, sy - 1.15 + Math.sin(T * 6 + (p.seed || 0)) * .03); X.rotate(Math.sin(T * 5 + (p.seed || 0)) * .06); X.scale(p.face || 1, 1);
    rect(-.5, -.28, 1.0, .5); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#b0182a'; const ln = (p.sign || '').split('|'); ln.forEach((s, i) => X.fillText(s, 0, -.04 + i * .16 - (ln.length - 1) * .08)); X.textAlign = 'left'; X.restore(); return; }
  if (t === 'paddle') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0], r[1] - .35); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .04; X.stroke();
    ell(r[0], r[1] - .5, .17, .17); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); X.save(); X.translate(r[0], r[1] - .5); X.scale(p.face || 1, 1);
    X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = '#2a2a34'; X.fillText(p.num || '7', 0, .01); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; return; }
  return _itemK(t, hands, h, p);
};

// ---------- characters (fictional, generic Victorians) ----------
const cole = (o) => Object.assign({ c: '#2a3346', hat: 'tophat', belt: null, shoe: '#1a1410', seed: 11, h: 1.82, expr: 'smile', must: '#5a3a26' }, o);
const postman = (o) => Object.assign({ c: '#b8282e', hat: 'post', belt: '#2a2a34', shoe: '#1a1410', seed: 13, h: 1.76, expr: 'grin' }, o);
const painter = (o) => Object.assign({ c: '#5a7a5a', hat: 'beret', belt: null, shoe: '#2a1a14', seed: 15, h: 1.76, expr: 'smile', must: '#7a5a3a' }, o);
const mother = (o) => Object.assign({ c: '#8a3a4a', hat: 'bun', belt: null, shoe: '#2a1a14', seed: 17, h: 1.66, expr: 'smile' }, o);
const father = (o) => Object.assign({ c: '#3a5a3a', hat: 'hair', belt: null, shoe: '#2a1a14', seed: 19, h: 1.8, expr: 'grin', must: '#4a3020' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.12, c: '#c8582e', hat: 'curly', belt: null, shoe: '#3a2418', seed: 21, expr: 'grin' }, o);
const lady = (o) => Object.assign({ c: '#4a3a5a', hat: 'bonnet', belt: null, shoe: '#1a1410', seed: 23, h: 1.66, expr: 'shock' }, o);
const gent = (o) => Object.assign({ c: '#3a3a44', hat: 'greytop', belt: null, shoe: '#1a1410', seed: 25, h: 1.8, expr: 'shock', must: '#6a6a6a' }, o);
const printer = (o) => Object.assign({ c: '#6a5a4a', hat: 'cap', belt: '#3a2a20', shoe: '#2a1e16', seed: 27, h: 1.74, expr: 'smile' }, o);
const auctioneer = (o) => Object.assign({ c: '#24242e', hat: 'hair', belt: null, shoe: '#1a1410', seed: 29, h: 1.8, expr: 'grin', must: '#3a2a20', item: 'hammer' }, o);
const bidder = (o) => Object.assign({ c: '#3a5a7a', hat: 'fedora', belt: null, shoe: '#1a1410', seed: 31, h: 1.74, expr: 'smile', item: 'paddle', pose: 'wave' }, o);

// auto-fit text labels to the visible width
const _label0 = label, _stamp0 = stampText, _bub0 = bubbleText;
function fitSize(txt, size, maxW = 3.1) { X.save(); X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; X.restore(); return w > maxW ? size * maxW / w : size; }
label = (x, y, z, t0, txt, size = .3, fill = '#ffe14d') => _label0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size), fill);
stampText = (x, y, z, t0, txt, size = .45, c = '#ff5a4a') => _stamp0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size, 2.4), c);
bubbleText = (x, y, z, t0, txt, s = 1, fill, tc) => { const w = fitSize(txt, .62, 3.2 / s) / .62; _bub0(x, y, z, t0, txt, s * w, fill, tc); };

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bpo = B('post'), bst = B('stack'), bi = B('idea'), bpr = B('print'), bw = B('why'), bf = B('flop'), bp = B('payoff');
  const tWk = w('Weihnachtskarte'), tSkandal = w('Skandal'), tSchuld = w('Schuld'), tKind = w('Kind'), tGlas = w('Glas'), tWein = w('Wein'),
    tLondon = w('London'), t1840 = w('1840'), tBrief = w('Brief', bpo.s), tPenny = w('Penny'), tEgal = w('egal'), tZahl = w('Zahl'), tVerd = w('verdoppelt'), tJahr = w('Jahr', bpo.s), tMitg = w('Mitgeholfen'), tPostr = w('Postreform'), tBeamter = w('Beamter'), tHenry = w('Henry'),
    tUnd1 = w('Und', bst.s), tProblem = w('Problem'), tWn = w('Weihnachten', bst.s), t1843 = w('1843'), tStapeln = w('stapeln'), tFreunden = w('Freunden'), tNicht = w('Nicht', bst.s), tUnh = w('unhöflich'), tAber = w('Aber', bst.s), tHand = w('Hand', bst.s), tKeine = w('Keine', bst.s), tZeit = w('Zeit', bst.s),
    tAlso = w('Also'), tIdee = w('Idee', bi.s), tKarte = w('Karte', bi.s), tAlle = w('alle', bi.s), tSein = w('Sein'), tMaler = w('Maler'), tJohn = w('John'), tZeichnet = w('zeichnet'), tFamilie = w('Familie'), tAnst = w('anstößt'), tLinks = w('Links'), tArme = w('Arme'), tEssen = w('Essen'), tKleid = w('Kleidung'),
    tTausend = w('Tausend'), tGedruckt = w('gedruckt', bpr.s), tKolor = w('koloriert'), tPreis = w('Preis'), tSchilling = w('Schilling', bpr.s), tTeuer = w('teuer'),
    tWeiss = w('Weißt'), tAerger = w('Ärger'), tSchau = w('Schau'), tAm = w('Am', bw.s), tNippt = w('nippt'), tWeinglas = w('Weinglas'), tGegner = w('Gegner'), tEmp = w('empört'), tVerf = w('verführe'), tTrinken = w('Trinken'),
    tDie2 = bf.s + .1, tFlop = w('Flop'), tAber2 = w('Aber', bf.s), tIdee2 = w('Idee', bf.s), tDurch = w('durch'), tEnde = w('Ende'), tMassen = w('massenhaft'),
    tUnd3 = w('Und', bp.s), tColes = w('Coles'), tWenige = w('wenige'), tEine = w('Eine', bp.s), t20000 = w('20000'), tVerst = w('versteigert'), tFuer = w('Für', bp.s), tKaum = w('kaum'), tWollte = w('wollte'), tUnd4 = w('Und', tWollte), tWein2 = w('Wein', tWollte), tNippt2 = w('Nippt', tWollte), tHeute = w('heute', tWollte);
  KICKS = [{ t: tWk, a: 7 }, { t: tSkandal, a: 14 }, { t: tKind, a: 8 }, { t: tWein, a: 12 }, { t: t1840, a: 9 }, { t: tPenny, a: 10 }, { t: tVerd, a: 12 }, { t: tHenry, a: 8 }, { t: tProblem, a: 12 }, { t: t1843, a: 9 }, { t: tStapeln, a: 8 },
    { t: tUnh, a: 9 }, { t: tKeine, a: 14 }, { t: tIdee, a: 10 }, { t: tAlle, a: 9 }, { t: tMaler, a: 7 }, { t: tAnst, a: 9 }, { t: tArme, a: 7 }, { t: tTausend, a: 9 }, { t: tKolor, a: 7 }, { t: tSchilling, a: 10 }, { t: tTeuer, a: 10 },
    { t: tAerger, a: 10 }, { t: tNippt, a: 8 }, { t: tWeinglas, a: 13 }, { t: tEmp, a: 13 }, { t: tTrinken, a: 11 }, { t: tFlop, a: 15 }, { t: tDurch, a: 9 }, { t: tMassen, a: 11 },
    { t: tWenige, a: 9 }, { t: t20000, a: 14 }, { t: tVerst, a: 12 }, { t: tKaum, a: 9 }, { t: tWein2, a: 9 }, { t: tHeute, a: 14 }];
  TREMORS = [{ a: tSkandal - .1, b: tSkandal + .8, amp: 2.6 }, { a: tKeine - .1, b: tZeit + .6, amp: 2.4 }, { a: tEmp - .1, b: tTrinken + .7, amp: 2.6 }, { a: tFlop - .1, b: tFlop + .8, amp: 3 }, { a: t20000 - .1, b: t20000 + .8, amp: 2.4 }];
  DANGER = [tSkandal, tWein, tKeine, tWeinglas, tEmp, tFlop];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const L1 = -4.6, L2 = -3.95, LZ = -2.2, BOT = .42;
  SHOTS = [
    // 0 the first Christmas card was a scandal
    { s: 0, e: tSchuld - .05, light: () => ({ night: .3, gold: .35 }), cam: C(0, tSchuld, -10.6, -9.6, -2),
      draw: t => { bgPass({ parlor: true }); warmGlow(.4); const sk = t > tSkandal - .05;
        xmasCard(0, -2.75, -2.3, 2.6, eob((t - tWk + .3) / .45), { rot: -.04 + Math.sin(T * 1.5) * .02 });
        person(gent({ x: -1.15, z: -2.65, face: 1, pose: sk ? 'shock' : 'idle', expr: sk ? 'shock' : 'smile' }));
        person(lady({ x: 1.15, z: -2.65, face: -1, pose: sk ? 'shock' : 'idle', expr: sk ? 'shock' : 'smile' }));
        if (t > tWk - .1) label(0, L1, LZ, tWk, 'DIE ERSTE WEIHNACHTSKARTE', .3, '#ffffff');
        if (sk) { stampText(0, -2.75, -2.1, tSkandal, 'SKANDAL!', .6, '#ff5a4a'); qmarks(-1.15, -2.3, -2.4, tSkandal + .1, 3, .28); } } },
    // 1 the culprit: a small child with a glass of wine
    { s: tSchuld - .05, e: bpo.s, light: () => ({ night: .3, gold: .4 }), cam: C(tSchuld, bpo.s, -9.4, -8.6, 2),
      draw: t => { bgPass({ parlor: true }); warmGlow(.45); table(.2, -2.3, 2.4, '#7a4e2e');
        const wn = t > tGlas - .1;
        person(mother({ x: -1.05, z: -2.55, face: 1, pose: 'hold', item: 'bottle' }));
        person(kid({ x: .15, z: -2.6, face: 1, arms: wn ? [-.22, 2.2] : [-.22, .22], item: wn ? 'wine' : null, expr: 'grin' }));
        person(father({ x: 1.2, z: -2.55, face: -1, pose: 'hold', item: 'wine' }));
        if (t > tKind - .1) label(0, L1, LZ, tKind, 'SCHULD: EIN KLEINES KIND', .3, '#ffffff');
        if (wn) { ringK(.27, -1.17, -2.6, .28, tWein); stampText(0, L2, -2.1, tWein, 'MIT WEIN?!', .5, '#ff5a4a'); } } },
    // 2 London 1840 – a letter costs one penny
    { s: bpo.s, e: tZahl - .05, light: () => ({ gold: .25 }), cam: C(bpo.s, tZahl, -10.8, -9.8, -2),
      draw: t => { bgPass({ london: true }); snowfall(40);
        person(postman({ x: -.6, z: -2.6, face: 1, pose: 'hold', item: 'bag', walk: t < tPenny ? t * 7 : null }));
        person(gent({ x: 1.2, z: -2.65, face: -1, pose: t > tPenny ? 'cheer' : 'hold', item: t > tPenny ? null : 'letter', expr: t > tPenny ? 'grin' : 'smile' }));
        if (t > tLondon - .1) stampText(0, L1, -2.1, tLondon, 'LONDON 1840', .5, '#ffe14d');
        if (t > tBrief - .1) label(0, L2, LZ, tBrief, '1 BRIEF = 1 PENNY', .4, '#ffffff');
        copperCoin(.35, -2.65, -2.3, .38, eob((t - tPenny) / .35), '1d');
        if (t > tEgal - .1) label(0, BOT, LZ, tEgal, 'EGAL WOHIN', .3, '#8ad0ff'); } },
    // 3 number of letters doubles
    { s: tZahl - .05, e: tMitg - .05, light: () => ({ gold: .25 }), cam: C(tZahl, tMitg, -9.8, -9.2, 2),
      draw: t => { bgPass({ london: true }); letterRain(tZahl - .2, -2.2, 46, 4.0, 2.4, -6.8, -.2); const v = t > tVerd - .1;
        person(postman({ x: -.2, z: -2.6, face: 1, pose: v ? 'shock' : 'hold', expr: v ? 'shock' : 'grin', item: v ? null : 'bag' }));
        letterPile(-.2, -2.5, clamp((t - tVerd) * 14, 0, 30), 2.2);
        if (t > tZahl - .1) label(0, L1, LZ, tZahl, 'BRIEFE PRO JAHR:', .32, '#ffffff');
        if (v) { stampText(0, L2, -2.1, tVerd, 'VERDOPPELT!', .5, '#ffe14d'); label(0, BOT, LZ, tVerd + .3, '76 MIO. → 169 MIO.', .3, '#8ad0ff'); } } },
    // 4 helped: civil servant Henry Cole
    { s: tMitg - .05, e: tUnd1 - .05, light: () => ({ gold: .3 }), cam: C(tMitg, tUnd1, -10.2, -9.4, -2),
      draw: t => { bgPass({ study: true }); desk(1.0, -2.3, 2.0, true);
        person(cole({ x: -.5, z: -2.6, face: 1, pose: t > tHenry ? 'wave' : 'hold', item: t > tHenry ? null : 'letter', expr: t > tHenry ? 'grin' : 'smile' }));
        if (t > tPostr - .1) stampText(0, L1, -2.1, tPostr, 'POSTREFORM', .46, '#ffe14d');
        if (t > tBeamter - .1) label(0, L2, LZ, tBeamter, 'EIN BEAMTER:', .3, '#ffffff');
        if (t > tHenry - .1) label(0, BOT, LZ, tHenry, 'HENRY COLE', .42, '#ffe14d'); } },
    // 5 that becomes his problem – Christmas 1843, letters pile up
    { s: tUnd1 - .05, e: tNicht - .05, light: () => ({ night: .5, gold: .3 }), cam: C(tUnd1, tNicht, -10.4, -9.4, 2),
      draw: t => { bgPass({ study: true }); desk(.9, -2.3, 2.2, true); const st = t > tStapeln - .2;
        if (st) letterRain(tStapeln - .2, -2.2, 40, 3.6, 2.6, -6.8, -1.1);
        letterPile(.9, -2.32, clamp((t - tStapeln) * 10, 0, 26), 1.6); for (let i = 0; i < clamp((t - tStapeln) * 5, 0, 14); i++) envelope(.4 + (rnd(i) - .5) * 1.3, -1.02 - Math.floor(i / 4) * .1, -2.33, .36, 1, (rnd(i * 5) - .5) * .5, i, null, ENVC[i % 5]);
        person(cole({ x: -.9, z: -2.6, face: 1, pose: st ? 'shock' : 'idle', expr: st ? 'shock' : 'smile' }));
        if (t > tProblem - .1 && t < tWn) stampText(0, L1, -2.1, tProblem, 'SEIN PROBLEM', .44, '#ff5a4a');
        if (t > tWn - .1) stampText(0, L1, -2.1, t1843 - .2, 'WEIHNACHTEN 1843', .4, '#ffe14d');
        if (t > tFreunden - .1) label(0, L2, LZ, tFreunden, 'BRIEFE VON FREUNDEN', .32, '#ffffff'); } },
    // 6 not answering is rude – but no time
    { s: tNicht - .05, e: tAlso - .05, light: () => ({ night: .55, gold: .25 }), cam: C(tNicht, tAlso, -9.6, -8.8, -2),
      draw: t => { bgPass({ study: true }); desk(.7, -2.3, 2.2, true); letterPile(.7, -2.32, 26, 1.6);
        for (let i = 0; i < 14; i++) envelope(.25 + (rnd(i) - .5) * 1.3, -1.02 - Math.floor(i / 4) * .1, -2.33, .36, 1, (rnd(i * 5) - .5) * .5, i, null, ENVC[i % 5]);
        const kz = t > tKeine - .1, wr = t > tAber && !kz;
        clockK(1.25, -3.0, -2.25, .9, (t - tNicht) * (kz ? 3 : .6));
        person(cole({ x: -.8, z: -2.6, face: 1, pose: kz ? 'shock' : (wr ? 'hold' : 'idle'), item: wr ? 'pen' : null, write: 1, expr: kz ? 'shock' : 'worried' }));
        if (t > tNicht - .1 && t < tAber) label(0, L1, LZ, tNicht, 'NICHT ANTWORTEN =', .3, '#ffffff');
        if (t > tUnh - .1 && t < tAber) stampText(0, L2, -2.1, tUnh, 'UNHÖFLICH!', .44, '#ff5a4a');
        if (t > tAber - .1) label(0, L1, LZ, tAber, 'JEDEN BRIEF VON HAND?', .3, '#ffffff');
        if (kz) stampText(0, L2, -2.1, tKeine, 'KEINE ZEIT!', .5, '#ff5a4a'); } },
    // 7 Cole's idea: one card for everyone
    { s: tAlso - .05, e: tSein - .05, light: () => ({ night: .4, gold: .45 }), cam: t => keys(t, [{ t: tAlso, x: 0, y: -1.6, z: -9.8, hy: 250, roll: 1 }, { t: tSein, x: 0, y: -1.7, z: -8.8, hy: 245, roll: -1 }]),
      draw: t => { bgPass({ study: true }); warmGlow(.35); desk(.9, -2.3, 2.0, true); letterPile(.9, -2.32, 20, 1.4);
        const c = t > tKarte - .1;
        person(cole({ x: -.5, z: -2.6, face: 1, pose: c ? 'cheer' : 'point', item: c ? 'card' : null, expr: 'grin' }));
        bulb(-.45, -2.55, -2.4, tIdee - .1);
        if (t > tIdee - .1) label(0, L1, LZ, tIdee, 'DIE IDEE:', .4, '#ffffff');
        if (c) { stampText(0, L2, -2.1, tKarte, 'EINE KARTE FÜR ALLE!', .38, '#ffe14d'); sparkle(-.1, -2.3, -2.4, tAlle, .5, 6); } } },
    // 8 painter friend John Horsley draws a family toasting
    { s: tSein - .05, e: tLinks - .05, light: () => ({ gold: .35 }), cam: C(tSein, tLinks, -10.2, -9.2, -2),
      draw: t => { bgPass({ studio: true }); easel(.7, -2.35);
        xmasCard(.7, -1.62, -2.36, 1.5, 1, { center: ramp(t, tFamilie - .4, .8), side: ramp(t, tAnst, .6), color: 1, rot: 0 });
        person(painter({ x: -.65, z: -2.6, face: 1, pose: 'hold', item: 'brush', arms: [.4, 1.2], expr: t > tAnst ? 'grin' : 'smile' }));
        person(cole({ x: -1.6, z: -2.7, face: 1, pose: 'idle', h: 1.78 }));
        if (t > tMaler - .1) label(0, L1, LZ, tMaler, 'MALER JOHN HORSLEY', .32, '#ffffff');
        if (t > tFamilie - .1) stampText(0, L2, -2.1, tFamilie, 'FAMILIE STÖSST AN', .38, '#ffe14d');
        if (t > tAnst - .1) sparkle(.7, -1.75, -2.4, tAnst, .35, 6); } },
    // 9 left and right: the poor receive food and clothing
    { s: tLinks - .05, e: bpr.s, light: () => ({ gold: .3 }), cam: C(tLinks, bpr.s, -9.6, -9.0, 2),
      draw: t => { bgPass({ studio: true }); const hl = ramp(t, tLinks, .4) * (.6 + .4 * Math.sin(T * 8));
        xmasCard(0, -2.55, -2.3, 3.0, 1, { hlSide: hl });
        person(painter({ x: -1.2, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(cole({ x: 1.2, z: -2.6, face: -1, pose: 'idle', expr: 'smile' }));
        arrow(-.4, -.8, -1.0, -1.6, -2.25, ramp(t, tLinks, .3)); arrow(.4, -.8, 1.0, -1.6, -2.25, ramp(t, w('rechts', bi.s), .3));
        if (t > tLinks - .1) label(0, L1, LZ, tLinks, 'LINKS & RECHTS:', .32, '#ffffff');
        if (t > tArme - .1) label(0, BOT, LZ, tArme, 'ESSEN & KLEIDUNG FÜR ARME', .26, '#ffe14d'); } },
    // 10 1000 copies printed and hand-coloured
    { s: bpr.s, e: tPreis - .05, light: () => ({ gold: .3 }), cam: C(bpr.s, tPreis, -10.4, -9.6, -2),
      draw: t => { bgPass({ print: true }); pressK(-.7, -2.35, t * 5); const kol = t > tKolor - .3;
        cardStack(.95, -2.38, Math.floor(clamp((t - tTausend) * 8, 0, 12)), .55); desk(.95, -2.4, 1.4, false);
        person(printer({ x: -1.6, z: -2.6, face: 1, pose: 'push' }));
        person(painter({ x: 1.55, z: -2.55, face: -1, c: '#7a6a8a', hat: 'bun', seed: 33, h: 1.66, must: null, pose: kol ? 'hold' : 'idle', item: kol ? 'brush' : null, arms: kol ? [.4, 1.2] : null, paint: '#3a8a3a' }));
        numberCount(0, L1, LZ, tTausend, .8, 1000, .45, '#ffe14d', ' STÜCK');
        if (kol) label(0, L2, LZ, tKolor, 'VON HAND KOLORIERT', .32, '#ffffff'); } },
    // 11 price: one shilling – expensive
    { s: tPreis - .05, e: bw.s, light: () => ({ gold: .4 }), cam: C(tPreis, bw.s, -10.0, -9.4, 2),
      draw: t => { bgPass({ shop: true }); counter(-2.3, -2.2, 2.2); cardStack(-.3, -2.32, 6, .5); const te = t > tTeuer - .1;
        person(cole({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        person(lady({ x: 1.2, z: -2.6, face: -1, pose: te ? 'shock' : 'idle', expr: te ? 'shock' : 'neutral', hat: 'bun', c: '#5a6a8a' }));
        bigCoin(.35, -2.55, -2.3, .42, eob((t - tSchilling) / .35), '1s');
        if (t > tPreis - .1) label(0, L1, LZ, tPreis, 'PREIS: 1 SCHILLING', .34, '#ffffff');
        if (te) stampText(0, L2, -2.1, tTeuer, 'TEUER!', .55, '#ff5a4a'); } },
    // 12 why the trouble? look closely
    { s: bw.s, e: tAm - .05, light: () => ({ night: .3, gold: .3 }), cam: C(bw.s, tAm, -9.8, -9.2, -2),
      draw: t => { bgPass({ parlor: true }); xmasCard(0, -2.6, -2.3, 3.0, 1, {});
        const u = ramp(t, tSchau, .9), mx = lerp(-1.0, CARD_KID[0] * 3.0, u), my = lerp(-2.4, -2.6 + CARD_KID[1] * 3.0, u);
        person(gent({ x: -1.2, z: -2.6, face: 1, pose: 'idle', expr: 'worried' })); person(lady({ x: 1.2, z: -2.6, face: -1, pose: 'idle', expr: 'worried' }));
        magnifierK(mx + .05, my + .05, -2.25, 1.0, .5);
        if (t > tWeiss - .1) qmarks(-1.2, -2.25, -2.4, tWeiss, 3, .28);
        if (t > tAerger - .1) label(0, L1, LZ, tAerger, 'WARUM ÄRGER?', .4, '#ffffff');
        if (t > tSchau - .1) label(0, BOT, LZ, tSchau, 'SCHAU GENAU HIN …', .3, '#ffe14d'); } },
    // 13 a little child sips from a wine glass
    { capY: 1690, s: tAm - .05, e: tGegner - .05, light: () => ({ night: .3, gold: .3 }), cam: t => keys(t, [{ t: tAm, x: 0, y: -1.7, z: -8.8, hy: 250, roll: 0 }, { t: tGegner, x: .1, y: -1.75, z: -8.2, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ parlor: true }); xmasCard(0, -2.6, -2.3, 3.0, 1, { hl: t > tNippt - .1 ? clamp((t - tNippt) / .3, 0, 1) : 0 });
        magnifierK(CARD_KID[0] * 3 + .05, -2.6 + CARD_KID[1] * 3 + .05, -2.25, 1.0, .5);
        person(gent({ x: -.85, z: -2.6, face: 1, pose: t > tWeinglas ? 'shock' : 'idle', expr: t > tWeinglas ? 'shock' : 'worried' }));
        person(kid({ x: .7, z: -2.62, face: -1, arms: [-.22, 2.2], item: 'wine', expr: 'grin' }));
        if (t > tNippt - .1) label(0, L1, LZ, tNippt, 'EIN KIND …', .4, '#ffffff');
        if (t > tWeinglas - .1) stampText(0, L2, -2.1, tWeinglas, '… MIT WEINGLAS!', .44, '#ff5a4a'); } },
    // 14 temperance critics are outraged
    { s: tGegner - .05, e: bf.s, light: () => ({ gold: .2 }), cam: C(tGegner, bf.s, -10.6, -9.6, -2),
      draw: t => { bgPass({ london: true }); const e = t > tEmp - .1;
        person(lady({ x: -1.3, z: -2.6, face: 1, pose: 'hold', item: 'sign', sign: 'KEIN|ALKOHOL!', seed: 3, arms: [-.22, 2.6] }));
        person(gent({ x: 0, z: -2.7, face: 1, pose: 'hold', item: 'sign', sign: 'SKANDAL-|KARTE!', seed: 5, arms: [-.22, 2.6] }));
        person(lady({ x: 1.3, z: -2.6, face: -1, pose: e ? 'shock' : 'idle', expr: 'shock', hat: 'bun', c: '#6a3a4a', seed: 7, item: 'card' }));
        if (t > tGegner - .1) label(0, L1, LZ, tGegner, 'GEGNER DES ALKOHOLS', .32, '#ffffff');
        if (e) stampText(0, -4.05, -2.1, tEmp, 'EMPÖRT!', .5, '#ff5a4a');
        if (t > tVerf - .2) label(0, BOT, LZ, tVerf, '„VERFÜHRT KINDER ZUM TRINKEN!“', .24, '#ffe14d'); } },
    // 15 the card flops – but the idea wins
    { s: bf.s, e: tEnde - .05, light: () => ({ gold: .25, night: .2 }), cam: C(bf.s, tEnde, -10.0, -9.2, 2),
      draw: t => { bgPass({ shop: true }); counter(-2.3, -2.2, 2.2); cardStack(.6, -2.32, 12, .5); const id = t > tIdee2 - .1;
        person(cole({ x: -.8, z: -2.6, face: 1, pose: id ? 'cheer' : 'idle', lean: id ? 0 : 10, expr: id ? 'grin' : 'worried' }));
        if (t > tFlop - .1) stampText(0, L1, -2.1, tFlop, 'FLOP!', .65, '#ff5a4a');
        if (id) { bulb(-.75, -2.55, -2.4, tIdee2); label(0, L2, LZ, tIdee2, 'ABER DIE IDEE …', .34, '#ffffff'); }
        if (t > tDurch - .1) label(0, BOT, LZ, tDurch, '… SETZT SICH DURCH!', .32, '#8aff6a'); } },
    // 16 end of the century: Christmas cards en masse
    { s: tEnde - .05, e: bp.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tEnde, x: 0, y: -1.6, z: -11.2, hy: 250, roll: -1 }, { t: bp.s, x: 0, y: -1.6, z: -10.0, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ village: true }); snowfall(60);
        for (let i = 0; i < Math.floor(clamp((t - tMassen + .3) * 20, 0, 30)); i++) { const dd = t - tMassen + .3 - i * .05; xmasCard((rnd(i * 3) - .5) * 3.6, -6 + dd * 3 + rnd(i) * 2, -2.3 - rnd(i * 7) * .2, .55, 1, { rot: Math.sin(dd * 3 + i) * .5 }); }
        person(postman({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'bag', walk: t * 7 }));
        person(mother({ x: .5, z: -2.6, face: -1, pose: 'hold', item: 'card', c: '#3a6a8a', hat: 'bonnet', seed: 41 })); person(kid({ x: 1.3, z: -2.62, face: -1, pose: 'cheer', c: '#2f8a4a', hat: 'beanie' }));
        if (t > tEnde - .1) label(0, L1, LZ, tEnde, 'ENDE DES 19. JAHRHUNDERTS', .28, '#ffffff');
        if (t > tMassen - .1) stampText(0, L2, -2.1, tMassen, 'MASSENHAFT!', .5, '#ffe14d'); } },
    // 17 and Cole's card? only a few survive
    { s: bp.s, e: tEine - .05, light: () => ({ night: .3 }), cam: C(bp.s, tEine, -10.0, -9.2, -2),
      draw: t => { bgPass({ museum: true }); glassCase(0, -2.4); xmasCard(0, -1.7, -2.41, 1.1, 1, {}); lightPool(0, -1.8, -2.4, 1.3, '255,240,200', .4);
        person(gent({ x: -1.3, z: -2.6, face: 1, pose: 'idle', expr: 'smile', hat: 'hair', c: '#4a5a3a', must: null }));
        person(lady({ x: 1.3, z: -2.6, face: -1, pose: 'idle', expr: 'smile', hat: 'bun', c: '#6a5a8a' }));
        if (t > tColes - .1) label(0, L1, LZ, tColes, 'UND COLES KARTE?', .36, '#ffffff');
        if (t > tWenige - .1) stampText(0, L2, -2.1, tWenige, 'NUR NOCH WENIGE', .4, '#ffe14d'); } },
    // 18 one sold at auction for over £20,000
    { s: tEine - .05, e: tFuer - .05, light: () => ({ gold: .4 }), cam: C(tEine, tFuer, -10.4, -9.6, 2),
      draw: t => { bgPass({ auction: true }); const v = t > tVerst - .1; podium(-1.1, -2.45); xmasCard(.15, -2.0, -2.4, .9, 1, { rot: Math.sin(T * 2) * .02 });
        person(auctioneer({ x: -1.1, z: -2.5, face: 1, pose: v ? 'up' : 'wave', expr: 'grin' }));
        for (const [x, s, c, n] of [[.6, 53, '#3a5a7a', '12'], [1.5, 55, '#7a4a3a', '27']]) person(bidder({ x, z: -2.62, face: -1, seed: s, c, num: n, pose: Math.sin(T * 5 + s) > 0 ? 'wave' : 'idle' }));
        numberCount(0, L1, LZ, t20000 - .2, .9, 20000, .55, '#ffe14d', ' £');
        if (t > w('über', bp.s) - .1) label(0, L1 - .55, LZ, w('über', bp.s), 'ÜBER', .3, '#ffffff');
        if (v) { stampText(0, L2 + .1, -2.1, tVerst, 'VERSTEIGERT!', .46, '#ff5a4a'); coinRain(tVerst, -2.4, 22, .5, 2.2); } } },
    // 19 a card hardly anyone wanted for a shilling
    { s: tFuer - .05, e: tUnd4 - .05, light: () => ({ gold: .25, night: .2 }), cam: C(tFuer, tUnd4, -9.8, -9.0, -2),
      draw: t => { bgPass({ shop: true }); counter(-2.3, -2.2, 2.2); cardStack(.2, -2.32, 12, .5);
        person(cole({ x: -1.1, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        person(gent({ x: lerp(1.2, 2.6, ramp(t, tWollte - .3, 1.2)), z: -2.6, face: 1, pose: 'idle', expr: 'neutral', walk: t > tWollte - .3 ? t * 7 : null }));
        bigCoin(.2, -2.6, -2.3, .36, eob((t - tSchilling) / .35), '1s');
        if (t > tFuer - .1) label(0, L1, LZ, tFuer, 'DAMALS 1843:', .34, '#ffffff');
        if (t > tKaum - .1) stampText(0, L2, -2.1, tKaum, 'KAUM JEMAND WOLLTE SIE', .34, '#ff5a4a'); } },
    // 20 and the child with the wine? still sipping today
    { s: tUnd4 - .05, e: bp.e, light: () => ({ night: .35, gold: .35 }), cam: t => keys(t, [{ t: tUnd4, x: 0, y: -1.6, z: -9.6, hy: 250, roll: 1 }, { t: tHeute + .3, x: 0, y: -1.65, z: -8.8, hy: 245, roll: -1 }, { t: bp.e, x: 0, y: -1.7, z: -8.4, hy: 245, roll: -2 }]),
      draw: t => { bgPass({ museum: true }); glassCase(.75, -2.4); xmasCard(.75, -1.7, -2.41, 1.1, 1, { hl: t > tWein2 - .1 ? clamp((t - tWein2) / .3, 0, 1) : 0 }); lightPool(.75, -1.8, -2.4, 1.3, '255,240,200', .4);
        person(kid({ x: -.8, z: -2.62, face: 1, arms: [-.22, 2.2], item: 'wine', expr: t > tHeute ? 'grin' : 'smile' }));
        if (t > tWein2 - .1) label(0, L1, LZ, tWein2, 'UND DAS KIND MIT DEM WEIN?', .28, '#ffffff');
        if (t > tHeute - .1) { stampText(0, L2, -2.1, tHeute, 'NIPPT BIS HEUTE!', .44, '#ffe14d'); sparkle(-.65, -1.4, -2.5, tHeute, .45, 6); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
