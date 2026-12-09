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
// Der Mistelzweig – Kuss-Symbol, gepflanzt mit Vogelkot
// ---------- hats ----------
const _hat2 = hat;
function beardShape(hy, HH, hw, c) {
  const mx = .07 * hw; X.beginPath(); X.moveTo(mx - .42 * hw, hy + .02 * HH);
  X.quadraticCurveTo(mx - .48 * hw, hy + .9 * HH, mx, hy + 1.0 * HH); X.quadraticCurveTo(mx + .48 * hw, hy + .9 * HH, mx + .42 * hw, hy + .02 * HH);
  X.quadraticCurveTo(mx + .3 * hw, hy + .2 * HH, mx + .16 * hw, hy + .2 * HH); X.quadraticCurveTo(mx, hy + .42 * HH, mx - .16 * hw, hy + .2 * HH); X.quadraticCurveTo(mx - .3 * hw, hy + .2 * HH, mx - .42 * hw, hy + .02 * HH); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
}
function hairCap(top, HH, hw, c) { X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); }
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'druid') { // white hood + long white beard
    X.beginPath(); X.moveTo(-.56 * hw, hy + .35 * HH); X.quadraticCurveTo(-.62 * hw, top - .1 * HH, .05 * hw, top - .28 * HH); X.quadraticCurveTo(.6 * hw, top - .05 * HH, .56 * hw, hy + .35 * HH);
    X.lineTo(.44 * hw, hy + .3 * HH); X.quadraticCurveTo(.46 * hw, top + .12 * HH, .05 * hw, top + .08 * HH); X.quadraticCurveTo(-.36 * hw, top + .12 * HH, -.44 * hw, hy + .3 * HH); X.closePath();
    X.fillStyle = col('#f2f0e6', 0, 0); X.fill(); X.stroke(); beardShape(hy, HH, hw, '#e8e6e0');
    X.beginPath(); X.ellipse(.05 * hw, top + .1 * HH, .3 * hw, .07 * HH, 0, 0, 2 * PI); X.strokeStyle = col('#3e7a3a', 0, 0); X.lineWidth = .05 * hw; X.stroke(); }
  else if (t === 'viking') { // round helmet with nose guard, blond beard
    beardShape(hy, HH * .6, hw, '#e0b24a');
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .4 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#a8aeb8', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .12 * HH, 1.04 * hw, .1 * HH); X.fillStyle = col('#c8901a', 0, 0); X.fill(); X.stroke();
    rect(.1 * hw, top + .18 * HH, .07 * hw, .3 * HH); X.fillStyle = col('#8a909a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'frigg') { // long golden braids + circlet
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .44 * hw, hy + .3 * HH, .12 * hw, .5 * HH, 0, 0, 2 * PI); X.fillStyle = col('#e8b84a', 0, 0); X.fill(); X.stroke(); }
    hairCap(top, HH, hw, '#e8b84a'); rect(-.42 * hw, top + .14 * HH, .84 * hw, .07 * HH); X.fillStyle = '#f0c030'; X.fill(); X.stroke();
    ell(0, top + .1 * HH, .07 * hw, .07 * hw); X.fillStyle = '#4ab0e0'; X.fill(); X.stroke(); }
  else if (t === 'wig') { // 18th c. white wig with ribbon
    for (const s of [-1, 1]) { ell(s * .42 * hw, hy - .05 * HH, .14 * hw, .16 * HH); X.fillStyle = col('#f2f0ea', 0, 0); X.fill(); X.stroke(); }
    hairCap(top, HH, hw, '#f2f0ea'); }
  else if (t === 'lady') { X.restore(); return _hat2('bun', hy, HH, hw, f, lift); }
  else if (t === 'girl') { hairCap(top, HH, hw, '#8a3a22'); ell(-.4 * hw, hy - .1 * HH, .12 * hw, .2 * HH); X.fillStyle = col('#8a3a22', 0, 0); X.fill(); X.stroke(); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'sickle') { X.save(); X.translate(r[0], r[1]); X.rotate(-.4); rect(-.03, -.02, .06, .2); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.arc(.18, -.05, .22, PI * .95, PI * 1.9); X.arc(.2, -.0, .16, PI * 1.85, PI * 1.0, true); X.closePath(); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); ell(0, -.22, .05, .22); X.fillStyle = '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.42); X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'book') { X.save(); X.translate(r[0] + .05, r[1] - .2); rect(-.22, -.28, .44, .34); X.fillStyle = col('#7a2a3a', 0, 0); X.fill(); X.stroke(); rect(-.2, -.26, .4, .03); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'cloth') { X.beginPath(); X.moveTo(l[0] - .1, l[1]); X.quadraticCurveTo((l[0] + r[0]) / 2, Math.max(l[1], r[1]) + .35, r[0] + .1, r[1]); X.lineTo(r[0] + .1, r[1] - .05); X.lineTo(l[0] - .1, l[1] - .05); X.closePath(); X.fillStyle = col('#f4f2ea', 0, 0); X.fill(); X.stroke(); return; }
  if (t === 'rod') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0] + 1.1, r[1] - .9); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#8a6a3a', 0, 0); X.lineWidth = .045; X.stroke();
    X.beginPath(); X.moveTo(r[0] + .7, r[1] - .55); X.lineTo(r[0] + 1.1, r[1] - .9); X.strokeStyle = 'rgba(240,240,200,.85)'; X.lineWidth = .06; X.stroke(); return; }
  return _item(t, hands, h, p);
};
const man = (o) => Object.assign({ c: '#2f5a8a', hat: 'hair', belt: null, shoe: '#2a1e1a', seed: 71, h: 1.76, expr: 'smile' }, o);
const woman = (o) => Object.assign({ c: '#b8344a', hat: 'lady', belt: '#2a1a22', shoe: '#2a1e1a', seed: 72, h: 1.66, expr: 'smile' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#3e8a5a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 73, expr: 'smile' }, o);
const druid = (o) => Object.assign({ c: '#eeece2', hat: 'druid', belt: '#c8901a', shoe: '#6a4a2a', seed: 74, h: 1.78, expr: 'neutral' }, o);
const balder = (o) => Object.assign({ c: '#c8a040', hat: 'viking', belt: '#5a3a22', shoe: '#4a3022', seed: 75, h: 1.82, expr: 'grin' }, o);
const frigg = (o) => Object.assign({ c: '#3a6ab0', hat: 'frigg', belt: '#f0c030', shoe: '#2a1e1a', seed: 76, h: 1.72, expr: 'worried' }, o);
const poet = (o) => Object.assign({ c: '#7a3a5a', hat: 'wig', belt: null, shoe: '#1e1a20', seed: 77, h: 1.72, expr: 'neutral' }, o);
const writer = (o) => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 78, h: 1.76, expr: 'neutral' }, o);
const farmer = (o) => Object.assign({ c: '#6a7a3a', hat: 'wool', belt: '#3a2a22', shoe: '#3a2a22', seed: 79, h: 1.74, expr: 'worried' }, o);
const catcher = (o) => Object.assign({ c: '#5a4a3a', hat: 'fedora', belt: '#2a1a12', shoe: '#2a1e1a', seed: 80, h: 1.74, expr: 'grin' }, o);

// ---------- props ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.1); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function heartAt(x, y, z, s, k = 1, c = '#ff4a6a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, .35); X.bezierCurveTo(-.6, -.05, -.35, -.55, 0, -.22); X.bezierCurveTo(.35, -.55, .6, -.05, 0, .35); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  ell(-.18, -.2, .07, .05, -.5); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); X.restore(); }
function hearts(x, y, z, t0, n = 5, s = .25) { if (T < t0) return; for (let i = 0; i < n; i++) { const u = ((T - t0) * .6 + i / n) % 1; heartAt(x + Math.sin(u * 7 + i * 2) * .35, y - u * 1.4, z, s * (1 - u * .4), Math.min(1, u * 5) * (1 - u) * 1.6); } }
// mistletoe bunch; berries = how many visible berries (0..14); face=true -> cartoon eyes
function mistBall(x, y, z, s = 1, berries = 14, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  if (o.str) { X.beginPath(); X.moveTo(0, -.3); X.lineTo(0, -o.str); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); }
  if (o.glow) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, 0, .1, 0, 0, 1.4); g.addColorStop(0, `rgba(255,240,170,${.7 * o.glow})`); g.addColorStop(1, 'rgba(255,240,170,0)'); X.fillStyle = g; X.fillRect(-1.4, -1.4, 2.8, 2.8); X.restore(); }
  const n = 14; const tips = [];
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + rnd(i * 3) * .3 + Math.sin(T * 1.3 + i) * .03, rr = .3 + rnd(i * 5) * .12, ex = Math.cos(a) * rr, ey = Math.sin(a) * rr * .85;
    X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(ex * .5 + .03, ey * .5, ex, ey); X.strokeStyle = col('#6a8a2a', 0, 0); X.lineWidth = .035; X.stroke(); tips.push([ex, ey, a]); }
  for (const [ex, ey, a] of tips) for (const d of [-.45, .45]) { X.save(); X.translate(ex, ey); X.rotate(a + d); ell(.11, 0, .12, .042); X.fillStyle = col(d < 0 ? '#9ab83a' : '#86a830', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .018; X.stroke(); X.restore(); }
  for (let i = 0; i < Math.min(n, Math.round(berries)); i++) { const [ex, ey] = tips[(i * 5) % n]; ell(ex * .8, ey * .8, .052, .052); X.fillStyle = '#fbfaf2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .018; X.stroke(); ell(ex * .8 - .015, ey * .8 - .015, .015, .015); X.fillStyle = '#ffffff'; X.fill(); }
  if (o.ribbon) { X.fillStyle = '#d2283a'; X.strokeStyle = PLUM; X.lineWidth = .025; for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(0, -.3); X.lineTo(sd * .2, -.42); X.lineTo(sd * .2, -.2); X.closePath(); X.fill(); X.stroke(); } ell(0, -.31, .05, .05); X.fill(); X.stroke(); }
  if (o.face) { for (const sd of [-1, 1]) { ell(sd * .1, -.04, .055, .07); X.fillStyle = '#fff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); ell(sd * .1 + .015, -.03, .025, .035); X.fillStyle = PLUM; X.fill(); }
    X.beginPath(); X.moveTo(-.1, .08); X.quadraticCurveTo(0, .2, .1, .08); X.closePath(); X.fillStyle = '#5b2335'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  X.restore(); }
// mistle thrush
function thrush(x, y, z, s = 1, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(face * s, s);
  const flap = o.fly ? Math.sin(T * 26) * .7 : (o.flap || 0); X.translate(0, o.fly ? 0 : Math.sin(T * 5 + x) * .006); if (o.rot) X.rotate(o.rot);
  X.beginPath(); X.moveTo(-.18, -.02); X.lineTo(-.44, .07); X.lineTo(-.42, -.07); X.closePath(); X.fillStyle = col('#6e5640', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  if (!o.fly) { X.beginPath(); X.moveTo(-.02, .1); X.lineTo(-.04, .19); X.moveTo(.06, .1); X.lineTo(.06, .19); X.strokeStyle = '#c8905a'; X.lineWidth = .022; X.stroke(); }
  X.beginPath(); X.ellipse(0, 0, .24, .15, -.12, 0, 2 * PI); X.fillStyle = col('#8a6c4e', 0, 0); X.fill();
  X.save(); X.clip(); ell(.07, .08, .21, .12); X.fillStyle = col('#f4e8c8', 0, 0); X.fill();
  for (let i = 0; i < 9; i++) { ell(-.04 + (i % 3) * .07 + (i > 5 ? .03 : 0), .02 + Math.floor(i / 3) * .045, .016, .021); X.fillStyle = '#4a3222'; X.fill(); } X.restore();
  X.beginPath(); X.ellipse(0, 0, .24, .15, -.12, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  const hr = o.headRot || 0; X.save(); X.translate(.19, -.1); X.rotate(hr);
  ell(0, -.02, .11, .1); X.fillStyle = col('#8a6c4e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.stroke();
  X.beginPath(); X.moveTo(.09, -.04); X.lineTo(.21, -.01); X.lineTo(.09, .02); X.closePath(); X.fillStyle = '#e0a030'; X.fill(); X.stroke();
  if (o.berry) { ell(.21, -.01, .04, .04); X.fillStyle = '#fbfaf2'; X.fill(); X.stroke(); }
  if (o.shock) { ell(.03, -.04, .04, .045); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(.04, -.04, .015, .018); X.fillStyle = PLUM; X.fill(); }
  else { ell(.03, -.04, .024, .03); X.fillStyle = PLUM; X.fill(); ell(.036, -.05, .008, .008); X.fillStyle = '#fff'; X.fill(); }
  X.restore();
  X.save(); X.translate(-.02, -.05); X.rotate(-flap); X.beginPath(); X.ellipse(-.06, 0, .16, .07, -.22, 0, 2 * PI); X.fillStyle = col('#6a4e36', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore();
  X.restore(); }
// white dropping falling from (x,y0) to y1, starting t0, dur d; splat after
function dropping(x, y0, y1, z, t0, d = .6, s = 1) { if (T < t0) return; setLayer(z, 0); const u = clamp((T - t0) / d, 0, 1); const y = lerp(y0, y1, u * u);
  if (u < 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, -.09); X.quadraticCurveTo(.07, .02, 0, .05); X.quadraticCurveTo(-.07, .02, 0, -.09); X.fillStyle = '#f8f8f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    ell(.0, .0, .018, .018); X.fillStyle = '#5a6a3a'; X.fill(); X.restore(); }
  else { const k = eob((T - t0 - d) / .25); X.save(); X.translate(x, y1); X.scale(s * k, s * k); X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI, r = i % 2 ? .08 : .14; X.lineTo(Math.cos(a) * r, Math.sin(a) * r * .5); } X.closePath(); X.fillStyle = '#f8f8f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    ell(.02, -.01, .025, .025); X.fillStyle = '#5a6a3a'; X.fill(); X.restore(); } }
// bare winter tree in world units; balls = [[bx,by,s],...] in local tree coordinates
function wTree(x, z, s = 1, o = {}) { setLayer(z, o.fog ?? 0); X.save(); X.translate(x, 0); X.scale(s, s);
  const br = (x0, y0, a, len, d, sd) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len;
    X.beginPath(); X.moveTo(x0, y0); X.lineTo(x1, y1); X.strokeStyle = PLUM; X.lineWidth = .05 * d + .04; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col(o.bark || '#6a5040', 0, o.fog ?? 0); X.lineWidth = .05 * d + .01; X.stroke();
    if (o.snow && d > 1) { X.beginPath(); X.moveTo(x0, y0 - .03 * d); X.lineTo(x1, y1 - .03 * d); X.strokeStyle = '#f4f7fb'; X.lineWidth = .02 * d; X.stroke(); }
    if (d > 0) { br(x1, y1, a - .45 - rnd(sd) * .2, len * .72, d - 1, sd * 2 + 1); br(x1, y1, a + .4 + rnd(sd + 7) * .2, len * .7, d - 1, sd * 2 + 2); } };
  X.beginPath(); X.moveTo(-.18, 0); X.lineTo(-.1, -1.6); X.lineTo(.1, -1.6); X.lineTo(.18, 0); X.closePath(); X.fillStyle = col(o.bark || '#6a5040', 0, o.fog ?? 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  br(0, -1.55, -PI / 2 - .55, 1.0, 4, 3); br(0, -1.55, -PI / 2 + .5, 1.0, 4, 5); br(0, -1.6, -PI / 2, 1.1, 4, 9); X.lineCap = 'butt';
  X.restore();
  for (const [bx, by, bs, bb] of (o.balls || [])) mistBall(x + bx * s, by * s, z - .01, bs * s, bb ?? 0);
  for (const [ax, ay] of (o.apples || [])) { setLayer(z - .01, 0); ell(x + ax * s, ay * s, .09 * s, .09 * s); X.fillStyle = col('#a8a040', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke(); }
}
function bigBranch(z, y = -3.4, o = {}) { setLayer(z, 0); X.beginPath(); X.moveTo(-4, y + .25); X.quadraticCurveTo(0, y - .12, 4, y + .1); X.lineTo(4, y - .1); X.quadraticCurveTo(0, y - .36, -4, y + .03); X.closePath();
  X.fillStyle = col('#6a5040', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 9; i++) { X.beginPath(); X.moveTo(-3.6 + i * .9, y - .08); X.lineTo(-3.4 + i * .9, y - .02); X.strokeStyle = col('#4a3426', 0, 0); X.lineWidth = .02; X.stroke(); }
  if (o.snow) { X.beginPath(); X.moveTo(-4, y + .02); X.quadraticCurveTo(0, y - .4, 4, y - .12); X.lineTo(4, y - .09); X.quadraticCurveTo(0, y - .32, -4, y + .05); X.fillStyle = '#f4f7fb'; X.fill(); } }
function branchY(x, y = -3.4) { const u = (x + 4) / 8; return (1 - u) * (1 - u) * (y + .03) + 2 * u * (1 - u) * (y - .36) + u * u * (y - .1); }
function bigText(x, y, z, t0, parts, size = .9) { if (T < t0) return; const k = eob((T - t0) / .35); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'left'; X.lineJoin = 'round'; let tw = 0; for (const [s] of parts) tw += X.measureText(s).width; let cx = -tw / 2;
  for (const [s, c] of parts) { X.lineWidth = size * .2; X.strokeStyle = PLUM; X.strokeText(s, cx, 0); X.fillStyle = c; X.fillText(s, cx, 0); cx += X.measureText(s).width; } X.restore(); }
function pot(x, z, k, t) { setLayer(z, 0); for (let i = 0; i < 3; i++) flameAt(x - .25 + i * .25, -.05, .06, i);
  X.beginPath(); X.moveTo(x - .5, -.75); X.lineTo(x + .5, -.75); X.quadraticCurveTo(x + .55, -.15, x, -.12); X.quadraticCurveTo(x - .55, -.15, x - .5, -.75); X.closePath(); X.fillStyle = col('#3a3440', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(x, -.75, .5, .1); X.fillStyle = col('#c8d4a0', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * .8 + i / 4) % 1); ell(x - .3 + i * .2, -.8 - u * .25, .05 + u * .05, .05 + u * .05); X.fillStyle = `rgba(230,240,210,${1 - u})`; X.fill(); }
  for (let i = 0; i < 5; i++) { ell(x - .3 + i * .15, -.77, .04, .03); X.fillStyle = '#fbfaf2'; X.fill(); } }
function flameAt(x, y, s, seed = 0) { const fl = 1 + .18 * Math.sin(T * 13 + seed * 7);
  X.beginPath(); X.moveTo(x, y - s * 2.2 * fl); X.quadraticCurveTo(x + s, y - s * .4, x, y + s * .3); X.quadraticCurveTo(x - s, y - s * .4, x, y - s * 2.2 * fl); X.fillStyle = '#ffa63a'; X.fill(); ell(x, y - s * .3, s * .35, s * .6); X.fillStyle = '#fff4c8'; X.fill(); }
function moonDisc(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, r * .3, x, y, r * 2.6); g.addColorStop(0, 'rgba(200,215,255,.5)'); g.addColorStop(1, 'rgba(200,215,255,0)'); X.fillStyle = g; X.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2); X.restore();
  ell(x, y, r, r); X.fillStyle = '#f6f2dc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .07; X.stroke(); ell(x + r * .3, y - r * .2, r * .18, r * .18); X.fillStyle = '#ddd8c0'; X.fill(); }
function arrowFly(x0, x1, y, z, t0, d, k = 1) { if (T < t0) return; const u = clamp((T - t0) / d, 0, 1); const x = lerp(x0, x1, u); setLayer(z, 0); X.save(); X.translate(x, y);
  X.beginPath(); X.moveTo(-.6, 0); X.lineTo(0, 0); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8aa83a', 0, 0); X.lineWidth = .035; X.stroke();
  for (const d2 of [-.3, -.15]) { X.save(); X.translate(d2, -.02); X.rotate(-.5); ell(0, -.04, .07, .025); X.fillStyle = col('#9ab83a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); X.restore(); }
  X.beginPath(); X.moveTo(.12, 0); X.lineTo(-.02, -.06); X.lineTo(-.02, .06); X.closePath(); X.fillStyle = '#cfd4dc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.beginPath(); X.moveTo(-.6, 0); X.lineTo(-.72, -.07); X.moveTo(-.6, 0); X.lineTo(-.72, .07); X.strokeStyle = '#d2283a'; X.lineWidth = .03; X.stroke(); X.restore(); }
function scrollSheet(x, y, z, s, k, lines, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate((o.rot ?? -.04) + (1 - k) * 1.5); X.scale(s * k, s * k);
  rect(-.7, -.7, 1.4, 1.4); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (const yy of [-.7, .7]) { ell(-.7, yy, .06, .06); ell(.7, yy, .06, .06); X.fillStyle = col('#c8a870', 0, 0); X.fill(); }
  X.textAlign = 'center'; if (o.title) { X.font = '800 .12px Poppins'; X.fillStyle = '#7a2a2a'; X.fillText(o.title, 0, -.52); }
  lines.forEach((l, i) => { let fs = o.fs || .14; X.font = `800 ${fs}px Poppins`; while (X.measureText(l).width > 1.22) { fs -= .01; X.font = `800 ${fs}px Poppins`; } X.fillStyle = o.hc || '#2a1e18'; X.fillText(l, 0, (o.y0 ?? -.28) + i * .2); });
  if (o.lines) { X.beginPath(); for (let i = 0; i < o.lines; i++) { const yy = .1 + i * .1; X.moveTo(-.55, yy); X.lineTo(.55 - (i % 3 === 2 ? .3 : 0), yy); } X.strokeStyle = col('#9a8a70', 0, 0); X.lineWidth = .02; X.stroke(); }
  X.textAlign = 'left'; X.restore(); }
function desk(x, z, w = 2.0) { setLayer(z, 0); rect(x - w / 2, -.82, w, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - w / 2 + .1, -.7, .1, .7); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.7, .1, .7); X.fill(); ink(2, PLUM); }
function candle(x, z, s = 1) { setLayer(z, 0); rect(x - .06 * s, -.5 * s, .12 * s, .5 * s); X.fillStyle = col('#fbf6ea', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, -.6 * s, 0, x, -.6 * s, .5 * s); g.addColorStop(0, 'rgba(255,210,120,.6)'); g.addColorStop(1, 'rgba(255,190,100,0)'); X.fillStyle = g; X.fillRect(x - .5 * s, -1.1 * s, s, s); X.restore(); flameAt(x, -.55 * s, .06 * s, x); }
function doorArch(z) { setLayer(z, 0); rect(-1.6, -3.6, 3.2, 3.6); X.fillStyle = col('#5a3a2a'); X.fill(); ink(3, PLUM); rect(-1.35, -3.35, 2.7, 3.35); X.fillStyle = col('#2a1e2a'); X.fill(); ink(2, PLUM);
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -1.6, .2, 0, -1.6, 2.2); g.addColorStop(0, 'rgba(255,190,110,.35)'); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(-2.2, -3.8, 4.4, 3.8); X.restore();
  for (let i = 0; i < 9; i++) { const x = -1.4 + i * .35; ell(x, -3.45 + Math.sin(i * 1.7) * .05, .14, .07); X.fillStyle = col(i % 2 ? '#2f6a3e' : '#3e7a46'); X.fill(); } }
function cycleIcons(t0, z) { // Kot -> Mistel -> Leim -> Drossel
  const cx = .3, cy = -2.75, R = .95; const pts = [0, 1, 2].map(i => [cx + Math.cos(-PI / 2 + i * 2 * PI / 3) * R, cy + Math.sin(-PI / 2 + i * 2 * PI / 3) * R]);
  const k = i => eob((T - t0 - i * .45) / .35);
  if (k(0) > 0) thrush(pts[0][0], pts[0][1], z, 1.3 * k(0), 1, { shock: T > t0 + 1.6 });
  if (k(1) > 0) mistBall(pts[1][0], pts[1][1], z, .7 * k(1), 12);
  if (k(2) > 0) { setLayer(z, 0); X.save(); X.translate(pts[2][0], pts[2][1]); X.scale(k(2), k(2)); rect(-.3, -.25, .6, .5); X.fillStyle = col('#c8d4a0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.font = '800 .12px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a1e'; X.fillText('LEIM', 0, .04); X.textAlign = 'left'; X.restore(); }
  for (let i = 0; i < 3; i++) { const a = pts[i], b = pts[(i + 1) % 3]; arrowPath(lerp(a[0], b[0], .25), lerp(a[1], b[1], .25), lerp(a[0], b[0], .75), lerp(a[1], b[1], .75), z, ramp(T, t0 + .3 + i * .45, .4), (i === 0 ? -.25 : .25)); } }
function arrowPath(x0, y0, x1, y1, z, k, bend = .3) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.14, .1]); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .045; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .09, .09); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
// cross-section of a branch with vessels + mistletoe sinker root
function section(t, tGrow, tTap, tFlow) { setLayer(-2.45, 0); const x0 = -.75, x1 = 1.9, yt = -3.0, yb = -1.4;
  rect(x0, yt, x1 - x0, yb - yt); X.fillStyle = col('#e8cfa0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(x0, yt, x1 - x0, .3); X.fillStyle = col('#6a5040', 0, 0); X.fill(); X.stroke(); rect(x0, yb - .3, x1 - x0, .3); X.fillStyle = col('#6a5040', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 9; i++) { X.beginPath(); X.moveTo(x0 + .1 + i * .37, yt + .05); X.lineTo(x0 + .25 + i * .37, yt + .25); X.strokeStyle = col('#4a3426', 0, 0); X.lineWidth = .02; X.stroke(); }
  const vs = [-2.4, -2.0]; for (const [j, vy] of vs.entries()) { rect(x0, vy - .08, x1 - x0, .16); X.fillStyle = col(j ? '#f0d070' : '#7ab8e8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    for (let i = 0; i < 12; i++) { const xx = x0 + ((i * .3 + T * .5) % (x1 - x0)); ell(xx, vy, .04, .03); X.fillStyle = j ? '#c89a2a' : '#2a6ab0'; X.fill(); } }
  X.save(); X.font = '800 .13px Poppins'; X.fillStyle = '#2a4a7a'; X.fillText('WASSER', x0 + .1, -2.5); X.fillStyle = '#7a5a1a'; X.fillText('NÄHRSALZE', x0 + .1, -1.86); X.restore();
  const sx = .6, g = ramp(t, tGrow, 1.4); // sinker root grows down
  if (g > 0) { X.beginPath(); X.moveTo(sx - .06, yt); X.lineTo(sx - .04, yt + g * 1.05); X.lineTo(sx + .04, yt + g * 1.05); X.lineTo(sx + .06, yt); X.closePath(); X.fillStyle = col('#9ab83a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    for (const sd of [-1, 1]) if (g > .6) { X.beginPath(); X.moveTo(sx, yt + .62); X.lineTo(sx + sd * .35 * ramp(t, tTap, .6), yt + .62 + .02); X.strokeStyle = col('#9ab83a', 0, 0); X.lineWidth = .05; X.stroke(); } }
  // drops flowing up the root
  if (T > tFlow) for (let i = 0; i < 6; i++) { const u = ((T - tFlow) * .9 + i / 6) % 1; ell(sx, lerp(-1.95, yt - .2, u), .035, .045); X.fillStyle = i % 2 ? '#c89a2a' : '#2a6ab0'; X.fill(); }
  // seed on top + sprout
  const sp = ramp(t, tGrow + .6, 2.0); ell(sx, yt - .06, .1, .07); X.fillStyle = '#f4f2d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(sx - .1 + i * .05, yt - .1); X.quadraticCurveTo(sx - .2 + i * .1, yt - .2 - Math.sin(T * 3 + i) * .03, sx - .25 + i * .12, yt - .02); X.strokeStyle = 'rgba(250,250,230,.8)'; X.lineWidth = .012; X.stroke(); }
  if (sp > 0) mistBall(sx, yt - .15 - .45 * sp, -2.44, .2 + .55 * sp + (T > tFlow ? .05 * Math.sin(T * 6) : 0), 0, { face: sp > .5 }); }

// ---------- worlds ----------
function orchard(o = {}) { sky(); ridge(4200, '#7a8aa8', -180, 160, 0.0012, 2.1, .5); ridge(1800, '#9aaac0', -50, 50, 0.0026, 5.3, .3);
  lawn(600, '#e6ecf2'); for (let i = 0; i < 14; i++) wTree(-160 + i * 25 + rnd(i) * 9, 240, 9 + rnd(i * 3) * 4, { snow: true, fog: .4, balls: [[.6, -3.2, .5, 0], [-.9, -2.9, .4, 0]] });
  lawn(140, '#e9eef4'); for (let i = 0; i < 9; i++) wTree(-48 + i * 12 + rnd(i * 2) * 4, 60, 2.6 + rnd(i) * .8, { snow: true, balls: [[.5, -3.0, .5, 0], [-.7, -2.6, .45, 0], [.1, -3.4, .35, 0]] });
  lawn(14, '#eef2f7', -60, 60); }
function grove() { sky(); ridge(1800, '#2a3a4a', -70, 60, 0.0026, 5.3, .3); lawn(600, '#2a3a2e');
  for (let i = 0; i < 12; i++) wTree(-60 + i * 11 + rnd(i) * 4, 50, 3 + rnd(i) * .8, { bark: '#3a3036', balls: [[.4, -3.0, .5, 0]] }); lawn(12, '#34463a', -60, 60);
  for (let i = 0; i < 7; i++) { const a = i / 7 * PI; setLayer(30, .2); rect(-14 + i * 4.5, -3.2 - rnd(i) * .8, 1.4, 3.4 + rnd(i) * .8); X.fillStyle = col('#7a7a86'); X.fill(); ink(2, PLUM); } }
function fjord() { sky(); ridge(4200, '#5a6a8a', -420, 300, 0.0012, 2.1, .4); ridge(2400, '#7a8aa8', -200, 160, 0.002, 4.1, .3);
  lawn(900, '#3a6aa0'); setLayer(800); for (let i = 0; i < 24; i++) { const x = -600 + i * 50 + Math.sin(T + i) * 3; rect(x, 2 + rnd(i) * 30, 18, .8); X.fillStyle = col('#ffd8a0'); X.fill(); }
  lawn(100, '#6a8a4a'); for (let i = 0; i < 10; i++) pine(60 + rnd(i) * 10, -30 + i * 6.5, 1.6 + rnd(i) * .6); lawn(12, '#7a9a52', -60, 60); }
function parlorM(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#7a3a3a'); X.fill();
  for (let x = -40; x < 40; x += 1.3) { rect(x, -16, .5, 14.6); X.fillStyle = col(o.wall2 || '#6a3232'); X.fill(); }
  rect(-40, -1.4, 80, 1.4); X.fillStyle = col('#4a3226'); X.fill(); ink(2, PLUM);
  if (!o.nowin) windowAt(-3.3, -1.6, 8, 1.6, 2.2, NIGHT > .3 ? '#1e2a5a' : '#bcd3ea');
  // garland
  setLayer(8, 0); X.beginPath(); for (let x = -8; x <= 8; x += .1) X.lineTo(x, -4.3 + Math.abs(Math.sin(x * .8)) * .5); X.strokeStyle = col('#2f6a3e'); X.lineWidth = .25; X.stroke();
  for (let i = 0; i < 12; i++) { const x = -7 + i * 1.3; ell(x, -4.0 + Math.abs(Math.sin(x * .8)) * .5, .1, .1); X.fillStyle = ['#ffd27a', '#ff7a7a', '#9ad0ff'][i % 3]; X.fill(); }
  floorBoards('#6a4630', '#523522'); }
function study() { parlorM({ wall: '#4a5a6a', wall2: '#425262' }); setLayer(7.9, 0);
  for (const sx of [-4.4, 4.4]) { rect(sx - 1.4, -6, 2.8, 6); X.fillStyle = col('#5a3a26'); X.fill(); ink(2.4, PLUM);
    for (let r = 0; r < 5; r++) for (let b = 0; b < 6; b++) { rect(sx - 1.3 + b * .44, -5.8 + r * 1.15, .38, .9); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#a8823a'][(b + r) % 4]); X.fill(); ink(1.2, PLUM); } } }
function sky2() { sky(); lawn(600, '#e6ecf2'); }
function farWorld(o = {}) {
  if (o.orchard) return orchard(o); if (o.grove) return grove(); if (o.fjord) return fjord(); if (o.study) return study(); if (o.village) return village(); if (o.sky) return sky2();
  return parlorM(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwy = B('why'), bb = B('birds'), bp = B('parasite'), bm = B('myth'), bk = B('kiss'), bg = B('glue'), bz = B('payoff');
  const tMz = w('Mistelzweig'), tDabei = w('Dabei'), tSchm = w('Schmarotzer'), tGepf = w('Gepflanzt'), tVk = w('Vogelkot'),
    tWeiss = w('Weißt'), tMistel1 = w('Mistel', bwy.s), tIm = w('Im', bwy.s), tMist = w('Mist'), tKot1 = w('Kot', bwy.s), tUnd1 = w('Und', bwy.s), tZuf = w('Zufall'),
    tDross1 = w('Drosseln', bb.s), tBeer1 = w('Beeren', bb.s), tDie1 = w('Die', bb.s), tKleb = w('klebrigem'), tSchleim = w('Schleim'), tKurz = w('Kurz'), tKot2 = w('Kot', bb.s), tAst = w('Ast'), tOder = w('Oder'), tSchn = w('Schnabel'), tRinde1 = w('Rinde', bb.s),
    tDort = w('Dort'), tKlebt = w('klebt'), tBohrt = w('bohrt'), tZapft = w('zapft'), tWasser = w('Wasser'), tWirt = w('Wirt'), tBei = w('Bei'), tBef = w('Befall'), tApf = w('Apfelbäume'),
    tHeilig = w('heilig'), tDru = w('Druiden'), tSich = w('Sicheln'), tIn1 = w('In', bm.s), tBald = w('Balder'), tPfeil = w('Mistelpfeil'), tIn2 = w('In', tPfeil), tFrigg = w('Frigg'), tLiebe = w('Liebe', bm.s),
    tKuss1 = w('Kuss', bk.s), t1784 = w('1784'), tEin = w('Ein', t1784), t1820 = w('1820'), tRegel = w('Regel'), tFuer = w('Für', bk.s), tBeere = w('Beere', bk.s), tSind = w('Sind'), tSchluss = w('Schluss'),
    tDross2 = w('Drossel', bg.s), tAus = w('Aus', bg.s), tLeim = w('Vogelleim'), tDamit = w('Damit'), tDross3 = w('Drosseln', bg.s),
    tErasm = w('Erasmus'), tSpr = w('Sprichwort'), tDie2 = w('Die', tSpr), tKackt = w('kackt'), tUngl = w('Unglück'), tDas2 = w('Das', tUngl), tSymb = w('Symbol'), tSchm2 = w('Schmarotzer', tUngl), tVk2 = w('Vogelkot', tUngl), tBeim = w('Beim'), tOben = w('oben');
  KICKS = [{ t: tMz, a: 6 }, { t: tSchm, a: 11 }, { t: tVk, a: 10 }, { t: tMist, a: 11 }, { t: tZuf, a: 7 }, { t: tDross1, a: 6 }, { t: tKleb, a: 8 }, { t: tKot2 + .55, a: 10 }, { t: tSchn, a: 6 },
    { t: tBohrt, a: 7 }, { t: tZapft, a: 9 }, { t: tWirt, a: 7 }, { t: tBef, a: 10 }, { t: tHeilig, a: 7 }, { t: tSich, a: 7 }, { t: tPfeil + .3, a: 13 }, { t: tLiebe, a: 7 },
    { t: t1784, a: 7 }, { t: t1820, a: 7 }, { t: tBeere, a: 6 }, { t: tSchluss, a: 11 }, { t: tLeim, a: 8 }, { t: tDross3, a: 12 }, { t: tKackt, a: 10 }, { t: tSchm2, a: 9 }, { t: tOben + .5, a: 14 }];
  TREMORS = [{ a: tPfeil, b: tPfeil + 1.0, amp: 3.5 }, { a: tBef - .1, b: tBef + .8, amp: 2 }, { a: tDross3 - .1, b: tDross3 + .9, amp: 2.4 }];
  DANGER = [tSchm, tPfeil + .3, tDross3];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const pickT = [tKuss1, tBeere, tSind].map(x => x); // berries disappear
  SHOTS = [
    // H1 couple kisses under the mistletoe
    { s: 0, e: tDabei - .05, light: () => ({ gold: .3, night: .35 }), cam: C(0, tDabei, -10.4, -9.4, -2),
      draw: t => { bgPass({}); doorArch(-2.7); mistBall(0, -2.6, -2.5, .95, 14, { str: 2.0, ribbon: true });
        person(man({ x: -.34, z: -2.6, face: 1, lean: t > .6 ? 7 : 0, expr: 'smile' })); person(woman({ x: .34, z: -2.6, face: -1, lean: t > .6 ? 7 : 0, expr: 'smile' }));
        hearts(0, -1.9, -2.3, .6, 5, .2);
        if (t > tMz - .1) label(0, -4.8, -2.2, tMz, 'KUSS UNTER DEM MISTELZWEIG', .26, '#ffffff'); } },
    // H2 a parasite above them
    { s: tDabei - .05, e: tGepf - .05, light: () => ({ gold: .2, night: .45 }), cam: t => keys(t, [{ t: tDabei, x: 0, y: -2.2, z: -9.4, hy: 250, roll: 2 }, { t: tGepf, x: 0, y: -2.4, z: -8.6, hy: 250, roll: 4 }]),
      draw: t => { bgPass({}); doorArch(-2.7); mistBall(0, -2.6, -2.5, .95, 14, { str: 2.0, ribbon: true, face: t > tSchm, glow: t > tSchm ? .4 : 0 });
        person(man({ x: -.38, z: -2.6, face: 1, pose: t > tSchm ? 'shock' : 'idle', expr: t > tSchm ? 'shock' : 'smile' })); person(woman({ x: .38, z: -2.6, face: -1, pose: t > tSchm ? 'shock' : 'idle', expr: t > tSchm ? 'shock' : 'smile' }));
        if (t > tDabei) label(0, -4.5, -2.2, tDabei, 'ÜBER IHNEN HÄNGT…', .26, '#ffffff');
        if (t > tSchm - .1) stampText(0, -3.85, -2.15, tSchm, 'EIN SCHMAROTZER!', .3, '#9ae04a'); } },
    // H3 planted with bird droppings
    { s: tGepf - .05, e: bwy.s, light: () => ({ gold: .25 }), cam: C(tGepf, bwy.s, -10.6, -9.8, -2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.2, { snow: true }); const fx = lerp(-2.4, 1.4, ramp(t, tGepf - .1, 1.2));
        thrush(fx, -4.0 + Math.sin(t * 6) * .05, -2.45, 1.4, 1, { fly: true });
        dropping(.2, -3.95, branchY(.2, -3.2) - .02, -2.44, tGepf + .25, .45, 1.4);
        person(kid({ x: -.9, z: -2.6, face: 1, pose: t > tVk ? 'shock' : 'point', expr: t > tVk ? 'shock' : 'grin' }));
        if (t > tGepf - .1) label(0, -4.85, -2.2, tGepf, 'GEPFLANZT MIT…', .32, '#ffffff');
        if (t > tVk - .1) stampText(.3, -2.3, -2.15, tVk, 'VOGELKOT!', .48, '#ffe14d'); } },
    // W1 why is it called "Mistel"?
    { s: bwy.s, e: tIm - .05, light: () => ({ gold: .2 }), cam: C(bwy.s, tIm, -10.6, -9.8, 2),
      draw: t => { bgPass({ orchard: true }); mistBall(.85, -2.6, -2.5, .8, 14);
        person(kid({ x: -.6, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(-.6, -2.05, -2.2, tWeiss + .2, 3, .3);
        if (t > tWeiss - .1) label(0, -4.8, -2.2, tWeiss, 'WARUM HEISST SIE', .3, '#ffffff');
        if (t > tMistel1 - .1) stampText(0, -3.95, -2.15, tMistel1, 'MISTEL?', .56, '#9ae04a'); } },
    // W2 "Mist" = dung
    { s: tIm - .05, e: tUnd1 - .05, light: () => ({ gold: .1 }), cam: C(tIm, tUnd1, -10.6, -9.8, -2),
      draw: t => { bgPass({ study: true }); const hi = t > tMist - .05;
        bigText(0, -3.9, -2.3, tIm, [['MIST', hi ? '#ffe14d' : '#ffffff'], ['EL', hi ? 'rgba(255,255,255,.45)' : '#ffffff']], .95);
        if (hi) { setLayer(-2.3, 0); X.save(); X.lineWidth = .06; X.strokeStyle = '#ff5a4a'; X.strokeRect(-1.4, -4.75, 1.9, 1.15); X.restore(); }
        person(kid({ x: -.5, z: -2.6, face: 1, pose: t > tKot1 ? 'shock' : 'point', expr: t > tKot1 ? 'shock' : 'grin' }));
        if (t > tKot1 - .1) { stampText(.75, -2.5, -2.15, tKot1, '= KOT', .46, '#ffe14d'); dropping(.85, -1.7, -1.7, -2.4, tKot1 - .7, .01, 2.2); }
        if (t > tIm) label(0, -5.0, -2.2, tIm, 'IM NAMEN STECKT WOHL…', .24, '#ffffff'); } },
    // W3 no coincidence
    { s: tUnd1 - .05, e: bb.s, light: () => ({ gold: .3 }), cam: C(tUnd1, bb.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.3, { snow: true }); mistBall(1.0, branchY(1.0, -3.3) + .35, -2.48, .7, 14); thrush(-.3, branchY(-.3, -3.3) - .2, -2.45, 1.5, 1, { berry: true });
        person(kid({ x: -.8, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        if (t > tZuf - .1) stampText(0, -4.6, -2.15, tZuf, 'KEIN ZUFALL!', .5, '#ffe14d'); } },
    // B1 thrushes eat the white berries
    { s: bb.s, e: tDie1 - .05, light: () => ({ gold: .35 }), cam: C(bb.s, tDie1, -10.4, -9.4, -2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.3, { snow: true }); mistBall(.6, branchY(.6, -3.3) + .4, -2.48, .9, 14 - ramp(t, tBeer1, 1.2) * 4);
        const peck = Math.max(0, Math.sin(T * 9)) * .5; thrush(.05, branchY(.05, -3.3) - .2, -2.45, 1.5, 1, { headRot: peck, berry: peck < .2 });
        thrush(1.35, branchY(1.35, -3.3) - .2, -2.45, 1.3, -1, { headRot: Math.max(0, Math.sin(T * 8 + 1)) * .5 });
        person(man({ x: -1.15, z: -2.6, face: 1, hat: 'wool', c: '#5a6a8a', pose: 'hold', item: 'camera', expr: 'grin' }));
        if (t > tDross1 - .1) label(0, -4.85, -2.2, tDross1, 'DROSSELN', .5, '#ffffff');
        if (t > tBeer1 - .1) label(0, -4.25, -2.2, tBeer1, 'FRESSEN WEISSE BEEREN', .3, '#ffe14d'); } },
    // B2 sticky slime
    { s: tDie1 - .05, e: tKurz - .05, light: () => ({ gold: .1 }), cam: C(tDie1, tKurz, -10.4, -9.6, 2),
      draw: t => { bgPass({ study: true }); setLayer(-2.45, 0); const bx = .75, by = -2.6;
        ell(bx, by, .85, .85); X.fillStyle = 'rgba(250,250,240,.9)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
        ell(bx, by + .05, .32, .22); X.fillStyle = '#8aa83a'; X.fill(); X.stroke(); ell(bx - .25, by - .45, .14, .09, -.5); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill();
        const st = ramp(t, tKleb, .9); for (let i = 0; i < 7; i++) { const a = PI * .25 + i * .1; X.beginPath(); X.moveTo(bx + .6, by + .4); X.quadraticCurveTo(bx + .9 + st * .4, by + .7 + i * .05 + Math.sin(T * 4 + i) * .05, bx + .9 + st * 1.0, by + 1.0 + i * .03); X.strokeStyle = 'rgba(250,250,230,.9)'; X.lineWidth = .025; X.stroke(); }
        person(kid({ x: -.95, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: t > tKleb ? 'shock' : 'neutral' }));
        if (t > tDie1) label(0, -4.85, -2.2, tDie1, 'SAMEN IN SCHLEIM', .36, '#ffffff');
        if (t > tKleb - .1) stampText(0, -4.15, -2.15, tKleb, 'EXTREM KLEBRIG!', .4, '#9ae04a'); } },
    // B3 out with the droppings onto a branch
    { s: tKurz - .05, e: tOder - .05, light: () => ({ gold: .3 }), cam: C(tKurz, tOder, -10.6, -9.8, -2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.1, { snow: true }); const fx = lerp(-2.6, 1.8, ramp(t, tKurz - .1, 1.8));
        thrush(fx, -4.1, -2.45, 1.4, 1, { fly: true }); dropping(.3, -4.0, branchY(.3, -3.1) - .03, -2.44, tKot2 - .1, .55, 1.6);
        person(man({ x: -1.1, z: -2.6, face: 1, hat: 'wool', c: '#5a6a8a', pose: t > tKot2 + .5 ? 'shock' : 'hold', item: t > tKot2 + .5 ? null : 'camera', expr: t > tKot2 + .5 ? 'shock' : 'grin' }));
        if (t > tKot2 + .4) stampText(.4, -2.3, -2.15, tKot2 + .45, 'PLATSCH!', .46, '#ffffff');
        if (t > tAst - .1) label(0, -4.85, -2.2, tAst, 'SAMEN AUF DEM AST', .34, '#ffe14d'); } },
    // B4 or the bird wipes its beak on the bark
    { s: tOder - .05, e: bp.s, light: () => ({ gold: .35 }), cam: C(tOder, bp.s, -10.0, -9.2, 2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.2, { snow: true }); const wipe = t > tSchn - .3 ? Math.sin(T * 10) * .35 : 0;
        thrush(.35, branchY(.35, -3.2) - .2, -2.45, 1.8, 1, { headRot: .5 + wipe * .6 });
        if (t > tRinde1 - .2) { setLayer(-2.44, 0); for (const [sx, sd] of [[.72, 0], [.9, .3]]) if (t > tRinde1 - .2 + sd) { ell(sx, branchY(sx, -3.2) - .04, .06, .04); X.fillStyle = '#f4f2d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); } }
        person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        if (t > tSchn - .1) label(0, -4.85, -2.2, tSchn, 'SCHNABEL AN DER RINDE', .3, '#ffffff');
        if (t > tRinde1 - .1) stampText(0, -4.2, -2.15, tRinde1, 'ABGESTREIFT!', .4, '#ffe14d'); } },
    // P1 sticks, drills, taps the conduits
    { s: bp.s, e: tWasser - .05, light: () => ({ gold: .1 }), cam: C(bp.s, tWasser, -10.6, -9.8, -2),
      draw: t => { bgPass({ sky: true }); section(t, tBohrt - .1, tZapft, 99);
        person(kid({ x: -1.45, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: t > tZapft ? 'shock' : 'neutral' }));
        if (t > tKlebt - .1) label(0, -4.85, -2.2, tKlebt, t > tBohrt - .1 ? (t > tZapft - .1 ? 'ZAPFT DIE LEITUNGEN AN!' : 'BOHRT SICH DURCH DIE RINDE') : 'KLEBT FEST', .3, t > tZapft - .1 ? '#ffe14d' : '#ffffff'); } },
    // P2 water and nutrients from the host
    { s: tWasser - .05, e: tBei - .05, light: () => ({ gold: .1 }), cam: C(tWasser, tBei, -10.2, -9.4, 2),
      draw: t => { bgPass({ sky: true }); section(t, tWasser - 3, tWasser - 3, tWasser);
        person(kid({ x: -1.45, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        if (t > tWasser - .1) label(0, -4.85, -2.2, tWasser, 'WASSER + NÄHRSALZE', .32, '#9ad0ff');
        if (t > tWirt - .1) stampText(0, -4.2, -2.15, tWirt, 'VOM WIRT!', .46, '#9ae04a'); } },
    // P3 heavily infested apple trees ail
    { s: tBei - .05, e: bm.s, light: () => ({ gold: .2 }), cam: C(tBei, bm.s, -11.4, -10.4, -2),
      draw: t => { bgPass({ orchard: true }); wTree(.6, -2.5, .95, { snow: true, balls: [[.6, -3.0, .5, 6], [-.6, -2.6, .45, 6], [.1, -3.5, .4, 6], [-.25, -3.1, .38, 6], [.8, -2.45, .35, 6], [-.8, -3.4, .35, 6]], apples: [[.3, -2.2], [-.4, -2.0]] });
        person(farmer({ x: -1.1, z: -2.6, face: 1, pose: t > tBef ? 'shock' : 'point', expr: t > tBef ? 'shock' : 'worried' }));
        if (t > tBef - .1) stampText(0, -4.85, -2.15, tBef, 'STARKER BEFALL!', .36, '#ff5a4a');
        if (t > tApf - .1) label(.4, -4.15, -2.2, tApf, 'DER APFELBAUM KÜMMERT', .26, '#ffffff'); } },
    // M1 still: holy plant
    { s: bm.s, e: tDru - .05, light: () => ({ gold: .5, night: .3 }), cam: C(bm.s, tDru, -10.6, -9.6, 2),
      draw: t => { bgPass({ grove: true }); mistBall(.6, -2.7, -2.5, 1.0, 14, { glow: .5 + .3 * Math.sin(T * 3) });
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'shock', expr: 'shock' }));
        if (t > tHeilig - .1) { stampText(0, -4.6, -2.15, tHeilig, 'HEILIG!', .6, '#ffe14d'); sparkle(.6, -2.7, -2.2, tHeilig, .9, 8); } } },
    // M2 druids with golden sickles
    { s: tDru - .05, e: tIn1 - .05, light: () => ({ night: .75 }), cam: C(tDru, tIn1, -11.2, -10.2, -2),
      draw: t => { bgPass({ grove: true }); moonDisc(-1.3, -4.4, -2.7, .35); wTree(.95, -2.55, .85, { bark: '#4a3a3a' }); const cut = t > tSich + .1;
        mistBall(.95 + .1, cut ? lerp(-2.95, -1.25, clamp((t - tSich - .1) / .6, 0, 1) ** 2) : -2.95, -2.5, .5, 14);
        person(druid({ x: .2, z: -2.6, face: 1, pose: 'up', item: 'sickle', expr: 'neutral' }));
        person(druid({ x: 1.35, z: -2.62, face: -1, seed: 81, h: 1.7, pose: 'hold2', item: 'cloth', expr: cut ? 'grin' : 'neutral' }));
        if (t > tDru - .1) label(0, -4.85, -2.2, tDru, 'DRUIDEN', .5, '#ffffff');
        if (t > tSich - .3) { stampText(0, -4.15, -2.15, tSich - .3, 'GOLDENE SICHELN', .38, '#ffe14d'); sparkle(.55, -2.8, -2.2, tSich, .5, 6); } } },
    // M3 Balder killed by a mistletoe arrow
    { s: tIn1 - .05, e: tIn2 - .05, light: () => ({ gold: .55 }), cam: C(tIn1, tIn2, -10.8, -9.8, 2),
      draw: t => { bgPass({ fjord: true }); const hit = t > tPfeil + .3;
        person(balder({ x: .55, z: -2.6, face: -1, pose: hit ? 'shock' : 'cheer', expr: hit ? 'shock' : 'grin', lean: hit ? -lerp(0, 75, clamp((t - tPfeil - .3) / .5, 0, 1)) : 0 }));
        arrowFly(-2.6, .4, -1.3, -2.5, tPfeil - .25, .55); if (hit) { sparkle(.5, -1.3, -2.2, tPfeil + .3, .8, 8); }
        if (t > tIn1) label(0, -4.85, -2.2, tIn1, 'NORDISCHE SAGE: GOTT BALDER', .26, '#ffffff');
        if (t > tPfeil - .1) stampText(0, -4.15, -2.15, tPfeil, 'MISTELPFEIL!', .46, '#9ae04a'); } },
    // M4 Frigg declares it a sign of love
    { s: tIn2 - .05, e: bk.s, light: () => ({ gold: .5 }), cam: C(tIn2, bk.s, -10.6, -9.6, -2),
      draw: t => { bgPass({ fjord: true }); mistBall(.75, -2.55, -2.5, .85, 14, { glow: t > tLiebe ? .6 : .2 });
        person(frigg({ x: -.55, z: -2.6, face: 1, pose: t > tLiebe ? 'point' : 'idle', expr: t > tLiebe ? 'smile' : 'worried' }));
        if (t > tLiebe - .1) { hearts(.75, -2.6, -2.3, tLiebe, 6, .22); }
        if (t > tIn2) label(0, -4.85, -2.2, tIn2, 'IN EINER VERSION:', .3, '#ffffff');
        if (t > tFrigg - .1) label(0, -4.3, -2.2, tFrigg, 'MUTTER FRIGG', .36, '#ffe14d');
        if (t > tLiebe - .2) stampText(0, -3.65, -2.15, tLiebe - .2, 'ZEICHEN DER LIEBE', .34, '#ff8aa8'); } },
    // K1 an English poem 1784
    { s: bk.s, e: tEin - .05, light: () => ({ gold: .4, night: .3 }), cam: C(bk.s, tEin, -10.6, -9.6, 2),
      draw: t => { bgPass({ study: true }); desk(.6, -2.5, 1.8); candle(1.2, -2.5, .8);
        person(poet({ x: -.55, z: -2.6, face: 1, pose: 'hold', item: 'quill', expr: 'grin' }));
        scrollSheet(.55, -2.45, -2.4, .9, eob((t - tKuss1) / .4), ['„…KISS BENEATH', 'THE MISTLETOE“'], { title: 'ENGLISCHES GEDICHT', lines: 4, fs: .15, y0: -.25 });
        if (t > tKuss1 - .1) label(0, -4.85, -2.2, tKuss1, 'DER KUSS TAUCHT AUF:', .3, '#ffffff');
        if (t > t1784 - .1) stampText(0, -4.15, -2.15, t1784, '1784', .6, '#ffe14d'); } },
    // K2 a writer notes the rule 1820
    { s: tEin - .05, e: tFuer - .05, light: () => ({ gold: .3 }), cam: C(tEin, tFuer, -10.6, -9.6, -2),
      draw: t => { bgPass({ study: true }); desk(.7, -2.5, 1.8);
        person(writer({ x: -.5, z: -2.6, face: 1, pose: 'hold', item: 'book', expr: t > tRegel ? 'grin' : 'neutral' }));
        scrollSheet(.75, -2.5, -2.4, .85, eob((t - tRegel + .2) / .35), ['DIE REGEL'], { title: 'NOTIZ · 1820', lines: 4, fs: .2, y0: -.22 });
        if (t > t1820 - .1) label(0, -4.85, -2.2, t1820, '1820', .6, '#ffffff');
        if (t > tRegel - .1) stampText(0, -4.15, -2.15, tRegel, 'DIE REGEL:', .44, '#ffe14d'); } },
    // K3 one kiss = one berry picked
    { s: tFuer - .05, e: tSind - .05, light: () => ({ gold: .3, night: .3 }), cam: C(tFuer, tSind, -10.4, -9.6, 2),
      draw: t => { bgPass({}); doorArch(-2.7); const nb = 5 - (t > tKuss1 ? 0 : 0) - [tFuer + .3, tBeere, tBeere + .45].filter(x => t > x).length;
        mistBall(0, -2.65, -2.5, .95, nb, { str: 2.0, ribbon: true });
        const kissing = Math.sin((t - tFuer) * 4) > 0; person(man({ x: -.34, z: -2.6, face: 1, lean: kissing ? 7 : 0, pose: kissing ? 'idle' : 'up', expr: 'grin' }));
        person(woman({ x: .34, z: -2.6, face: -1, lean: kissing ? 7 : 0, expr: 'smile' })); if (kissing) heartAt(0, -2.0, -2.3, .25, 1);
        if (t > tFuer - .1) stampText(0, -4.6, -2.15, tFuer, '1 KUSS = 1 BEERE', .4, '#ffffff');
        label(1.3, -3.7, -2.2, tFuer, `BEEREN: ${nb}`, .26, '#ffe14d'); } },
    // K4 all gone – game over
    { s: tSind - .05, e: bg.s, light: () => ({ gold: .2, night: .4 }), cam: C(tSind, bg.s, -10.0, -9.2, -2),
      draw: t => { bgPass({}); doorArch(-2.7); mistBall(0, -2.65, -2.5, .95, 0, { str: 2.0, ribbon: true });
        person(man({ x: -.42, z: -2.6, face: 1, lean: t > tSchluss ? 0 : 8, expr: t > tSchluss ? 'shock' : 'grin' })); person(woman({ x: .42, z: -2.6, face: -1, pose: t > tSchluss ? 'push' : 'idle', expr: t > tSchluss ? 'grin' : 'smile' }));
        label(1.3, -3.7, -2.2, tSind, 'BEEREN: 0', .26, '#ff8a8a');
        if (t > tSchluss - .1) stampText(0, -4.5, -2.15, tSchluss, 'SCHLUSS!', .6, '#ff5a4a'); } },
    // G1 and the thrush?
    { s: bg.s, e: tAus - .05, light: () => ({ gold: .3 }), cam: C(bg.s, tAus, -10.0, -9.2, 2),
      draw: t => { bgPass({ orchard: true }); bigBranch(-2.5, -3.2, { snow: true }); thrush(.4, branchY(.4, -3.2) - .2, -2.45, 2.0, -1, { headRot: Math.sin(T * 3) * .15 });
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(.4, -4.0, -2.2, tDross2, 3, .3);
        if (t > tDross2 - .1) label(0, -4.85, -2.2, tDross2, 'UND DIE DROSSEL?', .4, '#ffffff'); } },
    // G2 people made birdlime from the berries
    { s: tAus - .05, e: tDamit - .05, light: () => ({ gold: .25 }), cam: C(tAus, tDamit, -10.4, -9.6, -2),
      draw: t => { bgPass({ village: true }); pot(.6, -2.5, 1, t); mistBall(1.55, -1.0, -2.45, .45, 6);
        person(catcher({ x: -.55, z: -2.6, face: 1, pose: 'spoon', expr: 'grin' }));
        if (t > tAus) label(0, -4.85, -2.2, tAus, 'AUS DEN KLEBRIGEN BEEREN:', .26, '#ffffff');
        if (t > tLeim - .1) stampText(0, -4.15, -2.15, tLeim, 'VOGELLEIM', .52, '#c8e47a'); } },
    // G3 used to catch... thrushes
    { s: tDamit - .05, e: bz.s, light: () => ({ gold: .3 }), cam: C(tDamit, bz.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ village: true }); const land = ramp(t, tDamit, .9);
        person(catcher({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'rod', expr: t > tDross3 ? 'grin' : 'neutral' }));
        const stuck = land >= 1; thrush(lerp(1.8, .3, land), lerp(-4.2, -2.45, land), -2.45, 1.3, -1, { fly: !stuck, flap: stuck ? Math.sin(T * 30) * .8 : 0, shock: stuck });
        if (t > tDamit) label(0, -4.85, -2.2, tDamit, 'DAMIT FINGEN SIE…', .34, '#ffffff');
        if (t > tDross3 - .1) stampText(0, -4.15, -2.15, tDross3, 'DROSSELN!', .58, '#ff5a4a'); } },
    // Z1 Erasmus collected a proverb
    { s: bz.s, e: tDie2 - .05, light: () => ({ gold: .4, night: .2 }), cam: C(bz.s, tDie2, -10.6, -9.6, -2),
      draw: t => { bgPass({ study: true }); desk(.6, -2.5, 1.8); candle(1.35, -2.5, .8);
        scrollSheet(.6, -2.55, -2.4, .95, eob((t - bz.s - .2) / .4), ['TURDUS MALUM', 'SIBI IPSE CACAT'], { title: 'SPRICHWORT-SAMMLUNG', lines: 3, fs: .15, hc: '#7a2a2a' });
        person(kid({ x: -.85, z: -2.6, face: 1, pose: 'hold', item: 'book', expr: 'neutral' }));
        if (t > tErasm - .1) label(0, -4.85, -2.2, tErasm, 'ERASMUS VON ROTTERDAM', .3, '#ffffff');
        if (t > tSpr - .1) label(0, -4.3, -2.2, tSpr, 'SAMMELT EIN SPRICHWORT', .28, '#ffe14d'); } },
    // Z2 the thrush poops its own misfortune – cycle
    { s: tDie2 - .05, e: tDas2 - .05, light: () => ({ gold: .3 }), cam: C(tDie2, tDas2, -10.8, -10.0, 2),
      draw: t => { bgPass({ orchard: true }); cycleIcons(tDie2 + .1, -2.4);
        person(kid({ x: -1.35, z: -2.6, face: 1, pose: t > tUngl ? 'shock' : 'point', expr: t > tUngl ? 'shock' : 'grin' }));
        if (t > tKackt - .1) label(0, -4.85, -2.2, tKackt, '„DIE DROSSEL KACKT SICH', .26, '#ffffff');
        if (t > tUngl - .1) stampText(0, -4.25, -2.15, tUngl, 'IHR EIGENES UNGLÜCK“', .3, '#ffe14d'); } },
    // Z3 symbol of love = parasite from droppings
    { s: tDas2 - .05, e: tBeim - .05, light: () => ({ gold: .3, night: .35 }), cam: C(tDas2, tBeim, -10.4, -9.6, -2),
      draw: t => { bgPass({}); doorArch(-2.7); mistBall(0, -2.6, -2.5, .95, 14, { str: 2.0, ribbon: true, face: t > tSchm2 });
        person(man({ x: -.34, z: -2.6, face: 1, lean: 7, expr: 'smile' })); person(woman({ x: .34, z: -2.6, face: -1, lean: 7, expr: 'smile' })); hearts(0, -1.9, -2.3, tDas2, 4, .2);
        if (t > tSymb - .1) label(0, -4.85, -2.2, tSymb, 'SYMBOL DER LIEBE =', .34, '#ff8aa8');
        if (t > tSchm2 - .1) stampText(0, -4.15, -2.15, tSchm2, 'SCHMAROTZER AUS KOT', .32, '#9ae04a'); } },
    // Z4 don't look up while kissing
    { s: tBeim - .05, e: bz.e, light: () => ({ gold: .3, night: .35 }), cam: t => keys(t, [{ t: tBeim, x: 0, y: -1.8, z: -10.0, hy: 250, roll: -2 }, { t: tOben + .5, x: 0, y: -1.9, z: -9.2, hy: 250, roll: 2 }, { t: bz.e, x: 0, y: -1.9, z: -9.0, hy: 250, roll: 3 }]),
      draw: t => { bgPass({}); doorArch(-2.7); mistBall(0, -2.6, -2.5, .95, 14, { str: 2.0, ribbon: true }); thrush(.15, -2.95, -2.49, 1.1, -1, {});
        const look = t > tOben - .2; const splat = tOben + .25;
        person(man({ x: -.36, z: -2.6, face: 1, lean: look ? -6 : 7, expr: t > splat + .4 ? 'shock' : (look ? 'neutral' : 'smile') })); person(woman({ x: .36, z: -2.6, face: -1, lean: 7, expr: t > splat + .4 ? 'grin' : 'smile' }));
        dropping(-.28, -2.75, -1.62, -2.3, splat, .4, 1.3);
        if (t > tBeim - .1) label(0, -4.85, -2.2, tBeim, 'BEIM KÜSSEN LIEBER', .34, '#ffffff');
        if (t > tOben - .1) stampText(0, -4.15, -2.15, tOben, 'NICHT NACH OBEN SCHAUEN!', .28, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
