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
// Weihnachtspostamt Himmelpfort – 1984 zwei Kinderbriefe, eine Postfrau antwortet
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'postcap' || t === 'postcap2') { // hair (bob / short) + blue postal cap with yellow band
    if (t === 'postcap') { X.beginPath(); X.moveTo(-.5 * hw, top + .25 * HH); X.quadraticCurveTo(-.62 * hw, hy + .35 * HH, -.38 * hw, hy + .42 * HH); X.lineTo(-.3 * hw, hy - .1 * HH); X.closePath(); X.fillStyle = col('#6a3a22', 0, 0); X.fill(); X.stroke();
      X.beginPath(); X.moveTo(.5 * hw, top + .25 * HH); X.quadraticCurveTo(.62 * hw, hy + .3 * HH, .45 * hw, hy + .36 * HH); X.lineTo(.42 * hw, hy - .1 * HH); X.closePath(); X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .14 * HH, .52 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#243a6a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .1 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .17 * HH, .3 * hw, .06 * HH, 0, 0, PI); X.fillStyle = col('#16223e', 0, 0); X.fill(); X.stroke();
    // tiny horn badge (generic)
    X.beginPath(); X.arc(0, top - .06 * HH, .07 * hw, 0, 2 * PI); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'santa') {
    X.beginPath(); X.moveTo(-.48 * hw, top + .12 * HH); X.quadraticCurveTo(-.2 * hw, top - .9 * HH, .55 * hw, top - .55 * HH); X.quadraticCurveTo(.2 * hw, top - .4 * HH, .48 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#d8282e', 0, 0); X.fill(); X.stroke();
    ell(.6 * hw, top - .55 * HH, .12 * hw, .12 * hw); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    rect(-.52 * hw, top + .02 * HH, 1.04 * hw, .16 * HH); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.46 * hw, hy - .05 * HH); X.quadraticCurveTo(-.5 * hw, hy + .75 * HH, .07 * hw, hy + .95 * HH); X.quadraticCurveTo(.6 * hw, hy + .75 * HH, .5 * hw, hy - .05 * HH);
    X.quadraticCurveTo(.3 * hw, hy + .45 * HH, .07 * hw, hy + .42 * HH); X.quadraticCurveTo(-.2 * hw, hy + .45 * HH, -.46 * hw, hy - .05 * HH); X.closePath(); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.07 * hw, hy + .2 * HH, .2 * hw, .07 * HH, 0, 0, 2 * PI); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'angel' || t === 'angel2') { // hair + floating golden halo
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col(t === 'angel' ? '#e8c050' : '#5a3424', 0, 0); X.fill(); X.stroke();
    const fy = top - .32 * HH + Math.sin(T * 3 + hw * 40) * .04 * HH;
    X.beginPath(); X.ellipse(0, fy, .36 * hw, .09 * HH, 0, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = .1 * hw; X.stroke(); X.strokeStyle = '#ffd84a'; X.lineWidth = .055 * hw; X.stroke();
    X.restore(); return; }
  if (t === 'boss') { // older official: grey hair + glasses
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#9a9aa0', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.arc(.08 * hw + s * .13 * hw, hy, .1 * hw, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'letter' || t === 'letters') { const n = t === 'letters' ? 2 : 1;
    for (let i = n - 1; i >= 0; i--) { X.save(); X.translate(r[0] + .08 + i * .12, r[1] - .12 - i * .08); X.rotate(-.15 + i * .25); envShape(.34, p.envC || '#f6f0de', i); X.restore(); } return; }
  if (t === 'pen') { X.beginPath(); X.moveTo(r[0] - .02, r[1] + .05); X.lineTo(r[0] + .22, r[1] - .28); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#2a5ad0', 0, 0); X.lineWidth = .035; X.stroke(); return; }
  if (t === 'sack') { ell(r[0] + .12, r[1] + .25, .3, .34); X.fillStyle = col('#b89a6a', 0, 0); X.fill(); X.lineWidth = 3 / S; X.strokeStyle = PLUM; X.stroke();
    X.save(); X.translate(r[0] + .1, r[1] - .12); X.rotate(.3); envShape(.22, '#f6f0de', 1); X.restore(); X.save(); X.translate(r[0] + .22, r[1] - .08); X.rotate(-.2); envShape(.22, '#f2d6d0', 2); X.restore(); return; }
  return _item(t, hands, h, p);
};
// envelope drawn at current transform, width w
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
function postOffice() { room({});
  setLayer(8, 0); // pigeonholes
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const x = -4.6 + j * .62, y = -5.6 + i * .6; rect(x, y, .58, .56); fillInk(col('#7a5634'), 2, PLUM); if (rnd(i * 7 + j) > .35) { rect(x + .08, y + .2, .42, .3); X.fillStyle = col(ENVC[(i + j) % 5]); X.fill(); } }
  rect(2.0, -4.6, 2.4, .7); fillInk(col('#f0c030'), 2.6, PLUM); X.font = '800 .4px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#1a1a1a'); X.fillText('POSTAMT', 3.2, -4.1); X.textAlign = 'left'; }
function postNight() { room({ wall: '#4a5a7a', wall2: '#40506e' }); }
function hall() { room({ wall: '#8a4a4a', wall2: '#7a3e3e', wx: -3.4, snow: 1 });
  garland(8, -5.2, -8, 8); setLayer(8, 0); rect(1.5, -4.6, 2.2, .6); fillInk(col('#f6efdc'), 2.6, PLUM); X.font = '800 .25px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#a82028'); X.fillText('WEIHNACHTSPOST', 2.6, -4.21); X.textAlign = 'left';
  for (const [x, s] of [[-6, 1.4], [5.8, 1.6]]) pine(8, x, s); }
function wallW() { sky(); ridge(1800, '#3a4a7a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#3a4050');
  setLayer(40); for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 9 + rnd(i) * 5; rect(x - 3, -h, 6, h); fillInk(col('#5a5a6e'), 2.4, PLUM);
    for (let r = 0; r < 3; r++) for (const wx of [-1.5, 1.5]) { rect(x + wx - .8, -h + 1.4 + r * 2.6, 1.6, 1.4); X.fillStyle = rnd(i * 13 + r * 3 + wx) > .3 ? '#ffd27a' : col('#2a2a46'); X.fill(); ink(2, PLUM); } }
  lawn(30, '#4a4a5a'); }
function theWall(z, y = -2.6) { setLayer(z, 0); for (let i = -4; i < 4; i++) { const x = i * 1.2; rect(x, y, 1.18, -y); fillInk(col('#b8b6b0'), 2.6, PLUM);
    for (let j = 0; j < 3; j++) { X.beginPath(); const sx = x + .15 + rnd(i * 5 + j) * .7, sy = y + .5 + rnd(i * 9 + j) * 1.4; X.moveTo(sx, sy); X.quadraticCurveTo(sx + .2, sy - .3, sx + .4, sy + .05); X.strokeStyle = ['#e04a6a', '#3ab0e0', '#f0c030', '#5ae06a'][(i + j + 8) % 4]; X.lineWidth = .09; X.stroke(); } }
  ell(0, y, 5.2, .1); rect(-4.8, y - .14, 9.6, .28); fillInk(col('#cfccc4'), 2.6, PLUM); }
function heaven() { sky(); for (let i = 0; i < 8; i++) { setLayer(30, 0); const x = -12 + i * 3.4, y = -6 - rnd(i) * 4; ell(x, y, 2 + rnd(i * 3), .9); X.fillStyle = col('#ffffff', 0, .1); X.fill(); }
  village2(); }
function village2() { ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)); lawn(140, '#e3e9f0');
  lhouse(-14, 40, 1.1, '#c9b48a'); lhouse(14, 46, 1.2, '#b9a07a'); lhouse(-4, 60, 1.0, '#d0bc92');
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s); lhouse(4, 20, 1.0, '#d8c49a'); lawn(12, '#e9eef4', -60, 60); }
function kidRoom() { room({ wall: '#8a6a9a', wall2: '#7a5a8a', wx: -3.2, floor: '#8a5a3a', floor2: '#6a4028' }); }
function farWorld(o = {}) { if (o.village) return village(); if (o.post) return postOffice(); if (o.night) return postNight(); if (o.hall) return hall(); if (o.wall) return wallW(); if (o.heaven) return heaven(); if (o.kid) return kidRoom(); return room(o); }
function heavenGate(x, y, z, s, k = 1) { if (k <= 0) return; lightPool(x, y, z, 3 * s * k, '255,230,150', .6); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * .22 + Math.sin(T) * .03; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a - .05) * 3, Math.sin(a - .05) * 3); X.lineTo(Math.cos(a + .05) * 3, Math.sin(a + .05) * 3); X.closePath(); X.fillStyle = 'rgba(255,240,180,.25)'; X.fill(); }
  for (const s2 of [-1, 1]) { ell(s2 * .9, .55, .8, .35); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  X.beginPath(); X.moveTo(-.75, .5); X.lineTo(-.75, -.4); X.arc(0, -.4, .75, PI, 2 * PI); X.lineTo(.75, .5); X.strokeStyle = PLUM; X.lineWidth = .14; X.stroke(); X.strokeStyle = '#f0c030'; X.lineWidth = .08; X.stroke();
  for (let i = -3; i <= 3; i++) { X.beginPath(); X.moveTo(i * .2, .5); X.lineTo(i * .2, -.4 - Math.sqrt(Math.max(0, .5625 - (i * .2) ** 2)) * .95); X.strokeStyle = '#f0c030'; X.lineWidth = .04; X.stroke(); }
  ell(0, .62, 1.3, .3); X.fillStyle = '#ffffff'; X.fill(); X.restore(); }

// ---------- characters ----------
const postfrau = (o) => Object.assign({ c: '#2f4a80', hat: 'postcap', belt: '#1e2a48', shoe: '#1e1a20', seed: 41, h: 1.7, expr: 'smile', skin: '#fdf3ea' }, o);
const colleague = (o) => postfrau(Object.assign({ c: '#3a5a8a', hat: 'bun', seed: 43, h: 1.66 }, o));
const boss = (o) => Object.assign({ c: '#4a505e', hat: 'boss', belt: null, shoe: '#1e1a20', seed: 45, h: 1.8, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.2, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const kid2 = (o) => kid(Object.assign({ c: '#3a7ac8', hat: 'hair', seed: 31 }, o));
const santa = (o) => Object.assign({ c: '#c8282e', hat: 'santa', belt: '#1e1a1a', shoe: '#1e1410', seed: 51, h: 1.85, expr: 'smile' }, o);
const angel = (o) => Object.assign({ c: '#f2eee6', hat: 'angel', belt: '#f0c030', shoe: '#8a6a4a', seed: 61, h: 1.68, expr: 'smile' }, o);
const helper = (o) => postfrau(Object.assign({ hat: 'postcap2', c: '#2a4070', seed: 47, h: 1.78, expr: 'grin' }, o));
const crowdP = (o) => Object.assign({ c: '#6a5a3a', hat: 'wool', belt: null, shoe: '#2a1e16', seed: 57, h: 1.72, expr: 'grin' }, o);

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('setting'), bw = B('why'), bc = B('choice'), bg = B('grow'), bwe = B('wende'), bt = B('today'), bp = B('payoff');
  const tKbr = w('Kinderbriefe'), tWm = w('Weihnachtsmann'), tZur = w('zurückgehen'), tDoch = w('Doch'), tPf = w('Postfrau'), tIdee = w('Idee'), tUnd = w('Und'), tWunder = w('Weihnachtswunder'), tPlz = w('Postleitzahl'),
    t1984 = w('1984'), tDDR = w('DDR'), tIm = w('Im', bs.s), tHp = w('Himmelpfort', bs.s), tBrb = w('Brandenburg'), tLanden = w('landen'), tAdr = w('Adresse', bs.s), tWm2 = w('Weihnachtsmann', bs.s), tHp2 = w('Himmelpfort', tWm2),
    tWeiss = w('Weißt'), tDer = w('Der', bw.s), tHimmel = w('Himmel'), tHp3 = w('Himmelpfort', bw.s), tPforte = w('Himmelspforte'), tDie = w('Die', tPforte), tSuchten = w('suchten'), tAdr2 = w('Adresse', bw.s),
    tEig = w('Eigentlich'), t25 = w('25-jährige'), tZur2 = w('zurückschicken'), tEmpf = w('Empfänger'), tAber = w('Aber'), tHerz = w('Herz'), tSie = w('Sie', tHerz), tErl = w('Erlaubnis'), tSchreibt = w('schreibt'), tNamen = w('Namen'), tWms = w('Weihnachtsmanns'),
    tDas = w('Das', bg.s), tHerum = w('herum'), tIm2 = w('Im', bg.s), tMehr = w('mehr'), tMit = w('Mit', bg.s), tKoll = w('Kolleginnen'), t75 = w('75'),
    tDann = w('Dann'), tMauer = w('Mauer'), tPl = w('plötzlich'), tTausend = w('tausend'), tTag = w('Tag'), t1995 = w('1995'), tPost = w('Post', t1995), tOff = w('offiziell'), tHelfer = w('Helfer'),
    tHeute = w('Heute'), tGroesst = w('größte'), tWpa = w('Weihnachtspostamt'), tEngel = w('Weihnachtsengel'), t300 = w('300000'), tAus = w('Aus', bt.s), t60 = w('60'), tWer = w('Wer'), tDritten = w('dritten'), tAntw = w('Antwort'),
    tAlles = w('Alles'), tZwei = w('zwei', bp.s), tWeg = w('wegwerfen'), tUnd2 = w('Und', bp.s), tSpart = w('spart'), tEngeln = w('Engeln');
  KICKS = [{ t: tKbr, a: 6 }, { t: tZur, a: 10 }, { t: tIdee, a: 9 }, { t: tWunder, a: 8 }, { t: tPlz, a: 12 }, { t: t1984, a: 10 }, { t: tDDR, a: 7 }, { t: tHp, a: 6 }, { t: tLanden, a: 8 }, { t: tHp2, a: 8 },
    { t: tHimmel, a: 6 }, { t: tPforte, a: 10 }, { t: tAdr2, a: 6 }, { t: t25, a: 6 }, { t: tZur2, a: 8 }, { t: tEmpf, a: 12 }, { t: tHerz, a: 8 }, { t: tErl, a: 9 }, { t: tSchreibt, a: 6 }, { t: tWms, a: 9 },
    { t: tHerum, a: 7 }, { t: tMehr, a: 7 }, { t: t75, a: 10 }, { t: tMauer, a: 14 }, { t: tTausend, a: 12 }, { t: tTag, a: 9 }, { t: t1995, a: 10 }, { t: tOff, a: 7 }, { t: tHelfer, a: 8 },
    { t: tGroesst, a: 8 }, { t: tWpa, a: 9 }, { t: t300, a: 12 }, { t: t60, a: 9 }, { t: tDritten, a: 8 }, { t: tAntw, a: 10 }, { t: tZwei, a: 8 }, { t: tWeg, a: 8 }, { t: tSpart, a: 10 }, { t: tEngeln, a: 14 }];
  TREMORS = [{ a: tZur - .1, b: tZur + .6, amp: 2 }, { a: tEmpf - .1, b: tEmpf + .8, amp: 2.4 }, { a: tMauer - .1, b: tMauer + .9, amp: 3 }, { a: tTausend - .1, b: tTag + .5, amp: 2.6 }, { a: tEngeln - .1, b: tEngeln + 1.0, amp: 2.8 }];
  DANGER = [tZur, tEmpf, tEngeln];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const fly = (t0, x0, y0, x1, y1, z, i, d = .7, s = .42) => { const u = ramp(T, t0, d); if (T < t0) return; envelope(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * .8, z, s, 1, (1 - u) * 4 * (i % 2 ? 1 : -1), i, null, ENVC[i % 5]); };
  SHOTS = [
    // 0a two kids' letters should go back
    { s: 0, e: tDoch - .05, light: () => ({ gold: .2 }), cam: C(0, tDoch, -10.6, -9.6, -2),
      draw: t => { bgPass({ post: true }); counter(-1.4, -3, 3);
        envelope(-.35, -1.4, -1.45, .55, eob((t - tKbr + .1) / .3), -.12, 0, ['AN DEN', 'WEIHNACHTSMANN']); envelope(.45, -1.38, -1.46, .55, eob((t - tKbr - .1) / .3), .1, 1, ['AN DEN', 'WEIHNACHTSMANN'], ENVC[1]);
        person(postfrau({ x: 1.35, z: -1.2, face: -1, pose: 'idle', expr: t > tZur ? 'worried' : 'smile' }));
        if (t > tKbr - .1) label(0, -4.6, -2.2, tKbr, '2 KINDERBRIEFE', .42, '#ffffff');
        if (t > tWm - .1) label(0, -4.05, -2.2, tWm, 'AN DEN WEIHNACHTSMANN', .27, '#ffe14d');
        if (t > tZur - .1) { stampText(0, -2.6, -2.1, tZur, 'ZURÜCK AN ABSENDER', .3, '#ff5a4a'); } } },
    // 0b a young postwoman has a better idea
    { s: tDoch - .05, e: tUnd - .05, light: () => ({ gold: .35 }), cam: C(tDoch, tUnd, -9.4, -8.6, 2),
      draw: t => { bgPass({ post: true });
        person(postfrau({ x: 0, z: -2.6, face: 1, pose: t > tIdee ? 'up' : 'hold', item: t > tIdee ? null : 'letters', expr: t > tIdee ? 'grin' : 'neutral' }));
        bulb(.1, -2.9, -2.3, tIdee - .05); sparkle(.1, -2.9, -2.3, tIdee, .5, 7);
        if (t > tPf - .1) label(0, -4.6, -2.2, tPf, 'JUNGE POSTFRAU', .38, '#ffffff');
        if (t > tIdee - .1) stampText(0, -3.95, -2.15, tIdee, 'BESSERE IDEE!', .4, '#ffe14d'); } },
    // 0c christmas miracle with a postcode
    { s: tUnd - .05, e: bs.s, light: () => ({ gold: .1 }), cam: C(tUnd, bs.s, -10.8, -10.0, -2),
      draw: t => { bgPass({ village: true }); snowfall(60); signHP(0, -1.6); letterRain(tUnd, -2.4, 34, 4.8, 3.0);
        person(kid({ x: -1.3, z: -2.7, face: 1, pose: 'cheer', expr: 'grin' })); person(kid2({ x: 1.3, z: -2.7, face: -1, pose: 'up', expr: 'grin' }));
        if (t > tWunder - .1) stampText(0, -4.6, -2.1, tWunder, 'WEIHNACHTSWUNDER', .34, '#ffe14d');
        if (t > tPlz - .1) label(0, -3.95, -2.2, tPlz, 'MIT POSTLEITZAHL', .34, '#ffffff'); } },
    // 1a 1984 GDR
    { s: bs.s, e: tIm - .05, light: () => ({ night: .55 }), cam: C(bs.s, tIm, -11.2, -10.2, 2),
      draw: t => { bgPass({ village: true }); snowfall(80); mailbox(-1.6, -2.3, 1);
        person(kid({ x: .2, z: -2.6, face: -1, pose: 'hold', item: 'letter', walk: t < tDDR ? t * 7 : null, x: lerp(1.6, .1, ramp(t, bs.s, 1.6)) }));
        if (t > t1984 - .1) stampText(0, -4.55, -2.1, t1984, '1984', .8, '#ffe14d');
        if (t > tDDR - .1) label(0, -3.6, -2.2, tDDR, 'DDR', .5, '#ffffff'); } },
    // 1b small village Himmelpfort, Brandenburg – two letters land
    { s: tIm - .05, e: tAdr - .05, light: () => ({ night: .2 }), cam: C(tIm, tAdr, -10.8, -10.0, -2),
      draw: t => { bgPass({ village: true }); snowfall(50); signHP(0, -1.8); mailbox(-1.6, -2.3, 1); mailbox(1.6, -2.3, 1);
        fly(tLanden - .4, -3, -5, -1.6, -1.65, -2.25, 0); fly(tLanden - .2, 3, -5, 1.6, -1.65, -2.25, 1);
        if (t > tHp - .1) label(0, -4.6, -2.2, tHp, 'HIMMELPFORT', .48, '#ffe14d');
        if (t > tBrb - .1) label(0, -4.0, -2.2, tBrb, 'BRANDENBURG', .3, '#ffffff');
        if (t > tLanden + .3) stampText(0, -3.4, -2.1, tLanden + .35, '2 BRIEFE', .36, '#ffffff'); } },
    // 1c the address close-up
    { s: tAdr - .05, e: bw.s, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tAdr, x: 0, y: -2.4, z: -7.4, hy: 150, roll: -2 }, { t: bw.s, x: 0, y: -2.4, z: -6.8, hy: 150, roll: 1 }]),
      draw: t => { bgPass({ post: true }); envelope(0, -3.1, -2.4, 2.3, eob((t - tAdr + .1) / .35), -.04, 0, t > tWm2 - .1 ? (t > tHp2 - .1 ? ['AN DEN', 'WEIHNACHTSMANN', 'HIMMELPFORT'] : ['AN DEN', 'WEIHNACHTSMANN']) : []);
        if (t > tAdr - .1) label(0, -4.3, -2.2, tAdr, 'ADRESSE:', .34, '#ffffff');
        if (t > tHp2 - .1) sparkle(.9, -3.1, -2.3, tHp2, .4, 6); } },
    // 2a why here?
    { s: bw.s, e: tDer - .05, light: () => ({ night: .3 }), cam: C(bw.s, tDer, -11, -10, 2),
      draw: t => { bgPass({ village: true }); snowfall(40); signHP(0, -1.6);
        person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(kid2({ x: 1.1, z: -2.62, face: -1, pose: 'shock', expr: 'shock' })); qmarks(0, -3.1, -2.2, tWeiss, 3, .35);
        if (t > w('warum', bw.s) - .1) stampText(0, -4.5, -2.15, w('warum', bw.s), 'WARUM HIERHER?', .38, '#ffe14d'); } },
    // 2b the name: heaven's gate
    { s: tDer - .05, e: tDie - .05, light: () => ({ gold: .45 }), cam: C(tDer, tDie, -11.4, -10.4, -2),
      draw: t => { bgPass({ heaven: true }); snowfall(30); signHP(0, -1.4); heavenGate(0, -3.5, -2.4, .9, eob((t - tHimmel + .2) / .5));
        person(kid({ x: -1.4, z: -2.7, face: 1, pose: t > tPforte ? 'cheer' : 'idle', expr: 'grin' })); person(kid2({ x: 1.4, z: -2.7, face: -1, pose: t > tPforte ? 'up' : 'idle', expr: 'grin' }));
        if (t > tHimmel - .1) label(0, -5.3, -2.2, tHimmel, 'HIMMEL', .42, '#ffffff');
        if (t > tPforte - .1) stampText(0, -2.15, -2.1, tPforte, 'HIMMELSPFORTE', .42, '#ffe14d'); } },
    // 2c kids were simply looking for Santa's address
    { s: tDie - .05, e: bc.s, light: () => ({ night: .25 }), cam: C(tDie, bc.s, -9.0, -8.4, 2),
      draw: t => { bgPass({ kid: true }); desk(.2, -2.3, 2.4, true);
        person(kid({ x: -.4, z: -2.6, face: 1, pose: 'spoon', item: 'pen', expr: 'smile' }));
        envelope(.5, -1.05, -2.2, .7, 1, .05, 0, ['AN DEN', 'WEIHNACHTSMANN']);
        qmarks(.9, -3.0, -2.2, tSuchten, 2, .3);
        if (t > tAdr2 - .1) label(0, -4.6, -2.2, tAdr2, 'ADRESSE VOM', .34, '#ffffff');
        if (t > tAdr2) label(0, -4.05, -2.2, tAdr2 + .3, 'WEIHNACHTSMANN?', .4, '#ffe14d'); } },
    // 3a she should send them back
    { s: bc.s, e: tEmpf - .05, light: () => ({ gold: .2 }), cam: C(bc.s, tEmpf, -10.8, -10.0, -2),
      draw: t => { bgPass({ post: true }); counter(-1.4, -3, 3);
        person(postfrau({ x: -.3, z: -1.2, face: 1, pose: 'hold', item: 'letters', expr: 'neutral' }));
        if (t > t25 - .1) label(0, -4.6, -2.2, t25, '25 JAHRE ALT', .36, '#ffffff');
        if (t > tZur2 - .1) { arrow(.4, -2.4, 2.0, -2.4, -2.1, ramp(t, tZur2, .4)); label(1.1, -2.8, -2.2, tZur2, 'ZURÜCK?', .3, '#ff8a7a'); } } },
    // 3b recipient unknown
    { s: tEmpf - .05, e: tAber - .05, light: () => ({ night: .4 }), cam: t => keys(t, [{ t: tEmpf, x: 0, y: -2.4, z: -7.0, hy: 150, roll: 2 }, { t: tAber, x: 0, y: -2.4, z: -6.5, hy: 150, roll: -2 }]),
      draw: t => { bgPass({ post: true }); envelope(0, -3.1, -2.4, 2.3, 1, -.04, 0, ['AN DEN', 'WEIHNACHTSMANN', 'HIMMELPFORT']);
        stampText(0, -3.75, -2.15, tEmpf, 'EMPFÄNGER UNBEKANNT', .19, '#ff5a4a'); } },
    // 3c she can't bring herself to
    { s: tAber - .05, e: tSie - .05, light: () => ({ gold: .3 }), cam: C(tAber, tSie, -9.0, -8.4, 2),
      draw: t => { bgPass({ post: true });
        person(postfrau({ x: 0, z: -2.6, face: 1, pose: 'hold', item: 'letters', expr: 'worried' }));
        heartIcon(.6, -2.9, -2.3, .7, eob((t - tHerz + .1) / .3) * (1 + Math.sin(t * 9) * .06));
        if (t > tHerz - .1) stampText(0, -4.5, -2.15, tHerz, 'NICHT ÜBERS HERZ', .32, '#ff8aa0'); } },
    // 3d permission, then she writes back
    { s: tSie - .05, e: tNamen - .2, light: () => ({ night: .5 }), cam: C(tSie, tNamen, -10.4, -9.6, -2),
      draw: t => { const wr = t > tSchreibt - .2; bgPass({ night: true });
        if (!wr) { person(boss({ x: .9, z: -2.62, face: -1, pose: 'point', expr: 'smile' })); person(postfrau({ x: -.8, z: -2.6, face: 1, pose: 'hold', item: 'letters', expr: 'smile' }));
          if (t > tErl - .1) { stampText(0, -4.5, -2.15, tErl, 'ERLAUBNIS', .44, '#8aff9a'); checkMark(0, -3.6, -2.15, tErl + .15, .5); } }
        else { desk(.3, -2.3, 2.6, true); person(postfrau({ x: -.5, z: -2.6, face: 1, pose: 'spoon', item: 'pen', expr: 'grin' }));
          parchment(.65, -1.15, -2.2, .9, .45, 1, .04); setLayer(-2.19, 0); X.beginPath(); for (let i = 0; i < 3; i++) { const u = clamp((t - tSchreibt - i * .3) / .3, 0, 1); X.moveTo(.3, -1.25 + i * .1); X.lineTo(.3 + .7 * u, -1.25 + i * .1); } X.strokeStyle = '#2a3a8a'; X.lineWidth = .025; X.stroke();
          stampText(0, -4.5, -2.15, tSchreibt, 'SIE SCHREIBT ZURÜCK', .3, '#ffe14d'); } } },
    // 3e in the name of Santa
    { s: tNamen - .2, e: bg.s, light: () => ({ gold: .35 }), cam: C(tNamen, bg.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ night: true }); desk(.3, -2.3, 2.6, true);
        person(postfrau({ x: -.5, z: -2.6, face: 1, pose: 'spoon', item: 'pen', expr: 'grin', hat: t > tWms ? 'santa' : 'postcap' }));
        parchment(.4, -3.3, -2.25, 2.2, 1.0, eob((t - tNamen + .2) / .3), -.03);
        setLayer(-2.24, 0); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a3a8a'; if (t > tNamen - .1) X.fillText('LIEBE GRÜSSE,', .4, -3.45); if (t > tWms - .1) { X.fillStyle = '#c8282e'; X.fillText('DEIN WEIHNACHTSMANN', .4, -3.12); } X.textAlign = 'left';
        if (t > tWms) sparkle(-.5, -2.0, -2.3, tWms, .5, 7); } },
    // 4a word spreads
    { s: bg.s, e: tMit - .05, light: () => ({ night: .15 }), cam: C(bg.s, tMit, -11, -10.2, -2),
      draw: t => { bgPass({ village: true }); snowfall(40); mailbox(0, -2.4, 1);
        person(kid({ x: -1.4, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(kid2({ x: -.8, z: -2.62, face: -1, pose: 'shock', expr: 'shock' }));
        person(kid({ x: 1.2, z: -2.6, face: -1, pose: 'hold', item: 'letter', c: '#3a8a5a', hat: 'hair', seed: 33 }));
        bubbleText(-1.2, -2.6, -2.2, tDas, 'PSST!', .6);
        for (let i = 0; i < 6; i++) fly(tMehr - .2 + i * .15, (i % 2 ? 3 : -3), -5.5, (rnd(i) - .5) * .4, -1.7, -2.3, i, .6, .32);
        if (t > tHerum - .1) label(0, -4.6, -2.2, tHerum, 'SPRICHT SICH HERUM', .34, '#ffffff');
        if (t > tMehr - .1) stampText(0, -3.95, -2.15, tMehr, 'MEHR BRIEFE!', .4, '#ffe14d'); } },
    // 4b with colleagues ~75 per year
    { s: tMit - .05, e: bwe.s, light: () => ({ night: .4 }), cam: C(tMit, bwe.s, -10.8, -10.0, 2),
      draw: t => { bgPass({ night: true }); desk(0, -2.2, 3.6, true); letterPile(0, -2.18, 10 + 20 * ramp(t, tMit, 2), 2.6);
        person(colleague({ x: -1.3, z: -2.6, face: 1, pose: 'spoon', item: 'pen' })); person(postfrau({ x: 0, z: -2.62, face: 1, pose: 'spoon', item: 'pen', expr: 'grin' })); person(colleague({ x: 1.3, z: -2.6, face: -1, pose: 'spoon', item: 'pen', c: '#5a3a6a', hat: 'scarf', seed: 44 }));
        if (t > tKoll - .1) label(0, -4.6, -2.2, tKoll, 'MIT KOLLEGINNEN', .34, '#ffffff');
        if (t > t75 - .1) { numberCount(-.4, -3.85, -2.15, t75 - .05, .5, 75, .62, '#ffe14d'); label(.95, -3.9, -2.2, t75 + .1, 'IM JAHR', .3, '#ffffff'); } } },
    // 5a the Wall falls
    { s: bwe.s, e: tTausend - .05, light: () => ({ night: .85 }), cam: C(bwe.s, tTausend, -11.4, -10.4, -3),
      draw: t => { bgPass({ wall: true });
        for (let i = 0; i < 6; i++) firework(-1.8 + i * .75, -5.2 + rnd(i) * .8, -1.0, tMauer - .3 + i * .35, ['#ffd24a', '#ff5a8a', '#5ad0ff', '#8aff7a'][i % 4], .8);
        theWall(-1.2, -2.4); const crack = t > tMauer; if (crack) debris(0, -2.4, -1.25, tMauer, 8, 2);
        person(crowdP({ x: -.9, y: -2.45, z: -1.3, face: 1, pose: 'cheer', h: 1.6 })); person(crowdP({ x: .6, y: -2.45, z: -1.32, face: -1, pose: 'up', c: '#7a3a5a', hat: 'bun', seed: 58, h: 1.55 }));
        person(crowdP({ x: -1.6, z: -2.6, face: 1, pose: 'cheer', c: '#3a6a8a', hat: 'beanie', seed: 59 })); person(crowdP({ x: 1.5, z: -2.6, face: -1, pose: 'wave', c: '#8a6a3a', hat: 'fedora', seed: 60 }));
        if (t > tMauer - .1) stampText(0, -5.6, -2.1, tMauer, 'DIE MAUER FÄLLT', .4, '#ffe14d'); } },
    // 5b 1000 letters per day
    { s: tTausend - .05, e: t1995 - .05, light: () => ({ gold: .1 }), cam: C(tTausend, t1995, -10.4, -9.4, 3),
      draw: t => { bgPass({ post: true }); letterRain(tTausend - .3, -2.3, 60, 4.6, 4.2); letterPile(0, -2.2, 12 + 50 * ramp(t, tTausend, 1.2), 3.4);
        person(postfrau({ x: 0, z: -2.6, face: 1, pose: 'shock', expr: 'shock' }));
        stampText(0, -4.6, -2.1, tTausend, '1000 BRIEFE', .5, '#ffe14d'); if (t > tTag - .1) label(0, -3.95, -2.2, tTag, 'PRO TAG!', .42, '#ffffff'); } },
    // 5c 1995 the post takes over officially and sends helpers
    { s: t1995 - .05, e: bt.s, light: () => ({ gold: .25 }), cam: C(t1995, bt.s, -11, -10.2, -2),
      draw: t => { bgPass({ post: true }); letterPile(0, -2.2, 40, 3.4); const k = ramp(t, tPost, 1.4);
        person(postfrau({ x: -.9, z: -2.6, face: 1, pose: t > tHelfer ? 'cheer' : 'shock', expr: t > tHelfer ? 'grin' : 'worried' }));
        person(helper({ x: lerp(3.2, .5, k), z: -2.62, face: -1, walk: k < 1 ? t * 8 : null, pose: 'hold', item: 'sack' })); person(helper({ x: lerp(3.9, 1.5, k), z: -2.65, face: -1, walk: k < 1 ? t * 8 + 1 : null, pose: 'hold', item: 'sack', seed: 48, c: '#2f4a80', h: 1.72 }));
        if (t > t1995 - .1) stampText(0, -4.6, -2.1, t1995, '1995', .7, '#ffe14d');
        if (t > tOff - .1) label(0, -3.75, -2.2, tOff, 'OFFIZIELL', .4, '#ffffff');
        if (t > tHelfer - .1) stampText(.9, -3.15, -2.1, tHelfer, 'HELFER!', .34, '#8aff9a'); } },
    // 6a today: largest Christmas post office
    { s: bt.s, e: tEngel - .05, light: () => ({ gold: .3 }), cam: C(bt.s, tEngel, -11.4, -10.4, 2),
      draw: t => { bgPass({ hall: true }); warmGlow(.4); desk(0, -2.2, 4.0, false); letterPile(0, -2.18, 30, 3.4);
        person(santa({ x: 0, z: -2.65, face: 1, pose: 'wave' }));
        if (t > tHeute - .1) label(0, -4.95, -2.2, tHeute, 'HEUTE', .44, '#ffffff');
        if (t > tGroesst - .1) stampText(0, -4.3, -2.15, tGroesst, 'GRÖSSTES', .42, '#ffe14d');
        if (t > tWpa - .1) label(0, -3.7, -2.2, tWpa, 'WEIHNACHTSPOSTAMT', .32, '#ffffff'); } },
    // 6b angels answer ~300,000 letters
    { s: tEngel - .05, e: tAus - .05, light: () => ({ gold: .25 }), cam: C(tEngel, tAus, -11, -10.2, -2),
      draw: t => { bgPass({ hall: true }); warmGlow(.35); letterRain(t300 - .4, -2.4, 30, 4.6, 3.0, -6.8, -1.2); desk(0, -2.2, 4.4, false); letterPile(0, -2.18, 40, 3.8);
        for (const [x, f, s, h] of [[-1.4, 1, 62, 1.66], [0, 1, 63, 1.72], [1.4, -1, 64, 1.62]]) { wingsBack(x, -2.6, h); person(angel({ x, z: -2.6, face: f, seed: s, h, pose: 'spoon', item: 'pen', hat: s === 63 ? 'angel2' : 'angel', c: s === 64 ? '#e8e0f2' : '#f2eee6' })); }
        if (t > tEngel - .1) label(0, -4.95, -2.2, tEngel, 'WEIHNACHTSENGEL', .38, '#ffffff');
        if (t > t300 - .1) numberCount(0, -4.25, -2.15, t300 - .1, .9, 300000, .62, '#ffe14d');
        if (t > t300 + .7) label(0, -3.7, -2.2, t300 + .7, 'WUNSCHZETTEL', .32, '#ffffff'); } },
    // 6c 60+ countries
    { s: tAus - .05, e: tWer - .05, light: () => ({ night: .5 }), cam: C(tAus, tWer, -10.6, -10.0, 2),
      draw: t => { bgPass({ wall: true }); globe(0, -2.6, -2.4, 1.25, eob((t - tAus + .1) / .4));
        for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + t * .8, r = 2.0 - ((t * .6 + i / 12) % 1) * 1.6; envelope(Math.cos(a) * r, -2.6 + Math.sin(a) * r * .9, -2.3, .3, 1, a, i, null, ENVC[i % 5]); }
        setLayer(-2.3, 0); ell(.2, -2.85, .09, .09); X.fillStyle = '#ff4a3a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
        if (t > t60 - .1) stampText(0, -4.6, -2.1, t60, 'ÜBER 60 LÄNDER', .42, '#ffe14d'); } },
    // 6d write by 3rd Advent → answer before Christmas
    { s: tWer - .05, e: bp.s, light: () => ({ night: .3 }), cam: C(tWer, bp.s, -9.2, -8.6, -2),
      draw: t => { bgPass({ kid: true }); warmGlow(.3); desk(.4, -2.3, 2.6, false); wreath(1.0, -2.28, .7, t > tDritten ? 3 : 2);
        const got = t > tAntw - .1; person(kid({ x: -.6, z: -2.6, face: 1, pose: got ? 'cheer' : 'spoon', item: got ? null : 'pen', expr: got ? 'grin' : 'smile' }));
        if (got) { fly(tAntw - .1, 3, -5, .1, -2.6, -2.2, 3, .5, .7); sparkle(.1, -2.6, -2.2, tAntw + .4, .5, 7); }
        if (t > tDritten - .1) stampText(0, -4.6, -2.1, tDritten, 'BIS ZUM 3. ADVENT', .31, '#ffe14d');
        if (t > tAntw - .1) label(0, -3.95, -2.2, tAntw, 'ANTWORT VOR WEIHNACHTEN', .26, '#8aff9a'); } },
    // 7a it all started with two letters
    { s: bp.s, e: tUnd2 - .05, light: () => ({ gold: .55 }), cam: C(bp.s, tUnd2, -9.6, -8.8, 2),
      draw: t => { bgPass({ post: true }); warmGlow(.6);
        person(postfrau({ x: 0, z: -2.6, face: 1, pose: 'hold', item: 'letters', expr: 'smile' })); heartIcon(.75, -2.7, -2.3, .45, eob((t - tWeg) / .3));
        if (t > tAlles - .1) label(0, -4.6, -2.2, tAlles, 'ALLES BEGANN MIT', .34, '#ffffff');
        if (t > tZwei - .1) stampText(0, -3.95, -2.15, tZwei, '2 BRIEFEN', .5, '#ffe14d'); } },
    // 7b and this year the post cuts back on the angels
    { s: tUnd2 - .05, e: bp.e, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tUnd2, x: 0, y: -1.5, z: -12.6, hy: 250, roll: 2 }, { t: tEngeln + .3, x: 0, y: -1.55, z: -11.2, hy: 245, roll: -2 }, { t: bp.e, x: 0, y: -1.6, z: -10.8, hy: 245, roll: -3 }]),
      draw: t => { bgPass({ hall: true }); const cut = t > tSpart; letterRain(tUnd2, -2.4, 50, 4.6, 3.4, -6.8, -1.2); desk(0, -2.2, 4.4, false); letterPile(0, -2.18, 30 + 60 * ramp(t, tSpart, 2.5), 3.8);
        const angs = [[-1.4, 1, 62, 1.66], [0, 1, 63, 1.72], [1.4, -1, 64, 1.62]];
        angs.forEach(([x, f, s, h], i) => { const gone = cut && i !== 1 && t > tSpart + .25 + i * .15; if (gone) { puff(x, -2.6, tSpart + .25 + i * .15, .35, -.9); return; }
          wingsBack(x, -2.6, h); person(angel({ x, z: -2.6, face: f, seed: s, h, pose: i === 1 && t > tEngeln ? 'shock' : 'spoon', item: i === 1 && t > tEngeln ? null : 'pen', expr: i === 1 && t > tEngeln ? 'shock' : 'smile', hat: s === 63 ? 'angel2' : 'angel', c: s === 64 ? '#e8e0f2' : '#f2eee6' })); });
        if (t > tSpart - .1) stampText(0, -4.6, -2.1, tSpart, 'SPARKURS', .5, '#ff5a4a');
        if (t > tEngeln - .1) label(0, -3.95, -2.2, tEngeln, 'BEI DEN ENGELN?!', .38, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
