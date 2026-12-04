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
// Die Nordmanntanne & die Zapfenpflücker von Ratscha (Georgien)
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'nordmann') { // top hat + side whiskers (19th-century naturalist)
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(.06 * hw + s * .36 * hw, hy + .14 * HH, .1 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke(); }
    rect(-.62 * hw, top + .08 * HH, 1.24 * hw, .08 * HH); X.fillStyle = col('#1f1c26', 0, 0); X.fill(); X.stroke();
    rect(-.36 * hw, top - .55 * HH, .72 * hw, .65 * HH); X.fillStyle = col('#26222e', 0, 0); X.fill(); X.stroke(); rect(-.36 * hw, top - .02 * HH, .72 * hw, .08 * HH); X.fillStyle = col('#3a6a4a', 0, 0); X.fill();
    X.restore(); return; }
  if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .14 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(HATC, 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(f * .36 * hw, top + .14 * HH, .3 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col(HATC, .4, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'ranger') { // forester: green felt hat with feather
    rect(-.62 * hw, top + .1 * HH, 1.24 * hw, .07 * HH); X.fillStyle = col('#3a5a32', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .12 * HH); X.lineTo(-.28 * hw, top - .24 * HH); X.quadraticCurveTo(0, top - .32 * HH, .28 * hw, top - .24 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#4a6a3a', 0, 0); X.fill(); X.stroke();
    rect(-.35 * hw, top + .02 * HH, .7 * hw, .07 * HH); X.fillStyle = '#6a3a22'; X.fill();
    X.beginPath(); X.moveTo(.3 * hw, top + .04 * HH); X.quadraticCurveTo(.55 * hw, top - .3 * HH, .42 * hw, top - .5 * HH); X.strokeStyle = col('#e8e0d0', 0, 0); X.lineWidth = .05 * hw; X.stroke();
    X.beginPath(); X.ellipse(-.38 * hw, hy + .1 * HH, .14 * hw, .3 * HH, .2, 0, 2 * PI); X.fillStyle = col('#c89a5a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
    X.restore(); return; }
  if (t === 'safety') { // climbing helmet, orange
    X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f07a1a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .1 * HH, hw, .08 * HH); X.fillStyle = col('#c85a10', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .2 * HH); X.lineTo(-.3 * hw, hy + .35 * HH); X.strokeStyle = PLUM; X.lineWidth = .03 * hw; X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
let HATC = '#5a4a3a';
const _person = person;
person = function (p) {
  HATC = p.hc || '#5a4a3a'; _person(p);
  if (p.harness) { setLayer(p.z, 0); X.save(); X.translate(p.x, p.y || 0); X.scale(p.face || 1, 1); X.rotate((p.lean || 0) * PI / 180); const h = p.h || 1.75, k = h / 1.75;
    X.strokeStyle = PLUM; X.lineWidth = .075 * k; X.lineCap = 'round';
    X.beginPath(); X.moveTo(-.17 * k, -1.42 * k); X.lineTo(.17 * k, -1.42 * k); X.moveTo(-.14 * k, -1.3 * k); X.lineTo(.1 * k, -.95 * k); X.moveTo(.14 * k, -1.3 * k); X.lineTo(-.1 * k, -.95 * k); X.stroke();
    X.strokeStyle = col('#f2c230', 0, 0); X.lineWidth = .045 * k; X.stroke(); X.beginPath(); X.moveTo(-.17 * k, -1.42 * k); X.lineTo(.17 * k, -1.42 * k); X.stroke(); X.restore(); }
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'notebook') { rect(r[0] - .16, r[1] - .24, .3, .36); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke(); rect(r[0] - .12, r[1] - .2, .22, .28); X.fillStyle = '#f2e6c4'; X.fill(); return; }
  if (t === 'cone') { coneShape(r[0] + .02, r[1] + .04, .26, 0); return; }
  if (t === 'sack') { X.beginPath(); X.moveTo(r[0] - .2, r[1] + .05); X.quadraticCurveTo(r[0] - .36, r[1] + .6, r[0] + .02, r[1] + .64); X.quadraticCurveTo(r[0] + .38, r[1] + .6, r[0] + .22, r[1] + .05); X.closePath(); X.fillStyle = col('#c8a86a', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) coneShape(r[0] - .1 + i * .1, r[1] + .06, .16, (i - 1) * .3); return; }
  if (t === 'helmetgift') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; X.beginPath(); X.ellipse(cx, cy, .2, .15, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f07a1a', 0, 0); X.fill(); X.stroke(); return; }
  if (t === 'star') { starShape(r[0] + .02, r[1] - .18, .18, 0); return; }
  return _item(t, hands, h, p);
};
const climber = (o) => Object.assign({ c: '#6a5a8a', hat: 'flatcap', hc: '#4a4038', belt: '#4a3a2a', shoe: '#2a1e16', seed: 51, h: 1.72, expr: 'neutral', must: '#2a1a14' }, o);
const climber2 = (o) => Object.assign({ c: '#8a4a3a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e16', seed: 52, h: 1.68, expr: 'smile' }, o);
const climber3 = (o) => Object.assign({ c: '#3a6a6a', hat: 'flatcap', hc: '#2a3a4a', belt: null, shoe: '#2a1e16', seed: 53, h: 1.74, expr: 'grin' }, o);
const nordmann = (o) => Object.assign({ c: '#3a3a52', hat: 'nordmann', belt: null, shoe: '#1e1a20', seed: 54, h: 1.78, expr: 'smile' }, o);
const forester = (o) => Object.assign({ c: '#4a7a42', hat: 'ranger', belt: '#6a3a22', shoe: '#3a2a1e', seed: 55, h: 1.68, expr: 'grin' }, o);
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
function coneShape(x, y, L, rot = 0, k = 0) { // upright fir cone, base at (x,y); k = disintegration 0..1
  X.save(); X.translate(x, y); X.rotate(rot); const w = L * .27;
  X.beginPath(); X.moveTo(0, .02 * L); X.lineTo(0, -L * 1.02); X.strokeStyle = col('#4a3a22', 0, 0); X.lineWidth = L * .07; X.lineCap = 'round'; X.stroke(); // spindle
  const keep = 1 - k;
  if (keep > 0.02) { const top = -L * (0.1 + 0.9 * keep) - L * .02 * keep;
    X.beginPath(); X.moveTo(-w, -L * .08); X.lineTo(-w, top + w); X.quadraticCurveTo(-w, top, 0, top); X.quadraticCurveTo(w, top, w, top + w); X.lineTo(w, -L * .08); X.quadraticCurveTo(0, L * .04, -w, -L * .08); X.closePath();
    X.fillStyle = col('#6f6a36', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(2.4 / S, L * .03); X.stroke();
    X.save(); X.clip(); for (let r = 0; r < 9; r++) { const yy = -L * .08 - r * L * .11; for (let c = -2; c <= 2; c++) { ell(c * w * .5 + (r % 2) * w * .25, yy, w * .3, L * .06); X.strokeStyle = col('#4e4224', 0, 0); X.lineWidth = L * .015; X.stroke(); } } X.restore();
    rect(-w * .55, top + L * .05, w * .25, (-L * .1 - top) * .8); X.fillStyle = 'rgba(255,255,255,.18)'; X.fill(); }
  X.restore();
}
function starShape(x, y, r, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath();
  X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(2.6 / S, r * .08); X.stroke(); X.restore(); }
// stylised Nordmann fir (decorated or plain)
function firTree(x, z, s, o = {}) {
  setLayer(z, o.fog); rect(x - .05 * s, -.14 * s, .1 * s, .16 * s); X.fillStyle = col('#5a3a22'); X.fill(); ink(2.4, PLUM);
  const N = 6;
  for (let i = 0; i < N; i++) { const yb = -s * (.1 + i * .13), w = s * (.36 - i * .052), yt = yb - s * .3;
    X.beginPath(); X.moveTo(x, yt); X.lineTo(x + w, yb);
    for (let j = 0; j <= 8; j++) { const u = j / 8; X.lineTo(x + w - u * 2 * w, yb + (j % 2 ? -.035 * s : .01 * s)); }
    X.closePath(); X.fillStyle = col(['#1d4e36', '#215a3e', '#256244', '#296a4a', '#2d7250', '#317a56'][i]); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(x - w * .1, yt + s * .06); X.lineTo(x - w * .62, yb - .04 * s); X.strokeStyle = col('#4a9a6a'); lw(3); X.stroke(); }
  if (o.lights) { for (let i = 0; i < 26; i++) { const u = rnd(i * 3 + 1), v = rnd(i * 5 + 2); const yy = -s * (.12 + u * .72), ww = s * (.34 - u * .3) * (v * 2 - 1);
    const on = .6 + .4 * Math.sin(T * 4 + i * 1.7); ell(x + ww, yy, .025 * s, .025 * s); X.fillStyle = ['#ffd24a', '#ff6a5a', '#7ad0ff', '#9aff8a'][i % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1;
    lightPool(x + ww, yy, z, .09 * s, '255,210,120', .35 * on); setLayer(z, o.fog); } }
  if (o.balls) for (let i = 0; i < 9; i++) { const u = rnd(i * 7 + 3), v = rnd(i * 11 + 4); const yy = -s * (.15 + u * .6), ww = s * (.3 - u * .26) * (v * 2 - 1);
    ell(x + ww, yy, .035 * s, .035 * s); X.fillStyle = col(['#c8282e', '#f0c030', '#3a6ad0'][i % 3], 0, 0); X.fill(); ink(2, PLUM); }
  if (o.cones) for (let i = 0; i < 5; i++) coneShape(x + (i - 2) * .07 * s, -s * (.88 - Math.abs(i - 2) * .05), .07 * s, 0, o.cones > 1 ? 0 : 0);
  if (o.star !== undefined && o.star !== null) { const [sx, sy, sr] = o.star; starShape(x + sx * s, -s * 1.0 + sy * s, .07 * s, sr); }
}
// giant wild fir for climbing scenes: trunk from 0 to -h, branches every ~1.1 m
function giantFir(x, z, h, o = {}) {
  setLayer(z, o.fog); const hv = (z - cam.z) * 1100 / cam.f + 2, y0 = cam.y - hv, y1 = cam.y + hv; // only draw what is near the view
  const tw = y => .45 * (1 - (-y) / h * .85);
  X.beginPath(); X.moveTo(x - tw(0), 0); X.lineTo(x - tw(-h), -h); X.lineTo(x + tw(-h), -h); X.lineTo(x + tw(0), 0); X.closePath(); X.fillStyle = col('#5a4232'); X.fill(); ink(3, PLUM);
  for (let yy = -1; yy > -h; yy -= .9) { if (yy < y0 || yy > y1 + 2) continue; X.beginPath(); X.moveTo(x - tw(yy) * .6, yy); X.lineTo(x - tw(yy) * .5, yy - .5); X.strokeStyle = col('#3e2c20'); lw(2); X.stroke(); }
  for (let i = 0, yy = -6; yy > -h + .5; i++, yy -= 1.05) {
    if (yy < y0 || yy > y1 + 3) continue; if (o.broken && Math.abs(yy - o.broken[0]) < .5) continue;
    const s = i % 2 ? 1 : -1, L = (1.5 + 2.6 * Math.pow(1 - (-yy) / h, .8)) * (o.short || 1);
    branch(x + s * tw(yy) * .8, yy, s, L, z, o);
  }
  // crown with upright cones
  if (-h + 3 > y0) { for (let k = 0; k < 4; k++) { const yy = -h + k * .7; X.beginPath(); X.moveTo(x, yy - .9); X.lineTo(x + .9 + k * .4, yy + .5); X.lineTo(x - .9 - k * .4, yy + .5); X.closePath(); X.fillStyle = col(['#2d7250', '#296a4a', '#256244', '#215a3e'][k]); X.fill(); ink(2.4, PLUM); }
    if (o.cones !== false) for (let i = 0; i < 6; i++) { if (o.picked && i < o.picked) continue; coneShape(x - 1.1 + i * .44, -h + 1.2 + Math.abs(i - 2.5) * .25, .32, 0, o.k || 0); } }
}
function branch(x, y, s, L, z, o = {}) {
  X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + s * L * .5, y + .05, x + s * L, y + .35); X.strokeStyle = col('#4a3424'); lw(7); X.lineCap = 'round'; X.stroke();
  X.beginPath(); X.moveTo(x, y - .25); X.quadraticCurveTo(x + s * L * .55, y - .32, x + s * L * 1.08, y + .32); X.quadraticCurveTo(x + s * L * .55, y + .45, x + s * .1, y + .3); X.closePath();
  X.fillStyle = col(o.green || '#245c40'); X.fill(); ink(2.2, PLUM);
  X.beginPath(); for (let j = 1; j < 7; j++) { const u = j / 7, bx = x + s * L * u, by = y + .05 + u * u * .3; X.moveTo(bx, by - .22); X.lineTo(bx + s * .18, by + .2); } X.strokeStyle = col('#3c8a5e'); lw(2.2); X.stroke();
}
function ladder(x, z, h, k = 1) { setLayer(z, 0); X.save(); X.translate(x, 0);
  for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .32, 0); X.lineTo(s * .2, -h); X.strokeStyle = PLUM; lw(16); X.stroke(); X.strokeStyle = col('#d8b07a', 0, 0); lw(10); X.stroke(); }
  for (let y = -.35; y > -h; y -= .38) { const ww = .32 - (-y / h) * .12; X.beginPath(); X.moveTo(-ww, y); X.lineTo(ww, y); X.strokeStyle = PLUM; lw(12); X.stroke(); X.strokeStyle = col('#c8a06a', 0, 0); lw(7); X.stroke(); }
  X.restore(); }
function truck(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 9) * .015); X.scale(s, s);
  rect(-3.2, -2.9, 4.6, 2.4); fillInk(col('#eef2f6'), 3, PLUM); rect(-3.2, -1.0, 4.6, .22); X.fillStyle = col('#3a7ac8'); X.fill();
  // snowflake
  X.save(); X.translate(-.9, -1.9); for (let a = 0; a < 3; a++) { X.rotate(PI / 3); X.beginPath(); X.moveTo(-.45, 0); X.lineTo(.45, 0); X.moveTo(.25, -.12); X.lineTo(.33, 0); X.lineTo(.25, .12); X.moveTo(-.25, -.12); X.lineTo(-.33, 0); X.lineTo(-.25, .12); X.strokeStyle = col('#3a7ac8'); lw(5); X.stroke(); } X.restore();
  X.beginPath(); X.moveTo(1.5, -.5); X.lineTo(1.5, -2.2); X.lineTo(2.5, -2.2); X.lineTo(3.0, -1.3); X.lineTo(3.0, -.5); X.closePath(); fillInk(col('#c8382e'), 3, PLUM);
  X.beginPath(); X.moveTo(1.7, -2.0); X.lineTo(2.4, -2.0); X.lineTo(2.8, -1.35); X.lineTo(1.7, -1.35); X.closePath(); X.fillStyle = col('#a8d0ec'); X.fill(); ink(2.4, PLUM);
  for (const wx of [-2.5, -1.6, 2.2]) { ell(wx, -.38, .38, .38); X.fillStyle = col('#26222e'); X.fill(); ink(2.4, PLUM); ell(wx, -.38, .16, .16); X.fillStyle = col('#9aa0ad'); X.fill();
    X.beginPath(); X.moveTo(wx, -.38); X.lineTo(wx + Math.cos(T * 14) * .15, -.38 + Math.sin(T * 14) * .15); X.strokeStyle = PLUM; lw(2); X.stroke(); }
  ell(3.0, -.9, .1, .08); X.fillStyle = '#ffe9a0'; X.fill(); X.restore(); }
function sign(x, y, z, txt, size = .36, bg = '#f2ead8', fg = '#3a2a22') { setLayer(z, 0); X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width + size * .8;
  rect(x - w / 2, y - size * 1.1, w, size * 1.5); fillInk(col(bg, 0, 0), 3, PLUM); X.textAlign = 'center'; X.fillStyle = fg; X.fillText(txt, x, y + size * .05); X.textAlign = 'left'; }
function scales(x, z, n, spread, t0, fall = true) { setLayer(z, 0); for (let i = 0; i < n; i++) { let px = x + (rnd(i * 13) - .5) * spread, py = -.04;
    if (fall) { const d = T - t0 - rnd(i * 5) * .9; if (d < 0) continue; py = Math.min(-.04, -2.6 + d * d * 3.5 + rnd(i) * .6); px += Math.sin(d * 5 + i) * .15 * (py < -.05); }
    X.save(); X.translate(px, py); X.rotate(i + T * (py < -.05 ? 4 : 0)); X.beginPath(); X.moveTo(0, -.07); X.lineTo(.06, 0); X.lineTo(0, .05); X.lineTo(-.06, 0); X.closePath(); X.fillStyle = col('#8a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); } }
function seeds(x, y, z, t0, n = 12) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * .6; if (d < 0) continue;
    const px = x + (rnd(i * 7) - .5) * .6 + Math.sin(d * 3 + i) * .4 + (rnd(i * 9) - .5) * d * 1.2, py = y - .2 + d * .9 - Math.sin(d * 2) * .3; if (py > -.05) continue;
    X.save(); X.translate(px, py); X.rotate(Math.sin(d * 6 + i) * .8); ell(0, 0, .035, .05); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); ell(.09, -.02, .1, .045, .3); X.fillStyle = 'rgba(240,220,170,.9)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); } }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function heightBar(x, z, y0, y1, k, txt) { if (k <= 0) return; setLayer(z, 0); const yy = lerp(y0, y1, k);
  X.beginPath(); X.moveTo(x, y0); X.lineTo(x, yy); X.strokeStyle = PLUM; lw(10); X.stroke(); X.strokeStyle = '#ffe14d'; lw(5); X.stroke();
  for (const q of [y0, yy]) { X.beginPath(); X.moveTo(x - .25 * Math.abs(y1 - y0) / 10, q); X.lineTo(x + .25 * Math.abs(y1 - y0) / 10, q); X.strokeStyle = PLUM; lw(10); X.stroke(); X.strokeStyle = '#ffe14d'; lw(5); X.stroke(); } }

// ---------- worlds ----------
function room(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a5a4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#7a4c3e'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? -2.8, -1.4, 8, 1.4, 1.9, '#24306a');
  setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? -2.8) - .6 + rnd(i * 3) * 1.2, -3.3 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
  floorBoards('#7a5034', '#5a3a24');
}
function caucasus(o = {}) {
  sky(); ridge(4200, '#7a8ab0', -360, 300, 0.0011, 2.1, .45);
  setLayer(4200, .45); for (const px of [-900, -300, 500, 1300]) { X.beginPath(); X.moveTo(px - 260, -300); X.lineTo(px, -620 - rnd(px) * 120); X.lineTo(px + 260, -300); X.closePath(); X.fillStyle = col('#f2f5fa', 0, .3); X.fill(); }
  ridge(1800, o.autumn ? '#5a7a4a' : '#4a7a5a', -120, 110, 0.0026, 5.3, .3);
  for (let i = 0; i < 30; i++) { const x = -1500 + i * 100 + rnd(i) * 40; setLayer(1500, .35); firSil(x, -40 - rnd(i * 3) * 60, 60 + rnd(i * 5) * 40, o.autumn && rnd(i * 9) > .7); }
  lawn(600, o.autumn ? '#8a9a4a' : '#5a9a5a');
  for (let i = 0; i < 16; i++) { setLayer(220, .15); firSil(-260 + i * 34 + rnd(i) * 12, 0, 18 + rnd(i * 4) * 10, o.autumn && rnd(i * 7) > .65); }
  lawn(60, o.autumn ? '#9aa85a' : '#6aaa5a');
  if (o.near !== false) for (const [x, s] of [[-14, 14], [16, 17], [-26, 20], [27, 15]]) firTree(x, 30, s);
  lawn(12, o.autumn ? '#a8b464' : '#78b860', -80, 80);
}
function firSil(x, y, h, gold) { X.beginPath(); X.moveTo(x, y - h); X.lineTo(x + h * .28, y); X.lineTo(x - h * .28, y); X.closePath(); X.fillStyle = col(gold ? '#c89a3a' : '#2a5a40'); X.fill(); }
function racha(o = {}) {
  sky(); ridge(4200, '#8a8ab0', -340, 280, 0.0011, 4.1, .45);
  ridge(1800, '#6a7a4a', -140, 120, 0.0026, 2.3, .3);
  for (let i = 0; i < 30; i++) { setLayer(1500, .3); firSil(-1500 + i * 100 + rnd(i) * 40, -60 - rnd(i * 3) * 60, 70 + rnd(i * 5) * 40, rnd(i * 9) > .6); }
  lawn(600, '#8a9a4a');
  if (o.village) { lhouse(-14, 60, 1.3, '#d8c49a', true); lhouse(12, 70, 1.2, '#c8b08a', true); lhouse(-2, 90, 1.1, '#d0bc92', true); lhouse(24, 52, 1.0, '#b8a07a', true); }
  for (let i = 0; i < 12; i++) { setLayer(200, .12); firSil(-200 + i * 36 + rnd(i) * 12, 0, 20 + rnd(i * 4) * 12, rnd(i * 7) > .5); }
  lawn(40, '#a0a85a');
  if (o.village) { lhouse(5, 24, 1.0, '#e0cca2', true); for (const [x, s] of [[-12, 9], [-20, 12], [18, 11]]) firTree(x, 30, s); }
  lawn(12, '#b0b46a', -80, 80);
}
function road() { sky(); ridge(4200, '#8a9ab8', -200, 160, 0.0012, 2.1, .5); ridge(1800, '#7a9a6a', -60, 60, 0.0026, 5.3, .3); lawn(600, '#8ab070');
  for (let i = 0; i < 14; i++) { setLayer(200, .12); firSil(-260 + i * 40 + rnd(i) * 12, 0, 14 + rnd(i * 4) * 8, false); }
  lawn(30, '#9ab878'); lawn(4, '#5a5a66', -80, 80); setLayer(1.5, 0); for (let x = -40; x < 40; x += 2.4) { const xx = ((x - T * 9) % 80 + 120) % 80 - 40; rect(xx, .25, 1.2, .1); X.fillStyle = '#f2f2e0'; X.fill(); } }
function barn() { room({ wall: '#9a7a52', wall2: '#86683f', wx: 2.8 }); setLayer(7.9, 0);
  for (const y of [-2.4, -3.6]) { rect(-4.5, y, 4.4, .1); fillInk(col('#6a4a2a'), 2, PLUM); for (let i = 0; i < 9; i++) coneShape(-4.2 + i * .48, y, .36, 0); } }
function nursery() { sky(); ridge(1800, '#7a9ab8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#7aa860'); lawn(60, '#86b066'); lawn(8, '#8aa45a', -80, 80); }
function lot() { sky(); ridge(1800, '#3a4a6a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#d8e0ea');
  for (let i = 0; i < 9; i++) firTree(-18 + i * 4.5 + rnd(i) * 1.5, 26, 2.2 + rnd(i * 3) * 1.2);
  setLayer(20, 0); X.beginPath(); for (let x = -14; x <= 14; x += .1) X.lineTo(x, -5.2 + Math.cos(x * .6) * .5); X.strokeStyle = col('#2a2a32'); lw(2); X.stroke();
  for (let i = 0; i < 28; i++) { const x = -13.5 + i, y = -5.2 + Math.cos(x * .6) * .5; ell(x, y + .15, .1, .14); X.fillStyle = ['#ffd24a', '#ff6a5a', '#7ad0ff'][i % 3]; X.fill(); lightPool(x, y + .15, 20, .6, '255,210,120', .4); setLayer(20, 0); }
  lawn(10, '#e8eef4', -60, 60); }
function farWorld(o = {}) { if (o.caucasus) return caucasus(o); if (o.racha) return racha(o); if (o.road) return road(); if (o.barn) return barn(); if (o.nursery) return nursery(); if (o.lot) return lot(); return room(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bo = B('origin'), bw = B('why'), bg = B('georgia'), bj = B('journey'), bf = B('fair'), bz = B('payoff');
  const tBaum = w('Weihnachtsbaum'), tMensch = w('Mensch'), tGekl = w('geklettert'), tVierzig = w('Vierzig'), tOft = w('Oft'), tSeil = w('Seil'),
    tTraegt = w('trägt'), tFinn = w('finnischen'), tAlex = w('Alexander'), tEr = w('Er', bo.s), t1830 = w('1830er-Jahren'), tKauk = w('Kaukasus'), tFrei = w('freier'), tSechzig = w('sechzig'),
    tWeiss = w('Weißt'), tKlett2 = w('klettern', bw.s), tTZ = w('Tannenzapfen'), tAufr = w('aufrecht'), tReif = w('reif'), tZerf = w('zerfallen'), tBoden = w('Boden'), tSchupp = w('Schuppen'), tAlso = w('Also'), tGepfl = w('gepflückt'), tGanz = w('Ganz'), tKrone = w('Krone'),
    tMeist = w('meisten'), tRatscha = w('Ratscha'), tArmen = w('armen'), tGeorg = w('Georgien'), tJeden = w('Jeden'), tKlett3 = w('klettern', bg.s), tDreissig = w('dreißig'), tOft2 = w('Oft', bg.s), tGurt = w('Gurt'), tHelm = w('Helm'), tAeste = w('Äste'), tBrech = w('brechen'), tImmer = w('Immer'), tTod = w('Tod'),
    tKuehl = w('Kühllastern'), tTaus = w('Tausende'), tWesten = w('Westen'), tDaen = w('Dänemark'), tDort = w('Dort'), tTrock = w('trocknen'), tSpring = w('springen'), tSamen2 = w('Samen', bj.s), tBis = w('Bis', bj.s), tSieben = w('sieben'), tJahre = w('Jahre'),
    tFoerst = w('Försterin'), tAend = w('ändern'), tIhre = w('Ihre'), tGurte = w('Gurte'), tHelme = w('Helme'), tTrain = w('Training'), tViermal = w('viermal'), tLohn = w('Lohn'),
    tDieses = w('Dieses'), t33 = w('33'), tMeter3 = w('Meter', bz.s), tUnd = w('Und', bz.s), tLeiter = w('Leiter'), tFluch = w('fluchst'), tSpitze = w('Spitze'), tHaelt = w('hält'), tDenk = w('Denk'), tMann = w('Mann'), tVierzig3 = w('vierzig', bz.s), tGekl3 = w('geklettert', bz.s);
  KICKS = [{ t: tBaum, a: 6 }, { t: tMensch, a: 8 }, { t: tVierzig, a: 13 }, { t: tSeil, a: 10 }, { t: tAlex, a: 7 }, { t: tKauk, a: 7 }, { t: tSechzig, a: 11 },
    { t: tTZ, a: 6 }, { t: tZerf, a: 10 }, { t: tSchupp, a: 7 }, { t: tGepfl, a: 8 }, { t: tKrone, a: 8 },
    { t: tRatscha, a: 7 }, { t: tGeorg, a: 9 }, { t: tDreissig, a: 9 }, { t: tGurt, a: 8 }, { t: tHelm, a: 8 }, { t: tBrech, a: 14 }, { t: tTod, a: 10 },
    { t: tKuehl, a: 7 }, { t: tDaen, a: 9 }, { t: tSpring, a: 8 }, { t: tSieben, a: 8 },
    { t: tFoerst, a: 7 }, { t: tGurte, a: 6 }, { t: tHelme, a: 6 }, { t: tTrain, a: 6 }, { t: tViermal, a: 11 },
    { t: t33, a: 10 }, { t: tFluch, a: 8 }, { t: tHaelt, a: 12 }, { t: tDenk, a: 7 }, { t: tVierzig3, a: 9 }, { t: tGekl3, a: 12 }];
  TREMORS = [{ a: tVierzig - .2, b: tSeil + .8, amp: 2.2 }, { a: tAeste - .2, b: tBrech + 1.0, amp: 3 }, { a: tHaelt - .2, b: tHaelt + .7, amp: 2 }];
  DANGER = [tSeil, tBrech, tTod];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const CH = (t0, t1, y, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: y, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: y - .1, z: b, hy: 245, roll: r * 1.8 }]));
  const home = () => { bgPass({ wall: '#8a5a4a', wall2: '#7a4c3e' }); warmGlow(.45); };
  const TOP = 40; // climbing height in metres
  SHOTS = [
    // 0a hook – your Christmas tree at home
    { s: 0, e: tMensch - .05, light: () => ({ night: .5 }), cam: C(0, tMensch, -11.0, -10.0, -2),
      draw: t => { home(); firTree(.55, -2.3, 2.6, { lights: true, balls: true, star: [0, 0, 0] });
        person(kid({ x: -1.1, z: -2.6, face: 1, pose: t > tBaum ? 'cheer' : 'point', expr: 'grin' })); person(lady({ x: -1.75, z: -2.66, face: 1, expr: 'smile' }));
        if (t > tBaum - .1) { label(0, -4.5, -2.2, tBaum, 'DEIN WEIHNACHTSBAUM', .29, '#ffe14d'); sparkle(.55, -2.9, -2.2, tBaum, .45, 7); } } },
    // 0b … a human climbed a fir for it – camera rises 40 m
    { s: tMensch - .05, e: bo.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tMensch, x: 0, y: -1.6, z: -11.2, hy: 250, roll: 2 }, { t: tVierzig + .1, x: .2, y: -TOP - 1.2, z: -11.4, hy: 250, roll: -2 }, { t: bo.s, x: .2, y: -TOP - 1.3, z: -10.6, hy: 245, roll: -3 }]),
      draw: t => { bgPass({ racha: true }); giantFir(0, -2.2, TOP + 5, { picked: 0 });
        const k = ramp(t, tMensch, tVierzig - tMensch); const py = lerp(-1.2, -TOP, k);
        person(climber({ x: -.3, y: py, z: -2.6, face: 1, pose: t < tVierzig ? (Math.sin(t * 9) > 0 ? 'up' : 'cheer') : 'up', lean: 6, expr: t > tOft ? 'shock' : 'neutral', item: t > tSeil ? null : null }));
        if (t > tMensch - .1 && t < tVierzig) label(0, py - 2.6, -2.2, tMensch, 'EIN MENSCH KLETTERT …', .3, '#ffffff');
        if (t > tVierzig - .1) { stampText(0, -TOP - 4.0, -2.15, tVierzig, '40 METER!', .6, '#ffe14d'); heightBar(1.5, -2.2, -TOP + 3, -TOP - 1.6, ramp(t, tVierzig, .5), ''); }
        if (t > tOft - .1) stampText(0, -TOP - 3.0, -2.15, tOft, 'OFT OHNE SEIL', .38); } },
    // 1a named after a Finnish naturalist
    { s: bo.s, e: tEr - .05, light: () => ({ gold: .1 }), cam: C(bo.s, tEr, -11.2, -10.2, -2),
      draw: t => { bgPass({ caucasus: true }); firTree(1.0, -2.3, 3.2, { cones: 1 });
        person(nordmann({ x: -.7, z: -2.6, face: 1, pose: t > tAlex ? 'hold' : 'idle', item: t > tAlex ? 'notebook' : null, expr: 'smile' }));
        if (t > tTraegt - .1) label(0, -4.6, -2.2, tTraegt, 'NORDMANN-TANNE', .38, '#8aff9a');
        if (t > tFinn - .1) label(0, -4.05, -2.2, tFinn, 'FINNISCHER NATURFORSCHER', .26, '#ffffff');
        if (t > tAlex - .1) label(-.2, -2.6, -2.2, tAlex, 'ALEXANDER VON NORDMANN', .19, '#ffe14d'); } },
    // 1b discovers it in the 1830s in the Caucasus
    { s: tEr - .05, e: tFrei - .05, light: () => ({ gold: .2 }), cam: C(tEr, tFrei, -10.8, -9.8, 2),
      draw: t => { bgPass({ caucasus: true }); firTree(.9, -2.3, 3.0, { cones: 1 });
        person(nordmann({ x: -.9, z: -2.6, face: 1, pose: t > tEr + .3 ? 'point' : 'shock', expr: t > tEr + .3 ? 'grin' : 'shock' }));
        sparkle(.9, -2.2, -2.2, tEr + .2, 1.1, 8);
        if (t > t1830 - .1) label(0, -4.5, -2.2, t1830, 'IN DEN 1830ER-JAHREN', .34, '#ffe14d');
        if (t > tKauk - .1) stampText(0, -3.85, -2.15, tKauk, 'KAUKASUS', .46, '#ffffff'); } },
    // 1c in the wild up to 60 m – man is tiny
    { s: tFrei - .05, e: bw.s, light: () => ({ gold: .15 }), cam: t => keys(t, [{ t: tFrei, x: 0, y: -1.5, z: -10.5, hy: 250, roll: 0 }, { t: tSechzig + .3, x: 0, y: -14, z: -42, hy: 120, roll: 0 }, { t: bw.s, x: 0, y: -14.5, z: -44, hy: 120, roll: 1 }]),
      draw: t => { bgPass({ caucasus: true, near: false }); giantFir(1.4, -2.3, 30, { short: .8 });
        person(nordmann({ x: -.9, z: -2.6, face: 1, pose: 'up', expr: 'shock' }));
        if (t > tSechzig - .1) { heightBar(-3.2, -2.3, 0, -30, ramp(t, tSechzig - .1, .6)); stampText(-1, -25.5, -2.15, tSechzig, 'BIS ZU 60 METER', 1.3, '#ffe14d'); } } },
    // 2a why do you have to climb?
    { s: bw.s, e: tTZ - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tTZ, -11, -10, -2),
      draw: t => { bgPass({ racha: true }); giantFir(1.2, -2.3, 30); person(kid({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        qmarks(-.9, -2.0, -2.2, tWeiss, 3, .35);
        if (t > tKlett2 - .1) { label(0, -4.5, -2.2, tKlett2 - .3, 'WARUM MUSS MAN', .34, '#ffffff'); stampText(0, -3.9, -2.15, tKlett2, 'KLETTERN?', .5, '#8aff9a'); } } },
    // 2b cones stand upright – and fall apart on the tree
    { s: tTZ - .05, e: tBoden - .05, light: () => ({ gold: .25 }), cam: t => keys(t, [{ t: tTZ, x: 0, y: -30.6, z: -7, hy: 250, roll: -2 }, { t: tBoden, x: 0, y: -30.7, z: -6.2, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ racha: true }); setLayer(-2.3); branch(-2.4, -30, 1, 4.6, -2.3, {});
        for (let i = 0; i < 4; i++) { const k = ramp(t, tZerf + i * .15, .9); coneShape(-1.3 + i * .85, -30.08 + (i * .85) * (i * .85) * .01, .75, 0, k); }
        if (t > tZerf) scales(.0, -2.25, 40, 3.6, tZerf - .1, true);
        if (t > tTZ - .1) label(0, -33.0, -2.2, tTZ, 'TANNENZAPFEN', .32, '#ffe14d');
        if (t > tAufr - .1) label(0, -32.6, -2.2, tAufr, 'STEHEN AUFRECHT', .24, '#ffffff');
        if (t > tZerf - .1) stampText(0, -31.85, -2.15, tZerf, 'ZERFALLEN AM BAUM!', .26); } },
    // 2c on the ground only scales
    { s: tBoden - .05, e: tAlso - .05, light: () => ({ gold: .25 }), cam: C(tBoden, tAlso, -10.6, -9.8, 2),
      draw: t => { bgPass({ racha: true }); scales(0, -2.4, 70, 4.5, 0, false); person(kid({ x: -.7, z: -2.6, face: 1, pose: 'shock', expr: 'shock' }));
        if (t > tSchupp - .1) { stampText(0, -4.2, -2.15, tSchupp, 'NUR SCHUPPEN', .44, '#ffffff'); qmarks(-.7, -2.0, -2.2, tSchupp + .2, 3, .3); } } },
    // 2d so they must be picked before – top of the crown
    { s: tAlso - .05, e: bg.s, light: () => ({ gold: .3 }), cam: CH(tAlso, bg.s, -TOP - 1.3, -11, -10, -2),
      draw: t => { bgPass({ racha: true }); giantFir(0, -2.2, TOP + 2, { picked: Math.floor(ramp(t, tGepfl, 1.8) * 3) });
        person(climber({ x: -.42, y: -TOP + .2, z: -2.6, face: 1, pose: t > tGepfl ? 'hold' : 'up', item: t > tGepfl ? 'sack' : null, lean: 4, expr: 'grin' }));
        if (t > tGepfl - .1) stampText(0, -TOP - 4.1, -2.15, tGepfl, 'VORHER PFLÜCKEN!', .42, '#8aff9a');
        if (t > tKrone - .1) label(0, -TOP - 3.2, -2.2, tKrone, 'GANZ OBEN IN DER KRONE', .26, '#ffffff'); } },
    // 3a most seeds come from Racha, Georgia
    { s: bg.s, e: tJeden - .05, light: () => ({ gold: .55 }), cam: C(bg.s, tJeden, -11.4, -10.2, 2),
      draw: t => { bgPass({ racha: true, village: true }); signpost(1.3, -2.4, 'RATSCHA');
        person(climber2({ x: -.4, z: -2.62, face: 1, pose: 'wave', expr: 'smile' })); person(kid({ x: -1.3, z: -2.6, face: 1, hat: 'wool', c: '#5a6a8a', expr: 'smile' }));
        if (t > tMeist - .1) label(0, -4.6, -2.2, tMeist, 'DIE MEISTEN SAMEN', .34, '#ffffff');
        if (t > tRatscha - .1) label(0, -4.05, -2.2, tRatscha, 'AUS RATSCHA', .44, '#ffe14d');
        if (t > tGeorg - .1) stampText(0, -3.4, -2.15, tGeorg, 'GEORGIEN', .42, '#8aff9a'); } },
    // 3b every autumn villagers climb 30–40 m
    { s: tJeden - .05, e: tOft2 - .05, light: () => ({ gold: .6 }), cam: t => keys(t, [{ t: tJeden, x: 0, y: -1.5, z: -11, hy: 250, roll: -1 }, { t: tDreissig, x: 0, y: -33, z: -11, hy: 250, roll: 2 }, { t: tOft2, x: 0, y: -33.2, z: -10.4, hy: 245, roll: 3 }]),
      draw: t => { bgPass({ racha: true }); giantFir(-.2, -2.2, 38); setLayer(-2.2);
        const k = ramp(t, tJeden, tDreissig - tJeden);
        person(climber2({ x: -.42, y: lerp(-.6, -31.2, k), z: -2.6, face: 1, pose: Math.sin(t * 8) > 0 ? 'up' : 'cheer', lean: 6, expr: 'smile' }));
        person(climber3({ x: .4, y: lerp(-.4, -33.2, k * .97), z: -2.62, face: -1, pose: Math.sin(t * 8 + 1) > 0 ? 'up' : 'cheer', lean: -6, expr: 'grin' }));
        if (t > tJeden - .1 && t < tDreissig) label(0, lerp(-.6, -31.2, k) - 4.2, -2.2, tJeden, 'JEDEN HERBST', .38, '#ffe14d');
        if (t > tDreissig - .1) { stampText(0, -37.4, -2.15, tDreissig, '30–40 METER', .56, '#ffe14d'); } } },
    // 3c often no harness, no helmet
    { s: tOft2 - .05, e: tAeste - .05, light: () => ({ gold: .55 }), cam: CH(tOft2, tAeste, -33.3, -8.6, -7.8, -2),
      draw: t => { bgPass({ racha: true }); giantFir(0.1, -2.2, 38);
        person(climber({ x: -.36, y: -32.1, z: -2.6, face: 1, pose: 'up', lean: 5, expr: 'worried' }));
        if (t > tGurt - .1) { label(-.9, -36.4, -2.2, tGurt, 'GURT', .38, '#ffffff'); crossMark(-.9, -35.5, -2.15, tGurt, .45); }
        if (t > tHelm - .1) { label(.9, -36.4, -2.2, tHelm, 'HELM', .38, '#ffffff'); crossMark(.9, -35.5, -2.15, tHelm, .45); } } },
    // 3d branches break – pickers fall to their death (shown only via breaking branch)
    { s: tAeste - .05, e: bj.s, light: t => ({ gold: .3, night: .25 + .35 * ramp(t, tImmer, 1) }), cam: CH(tAeste, bj.s, -33.3, -10.4, -9.4, 3),
      draw: t => { bgPass({ racha: true }); giantFir(.1, -2.2, 38, { broken: [-33.6] });
        const bk = ramp(t, tBrech, .25), fall = Math.max(0, t - tBrech - .25);
        setLayer(-2.2); X.save(); X.translate(.6, -33.6 + fall * fall * 6); X.rotate(bk * .5 + fall * 2); branch(0, 0, 1, 2.2, -2.2, {}); X.restore();
        if (t > tBrech) debris(.8, -33.4, -2.25, tBrech, 8, 2);
        person(climber3({ x: -.34, y: -32.0, z: -2.6, face: 1, pose: t > tBrech ? 'shock' : 'up', lean: -4, expr: t > tBrech ? 'shock' : 'worried' }));
        if (t > tBrech - .1) stampText(0, -36.6, -2.15, tBrech, 'ÄSTE BRECHEN', .5);
        if (t > tImmer - .1) { label(0, -35.75, -2.2, tImmer, 'IMMER WIEDER', .26, '#ffffff'); label(0, -35.25, -2.2, tTod, 'TÖDLICHE STÜRZE', .32, '#ff8a7a'); } } },
    // 4a cones travel thousands of km west in refrigerated trucks
    { s: bj.s, e: tDort - .05, light: () => ({}), cam: C(bj.s, tDort, -11.6, -10.6, 2),
      draw: t => { bgPass({ road: true }); truck(lerp(-.9, .3, ramp(t, bj.s, tDort - bj.s)), -2.3, .44);
        if (t > tTaus - .1) label(0, -4.7, -2.2, tTaus, 'TAUSENDE KILOMETER', .36, '#ffffff');
        if (t > tWesten - .1) { label(-1.25, -3.25, -2.2, tWesten, 'GEORGIEN', .22, '#ffe14d'); arrowPath(-1.25, -3.6, 1.2, -3.6, -2.2, ramp(t, tWesten, tDaen - tWesten + .2), .5); }
        if (t > tDaen - .1) stampText(1.1, -3.95, -2.15, tDaen, 'DÄNEMARK', .3, '#ffffff'); } },
    // 4b they dry, spring open, release seeds
    { s: tDort - .05, e: tBis - .05, light: () => ({ gold: .3 }), cam: C(tDort, tBis, -10.8, -9.8, -2),
      draw: t => { bgPass({ barn: true }); setLayer(-2.4, 0); rect(-1.6, -1.0, 3.2, .12); fillInk(col('#7a5232'), 3, PLUM); rect(-1.5, -.88, .1, .88); X.fill(); rect(1.4, -.88, .1, .88); X.fill();
        for (let i = 0; i < 4; i++) { const k = ramp(t, tSpring + i * .12, .5); setLayer(-2.4, 0); X.save(); X.translate(-1.1 + i * .72, -1.0); X.scale(1 + k * .25, 1); coneShape(0, 0, .55, 0, 0); X.restore();
          if (k > .3) seeds(-1.1 + i * .72, -1.5, -2.35, tSpring + i * .12 + .2, 6); }
        person(forester({ x: 1.5, z: -2.6, face: -1, pose: t > tSamen2 ? 'cheer' : 'idle', hat: 'flatcap', hc: '#6a5a4a', c: '#5a7a9a', seed: 56, expr: 'grin' }));
        if (t > tTrock - .1) label(0, -4.5, -2.2, tTrock, 'TROCKNEN', .4, '#ffffff');
        if (t > tSpring - .1) stampText(0, -3.85, -2.15, tSpring, 'SPRINGEN AUF!', .44, '#ffe14d'); } },
    // 4c 7–10 years until Christmas tree
    { s: tBis - .05, e: bf.s, light: () => ({ gold: .15 }), cam: C(tBis, bf.s, -11, -10.2, 2),
      draw: t => { bgPass({ nursery: true }); const g = ramp(t, tBis, bf.s - tBis);
        for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) firTree(-3.6 + i * 1.2 + (r % 2) * .6, 1.5 + r * 2.2, .2 + g * (1.2 + rnd(i + r * 7) * .4));
        for (let i = 0; i < 4; i++) firTree(-1.8 + i * 1.2, -2.3, .2 + g * (1.6 + rnd(i * 3) * .5));
        if (t > tSieben - .1) { stampText(0, -4.3, -2.15, tSieben, '7–10 JAHRE', .62, '#ffe14d'); }
        if (t > tBis - .1) label(0, -5.1, -2.2, tBis, 'VOM SAMEN ZUM BAUM', .3, '#ffffff'); } },
    // 5a a Danish forester wants to change it
    { s: bf.s, e: tIhre - .05, light: () => ({ gold: .25 }), cam: C(bf.s, tIhre, -11.2, -10.2, -2),
      draw: t => { bgPass({ racha: true }); giantFir(1.6, -2.2, 38);
        person(forester({ x: -.3, z: -2.6, face: 1, pose: t > tAend ? 'point' : 'wave', expr: 'grin' })); person(climber({ x: .75, z: -2.62, face: -1, expr: 'neutral' }));
        if (t > tFoerst - .1) label(0, -4.5, -2.2, tFoerst, 'DÄNISCHE FÖRSTERIN', .36, '#8aff9a');
        if (t > tAend - .1) stampText(0, -3.9, -2.15, tAend, 'WILL DAS ÄNDERN', .36, '#ffffff'); } },
    // 5b harness, helmet, training – 4× pay
    { s: tIhre - .05, e: bz.s, light: () => ({ gold: .45 }), cam: C(tIhre, bz.s, -10.8, -9.8, 2),
      draw: t => { bgPass({ racha: true }); giantFir(1.6, -2.2, 38);
        const eq = t > tGurte;
        person(forester({ x: -1.4, z: -2.62, face: 1, pose: t > tViermal ? 'cheer' : 'point', expr: 'grin' }));
        person(climber({ x: .1, z: -2.6, face: -1, hat: t > tHelme ? 'safety' : 'flatcap', harness: eq, pose: t > tViermal ? 'cheer' : 'idle', expr: t > tViermal ? 'grin' : 'smile' }));
        if (t > tGurte - .1) { label(-1.35, -4.6, -2.2, tGurte, 'GURTE', .26, '#ffffff'); checkMark(-1.35, -4.1, -2.15, tGurte + .1, .35); }
        if (t > tHelme - .1) { label(0, -4.6, -2.2, tHelme, 'HELME', .26, '#ffffff'); checkMark(0, -4.1, -2.15, tHelme + .1, .35); }
        if (t > tTrain - .1) { label(1.35, -4.6, -2.2, tTrain, 'TRAINING', .26, '#ffffff'); checkMark(1.35, -4.1, -2.15, tTrain + .1, .35); }
        if (t > tViermal - .1) { stampText(0, -3.3, -2.15, tViermal, '4× LOHN', .56, '#8aff9a'); coinRain(tViermal, -2.3, 18, .1, 1.4); } } },
    // 6a this year up to 33 € per metre
    { s: bz.s, e: tUnd - .05, light: () => ({ night: .75 }), cam: C(bz.s, tUnd, -11.2, -10.2, -2),
      draw: t => { bgPass({ lot: true }); firTree(.7, -2.3, 2.2, {}); snowfall(60);
        person(dad({ x: -1.0, z: -2.6, face: 1, pose: t > t33 ? 'shock' : 'idle', expr: t > t33 ? 'shock' : 'smile' }));
        if (t > tDieses - .1) label(0, -4.6, -2.2, tDieses, 'NORDMANN-TANNE 2026', .32, '#ffffff');
        if (t > t33 - .1) { setLayer(-2.25, 0); X.save(); X.translate(.7, -2.7); X.rotate(.08 * Math.sin(T * 3)); rect(-.6, -.36, 1.2, .62); fillInk(col('#f2ead8', 0, 0), 3, PLUM); X.font = '800 .36px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText('33 €', 0, .1); X.textAlign = 'left'; X.restore();
          stampText(0, -3.9, -2.15, tMeter3, 'PRO METER!', .44); } } },
    // 6b you curse on the ladder because the star won't hold
    { s: tUnd - .05, e: tDenk - .05, light: () => ({ night: .5 }), cam: C(tUnd, tDenk, -10.6, -9.6, 2),
      draw: t => { home(); const sf = ramp(t, tHaelt, .6);
        firTree(.75, -2.3, 2.6, { lights: true, balls: true, star: t < tHaelt ? [-.02, -.02, .3] : null });
        if (t >= tHaelt) { setLayer(-2.25, 0); const fy = -2.6 + sf * 2.5; if (sf < 1) starShape(.6 - sf * .4, fy, .18, sf * 7); else starShape(.2, -.12, .18, 1.2); }
        ladder(-.55, -2.45, 1.6); person(dad({ x: -.5, y: -1.15, z: -2.5, face: 1, pose: t < tHaelt ? 'point' : 'shock', expr: t > tFluch ? (t > tHaelt ? 'shock' : 'worried') : 'smile' }));
        if (t > tFluch - .1) bubbleText(-1.2, -3.85, -2.2, tFluch, '#@!%', 1.2, '#ffffff', '#c8282e');
        if (t > tLeiter - .1) label(.3, -4.85, -2.2, tLeiter, 'AUF DER LEITER: 1,5 M', .26, '#ffffff'); } },
    // 6c think of the man who climbed 40 m for your tree
    { s: tDenk - .05, e: bz.e, light: () => ({ gold: .65 }), cam: t => keys(t, [{ t: tDenk, x: 0, y: -TOP - 1.4, z: -10.4, hy: 250, roll: -2 }, { t: tGekl3, x: 0, y: -TOP - 1.5, z: -9.8, hy: 245, roll: 2 }, { t: bz.e, x: 0, y: -TOP - 1.5, z: -9.6, hy: 245, roll: 3 }]),
      draw: t => { bgPass({ racha: true }); giantFir(0, -2.2, TOP + 2, { picked: 2 });
        person(climber({ x: -.42, y: -TOP + .2, z: -2.6, face: 1, pose: t > tGekl3 ? 'wave' : 'hold', item: 'sack', lean: 3, expr: 'grin' }));
        if (t > tMann - .1) label(0, -TOP - 4.5, -2.2, tMann, 'DENK AN IHN', .46, '#ffe14d');
        if (t > tVierzig3 - .1) stampText(0, -TOP - 3.7, -2.15, tVierzig3, '40 METER HOCH', .42, '#ffffff');
        if (t > tGekl3 + .5) sparkle(-.7, -TOP - 1.8, -2.2, tGekl3 + .5, .9, 8); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
