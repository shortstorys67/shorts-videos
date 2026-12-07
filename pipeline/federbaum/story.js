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
// Der erste künstliche Weihnachtsbaum: Gänsefedern gegen Waldverwüstung – und die Bürstenmaschine
// ---------- hats / items ----------
let HATC = '#5a4a3a';
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .14 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(HATC, 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(f * .36 * hw, top + .14 * HH, .3 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col(HATC, .4, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'ranger') {
    rect(-.62 * hw, top + .1 * HH, 1.24 * hw, .07 * HH); X.fillStyle = col('#3a5a32', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .12 * HH); X.lineTo(-.28 * hw, top - .24 * HH); X.quadraticCurveTo(0, top - .32 * HH, .28 * hw, top - .24 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#4a6a3a', 0, 0); X.fill(); X.stroke();
    rect(-.35 * hw, top + .02 * HH, .7 * hw, .07 * HH); X.fillStyle = '#6a3a22'; X.fill();
    X.beginPath(); X.moveTo(.3 * hw, top + .04 * HH); X.quadraticCurveTo(.55 * hw, top - .3 * HH, .42 * hw, top - .5 * HH); X.strokeStyle = col('#e8e0d0', 0, 0); X.lineWidth = .05 * hw; X.stroke();
    X.beginPath(); X.ellipse(-.38 * hw, hy + .1 * HH, .14 * hw, .3 * HH, .2, 0, 2 * PI); X.fillStyle = col('#c89a5a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
    X.restore(); return; }
  if (t === 'beret') { // 16th-century council flat cap with feather
    X.beginPath(); X.ellipse(0, top + .1 * HH, .6 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1e1a26', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.3 * hw, top + .02 * HH); X.quadraticCurveTo(.7 * hw, top - .3 * HH, .5 * hw, top - .55 * HH); X.strokeStyle = col('#f2f0ea', 0, 0); X.lineWidth = .07 * hw; X.stroke();
    X.restore(); return; }
  if (t === 'bonnet') { // 19th-century woman
    X.beginPath(); X.ellipse(0, top + .22 * HH, .56 * hw, .46 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#e8dcc4', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.42 * hw, top + .3 * HH); X.quadraticCurveTo(.5 * hw, hy + .45 * HH, .25 * hw, hy + .55 * HH); X.strokeStyle = col('#c8382e', 0, 0); X.lineWidth = .05 * hw; X.stroke();
    X.restore(); return; }
  if (t === 'mech') { // mechanic cap
    X.beginPath(); X.ellipse(0, top + .14 * HH, .47 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(f * .42 * hw, top + .14 * HH, .32 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _person = person;
person = function (p) { HATC = p.hc || '#5a4a3a'; _person(p); };
function miniTree(x, y, s, c = ['#1d4e36', '#256244', '#2d7250']) { // drawn in local coords (no setLayer)
  rect(x - .04 * s, y - .12 * s, .08 * s, .14 * s); X.fillStyle = col('#5a3a22', 0, 0); X.fill();
  for (let k = 0; k < 3; k++) { const w = (.5 - k * .13) * s, yb = y - .1 * s - k * .26 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - .42 * s); X.lineTo(x + w / 2, yb); X.closePath();
    X.fillStyle = col(c[k], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
}
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'tree') { miniTree(r[0] + .15, r[1] + .35, 1.5); return; }
  if (t === 'axe') { X.beginPath(); X.moveTo(r[0], r[1] + .15); X.lineTo(r[0] + .05, r[1] - .6); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(r[0] + .03, r[1] - .62); X.lineTo(r[0] + .26, r[1] - .7); X.lineTo(r[0] + .24, r[1] - .44); X.lineTo(r[0] + .04, r[1] - .48); X.closePath(); X.fillStyle = '#a8adb8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); return; }
  if (t === 'scroll') { rect(r[0] - .05, r[1] - .5, .42, .56); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(r[0] + .02, r[1] - .4 + i * .11); X.lineTo(r[0] + .3, r[1] - .4 + i * .11); } X.strokeStyle = col('#8a6a4a', 0, 0); X.lineWidth = .02; X.stroke(); return; }
  if (t === 'feather') { X.save(); X.translate(r[0], r[1] - .1); X.rotate(-.5); ell(0, -.12, .06, .2); X.fillStyle = col(p.fc || '#f4f2ea', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    X.beginPath(); X.moveTo(0, .1); X.lineTo(0, -.3); X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'letter') { rect(r[0] - .05, r[1] - .34, .44, .32); X.fillStyle = col('#f4f2ea', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(r[0] - .05, r[1] - .34); X.lineTo(r[0] + .17, r[1] - .16); X.lineTo(r[0] + .39, r[1] - .34); X.stroke(); return; }
  if (t === 'wrench') { X.beginPath(); X.moveTo(r[0], r[1] + .1); X.lineTo(r[0] + .1, r[1] - .45); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#a8adb8'; X.lineWidth = .055; X.stroke();
    ell(r[0] + .11, r[1] - .5, .09, .09); X.fillStyle = '#a8adb8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); return; }
  if (t === 'phone') { rect(r[0] - .02, r[1] - .32, .2, .36); X.fillStyle = '#26222e'; X.fill(); X.stroke(); rect(r[0] + .01, r[1] - .29, .14, .27); X.fillStyle = '#7ad0ff'; X.fill(); return; }
  return _item(t, hands, h, p);
};
const official = (o) => Object.assign({ c: '#8a2a3a', hat: 'beret', belt: '#f0c030', shoe: '#1e1a20', seed: 61, h: 1.74, expr: 'neutral', must: '#4a3020' }, o);
const cutter = (o) => Object.assign({ c: '#7a5a3a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e16', seed: 62, h: 1.7, expr: 'grin' }, o);
const forester = (o) => Object.assign({ c: '#4a7a42', hat: 'ranger', belt: '#6a3a22', shoe: '#3a2a1e', seed: 55, h: 1.7, expr: 'worried' }, o);
const mother = (o) => Object.assign({ c: '#6a3a5a', hat: 'bonnet', belt: '#f2ead8', shoe: '#2a1e16', seed: 63, h: 1.64, expr: 'smile' }, o);
const oldkid = (o) => Object.assign({ kid: true, h: 1.22, c: '#3a6a8a', hat: 'flatcap', hc: '#5a4a3a', belt: null, shoe: '#4a2a1e', seed: 64, expr: 'grin' }, o);
const emigrant = (o) => Object.assign({ c: '#5a4a6a', hat: 'flatcap', hc: '#3a3038', belt: '#3a2a1e', shoe: '#2a1e16', seed: 65, h: 1.74, expr: 'smile', must: '#3a2a20' }, o);
const clerk = (o) => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 66, h: 1.78, expr: 'grin', must: '#2a1a14' }, o);
const boss = (o) => Object.assign({ c: '#4a4a5a', hat: 'fedora', belt: null, shoe: '#1e1a20', seed: 67, h: 1.76, expr: 'worried' }, o);
const mech = (o) => Object.assign({ c: '#2f5a8a', hat: 'mech', belt: '#2a2a32', shoe: '#2a2a32', seed: 68, h: 1.74, expr: 'neutral' }, o);
const archivist = (o) => Object.assign({ c: '#6a5a3a', hat: 'bun', belt: null, shoe: '#2a1e16', seed: 69, h: 1.66, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const dad = (o) => Object.assign({ c: '#2f6a8a', hat: 'hair', belt: null, shoe: '#2a2a32', seed: 28, h: 1.78, expr: 'smile' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.64, expr: 'smile' }, o);

// ---------- props ----------
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function arrowPath(x0, y0, x1, y1, z, k, bend = 1.2) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.18, .12]); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .12, .12); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
function starShape(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath();
  X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(2.6 / S, r * .08); X.stroke(); X.restore(); }
function firTree(x, z, s, o = {}) {
  setLayer(z, o.fog); rect(x - .05 * s, -.14 * s, .1 * s, .16 * s); X.fillStyle = col('#5a3a22'); X.fill(); ink(2.4, PLUM);
  const N = 6, G = o.cols || ['#1d4e36', '#215a3e', '#256244', '#296a4a', '#2d7250', '#317a56'];
  for (let i = 0; i < N; i++) { const yb = -s * (.1 + i * .13), w = s * (.36 - i * .052), yt = yb - s * .3;
    X.beginPath(); X.moveTo(x, yt); X.lineTo(x + w, yb);
    for (let j = 0; j <= 8; j++) { const u = j / 8; X.lineTo(x + w - u * 2 * w, yb + (j % 2 ? -.035 * s : .01 * s)); }
    X.closePath(); X.fillStyle = col(G[i]); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(x - w * .1, yt + s * .06); X.lineTo(x - w * .62, yb - .04 * s); X.strokeStyle = col('#4a9a6a'); lw(3); X.stroke(); }
  if (o.lights) { for (let i = 0; i < 26; i++) { const u = rnd(i * 3 + 1), v = rnd(i * 5 + 2); const yy = -s * (.12 + u * .72), ww = s * (.34 - u * .3) * (v * 2 - 1);
    const on = .6 + .4 * Math.sin(T * 4 + i * 1.7); ell(x + ww, yy, .025 * s, .025 * s); X.fillStyle = ['#ffd24a', '#ff6a5a', '#7ad0ff', '#9aff8a'][i % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1;
    lightPool(x + ww, yy, z, .09 * s, '255,210,120', .35 * on); setLayer(z, o.fog); } }
  if (o.balls) for (let i = 0; i < 9; i++) { const u = rnd(i * 7 + 3), v = rnd(i * 11 + 4); const yy = -s * (.15 + u * .6), ww = s * (.3 - u * .26) * (v * 2 - 1);
    ell(x + ww, yy, .035 * s, .035 * s); X.fillStyle = col(['#c8282e', '#f0c030', '#3a6ad0'][i % 3], 0, 0); X.fill(); ink(2, PLUM); }
  if (o.star) starShape(x, -s * 1.0, .07 * s, 0);
  if (o.tag) { setLayer(z, 0); X.save(); X.translate(x + .22 * s, -s * .45); X.rotate(.15); rect(-.2 * s * .6, -.08 * s * .6, .4 * s * .6, .16 * s * .6); X.fillStyle = '#ffffff'; X.fill(); ink(2, PLUM);
    X.font = `800 ${.07 * s}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(o.tag, 0, .025 * s); X.textAlign = 'left'; X.restore(); }
}
// German goose-feather tree: dowel trunk, widely spaced wire branches with feather tufts, red berries, optional candles
function featherTree(x, z, s, o = {}) {
  const g = o.green ?? 1, k = o.k ?? 1; setLayer(z, 0); if (o.y) X.translate(0, o.y);
  const fc = mixc('#f4f1e8', '#3e8a4c', g), fc2 = mixc('#ded8c8', '#2c6a3a', g);
  rect(x - .2 * s, -.1 * s, .4 * s, .1 * s); X.fillStyle = col('#c8382e', 0, 0); X.fill(); ink(2.6, PLUM);
  rect(x - .14 * s, -.16 * s, .28 * s, .06 * s); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); ink(2.2, PLUM);
  const top = -s * (.16 + .84 * k);
  rect(x - .018 * s, top, .036 * s, -top - .16 * s); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); ink(2, PLUM);
  const N = 6, tips = [];
  for (let i = 0; i < N; i++) { const yb = -s * (.26 + i * .13); if (yb < top + .04 * s) break; const L = s * (.4 - i * .055) * clamp(k * 1.3 - i * .05, 0, 1);
    for (const sd of [-1, 1]) { const ex = x + sd * L, ey = yb - .05 * s;
      X.beginPath(); X.moveTo(x, yb); X.lineTo(ex, ey); X.strokeStyle = PLUM; X.lineWidth = .012 * s; X.stroke();
      const nf = Math.max(2, Math.round(L / (.045 * s)));
      for (let j = 1; j <= nf; j++) { const u = j / nf, fx = lerp(x, ex, u), fy = lerp(yb, ey, u);
        for (const a of [-1, 1]) { X.save(); X.translate(fx, fy); X.rotate(sd * (.9 + a * .5)); ell(0, -.035 * s, .014 * s, .045 * s); X.fillStyle = col(a > 0 ? fc : fc2, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); } }
      tips.push([ex, ey]); }
  }
  if (k > .95) { X.save(); X.translate(x, top); for (const a of [-.5, 0, .5]) { X.save(); X.rotate(a); ell(0, -.04 * s, .016 * s, .05 * s); X.fillStyle = col(fc, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); } X.restore(); }
  for (const [ex, ey] of tips) {
    if (o.candles) { rect(ex - .012 * s, ey - .075 * s, .024 * s, .07 * s); X.fillStyle = '#f8f4e8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke();
      const fl = 1 + .15 * Math.sin(T * 13 + ex * 9); ell(ex, ey - .095 * s, .012 * s, .024 * s * fl); X.fillStyle = '#ffcf4a'; X.fill(); lightPool(ex, ey - .09 * s, z, .14 * s, '255,200,110', .45); setLayer(z, 0); }
    else { ell(ex, ey, .018 * s, .018 * s); X.fillStyle = col('#d8283a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); }
  }
  if (o.balls) for (let i = 0; i < tips.length; i += 2) { const [ex, ey] = tips[i]; ell(lerp(x, ex, .55), ey + .03 * s, .022 * s, .022 * s); X.fillStyle = col(['#f0c030', '#3a6ad0', '#c8282e'][i % 3], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); }
}
function mixc(a, b, u) { const A = hx(a), B = hx(b); return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u]; }
function goose(x, z, s, face = 1, o = {}) {
  setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(face * s, s);
  const bob = Math.sin(T * 3 + x) * .02;
  ell(0, -.02, .4, .05); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  for (const lx of [-.08, .08]) { X.beginPath(); X.moveTo(lx, -.3); X.lineTo(lx, -.02); X.strokeStyle = '#f08a2a'; X.lineWidth = .04; X.stroke(); }
  ell(-.05, -.42 + bob, .38, .22, -.1); X.fillStyle = col('#f6f4ee', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S; X.stroke();
  X.beginPath(); X.moveTo(-.2, -.45 + bob); X.quadraticCurveTo(-.05, -.32 + bob, .12, -.42 + bob); X.strokeStyle = col('#d8d4c8', 0, 0); X.lineWidth = .03; X.stroke();
  X.beginPath(); X.moveTo(.22, -.5 + bob); X.quadraticCurveTo(.36, -.75 + bob, .3, -.95 + bob); X.strokeStyle = PLUM; X.lineWidth = .15; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col('#f6f4ee', 0, 0); X.lineWidth = .1; X.stroke();
  ell(.32, -1.0 + bob, .1, .08); X.fillStyle = col('#f6f4ee', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.8 / S; X.stroke();
  X.beginPath(); X.moveTo(.4, -1.02 + bob); X.lineTo(.56, -.98 + bob); X.lineTo(.4, -.95 + bob); X.closePath(); X.fillStyle = '#f08a2a'; X.fill(); X.stroke();
  if (o.shock) { ell(.34, -1.03 + bob, .035, .035); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(.35, -1.03 + bob, .015, .015); X.fillStyle = PLUM; X.fill(); }
  else { ell(.34, -1.03 + bob, .016, .02); X.fillStyle = PLUM; X.fill(); }
  if (o.bald) { for (let i = 0; i < 5; i++) { ell(-.2 + i * .1, -.5 + bob, .03, .02); X.fillStyle = '#f2b8b0'; X.fill(); } }
  X.restore();
}
function floatFeathers(x, y, z, t0, n = 10, spread = 2, green = 0) { if (T < t0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * .8; if (d < 0) continue; const px = x + (rnd(i * 7) - .5) * spread + Math.sin(d * 2 + i) * .3, py = y - .5 + d * .6 + Math.sin(d * 3 + i) * .1; if (py > -.05) continue;
    X.save(); X.translate(px, py); X.rotate(Math.sin(d * 2.5 + i) * .9); ell(0, 0, .035, .11); X.fillStyle = col(mixc('#f4f1e8', '#3e8a4c', green), 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.8 / S; X.stroke(); X.restore(); } }
function stump(x, z, s = 1) { setLayer(z); X.beginPath(); X.moveTo(x - .3 * s, 0); X.lineTo(x - .24 * s, -.4 * s); X.lineTo(x + .24 * s, -.4 * s); X.lineTo(x + .3 * s, 0); X.closePath(); X.fillStyle = col('#7a5232'); X.fill(); ink(2.4, PLUM);
  ell(x, -.4 * s, .24 * s, .07 * s); X.fillStyle = col('#e0c08a'); X.fill(); ink(2, PLUM); ell(x, -.4 * s, .12 * s, .035 * s); X.strokeStyle = col('#b0905a'); lw(2); X.stroke(); }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function heightBar(x, z, y0, y1, k) { if (k <= 0) return; setLayer(z, 0); const yy = lerp(y0, y1, k);
  X.beginPath(); X.moveTo(x, y0); X.lineTo(x, yy); X.strokeStyle = PLUM; lw(10); X.stroke(); X.strokeStyle = '#ffe14d'; lw(5); X.stroke();
  for (const q of [y0, yy]) { X.beginPath(); X.moveTo(x - .15, q); X.lineTo(x + .15, q); X.strokeStyle = PLUM; lw(10); X.stroke(); X.strokeStyle = '#ffe14d'; lw(5); X.stroke(); } }
function plasticBox(x, z) { setLayer(z, 0); rect(x - .45, -.62, .9, .62); X.fillStyle = col('#d8c49a', 0, 0); X.fill(); ink(2.6, PLUM);
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a22'; X.fillText('KUNSTBAUM', x, -.3); X.textAlign = 'left'; }
function ship(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 1.6) * .05); X.rotate(Math.sin(T * 1.3) * .02); X.scale(s, s);
  X.beginPath(); X.moveTo(-3, -1.1); X.lineTo(3.2, -1.1); X.lineTo(2.6, 0); X.lineTo(-2.6, 0); X.closePath(); X.fillStyle = col('#2a2a38', 0, 0); X.fill(); ink(3, PLUM);
  rect(-2.8, -.5, 5.8, .14); X.fillStyle = col('#c8382e', 0, 0); X.fill();
  rect(-1.8, -1.9, 3.4, .8); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); ink(2.6, PLUM);
  for (let i = 0; i < 6; i++) { ell(-1.5 + i * .58, -1.5, .1, .1); X.fillStyle = col('#3a4a6a', 0, 0); X.fill(); ink(2, PLUM); }
  for (const fx of [-.7, .6]) { rect(fx - .22, -3.0, .44, 1.1); X.fillStyle = col('#c8382e', 0, 0); X.fill(); ink(2.6, PLUM); rect(fx - .22, -3.0, .44, .2); X.fillStyle = '#26222e'; X.fill(); }
  X.restore();
  for (const fx of [-.7, .6]) for (let i = 0; i < 5; i++) { const u = ((T * .35 + i / 5) % 1), sx = x + fx * s - u * 2.2 * s, sy = -3.2 * s - u * 1.6 * s, r = (.25 + u * .5) * s; ell(sx, sy, r, r * .8); X.fillStyle = `rgba(220,220,228,${.75 * (1 - u)})`; X.fill(); }
}
function bottleTree(x, z, s, c, o = {}) { // bristle (bottle-brush) tree – stacked radial bristles
  setLayer(z, 0); rect(x - .04 * s, -.12 * s, .08 * s, .12 * s); X.fillStyle = col('#c8b080', 0, 0); X.fill(); ink(2, PLUM);
  rect(x - .015 * s, -1.0 * s, .03 * s, .9 * s); X.fillStyle = col('#8a8a96', 0, 0); X.fill();
  const rows = o.sparse ? 8 : 18;
  for (let i = 0; i < rows; i++) { const u = i / rows, y = -s * (.14 + u * .82), w = s * .34 * (1 - u * .92);
    const n = o.sparse ? 5 : 9;
    for (let j = 0; j < n; j++) { const a = (j / (n - 1)) * 2 - 1; X.beginPath(); X.moveTo(x, y); X.lineTo(x + a * w, y + (o.sparse ? .05 : .02) * s * Math.abs(a)); X.strokeStyle = PLUM; X.lineWidth = .024 * s; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col(c, 0, 0); X.lineWidth = .014 * s; X.stroke(); } }
}
function toiletBrush(x, y, z, s, rot = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rect(-.05, -1.4, .1, 1.0); X.fillStyle = col('#f2f2f6', 0, 0); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 12; i++) { const yy = -.42 + i * .035, ww = .26 * Math.sin((i + .5) / 12 * PI) + .06; X.beginPath(); X.moveTo(-ww, yy); X.lineTo(ww, yy); X.strokeStyle = PLUM; X.lineWidth = .05; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col('#4a9a5a', 0, 0); X.lineWidth = .03; X.stroke(); }
  X.restore(); }
function machine(x, z, s = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-1.1, -2.2, 2.2, 2.2); X.fillStyle = col(o.c || '#5a7a8a', 0, 0); X.fill(); ink(3, PLUM);
  rect(-.9, -2.0, 1.0, .7); X.fillStyle = col('#2a3a4a', 0, 0); X.fill(); ink(2, PLUM);
  for (let i = 0; i < 3; i++) { ell(-.7 + i * .3, -1.65, .07, .07); X.fillStyle = ['#ff5a4a', '#ffd24a', '#5ae06a'][i]; X.globalAlpha = .5 + .5 * Math.sin(T * 6 + i * 2); X.fill(); X.globalAlpha = 1; }
  for (const [gx, gy, gr, sp] of [[.55, -1.6, .38, 1], [.3, -.8, .28, -1.4]]) { X.save(); X.translate(gx, gy); X.rotate(T * 2.5 * sp * (o.speed ?? 1)); X.beginPath();
    for (let j = 0; j < 16; j++) { const rr = j % 2 ? gr : gr * .78, a = j * PI / 8; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = col('#c8b070', 0, 0); X.fill(); ink(2.4, PLUM); ell(0, 0, gr * .25, gr * .25); X.fillStyle = PLUM; X.fill(); X.restore(); }
  rect(1.1, -.9, .5, .16); X.fillStyle = col('#3a3a46', 0, 0); X.fill(); ink(2.4, PLUM);
  X.restore(); }
function factory(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2e3a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#6a7488'); X.fill();
  X.beginPath(); for (let y = -16; y < 0; y += .35) { X.moveTo(-40, y); X.lineTo(40, y); } X.strokeStyle = col('#5a6478'); lw(2); X.stroke();
  for (const wx of [-4.5, -1.5, 1.5, 4.5]) { rect(wx - .9, -5.6, 1.8, 1.6); X.fillStyle = col(NIGHT > .3 ? '#26336a' : '#a8c4dc'); X.fill(); ink(2.6, PLUM);
    X.beginPath(); X.moveTo(wx, -5.6); X.lineTo(wx, -4); X.moveTo(wx - .9, -4.8); X.lineTo(wx + .9, -4.8); X.strokeStyle = col('#3a3a46'); lw(3); X.stroke(); }
  lawn(8, '#7a7a82', -40, 40, 0); for (const z of [6, 4, 2, 0, -2, -4]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6a6a72'); lw(2); X.stroke(); }
}
function archive() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2228'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a4a42'); X.fill();
  for (const sx of [-5.2, -2.6, 0, 2.6, 5.2]) { rect(sx - 1.2, -6.5, 2.4, 6.5); X.fillStyle = col('#6a4a32'); X.fill(); ink(2.6, PLUM);
    for (let r = 0; r < 5; r++) { const yy = -6.3 + r * 1.28; rect(sx - 1.1, yy + 1.0, 2.2, .1); X.fillStyle = col('#4a3222'); X.fill();
      for (let b = 0; b < 4; b++) { rect(sx - 1.0 + b * .52, yy + .25, .46, .75); X.fillStyle = col(['#c8b08a', '#b8a07a', '#d8c49a', '#a89070'][(b + r) % 4]); X.fill(); ink(1.6, PLUM); } } }
  floorBoards('#5a4030', '#4a3222');
}
function sea() { sky(); ridge(4200, '#8a9ab8', -120, 100, 0.0012, 2.1, .5); lawn(1800, '#3a6a9a'); lawn(300, '#3a72a8'); lawn(40, '#4280b8');
  setLayer(6, 0); for (let i = 0; i < 30; i++) { const xx = ((i * 1.7 - T * .8) % 50 + 75) % 50 - 25, yy = .3 + (i % 5) * .5; X.beginPath(); X.moveTo(xx, yy); X.quadraticCurveTo(xx + .3, yy - .15, xx + .6, yy); X.strokeStyle = 'rgba(255,255,255,.7)'; lw(3); X.stroke(); } }
function forestW(o = {}) {
  sky(); ridge(4200, '#7a8ab0', -260, 220, 0.0011, 2.1, .45);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, o.snow === false ? '#6a9a5a' : '#dfe6ee');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(60, o.snow === false ? '#78a860' : '#e3e9f0');
  if (!o.bare) for (const [x, s] of [[-14, 1.8], [-9, 1.4], [11, 1.6], [17, 2]]) pine(30, x, s);
  else for (const x of [-10, -6, 7, 12]) stump(x, 30, 3);
  lawn(12, o.snow === false ? '#86b066' : '#e9eef4', -60, 60);
}
function store() { room0('#8a6a4a', '#7a5a3e'); setLayer(7.9, 0);
  for (const sx of [-4, 4]) { rect(sx - 1.4, -4.2, 2.8, 3.0); X.fillStyle = col('#a8c4dc'); X.fill(); ink(2.6, PLUM); }
  X.font = '800 .5px Poppins'; X.textAlign = 'center'; rect(-2.6, -6.2, 5.2, .9); X.fillStyle = col('#2a4a3a'); X.fill(); ink(2.6, PLUM); X.fillStyle = '#f0c030'; X.fillText('KAUFHAUS', 0, -5.58); X.textAlign = 'left';
  // garlands
  X.beginPath(); for (let x = -7; x <= 7; x += .1) X.lineTo(x, -4.6 + Math.cos(x * 1.1) * .25); X.strokeStyle = col('#2d7250'); lw(9); X.stroke();
}
function room0(wall, wall2) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(wall); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(wall2); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM); floorBoards('#7a5034', '#5a3a24'); }
function farWorld(o = {}) {
  if (o.forest) return forestW(o); if (o.village) return village(); if (o.street) return street(); if (o.parlor) return parlor(o); if (o.modern) return modernRoom();
  if (o.sea) return sea(); if (o.store) return store(); if (o.factory) return factory(o); if (o.archive) return archive(); return parlor(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bf = B('forest'), bfe = B('feather'), ba = B('america'), bw = B('why'), bm = B('machine'), bmy = B('myth'), bz = B('payoff');
  const tPlastik = w('Plastik'), tStreit = w('streitet'), tDeutsch = w('Deutschland'), tDabei = w('Dabei'), tErste = w('erste'), tGans = w('Gänsefedern'), tUnd = w('Und'), tWald = w('Wald'), tRetten = w('retten'),
    t1554 = w('1554'), tVerb = w('verbietet'), tFreib = w('Freiburg'), tHauen = w('hauen'), tStrafe = w('Strafe'), tRappen = w('Rappen'), tIm = w('Im'), t19 = w('19'), tFam = w('Familien'), tFoerst = w('Förster'), tVerw = w('Waldverwüstung'),
    tAlso = w('Also'), tDraht = w('Draht'), tGans2 = w('Gänsefedern', bfe.s), tGruen = w('grün', bfe.s), tDie = w('Die', bfe.s), tAeste = w('Äste'), tWeit = w('weit'), tKerzen = w('Kerzen'), tAnz = w('anzünden'), tUnd2 = w('Und', tAnz), tNadeln = w('nadeln'),
    tDeu2 = w('Deutsche', ba.s), tFeder = w('Federbäume'), tAmerika = w('Amerika'), tKauf = w('Kaufhäuser'), tZwei = w('zweieinhalb'),
    tWeiss = w('Weißt'), tBuersten = w('Bürsten'), tIn = w('In', bw.s), t1950 = w('1950er-Jahren'), tBM = w('Bürstenmaschinen'), tNY = w('New'), tKrise = w('Krise'), tSie = w('Sie', bw.s), tBunte = w('bunte'), tFlasch = w('Flaschenbürsten'), tGruenes = w('grünes'), tPlast2 = w('Plastik', tGruenes),
    tEin = w('Ein', bm.s), tMech = w('Mechaniker'), tSchl = w('schließen'), tStatt = w('Stattdessen'), tTannen = w('Tannen'), tMasch = w('Maschinen'), tMitte = w('Mitte'), t800 = w('800000'), tJahr = w('Jahr', bm.s),
    tUnd3 = w('Und', bmy.s), tLeg = w('Klobürsten-Legende'), tNetz = w('Netz'), tFirma = w('Klobürsten-Firma'), t1930 = w('1930'), tPB = w('Plastikbaum'), tEin2 = w('Ein', tPB), tArch = w('US-Archiv'), tNach = w('nachgeforscht'), tKein = w('kein'), tBeleg = w('Beleg'),
    tErf = w('Erfunden'), tSchon = w('schonen'), tHeute = w('Heute'), tPB2 = w('Plastikbaum', tHeute), tStudie = w('Studie'), tFuenf = w('fünf'), tSieb = w('siebzehn'), tJahre = w('Jahre', tSieb), tBesser = w('besser'), tEchter = w('echter');
  KICKS = [{ t: tPlastik, a: 8 }, { t: tDeutsch, a: 7 }, { t: tGans, a: 12 }, { t: tRetten, a: 10 }, { t: t1554, a: 8 }, { t: tFreib, a: 7 }, { t: tRappen, a: 9 }, { t: tFam, a: 6 }, { t: tVerw, a: 13 },
    { t: tDraht, a: 6 }, { t: tGans2, a: 8 }, { t: tGruen, a: 7 }, { t: tKerzen, a: 6 }, { t: tNadeln, a: 9 }, { t: tAmerika, a: 9 }, { t: tZwei, a: 10 },
    { t: tBuersten, a: 10 }, { t: t1950, a: 6 }, { t: tKrise, a: 11 }, { t: tFlasch, a: 8 }, { t: tPlast2, a: 9 }, { t: tSchl, a: 11 }, { t: tTannen, a: 6 }, { t: tMasch, a: 7 }, { t: t800, a: 12 },
    { t: tLeg, a: 10 }, { t: t1930, a: 8 }, { t: tArch, a: 6 }, { t: tKein, a: 12 }, { t: tBeleg, a: 9 }, { t: tSchon, a: 8 }, { t: tFuenf, a: 7 }, { t: tSieb, a: 12 }, { t: tEchter, a: 10 }];
  TREMORS = [{ a: tVerw - .3, b: tVerw + 1.0, amp: 3 }, { a: tKrise - .2, b: tKrise + .7, amp: 2.4 }, { a: tSchl - .2, b: tSchl + .6, amp: 2 }, { a: tKein - .2, b: tBeleg + .6, amp: 2.2 }];
  DANGER = [tVerw, tKrise, tSchl];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const home = () => { bgPass({ modern: true }); warmGlow(.4); };
  SHOTS = [
    // 0a real or plastic? half of Germany argues
    { s: 0, e: tDabei - .05, light: () => ({ night: .45 }), cam: C(0, tDabei, -11.2, -10.2, -2),
      draw: t => { home(); firTree(-1.15, -2.3, 2.2, { lights: true, star: true }); bottleTree(1.2, -2.3, 2.0, '#3a8a4a'); plasticBox(1.55, -2.25);
        person(dad({ x: -.45, z: -2.6, face: -1, pose: 'point', expr: t > tStreit ? 'shock' : 'grin' })); person(lady({ x: .45, z: -2.62, face: 1, pose: 'point', expr: t > tStreit ? 'worried' : 'grin' }));
        if (t > .15) bubbleText(-.85, -3.4, -2.2, .2, 'ECHT!', .8, '#ffffff', '#2d7250');
        if (t > tPlastik - .1) bubbleText(.8, -3.0, -2.2, tPlastik, 'PLASTIK!', .8, '#ffffff', '#3a6ad0');
        if (t > tDeutsch - .1) label(0, -4.6, -2.2, tDeutsch, 'HALB DEUTSCHLAND STREITET', .22, '#ffe14d'); } },
    // 0b the first artificial tree was made of goose feathers
    { s: tDabei - .05, e: tUnd - .05, light: () => ({ night: .35 }), cam: C(tDabei, tUnd, -10.6, -9.6, 2),
      draw: t => { bgPass({ parlor: true, wall: '#5a6a4a', wall2: '#4c5c3e' }); warmGlow(.45); featherTree(.35, -2.3, 2.6, { candles: true });
        goose(-1.05, -2.5, 1, 1, { shock: t > tGans }); floatFeathers(-.9, -1.2, -2.4, tGans - .1, 9, 1.2, 0);
        if (t > tErste - .1) label(0, -4.7, -2.2, tErste, 'DER ERSTE KUNSTBAUM', .32, '#ffffff');
        if (t > tGans - .1) { stampText(0, -4.05, -2.15, tGans, 'AUS GÄNSEFEDERN!', .44, '#ffe14d'); sparkle(.35, -1.4, -2.2, tGans, .8, 7); } } },
    // 0c … and it was meant to save the forest
    { s: tUnd - .05, e: bf.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tUnd, x: 0, y: -1.7, z: -10.2, hy: 250, roll: 0 }, { t: bf.s, x: 0, y: -2.2, z: -14, hy: 230, roll: 2 }]),
      draw: t => { bgPass({ forest: true }); for (const [x, z, s] of [[-2.2, 1.5, 3.4], [2.4, 1.2, 3.8], [-3.6, 4, 4.2], [3.8, 4.5, 4]]) firTree(x, z, s);
        featherTree(0, -2.3, 2.0, {}); person(forester({ x: -1.1, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        if (t > tWald - .1) stampText(0, -4.8, -2.15, tWald, 'DEN WALD RETTEN!', .44, '#8aff9a'); } },
    // 1a 1554 Freiburg forbids cutting Christmas trees – fine 10 Rappen
    { s: bf.s, e: tIm - .05, light: () => ({ gold: .25 }), cam: C(bf.s, tIm, -11.2, -10.2, -2),
      draw: t => { bgPass({ street: true }); snowfall(40);
        person(official({ x: -.85, z: -2.6, face: 1, pose: t > tVerb ? 'point' : 'hold', item: 'scroll', expr: t > tVerb ? 'worried' : 'neutral' }));
        person(cutter({ x: .85, z: -2.62, face: -1, pose: t > tVerb ? 'shock' : 'hold', item: t > tHauen ? null : 'axe', expr: t > tVerb ? 'shock' : 'grin' }));
        if (t < tHauen) { setLayer(-2.55, 0); X.save(); X.translate(1.25, -.05); X.rotate(-.2); X.restore(); firTree(1.4, -2.55, .9); }
        if (t > t1554 - .1) label(0, -4.7, -2.2, t1554, '1554 · FREIBURG', .36, '#ffffff');
        if (t > tVerb - .1) stampText(0, -4.05, -2.15, tVerb, 'VERBOTEN!', .5);
        if (t > tRappen - .1) { label(0, -3.3, -2.2, tRappen, 'STRAFE: 10 RAPPEN', .28, '#ffe14d'); coinRain(tRappen, -2.3, 10, .85, .8); } } },
    // 1b 19th century – more and more families want a tree
    { s: tIm - .05, e: tFoerst - .05, light: () => ({ gold: .5 }), cam: C(tIm, tFoerst, -11.6, -10.6, 2),
      draw: t => { bgPass({ village: true }); snowfall(50);
        const k = ramp(t, tIm, tFoerst - tIm);
        person(emigrant({ x: lerp(-1.9, -.9, k), z: -2.6, face: 1, walk: t * 7, pose: 'hold', item: 'tree', expr: 'grin' }));
        person(mother({ x: lerp(-.6, .4, k), z: -2.62, face: 1, walk: t * 7 + 1, pose: 'hold', item: 'tree', expr: 'smile' }));
        person(oldkid({ x: lerp(.7, 1.6, k), z: -2.58, face: 1, walk: t * 8, pose: 'hold', item: 'tree' }));
        if (t > t19 - .1) label(0, -4.6, -2.2, t19, '19. JAHRHUNDERT', .36, '#ffffff');
        if (t > tFam - .1) stampText(0, -3.95, -2.15, tFam, 'JEDE FAMILIE WILL EINEN', .3, '#ffe14d'); } },
    // 1c foresters warn: forest devastation
    { s: tFoerst - .05, e: bfe.s, light: () => ({ gold: .2, night: .25 }), cam: C(tFoerst, bfe.s, -10.6, -9.6, 3),
      draw: t => { bgPass({ forest: true, bare: true }); for (const x of [-1.5, -.6, 1.3, 2.1]) stump(x, -1.6 + (x > 0 ? .3 : 0), .9);
        person(forester({ x: -.1, z: -2.6, face: 1, pose: t > tVerw ? 'shock' : 'point', expr: t > tVerw ? 'shock' : 'worried' }));
        stump(1.0, -2.45, .8);
        if (t > tFoerst - .1) label(0, -4.6, -2.2, tFoerst, 'FÖRSTER WARNEN', .36, '#ffffff');
        if (t > tVerw - .1) stampText(0, -3.95, -2.15, tVerw, 'WALDVERWÜSTUNG!', .42); } },
    // 2a so Germans build trees of wire and goose feathers, dyed green
    { s: bfe.s, e: tDie - .05, light: () => ({ gold: .45 }), cam: C(bfe.s, tDie, -11.0, -10.0, -2),
      draw: t => { bgPass({ parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.35); table(.25, -2.4, 1.8);
        const gk = ramp(t, tGruen, .8);
        featherTree(.25, -2.35, 1.3, { y: -.82, k: ramp(t, tAlso, tGruen - tAlso + .2), green: gk }); 
        person(mother({ x: -1.15, z: -2.6, face: 1, pose: 'hold', item: 'feather', fc: mixc('#f4f1e8', '#3e8a4c', gk), expr: 'grin' }));
        goose(1.55, -2.55, .8, -1, { bald: t > tGans2 });
        if (t > tGans2) floatFeathers(1.45, -1.0, -2.45, tGans2, 8, .8, 0);
        if (t > tDraht - .1) label(0, -4.6, -2.2, tDraht, 'DRAHT + GÄNSEFEDERN', .32, '#ffffff');
        if (t > tGruen - .1) stampText(0, -3.95, -2.15, tGruen, 'GRÜN GEFÄRBT', .44, '#8aff9a'); } },
    // 2b branches far apart so the candles don't set anything alight
    { s: tDie - .05, e: tUnd2 - .05, light: () => ({ night: .7 }), cam: C(tDie, tUnd2, -9.4, -8.6, 2),
      draw: t => { bgPass({ parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.55); featherTree(0, -2.3, 3.0, { candles: t > tKerzen - .3, balls: true });
        if (t > tWeit - .1) { arrowPath(-.25, -1.62, -.25, -1.27, -2.2, ramp(t, tWeit, .4), 0); arrowPath(.25, -1.27, .25, -1.62, -2.2, ramp(t, tWeit, .4), 0); label(0, -3.85, -2.2, tWeit, 'WEIT AUSEINANDER', .3, '#ffffff'); }
        if (t > tAnz - .1) { stampText(0, -4.45, -2.15, tAnz, 'KEIN BRAND', .4, '#8aff9a'); checkMark(1.1, -3.4, -2.15, tAnz + .1, .35); } } },
    // 2c and they never shed needles
    { s: tUnd2 - .05, e: ba.s, light: () => ({ night: .5 }), cam: C(tUnd2, ba.s, -10.6, -9.8, -2),
      draw: t => { bgPass({ parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.5);
        const sh = t > tNadeln - .2 ? Math.sin(t * 30) * .04 * (1 - ramp(t, tNadeln + .6, .4)) : 0;
        X.save(); featherTree(.45 + sh, -2.3, 2.3, { candles: true, balls: true }); X.restore();
        person(oldkid({ x: -.55, z: -2.6, face: 1, pose: 'push', expr: t > tNadeln ? 'grin' : 'smile' }));
        if (t > tNadeln - .1) { stampText(0, -4.4, -2.15, tNadeln, 'NADELT NIE', .5, '#ffe14d'); checkMark(0, -3.6, -2.15, tNadeln + .2, .4); } } },
    // 3a emigrants bring them to America
    { s: ba.s, e: tKauf - .05, light: () => ({ gold: .3 }), cam: C(ba.s, tKauf, -11.4, -10.6, 2),
      draw: t => { bgPass({ sea: true }); ship(lerp(-.6, .5, ramp(t, ba.s, tKauf - ba.s)), -1.2, .5);
        person(emigrant({ x: -.55, y: -.0, z: -2.6, face: 1, pose: 'hold', item: 'tree', expr: 'grin' })); person(mother({ x: .55, z: -2.62, face: -1, pose: 'wave', expr: 'smile' }));
        setLayer(-2.4, 0); rect(-1.6, -.08, 3.2, .1); X.fillStyle = col('#7a5232', 0, 0); X.fill(); ink(2, PLUM);
        if (t > tDeu2 - .1) label(0, -4.7, -2.2, tDeu2, 'DEUTSCHE AUSWANDERER', .3, '#ffffff');
        if (t > tAmerika - .1) { label(-1.25, -3.5, -2.2, tAmerika - .3, 'DE', .26, '#ffe14d'); arrowPath(-1.25, -3.8, 1.2, -3.8, -2.2, ramp(t, tAmerika - .3, .7), .5); stampText(1.05, -4.05, -2.15, tAmerika, 'AMERIKA', .3, '#ffffff'); } } },
    // 3b department stores sell them up to 2.5 m tall
    { s: tKauf - .05, e: bw.s, light: () => ({ gold: .4 }), cam: C(tKauf, bw.s, -11.6, -11.0, -2),
      draw: t => { bgPass({ store: true }); warmGlow(.35); featherTree(.45, -2.3, lerp(1.2, 2.5, ramp(t, tZwei - .3, .7)), { balls: true });
        person(clerk({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(lady({ x: -.55, z: -2.58, face: 1, hat: 'bonnet', c: '#3a5a7a', pose: t > tZwei ? 'shock' : 'idle', expr: t > tZwei ? 'shock' : 'smile' }));
        if (t > tZwei - .1) { heightBar(1.65, -2.2, 0, -2.5, ramp(t, tZwei - .2, .6)); stampText(0, -4.7, -2.15, tZwei, 'BIS 2,5 METER!', .44, '#ffe14d'); } } },
    // 4a why do today's artificial trees look like brushes?
    { s: bw.s, e: tIn - .05, light: () => ({ night: .3 }), cam: C(bw.s, tIn, -10.8, -9.8, 2),
      draw: t => { home(); bottleTree(.55, -2.3, 2.3, '#3a8a4a');
        person(kid({ x: -.75, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'worried' })); qmarks(-.75, -2.05, -2.2, tWeiss, 3, .3);
        if (t > tBuersten - .1) { toiletBrush(-1.45, -2.9, -2.2, .7, -.3); label(0, -4.7, -2.2, tWeiss, 'WARUM WIE EINE', .3, '#ffffff'); stampText(0, -4.1, -2.15, tBuersten, 'BÜRSTE?', .5, '#ffe14d'); } } },
    // 4b 1950s, brush machine maker near New York in crisis
    { s: tIn - .05, e: tSie - .05, light: () => ({}), cam: C(tIn, tSie, -11.2, -10.4, -2),
      draw: t => { bgPass({ factory: true }); machine(.9, -2.4, .75, { speed: t > tKrise ? .2 : 1 });
        for (let i = 0; i < 5; i++) toiletBrush(1.9 + i * .12, -.05 - i * .02, -2.35, .28, 1.45);
        person(boss({ x: -.9, z: -2.6, face: 1, pose: t > tKrise ? 'shock' : 'point', expr: t > tKrise ? 'shock' : 'worried' }));
        if (t > t1950 - .1) label(0, -4.7, -2.2, t1950, '1950ER · BEI NEW YORK', .3, '#ffffff');
        if (t > tBM - .1) label(0, -4.15, -2.2, tBM, 'BÜRSTENMASCHINEN', .3, '#ffe14d');
        if (t > tKrise - .1) stampText(0, -3.4, -2.15, tKrise, 'KRISE!', .55); } },
    // 4c they build trees: colourful bottle brushes, then green plastic
    { s: tSie - .05, e: bm.s, light: () => ({}), cam: C(tSie, bm.s, -11.0, -10.2, 2),
      draw: t => { bgPass({ factory: true }); machine(-1.3, -2.45, .7);
        const c = ['#f08ab0', '#7ac8f0', '#f0d04a', '#b08af0'];
        for (let i = 0; i < 4; i++) { const k = ramp(t, tBunte + i * .2, .4); if (k > 0) bottleTree(-.1 + i * .38, -2.4, .75 * k, c[i]); }
        if (t > tGruenes - .2) bottleTree(1.65, -2.35, 1.7 * ramp(t, tGruenes - .2, .4), '#3a8a4a', { sparse: true });
        person(boss({ x: .95, z: -2.6, face: 1, pose: t > tPlast2 ? 'idle' : 'point', expr: t > tPlast2 ? 'neutral' : 'grin' }));
        if (t > tFlasch - .1) label(0, -4.7, -2.2, tBunte, 'BUNTE FLASCHENBÜRSTEN', .28, '#ff9ad0');
        if (t > tPlast2 - .1) { label(0, -4.15, -2.2, tGruenes, 'GRÜNES PLASTIK', .32, '#8aff9a'); crossMark(1.65, -2.2, -2.15, tPlast2 + .3, .4); } } },
    // 5a a mechanic is supposed to close the tree factory
    { s: bm.s, e: tStatt - .05, light: () => ({ night: .2 }), cam: C(bm.s, tStatt, -10.8, -9.8, -2),
      draw: t => { bgPass({ factory: true }); machine(1.1, -2.4, .7, { speed: 0 });
        person(mech({ x: -.35, z: -2.6, face: 1, pose: 'hold', item: 'letter', expr: t > tSchl ? 'shock' : 'neutral' }));
        if (t > tMech - .1) label(0, -4.7, -2.2, tMech, 'EIN MECHANIKER', .34, '#ffffff');
        if (t > tSchl - .1) stampText(0, -4.05, -2.15, tSchl, 'SCHLIESSEN!', .5); } },
    // 5b instead he studies real firs and rebuilds the machines
    { s: tStatt - .05, e: tMitte - .05, light: () => ({ gold: .3 }), cam: C(tStatt, tMitte, -11.0, -10.0, 2),
      draw: t => { const inF = t < tMasch - .15;
        if (inF) { bgPass({ forest: true, snow: false }); firTree(.75, -2.3, 2.8); person(mech({ x: -.55, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: 'grin' }));
          if (t > tTannen - .1) label(0, -4.7, -2.2, tTannen, 'STUDIERT ECHTE TANNEN', .3, '#8aff9a'); }
        else { bgPass({ factory: true }); machine(-.9, -2.4, .7, { speed: 2.5 }); firTree(1.1, -2.3, 1.6);
          person(mech({ x: .1, z: -2.6, face: -1, pose: 'cheer', item: 'wrench', expr: 'grin' })); sparkle(-.9, -1.4, -2.2, tMasch, .7, 7);
          stampText(0, -4.4, -2.15, tMasch, 'MASCHINEN UMGEBAUT', .32, '#ffe14d'); } } },
    // 5c mid-70s: ~800,000 trees a year
    { s: tMitte - .05, e: bmy.s, light: () => ({}), cam: C(tMitte, bmy.s, -11.4, -10.4, -2),
      draw: t => { bgPass({ factory: true }); setLayer(-2.3, 0); rect(-6, -.45, 12, .14); X.fillStyle = col('#3a3a46', 0, 0); X.fill(); ink(2.6, PLUM);
        for (let i = 0; i < 16; i++) { ell(-6 + i * .8, -.38, .07, .07); X.fillStyle = col('#9aa0ad', 0, 0); X.fill(); ink(1.8, PLUM); }
        for (let i = 0; i < 9; i++) { const xx = ((i * .9 + t * 1.2) % 8) - 4; X.save(); X.translate(0, -.45); firTree(xx, -2.3, 1.0); X.restore(); }
        const n = Math.round(800000 * ramp(t, t800 - .4, .9));
        if (t > tMitte - .1) label(0, -4.7, -2.2, tMitte, 'MITTE DER 70ER', .34, '#ffffff');
        if (t > t800 - .4) stampText(0, -3.95, -2.15, t800 - .4, n.toLocaleString('de-DE') + ' / JAHR', .42, '#ffe14d'); } },
    // 6a the toilet-brush legend
    { s: bmy.s, e: tEin2 - .05, light: () => ({ night: .2 }), cam: C(bmy.s, tEin2, -10.8, -10.0, 2),
      draw: t => { home(); toiletBrush(.75, -.05, -2.35, 1.4, 0);
        person(dad({ x: -.75, z: -2.6, face: 1, pose: 'hold', item: 'phone', expr: t > tFirma ? 'shock' : 'neutral' }));
        if (t > tLeg - .1) label(0, -4.75, -2.2, tLeg, 'DIE KLOBÜRSTEN-LEGENDE', .28, '#ffffff');
        if (t > tNetz - .1) bubbleText(-.55, -3.0, -2.2, tNetz, 'IM NETZ:', .9, '#ffffff', '#3a6ad0');
        if (t > t1930 - .1) stampText(.3, -4.1, -2.15, t1930, '„KLOBÜRSTEN-FIRMA 1930“', .24, '#ffe14d'); } },
    // 6b a US archive checked: no evidence
    { s: tEin2 - .05, e: bz.s, light: () => ({ gold: .2 }), cam: C(tEin2, bz.s, -10.8, -9.8, -2),
      draw: t => { bgPass({ archive: true }); table(.4, -2.4, 1.8, '#6a4a2a');
        setLayer(-2.38, 0); for (let i = 0; i < 4; i++) { rect(-.2 + i * .35, -.98 - i * .02, .3, .16); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); ink(1.8, PLUM); }
        person(archivist({ x: -.95, z: -2.6, face: 1, pose: 'hold', item: 'magnifier', expr: t > tKein ? 'grin' : 'neutral' }));
        if (t > tArch - .1) label(0, -4.75, -2.2, tArch, 'US-ARCHIV PRÜFT', .34, '#ffffff');
        if (t > tKein - .1) { stampText(0, -4.0, -2.15, tKein, 'KEIN BELEG!', .55); crossMark(.4, -1.8, -2.15, tKein + .15, .5); } } },
    // 7a invented to protect the forest
    { s: bz.s, e: tHeute - .05, light: () => ({ gold: .6 }), cam: C(bz.s, tHeute, -11.0, -10.0, 2),
      draw: t => { bgPass({ forest: true }); for (const [x, z, s] of [[-2.2, 1.5, 3.4], [2.4, 1.2, 3.8]]) firTree(x, z, s);
        featherTree(-.4, -2.3, 2.0, { candles: true }); goose(.9, -2.5, .9, -1, {});
        if (t > tErf - .1) label(0, -4.7, -2.2, tErf, 'ERFUNDEN, UM', .32, '#ffffff');
        if (t > tSchon - .1) { stampText(0, -4.05, -2.15, tSchon, 'DEN WALD ZU SCHONEN', .38, '#8aff9a'); sparkle(-.4, -1.3, -2.2, tSchon, .8, 7); } } },
    // 7b today: 5–17 years before plastic beats a real tree
    { s: tHeute - .05, e: bz.e, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tHeute, x: 0, y: -1.5, z: -11.0, hy: 250, roll: -2 }, { t: tEchter, x: .1, y: -1.6, z: -10.0, hy: 245, roll: 2 }, { t: bz.e, x: .1, y: -1.6, z: -9.6, hy: 245, roll: 3 }]),
      draw: t => { home(); bottleTree(.75, -2.3, 2.2, '#3a8a4a'); plasticBox(1.4, -2.25);
        person(dad({ x: -.45, z: -2.6, face: 1, pose: t > tEchter ? 'shock' : 'idle', expr: t > tSieb ? 'worried' : 'neutral' }));
        goose(-1.4, -2.5, .75, 1, { shock: t > tEchter });
        const yr = Math.max(1, Math.min(17, Math.round(1 + 16 * ramp(t, tFuenf - .6, tJahre - tFuenf + .8))));
        if (t > tPB2 - .1) label(0, -4.75, -2.2, tPB2, 'PLASTIKBAUM MUSS STEHEN:', .27, '#ffffff');
        if (t > tFuenf - .6 && t < tSieb + .3) label(0, -4.0, -2.2, tFuenf - .6, 'JAHR ' + yr, .5, '#ffe14d');
        if (t > tSieb + .3) stampText(0, -3.95, -2.15, tSieb + .3, '5–17 JAHRE', .55, '#ffe14d');
        if (t > tBesser - .1) label(0, -3.25, -2.2, tBesser, 'BIS ER BESSER IST ALS ECHT', .24, '#8aff9a'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
