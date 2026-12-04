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
// O Tannenbaum – ursprünglich ein Liebeskummer-Lied (Zarnack 1819 -> Anschütz 1824)
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'zarnack') { // Berlin teacher 1819: dark curly hair + high collar hint
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = -2; i <= 2; i++) { ell(i * .2 * hw, top + .02 * HH, .11 * hw, .09 * HH); X.fill(); X.stroke(); }
    for (const s of [-1, 1]) { rect(s * .46 * hw - .04 * hw, top + .25 * HH, .08 * hw, .3 * HH); X.fill(); }
    X.restore(); return; }
  if (t === 'anschuetz') { // Leipzig teacher 1824: receding grey hair, sideburns, round glasses
    X.beginPath(); X.ellipse(0, top + .26 * HH, .53 * hw, .3 * HH, 0, PI * .9, PI * 1.25); X.lineTo(0, top + .2 * HH); X.closePath(); X.fillStyle = col('#8a8278', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .26 * HH, .53 * hw, .3 * HH, 0, PI * 1.75, PI * 2.1); X.lineTo(.2 * hw, top + .2 * HH); X.closePath(); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .48 * hw, top + .48 * HH, .07 * hw, .17 * HH); X.fill(); X.stroke(); }
    for (const s of [-1, 1]) { X.beginPath(); X.arc(.08 * hw + s * .13 * hw, hy, .09 * hw, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); }
    X.beginPath(); X.moveTo(.04 * hw, hy); X.lineTo(.12 * hw, hy); X.stroke();
    X.restore(); return; }
  if (t === 'biedermeier') { // young man: low top hat in brown
    rect(-.6 * hw, top + .08 * HH, 1.2 * hw, .08 * HH); X.fillStyle = col('#4a3226', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.34 * hw, top + .1 * HH); X.lineTo(-.4 * hw, top - .42 * HH); X.lineTo(.4 * hw, top - .42 * HH); X.lineTo(.34 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col('#5a3e2e', 0, 0); X.fill(); X.stroke();
    rect(-.36 * hw, top - .02 * HH, .72 * hw, .08 * HH); X.fillStyle = col('#2a4a6a', 0, 0); X.fill();
    X.restore(); return; }
  if (t === 'bonnet') { // maiden: poke bonnet with ribbon
    X.beginPath(); X.ellipse(0, top + .3 * HH, .62 * hw, .5 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#f2d27a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .28 * HH, .5 * hw, .36 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#8a4a2a', 0, 0); X.fill();
    X.beginPath(); X.moveTo(-.5 * hw, hy + .1 * HH); X.quadraticCurveTo(-.2 * hw, hy + .5 * HH, .1 * hw, hy + .42 * HH); X.strokeStyle = col('#d23a5a', 0, 0); X.lineWidth = .05 * hw; X.stroke();
    ell(.12 * hw, hy + .42 * HH, .07 * hw, .05 * HH); X.fillStyle = col('#d23a5a', 0, 0); X.fill();
    X.restore(); return; }
  if (t === 'straw') { // farmer straw hat
    ell(0, top + .12 * HH, .72 * hw, .09 * HH); X.fillStyle = col('#e8c86a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .1 * HH); X.lineTo(-.3 * hw, top - .25 * HH); X.quadraticCurveTo(0, top - .32 * HH, .3 * hw, top - .25 * HH); X.lineTo(.36 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col('#f0d47a', 0, 0); X.fill(); X.stroke();
    rect(-.35 * hw, top + .0 * HH, .7 * hw, .07 * HH); X.fillStyle = col('#c8382e', 0, 0); X.fill();
    X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .2, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#f6f2ea'; X.fill(); X.stroke(); return; }
  if (t === 'songbook') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .06; rect(cx - .17, cy - .12, .34, .22); X.fillStyle = col('#f4ecd6', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(cx, cy - .12); X.lineTo(cx, cy + .1); X.stroke(); return; }
  if (t === 'flower') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.lineTo(r[0] + .05, r[1] - .3); X.strokeStyle = col('#3a7a3a', 0, 0); X.lineWidth = .025; X.stroke();
    for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; ell(r[0] + .05 + Math.cos(a) * .06, r[1] - .32 + Math.sin(a) * .06, .045, .045); X.fillStyle = col('#ff6a8a', 0, 0); X.fill(); }
    ell(r[0] + .05, r[1] - .32, .035, .035); X.fillStyle = '#ffe14d'; X.fill(); return; }
  return _item(t, hands, h, p);
};
const zarnack = (o) => Object.assign({ c: '#2a3a5a', hat: 'zarnack', belt: null, shoe: '#1e1a20', seed: 51, h: 1.74, expr: 'smile' }, o);
const anschuetz = (o) => Object.assign({ c: '#4a3a2e', hat: 'anschuetz', belt: null, shoe: '#1e1a20', seed: 52, h: 1.72, expr: 'smile' }, o);
const youth = (o) => Object.assign({ c: '#3a6a8a', hat: 'biedermeier', belt: '#e8dcc0', shoe: '#2a1e16', seed: 53, h: 1.74, expr: 'smile' }, o);
const maiden = (o) => Object.assign({ c: '#c8507a', hat: 'bonnet', belt: '#f6efe0', shoe: '#5a2a2a', seed: 54, h: 1.6, expr: 'smile' }, o);
const villager = (o) => Object.assign({ c: '#8a6a3a', hat: 'wool', belt: '#2a2a3a', shoe: '#2a1e16', seed: 57, h: 1.7, expr: 'grin' }, o);
const farmer = (o) => Object.assign({ c: '#4a6aa8', hat: 'straw', belt: '#6a4a2a', shoe: '#3a2a1e', seed: 58, h: 1.76, expr: 'grin' }, o);
const pupil = (o) => Object.assign({ kid: true, h: 1.2, c: '#5a7a4a', hat: 'cap', belt: null, shoe: '#3a2a1e', seed: 60, expr: 'grin' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const dad = (o) => Object.assign({ c: '#2f6a8a', hat: 'hair', belt: null, shoe: '#2a2a32', seed: 28, h: 1.78, expr: 'smile' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.64, expr: 'smile' }, o);

// ---------- props ----------
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.1); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function starShape(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath();
  X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(2.6 / S, r * .08); X.stroke(); X.restore(); }
function firTree(x, z, s, o = {}) {
  setLayer(z, o.fog); rect(x - .05 * s, -.14 * s, .1 * s, .16 * s); X.fillStyle = col('#5a3a22'); X.fill(); ink(2.4, PLUM);
  for (let i = 0; i < 6; i++) { const yb = -s * (.1 + i * .13), w = s * (.36 - i * .052), yt = yb - s * .3;
    X.beginPath(); X.moveTo(x, yt); X.lineTo(x + w, yb);
    for (let j = 0; j <= 8; j++) { const u = j / 8; X.lineTo(x + w - u * 2 * w, yb + (j % 2 ? -.035 * s : .01 * s)); }
    X.closePath(); X.fillStyle = col(['#1d4e36', '#215a3e', '#256244', '#296a4a', '#2d7250', '#317a56'][i]); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(x - w * .1, yt + s * .06); X.lineTo(x - w * .62, yb - .04 * s); X.strokeStyle = col('#4a9a6a'); lw(3); X.stroke();
    if (o.snow) { X.beginPath(); X.moveTo(x - w * .55, yb - s * .1); X.quadraticCurveTo(x, yt + s * .02, x + w * .55, yb - s * .1); X.quadraticCurveTo(x, yb - s * .16, x - w * .55, yb - s * .1); X.fillStyle = col('#f2f6fa'); X.fill(); } }
  if (o.lights) { for (let i = 0; i < 26; i++) { const u = rnd(i * 3 + 1), v = rnd(i * 5 + 2); const yy = -s * (.12 + u * .72), ww = s * (.34 - u * .3) * (v * 2 - 1);
    const on = .6 + .4 * Math.sin(T * 4 + i * 1.7); ell(x + ww, yy, .025 * s, .025 * s); X.fillStyle = ['#ffd24a', '#ff6a5a', '#7ad0ff', '#9aff8a'][i % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1;
    lightPool(x + ww, yy, z, .09 * s, '255,210,120', .35 * on); setLayer(z, o.fog); } }
  if (o.candles) for (let i = 0; i < 10; i++) { const u = rnd(i * 7 + 5), v = rnd(i * 13 + 2); const yy = -s * (.15 + u * .62), ww = s * (.3 - u * .26) * (v * 2 - 1);
    rect(x + ww - .008 * s, yy - .05 * s, .016 * s, .05 * s); X.fillStyle = '#f6efe0'; X.fill(); ell(x + ww, yy - .065 * s, .008 * s, .016 * s * (1 + Math.sin(T * 12 + i) * .15)); X.fillStyle = '#ffd060'; X.fill();
    lightPool(x + ww, yy - .065 * s, z, .1 * s, '255,200,120', .4); setLayer(z, o.fog); }
  if (o.balls) for (let i = 0; i < 9; i++) { const u = rnd(i * 7 + 3), v = rnd(i * 11 + 4); const yy = -s * (.15 + u * .6), ww = s * (.3 - u * .26) * (v * 2 - 1);
    ell(x + ww, yy, .035 * s, .035 * s); X.fillStyle = col(['#c8282e', '#f0c030', '#3a6ad0'][i % 3], 0, 0); X.fill(); ink(2, PLUM); }
  if (o.apples) for (let i = 0; i < 7; i++) { const u = rnd(i * 5 + 9), v = rnd(i * 3 + 7); const yy = -s * (.15 + u * .55), ww = s * (.3 - u * .26) * (v * 2 - 1);
    ell(x + ww, yy, .03 * s, .03 * s); X.fillStyle = col('#d83a2e', 0, 0); X.fill(); ink(2, PLUM); }
  if (o.star) starShape(x, -s * 1.0, .07 * s, 0);
  if (o.heart) heart(x, -s * .52, z - .05, .32 * s * o.heart, 0);
}
function heart(x, y, z, s, broken = 0, c = '#ff4a6a') { setLayer(z, 0); const pulse = 1 + Math.sin(T * 6) * .05; X.save(); X.translate(x, y); X.scale(s * pulse, s * pulse);
  const half = sgn => { X.beginPath(); X.moveTo(0, -.18); X.bezierCurveTo(sgn * .02, -.42, sgn * .5, -.42, sgn * .5, -.12); X.bezierCurveTo(sgn * .5, .14, sgn * .15, .3, 0, .45);
    if (broken > 0) { X.lineTo(sgn * .06, .25); X.lineTo(-sgn * .04, .1); X.lineTo(sgn * .05, -.05); } X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.lineJoin = 'round'; X.stroke(); };
  for (const sg of [-1, 1]) { X.save(); if (broken > 0) { X.translate(sg * .18 * broken, .1 * broken); X.rotate(sg * .35 * broken); } half(sg); X.restore(); }
  X.restore(); }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function note(x, y, z, s, t0, i = 0) { if (T < t0) return; const u = (T - t0); const k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0);
  X.save(); X.translate(x + Math.sin(T * 2 + i) * .08, y - (u * .25) % 1.2); X.scale(s * k, s * k); X.rotate(Math.sin(T * 1.6 + i) * .2);
  ell(0, 0, .16, .12, -.4); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.13, -.04); X.lineTo(.13, -.62); X.quadraticCurveTo(.3, -.5, .34, -.3); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.restore(); }
function notes(x, y, z, t0, n = 5, spread = 1.6, s = .7) { for (let i = 0; i < n; i++) note(x + (rnd(i * 3 + 1) - .5) * spread, y - rnd(i * 5) * 1.2, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .12, i); }
function parchment(x, y, z, w, h, k = 1, rot = -.03, c = '#f6efdc') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-w / 2, -h / 2, w, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-w / 2 + .08, -h / 2 + .08, w - .16, h - .16); X.strokeStyle = 'rgba(140,100,60,.5)'; X.lineWidth = .02; X.stroke(); X.restore(); }
function staff(x, y, z, w, seed = 0) { setLayer(z, 0); X.beginPath(); for (let l = 0; l < 5; l++) { X.moveTo(x - w / 2, y + l * .06); X.lineTo(x + w / 2, y + l * .06); } X.strokeStyle = '#8a7a6a'; X.lineWidth = .012; X.stroke();
  for (let j = 0; j < 8; j++) { ell(x - w / 2 + .15 + j * (w - .3) / 7, y + .05 + rnd(seed * 9 + j) * .18, .045, .034, -.3); X.fillStyle = '#2a2020'; X.fill(); X.beginPath(); X.moveTo(x - w / 2 + .19 + j * (w - .3) / 7, y + .05 + rnd(seed * 9 + j) * .18); X.lineTo(x - w / 2 + .19 + j * (w - .3) / 7, y - .2 + rnd(seed * 9 + j) * .18); X.strokeStyle = '#2a2020'; X.lineWidth = .014; X.stroke(); } }
function txt(x, y, z, s, t, c = '#3a2a22', a = 'center') { setLayer(z, 0); X.font = `800 ${s}px Poppins`; X.textAlign = a; X.fillStyle = c; X.fillText(t, x, y); X.textAlign = 'left'; }
function strike(x0, x1, y, z, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x0, y); X.lineTo(lerp(x0, x1, k), y + Math.sin(k * 9) * .02); X.strokeStyle = '#d0282e'; X.lineWidth = .07; X.lineCap = 'round'; X.stroke(); }
function candle(x, y, z, s = 1) { setLayer(z, 0); rect(x - .04 * s, y - .3 * s, .08 * s, .3 * s); fillInk(col('#f4ecd6'), 2, PLUM);
  const fl = 1 + Math.sin(T * 13 + x * 7) * .1; X.beginPath(); X.ellipse(x, y - .37 * s, .035 * s, .07 * s * fl, 0, 0, 2 * PI); X.fillStyle = '#ffd060'; X.fill();
  lightPool(x, y - .37 * s, z, .55 * s, '255,200,120', .45); }
function leafTree(x, z, s, bare = 0, t0 = 0) { // broadleaf tree: bare 0..1 (leaves fall)
  setLayer(z, 0); X.beginPath(); X.moveTo(x - .12 * s, 0); X.lineTo(x - .07 * s, -1.1 * s); X.lineTo(x + .07 * s, -1.1 * s); X.lineTo(x + .12 * s, 0); X.closePath(); fillInk(col('#6a4a32'), 2.6, PLUM);
  X.beginPath(); for (const [a, L] of [[-.6, .7], [.5, .75], [-.15, .9], [.2, .6], [-.9, .5], [.95, .5]]) { X.moveTo(x, -1.0 * s); X.lineTo(x + Math.sin(a) * L * s, -1.0 * s - Math.cos(a) * L * s); } X.strokeStyle = col('#6a4a32'); lw(7); X.stroke();
  const keep = 1 - bare; if (keep > 0.01) { X.globalAlpha = clamp(keep * 1.3, 0, 1); for (const [dx, dy, r] of [[0, -1.65, .62], [-.45, -1.35, .45], [.45, -1.38, .48], [-.2, -1.95, .4], [.25, -1.9, .42]]) { ell(x + dx * s, dy * s, r * s * (.6 + .4 * keep), r * s * .85 * (.6 + .4 * keep)); X.fillStyle = col('#5aa04a'); X.fill(); ink(2.4, PLUM); } X.globalAlpha = 1; }
  if (bare > 0 && bare < 1.4) for (let i = 0; i < 26; i++) { const d = (T - t0) - rnd(i * 3) * .8; if (d < 0) continue; const py = -1.6 * s + rnd(i * 5) * .6 * s + d * d * 1.6; if (py > -.04) continue;
    X.save(); X.translate(x + (rnd(i * 7) - .5) * 1.4 * s + Math.sin(d * 4 + i) * .3, py); X.rotate(d * 5 + i); ell(0, 0, .07, .04); X.fillStyle = col(['#d8902a', '#c8582e', '#e8b83a'][i % 3], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); } }
function rain(a = 1) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,215,240,${.55 * a})`; X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 160; i++) { const x = (rnd(i * 3) * W * 1.2 + T * 120) % (W * 1.1), y = (rnd(i * 7) * H + T * (900 + rnd(i) * 300)) % H; X.moveTo(x, y); X.lineTo(x - 10, y + 42); } X.stroke(); }
function cloud(x, y, z, s) { setLayer(z, 0); for (const [dx, dy, r] of [[0, 0, .6], [-.6, .15, .45], [.6, .12, .5], [.25, -.3, .45], [-.3, -.25, .4]]) { ell(x + dx * s, y + dy * s, r * s, r * s * .85); X.fillStyle = col('#6a7088', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); } }
function sun(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * .4);
  for (let i = 0; i < 10; i++) { X.rotate(PI / 5); X.beginPath(); X.moveTo(r * 1.15, 0); X.lineTo(r * 1.55, 0); X.strokeStyle = '#ffd23a'; X.lineWidth = r * .14; X.lineCap = 'round'; X.stroke(); }
  ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke(); X.restore(); }
function globe(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = col('#3a7ac8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.save(); ell(0, 0, r, r); X.clip();
  for (let i = 0; i < 6; i++) { const a = T * .5 + i * 1.1; const cx = Math.sin(a) * r * .8; if (Math.cos(a) < -.2) continue; ell(cx, (rnd(i * 3) - .5) * r * 1.2, r * .32 * Math.max(.2, Math.cos(a)), r * .25); X.fillStyle = col('#5aa86a', 0, 0); X.fill(); }
  X.restore(); X.restore(); }
function scissors(x, y, z, s, open) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  for (const sg of [-1, 1]) { X.save(); X.rotate(sg * open * .35); X.beginPath(); X.moveTo(0, 0); X.lineTo(.9, sg * .05); X.lineTo(0, sg * .12); X.closePath(); X.fillStyle = '#d8dce6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    ell(-.3, sg * .16, .16, .11); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#d8282e'; X.lineWidth = .06; X.stroke(); X.restore(); }
  ell(0, 0, .04, .04); X.fillStyle = PLUM; X.fill(); X.restore(); }
function bigBook(x, y, z, s, k, lines) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#2a5a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.42, -.58, .84, 1.16); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
  X.font = '800 .11px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; lines.forEach((l, i) => X.fillText(l, 0, -.25 + i * .16)); X.restore(); X.textAlign = 'left'; }
function signpost2(x, z, t, c = '#e9dfc4') { setLayer(z, 0); rect(x - .06, -1.9, .12, 1.9); fillInk(col('#5a3c22'), 2.4, PLUM);
  X.font = '800 .3px Poppins'; const w = X.measureText(t).width + .4; rect(x - w / 2, -2.4, w, .56); fillInk(col(c, 0, 0), 2.6, PLUM); X.textAlign = 'center'; X.fillStyle = '#3a2a22'; X.fillText(t, x, -1.99); X.textAlign = 'left'; }

// ---------- worlds ----------
function room(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a5a4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#7a4c3e'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? -2.8, -1.4, 8, 1.4, 1.9, NIGHT > .3 ? '#24306a' : '#bcd3ea');
  if (NIGHT > .3) { setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? -2.8) - .6 + rnd(i * 3) * 1.2, -3.3 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); } }
  if (o.frames) { setLayer(8, 0); for (const fx of [1.6, 3.4]) { rect(fx - .4, -3.4, .8, 1.0); fillInk(col('#c9a24a'), 2.6, PLUM); rect(fx - .3, -3.3, .6, .8); X.fillStyle = col('#6a7a5a'); X.fill(); } }
  floorBoards(o.floor || '#7a5034', o.floor2 || '#5a3a24');
}
function study() { room({ wall: '#5a6a7a', wall2: '#4c5c6c', wx: 2.8, floor: '#6a4a30', floor2: '#4e3420' });
  setLayer(8, 0); for (let i = 0; i < 3; i++) { rect(-4.6, -3.8 + i * .9, 2.6, .08); fillInk(col('#6a4a2a'), 2, PLUM); for (let j = 0; j < 10; j++) { rect(-4.5 + j * .25, -3.8 + i * .9 - .6 + rnd(i * 9 + j) * .15, .18, .6 - rnd(i * 9 + j) * .15); X.fillStyle = col(['#8a3a3a', '#3a5a8a', '#4a7a4a', '#a08040'][j % 4]); X.fill(); ink(1.6, PLUM); } } }
function school() { room({ wall: '#b8a888', wall2: '#a8987a', wx: 3.2, floor: '#8a6a44', floor2: '#6a4e30' });
  setLayer(8, 0); rect(-2.6, -3.6, 3.6, 2.0); fillInk(col('#2e4a3a'), 3, PLUM); rect(-2.7, -1.62, 3.8, .1); fillInk(col('#7a5232'), 2, PLUM);
  staff(-.8, -3.1, 8, 3.0, 1); staff(-.8, -2.45, 8, 3.0, 2); setLayer(8, 0); X.font = '800 .26px Poppins'; X.fillStyle = 'rgba(240,240,230,.9)'; X.fillText('Der Tannenbaum', -2.3, -3.25); }
function meadow(o = {}) {
  const w = o.winter;
  sky(); ridge(4200, w ? '#8a9ab8' : '#7a8ab0', -260, 220, 0.0011, 2.1, .45);
  ridge(1800, w ? '#c8d4e2' : '#6a9a5a', -80, 80, 0.0026, 5.3, .3);
  for (let i = 0; i < 24; i++) pineS(1400, -1300 + i * 110 + rnd(i) * 40, 50 + rnd(i * 5) * 40, w);
  lawn(600, w ? '#dfe6ee' : '#7ab05a');
  for (let i = 0; i < 14; i++) pineS(220, -240 + i * 36 + rnd(i) * 12, 16 + rnd(i * 4) * 10, w);
  lawn(60, w ? '#e3e9f0' : '#86ba62');
  if (o.village) { lhouse(-14, 50, 1.1, '#c9b48a', true); lhouse(13, 58, 1.2, '#b9a07a', true); }
  lawn(12, w ? '#e9eef4' : '#90c46a', -80, 80);
  if (!w) { setLayer(10, 0); for (let i = 0; i < 40; i++) { ell(-9 + rnd(i * 3) * 18, -.05 - rnd(i * 7) * .2, .06, .06); X.fillStyle = ['#ffe14d', '#ff8aa8', '#ffffff'][i % 3]; X.fill(); } }
}
function pineS(z, x, h, snow) { setLayer(z, .3); X.beginPath(); X.moveTo(x, -h); X.lineTo(x + h * .28, 0); X.lineTo(x - h * .28, 0); X.closePath(); X.fillStyle = col('#2a5a40'); X.fill();
  if (snow) { X.beginPath(); X.moveTo(x, -h); X.lineTo(x + h * .1, -h * .64); X.lineTo(x - h * .1, -h * .64); X.closePath(); X.fillStyle = col('#f2f6fa'); X.fill(); } }
function prairie() { sky(); ridge(1800, '#9aa8c0', -30, 30, 0.0026, 5.3, .3); lawn(600, '#c8b860');
  setLayer(60, 0); for (let r = 0; r < 4; r++) { X.beginPath(); X.moveTo(-60, -r * .1); X.lineTo(60, -r * .1); } lawn(60, '#d0c068');
  // farm: red barn + silo + windmill
  setLayer(36, 0); const bx = 9; rect(bx - 3, -4, 6, 4); fillInk(col('#b83a2e'), 2.6, PLUM); X.beginPath(); X.moveTo(bx - 3.4, -4); X.lineTo(bx - 2, -6); X.lineTo(bx + 2, -6); X.lineTo(bx + 3.4, -4); X.closePath(); fillInk(col('#5a3a32'), 2.6, PLUM);
  rect(bx - 1, -2.6, 2, 2.6); fillInk(col('#f2ead8'), 2.4, PLUM); X.beginPath(); X.moveTo(bx - 1, -2.6); X.lineTo(bx + 1, 0); X.moveTo(bx + 1, -2.6); X.lineTo(bx - 1, 0); X.strokeStyle = col('#b83a2e'); lw(4); X.stroke();
  rect(bx + 3.4, -7, 1.6, 7); fillInk(col('#c8ccd6'), 2.4, PLUM); ell(bx + 4.2, -7, .8, .5); X.fill(); ink(2.4, PLUM);
  const wx = -10; X.beginPath(); X.moveTo(wx - .8, 0); X.lineTo(wx, -7); X.lineTo(wx + .8, 0); X.strokeStyle = col('#7a6a5a'); lw(5); X.stroke();
  X.save(); X.translate(wx, -7); X.rotate(T * 1.2); for (let i = 0; i < 8; i++) { X.rotate(PI / 4); rect(0, -.12, 1.6, .24); X.fillStyle = col('#e8e4dc'); X.fill(); ink(1.6, PLUM); } X.restore();
  lawn(12, '#d8c870', -80, 80);
  setLayer(10, 0); for (let i = 0; i < 50; i++) { const x = -9 + rnd(i * 3) * 18; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + Math.sin(T * 2 + i) * .05, -.25 - rnd(i) * .2); X.strokeStyle = col('#a89a40'); lw(2); X.stroke(); } }
function space() { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1238'); g.addColorStop(1, '#3a2a6a'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 120; i++) { X.fillStyle = `rgba(255,255,255,${.4 + .6 * Math.abs(Math.sin(T * 2 + i))})`; X.beginPath(); X.arc(rnd(i * 3) * W, rnd(i * 7) * H, 1 + rnd(i) * 2.5, 0, 2 * PI); X.fill(); } }
function farWorld(o = {}) { if (o.meadow) return meadow(o); if (o.study) return study(); if (o.school) return school(); if (o.prairie) return prairie(); if (o.space) return space(); if (o.village) return village(); return room(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bo = B('origin'), bw = B('why'), bz = B('zarnack'), ba = B('anschuetz'), bb = B('blaetter'), bwo = B('world'), bp = B('payoff');
  const tTann = w('Tannenbaum'), tUrspr = w('ursprünglich'), tKein = w('kein'), tWL = w('Weihnachtslied'), tLiebK = w('Liebeskummer'), tUntreu = w('untreues'), tMaed0 = w('Mädchen'),
    tMel = w('Melodie'), tUralt = w('uralt'), tSchon = w('Schon'), tVierh = w('vierhundert'), tSingt = w('singt'), tTanne1 = w('Tanne', bo.s), tSommer = w('Sommer'), tWinter = w('Winter', bo.s), tGruen = w('grün', bo.s),
    tWeiss = w('Weißt'), tAusg = w('ausgerechnet'), tSie = w('Sie', bw.s), tVerl = w('verliert'), tNadeln = w('Nadeln', bw.s), tNicht = w('nicht', bw.s), tDeshalb = w('Deshalb'), tZeichen = w('Zeichen'), tTreue = w('Treue'), tDarum = w('Darum'), tO2 = w('O', bw.s), tTreu2 = w('treu', bw.s), tBlaetter = w('Blätter', bw.s),
    t1819 = w('1819'), tBerl = w('Berliner'), tLehrer = w('Lehrer'), tZarn = w('Zarnack'), tTraur = w('trauriges'), tLiebesl = w('Liebeslied'), tEin = w('Ein', bz.s), tJung = w('junger'), tVergl = w('vergleicht'), tTreueT = w('treue', bz.s), tSeinem = w('seinem'), tMaed1 = w('Mädchen', bz.s),
    tDoch = w('Doch'), tNur = w('nur', bz.s), tSolange = w('solange'), tSonne = w('Sonne'), tScheint = w('scheint'), tDie2 = w('Die', w('scheint')), tBleibt = w('bleibt', w('scheint')), tDas2 = w('Das', w('scheint')), tGeht = w('geht', w('scheint')),
    tWenige = w('Wenige'), tLeipzig = w('Leipzig'), tErnst = w('Ernst'), tEr = w('Er', ba.s), tErste = w('erste'), tStreicht = w('streicht'), tUntreue2 = w('untreue'), tDichtet = w('dichtet'), tZwei = w('zwei'), tJetzt = w('Jetzt'), tHoff = w('Hoffnung'), tTrost = w('Trost'), tWeih = w('Weihnachten'), t1824 = w('1824'), tDruckt = w('druckt'), tSchulb = w('Schulliederbuch'),
    tWarum3 = w('warum', bb.s), tBl3 = w('Blätter', bb.s), tNad3 = w('Nadeln', bb.s), tDamals = w('Damals'), tEinfach = w('einfach'), tBl4 = w('Blätter', tDamals), tAus = w('Aus', bb.s), tTreu4 = w('treu', bb.s), tGruen4 = w('grün', bb.s),
    tWelt = w('Welt'), tIn = w('In', bwo.s), tAmerika = w('Amerika'), tLandes = w('Landeslied'), tIowa = w('Iowa'), tHeute = w('heute'), tMary = w('Maryland'), t2021 = w('2021'),
    tWenn = w('Wenn'), tBaum = w('Baum', bp.s), tTann5 = w('Tannenbaum', bp.s), tEig = w('Eigentlich'), tTrenn = w('Trennungslied'), tMan = w('Man', bp.s), tMaed5 = w('Mädchen', bp.s), tRaus = w('rausgeschnitten');
  KICKS = [{ t: tTann, a: 6 }, { t: tKein, a: 12 }, { t: tLiebK, a: 9 }, { t: tUntreu, a: 8 }, { t: tVierh, a: 9 }, { t: tSommer, a: 5 }, { t: tWinter, a: 8 }, { t: tGruen, a: 8 },
    { t: tAusg, a: 6 }, { t: tNadeln, a: 8 }, { t: tTreue, a: 10 }, { t: tTreu2, a: 9 }, { t: t1819, a: 9 }, { t: tZarn, a: 6 }, { t: tLiebesl, a: 9 }, { t: tMaed1, a: 6 },
    { t: tScheint, a: 9 }, { t: tBleibt, a: 7 }, { t: tGeht, a: 13 }, { t: tLeipzig, a: 6 }, { t: tErnst, a: 7 }, { t: tErste, a: 6 }, { t: tStreicht, a: 10 }, { t: tZwei, a: 7 },
    { t: tHoff, a: 5 }, { t: tTrost, a: 5 }, { t: tWeih, a: 8 }, { t: t1824, a: 10 }, { t: tBl3, a: 6 }, { t: tNad3, a: 6 }, { t: tBl4, a: 8 }, { t: tGruen4, a: 10 },
    { t: tWelt, a: 8 }, { t: tLandes, a: 9 }, { t: tIowa, a: 7 }, { t: tMary, a: 7 }, { t: t2021, a: 9 }, { t: tTann5, a: 6 }, { t: tTrenn, a: 14 }, { t: tRaus, a: 12 }];
  TREMORS = [{ a: tKein - .1, b: tKein + .6, amp: 2 }, { a: tGeht - .1, b: tGeht + .7, amp: 2.4 }, { a: tTrenn - .1, b: tTrenn + .8, amp: 2.6 }];
  DANGER = [tGeht, tTrenn];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const home = () => { bgPass({ wall: '#8a5a4a', wall2: '#7a4c3e', frames: true }); warmGlow(.45); };
  const singing = (t, t0) => { notes(-.4, -3.0, -2.25, t0, 6, 2.4, .6); };
  SHOTS = [
    // 0a hook: family singing at the tree – "not a Christmas song"
    { s: 0, e: tLiebK - .05, light: () => ({ night: .5 }), cam: C(0, tLiebK, -11.0, -10.0, -2),
      draw: t => { home(); firTree(.85, -2.3, 2.6, { lights: true, balls: true, star: true });
        const shocked = t > tKein;
        person(dad({ x: -1.45, z: -2.66, face: 1, pose: shocked ? 'shock' : 'idle', item: shocked ? null : 'songbook', expr: shocked ? 'shock' : 'grin' }));
        person(kid({ x: -.6, z: -2.6, face: 1, pose: shocked ? 'shock' : 'cheer', expr: shocked ? 'shock' : 'grin' }));
        if (!shocked) singing(t, .2);
        if (t > tTann - .1) label(0, -4.6, -2.2, tTann, 'O TANNENBAUM', .42, '#ffe14d');
        if (t > tKein - .1) stampText(0, -3.9, -2.15, tKein, 'KEIN WEIHNACHTSLIED!', .34); } },
    // 0b love-sickness: maiden walks away
    { s: tLiebK - .05, e: bo.s, light: () => ({ gold: .7 }), cam: C(tLiebK, bo.s, -10.8, -9.8, 2),
      draw: t => { bgPass({ meadow: true }); firTree(-1.9, -2.3, 2.8, {});
        const k = ramp(t, tUntreu, 1.0);
        person(youth({ x: -.7, z: -2.6, face: 1, pose: k > 0 ? 'point' : 'idle', expr: 'worried' }));
        person(maiden({ x: lerp(.5, 1.7, k), z: -2.62, face: k > 0 ? 1 : -1, walk: k > 0 && k < 1 ? t * 9 : null, expr: 'neutral' }));
        heart(-.7, -2.75, -2.3, .55, ramp(t, tLiebK + .2, .4));
        if (t > tLiebK - .1) label(0, -4.6, -2.2, tLiebK, 'LIEBESKUMMER', .46, '#ff8aa8');
        if (t > tUntreu - .1) stampText(0, -3.9, -2.15, tUntreu, 'UNTREUES MÄDCHEN', .29, '#ffffff'); } },
    // 1a ancient melody, villagers sing in the woods
    { s: bo.s, e: tSingt - .05, light: () => ({ gold: .2 }), cam: C(bo.s, tSingt, -11.4, -10.4, -2),
      draw: t => { bgPass({ meadow: true, village: true }); firTree(1.6, -2.3, 3.2, {});
        person(villager({ x: -1.4, z: -2.66, face: 1, pose: 'cheer' })); person(villager({ x: -.55, z: -2.6, face: 1, c: '#6a4a7a', hat: 'scarf', seed: 61, h: 1.6, pose: 'hold', item: 'songbook' })); person(villager({ x: .35, z: -2.64, face: -1, c: '#4a6a4a', hat: 'cap', seed: 62, pose: 'wave' }));
        notes(-.4, -3.0, -2.25, bo.s + .2, 7, 2.6, .6);
        if (t > tMel - .1) label(0, -4.6, -2.2, tMel, 'DIE MELODIE', .4, '#ffffff');
        if (t > tUralt - .1) label(0, -4.05, -2.2, tUralt, 'IST URALT', .32, '#ffe14d');
        if (t > tVierh - .1) stampText(0, -3.4, -2.15, tVierh, 'ÜBER 400 JAHRE!', .42, '#ffe14d'); } },
    // 1b summer / winter – the fir stays green
    { s: tSingt - .05, e: bw.s, light: t => (t < tWinter ? { gold: .25 } : {}), cam: C(tSingt, bw.s, -10.8, -9.8, 2),
      draw: t => { const wi = t >= tWinter; bgPass({ meadow: true, winter: wi }); if (wi) snowfall(70);
        leafTree(-1.4, -2.4, 1.3, wi ? 1.2 : 0, tWinter); firTree(.9, -2.3, 3.0, { snow: wi });
        if (wi) sparkle(.9, -2.0, -2.25, tWinter, .5, 8);
        if (t > tTanne1 - .1) label(.5, -3.55, -2.2, tTanne1, 'DIE TANNE', .3, '#8aff9a');
        if (t > tSommer - .1 && !wi) { sun(-1.4, -4.0, -2.3, .35); stampText(.2, -4.5, -2.15, tSommer, 'SOMMER', .48, '#ffe14d'); }
        if (wi) stampText(.2, -4.5, -2.15, tWinter, 'WINTER', .48, '#bfe4ff');
        if (t > tGruen - .1) stampText(.3, -2.85, -2.1, tGruen, 'IMMER GRÜN!', .36, '#8aff9a'); } },
    // 2a why the fir?
    { s: bw.s, e: tSie - .05, light: () => ({ gold: .15 }), cam: C(bw.s, tSie, -11, -10, -2),
      draw: t => { bgPass({ meadow: true, winter: true }); snowfall(50); firTree(1.0, -2.3, 3.0, { snow: true });
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); qmarks(-.9, -2.0, -2.2, tWeiss, 3, .35);
        if (t > tAusg - .1) { label(0, -4.6, -2.2, tWarumW(), 'WARUM', .36, '#ffffff'); stampText(0, -3.95, -2.15, tAusg, 'AUSGERECHNET DIE TANNE?', .3, '#8aff9a'); } } },
    // 2b leaf tree loses leaves, fir keeps needles
    { s: tSie - .05, e: tDeshalb - .05, light: () => ({}), cam: C(tSie, tDeshalb, -10.6, -9.8, 2),
      draw: t => { bgPass({ meadow: true, winter: true }); snowfall(60);
        leafTree(-1.2, -2.4, 1.3, ramp(t, tSie, 1.2) * 1.2, tSie); firTree(1.0, -2.3, 3.0, { snow: true });
        if (t > tVerl - .1) { label(-.8, -4.55, -2.2, tVerl, 'ANDERE BÄUME', .21, '#ffffff'); crossMark(-.8, -4.0, -2.15, tVerl + .2, .4); }
        if (t > tNadeln - .1) { label(.8, -3.55, -2.2, tNadeln, 'NADELN BLEIBEN', .21, '#8aff9a'); checkMark(.8, -3.0, -2.15, tNicht, .4); } } },
    // 2c sign of faithfulness – couple at the fir, heart
    { s: tDeshalb - .05, e: tDarum - .05, light: () => ({ gold: .45 }), cam: C(tDeshalb, tDarum, -11, -10, -2),
      draw: t => { bgPass({ meadow: true }); firTree(0, -2.3, 3.2, { heart: ramp(t, tZeichen - .2, .4) });
        person(youth({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(maiden({ x: 1.35, z: -2.6, face: -1, pose: 'hold', item: 'flower', expr: 'smile' }));
        if (t > tTreue - .1) stampText(0, -4.35, -2.15, tTreue, 'ZEICHEN DER TREUE', .4, '#ff8aa8'); sparkle(0, -1.7, -2.25, tTreue, 1.0, 7); } },
    // 2d first line: "wie treu sind deine Blätter"
    { s: tDarum - .05, e: bz.s, light: () => ({ gold: .35 }), cam: C(tDarum, bz.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ study: true }); candle(-1.6, -1.3, -2.4, 1.2); setLayer(-2.4, 0); rect(-2.2, -1.3, 4.4, .12); fillInk(col('#6a4428'), 3, PLUM);
        parchment(0, -2.95, -2.3, 3.1, 2.6, eob((t - tDarum) / .35), -.02);
        if (t > tDarum + .1) { txt(0, -3.95, -2.29, .2, 'DER TANNENBAUM'); staff(0, -3.7, -2.29, 2.6, 3); }
        if (t > tO2 - .1) txt(0, -2.95, -2.28, .28, 'O TANNENBAUM,');
        if (t > w('wie', bw.s) - .1) { txt(-.75, -2.45, -2.28, .28, 'WIE'); txt(.8, -2.45, -2.28, .28, 'SIND'); }
        if (t > tTreu2 - .1) stampText(0, -2.45, -2.15, tTreu2, 'TREU', .34, '#ff5a7a');
        if (t > tBlaetter - .1) txt(0, -1.98, -2.28, .28, 'DEINE BLÄTTER!'); } },
    // 3a 1819 Berlin teacher August Zarnack
    { s: bz.s, e: tEin - .05, light: () => ({ night: .35 }), cam: C(bz.s, tEin, -11, -10, -2),
      draw: t => { bgPass({ study: true }); setLayer(-2.4, 0); rect(-.4, -1.0, 2.4, .12); fillInk(col('#6a4428'), 3, PLUM); rect(-.3, -.88, .1, .88); X.fill(); rect(1.8, -.88, .1, .88); X.fill();
        candle(1.6, -1.0, -2.4, 1.0); parchment(.6, -1.08, -2.38, .9, .14, 1, 0);
        person(zarnack({ x: -.9, z: -2.6, face: 1, pose: 'point', item: 'quill', expr: t > tTraur ? 'worried' : 'smile' }));
        stampText(0, -4.6, -2.15, bz.s + .15, '1819', .6, '#ffe14d');
        if (t > tBerl - .1) label(0, -3.85, -2.2, tBerl, 'BERLINER LEHRER', .3, '#ffffff');
        if (t > tZarn - .1) label(0, -3.4, -2.2, tZarn, 'AUGUST ZARNACK', .3, '#ffe14d');
        if (t > tLiebesl - .1) { stampText(.7, -2.45, -2.15, tLiebesl, 'LIEBESLIED', .34, '#ff8aa8'); heart(1.7, -2.0, -2.2, .4, ramp(t, tLiebesl + .3, .4)); } } },
    // 3b young man compares fir and maiden
    { s: tEin - .05, e: tDoch - .05, light: () => ({ gold: .45 }), cam: C(tEin, tDoch, -11.2, -10.2, 2),
      draw: t => { bgPass({ meadow: true }); firTree(-1.25, -2.3, 2.8, {});
        person(youth({ x: 0, z: -2.6, face: t < tSeinem ? -1 : 1, pose: 'point', expr: 'smile' })); person(maiden({ x: 1.2, z: -2.62, face: -1, expr: 'smile', pose: 'wave' }));
        if (t > tTreueT - .1) label(-.95, -3.35, -2.2, tTreueT, 'TREUE TANNE', .24, '#8aff9a');
        if (t > tMaed1 - .1) label(.95, -2.4, -2.2, tMaed1, 'SEIN MÄDCHEN', .24, '#ff8aa8');
        if (t > tVergl - .1) stampText(0, -4.3, -2.15, tVergl, 'VERGLEICH', .44, '#ffe14d'); } },
    // 3c only faithful while the sun shines – then rain
    { s: tDoch - .05, e: tDie2 - .05, light: t => (t < tScheint + .3 ? { gold: .55 } : { night: .45 }), cam: C(tDoch, tDie2, -10.6, -9.8, -2),
      draw: t => { const bad = t > tScheint + .3; bgPass({ meadow: true }); firTree(-1.55, -2.3, 2.8, {});
        if (!bad) sun(1.2, -4.2, -2.35, .4, eob((t - tSonne) / .3)); else { cloud(lerp(2.6, .9, ramp(t, tScheint + .3, .4)), -4.3, -2.35, .6); }
        person(youth({ x: 0, z: -2.6, face: 1, pose: 'idle', expr: bad ? 'worried' : 'smile' }));
        person(maiden({ x: .95, z: -2.62, face: bad ? 1 : -1, expr: bad ? 'neutral' : 'grin', pose: bad ? 'idle' : 'cheer' }));
        if (t > tNur - .1) label(0, -3.4, -2.2, tNur, 'NUR TREU, SOLANGE', .3, '#ffffff');
        if (t > tSonne - .1) stampText(0, -2.85, -2.15, tSonne, 'DIE SONNE SCHEINT', .25, '#ffe14d');
        rain(ramp(t, tScheint + .3, .4)); } },
    // 3d the fir stays, the maiden leaves
    { s: tDie2 - .05, e: ba.s, light: () => ({ night: .5 }), cam: C(tDie2, ba.s, -11, -10.2, 2),
      draw: t => { bgPass({ meadow: true }); cloud(.4, -4.6, -2.4, .7); firTree(-1.4, -2.3, 2.8, {});
        const k = ramp(t, tDas2, 1.3);
        person(youth({ x: -.3, z: -2.6, face: 1, pose: k > 0 ? 'shock' : 'idle', expr: k > .3 ? 'shock' : 'worried' }));
        person(maiden({ x: lerp(.8, 2.6, k), z: -2.62, face: 1, walk: k > 0 && k < 1 ? t * 9 : null, expr: 'neutral' }));
        heart(-.3, -2.75, -2.3, .5, ramp(t, tGeht, .3));
        if (t > tBleibt - .1) { stampText(-1.0, -4.0, -2.15, tBleibt, 'TANNE BLEIBT', .3, '#8aff9a'); }
        if (t > tGeht - .1) stampText(.7, -3.35, -2.1, tGeht, 'MÄDCHEN GEHT', .32, '#ff8a7a');
        rain(1); } },
    // 4a Leipzig teacher Ernst Anschütz
    { s: ba.s, e: tEr - .05, light: () => ({ gold: .2 }), cam: C(ba.s, tEr, -11, -10, -2),
      draw: t => { bgPass({ school: true });
        person(anschuetz({ x: 1.35, z: -2.6, face: -1, pose: t > tErnst ? 'wave' : 'point', item: 'songbook', expr: 'grin' }));
        person(pupil({ x: -1.5, z: -2.5, face: 1 })); person(pupil({ x: -.75, z: -2.55, face: 1, c: '#8a5a3a', hat: 'hair', seed: 63 })); person(pupil({ x: 0, z: -2.5, face: 1, c: '#3a5a8a', seed: 64 }));
        if (t > tWenige - .1) label(0, -4.6, -2.2, tWenige, 'WENIGE JAHRE SPÄTER', .3, '#ffffff');
        if (t > tLeipzig - .1) stampText(0, -4.0, -2.15, tLeipzig, 'LEIPZIG', .46, '#ffe14d');
        if (t > tErnst - .1) label(.6, -3.35, -2.2, tErnst, 'ERNST ANSCHÜTZ', .3, '#8aff9a'); } },
    // 4b keeps verse 1, strikes the maiden, writes two new verses
    { s: tEr - .05, e: tJetzt - .05, light: () => ({ gold: .2 }), cam: C(tEr, tJetzt, -10.6, -9.8, 2),
      draw: t => { bgPass({ study: true }); parchment(.35, -2.95, -2.3, 2.9, 2.5, 1, -.02);
        txt(.35, -3.85, -2.29, .2, 'DER TANNENBAUM');
        txt(-.95, -3.4, -2.29, .2, '1. STROPHE: TANNE', '#3a2a22', 'left'); if (t > tErste) checkMark(1.55, -3.47, -2.2, tErste, .3);
        txt(-.95, -2.95, -2.29, .2, '2. STROPHE: MÄDCHEN', '#3a2a22', 'left'); txt(-.95, -2.55, -2.29, .2, '3. STROPHE: MÄDCHEN', '#3a2a22', 'left');
        strike(-1.0, 1.4, -3.02, -2.25, ramp(t, tStreicht, .5)); strike(-1.0, 1.4, -2.62, -2.25, ramp(t, tStreicht + .3, .5));
        if (t > tUntreue2) crossMark(1.65, -2.8, -2.2, tUntreue2, .4);
        if (t > tZwei - .1) { label(.35, -2.0, -2.2, tZwei, '+ 2 NEUE STROPHEN', .28, '#2a8a3a'); }
        person(anschuetz({ x: -1.75, z: -2.62, face: 1, pose: 'point', item: 'quill', expr: t > tStreicht ? 'grin' : 'smile' })); } },
    // 4c hope, comfort, Christmas
    { s: tJetzt - .05, e: t1824 - .05, light: () => ({ night: .55 }), cam: C(tJetzt, t1824, -11, -10, -2),
      draw: t => { bgPass({ wall: '#6a5a7a', wall2: '#5c4c6c', floor: '#6a4630', floor2: '#523522' }); warmGlow(.55);
        firTree(.2, -2.3, 2.8, { candles: true, apples: true, star: true });
        person(youth({ x: -1.5, z: -2.62, face: 1, pose: 'cheer', expr: 'grin' })); person(pupil({ x: 1.55, z: -2.58, face: -1, pose: 'cheer' }));
        if (t > tHoff - .1) label(-.75, -4.55, -2.2, tHoff, 'HOFFNUNG', .3, '#ffe14d');
        if (t > tTrost - .1) label(.95, -4.55, -2.2, tTrost, 'TROST', .3, '#bfe4ff');
        if (t > tWeih - .1) { stampText(0, -3.95, -2.15, tWeih, 'WEIHNACHTEN!', .46, '#8aff9a'); sparkle(.2, -2.6, -2.25, tWeih, 1.2, 9); } } },
    // 4d 1824 school songbook
    { s: t1824 - .05, e: bb.s, light: () => ({ gold: .2 }), cam: C(t1824, bb.s, -10.8, -10.0, 2),
      draw: t => { bgPass({ school: true });
        bigBook(.95, -2.6, -2.35, 1.6, eob((t - tDruckt + .3) / .4), ['SCHUL-', 'LIEDERBUCH', '1824']);
        person(pupil({ x: -1.6, z: -2.5, face: 1, pose: 'hold', item: 'songbook' })); person(pupil({ x: -.8, z: -2.55, face: 1, c: '#8a5a3a', hat: 'hair', seed: 63, pose: 'hold', item: 'songbook' }));
        notes(-1.2, -2.4, -2.25, t1824 + .3, 6, 1.6, .5);
        stampText(0, -4.55, -2.15, t1824, '1824', .6, '#ffe14d');
        if (t > tSchulb - .1) label(0, -3.85, -2.2, tSchulb, 'IM SCHULLIEDERBUCH', .3, '#ffffff'); } },
    // 5a leaves or needles?
    { s: bb.s, e: tDamals - .05, light: () => ({}), cam: C(bb.s, tDamals, -11, -10.2, -2),
      draw: t => { bgPass({ meadow: true, winter: true }); snowfall(40); firTree(1.1, -2.3, 3.0, { snow: true });
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'shock', expr: 'worried' })); qmarks(-.9, -2.0, -2.2, tWarum3, 3, .3);
        if (t > tBl3 - .1) label(-1.0, -4.55, -2.2, tBl3, 'BLÄTTER?', .36, '#ffe14d');
        if (t > tNad3 - .1) label(1.0, -4.0, -2.2, tNad3, 'NADELN?', .36, '#8aff9a'); } },
    // 5b back then needles were called leaves
    { s: tDamals - .05, e: tAus - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tDamals, x: 0, y: -1.6, z: -6.6, hy: 250, roll: -2 }, { t: tAus, x: 0, y: -1.65, z: -6.0, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ meadow: true }); setLayer(-2.3); X.save(); X.translate(-1.9, -1.6); X.scale(1, 1); setLayer(-2.3);
        X.restore();
        // big fir twig with needles
        setLayer(-2.3, 0); X.beginPath(); X.moveTo(-2.2, -1.3); X.quadraticCurveTo(0, -1.65, 2.0, -1.45); X.strokeStyle = PLUM; lw(14); X.stroke(); X.strokeStyle = col('#6a4a32', 0, 0); lw(9); X.stroke();
        for (let i = 0; i < 26; i++) { const u = i / 25, bx = lerp(-2.0, 1.8, u), by = -1.3 - Math.sin(u * PI) * .3 - u * .1; for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(bx, by); X.lineTo(bx + .12, by + sg * .42); X.strokeStyle = PLUM; lw(10); X.lineCap = 'round'; X.stroke(); X.strokeStyle = col(i === 12 && sg < 0 && t > tBl4 ? '#8aff9a' : '#2d7250', 0, 0); lw(6); X.stroke(); } }
        if (t > tDamals - .1) label(0, -3.0, -2.2, tDamals, 'DAMALS:', .26, '#ffffff');
        if (t > tEinfach - .1) stampText(0, -2.55, -2.15, tEinfach, 'NADEL = BLATT', .25, '#8aff9a');
        if (t > tBl4) { label(0, -.6, -2.2, tBl4, 'BOTANISCH: EIN BLATT', .16, '#ffe14d'); checkMark(0, -2.0, -2.15, tBl4 + .2, .25); } } },
    // 5c treu -> grün
    { s: tAus - .05, e: bwo.s, light: () => ({ gold: .3 }), cam: C(tAus, bwo.s, -10.4, -9.8, 2),
      draw: t => { bgPass({ study: true }); parchment(0, -3.0, -2.3, 3.0, 1.9, 1, -.02);
        txt(0, -3.4, -2.28, .28, 'O TANNENBAUM,');
        txt(-.85, -2.7, -2.28, .28, 'WIE'); txt(.95, -2.7, -2.28, .28, 'SIND …');
        txt(.05, -2.7, -2.28, .32, 'TREU', '#d0283e'); strike(-.4, .5, -2.8, -2.18, ramp(t, tWurde(), .4));
        if (t > tGruen4 - .1) stampText(.05, -2.05, -2.15, tGruen4, 'GRÜN', .5, '#5ae06a');
        if (t > tAus - .1) label(0, -4.4, -2.2, tAus, 'SPÄTER MEIST:', .32, '#ffffff'); } },
    // 6a went around the world
    { s: bwo.s, e: tIn - .05, light: () => ({}), cam: C(bwo.s, tIn, -10.8, -10.0, -2),
      draw: t => { bgPass({ space: true }); globe(0, -2.6, -2.3, 1.15, eob((t - bwo.s) / .5));
        for (let i = 0; i < 6; i++) { const a = T * 1.4 + i * PI / 3; note(Math.cos(a) * 1.45, -2.6 + Math.sin(a) * 1.45 * .5 + .2, -2.25, .9, bwo.s + .2 + i * .1, i); }
        if (t > tMel - .1) label(0, -4.5, -2.2, w('Melodie', bwo.s), 'DIE MELODIE', .34, '#ffffff');
        if (t > tWelt - .1) stampText(0, -.75, -2.15, tWelt, 'UM DIE WELT!', .44, '#ffe14d'); } },
    // 6b America: state song
    { s: tIn - .05, e: tIowa - .05, light: () => ({ gold: .35 }), cam: C(tIn, tIowa, -11, -10.2, 2),
      draw: t => { bgPass({ prairie: true });
        person(farmer({ x: -1.2, z: -2.6, face: 1, pose: 'cheer' })); person(farmer({ x: -.35, z: -2.62, face: 1, c: '#a84a6a', hat: 'bun', seed: 66, h: 1.62, pose: 'hold', item: 'songbook' }));
        person(pupil({ x: .5, z: -2.58, face: -1, hat: 'straw', c: '#5a8a5a', seed: 67, pose: 'cheer' }));
        notes(-.4, -3.0, -2.25, tIn + .2, 7, 2.4, .6);
        if (t > tAmerika - .1) label(0, -4.6, -2.2, tAmerika, 'AMERIKA', .44, '#ffffff');
        if (t > tLandes - .1) stampText(0, -3.95, -2.15, tLandes, 'LANDESLIED!', .44, '#ffe14d'); } },
    // 6c Iowa until today, Maryland until 2021
    { s: tIowa - .05, e: bp.s, light: () => ({ gold: .45 }), cam: C(tIowa, bp.s, -10.8, -10, -2),
      draw: t => { bgPass({ prairie: true });
        signpost2(-1.1, -2.4, 'IOWA'); if (t > tMary - .2) signpost2(1.15, -2.4, 'MARYLAND');
        if (t > tHeute - .1) { label(-1.1, -3.4, -2.2, tHeute, 'BIS HEUTE', .28, '#8aff9a'); checkMark(-1.1, -4.0, -2.15, tHeute + .1, .4); }
        if (t > t2021 - .1) { label(1.15, -3.4, -2.2, t2021, 'BIS 2021', .28, '#ffffff'); crossMark(1.15, -4.0, -2.15, t2021 + .1, .4); }
        person(farmer({ x: -.05, z: -2.6, face: t < tMary ? -1 : 1, pose: 'point', expr: 'grin' })); } },
    // 7a family sings at the tree
    { s: bp.s, e: tEig - .05, light: () => ({ night: .5 }), cam: C(bp.s, tEig, -11, -10, 2),
      draw: t => { home(); firTree(.85, -2.3, 2.6, { lights: true, balls: true, star: true });
        person(dad({ x: -1.5, z: -2.66, face: 1, pose: 'hold', item: 'songbook', expr: 'grin' })); person(lady({ x: -.85, z: -2.64, face: 1, pose: 'cheer', expr: 'grin' })); person(kid({ x: -.2, z: -2.58, face: 1, pose: 'cheer', expr: 'grin' }));
        notes(-.8, -3.1, -2.25, bp.s + .2, 7, 2.4, .6);
        if (t > tTann5 - .1) label(0, -4.6, -2.2, tTann5, 'O TANNENBAUM …', .4, '#ffe14d'); } },
    // 7b actually a break-up song
    { s: tEig - .05, e: tMan - .05, light: () => ({ night: .55 }), cam: C(tEig, tMan, -10.4, -9.6, -3),
      draw: t => { home(); firTree(.85, -2.3, 2.6, { lights: true, balls: true, star: true });
        const sh = t > tTrenn;
        person(dad({ x: -1.5, z: -2.66, face: 1, pose: sh ? 'shock' : 'hold', item: sh ? null : 'songbook', expr: sh ? 'shock' : 'grin' })); person(lady({ x: -.85, z: -2.64, face: 1, pose: sh ? 'shock' : 'cheer', expr: sh ? 'shock' : 'grin' })); person(kid({ x: -.2, z: -2.58, face: 1, pose: sh ? 'shock' : 'cheer', expr: sh ? 'shock' : 'grin' }));
        if (t > tEig - .1) label(0, -4.6, -2.2, tEig, 'EIGENTLICH …', .34, '#ffffff');
        if (sh) { stampText(0, -3.95, -2.15, tTrenn, 'TRENNUNGSLIED!', .46); heart(.85, -1.4, -2.2, .45, ramp(t, tTrenn + .15, .3)); } } },
    // 7c the maiden was cut out – scissors
    { s: tMan - .05, e: bp.e, light: () => ({ night: .4 }), cam: C(tMan, bp.e, -10.6, -9.8, 2),
      draw: t => { home(); const ck = ramp(t, tMaed5, tRaus - tMaed5 + .6), gone = t > tRaus + .7;
        parchment(0, -2.15, -2.45, 3.6, 2.6, 1, 0, '#f2e6c8');
        firTree(-1.05, -2.42, 1.9, { candles: true, star: true });
        person(youth({ x: .05, z: -2.42, face: 1, pose: gone ? 'cheer' : 'idle', expr: gone ? 'grin' : 'smile', h: 1.5 }));
        // dashed cut line around maiden
        setLayer(-2.41, 0); X.setLineDash([.1, .07]); rect(.55, -2.05, .95, 1.95); X.strokeStyle = '#7a5a3a'; X.lineWidth = .03; X.stroke(); X.setLineDash([]);
        if (!gone) person(maiden({ x: 1.02, z: -2.42, face: -1, h: 1.38, expr: ck > .6 ? 'shock' : 'smile' }));
        else { const d = t - tRaus - .7; setLayer(-2.4, 0); X.save(); X.translate(1.02 + d * 1.6, -1.1 + d * d * 2.5); X.rotate(d * 2.4); rect(-.48, -.98, .95, 1.95); X.fillStyle = col('#f2e6c8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
          if (d < 1.5) { X.save(); setLayer(-2.4, 0); person(maiden({ x: 1.02 + d * 1.6, y: d * d * 2.5, z: -2.4, face: -1, h: 1.38, expr: 'shock', lean: d * 140 })); X.restore(); }
          setLayer(-2.42, 0); rect(.55, -2.05, .95, 1.95); X.fillStyle = col('#3a2a32'); X.fill(); }
        // scissors travel along the cut line
        if (t > tMaed5 - .1 && !gone) { const per = ck * 4; let sx, sy; const P = [[.55, -.1], [.55, -2.05], [1.5, -2.05], [1.5, -.1], [.55, -.1]]; const seg = Math.min(3, Math.floor(per)), u = per - seg;
          sx = lerp(P[seg][0], P[seg + 1][0], u); sy = lerp(P[seg][1], P[seg + 1][1], u); scissors(sx, sy, -2.3, .55, Math.abs(Math.sin(t * 14))); }
        if (t > tMaed5 - .1) label(0, -4.25, -2.2, tMaed5, 'DAS MÄDCHEN …', .34, '#ffffff');
        if (t > tRaus - .1) stampText(0, -3.65, -2.15, tRaus, 'RAUSGESCHNITTEN!', .42, '#ffe14d');
        if (gone) sparkle(.05, -1.8, -2.3, tRaus + .8, .35, 7); } },
  ];
  function tWarumW() { return wt('warum', bw.s); }
  function tWurde() { return wt('wurde', bb.s); }
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
