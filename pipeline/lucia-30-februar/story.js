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
// Lucia am falschen Tag – und Schwedens 30. Februar 1712
// ---------- hats ----------
const _hat2 = hat;
function blondHair(top, hy, HH, hw) {
  for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .3 * hw, top + .1 * HH); X.quadraticCurveTo(s * .62 * hw, hy, s * .5 * hw, hy + .62 * HH); X.lineTo(s * .36 * hw, hy + .5 * HH); X.quadraticCurveTo(s * .44 * hw, hy, s * .2 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#f2cf6a', 0, 0); X.fill(); X.stroke(); }
  X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .2 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f2cf6a', 0, 0); X.fill(); X.stroke();
}
function wreath(top, HH, hw, berries) {
  X.beginPath(); X.ellipse(0, top + .08 * HH, .52 * hw, .12 * HH, 0, 0, 2 * PI); X.fillStyle = col('#2f6a3a', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 9; i++) { const a = PI + i / 8 * PI; ell(Math.cos(a) * .5 * hw, top + .08 * HH + Math.sin(a) * .1 * HH, .07 * hw, .05 * HH); X.fillStyle = col(i % 2 ? '#3e8a4c' : '#2a5e34', 0, 0); X.fill(); }
  if (berries) for (let i = 0; i < 5; i++) { ell((-.4 + i * .2) * hw, top + .12 * HH, .035 * hw, .035 * hw); X.fillStyle = '#d8283a'; X.fill(); }
}
function flameAt(x, y, s, seed = 0) {
  const fl = 1 + .18 * Math.sin(T * 13 + seed * 7) + .08 * Math.sin(T * 23 + seed);
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 0, x, y, s * 6); g.addColorStop(0, 'rgba(255,210,120,.55)'); g.addColorStop(1, 'rgba(255,190,100,0)');
  X.fillStyle = g; X.fillRect(x - s * 6, y - s * 6, s * 12, s * 12); X.restore();
  X.beginPath(); X.moveTo(x, y - s * 2.2 * fl); X.quadraticCurveTo(x + s, y - s * .4, x, y + s * .3); X.quadraticCurveTo(x - s, y - s * .4, x, y - s * 2.2 * fl); X.fillStyle = '#ffcf4a'; X.fill();
  ell(x, y - s * .3, s * .35, s * .6); X.fillStyle = '#fff4c8'; X.fill();
}
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'lucia') { blondHair(top, hy, HH, hw); wreath(top, HH, hw, true);
    for (let i = 0; i < 5; i++) { const cx = (-.36 + i * .18) * hw, cy = top + .02 * HH - (i === 2 ? .04 : 0) * HH; rect(cx - .035 * hw, cy - .34 * HH, .07 * hw, .34 * HH); X.fillStyle = '#fbf6ea'; X.fill(); X.stroke();
      if (!window.CANDLE_OUT) flameAt(cx, cy - .38 * HH, .045 * hw, i); } }
  else if (t === 'tarna') { blondHair(top, hy, HH, hw); wreath(top, HH, hw, false); }
  else if (t === 'starboy') { X.beginPath(); X.moveTo(-.4 * hw, top + .12 * HH); X.lineTo(0, top - 1.15 * HH); X.lineTo(.4 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#f8f6f0', 0, 0); X.fill(); X.stroke();
    for (const [sx, sy] of [[-.12, -.1], [.1, -.45], [-.04, -.78]]) starShape(sx * hw, top + sy * HH, .07 * hw, 0); }
  else if (t === 'crown') { X.beginPath(); X.moveTo(-.42 * hw, top + .12 * HH); X.lineTo(-.42 * hw, top - .22 * HH); X.lineTo(-.21 * hw, top - .06 * HH); X.lineTo(0, top - .3 * HH); X.lineTo(.21 * hw, top - .06 * HH); X.lineTo(.42 * hw, top - .22 * HH); X.lineTo(.42 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke(); ell(0, top - .02 * HH, .05 * hw, .05 * hw); X.fillStyle = '#2f6fd0'; X.fill(); }
  else if (t === 'mitre') { X.beginPath(); X.moveTo(-.36 * hw, top + .14 * HH); X.quadraticCurveTo(-.4 * hw, top - .5 * HH, 0, top - .78 * HH); X.quadraticCurveTo(.4 * hw, top - .5 * HH, .36 * hw, top + .14 * HH); X.closePath();
    X.fillStyle = col('#f6f2ea', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, top - .74 * HH); X.lineTo(0, top + .12 * HH); X.moveTo(-.3 * hw, top - .1 * HH); X.lineTo(.3 * hw, top - .1 * HH); X.strokeStyle = col('#d8a020', 0, 0); X.lineWidth = .045 * hw; X.stroke(); }
  else if (t === 'tricorn') { X.beginPath(); X.moveTo(-.62 * hw, top + .1 * HH); X.quadraticCurveTo(-.5 * hw, top - .32 * HH, 0, top - .2 * HH); X.quadraticCurveTo(.5 * hw, top - .32 * HH, .62 * hw, top + .1 * HH); X.quadraticCurveTo(0, top + .2 * HH, -.62 * hw, top + .1 * HH); X.closePath();
    X.fillStyle = col('#1e1c26', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.55 * hw, top + .08 * HH); X.quadraticCurveTo(0, top + .14 * HH, .55 * hw, top + .08 * HH); X.strokeStyle = col('#f0c030', 0, 0); X.lineWidth = .03 * hw; X.stroke(); }
  else if (t === 'wig') { for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { ell(s * .46 * hw, hy - .05 * HH + k * .2 * HH, .1 * hw, .09 * HH); X.fillStyle = col('#ecebe6', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .2 * HH, .48 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#ecebe6', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'fur') { rect(-.46 * hw, top - .22 * HH, .92 * hw, .36 * HH); X.fillStyle = col('#6a4a32', 0, 0); X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 7; i++) { X.moveTo((-.4 + i * .13) * hw, top - .22 * HH); X.lineTo((-.36 + i * .13) * hw, top - .1 * HH); } X.strokeStyle = col('#4a321e', 0, 0); X.lineWidth = .02 * hw; X.stroke(); }
  else if (t === 'bridal') { blondHair(top, hy, HH, hw); X.beginPath(); X.moveTo(-.3 * hw, top + .05 * HH); X.quadraticCurveTo(-.85 * hw, hy + .4 * HH, -.6 * hw, hy + 1.2 * HH); X.lineTo(-.2 * hw, hy + .9 * HH); X.closePath(); X.globalAlpha = .75; X.fillStyle = '#ffffff'; X.fill(); X.globalAlpha = 1; X.stroke();
    for (let i = 0; i < 6; i++) { ell((-.4 + i * .16) * hw, top + .06 * HH, .07 * hw, .07 * hw); X.fillStyle = ['#ff8ab0', '#ffe14d', '#ffffff'][i % 3]; X.fill(); X.stroke(); } }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'candle') { rect(r[0] - .03, r[1] - .32, .06, .34); X.fillStyle = '#fbf6ea'; X.fill(); X.stroke(); flameAt(r[0], r[1] - .36, .03, 3); return; }
  if (t === 'buns') { rect(r[0] - .1, r[1] - .06, .55, .05); X.fillStyle = col('#c8b070', 0, 0); X.fill(); X.stroke(); for (let i = 0; i < 3; i++) lussekatt(r[0] + .02 + i * .16, r[1] - .12, .07); return; }
  if (t === 'star') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0] + .02, r[1] - .7); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .04; X.stroke(); starShape(r[0] + .02, r[1] - .8, .14, T * .8); return; }
  if (t === 'scroll') { rect(r[0] - .05, r[1] - .5, .42, .56); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(r[0] + .02, r[1] - .4 + i * .11); X.lineTo(r[0] + .3, r[1] - .4 + i * .11); } X.strokeStyle = col('#8a6a4a', 0, 0); X.lineWidth = .02; X.stroke();
    ell(r[0] + .16, r[1] + .02, .06, .06); X.fillStyle = '#c8282e'; X.fill(); return; }
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); ell(0, -.22, .05, .22); X.fillStyle = '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.42); X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'bouquet') { for (let i = 0; i < 5; i++) { ell(r[0] + (i - 2) * .06, r[1] - .12 - (i % 2) * .05, .06, .06); X.fillStyle = ['#ff8ab0', '#ffe14d', '#ff5a6a', '#ffffff', '#b08af0'][i]; X.fill(); X.stroke(); } return; }
  if (t === 'scissors') { X.save(); X.translate(r[0] + .1, r[1] - .2); X.rotate(-.6 + Math.sin(T * 10) * .2); for (const s of [-1, 1]) { X.save(); X.rotate(s * .25); rect(-.03, -.5, .06, .5); X.fillStyle = '#c8ccd6'; X.fill(); X.stroke(); ell(0, .1, .08, .08); X.strokeStyle = '#c8282e'; X.lineWidth = .04; X.stroke(); X.restore(); } X.restore(); return; }
  return _item(t, hands, h, p);
};
const lucia = (o) => Object.assign({ c: '#f8f6f0', hat: 'lucia', belt: '#c8282e', shoe: '#e8e2d6', seed: 31, h: 1.6, expr: 'smile', pose: 'hold', item: 'candle' }, o);
const tarna = (o) => Object.assign({ c: '#f8f6f0', hat: 'tarna', belt: '#3e8a4c', shoe: '#e8e2d6', seed: 32, h: 1.5, expr: 'smile', pose: 'hold', item: 'candle' }, o);
const starboy = (o) => Object.assign({ kid: true, c: '#f8f6f0', hat: 'starboy', belt: null, shoe: '#e8e2d6', seed: 33, h: 1.3, expr: 'grin', pose: 'hold', item: 'star' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const pope = (o) => Object.assign({ c: '#f6f2ea', hat: 'mitre', belt: '#d8a020', shoe: '#c8282e', seed: 41, h: 1.74, expr: 'neutral' }, o);
const king = (o) => Object.assign({ c: '#2a4a8a', hat: 'crown', belt: '#f0c030', shoe: '#1e1a20', seed: 42, h: 1.76, expr: 'neutral' }, o);
const swede = (o) => Object.assign({ c: '#3a5a8a', hat: 'fur', belt: '#f0c030', shoe: '#2a1e16', seed: 43, h: 1.76, expr: 'neutral', must: '#c8a060' }, o);
const scholar = (o) => Object.assign({ c: '#3a3046', hat: 'wig', belt: null, shoe: '#1e1a20', seed: 44, h: 1.72, expr: 'neutral' }, o);
const soldier = (o) => Object.assign({ c: '#2a4a8a', hat: 'tricorn', belt: '#f0c030', shoe: '#1e1a20', seed: 45, h: 1.74, expr: 'worried', item: 'spear', pose: 'hold' }, o);
const groom = (o) => Object.assign({ c: '#2a2a3a', hat: 'hair', belt: null, shoe: '#1e1a20', seed: 46, h: 1.78, expr: 'grin' }, o);
const bride = (o) => Object.assign({ c: '#f8f6f0', hat: 'bridal', belt: '#ff8ab0', shoe: '#e8e2d6', seed: 47, h: 1.62, expr: 'smile', pose: 'hold', item: 'bouquet' }, o);

// ---------- props ----------
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function starShape(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath();
  X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(2.6 / S, r * .08); X.stroke(); X.restore(); }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function arrowPath(x0, y0, x1, y1, z, k, bend = 1.2) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.18, .12]); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .12, .12); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
// calendar sheet (local drawing, centered)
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
// tear-off sequence: list of [mon, day, opts]; pages torn evenly between t0 and t0+dur
function tearSeq(x, y, z, s, t0, dur, list) { const n = list.length - 1; let idx = 0; const tj = j => t0 + (n > 1 ? j * dur / (n - 1) : 0);
  for (let j = 0; j < n; j++) if (T >= tj(j)) idx = j + 1;
  const cur = list[idx]; calPage(x, y, z, s, cur[0], cur[1], cur[2] || {});
  for (let j = 0; j < n; j++) { const d = T - tj(j); if (d < 0 || d > .9) continue; const pg = list[j], sd = j % 2 ? 1 : -1;
    setLayer(z - .05, 0); X.save(); X.translate(x + sd * d * 2.2 * s, y - d * 1.6 * s + d * d * 3 * s); X.rotate(sd * d * 3); X.scale(s, s); X.globalAlpha = 1 - d / .9; sheet(pg[0], pg[1], pg[2] || {});
    if (pg[2] && pg[2].x) { X.beginPath(); X.moveTo(-.35, -.15); X.lineTo(.35, .5); X.moveTo(.35, -.15); X.lineTo(-.35, .5); X.strokeStyle = '#ff4a3a'; X.lineWidth = .08; X.stroke(); }
    X.globalAlpha = 1; X.restore(); } }
function lussekatt(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s);
  for (const sd of [-1, 1]) { X.beginPath(); X.arc(sd * .45, -sd * .05, .5, 0, 2 * PI); X.fillStyle = col('#f2a62a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .12; X.stroke();
    X.beginPath(); X.arc(sd * .45, -sd * .05, .28, 0, 1.6 * PI); X.strokeStyle = col('#c87818', 0, 0); X.lineWidth = .1; X.stroke(); ell(sd * .45, -sd * .05, .1, .1); X.fillStyle = '#3a1a22'; X.fill(); }
  X.restore(); }
function bunTray(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, .1, .9, .2); X.fillStyle = col('#c8b070', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const [bx, by] of [[-.45, -.05], [0, -.1], [.45, -.05], [-.22, -.3], [.22, -.3]]) lussekatt(bx, by, .2); X.restore(); }
function clockFace(x, y, z, r, mins, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = col('#f8f2e0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.sin(a) * r * .78, -Math.cos(a) * r * .78); X.lineTo(Math.sin(a) * r * .9, -Math.cos(a) * r * .9); X.lineWidth = r * .05; X.stroke(); }
  if (mins > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r * .72, -PI / 2, -PI / 2 + mins / 60 * 2 * PI); X.closePath(); X.fillStyle = 'rgba(255,90,74,.55)'; X.fill(); }
  const am = mins / 60 * 2 * PI; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(am) * r * .7, -Math.cos(am) * r * .7); X.lineWidth = r * .07; X.lineCap = 'round'; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -r * .45); X.lineWidth = r * .09; X.stroke(); ell(0, 0, r * .07, r * .07); X.fillStyle = PLUM; X.fill(); X.restore(); }
function sunDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, r * .3, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,220,140,.7)'); g.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = g; X.fillRect(x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8); X.restore();
  ell(x, y, r, r); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); }
function moonDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, r * .3, x, y, r * 2.6); g.addColorStop(0, 'rgba(200,215,255,.5)'); g.addColorStop(1, 'rgba(200,215,255,0)'); X.fillStyle = g; X.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2); X.restore();
  ell(x, y, r, r); X.fillStyle = '#f6f2dc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .07; X.stroke(); ell(x + r * .3, y - r * .2, r * .18, r * .18); X.fillStyle = '#ddd8c0'; X.fill(); ell(x - r * .3, y + r * .3, r * .12, r * .12); X.fill(); }
function hearts(x, y, z, t0, n = 6) { if (T < t0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const d = ((T - t0) * .5 + i / n) % 1, px = x + (rnd(i * 5) - .5) * 1.6 + Math.sin(d * 6 + i) * .15, py = y - d * 1.6, s = .12 * Math.sin(d * PI);
    X.save(); X.translate(px, py); X.scale(s, s); X.beginPath(); X.moveTo(0, .35); X.bezierCurveTo(-1, -.3, -.4, -1, 0, -.4); X.bezierCurveTo(.4, -1, 1, -.3, 0, .35); X.fillStyle = '#ff5a7a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .12; X.stroke(); X.restore(); } }
function tent(x, z, s = 1, c = '#e8dcc0') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-1.6, 0); X.lineTo(0, -2.2); X.lineTo(1.6, 0); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(0, -2.2); X.lineTo(-.45, 0); X.lineTo(.45, 0); X.closePath(); X.fillStyle = col('#3a2a32', 0, 0); X.fill(); ink(2.4, PLUM);
  X.beginPath(); X.moveTo(0, -2.2); X.lineTo(0, -2.9); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(0, -2.9); X.lineTo(.55 + Math.sin(T * 5) * .05, -2.75); X.lineTo(0, -2.6); X.closePath(); X.fillStyle = col('#2f6fd0', 0, 0); X.fill(); ink(2, PLUM);
  rect(.06, -2.84, .3, .06); X.fillStyle = '#f0c030'; X.fill(); X.restore(); }
function cannon(x, z, s = 1, face = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(face * s, s);
  X.save(); X.translate(0, -.45); X.rotate(-.25); rect(-.2, -.16, 1.3, .32); X.fillStyle = col('#3a3a46', 0, 0); X.fill(); ink(3, PLUM); X.restore();
  ell(0, -.3, .3, .3); X.fillStyle = col('#7a5232', 0, 0); X.fill(); ink(3, PLUM); ell(0, -.3, .07, .07); X.fillStyle = PLUM; X.fill(); X.restore(); }
function smokeBurst(x, y, z, t0, s = 1) { const u = (T - t0) / 1.2; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, r = s * (.2 + 1.2 * Math.sqrt(u)); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * .6 - u * s, s * (.45 - .2 * u), s * (.4 - .2 * u)); X.globalAlpha = 1 - u; X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); ink(2, PLUM); X.globalAlpha = 1; }
  if (u < .25) { ell(x, y, s * .5 * (1 - u * 4), s * .5 * (1 - u * 4)); X.fillStyle = '#ffcf4a'; X.fill(); } }
function church(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-2, -2.6, 4, 2.6); X.fillStyle = col('#f2eee6', 0, 0); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(-2.3, -2.6); X.lineTo(0, -4.0); X.lineTo(2.3, -2.6); X.closePath(); X.fillStyle = col('#a8322a', 0, 0); X.fill(); ink(3, PLUM);
  rect(-.7, -5.6, 1.4, 3.0); X.fillStyle = col('#f2eee6', 0, 0); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(-.85, -5.6); X.lineTo(0, -7.4); X.lineTo(.85, -5.6); X.closePath(); X.fillStyle = col('#3a4a5a', 0, 0); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(0, -7.4); X.lineTo(0, -7.9); X.moveTo(-.2, -7.7); X.lineTo(.2, -7.7); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke();
  X.beginPath(); X.arc(0, -4.6, .3, PI, 2 * PI); X.lineTo(.3, -4.1); X.lineTo(-.3, -4.1); X.closePath(); X.fillStyle = col('#3a3456', 0, 0); X.fill(); ink(2.2, PLUM);
  X.beginPath(); X.arc(0, -1.1, .5, PI, 2 * PI); X.lineTo(.5, 0); X.lineTo(-.5, 0); X.closePath(); X.fillStyle = col('#6a3a22', 0, 0); X.fill(); ink(2.4, PLUM);
  for (const wx of [-1.3, 1.3]) { X.beginPath(); X.arc(wx, -1.7, .3, PI, 2 * PI); X.lineTo(wx + .3, -1.1); X.lineTo(wx - .3, -1.1); X.closePath(); X.fillStyle = col(NIGHT > .3 ? '#ffd27a' : '#9ab8d8', 0, 0); X.fill(); ink(2.2, PLUM); }
  X.restore(); }
// ---------- worlds ----------
function svillage(o = {}) { // Swedish winter village with Falu-red cottages
  sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#e3e9f0');
  lhouse(-14, 40, 1.1, '#a8322a'); lhouse(14, 46, 1.2, '#9a2e28'); lhouse(-4, 60, 1.0, '#b0382e');
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  if (o.church) church(5, 24, 1.3); else lhouse(4, 20, 1.0, '#a8322a');
  lawn(12, '#e9eef4', -60, 60);
}
function hall(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a1e2a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a3a4a'); X.fill();
  for (let i = -6; i <= 6; i++) { const ax = i * 3; rect(ax - .35, -9, .7, 9); X.fillStyle = col('#c8b08a'); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.arc(ax + 1.5, -6, 1.15, PI, 2 * PI); X.lineTo(ax + 2.65, 0); X.lineTo(ax + .35, 0); X.closePath(); X.fillStyle = col(o.arch || '#5a2232'); X.fill(); ink(2.4, PLUM); }
  rect(-40, -9.4, 80, .5); X.fillStyle = col('#d8a020'); X.fill(); ink(2, PLUM);
  lawn(8, '#b8a888', -40, 40, 0); for (const z of [6, 4, 2, 0, -2, -4]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#9a8a6a'); lw(2); X.stroke(); } }
function study(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#4a5a6a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#3e4e5e'); lw(5); X.stroke();
  for (const sx of [-5.5, 5.5]) { rect(sx - 1.2, -6.5, 2.4, 6.5); X.fillStyle = col('#6a4a32'); X.fill(); ink(2.6, PLUM);
    for (let r = 0; r < 5; r++) { const yy = -6.3 + r * 1.28; rect(sx - 1.1, yy + 1.0, 2.2, .1); X.fillStyle = col('#4a3222'); X.fill();
      for (let b = 0; b < 4; b++) { rect(sx - 1.0 + b * .52, yy + .25, .46, .75); X.fillStyle = col(['#8a3a3a', '#3a5a7a', '#c8b08a', '#4a6a3a'][(b + r) % 4]); X.fill(); ink(1.6, PLUM); } } }
  windowAt(0, -2.2, 8, 1.6, 2.2, NIGHT > .4 ? '#1e2a5a' : '#bcd3ea');
  floorBoards('#6a4630', '#523522'); }
function camp() { sky(); ridge(4200, '#6a7898', -200, 160, 0.0012, 2.1, .5); ridge(1800, '#8a98b0', -60, 60, 0.0026, 5.3, .3); lawn(600, '#d8dee8');
  for (let i = 0; i < 8; i++) tent(-60 + i * 17, 120, 3, '#d8ccb0'); lawn(60, '#e0e6ee'); lawn(12, '#e8edf3', -60, 60); }
function farWorld(o = {}) {
  if (o.village) return svillage(o); if (o.hall) return hall(o); if (o.study) return study(o); if (o.camp) return camp(); if (o.parlor) return parlor(o);
  return svillage(o);
}
function procession(x0, z, t, o = {}) { // Lucia + 2 tärnor + star boy
  const w = o.walk ? t * 5 : null, ex = o.expr || {};
  person(tarna({ x: x0 - 1.05, z: z + .04, face: 1, walk: w, expr: ex.t || 'smile' }));
  person(starboy({ x: x0 + 1.1, z: z + .02, face: -1, walk: w === null ? null : w + 1, expr: ex.s || 'grin', pose: o.sPose || 'hold', item: o.sPose && o.sPose !== 'hold' ? null : 'star' }));
  person(lucia({ x: x0, z: z, face: 1, walk: w === null ? null : w + 2, expr: ex.l || 'smile', pose: o.lPose || 'hold', item: o.lItem === undefined ? 'candle' : o.lItem }));
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwy = B('why'), bp = B('pope'), bpl = B('plan'), bwr = B('war'), bf = B('feb30'), bs = B('switch'), bz = B('payoff');
  const t13 = w('13'), tSchw = w('Schweden'), tLucia = w('Lucia'), tKrone = w('Lichterkrone'), tKleid = w('Kleid'), tSafran = w('Safranbrötchen'), tDoch = w('Doch'), tFalsch = w('falschen'), tSchuld = w('Schuld'), tKal = w('Kalender'), t30 = w('30'), tFeb = w('Februar'),
    tWeiss = w('Weißt'), tIm = w('Im', bwy.s), tLaeng = w('längste', bwy.s), tNacht = w('Nacht', bwy.s), tDoch2 = w('Doch', bwy.s), tElf = w('elf'), tMin = w('Minuten'), tLang = w('lang', bwy.s), tUeber = w('Über'), tJh = w('Jahrhunderte'), tTage = w('Tage', bwy.s),
    t1582 = w('1582'), tPapst = w('Papst'), tAuf = w('Auf', bp.s), t4 = w('4'), t15 = w('15'), tZehn = w('Zehn', bp.s), tWeg = w('weg', bp.s), tDas = w('Das', bp.s), tEvang = w('evangelische'), tNicht = w('nicht', bp.s),
    t1700 = w('1700'), tSchlau = w('schlaue'), tIdee = w('Idee'), tStatt = w('Statt'), tVierzig = w('vierzig'), tSchalt = w('Schalttage', bpl.s), tIm2 = w('Im', bpl.s), tKlappt = w('klappt'), tKein = w('kein', bpl.s), t29 = w('29'),
    tDann = w('Dann', bwr.s), tGross = w('Große'), tKrieg = w('Krieg'), t1704 = w('1704'), t1708 = w('1708'), tVerg = w('vergisst'), tJetzt = w('Jetzt'), tKeinem = w('keinem'), tWelt = w('Welt'),
    tKoenig = w('König'), tBef = w('befiehlt'), tZur = w('zurück'), tDafuer = w('Dafür'), tFehlt = w('fehlt'), tAlso = w('Also', bf.s), t1712 = w('1712'), t30b = w('30', bf.s), tTag2 = w('Tag', bf.s), tIn = w('In', bf.s), tYstad = w('Ystad'), tHeir = w('heiratet'), tPaar = w('Paar'),
    t1753 = w('1753'), tRad = w('radikal'), tAuf2 = w('Auf', bs.s), t17 = w('17'), t1 = w('1', bs.s), tMaerz = w('März'), tElf2 = w('Elf'), tWeg2 = w('weg', bs.s),
    tUnd = w('Und', bz.s), tStur = w('stur'), t13c = w('13', bz.s), tDie2 = w('Die', w('Dezember', bz.s)), tHeute = w('heute', bz.s), t21 = w('21'), tEin = w('Ein', bz.s), t30c = w('30', bz.s), tLicht = w('Lichterfest'), tWoche = w('Woche'), tFrueh = w('früh');
  KICKS = [{ t: t13, a: 8 }, { t: tKrone, a: 6 }, { t: tSafran, a: 6 }, { t: tFalsch, a: 11 }, { t: t30, a: 12 }, { t: tLaeng, a: 7 }, { t: tElf, a: 8 }, { t: tTage, a: 10 },
    { t: t1582, a: 8 }, { t: t15, a: 10 }, { t: tWeg, a: 11 }, { t: tNicht, a: 8 }, { t: tIdee, a: 7 }, { t: tVierzig, a: 7 }, { t: t29, a: 9 },
    { t: tKrieg, a: 13 }, { t: t1708, a: 7 }, { t: tVerg, a: 10 }, { t: tKeinem, a: 9 }, { t: tZur, a: 10 }, { t: t30b, a: 13 }, { t: tPaar, a: 7 },
    { t: tRad, a: 9 }, { t: tMaerz, a: 10 }, { t: tWeg2, a: 12 }, { t: tStur, a: 8 }, { t: t21, a: 9 }, { t: tWoche, a: 9 }, { t: tFrueh, a: 12 }];
  TREMORS = [{ a: tFalsch - .2, b: tFalsch + .6, amp: 2 }, { a: tKrieg - .3, b: tKrieg + 1.1, amp: 3.2 }, { a: tVerg - .2, b: tVerg + .7, amp: 2.2 }, { a: tWeg2 - .3, b: tWeg2 + .7, amp: 2.4 }];
  DANGER = [tFalsch, tKrieg, tVerg];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const vil = (o = {}) => { bgPass(Object.assign({ village: true }, o)); if (NIGHT > .3) warmGlow(.35, .5, .62); };
  SHOTS = [
    // 0a Lucia procession on 13 December
    { s: 0, e: tDoch - .05, light: () => ({ night: .62 }), cam: C(0, tDoch, -10.6, -9.6, -2),
      draw: t => { vil(); snowfall(60); procession(0, -2.6, t, { walk: true });
        if (t > t13 - .1) label(0, -4.75, -2.2, t13, '13. DEZEMBER', .4, '#ffffff');
        if (t > tKrone - .1) { label(0, -4.05, -2.2, tKrone, 'LICHTERKRONE', .3, '#ffe14d'); sparkle(0, -2.0, -2.2, tKrone, .5, 6); }
        if (t > tKleid - .1) label(0, -3.6, -2.2, tKleid, 'WEISSES KLEID', .3, '#ffffff');
        if (t > tSafran - .1) { bunTray(1.45, -1.05, -2.3, .5, eob((t - tSafran) / .3)); label(0, -3.15, -2.2, tSafran, 'SAFRANBRÖTCHEN', .3, '#ffb84d'); } } },
    // 0b … but the feast is on the wrong day
    { s: tDoch - .05, e: tSchuld - .05, light: () => ({ night: .7 }), cam: C(tDoch, tSchuld, -10.4, -9.4, 2),
      draw: t => { vil(); snowfall(40); calPage(.95, -1.9, -2.45, 1.4, 'DEZEMBER', 13, { k: eob((t - tDoch) / .35) });
        person(lucia({ x: -.6, z: -2.6, face: 1, expr: t > tFalsch ? 'shock' : 'smile', pose: t > tFalsch ? 'shock' : 'hold', item: t > tFalsch ? null : 'candle' }));
        if (t > tFalsch - .1) { stampText(0, -4.5, -2.15, tFalsch, 'FALSCHER TAG!', .48); crossMark(.95, -1.85, -2.15, tFalsch + .1, .7); } } },
    // 0c blame a calendar that even had a 30 February
    { s: tSchuld - .05, e: bwy.s, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: tSchuld, x: 0, y: -1.6, z: -10.2, hy: 250, roll: 0 }, { t: bwy.s, x: .1, y: -1.7, z: -9.0, hy: 245, roll: 3 }]),
      draw: t => { vil(); snowfall(40);
        tearSeq(.15, -2.2, -2.45, 1.5, t30 - .9, .7, [['DEZEMBER', 13], ['JANUAR', 1], ['FEBRUAR', 28], ['FEBRUAR', 29], ['FEBRUAR', 30, { gold: true, glow: 1 }]]);
        person(starboy({ x: -1.3, z: -2.62, face: 1, expr: t > t30 ? 'shock' : 'neutral', pose: t > t30 ? 'shock' : 'hold', item: t > t30 ? null : 'star' }));
        person(tarna({ x: 1.45, z: -2.6, face: -1, expr: t > t30 ? 'shock' : 'neutral', pose: t > t30 ? 'shock' : 'hold', item: t > t30 ? null : 'candle' }));
        if (t > tKal - .1) label(0, -4.8, -2.2, tKal, 'SCHULD: EIN KALENDER', .3, '#ffffff');
        if (t > t30 - .05) { stampText(0, -4.1, -2.15, t30, '30. FEBRUAR?!', .5, '#ffe14d'); sparkle(.15, -2.2, -2.2, t30, .9, 8); qmarks(.15, -3.3, -2.2, t30 + .3, 3, .35); } } },
    // 1a why is Lucia on 13 December?
    { s: bwy.s, e: tIm - .05, light: () => ({ night: .6 }), cam: C(bwy.s, tIm, -10.8, -9.8, 2),
      draw: t => { vil(); snowfall(40); calPage(.85, -2.0, -2.45, 1.2, 'DEZEMBER', 13, {});
        person(kid({ x: -.7, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(-.7, -2.05, -2.2, tWeiss + .2, 3, .3);
        if (t > tWeiss - .1) { label(0, -4.7, -2.2, tWeiss, 'WARUM AM', .32, '#ffffff'); stampText(0, -4.05, -2.15, w('13', bwy.s), '13. DEZEMBER?', .45, '#ffe14d'); } } },
    // 1b in the old calendar: the longest night
    { s: tIm - .05, e: tDoch2 - .05, light: () => ({ night: .95 }), cam: C(tIm, tDoch2, -11.0, -10.0, -2),
      draw: t => { vil(); moonDisc(1.2, -4.2, -2.6, .38); person(lucia({ x: -.3, z: -2.6, face: 1, expr: 'neutral' }));
        if (t > tIm + .1) label(0, -5.0, -2.2, tIm + .1, 'IM ALTEN KALENDER:', .26, '#ffffff');
        if (t > tLaeng - .1) stampText(0, -4.4, -2.15, tLaeng, 'LÄNGSTE NACHT!', .46, '#9ad0ff'); } },
    // 1c the calendar was 11 minutes too long per year
    { s: tDoch2 - .05, e: tUeber - .05, light: () => ({}), cam: C(tDoch2, tUeber, -10.8, -10.0, 2),
      draw: t => { bgPass({ study: true }); clockFace(.85, -2.0, -2.4, .75, 11 * ramp(t, tElf - .3, .9));
        person(scholar({ x: -.75, z: -2.6, face: 1, pose: 'point', expr: t > tMin ? 'shock' : 'neutral' }));
        if (t > tElf - .1) stampText(0, -4.6, -2.15, tElf, '+11 MINUTEN', .48, '#ffe14d');
        if (t > tLang - .1) label(0, -3.95, -2.2, tLang, 'PRO JAHR ZU LANG', .3, '#ffffff'); } },
    // 1d over centuries this becomes days
    { s: tUeber - .05, e: bp.s, light: () => ({ gold: .35 }), cam: C(tUeber, bp.s, -11.2, -10.2, -2),
      draw: t => { bgPass({ study: true }); const sh = ramp(t, tUeber, bp.s - tUeber);
        calPage(-.6, -2.1, -2.45, 1.0, 'MÄRZ', 21, { hc: '#3e8a4c' }); sunDisc(lerp(-.6, .9, sh), -3.2, -2.45, .32);
        arrowPath(-.6, -3.0, .9, -3.0, -2.2, ramp(t, tUeber + .2, 1.2), .5);
        person(scholar({ x: 1.35, z: -2.6, face: -1, pose: t > tTage ? 'shock' : 'hold', item: t > tTage ? null : 'quill', expr: t > tTage ? 'shock' : 'worried' }));
        if (t > tJh - .1) label(0, -4.8, -2.2, tJh, 'ÜBER JAHRHUNDERTE', .3, '#ffffff');
        if (t > tTage - .1) stampText(0, -4.15, -2.15, tTage, '= GANZE TAGE!', .46, '#ffe14d'); } },
    // 2a 1582 the pope steps in
    { s: bp.s, e: tAuf - .05, light: () => ({ gold: .3 }), cam: C(bp.s, tAuf, -10.8, -9.8, 2),
      draw: t => { bgPass({ hall: true }); person(pope({ x: 0, z: -2.6, face: 1, pose: t > tPapst ? 'point' : 'hold', item: 'scroll', expr: t > tPapst ? 'neutral' : 'smile' }));
        if (t > t1582 - .1) label(0, -4.8, -2.2, t1582, '1582', .55, '#ffffff');
        if (t > tPapst - .1) stampText(0, -4.0, -2.15, tPapst, 'DER PAPST GREIFT DURCH', .3, '#ffe14d'); } },
    // 2b 4 October is followed by 15 October – ten days gone
    { s: tAuf - .05, e: tDas - .05, light: () => ({ gold: .3 }), cam: C(tAuf, tDas, -10.4, -9.4, -2),
      draw: t => { bgPass({ hall: true });
        const L = [['OKTOBER', 4]]; for (let d = 5; d <= 14; d++) L.push(['OKTOBER', d, { x: 1 }]); L.push(['OKTOBER', 15, { glow: .6 }]);
        tearSeq(.35, -2.2, -2.45, 1.4, t15 - .9, .85, L);
        person(pope({ x: -1.35, z: -2.62, face: 1, pose: 'point', expr: 'neutral' }));
        if (t > tZehn - .1) stampText(0, -4.6, -2.15, tZehn, '10 TAGE WEG!', .5); } },
    // 2c protestant Sweden doesn't join
    { s: tDas - .05, e: bpl.s, light: () => ({}), cam: C(tDas, bpl.s, -10.8, -9.8, 2),
      draw: t => { vil(); snowfall(30); person(swede({ x: -.2, z: -2.6, face: 1, pose: t > tNicht ? 'push' : 'idle', expr: t > tNicht ? 'neutral' : 'worried' }));
        if (t > tEvang - .1) label(0, -4.8, -2.2, tEvang, 'DAS EVANGELISCHE SCHWEDEN', .24, '#ffffff');
        if (t > tNicht - .1) { stampText(0, -4.1, -2.15, tNicht, 'NEJ!', .6, '#ffe14d'); crossMark(1.1, -2.3, -2.15, tNicht + .15, .5); } } },
    // 3a 1700: a clever idea
    { s: bpl.s, e: tStatt - .05, light: () => ({}), cam: C(bpl.s, tStatt, -10.8, -9.8, -2),
      draw: t => { bgPass({ study: true }); person(scholar({ x: -.2, z: -2.6, face: 1, pose: t > tIdee ? 'up' : 'hold', item: t > tIdee ? null : 'quill', expr: t > tIdee ? 'grin' : 'neutral' }));
        if (t > t1700 - .1) label(0, -4.8, -2.2, t1700, '1700', .55, '#ffffff');
        if (t > tIdee - .1) { bubbleText(.9, -3.2, -2.2, tIdee, 'IDEE!', .9, '#ffffff', '#c8282e'); sparkle(-.2, -2.3, -2.2, tIdee, .7, 7); } } },
    // 3b skip the leap days for 40 years instead of 10 days at once
    { s: tStatt - .05, e: tIm2 - .05, light: () => ({}), cam: C(tStatt, tIm2, -11.0, -10.0, 2),
      draw: t => { bgPass({ study: true });
        person(scholar({ x: -1.45, z: -2.62, face: 1, pose: 'point', expr: t > tSchalt ? 'grin' : 'neutral' }));
        if (t < tVierzig) calPage(.55, -2.2, -2.45, 1.3, '10 TAGE', '−10', { k: 1 - ramp(t, tVierzig - .5, .4), hc: '#6a5a8a' });
        if (t > tVierzig - .6 && t < tVierzig + .2) crossMark(.55, -2.1, -2.4, tVierzig - .9, .8);
        for (let i = 0; i < 8; i++) { const k = ramp(t, tVierzig - .1 + i * .14, .3), x = -.45 + (i % 4) * .78, y = -2.95 + Math.floor(i / 4) * 1.15;
          if (k > 0) { calPage(x, y, -2.45, .62, 'FEBRUAR', 29, { k, year: String(1700 + i * 4) }); crossMark(x, y + .1, -2.4, tSchalt - .3 + i * .1, .3); } }
        if (t > tVierzig - .1) label(0, -4.85, -2.2, tVierzig, '40 JAHRE LANG', .34, '#ffffff');
        if (t > tSchalt - .1) stampText(0, -4.2, -2.15, tSchalt, 'KEIN SCHALTTAG', .4, '#ffe14d'); } },
    // 3c first year works: no 29 February
    { s: tIm2 - .05, e: bwr.s, light: () => ({ gold: .25 }), cam: C(tIm2, bwr.s, -10.6, -9.6, -2),
      draw: t => { bgPass({ study: true }); calPage(.8, -2.0, -2.45, 1.2, 'FEBRUAR', 29, { year: '1700' });
        person(scholar({ x: -.75, z: -2.6, face: 1, pose: t > tKlappt ? 'cheer' : 'hold', item: t > tKlappt ? null : 'quill', expr: t > tKlappt ? 'grin' : 'neutral' }));
        if (t > tKlappt - .1) { label(0, -4.75, -2.2, tKlappt, 'ES KLAPPT!', .4, '#8aff9a'); checkMark(-.75, -3.4, -2.15, tKlappt + .1, .4); }
        if (t > tKein - .1) crossMark(.8, -1.95, -2.15, t29 - .1, .8); } },
    // 4a then the Great Northern War
    { s: bwr.s, e: t1704 - .05, light: () => ({ gold: .45, night: .2 }), cam: C(bwr.s, t1704, -11.2, -10.2, 3),
      draw: t => { bgPass({ camp: true }); snowfall(50); cannon(1.4, -2.3, 1, -1);
        for (let i = 0; i < 3; i++) smokeBurst(1.0, -.9, -2.25, tKrieg - .1 + i * .7, .7);
        person(soldier({ x: -.95, z: -2.62, face: 1, expr: t > tKrieg ? 'shock' : 'worried' })); person(soldier({ x: -.1, z: -2.6, face: 1, seed: 48, h: 1.7, expr: t > tKrieg ? 'shock' : 'neutral' }));
        debris(.3, -2.5, -2.3, tKrieg, 8, 2.5);
        if (t > tGross - .1) label(0, -4.8, -2.2, tGross, 'DER GROSSE NORDISCHE', .28, '#ffffff');
        if (t > tKrieg - .1) stampText(0, -4.15, -2.15, tKrieg, 'KRIEG!', .6); } },
    // 4b 1704 and 1708 they forget to drop the leap days
    { s: t1704 - .05, e: tJetzt - .05, light: () => ({ night: .35 }), cam: C(t1704, tJetzt, -10.6, -9.6, -2),
      draw: t => { bgPass({ camp: true }); snowfall(40); tent(-.2, -1.0, .9);
        tearSeq(.85, -2.1, -2.45, 1.1, t1708 - .1, .1, [['FEBRUAR', 29, { year: '1704' }], ['FEBRUAR', 29, { year: '1708' }]]);
        person(scholar({ x: -.85, z: -2.6, face: 1, pose: t > tVerg ? 'shock' : 'hold', item: t > tVerg ? null : 'quill', expr: t > tVerg ? 'shock' : 'neutral' }));
        if (t > t1704 - .1) label(0, -4.8, -2.2, t1704, t > t1708 - .1 ? '1704 + 1708' : '1704', .44, '#ffffff');
        if (t > tVerg - .1) stampText(0, -4.1, -2.15, tVerg, 'VERGESSEN!', .55); } },
    // 4c now Sweden matches no calendar in the world
    { s: tJetzt - .05, e: bf.s, light: () => ({}), cam: C(tJetzt, bf.s, -11.6, -10.6, 2),
      draw: t => { vil(); snowfall(30);
        calPage(-1.45, -2.7, -2.45, .8, 'ALT', 'A', { hc: '#6a5a8a', k: ramp(t, tJetzt, .3) }); calPage(0, -2.7, -2.45, .8, 'SCHWEDEN', '?', { hc: '#2f6fd0', k: ramp(t, tJetzt + .3, .3) }); calPage(1.45, -2.7, -2.45, .8, 'NEU', 'B', { hc: '#3e8a4c', k: ramp(t, tJetzt + .6, .3) });
        person(swede({ x: -.2, z: -2.6, face: 1, pose: 'shock', expr: 'shock' })); qmarks(-.2, -2.15, -2.2, tKeinem, 3, .3);
        if (t > tKeinem - .1) stampText(0, -4.55, -2.15, tKeinem, 'PASST ZU KEINEM!', .4); } },
    // 5a the king orders: back to the old calendar
    { s: bf.s, e: tDafuer - .05, light: () => ({ gold: .4 }), cam: C(bf.s, tDafuer, -10.8, -9.8, -2),
      draw: t => { bgPass({ camp: true }); tent(.9, -1.2, 1.1);
        person(king({ x: -.55, z: -2.6, face: 1, pose: t > tBef ? 'point' : 'hold', item: 'scroll', expr: t > tBef ? 'grin' : 'neutral' }));
        person(soldier({ x: .9, z: -2.58, face: -1, h: 1.7, expr: t > tZur ? 'shock' : 'neutral' }));
        if (t > tKoenig - .1) label(0, -4.8, -2.2, tKoenig, 'DER KÖNIG BEFIEHLT', .32, '#ffffff');
        if (t > tZur - .1) stampText(0, -4.1, -2.15, tZur, 'ALLES ZURÜCK!', .48, '#ffe14d'); } },
    // 5b a day is missing – February 1712 gets a 30th
    { s: tDafuer - .05, e: tIn - .05, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tDafuer, x: 0, y: -1.6, z: -10.6, hy: 250, roll: 0 }, { t: tIn, x: 0, y: -1.7, z: -9.8, hy: 245, roll: -3 }]),
      draw: t => { bgPass({ study: true }); const gk = ramp(t, t30b - .2, .4);
        person(king({ x: -1.4, z: -2.62, face: 1, pose: t > t30b ? 'cheer' : 'point', item: t > t30b ? null : 'scroll', expr: t > t30b ? 'grin' : 'neutral' }));
        tearSeq(.5, -2.2, -2.45, 1.5, t30b - .55, .45, [['FEBRUAR', 28, { year: '1712' }], ['FEBRUAR', 29, { year: '1712' }], ['FEBRUAR', 30, { year: '1712', gold: true, glow: gk }]]);
        if (t > tFehlt - .1 && t < t30b) label(0, -4.7, -2.2, tFehlt, 'EIN TAG FEHLT', .36, '#ffffff');
        if (t > t1712 - .1 && t < t30b - .1) label(0, -4.0, -2.2, t1712, 'FEBRUAR 1712', .36, '#ffffff');
        if (t > t30b - .1) { stampText(0, -4.7, -2.15, t30b, '30. FEBRUAR!', .4, '#ffe14d'); sparkle(.5, -2.2, -2.2, t30b, 1.0, 9); sparkle(.5, -2.2, -2.2, t30b + .5, .7, 7); } } },
    // 5c a couple marries in Ystad on that date
    { s: tIn - .05, e: bs.s, light: () => ({ gold: .2 }), cam: C(tIn, bs.s, -11.2, -10.2, 2),
      draw: t => { vil({ church: true }); snowfall(30);
        person(groom({ x: -.5, z: -2.6, face: 1, pose: 'hold', expr: 'grin' })); person(bride({ x: .3, z: -2.6, face: -1, expr: t > tPaar ? 'grin' : 'smile' }));
        calPage(1.45, -2.0, -2.5, .7, 'FEBRUAR', 30, { gold: true, year: '1712' }); hearts(-.1, -2.1, -2.2, tHeir, 7);
        if (t > tYstad - .1) label(0, -4.8, -2.2, tYstad, 'YSTAD, 30.2.1712', .32, '#ffffff');
        if (t > tHeir - .1) stampText(0, -4.15, -2.15, tHeir, 'HOCHZEIT!', .5, '#ff9ad0'); } },
    // 6a 1753 radical
    { s: bs.s, e: tAuf2 - .05, light: () => ({}), cam: C(bs.s, tAuf2, -10.8, -9.8, -2),
      draw: t => { bgPass({ study: true }); person(scholar({ x: -.3, z: -2.6, face: 1, pose: 'hold', item: 'scissors', expr: 'grin' }));
        calPage(.9, -2.0, -2.45, 1.1, 'FEBRUAR', 17, { year: '1753' });
        if (t > t1753 - .1) label(0, -4.8, -2.2, t1753, '1753', .55, '#ffffff');
        if (t > tRad - .1) stampText(0, -4.0, -2.15, tRad, 'RADIKAL!', .55, '#ffe14d'); } },
    // 6b 17 February → 1 March, eleven days gone
    { s: tAuf2 - .05, e: bz.s, light: () => ({ gold: .2 }), cam: C(tAuf2, bz.s, -10.4, -9.4, 2),
      draw: t => { bgPass({ study: true });
        const L = [['FEBRUAR', 17, { year: '1753' }]]; for (let d = 18; d <= 28; d++) L.push(['FEBRUAR', d, { x: 1, year: '1753' }]); L.push(['MÄRZ', 1, { hc: '#3e8a4c', year: '1753', glow: .5 }]);
        tearSeq(.3, -2.2, -2.45, 1.4, t1 - .9, .85, L);
        person(scholar({ x: -1.35, z: -2.62, face: 1, pose: t > tMaerz ? 'cheer' : 'hold', item: t > tMaerz ? null : 'scissors', expr: 'grin' }));
        if (t > tElf2 - .1) stampText(0, -4.6, -2.15, tElf2, '11 TAGE WEG!', .5); } },
    // 7a and Lucia? stubbornly stays on 13 December
    { s: bz.s, e: tDie2 - .05, light: () => ({ night: .62 }), cam: C(bz.s, tDie2, -11.0, -10.0, -2),
      draw: t => { vil(); snowfall(50); procession(0, -2.6, t, { expr: { l: t > tStur ? 'neutral' : 'smile' }, lPose: t > tStur ? 'push' : 'hold', lItem: t > tStur ? null : 'candle' });
        calPage(0, -3.35, -2.5, .7, 'DEZEMBER', 13, { k: ramp(t, t13c - .3, .3) });
        if (t > tUnd - .1) label(0, -4.85, -2.2, tUnd, 'UND LUCIA?', .4, '#ffffff');
        if (t > tStur - .1) stampText(-1.1, -4.15, -2.15, tStur, 'STUR!', .4, '#ffe14d'); } },
    // 7b the longest night today is around 21 December
    { s: tDie2 - .05, e: tEin - .05, light: () => ({ night: .95 }), cam: C(tDie2, tEin, -10.8, -9.8, 2),
      draw: t => { vil(); moonDisc(1.25, -4.3, -2.6, .32);
        person(lucia({ x: 0, z: -2.6, face: 1, expr: t > t21 ? 'worried' : 'neutral' }));
        calPage(-1.2, -2.9, -2.45, .9, 'DEZEMBER', 13, {}); calPage(1.2, -2.9, -2.45, .9, 'DEZEMBER', 21, { glow: ramp(t, t21, .4), k: ramp(t, t21 - .3, .3) });
        if (t > t21 - .1) arrowPath(-1.2, -3.6, 1.2, -3.6, -2.2, ramp(t, t21, .5), .4);
        if (t > tDie2) label(0, -4.85, -2.2, tDie2, 'LÄNGSTE NACHT HEUTE:', .28, '#9ad0ff');
        if (t > t21 - .1) stampText(0, -4.2, -2.15, t21, '~21. DEZEMBER', .42, '#ffffff'); } },
    // 7c a country with a 30 February celebrates its festival of light over a week too early
    { s: tEin - .05, e: bz.e, light: () => ({ night: .62 }), cam: t => keys(t, [{ t: tEin, x: 0, y: -1.5, z: -11.2, hy: 250, roll: -2 }, { t: tFrueh, x: .1, y: -1.6, z: -10.0, hy: 245, roll: 2 }, { t: bz.e, x: .1, y: -1.6, z: -9.6, hy: 245, roll: 3 }]),
      draw: t => { vil(); snowfall(60); const sh = t > tFrueh;
        procession(0, -2.6, t, { expr: { l: sh ? 'shock' : 'smile', t: sh ? 'shock' : 'smile', s: sh ? 'shock' : 'grin' }, sPose: sh ? 'shock' : 'hold', walk: !sh });
        calPage(-1.55, -2.95, -2.5, .62, 'FEBRUAR', 30, { gold: true, k: ramp(t, t30c - .2, .3), rot: -.12 });
        if (t > tLicht - .1) label(0, -4.85, -2.2, tLicht, 'LICHTERFEST:', .36, '#ffffff');
        if (t > tWoche - .1) stampText(.2, -4.2, -2.15, tWoche, '8 TAGE ZU FRÜH!', .44, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
