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
// Alfred Nobel las seinen eigenen Nachruf – wie eine Zeitungsente den Nobelpreis auslöste
// ---------- hats ----------
const _hat2 = hat;
function beardShape(hy, HH, hw, c) {
  const mx = .07 * hw; X.beginPath(); X.moveTo(mx - .42 * hw, hy + .02 * HH);
  X.quadraticCurveTo(mx - .44 * hw, hy + .62 * HH, mx, hy + .7 * HH); X.quadraticCurveTo(mx + .44 * hw, hy + .62 * HH, mx + .42 * hw, hy + .02 * HH);
  X.quadraticCurveTo(mx + .3 * hw, hy + .2 * HH, mx + .16 * hw, hy + .2 * HH); X.quadraticCurveTo(mx, hy + .42 * HH, mx - .16 * hw, hy + .2 * HH); X.quadraticCurveTo(mx - .3 * hw, hy + .2 * HH, mx - .42 * hw, hy + .02 * HH); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(mx - .2 * hw, hy + .2 * HH); X.quadraticCurveTo(mx, hy + .1 * HH, mx + .2 * hw, hy + .2 * HH); X.quadraticCurveTo(mx, hy + .17 * HH, mx - .2 * hw, hy + .2 * HH); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
}
function hairCap(top, HH, hw, c) { X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); }
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'nobel') { hairCap(top, HH, hw, '#4a3226'); beardShape(hy, HH, hw, '#5a3e2c'); }
  else if (t === 'nobelold') { hairCap(top, HH, hw, '#8a8078'); beardShape(hy, HH, hw, '#a49a90'); }
  else if (t === 'ludvig') { beardShape(hy, HH, hw, '#3a2a22'); X.restore(); return _hat2('tophat', hy, HH, hw, f, lift); }
  else if (t === 'emil') { hairCap(top, HH, hw, '#c89a5a'); }
  else if (t === 'sohlman') { hairCap(top, HH, hw, '#6a4a2a'); for (const s of [-1, 1]) { ell(.07 * hw + s * .13 * hw, hy, .1 * hw, .09 * hw); X.lineWidth = .025 * hw; X.stroke(); } }
  else if (t === 'newsboy') { X.beginPath(); X.ellipse(0, top + .14 * HH, .5 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#6a5a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .14 * HH, .26 * hw, .05 * HH, 0, 0, 2 * PI); X.fillStyle = col('#4a3e32', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'pickel') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .32 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a2a30', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.06 * hw, top - .14 * HH); X.lineTo(0, top - .42 * HH); X.lineTo(.06 * hw, top - .14 * HH); X.closePath(); X.fillStyle = col('#b8bcc6', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'lady') { X.restore(); return _hat2('bun', hy, HH, hw, f, lift); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- items ----------
function flaskShape(x, y, s, fill = 1) { X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.07, -.5); X.lineTo(-.07, -.22); X.arc(0, 0, .24, -PI / 2 - .3, PI * 1.5 + .3, false); X.lineTo(.07, -.22); X.lineTo(.07, -.5); X.closePath();
  X.fillStyle = 'rgba(220,240,255,.75)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  if (fill > 0) { X.save(); X.clip(); rect(-.3, .24 - .44 * fill, .6, .5); X.fillStyle = '#f2d24a'; X.fill(); X.restore(); X.beginPath(); X.arc(0, 0, .24, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  ell(-.08, -.06, .04, .07); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); X.restore(); }
function dynaShape(x, y, s, lit = true) { X.save(); X.translate(x, y); X.scale(s, s);
  for (const dx of [-.12, 0, .12]) { rect(dx - .06, -.4, .12, .5); X.fillStyle = col('#d23a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  rect(-.2, -.22, .4, .07); X.fillStyle = col('#3a2a22', 0, 0); X.fill();
  X.beginPath(); X.moveTo(0, -.4); X.quadraticCurveTo(.08, -.55, .02, -.62); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  if (lit) { const k = .6 + .4 * Math.sin(T * 30); for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI + T * 9; X.beginPath(); X.moveTo(.02, -.62); X.lineTo(.02 + Math.cos(a) * .09 * k, -.62 + Math.sin(a) * .09 * k); X.strokeStyle = '#ffd23a'; X.lineWidth = .02; X.stroke(); }
    ell(.02, -.62, .03, .03); X.fillStyle = '#fff4c8'; X.fill(); }
  X.restore(); }
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'paper') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .18; X.save(); X.translate(cx, cy); X.rotate(-.06);
    rect(-.3, -.36, .6, .5); X.fillStyle = col('#f2ecd8', 0, 0); X.fill(); X.stroke(); rect(-.26, -.32, .52, .08); X.fillStyle = col('#3a3036', 0, 0); X.fill();
    X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.25, -.17 + i * .06); X.lineTo(i % 2 ? .05 : .24, -.17 + i * .06); } X.strokeStyle = col('#8a8078', 0, 0); X.lineWidth = .018; X.stroke(); X.restore(); return; }
  if (t === 'flask') { flaskShape(r[0] + .02, r[1] - .2, .7); return; }
  if (t === 'dynamite') { dynaShape(r[0] + .02, r[1] - .05, .75, true); return; }
  if (t === 'scroll') { rect(r[0] - .05, r[1] - .5, .42, .56); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(r[0] + .02, r[1] - .4 + i * .11); X.lineTo(r[0] + .3, r[1] - .4 + i * .11); } X.strokeStyle = col('#8a6a4a', 0, 0); X.lineWidth = .02; X.stroke();
    ell(r[0] + .16, r[1] + .02, .06, .06); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); ell(0, -.22, .05, .22); X.fillStyle = '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.42); X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'papers') { for (let i = 0; i < 4; i++) { rect(r[0] - .2, r[1] - .1 - i * .06, .42, .06); X.fillStyle = col(i % 2 ? '#f2ecd8' : '#e6dcc4', 0, 0); X.fill(); X.stroke(); } return; }
  if (t === 'pick') { X.beginPath(); X.moveTo(r[0], r[1] + .2); X.lineTo(r[0] + .1, r[1] - .6); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(r[0] - .2, r[1] - .5); X.quadraticCurveTo(r[0] + .1, r[1] - .75, r[0] + .42, r[1] - .5); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = '#9aa0ad'; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'medal') { ell(r[0] + .05, r[1] - .1, .13, .13); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); return; }
  return _item(t, hands, h, p);
};
const nobel = (o) => Object.assign({ c: '#2a2a3a', hat: 'nobel', belt: null, shoe: '#1e1a20', seed: 51, h: 1.72, expr: 'neutral' }, o);
const emil = (o) => Object.assign({ c: '#5a7a9a', hat: 'emil', belt: null, shoe: '#3a2a22', seed: 52, h: 1.62, expr: 'smile' }, o);
const ludvig = (o) => Object.assign({ c: '#3a3046', hat: 'ludvig', belt: null, shoe: '#1e1a20', seed: 53, h: 1.76, expr: 'neutral' }, o);
const newsboy = (o) => Object.assign({ kid: true, h: 1.3, c: '#8a5a3a', hat: 'newsboy', belt: null, shoe: '#3a2a22', seed: 54, expr: 'grin', pose: 'hold', item: 'papers' }, o);
const miner = (o) => Object.assign({ c: '#5a6a7a', hat: 'hard', belt: '#3a2a22', shoe: '#3a2a22', seed: 55, h: 1.72, expr: 'grin', pose: 'hold', item: 'pick' }, o);
const soldier = (o) => Object.assign({ c: '#4a5a3a', hat: 'pickel', belt: '#2a2a22', shoe: '#1e1a20', seed: 56, h: 1.74, expr: 'worried', item: 'spear', pose: 'hold' }, o);
const uncle = (o) => Object.assign({ c: '#4a3a32', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 57, h: 1.74, expr: 'shock', must: '#5a4a3a' }, o);
const aunt = (o) => Object.assign({ c: '#7a3a5a', hat: 'lady', belt: '#2a1a22', shoe: '#1e1a20', seed: 58, h: 1.6, expr: 'shock' }, o);
const sohlman = (o) => Object.assign({ c: '#3a5a7a', hat: 'sohlman', belt: null, shoe: '#1e1a20', seed: 59, h: 1.76, expr: 'grin' }, o);
const scholar = (o) => Object.assign({ c: '#3a3046', hat: 'fedora', belt: null, shoe: '#1e1a20', seed: 60, h: 1.72, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const laureate = (o) => Object.assign({ c: '#1e1c26', hat: 'hair', belt: null, shoe: '#1e1a20', seed: 61, h: 1.74, expr: 'grin' }, o);

// ---------- props ----------
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function arrowPath(x0, y0, x1, y1, z, k, bend = 1.2) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.18, .12]); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .12, .12); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
function smokeBurst(x, y, z, t0, s = 1) { const u = (T - t0) / 1.2; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, r = s * (.2 + 1.2 * Math.sqrt(u)); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * .6 - u * s, s * (.45 - .2 * u), s * (.4 - .2 * u)); X.globalAlpha = 1 - u; X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); ink(2, PLUM); X.globalAlpha = 1; }
  if (u < .25) { ell(x, y, s * .5 * (1 - u * 4), s * .5 * (1 - u * 4)); X.fillStyle = '#ffcf4a'; X.fill(); } }
function fireball(x, y, z, t0, s = 1) { const u = (T - t0) / .9; if (u < 0 || u > 1) return; setLayer(z, 0);
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 0, x, y, s * 3 * (.4 + u)); g.addColorStop(0, `rgba(255,230,150,${1 - u})`); g.addColorStop(.5, `rgba(255,140,40,${.8 * (1 - u)})`); g.addColorStop(1, 'rgba(255,80,20,0)');
  X.fillStyle = g; X.fillRect(x - s * 4, y - s * 4, s * 8, s * 8); X.restore();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + .3, r = s * (.3 + 1.4 * u); X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a - .12) * r, y + Math.sin(a - .12) * r); X.lineTo(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35); X.lineTo(x + Math.cos(a + .12) * r, y + Math.sin(a + .12) * r); X.closePath();
    X.globalAlpha = 1 - u; X.fillStyle = i % 2 ? '#ffcf4a' : '#ff7a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.globalAlpha = 1; } }
function flameAt(x, y, s, seed = 0) {
  const fl = 1 + .18 * Math.sin(T * 13 + seed * 7) + .08 * Math.sin(T * 23 + seed);
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 0, x, y, s * 6); g.addColorStop(0, 'rgba(255,210,120,.55)'); g.addColorStop(1, 'rgba(255,190,100,0)');
  X.fillStyle = g; X.fillRect(x - s * 6, y - s * 6, s * 12, s * 12); X.restore();
  X.beginPath(); X.moveTo(x, y - s * 2.2 * fl); X.quadraticCurveTo(x + s, y - s * .4, x, y + s * .3); X.quadraticCurveTo(x - s, y - s * .4, x, y - s * 2.2 * fl); X.fillStyle = '#ffcf4a'; X.fill();
  ell(x, y - s * .3, s * .35, s * .6); X.fillStyle = '#fff4c8'; X.fill();
}
function candle(x, z, s = 1) { setLayer(z, 0); rect(x - .06 * s, -.5 * s, .12 * s, .5 * s); X.fillStyle = col('#fbf6ea', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); flameAt(x, -.55 * s, .06 * s, x); }
function moonDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, r * .3, x, y, r * 2.6); g.addColorStop(0, 'rgba(200,215,255,.5)'); g.addColorStop(1, 'rgba(200,215,255,0)'); X.fillStyle = g; X.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2); X.restore();
  ell(x, y, r, r); X.fillStyle = '#f6f2dc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .07; X.stroke(); ell(x + r * .3, y - r * .2, r * .18, r * .18); X.fillStyle = '#ddd8c0'; X.fill(); }
function sheet(mon, day, o = {}) {
  rect(-.5, -.6, 1, 1.2); X.fillStyle = col(o.gold ? '#ffe9a8' : '#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.5, -.6, 1, .32); X.fillStyle = col(o.hc || '#c8282e', 0, 0); X.fill(); X.stroke();
  for (const rx of [-.3, .3]) { ell(rx, -.6, .05, .05); X.fillStyle = PLUM; X.fill(); }
  X.textAlign = 'center'; X.font = `800 ${mon.length > 7 ? .15 : .19}px Poppins`; X.fillStyle = '#ffffff'; X.fillText(mon, 0, -.37);
  X.font = `800 ${String(day).length > 2 ? .4 : .6}px Poppins`; X.fillStyle = col(o.dc || '#241726', 0, 0); X.fillText(String(day), 0, .3);
  if (o.year) { X.font = '800 .12px Poppins'; X.fillStyle = '#8a6a5a'; X.fillText(o.year, 0, .5); }
  X.textAlign = 'left';
}
function calPage(x, y, z, s, mon, day, o = {}) { const k = o.k ?? 1; if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(s * k, s * k);
  if (o.glow) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, 0, .2, 0, 0, 1.6); g.addColorStop(0, `rgba(255,220,120,${.6 * o.glow})`); g.addColorStop(1, 'rgba(255,220,120,0)'); X.fillStyle = g; X.fillRect(-1.6, -1.6, 3.2, 3.2); X.restore(); }
  sheet(mon, day, o); X.restore(); }
// big newspaper (not mirrored), lines = headline rows
function bigPaper(x, y, z, s, k, lines, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate((o.rot ?? -.05) + (1 - k) * 2.5); X.scale(s * k, s * k);
  X.fillStyle = 'rgba(20,10,20,.3)'; X.fillRect(-.62, -.72, 1.3, 1.5);
  rect(-.65, -.78, 1.3, 1.5); X.fillStyle = col('#f4eedc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.textAlign = 'center'; X.font = '800 .13px Poppins'; X.fillStyle = '#2a2228'; X.fillText(o.mast || 'TAGESBLATT · 1888', 0, -.6);
  X.beginPath(); X.moveTo(-.58, -.54); X.lineTo(.58, -.54); X.moveTo(-.58, -.51); X.lineTo(.58, -.51); X.strokeStyle = '#2a2228'; X.lineWidth = .012; X.stroke();
  lines.forEach((l, i) => { let fs = .17; X.font = `800 ${fs}px Poppins`; while (X.measureText(l).width > 1.14) { fs -= .01; X.font = `800 ${fs}px Poppins`; } X.fillStyle = o.hc || '#1e1418'; X.fillText(l, 0, -.33 + i * .2); });
  const y0 = -.33 + lines.length * .2;
  if (o.portrait) { rect(-.56, y0 - .02, .42, .5); X.fillStyle = col('#d8d0bc', 0, 0); X.fill(); X.strokeStyle = '#2a2228'; X.lineWidth = .015; X.stroke();
    ell(-.35, y0 + .17, .1, .12); X.fillStyle = '#f4eedc'; X.fill(); X.stroke(); ell(-.35, y0 + .27, .09, .07); X.fillStyle = '#6a5a4a'; X.fill(); rect(-.5, y0 + .34, .3, .14); X.fillStyle = '#3a3036'; X.fill();
    if (o.cross) { X.font = '800 .14px Poppins'; X.fillStyle = '#1e1418'; X.fillText('†', -.18, y0 + .1); } }
  X.beginPath(); for (let i = 0; i < 8; i++) { const yy = y0 + .02 + i * .07; X.moveTo(o.portrait ? -.08 : -.56, yy); X.lineTo(.56 - (i % 3 === 2 ? .2 : 0), yy); } X.strokeStyle = col('#9a9084', 0, 0); X.lineWidth = .02; X.stroke();
  X.textAlign = 'left'; X.restore(); }
function medal(x, y, z, r, k = 1, glow = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  if (glow) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, 0, r * .3, 0, 0, r * 3); g.addColorStop(0, `rgba(255,220,120,${.7 * glow})`); g.addColorStop(1, 'rgba(255,220,120,0)'); X.fillStyle = g; X.fillRect(-r * 3, -r * 3, r * 6, r * 6); X.restore(); }
  X.beginPath(); X.moveTo(-r * .5, -r * .8); X.lineTo(-r * .2, -r * 2.2); X.lineTo(r * .2, -r * 2.2); X.lineTo(r * .5, -r * .8); X.closePath(); X.fillStyle = col('#2f6fd0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke();
  ell(0, 0, r, r); X.fillStyle = '#f0c030'; X.fill(); X.lineWidth = r * .07; X.stroke(); ell(0, 0, r * .78, r * .78); X.strokeStyle = '#c8901a'; X.lineWidth = r * .06; X.stroke();
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = PI / 2 + s * (.5 + i * .32); ell(Math.cos(a) * r * .62, Math.sin(a) * r * .62, r * .07, r * .13, a); X.fillStyle = '#d8a020'; X.fill(); }
  X.save(); X.rotate(T * .5); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .17 : r * .38, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffe680'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .04; X.stroke(); X.restore();
  ell(-r * .35, -r * .4, r * .15, r * .09, -.6); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); X.restore(); }
function badge(x, y, z, t0, txt, c, icon) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, .42, .42); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.strokeStyle = '#ffffff'; X.fillStyle = '#ffffff'; X.lineWidth = .05; X.lineCap = 'round';
  if (icon === 'atom') { for (let i = 0; i < 3; i++) { X.beginPath(); X.ellipse(0, -.04, .26, .09, i * PI / 3 + T, 0, 2 * PI); X.stroke(); } ell(0, -.04, .05, .05); X.fill(); }
  else if (icon === 'flask') { X.beginPath(); X.moveTo(-.05, -.26); X.lineTo(-.05, -.12); X.lineTo(-.18, .1); X.lineTo(.18, .1); X.lineTo(.05, -.12); X.lineTo(.05, -.26); X.stroke(); }
  else if (icon === 'cross') { rect(-.06, -.24, .12, .36); X.fill(); rect(-.18, -.12, .36, .12); X.fill(); }
  else if (icon === 'book') { X.beginPath(); X.moveTo(0, -.18); X.quadraticCurveTo(-.12, -.24, -.24, -.2); X.lineTo(-.24, .08); X.quadraticCurveTo(-.12, .04, 0, .1); X.quadraticCurveTo(.12, .04, .24, .08); X.lineTo(.24, -.2); X.quadraticCurveTo(.12, -.24, 0, -.18); X.lineTo(0, .1); X.stroke(); }
  else if (icon === 'dove') { X.beginPath(); X.ellipse(0, -.02, .17, .09, -.2, 0, 2 * PI); X.fill(); X.beginPath(); X.moveTo(-.02, -.06); X.lineTo(-.14, -.26); X.lineTo(.08, -.08); X.fill(); ell(.16, -.08, .06, .06); X.fill(); }
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText(txt, 0, .62); X.fillStyle = '#ffffff'; X.fillText(txt, 0, .62);
  X.restore(); X.textAlign = 'left'; X.lineCap = 'butt'; }
// cartoon duck (the "Zeitungsente")
function duck(x, z, s, k = 1, face = 1, paper = true) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(face * s * k, s * k);
  const bob = Math.sin(T * 6 + x) * .02; X.translate(0, bob);
  ell(.05, 0, .35, .05); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  for (const lx of [-.08, .1]) { X.beginPath(); X.moveTo(lx, -.22); X.lineTo(lx, -.03); X.strokeStyle = '#f08a1e'; X.lineWidth = .045; X.stroke(); ell(lx + .06, -.02, .08, .03); X.fillStyle = '#f08a1e'; X.fill(); }
  X.beginPath(); X.moveTo(-.42, -.46); X.quadraticCurveTo(-.5, -.18, -.1, -.16); X.quadraticCurveTo(.36, -.14, .34, -.44); X.quadraticCurveTo(.2, -.62, -.1, -.56); X.quadraticCurveTo(-.32, -.54, -.42, -.46); X.closePath();
  X.fillStyle = '#fbfaf2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.beginPath(); X.moveTo(-.42, -.46); X.lineTo(-.56, -.58); X.lineTo(-.4, -.52); X.closePath(); X.fillStyle = '#fbfaf2'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.18, -.5); X.quadraticCurveTo(.2, -.72, .18, -.82); X.lineTo(.34, -.82); X.quadraticCurveTo(.36, -.62, .32, -.44); X.closePath(); X.fill(); X.stroke();
  ell(.27, -.92, .17, .16); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.4, -.94); X.quadraticCurveTo(.62, -.94, .64, -.88); X.quadraticCurveTo(.58, -.82, .4, -.85); X.closePath(); X.fillStyle = '#f5a02a'; X.fill(); X.stroke();
  ell(.31, -.96, .035, .045); X.fillStyle = PLUM; X.fill(); ell(.32, -.975, .012, .012); X.fillStyle = '#fff'; X.fill();
  if (paper) { X.save(); X.translate(-.05, -.42); X.rotate(-.15); rect(-.16, -.2, .32, .26); X.fillStyle = col('#f2ecd8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); rect(-.13, -.17, .26, .05); X.fillStyle = '#3a3036'; X.fill();
    X.beginPath(); for (let i = 0; i < 3; i++) { X.moveTo(-.13, -.08 + i * .045); X.lineTo(.12, -.08 + i * .045); } X.strokeStyle = '#9a9084'; X.lineWidth = .012; X.stroke(); X.restore();
    X.beginPath(); X.moveTo(-.18, -.38); X.quadraticCurveTo(-.02, -.28, .14, -.38); X.strokeStyle = PLUM; X.lineWidth = .03; X.fillStyle = col('#eeeadc', 0, 0); X.fill(); X.stroke(); }
  X.restore(); }
function shed(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-1.3, -1.7, 2.6, 1.7); X.fillStyle = col('#9a5a3a', 0, 0); X.fill(); ink(3, PLUM);
  X.beginPath(); for (let i = -1.1; i < 1.3; i += .3) { X.moveTo(i, -1.7); X.lineTo(i, 0); } X.strokeStyle = col('#7a4228', 0, 0); lw(2); X.stroke();
  X.beginPath(); X.moveTo(-1.5, -1.65); X.lineTo(0, -2.5); X.lineTo(1.5, -1.65); X.closePath(); X.fillStyle = col('#4c4458', 0, 0); X.fill(); ink(3, PLUM);
  rect(-.35, -1.1, .7, 1.1); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); ink(2.4, PLUM);
  rect(.6, -1.35, .45, .4); X.fillStyle = col('#ffd27a', 0, 0); X.fill(); ink(2.2, PLUM);
  rect(-1.05, -.4, .5, .4); X.fillStyle = col('#c89a5a', 0, 0); X.fill(); ink(2, PLUM); X.restore(); }
function labTable(x, z, t, o = {}) { setLayer(z, 0); rect(x - 1.2, -.86, 2.4, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - 1.1, -.74, .1, .74); X.fill(); ink(2, PLUM); rect(x + 1.0, -.74, .1, .74); X.fill(); ink(2, PLUM);
  if (o.flasks !== false) { flaskShape(x - .7, -1.1, .55, .6); flaskShape(x + .75, -1.08, .45, .4); }
  if (o.bowl) { ell(x + .1, -.95, .4, .12); X.fillStyle = col('#8a6a4a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    ell(x + .1, -1.0, .32, .1 + .06 * o.bowl); X.fillStyle = col(o.bowl > .5 ? '#c8a24a' : '#d8cfb8', 0, 0); X.fill(); X.stroke(); } }
function factory(x, z, s, c) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-1.5, -1.6, 3, 1.6); X.fillStyle = col(c, 0, 0); X.fill(); ink(2.4, PLUM);
  X.beginPath(); X.moveTo(-1.5, -1.6); for (let i = 0; i < 3; i++) { X.lineTo(-1.5 + i + .0, -2.3); X.lineTo(-1.5 + i + 1, -1.6); } X.closePath(); X.fillStyle = col('#5a5068', 0, 0); X.fill(); ink(2.4, PLUM);
  rect(.9, -3.4, .35, 1.8); X.fillStyle = col('#8a4a3a', 0, 0); X.fill(); ink(2.4, PLUM);
  for (const wx of [-1.1, -.4, .3]) { rect(wx, -1.2, .4, .45); X.fillStyle = col(NIGHT > .3 ? '#ffd27a' : '#3a3456', 0, 0); X.fill(); ink(1.8, PLUM); }
  for (let i = 0; i < 5; i++) { const u = ((T * .3 + i / 5 + x * .1) % 1), sx = 1.07 + Math.sin(u * 5 + x) * .3, sy = -3.5 - u * 2.5, r = .2 + u * .5; ell(sx, sy, r, r * .8); X.fillStyle = `rgba(200,200,210,${.75 * (1 - u)})`; X.fill(); }
  X.restore(); }
function palm(x, z, s) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.12, 0); X.quadraticCurveTo(.1, -2, .4, -3.6); X.lineTo(.55, -3.55); X.quadraticCurveTo(.3, -2, .12, 0); X.closePath(); X.fillStyle = col('#8a6a4a'); X.fill(); ink(2.4, PLUM);
  for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * .55 + Math.sin(T * 1.5 + i) * .04; X.beginPath(); X.moveTo(.47, -3.6); X.quadraticCurveTo(.47 + Math.cos(a) * 1.1, -3.6 + Math.sin(a) * 1.1 - .3, .47 + Math.cos(a) * 1.6, -3.6 + Math.sin(a) * 1.0 + .6);
    X.quadraticCurveTo(.47 + Math.cos(a) * .9, -3.6 + Math.sin(a) * .6, .47, -3.6); X.fillStyle = col(i % 2 ? '#3e8a4c' : '#2f7a3e'); X.fill(); ink(2, PLUM); }
  X.restore(); }
function piggy(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.45, 1, .7); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.5, -.55, 1, .14); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('PREISE', 0, -.02); X.textAlign = 'left'; X.restore(); }
function coin(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * Math.abs(Math.cos(T * 4 + x * 3)) * .7 + .3 * k, k);
  ell(0, 0, r, r); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); X.restore(); }
function pie(x, y, z, r, frac, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = col('#c8c0d8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .06; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, -PI / 2, -PI / 2 + frac * 2 * PI); X.closePath(); X.fillStyle = '#f0c030'; X.fill(); X.stroke();
  X.font = `800 ${r * .55}px Poppins`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = r * .1; X.strokeStyle = PLUM; const tx = Math.round(94 * frac / .94) + ' %'; X.strokeText(tx, 0, 0); X.fillStyle = '#ffffff'; X.fillText(tx, 0, 0);
  X.textBaseline = 'alphabetic'; X.textAlign = 'left'; X.restore(); }
function frame(x, y, z, s, who, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.45, -.55, .9, 1.1); X.fillStyle = col('#c8901a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.36, -.46, .72, .92); X.fillStyle = col('#e8dcc0', 0, 0); X.fill(); X.stroke();
  ell(0, -.1, .2, .24); X.fillStyle = '#fdf8f3'; X.fill(); X.stroke(); ell(0, .06, .17, .12); X.fillStyle = col(who === 'L' ? '#3a2a22' : '#5a3e2c', 0, 0); X.fill(); rect(-.3, .22, .6, .24); X.fillStyle = '#2a2a3a'; X.fill();
  if (who === 'L') { rect(-.17, -.52, .34, .2); X.fillStyle = '#26222e'; X.fill(); }
  X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.lineWidth = .05; X.strokeStyle = PLUM; const n = who === 'L' ? 'LUDVIG' : 'ALFRED'; X.strokeText(n, 0, .75); X.fillText(n, 0, .75); X.textAlign = 'left'; X.restore(); }
// ---------- worlds ----------
function parlorW(o = {}) { // Paris salon, wallpaper + lamp
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#6a4a5a'); X.fill();
  for (let x = -40; x < 40; x += 1.2) for (let y = -15; y < -1.4; y += 1.2) { ell(x + ((y / 1.2) % 2 ? .6 : 0), y, .12, .16); X.fillStyle = col(o.wall2 || '#7d5a6a'); X.fill(); }
  rect(-40, -1.4, 80, 1.4); X.fillStyle = col('#4a3226'); X.fill(); ink(2, PLUM);
  windowAt(-3.2, -1.6, 8, 1.6, 2.2, NIGHT > .4 ? '#1e2a5a' : '#bcd3ea');
  rect(2.4, -3.6, 1.8, 1.3); X.fillStyle = col('#c8901a'); X.fill(); ink(2.4, PLUM); rect(2.55, -3.45, 1.5, 1.0); X.fillStyle = col('#5a7a6a'); X.fill(); ink(2, PLUM);
  floorBoards('#6a4630', '#523522');
}
function lab(o = {}) { // workshop interior with shelves
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#6a5a4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#5a4a3a'); lw(5); X.stroke();
  for (const sx of [-4.6, 4.6]) { for (let r = 0; r < 3; r++) { const yy = -4.6 + r * 1.3; rect(sx - 1.4, yy, 2.8, .1); X.fillStyle = col('#4a3222'); X.fill(); ink(1.6, PLUM);
    for (let b = 0; b < 4; b++) flaskShape(sx - 1.0 + b * .65, yy - .2, .35 + rnd(b + r * 4 + sx) * .15, .3 + rnd(b * 7 + r) * .5); } }
  windowAt(0, -2.6, 8, 1.5, 1.7, NIGHT > .4 ? '#1e2a5a' : '#bcd3ea');
  floorBoards('#5a4a3a', '#46382a');
}
function lakeside() { // Stockholm shore
  sky(); ridge(4200, '#6a7f9a', -150, 140, 0.0012, 2.1, .5); ridge(1800, '#7a9a7a', -40, 50, 0.0026, 5.3, .3);
  lawn(900, '#5a8ab8'); setLayer(700); for (let i = 0; i < 20; i++) { const x = -500 + i * 50 + Math.sin(T + i) * 3; rect(x, 2 + rnd(i) * 30, 18, .8); X.fillStyle = col('#9ac0e0'); X.fill(); }
  for (let i = 0; i < 10; i++) lhouse(-170 + i * 36 + rnd(i) * 10, 300, 3.2, ['#c8a07a', '#d8b48a', '#b88a6a'][i % 3], false);
  lawn(140, '#7aa85a'); for (const [x, s] of [[-22, 1.6], [-16, 1.2], [18, 1.4], [25, 1.8]]) pine(30, x, s); lawn(12, '#8ab865', -60, 60);
}
function quarry() { sky(); ridge(4200, '#8a7a6a', -260, 220, 0.0012, 2.1, .4); ridge(1800, '#a8927a', -80, 90, 0.0026, 5.3, .25);
  lawn(600, '#b8a48a'); setLayer(60); X.beginPath(); X.moveTo(-40, 0); X.lineTo(-30, -14); X.lineTo(-8, -20); X.lineTo(12, -16); X.lineTo(36, -10); X.lineTo(50, 0); X.closePath(); X.fillStyle = col('#9a8270'); X.fill(); ink(3, PLUM);
  X.beginPath(); X.arc(4, 0, 4, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a2026'); X.fill(); ink(3, PLUM);
  X.beginPath(); X.arc(4, 0, 4.6, PI, 2 * PI); X.strokeStyle = col('#7a6250'); lw(8); X.stroke();
  for (let i = 0; i < 2; i++) { setLayer(60); rect(-8 + i * 2, -.6, 1.5, .6); X.fillStyle = col('#6a5a4a'); X.fill(); }
  lawn(24, '#c8b498', -60, 60); for (let i = 0; i < 12; i++) { setLayer(20 - i, 0); ell(-12 + rnd(i) * 24, -.2, .4 + rnd(i * 3) * .5, .25); X.fillStyle = col('#9a8a7a'); X.fill(); ink(2, PLUM); }
}
function industry() { sky(); ridge(4200, '#7a8098', -160, 140, 0.0012, 2.1, .5); lawn(600, '#9aa08a');
  for (let i = 0; i < 9; i++) factory(-60 + i * 15, 140, 3.5, ['#a86a52', '#9a7a62', '#8a6a7a'][i % 3]);
  lawn(60, '#a8ae96'); for (let i = 0; i < 5; i++) factory(-16 + i * 8, 40, 1.6, ['#b87a5a', '#a8826a'][i % 2]); lawn(12, '#b4b8a2', -60, 60); }
function riviera() { sky(); ridge(4200, '#8a7aa8', -100, 90, 0.0012, 2.1, .5);
  lawn(900, '#3a7ab8'); setLayer(700); for (let i = 0; i < 30; i++) { const x = -600 + i * 40 + Math.sin(T + i) * 3; rect(x, 2 + rnd(i) * 40, 14, .8); X.fillStyle = col('#ffd8a0'); X.fill(); }
  lawn(60, '#e8d4a0'); setLayer(40); for (let i = 0; i < 8; i++) { const x = -30 + i * 8; rect(x - 2.5, -6, 5, 6); fillInk(col(['#f2d8b0', '#f0c8a0', '#e8e0c8'][i % 3]), 2.2, PLUM); X.beginPath(); X.moveTo(x - 2.8, -6); X.lineTo(x + 2.8, -6); X.lineTo(x + 2.4, -6.8); X.lineTo(x - 2.4, -6.8); X.closePath(); fillInk(col('#c8604a'), 2.2, PLUM);
    for (const wx of [-1.2, 1.2]) { rect(x + wx - .5, -4.6, 1, 1.4); X.fillStyle = col('#4a6a8a'); X.fill(); ink(1.8, PLUM); } }
  for (const [x, s] of [[-3.4, 1.0], [3.6, 1.15], [-6, 1.2], [6.5, 1.3]]) palm(x, 6, s); lawn(12, '#ead8aa', -60, 60); }
function hallW(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e2236'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#2f4a8a'); X.fill();
  for (let i = -6; i <= 6; i++) { const ax = i * 3; rect(ax - .3, -9, .6, 9); X.fillStyle = col('#d8c8a0'); X.fill(); ink(2.4, PLUM); }
  rect(-40, -9.4, 80, .5); X.fillStyle = col('#d8a020'); X.fill(); ink(2, PLUM);
  if (o.stage) { for (let i = 0; i < 14; i++) { setLayer(7, 0); ell(-6 + i * .9, -.5, .5, .55); X.fillStyle = col(['#e8e0f0', '#f2c8d8', '#f8f0d8'][i % 3]); X.fill(); ink(1.6, PLUM); } }
  lawn(8, o.floor || '#3a3a5a', -40, 40, 0); for (const z of [6, 4, 2, 0, -2, -4]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#2a2a46'); lw(2); X.stroke(); } }
function archive() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a5a6a'); X.fill();
  for (let sx = -9; sx <= 9; sx += 3) { rect(sx - 1.3, -7, 2.6, 7); X.fillStyle = col('#6a4a32'); X.fill(); ink(2.6, PLUM);
    for (let r = 0; r < 6; r++) { const yy = -6.8 + r * 1.12; rect(sx - 1.2, yy + .9, 2.4, .1); X.fillStyle = col('#4a3222'); X.fill();
      for (let b = 0; b < 5; b++) { rect(sx - 1.1 + b * .44, yy + .3, .4, .6); X.fillStyle = col(['#c8b890', '#a89870', '#d8c8a0'][((b + r + sx) % 3 + 3) % 3]); X.fill(); ink(1.4, PLUM); } } }
  floorBoards('#6a4630', '#523522'); }
function farWorld(o = {}) {
  if (o.parlor) return parlorW(o); if (o.lab) return lab(o); if (o.lake) return lakeside(); if (o.quarry) return quarry(); if (o.industry) return industry();
  if (o.riviera) return riviera(); if (o.hall) return hallW(o); if (o.archive) return archive(); if (o.street) return street();
  return parlorW(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwy = B('why'), bb = B('blast'), bd = B('dynamit'), bo = B('obit'), bw = B('will'), bf = B('family'), bz = B('payoff');
  const tZeit = w('Zeitung'), tNach = w('Nachruf'), tDas = w('Das'), t1888 = w('1888'), tSchwede = w('Schweden'), tUnd = w('Und'), tBer = w('berühmteste'), tPreis = w('Preis'),
    tWeiss = w('Weißt'), t10 = w('10', bwy.s), tEs = w('Es', bwy.s), tTodes = w('Todestag'), tUnd2 = w('Und', bwy.s), tSpreng = w('Sprengstoff-Erfinder'),
    tNitro = w('Nitroglyzerin'), tOel = w('Öl', bb.s), tStoss = w('Stoß'), tExpl = w('explodiert'), t1864 = w('1864'), tLuft = w('Luft'), tFuenf = w('Fünf'), tEmil = w('Emil'),
    tMischt = w('mischt'), tErde = w('Erde'), t1867 = w('1867'), tPatent = w('Patent'), tDyn = w('Dynamit'), tFuer = w('Für', bd.s), tTunnel = w('Tunnel'), tBerg = w('Bergwerke'), tKrieg = w('Krieg'), tAm = w('Am', bd.s), t90 = w('90'), tFab = w('Fabriken'),
    tDann = w('Dann', bo.s), tLud = w('Ludvig'), tCannes = w('Cannes'), tDoch = w('Doch', bo.s), tVerw = w('verwechseln'), tAlf = w('Alfreds'), tTod = w('Tod', bo.s), tEine = w('Eine', bo.s), tHaend = w('Händler', bo.s), tTot = w('tot', bo.s),
    t1895 = w('1895'), tHeim = w('heimlich'), tTest = w('Testament'), t94 = w('94'), tVerm = w('Vermögens'), tPreise = w('Preise', bw.s), tPhys = w('Physik'), tChem = w('Chemie'), tMed = w('Medizin'), tLit = w('Literatur'), tFrie = w('Frieden'),
    tFam = w('Familie'), tEnts = w('entsetzt'), tDoch3 = w('Doch', bf.s), tRag = w('Ragnar'), t26 = w('26'), tDurch = w('durch'), t1901 = w('1901'), tErst = w('ersten', bf.s), tVerl = w('verliehen', bf.s),
    tUnd3 = w('Und', bz.s), tHaend2 = w('Händler', bz.s), tDen = w('Den', bz.s), tNiem = w('niemand'), tOrig = w('Original'), tGef = w('gefunden'), tDer = w('Der', tGef), tEnte = w('Zeitungsente'), tViel = w('Vielleicht'), tZwei = w('zwei');
  KICKS = [{ t: tNach, a: 10 }, { t: t1888, a: 6 }, { t: tBer, a: 8 }, { t: t10, a: 7 }, { t: tSpreng, a: 11 }, { t: tStoss, a: 9 }, { t: tLuft, a: 16 }, { t: tEmil, a: 5 },
    { t: tDyn, a: 10 }, { t: tTunnel, a: 7 }, { t: tBerg, a: 7 }, { t: tKrieg, a: 12 }, { t: t90, a: 8 }, { t: tVerw, a: 9 }, { t: tTod, a: 10 }, { t: tHaend, a: 13 },
    { t: tHeim, a: 6 }, { t: t94, a: 9 }, { t: tFrie, a: 7 }, { t: tEnts, a: 10 }, { t: tDurch, a: 9 }, { t: t1901, a: 8 }, { t: tOrig, a: 8 }, { t: tEnte, a: 13 }, { t: tZwei, a: 10 }];
  TREMORS = [{ a: tLuft - .2, b: tLuft + 1.2, amp: 4 }, { a: tKrieg - .2, b: tKrieg + .8, amp: 2.6 }, { a: tHaend - .2, b: tTot + .6, amp: 1.8 }];
  DANGER = [tLuft, tKrieg, tHaend];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const night = () => ({ night: .6 }), gold = () => ({ gold: .45 });
  SHOTS = [
    // H1 reading your own obituary
    { s: 0, e: tDas - .05, light: () => ({ gold: .35, night: .35 }), cam: C(0, tDas, -10.8, -9.6, -2),
      draw: t => { bgPass({ parlor: true }); warmGlow(.4, .3, .55);
        person(nobel({ x: -.75, z: -2.6, face: 1, pose: 'hold2', item: 'paper', expr: t > tNach ? 'shock' : 'neutral' }));
        bigPaper(.75, -2.35, -2.45, 1.05, eob((t - tZeit) / .4), ['NACHRUF:', 'ALFRED NOBEL †'], { portrait: true, cross: true });
        if (t > tNach - .1) { stampText(0, -4.6, -2.15, tNach, 'DEIN EIGENER NACHRUF?!', .27, '#ffe14d'); qmarks(-.75, -2.25, -2.2, tNach + .2, 3, .3); } } },
    // H2 happened in 1888 to a Swede
    { s: tDas - .05, e: tUnd - .05, light: () => ({ gold: .3 }), cam: C(tDas, tUnd, -10.6, -9.6, 2),
      draw: t => { bgPass({ street: true });
        person(newsboy({ x: .95, z: -2.58, face: -1, pose: 'up', item: null, expr: 'grin' })); bubbleText(.55, -2.45, -2.2, tDas + .1, 'EXTRABLATT!', .6, '#ffffff', '#c8282e');
        person(nobel({ x: -.6, z: -2.6, face: 1, pose: 'shock', expr: 'shock' }));
        if (t > t1888 - .1) label(0, -4.8, -2.2, t1888, '1888', .6, '#ffffff');
        if (t > tSchwede - .1) stampText(0, -4.1, -2.15, tSchwede, 'EIN SCHWEDE', .4, '#ffe14d'); } },
    // H3 the most famous prize in the world
    { s: tUnd - .05, e: bwy.s, light: () => ({ gold: .3 }), cam: C(tUnd, bwy.s, -11.0, -9.8, -2),
      draw: t => { bgPass({ hall: true, stage: true }); medal(.55, -2.6, -2.45, .55, eob((t - tUnd) / .5), ramp(t, tBer, .4));
        person(nobel({ x: -1.0, z: -2.6, face: 1, pose: t > tPreis ? 'point' : 'shock', expr: t > tPreis ? 'neutral' : 'shock' }));
        if (t > tBer - .1) { label(0, -4.85, -2.2, tBer, 'DER BERÜHMTESTE', .34, '#ffffff'); sparkle(.55, -2.6, -2.2, tBer, .9, 8); }
        if (t > tPreis - .1) stampText(0, -4.15, -2.15, tPreis, 'PREIS DER WELT', .46, '#ffe14d'); } },
    // W1 why on 10 December?
    { s: bwy.s, e: tEs - .05, light: () => ({ night: .45 }), cam: C(bwy.s, tEs, -10.8, -9.8, 2),
      draw: t => { bgPass({ hall: true, stage: true }); calPage(.85, -2.1, -2.45, 1.2, 'DEZEMBER', 10, { k: eob((t - t10 + .3) / .35), glow: ramp(t, t10, .4) });
        person(kid({ x: -.7, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(-.7, -2.05, -2.2, tWeiss + .2, 3, .3);
        if (t > tWeiss - .1) label(0, -4.8, -2.2, tWeiss, 'WARUM IMMER AM', .3, '#ffffff');
        if (t > t10 - .1) stampText(0, -4.15, -2.15, t10, '10. DEZEMBER?', .46, '#ffe14d'); } },
    // W2 Nobel's death day
    { s: tEs - .05, e: tUnd2 - .05, light: () => ({ night: .85 }), cam: C(tEs, tUnd2, -11.0, -10.0, -2),
      draw: t => { bgPass({ parlor: true }); moonDisc(1.25, -4.0, -2.6, .3); candle(.6, -2.5, 1.2); candle(1.0, -2.5, 1.0);
        person(nobel({ x: -.55, z: -2.6, face: 1, hat: 'nobelold', expr: 'neutral' }));
        calPage(1.15, -2.3, -2.45, .7, 'DEZEMBER', 10, { year: '1896', hc: '#3a3046' });
        if (t > tEs) label(0, -4.8, -2.2, tEs, 'ALFRED NOBELS', .32, '#ffffff');
        if (t > tTodes - .1) stampText(0, -4.15, -2.15, tTodes, 'TODESTAG', .52, '#9ad0ff'); } },
    // W3 and he was an explosives inventor
    { s: tUnd2 - .05, e: bb.s, light: () => ({ gold: .2 }), cam: C(tUnd2, bb.s, -10.4, -9.4, 2),
      draw: t => { bgPass({ lab: true }); labTable(.9, -2.45, t);
        person(nobel({ x: -.4, z: -2.6, face: 1, pose: 'hold', item: 'dynamite', expr: t > tSpreng ? 'grin' : 'neutral' }));
        if (t > tSpreng - .1) { stampText(0, -4.5, -2.15, tSpreng, 'SPRENGSTOFF-ERFINDER!', .27, '#ff7a4a'); sparkle(-.2, -2.0, -2.2, tSpreng, .6, 7); } } },
    // B1 nitroglycerin: explodes at a knock
    { s: bb.s, e: t1864 - .05, light: () => ({}), cam: C(bb.s, t1864, -10.6, -9.6, -2),
      draw: t => { bgPass({ lab: true }); labTable(.95, -2.45, t);
        const wob = t > tStoss - .1 ? Math.sin(T * 40) * .12 * Math.exp(-(t - tStoss) * 2) : 0;
        person(nobel({ x: -.55, z: -2.6, face: 1, pose: 'hold', item: 'flask', lean: wob * 40, expr: t > tStoss ? 'shock' : 'neutral' }));
        if (t > tNitro - .1) label(0, -4.8, -2.2, tNitro, 'NITROGLYZERIN', .4, '#f2d24a');
        if (t > tStoss - .1) { stampText(0, -4.1, -2.15, tStoss, 'EIN STOSS = BUMM!', .31, '#ff5a4a'); } } },
    // B2 1864 the workshop blows up
    { s: t1864 - .05, e: tFuenf - .05, light: t => ({ gold: t > tLuft ? .55 : .1 }), cam: C(t1864, tFuenf, -11.4, -10.6, 2),
      draw: t => { bgPass({ lake: true }); const gone = t > tLuft + .1;
        if (!gone) shed(.9, -2.2, .75); else { setLayer(-2.2, 0); for (let i = 0; i < 6; i++) { rect(.1 + i * .3, -.15 - rnd(i) * .2, .28, .15 + rnd(i) * .2); X.fillStyle = col('#4a2a1e', 0, 0); X.fill(); ink(2, PLUM); } }
        fireball(.9, -1.2, -2.15, tLuft, 1.2); smokeBurst(.9, -1.4, -2.2, tLuft + .2, 1.1); smokeBurst(.6, -1.0, -2.2, tLuft + .5, .8); debris(.9, -1.5, -2.2, tLuft, 12, 2);
        person(nobel({ x: -1.15, z: -2.6, face: 1, pose: t > tLuft ? 'shock' : 'idle', expr: t > tLuft ? 'shock' : 'neutral' }));
        if (t > t1864 - .1) label(0, -4.85, -2.2, t1864, '1864 · STOCKHOLM', .36, '#ffffff');
        if (t > tLuft - .05) stampText(0, -4.15, -2.15, tLuft, 'KA-BUMM!', .62, '#ffcf4a'); } },
    // B3 five dead, among them brother Emil
    { s: tFuenf - .05, e: bd.s, light: () => ({ night: .8 }), cam: C(tFuenf, bd.s, -10.8, -10.0, -2),
      draw: t => { bgPass({ lake: true }); for (let i = 0; i < 5; i++) candle(-.1 + i * .38, -2.45, .9);
        person(nobel({ x: -1.0, z: -2.6, face: 1, expr: 'worried', pose: 'idle' }));
        if (t > tFuenf - .1) label(0, -4.8, -2.2, tFuenf, '5 TOTE', .5, '#ffffff');
        if (t > tEmil - .2) stampText(0, -4.1, -2.15, tEmil - .2, 'AUCH BRUDER EMIL', .36, '#9ad0ff'); } },
    // D1 mixes the oil with porous earth
    { s: bd.s, e: t1867 - .05, light: () => ({}), cam: C(bd.s, t1867, -10.6, -9.6, 2),
      draw: t => { bgPass({ lab: true }); labTable(.7, -2.45, t, { flasks: false, bowl: ramp(t, tMischt, .8) }); flaskShape(.15, -1.55 + ramp(t, tMischt, .3) * .1, .5, 1 - ramp(t, tMischt, .9) * .8);
        person(nobel({ x: -.85, z: -2.6, face: 1, pose: 'point', expr: t > tErde ? 'grin' : 'neutral' }));
        if (t > tMischt - .1) label(0, -4.8, -2.2, tMischt, 'ÖL + PORÖSE ERDE', .34, '#ffffff');
        if (t > tErde - .1) { label(0, -4.2, -2.2, tErde, '(KIESELGUR)', .26, '#ffe14d'); sparkle(.75, -1.1, -2.2, tErde, .5, 6); } } },
    // D2 1867 patent on dynamite
    { s: t1867 - .05, e: tFuer - .05, light: () => ({ gold: .3 }), cam: C(t1867, tFuer, -10.6, -9.6, -2),
      draw: t => { bgPass({ lab: true }); setLayer(-2.45, 0); dynaShape(.9, -1.9, 1.6 * eob((t - tPatent) / .4), true);
        person(nobel({ x: -.7, z: -2.6, face: 1, pose: t > tDyn ? 'cheer' : 'hold', item: t > tDyn ? null : 'scroll', expr: 'grin' }));
        if (t > t1867 - .1) label(0, -4.85, -2.2, t1867, '1867', .6, '#ffffff');
        if (t > tDyn - .1) { stampText(0, -4.1, -2.15, tDyn, 'PATENT: DYNAMIT!', .42, '#ffe14d'); sparkle(.9, -2.3, -2.2, tDyn, .9, 8); } } },
    // D3 tunnels, mines – and war
    { s: tFuer - .05, e: tAm - .05, light: t => ({ gold: t > tKrieg ? .5 : 0, night: t > tKrieg ? .25 : 0 }), cam: C(tFuer, tAm, -11.2, -10.2, 2),
      draw: t => { bgPass({ quarry: true }); const war = t > tKrieg - .05;
        if (!war) person(miner({ x: -.8, z: -2.6, face: 1, expr: 'grin' })); else { person(soldier({ x: -.9, z: -2.6, face: 1, expr: 'shock' })); person(soldier({ x: -.15, z: -2.62, face: 1, seed: 62, h: 1.68, expr: 'worried' })); }
        smokeBurst(1.1, -1.1, -2.3, tTunnel - .05, .8); debris(1.1, -1.2, -2.3, tTunnel, 6, 1.4); smokeBurst(.6, -1.3, -2.3, tBerg - .05, .9); debris(.6, -1.4, -2.3, tBerg, 6, 1.6);
        fireball(1.0, -1.3, -2.2, tKrieg, 1.0); smokeBurst(1.0, -1.3, -2.25, tKrieg + .2, 1.0);
        if (t > tTunnel - .1 && !war) label(0, -4.8, -2.2, tTunnel, t > tBerg - .1 ? 'TUNNEL · BERGWERKE' : 'TUNNEL', .36, '#ffffff');
        if (war) stampText(0, -4.3, -2.15, tKrieg, 'UND IM KRIEG', .48, '#ff5a4a'); } },
    // D4 over 90 factories
    { s: tAm - .05, e: bo.s, light: () => ({ gold: .35 }), cam: C(tAm, bo.s, -10.8, -9.8, -2),
      draw: t => { bgPass({ industry: true }); const d = T - t90;
        for (let i = 0; i < 22; i++) { const dd = d - rnd(i * 5) * 1.0; if (dd < 0) continue; const y = -4.0 + dd * dd * 5 + rnd(i) * .4; if (y > -.1) continue; coin(-.6 + (rnd(i * 3) - .5) * 2.2, y, -2.5, .09); }
        person(nobel({ x: -.4, z: -2.6, face: 1, hat: 'nobel', pose: t > t90 ? 'cheer' : 'hold', expr: 'grin' }));
        if (t > t90 - .1) stampText(0, -4.6, -2.15, t90, 'ÜBER 90 FABRIKEN', .42, '#ffe14d'); } },
    // O1 brother Ludvig dies in Cannes
    { s: bo.s, e: tDoch - .05, light: () => ({ gold: .7 }), cam: C(bo.s, tDoch, -10.8, -9.8, 2),
      draw: t => { bgPass({ riviera: true }); person(ludvig({ x: .2, z: -2.6, face: 1, expr: t > tCannes ? 'worried' : 'neutral' }));
        if (t > tLud - .1) label(0, -4.85, -2.2, tLud, 'BRUDER LUDVIG †', .38, '#ffffff');
        if (t > tCannes - .1) label(0, -4.2, -2.2, tCannes, 'CANNES, 1888', .34, '#ffe14d'); } },
    // O2 newspapers mix up the brothers
    { s: tDoch - .05, e: tEine - .05, light: () => ({ gold: .2 }), cam: C(tDoch, tEine, -10.6, -9.6, -2),
      draw: t => { bgPass({ street: true }); const sw = ramp(t, tVerw, .6);
        frame(lerp(-.85, .85, sw), -3.0, -2.45, .9, 'L'); frame(lerp(.85, -.85, sw), -3.0 - Math.sin(sw * PI) * .4, -2.45, .9, 'A');
        person(newsboy({ x: -.1, z: -2.6, face: 1, pose: 'up', item: null, expr: t > tTod ? 'grin' : 'neutral' }));
        if (t > tVerw - .1) stampText(0, -4.75, -2.15, tVerw, 'VERWECHSELT!', .4, '#ff5a4a');
        bigPaper(0, -2.0, -2.3, .95, eob((t - tAlf) / .35), ['ALFRED NOBEL', 'IST TOT!'], {}); } },
    // O3 "The merchant of death is dead"
    { s: tEine - .05, e: bw.s, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tEine, x: 0, y: -1.6, z: -10.6, hy: 250, roll: 0 }, { t: bw.s, x: 0, y: -1.7, z: -9.4, hy: 245, roll: -3 }]),
      draw: t => { bgPass({ parlor: true }); warmGlow(.3, .3, .55);
        person(nobel({ x: -1.15, z: -2.62, face: 1, pose: t > tHaend ? 'shock' : 'hold2', item: t > tHaend ? null : 'paper', expr: t > tHaend ? 'shock' : 'neutral' }));
        bigPaper(.5, -2.35, -2.45, 1.3, eob((t - tEine) / .4), ['„DER HÄNDLER', 'DES TODES', 'IST TOT“'], { hc: '#a8141e' });
        if (t > tEine) label(0, -4.85, -2.2, tEine, 'EINE SOLL GESCHRIEBEN HABEN:', .22, '#ffffff');
        if (t > tTot - .1) stampText(-.9, -4.1, -2.15, tTot, 'AUTSCH!', .44, '#ffe14d'); } },
    // T1 1895: secretly signs his will
    { s: bw.s, e: t94 - .05, light: () => ({ gold: .4 }), cam: C(bw.s, t94, -10.8, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#4a5a4a', wall2: '#5a6a5a' }); table(.85, -2.45, 1.6); candle(1.4, -2.45, .8);
        setLayer(-2.4, 0); rect(.4, -1.0, .7, .16); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
        person(nobel({ x: -.3, z: -2.6, face: 1, hat: 'nobelold', pose: 'hold', item: 'quill', expr: t > tHeim ? 'grin' : 'neutral' }));
        if (t > t1895 - .1) label(0, -4.85, -2.2, t1895, '1895 · PARIS', .44, '#ffffff');
        if (t > tHeim - .1) stampText(0, -4.15, -2.15, tHeim, 'GEHEIMES TESTAMENT', .32, '#ffe14d'); } },
    // T2 94 percent into prizes
    { s: t94 - .05, e: tPhys - .05, light: () => ({ gold: .3 }), cam: C(t94, tPhys, -10.6, -9.6, -2),
      draw: t => { bgPass({ parlor: true, wall: '#4a5a4a', wall2: '#5a6a5a' }); pie(.85, -3.0, -2.45, .62, .94 * ramp(t, t94 - .1, .8), eob((t - t94 + .2) / .3));
        piggy(.85, -1.0, -2.45, .9, eob((t - tPreise) / .3)); for (let i = 0; i < 8; i++) { const u = ((T - tPreise) * 1.4 + i / 8) % 1; if (T > tPreise) coin(lerp(-.3, .85, u), -1.9 + Math.sin(u * PI) * -.6 + u * .5, -2.4, .08); }
        person(nobel({ x: -.75, z: -2.6, face: 1, hat: 'nobelold', pose: 'point', expr: 'grin' }));
        if (t > tVerm - .1) label(0, -4.85, -2.2, tVerm, 'SEINES VERMÖGENS', .32, '#ffffff'); } },
    // T3 five prize categories
    { s: tPhys - .05, e: bf.s, light: () => ({ gold: .35 }), cam: C(tPhys, bf.s, -11.0, -10.0, 2),
      draw: t => { bgPass({ hall: true }); person(nobel({ x: 0, z: -2.6, face: 1, hat: 'nobelold', pose: t > tFrie ? 'cheer' : 'hold', item: t > tFrie ? null : 'scroll', expr: 'grin' }));
        badge(-1.35, -3.9, -2.2, tPhys, 'PHYSIK', '#2f6fd0', 'atom'); badge(-.45, -4.35, -2.2, tChem, 'CHEMIE', '#3e8a4c', 'flask'); badge(.45, -4.35, -2.2, tMed, 'MEDIZIN', '#c8282e', 'cross');
        badge(1.35, -3.9, -2.2, tLit, 'LITERATUR', '#8a5a2a', 'book'); badge(0, -3.15, -2.15, tFrie, 'FRIEDEN', '#5a9ad0', 'dove'); if (t > tFrie) sparkle(0, -3.2, -2.15, tFrie, .8, 8); } },
    // F1 the family is horrified
    { s: bf.s, e: tDoch3 - .05, light: () => ({}), cam: C(bf.s, tDoch3, -10.6, -9.6, -2),
      draw: t => { bgPass({ parlor: true }); person(uncle({ x: -1.15, z: -2.6, face: 1, pose: 'shock' })); person(aunt({ x: -.3, z: -2.62, face: 1, pose: 'shock' }));
        person(uncle({ x: 1.0, z: -2.58, face: -1, seed: 63, c: '#3a4a3a', must: '#8a7a6a', pose: t > tEnts ? 'push' : 'shock' }));
        if (t > tFam - .1) label(0, -4.85, -2.2, tFam, 'DIE FAMILIE:', .4, '#ffffff');
        if (t > tEnts - .1) stampText(0, -4.15, -2.15, tEnts, 'ENTSETZT!', .56, '#ff5a4a'); } },
    // F2 assistant Ragnar Sohlman, only 26, pushes it through
    { s: tDoch3 - .05, e: t1901 - .05, light: () => ({ gold: .2 }), cam: C(tDoch3, t1901, -10.8, -9.8, 2),
      draw: t => { bgPass({ parlor: true }); person(uncle({ x: 1.2, z: -2.58, face: -1, seed: 63, c: '#3a4a3a', must: '#8a7a6a', expr: t > tDurch ? 'shock' : 'neutral' }));
        person(sohlman({ x: -.4, z: -2.6, face: 1, pose: t > tDurch ? 'cheer' : 'hold', item: t > tDurch ? null : 'scroll', expr: t > tDurch ? 'grin' : 'neutral' }));
        if (t > tRag - .1) label(0, -4.85, -2.2, tRag, 'RAGNAR SOHLMAN', .36, '#ffffff');
        if (t > t26 - .1) label(0, -4.25, -2.2, t26, 'ERST 26', .34, '#ffe14d');
        if (t > tDurch - .1) { checkMark(-.4, -3.3, -2.15, tDurch, .45); stampText(.6, -3.4, -2.15, tDurch, 'GESCHAFFT!', .34, '#8aff9a'); } } },
    // F3 1901 first Nobel prizes
    { s: t1901 - .05, e: bz.s, light: () => ({ gold: .3 }), cam: C(t1901, bz.s, -11.0, -10.0, -2),
      draw: t => { bgPass({ hall: true, stage: true }); medal(1.1, -2.9, -2.45, .4, eob((t - tErst) / .4), ramp(t, tErst, .4));
        person(laureate({ x: -.9, z: -2.6, face: 1, pose: t > tVerl ? 'cheer' : 'hold', item: t > tVerl ? null : 'medal' })); person(scholar({ x: .1, z: -2.62, face: 1, hat: 'tophat', pose: 'wave', expr: 'smile' }));
        if (t > t1901 - .1) label(0, -4.85, -2.2, t1901, '1901', .6, '#ffffff');
        if (t > tErst - .1) { stampText(0, -4.15, -2.15, tErst, 'DIE ERSTEN NOBELPREISE', .32, '#ffe14d'); sparkle(1.1, -2.9, -2.2, tErst, .8, 8); } } },
    // P1 and the "merchant of death" sentence?
    { s: bz.s, e: tDen - .05, light: () => ({ night: .5 }), cam: C(bz.s, tDen, -10.8, -9.8, 2),
      draw: t => { bgPass({ parlor: true }); bigPaper(.6, -2.4, -2.45, 1.15, 1, ['„DER HÄNDLER', 'DES TODES', 'IST TOT“'], { hc: '#a8141e' });
        person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(.6, -3.6, -2.2, tHaend2, 3, .35);
        if (t > tUnd3 - .1) label(0, -4.85, -2.2, tUnd3, 'UND DIESER SATZ?', .4, '#ffffff'); } },
    // P2 nobody has found the original
    { s: tDen - .05, e: tDer - .05, light: () => ({ gold: .15 }), cam: C(tDen, tDer, -10.8, -9.8, -2),
      draw: t => { bgPass({ archive: true }); person(scholar({ x: -.3, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: t > tOrig ? 'shock' : 'worried' }));
        const fly = T - tNiem; for (let i = 0; i < 6; i++) { const dd = fly - i * .15; if (dd < 0 || dd > 1.4) continue; setLayer(-2.4, 0); X.save(); X.translate(.9 + dd * (rnd(i) - .3) * 2, -2.2 - dd * 1.5 + dd * dd * 1.6); X.rotate(dd * 5 + i); rect(-.18, -.24, .36, .48); X.fillStyle = col('#f2ecd8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); }
        if (t > tNiem - .1) label(0, -4.85, -2.2, tNiem, 'BIS HEUTE IM ORIGINAL…', .3, '#ffffff');
        if (t > tGef - .1) { stampText(0, -4.15, -2.15, tGef, 'NIE GEFUNDEN!', .5, '#ff5a4a'); crossMark(.9, -2.3, -2.15, tGef + .1, .6); } } },
    // P3 the prize begins with a "Zeitungsente" (newspaper duck = hoax) – maybe two
    { s: tDer - .05, e: bz.e, light: () => ({ gold: .35, night: .3 }), cam: t => keys(t, [{ t: tDer, x: 0, y: -1.5, z: -11.2, hy: 250, roll: -2 }, { t: tEnte, x: .1, y: -1.6, z: -10.0, hy: 245, roll: 2 }, { t: bz.e, x: .1, y: -1.6, z: -9.6, hy: 245, roll: 3 }]),
      draw: t => { bgPass({ hall: true, stage: true }); medal(-.95, -3.2, -2.45, .4, 1, .6);
        person(nobel({ x: -.95, z: -2.62, face: 1, hat: 'nobelold', pose: t > tEnte ? 'shock' : 'idle', expr: t > tEnte ? 'shock' : 'neutral' }));
        duck(.45, -2.55, 1.35, eob((t - tEnte + .15) / .35), -1); duck(1.5, -2.5, 1.05, eob((t - tZwei + .1) / .35), -1);
        if (t > tBer2() - .1) label(0, -4.85, -2.2, tBer2(), 'DER NOBELPREIS BEGINNT MIT…', .25, '#ffffff');
        if (t > tEnte - .1) { stampText(0, -4.15, -2.15, tEnte, 'EINER ZEITUNGSENTE!', .34, '#ffe14d'); sparkle(.55, -.8, -2.2, tEnte, .6, 6); }
        if (t > tZwei - .1) { label(1.0, -3.3, -2.2, tZwei, '…ODER ZWEI?', .3, '#ffffff'); sparkle(1.45, -.6, -2.2, tZwei, .5, 6); } } },
  ];
  function tBer2() { return w('berühmteste', bz.s); }
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
