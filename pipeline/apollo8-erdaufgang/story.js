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
// Apollo 8 – Erdaufgang an Heiligabend 1968: das berühmteste Foto der Erde stand nicht im Plan
// ---------- hats / figure extras ----------
const _hat2 = hat;
let HEADSET = 0;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'snoopy') { // Apollo-Kommunikationskappe
    X.beginPath(); X.ellipse(0, top + .22 * HH, .54 * hw, .46 * HH, 0, PI * .9, PI * 2.1); X.closePath(); X.fillStyle = col('#f2efe6', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .22 * HH, .54 * hw, .46 * HH, 0, PI * 1.3, PI * 1.7); X.strokeStyle = col('#3a3036', 0, 0); X.lineWidth = .05 * hw; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
    for (const s of [-1, 1]) { ell(s * .5 * hw, hy + .0 * HH, .13 * hw, .2 * HH); X.fillStyle = col('#3a3036', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.48 * hw, hy + .12 * HH); X.quadraticCurveTo(-.3 * hw, hy + .5 * HH, .02 * hw, hy + .34 * HH); X.strokeStyle = '#2a2228'; X.lineWidth = .02; X.stroke();
    ell(.03 * hw, hy + .34 * HH, .04 * hw, .04 * hw); X.fillStyle = '#2a2228'; X.fill(); X.restore(); return; }
  if (t === 'short') { // kurzes Haar
    X.beginPath(); X.ellipse(0, top + .22 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col(f === 2 ? '#6a4a30' : '#3a2a20', 0, 0); X.fill(); X.stroke();
    if (HEADSET) { X.beginPath(); X.arc(0, hy, .52 * hw, PI * 1.05, PI * 1.95); X.strokeStyle = '#2a2a30'; X.lineWidth = .025; X.stroke(); ell(-.5 * hw, hy + .02 * HH, .09 * hw, .14 * HH); X.fillStyle = '#2a2a30'; X.fill();
      X.beginPath(); X.moveTo(-.5 * hw, hy + .1 * HH); X.quadraticCurveTo(-.3 * hw, hy + .45 * HH, .02 * hw, hy + .32 * HH); X.lineWidth = .015; X.stroke(); }
    X.restore(); return; }
  if (t === 'blond') { X.beginPath(); X.ellipse(0, top + .22 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#d8b060', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _person = person;
person = function (p) { HEADSET = p.headset ? 1 : 0; _person(p); HEADSET = 0; };
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'hassel') { const cx = (l[0] + r[0]) / 2 + .04, cy = (l[1] + r[1]) / 2 - .02; X.save(); X.translate(cx, cy);
    rect(-.13, -.13, .24, .22); X.fillStyle = col('#c8ccd4', 0, 0); X.fill(); X.stroke(); rect(-.13, -.13, .24, .05); X.fillStyle = '#2a2830'; X.fill();
    rect(.1, -.08, .26, .13); X.fillStyle = '#1e1c22'; X.fill(); X.stroke(); rect(.33, -.1, .05, .17); X.fillStyle = '#2e2c34'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'clip') { X.save(); X.translate(r[0] + .06, r[1] - .14); X.rotate(.12); rect(-.17, -.22, .34, .44); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke();
    rect(-.14, -.17, .28, .36); X.fillStyle = '#f6f2e6'; X.fill(); X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.1, -.11 + i * .06); X.lineTo(.1, -.11 + i * .06); } X.lineWidth = .012; X.stroke();
    rect(-.06, -.25, .12, .06); X.fillStyle = '#9aa0aa'; X.fill(); X.restore(); return; }
  if (t === 'bible') { X.save(); X.translate((l[0] + r[0]) / 2 + .05, (l[1] + r[1]) / 2 - .06); rect(-.18, -.13, .36, .24); X.fillStyle = col('#2a2236', 0, 0); X.fill(); X.stroke();
    rect(-.15, -.11, .3, .2); X.fillStyle = '#f6f0dc'; X.fill(); X.beginPath(); X.moveTo(0, -.11); X.lineTo(0, .09); X.lineWidth = .012; X.stroke(); X.restore(); return; }
  if (t === 'roll') { X.save(); X.translate(r[0] + .05, r[1] - .06); rect(-.07, -.1, .14, .2); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); rect(-.07, -.1, .14, .04); X.fillStyle = '#2a2228'; X.fill(); X.restore(); return; }
  return _item(t, hands, h, p);
};
const fl = (sd) => -.05 - .05 * Math.sin(T * 1.8 + sd);  // Schwerelosigkeit
const suit = { c: '#e4e6ee', hat: 'snoopy', belt: '#8a94a6', shoe: '#cfd2da' };
const borman = (o) => Object.assign({}, suit, { seed: 11, h: 1.78, expr: 'neutral', jump: fl(1) }, o);
const lovell = (o) => Object.assign({}, suit, { seed: 12, h: 1.76, expr: 'smile', jump: fl(2.2) }, o);
const anders = (o) => Object.assign({}, suit, { seed: 13, h: 1.74, expr: 'smile', jump: fl(3.4) }, o);
const ctrl = (o) => Object.assign({ c: '#eef0f2', hat: 'short', belt: '#3a3a44', shoe: '#1a1a20', seed: 31, h: 1.76, expr: 'smile', headset: 1 }, o);
const eng = (o) => Object.assign({ c: '#f2f2f4', hat: 'short', belt: null, shoe: '#2a2a30', seed: 41, h: 1.3, expr: 'neutral' }, o);
const tech = (o) => Object.assign({ c: '#f2f4f8', hat: 'hard', belt: '#5a6a8a', shoe: '#2a2a30', seed: 51, h: 1.74, expr: 'smile' }, o);
const fan = (o) => Object.assign({ c: '#c8603a', hat: 'fedora', belt: null, shoe: '#2a1e16', seed: 61, h: 1.74, expr: 'grin' }, o);

// ---------- text helpers ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
bubbleText = function (x, y, z, t0, txt, s = 1, fill = '#ffffff', tc = PLUM) {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.font = '800 .62px Poppins'; let w = X.measureText(txt).width; const sc = Math.min(s, 2.7 / (w + .64));
  X.save(); X.translate(x, y); X.scale(k * sc, k * sc); X.textAlign = 'center'; X.textBaseline = 'middle';
  ell(0, 0, w / 2 + .32, .5); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.15, .42); X.lineTo(-.35, .8); X.lineTo(.1, .46); X.fillStyle = fill; X.fill();
  X.fillStyle = tc; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic';
};
function P(x, y, z) { setLayer(z, 0); const M = X.getTransform(); return [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]; }

// ---------- effects ----------
function flash(t0, a = .8, c = '255,255,255') { const u = (T - t0) / .25; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(${c},${a * (1 - u)})`; X.fillRect(0, 0, W, H); }
function starsScreen(n = 160, a = 1, par = 0) { X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sx = ((rnd(i * 3) * (W + 300) - par * (1 + rnd(i) * 2)) % (W + 300) + W + 300) % (W + 300) - 150, sy = rnd(i * 5 + 1) * H * .85, tw = .55 + .45 * Math.sin(T * 2.5 + i * 1.7);
    X.fillStyle = `rgba(255,252,235,${a * tw * (.35 + .65 * rnd(i + 7))})`; X.beginPath(); X.arc(sx, sy, 1.2 + 2.4 * rnd(i + 11) ** 2, 0, 2 * PI); X.fill(); } }
function cross(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - s, y - s); X.lineTo(x - s + 2 * s * Math.min(1, k * 2), y - s + 2 * s * Math.min(1, k * 2));
  if (k > .5) { X.moveTo(x + s, y - s); X.lineTo(x + s - 2 * s * (k - .5) * 2, y - s + 2 * s * (k - .5) * 2); } X.strokeStyle = PLUM; X.lineWidth = .17; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#e02a2a'; X.lineWidth = .11; X.stroke(); }

// ---------- Erde, Mond, Raumschiff ----------
function earth(x, y, z, r, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot ?? -.5); const mono = o.mono;
  const g = X.createRadialGradient(0, 0, r * .9, 0, 0, r * 1.45); g.addColorStop(0, mono ? 'rgba(220,220,220,.35)' : 'rgba(120,180,255,.5)'); g.addColorStop(1, 'rgba(120,180,255,0)'); X.fillStyle = g; X.fillRect(-r * 1.5, -r * 1.5, r * 3, r * 3);
  ell(0, 0, r, r); X.fillStyle = mono ? '#8a8a8a' : '#2f7fd8'; X.fill(); X.save(); X.clip();
  const sp = (o.spin ?? T * .05);
  for (let i = 0; i < 6; i++) { const ax = ((rnd(i * 3) * 2.6 + sp) % 2.6) - 1.3; ell(ax * r, (rnd(i * 5) - .5) * 1.4 * r, r * (.22 + rnd(i) * .2), r * (.15 + rnd(i * 7) * .15), rnd(i * 9));
    X.fillStyle = mono ? '#6a6a6a' : (i % 3 === 2 ? '#c8a86a' : '#5fa85a'); X.fill(); }
  X.strokeStyle = mono ? 'rgba(240,240,240,.9)' : 'rgba(255,255,255,.92)'; X.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const ax = ((rnd(i * 13) * 2.6 + sp * 1.3) % 2.6) - 1.3, ay = (rnd(i * 17) - .5) * 1.6; X.beginPath(); X.arc(ax * r, ay * r, r * (.2 + rnd(i) * .25), PI * (.1 + rnd(i * 2)), PI * (1.0 + rnd(i * 2))); X.lineWidth = r * .09; X.stroke(); }
  X.beginPath(); X.arc(0, 0, r * 1.02, PI / 2, PI * 1.5); X.ellipse(0, 0, r * .12, r * 1.02, 0, PI * 1.5, PI / 2, false); X.fillStyle = 'rgba(4,8,26,.86)'; X.fill();
  X.restore(); ell(0, 0, r, r); X.strokeStyle = PLUM; X.lineWidth = r * .04; X.stroke(); X.restore(); }
function moonGround(o = {}) { // Mondoberfläche (Außenansicht)
  ridge(260, '#6c6c74', -4, 7, 0.02, 1.3, 0); ridge(140, '#7c7c84', -1, 4, 0.04, 4.1, 0);
  lawn(90, '#86868e', -3000, 3000, 0);
  for (let i = 0; i < 26; i++) { const z = 14 + rnd(i * 7) * 80, x = (rnd(i * 3) - .5) * z * 1.1, r = .6 + rnd(i) * 2.4; setLayer(z, 0);
    ell(x, .02, r, r * .2); X.fillStyle = col('#5e5e66', 0, 0); X.fill(); X.beginPath(); X.ellipse(x, .02, r, r * .2, 0, PI * .05, PI * .95); X.strokeStyle = col('#b4b4bc', 0, 0); lw(2.4); X.stroke(); }
  lawn(12, '#909098', -3000, 3000, 0); }
function capsule(x, y, z, s, rot = 0, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .05; X.lineJoin = 'round';
  if (o.burn > 0) { const L = (1.2 + .25 * Math.sin(T * 40)) * o.burn; const g = X.createLinearGradient(0, 1.8, 0, 1.8 + L); g.addColorStop(0, 'rgba(255,250,210,1)'); g.addColorStop(.4, 'rgba(255,180,60,.95)'); g.addColorStop(1, 'rgba(255,90,30,0)');
    X.beginPath(); X.moveTo(-.36, 1.78); X.quadraticCurveTo(0, 1.8 + L * 1.15, .36, 1.78); X.closePath(); X.fillStyle = g; X.fill(); }
  X.beginPath(); X.moveTo(-.24, 1.3); X.lineTo(.24, 1.3); X.lineTo(.4, 1.82); X.lineTo(-.4, 1.82); X.closePath(); X.fillStyle = '#4a4a54'; X.fill(); X.stroke();
  rect(-.56, 0, 1.12, 1.3); const g2 = X.createLinearGradient(-.56, 0, .56, 0); g2.addColorStop(0, '#9aa0aa'); g2.addColorStop(.35, '#eef0f4'); g2.addColorStop(1, '#8a909a'); X.fillStyle = g2; X.fill(); X.stroke();
  X.beginPath(); for (const yy of [.35, .7, 1.0]) { X.moveTo(-.56, yy); X.lineTo(.56, yy); } X.strokeStyle = 'rgba(60,60,80,.5)'; X.lineWidth = .02; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = .05;
  rect(.3, .2, .16, .28); X.fillStyle = '#c8282e'; X.fill();
  X.beginPath(); X.moveTo(-.6, 0); X.lineTo(.6, 0); X.lineTo(.13, -1.05); X.quadraticCurveTo(0, -1.12, -.13, -1.05); X.closePath(); const g3 = X.createLinearGradient(-.6, 0, .6, 0); g3.addColorStop(0, '#b0b6c0'); g3.addColorStop(.4, '#fbfcff'); g3.addColorStop(1, '#a0a6b0'); X.fillStyle = g3; X.fill(); X.stroke();
  for (const [wx, sd] of [[-.21, 11], [.21, 13]]) { X.beginPath(); X.moveTo(wx - .17, -.2); X.lineTo(wx + .17, -.2); X.lineTo(wx + .11, -.62); X.lineTo(wx - .11, -.62); X.closePath(); X.fillStyle = o.lit ? '#ffd88a' : '#1a2238'; X.fill(); X.stroke();
    if (o.faces) { X.save(); X.translate(wx, -.4); X.rotate(-rot); ell(0, 0, .1, .11); X.fillStyle = '#fdf8f3'; X.fill(); X.lineWidth = .02; X.stroke();
      X.beginPath(); X.ellipse(0, -.02, .11, .1, 0, PI, 2 * PI); X.fillStyle = '#f2efe6'; X.fill(); X.stroke(); ell(-.1, .0, .025, .04); X.fillStyle = '#3a3036'; X.fill(); ell(.1, 0, .025, .04); X.fill();
      ell(-.03, .01, .012, .018); X.fillStyle = PLUM; X.fill(); ell(.035, .01, .012, .018); X.fill(); X.beginPath(); X.arc(0, .035, .035, .2 * PI, .8 * PI); X.lineWidth = .012; X.stroke(); X.restore(); X.lineWidth = .05; } }
  X.restore(); }
function space(o = {}) { // Außenansicht am Mond
  X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#02030a'); g.addColorStop(1, '#0a0f26'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  starsScreen(170, o.dark ? .6 : 1, T * 6);
  if (o.earth !== undefined) earth(o.ex ?? 14, lerp(8, -30, o.earth), 220, o.er ?? 12, { rot: -.55 });
  NIGHT = o.dark ? .6 : 0; moonGround(); }
function lunarView(ex, ey, k, wz = 7.95, o = {}) { // Blick durchs Fenster: Mondhorizont + Erde (Höhe k 0..1)
  setLayer(wz, 0); X.fillStyle = '#03040c'; X.fillRect(-3, -6.3, 6, 4.2);
  for (let i = 0; i < 40; i++) { ell(-2.6 + rnd(i * 3) * 5.2, -6.2 + rnd(i * 5) * 3.6, .018 + rnd(i) * .02, .018 + rnd(i) * .02); X.fillStyle = `rgba(255,250,230,${.4 + .5 * Math.abs(Math.sin(T * 2 + i))})`; X.fill(); }
  if (k > 0) earth(ex, lerp(-2.4, ey, k), wz, o.r ?? .62, { rot: -.55, mono: o.mono });
  const R = 30, cy = -2.95 + R; X.beginPath(); X.arc(0, cy, R, 0, 2 * PI); X.fillStyle = o.mono ? '#7a7a7a' : '#8c8c94'; X.fill();
  X.save(); X.clip(); for (let i = 0; i < 14; i++) { const x = -2.6 + rnd(i * 7 + 2) * 5.2 + ((o.drift ? T * .25 : 0) % 1), y = -2.85 + rnd(i * 11) * .7, r = .08 + rnd(i * 3) * .22;
    ell(x, y, r, r * .35); X.fillStyle = o.mono ? '#5e5e5e' : '#6a6a74'; X.fill(); X.beginPath(); X.ellipse(x, y, r, r * .35, 0, PI * .05, PI * .95); X.strokeStyle = '#c0c0c8'; X.lineWidth = .02; X.stroke(); } X.restore(); }
function cabin(o = {}) { // Innenraum der Kapsel
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#181c22'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#56606c'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 1.3) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#4a535e'); lw(3); X.stroke();
  // Fenster
  X.save(); X.beginPath(); X.moveTo(-2.7, -2.25); X.lineTo(2.7, -2.25); X.lineTo(2.2, -6.1); X.lineTo(-2.2, -6.1); X.closePath(); X.clip();
  lunarView(o.ex ?? .9, o.ey ?? -4.7, o.earth ?? 0, 7.95, { drift: o.drift, mono: o.mono }); X.restore();
  setLayer(8, 0); X.beginPath(); X.moveTo(-2.7, -2.25); X.lineTo(2.7, -2.25); X.lineTo(2.2, -6.1); X.lineTo(-2.2, -6.1); X.closePath(); X.strokeStyle = col('#2e343c'); lw(22); X.stroke(); X.strokeStyle = PLUM; lw(4); X.stroke();
  if ((o.earth ?? 0) > .3 && !o.mono) lightPool(o.ex ?? .9, o.ey ?? -4.7, 7.9, 3.2, '140,190,255', .25 * o.earth);
  // Instrumente
  for (const sx of [-1, 1]) { setLayer(6, 0); const x0 = sx < 0 ? -9 : 3.4; rect(x0, -5.4, 5.6, 4.2); X.fillStyle = col('#3a424c'); X.fill(); ink(3, PLUM);
    for (let i = 0; i < 18; i++) { const gx = x0 + .5 + (i % 6) * .85, gy = -4.9 + Math.floor(i / 6) * 1.2; if (i % 4 === 1) { ell(gx + .2, gy + .25, .22, .22); X.fillStyle = col('#e8e6dc'); X.fill(); ink(2, PLUM); X.beginPath(); X.moveTo(gx + .2, gy + .25); X.lineTo(gx + .2 + .16 * Math.cos(T + i), gy + .25 + .16 * Math.sin(T + i)); X.strokeStyle = '#c8282e'; lw(2); X.stroke(); }
      else { rect(gx, gy, .4, .35); X.fillStyle = col('#24282e'); X.fill(); const on = Math.sin(T * (1.5 + rnd(i) * 2) + i) > 0; ell(gx + .2, gy + .17, .07, .07); X.fillStyle = on ? ['#ffcf4a', '#6ae08a', '#ff6a5a'][i % 3] : '#3a3a40'; X.fill(); } } }
  lawn(5, '#2e343c', -40, 40, 0);
}
function hangar() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a4048'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a929e'); X.fill(); X.beginPath(); for (let x = -40; x < 40; x += 1.6) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a828e'); lw(4); X.stroke();
  for (let i = 0; i < 4; i++) { setLayer(9, 0); rect(-7 + i * 4, -9.5, 2.4, .5); X.fillStyle = col('#fff6d8'); X.fill(); }
  lawn(8, '#b8bcc2', -40, 40, 0); for (const z of [6, 4, 2, 0, -2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#a0a4aa'); lw(2); X.stroke(); } }
function lander(x, z, s = 1, k = 0, y = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .06; X.lineJoin = 'round';
  // Beine
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .9, -2.0); X.lineTo(sx * 1.9, -.12); X.moveTo(sx * .9, -1.4); X.lineTo(sx * 1.9, -.12); X.strokeStyle = PLUM; X.lineWidth = .14; X.stroke(); X.strokeStyle = '#c8ccd4'; X.lineWidth = .08; X.stroke(); ell(sx * 1.9, -.08, .32, .08); X.fillStyle = '#d8a838'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  // Abstiegsstufe (Goldfolie)
  X.beginPath(); X.moveTo(-1.2, -2.6); X.lineTo(1.2, -2.6); X.lineTo(1.35, -2.25); X.lineTo(1.2, -1.3); X.lineTo(-1.2, -1.3); X.lineTo(-1.35, -2.25); X.closePath(); X.fillStyle = '#d8a838'; X.fill(); X.lineWidth = .05; X.stroke();
  X.beginPath(); for (let i = 0; i < 9; i++) { X.moveTo(-1.1 + i * .27, -2.55); X.lineTo(-1.05 + i * .27 + Math.sin(i) * .08, -1.35); } X.strokeStyle = 'rgba(140,90,20,.6)'; X.lineWidth = .025; X.stroke();
  // Aufstiegsstufe (fehlt noch teilweise)
  const a = .45 + .55 * k; X.globalAlpha = 1; X.beginPath(); X.moveTo(-.9, -2.6); X.lineTo(.9, -2.6); X.lineTo(.95, -3.4); X.lineTo(.5, -3.9); X.lineTo(-.6, -3.9); X.lineTo(-1.0, -3.3); X.closePath(); X.fillStyle = '#b8bcc4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(-.5, -3.15); X.lineTo(-.15, -3.15); X.lineTo(-.25, -3.55); X.closePath(); X.moveTo(.5, -3.15); X.lineTo(.15, -3.15); X.lineTo(.25, -3.55); X.closePath(); X.fillStyle = '#1e2434'; X.fill(); X.stroke();
  if (a < 1) { X.setLineDash([.12, .1]); rect(-.4, -4.5, .8, .6); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .04; X.stroke(); X.setLineDash([]); }
  X.restore(); }
function scaffoldTower(x, z, h = 4.5) { setLayer(z, 0); X.beginPath(); for (const xx of [x - .6, x + .6]) { X.moveTo(xx, 0); X.lineTo(xx, -h); } for (let y = 0; y > -h; y -= .9) { X.moveTo(x - .6, y); X.lineTo(x + .6, y - .9); X.moveTo(x - .6, y - .9); X.lineTo(x + .6, y - .9); }
  X.strokeStyle = PLUM; lw(6); X.stroke(); X.strokeStyle = col('#e0b030'); lw(3.5); X.stroke(); }
function board() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#141c2c'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2a3346'); X.fill(); X.beginPath(); for (let x = -40; x < 40; x += 1.6) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#252d40'); lw(4); X.stroke();
  lawn(3, '#3a4256', -40, 40, 0); }
function boardPanel(z) { setLayer(z, 0); rect(-2.1, -4.0, 4.2, 2.0); X.fillStyle = '#0c1424'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = '#6a7488'; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 40; i++) { ell(-2 + rnd(i * 3) * 4, -3.95 + rnd(i * 5) * 1.9, .012, .012); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); } }
function rocketIcon(x, y, z, s, rot, c = '#f2f2f4') { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(0, -.5); X.quadraticCurveTo(.16, -.25, .13, .3); X.lineTo(-.13, .3); X.quadraticCurveTo(-.16, -.25, 0, -.5); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(-.13, .15); X.lineTo(-.25, .38); X.lineTo(-.12, .3); X.moveTo(.13, .15); X.lineTo(.25, .38); X.lineTo(.12, .3); X.stroke();
  X.beginPath(); X.moveTo(-.08, .32); X.lineTo(0, .5 + .08 * Math.sin(T * 30)); X.lineTo(.08, .32); X.closePath(); X.fillStyle = '#ffa030'; X.fill(); X.restore(); }
function moonDisc(x, y, z, r) { setLayer(z, 0); ell(x, y, r, r); X.fillStyle = '#b8b8c0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .06; X.stroke(); for (let i = 0; i < 5; i++) { ell(x + (rnd(i * 3) - .5) * r, y + (rnd(i * 5) - .5) * r, r * .14, r * .14); X.fillStyle = '#8a8a94'; X.fill(); } }
function launchSite(o = {}) {
  sky(); lawn(1500, '#3d7099'); ridge(900, '#7a9ab8', -2, 3, .01, 2, .3); lawn(300, '#d8c89a'); lawn(160, '#7a9a5a');
  const lift = o.lift || 0, z = 60, rx = 4.5, base = -lift * lift * 14;
  // Turm
  setLayer(z + 1); X.beginPath(); for (const xx of [rx + 2.2, rx + 3.6]) { X.moveTo(xx, 0); X.lineTo(xx, -22); } for (let y = 0; y > -22; y -= 1.4) { X.moveTo(rx + 2.2, y); X.lineTo(rx + 3.6, y - 1.4); X.moveTo(rx + 2.2, y - 1.4); X.lineTo(rx + 3.6, y - 1.4); }
  X.strokeStyle = col('#b83a2e'); lw(4); X.stroke(); rect(rx + 1.4, -2.2, 3, 2.2); fillInk(col('#7a7a80'), 2.4, PLUM);
  // Rakete (Saturn V, stilisiert)
  setLayer(z); X.save(); X.translate(rx, base);
  if (lift > 0 || o.ign) { const L = 4 + 3 * Math.min(1, lift * 3) + Math.sin(T * 40) * .4; const g = X.createLinearGradient(0, -.2, 0, L); g.addColorStop(0, 'rgba(255,250,215,1)'); g.addColorStop(.35, 'rgba(255,170,50,.95)'); g.addColorStop(1, 'rgba(255,80,20,0)');
    X.beginPath(); X.moveTo(-1.0, -.3); X.quadraticCurveTo(0, L * 1.2, 1.0, -.3); X.closePath(); X.fillStyle = g; X.fill(); }
  const segs = [[0, 6.2, 1.1], [6.2, 10.2, 1.1], [10.2, 12.6, .82], [12.6, 14.2, .6]];
  for (const [a, b, w] of segs) { rect(-w, -b, 2 * w, b - a); fillInk(col('#f4f4f6'), 2.4, PLUM); }
  for (const [y, w] of [[-1.2, 1.1], [-4.6, 1.1], [-8.8, 1.1], [-11.8, .82]]) { rect(-w, y - .5, w, .5); X.fillStyle = col('#1e1c22'); X.fill(); }
  X.beginPath(); X.moveTo(-.6, -14.2); X.lineTo(.6, -14.2); X.lineTo(0, -15.8); X.closePath(); fillInk(col('#e8e8ec'), 2.4, PLUM); X.beginPath(); X.moveTo(0, -15.8); X.lineTo(0, -17); X.strokeStyle = col('#c8282e'); lw(3); X.stroke();
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * 1.1, -1.6); X.lineTo(sx * 1.7, 0); X.lineTo(sx * 1.1, 0); X.closePath(); fillInk(col('#e8e8ec'), 2.2, PLUM); }
  X.restore();
  if (lift > 0 || o.ign) for (let i = 0; i < 16; i++) { const u = ((T * .5 + rnd(i)) % 1), sx = rx + (rnd(i * 3) - .5) * 4 + (rnd(i * 5) > .5 ? 1 : -1) * u * 9, r = 1.2 + u * 3.5; setLayer(z - 2 - rnd(i) * 4);
    ell(sx, -r * .5, r, r * .7); X.fillStyle = col(rnd(i * 9) > .5 ? '#ece6dc' : '#d8d2c8'); X.globalAlpha = .9 * (1 - u * .6); X.fill(); X.globalAlpha = 1; }
  lawn(30, '#86a662', -60, 60); for (let i = 0; i < 26; i++) { setLayer(4 + rnd(i) * 8); const x = -9 + rnd(i * 5) * 18; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + .1 + Math.sin(T * 3 + i) * .06, -.35); X.strokeStyle = col('#5a7a3a'); lw(2); X.stroke(); }
}
function mcc(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e242e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3a4452'); X.fill();
  rect(-5.2, -8.4, 10.4, 4.6); X.fillStyle = col('#0c1620'); X.fill(); ink(4, PLUM);
  // Bahn-Grafik: Erde – Mond
  ell(-3.6, -6.1, .7, .7); X.fillStyle = '#2f7fd8'; X.fill(); ell(3.6, -6.1, .45, .45); X.fillStyle = '#b8b8c0'; X.fill();
  X.beginPath(); X.moveTo(-3, -6.5); X.bezierCurveTo(0, -8, 2.5, -7.4, 3.6, -6.7); X.arc(3.6, -6.1, .6, -PI / 2, PI / 2); X.bezierCurveTo(2.5, -4.8, 0, -4.3, -3, -5.7); X.strokeStyle = 'rgba(120,255,160,.85)'; lw(3); X.stroke();
  const u = (T * .08) % 1; ell(lerp(-3, 3.6, u), -6.5 - Math.sin(u * PI) * 1.2, .1, .1); X.fillStyle = '#ffe14d'; X.fill();
  for (const sx of [-8.5, 6.2]) { rect(sx, -8, 2.3, 3.5); X.fillStyle = col('#0c1620'); X.fill(); ink(3, PLUM); for (let i = 0; i < 8; i++) { rect(sx + .25, -7.6 + i * .38, .6 + rnd(i * 3 + sx) * 1.2, .12); X.fillStyle = 'rgba(120,255,160,.7)'; X.fill(); } }
  lawn(7.5, '#4a4448', -40, 40, 0);
  // Pulte
  setLayer(2.2, 0); rect(-7, -1.15, 14, 1.15); fillInk(col('#8a9098'), 3, PLUM); X.beginPath(); X.moveTo(-7, -1.15); X.lineTo(-6.8, -1.55); X.lineTo(6.8, -1.55); X.lineTo(7, -1.15); X.closePath(); fillInk(col('#a0a6ae'), 3, PLUM);
  for (let i = 0; i < 7; i++) { rect(-6.4 + i * 1.9, -1.0, .9, .5); X.fillStyle = col('#1a2a24'); X.fill(); ink(2, PLUM); rect(-6.3 + i * 1.9, -.9, .5 + .2 * Math.sin(T * 2 + i), .08); X.fillStyle = 'rgba(120,255,160,.8)'; X.fill(); }
}
function livingRoom() { parlor({ wall: '#8a6a4a', wall2: '#7a5a3a' });
  // Baum
  setLayer(6, 0); const tx = -3.2; rect(tx - .1, -.5, .2, .5); X.fillStyle = col('#4a3424'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.2 - k * .6), yb = -.4 - k * .9; X.beginPath(); X.moveTo(tx - w / 2, yb); X.lineTo(tx, yb - 1.5); X.lineTo(tx + w / 2, yb); X.closePath(); X.fillStyle = col(['#24503a', '#2a5a42', '#30644a'][k]); X.fill(); ink(2.4, PLUM); }
  for (let i = 0; i < 12; i++) { const yy = -.6 - rnd(i * 3) * 2.4, ww = (2.2 - (-.4 - yy) / 2.7 * 1.8) * .4; ell(tx + (rnd(i * 5) - .5) * 2 * ww, yy, .07, .07); X.fillStyle = ['#e03a3a', '#f0c030', '#3a7ae0'][i % 3]; X.fill(); }
  ell(tx, -3.25, .14, .14); X.fillStyle = '#ffe14d'; X.fill();
  // Fernseher
  setLayer(4, 0); rect(1.1, -2.3, 2.4, 1.8); fillInk(col('#6a4428'), 3, PLUM); rect(1.3, -2.15, 1.6, 1.3); X.fillStyle = '#0c0e14'; X.fill();
  X.save(); X.beginPath(); X.rect(1.3, -2.15, 1.6, 1.3); X.clip(); X.beginPath(); X.arc(2.1, -.85 + 6, 6.2, 0, 2 * PI); X.fillStyle = '#9a9a9a'; X.fill();
  for (let i = 0; i < 18; i++) { rect(1.3, -2.15 + ((i * .08 + T * .3) % 1.3), 1.6, .015); X.fillStyle = 'rgba(255,255,255,.12)'; X.fill(); } X.restore();
  lightPool(2.1, -1.5, 4, 2.2, '190,210,255', .3 + .1 * Math.sin(T * 9));
  rect(1.6, -.5, .15, .5); X.fillStyle = col('#4a2e1a'); X.fill(); rect(2.85, -.5, .15, .5); X.fill(); }
function gallery() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2420'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#e2d6c2'); X.fill(); rect(-40, -1.2, 80, 1.2); X.fillStyle = col('#c8b8a0'); X.fill();
  lightPool(0, -5, 8, 4, '255,240,200', .35); lawn(7.5, '#8a6a4a', -40, 40, 0); }
function photo(x, y, z, w, k = 1, mono = false, rot = -.04) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  const h = w * .78; rect(-w / 2 - .1, -h / 2 - .1, w + .2, h + .2); X.fillStyle = '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.rect(-w / 2, -h / 2, w, h); X.clip(); X.fillStyle = '#03040a'; X.fillRect(-w / 2, -h / 2, w, h);
  earth(x + w * .12 * k, y - h * .08 * k, z, w * .17 * k, { rot: -.55, mono, spin: 1 }); setLayer(z, 0); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  X.beginPath(); X.arc(0, h * .32 + w * 3, w * 3, 0, 2 * PI); X.fillStyle = mono ? '#7a7a7a' : '#8c8a84'; X.fill(); X.restore(); }
function modernRoom2() { modernRoom(); setLayer(7.9, 0); rect(-2.4, -6.0, 4.8, 2.9); X.fillStyle = '#111'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke();
  X.save(); X.beginPath(); X.rect(-2.3, -5.9, 4.6, 2.7); X.clip(); X.fillStyle = '#02030a'; X.fillRect(-2.3, -5.9, 4.6, 2.7);
  for (let i = 0; i < 30; i++) { ell(-2.3 + rnd(i * 3) * 4.6, -5.9 + rnd(i * 5) * 2.7, .015, .015); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  moonDisc(-.6, -3.6, 7.9, 1.3); earth(1.6, -5.2, 7.9, .35, { rot: -.5 }); X.restore();
  const u = (T * .12) % 1; capsuleMini(lerp(-2.0, 2.0, u), -5.0 + Math.sin(u * PI) * -.2, 7.88, .22); }
function capsuleMini(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(PI / 2); X.scale(s, s); X.beginPath(); X.moveTo(-.6, 0); X.lineTo(.6, 0); X.lineTo(.15, -1); X.lineTo(-.15, -1); X.closePath(); X.fillStyle = '#f0f0f4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke();
  rect(-.5, 0, 1, 1.1); X.fillStyle = '#c8ccd4'; X.fill(); X.stroke(); for (const sx of [-1, 1]) { rect(sx > 0 ? .5 : -2.1, .3, 1.6, .5); X.fillStyle = '#2a3a6a'; X.fill(); X.stroke(); } X.restore(); }
function farWorld(o = {}) {
  if (o.cabin) return cabin(o); if (o.hangar) return hangar(); if (o.board) return board(); if (o.launch) return launchSite(o); if (o.mcc) return mcc(o);
  if (o.home) return livingRoom(); if (o.gallery) return gallery(); if (o.modern) return modernRoom2();
  return space(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bpl = B('plan'), bst = B('start'), bo = B('orbit'), bw = B('why'), br = B('rise'), bj = B('joke'), bf = B('film'), bx = B('xmas'), bs = B('santa'), bfa = B('famous'), bp = B('payoff');
  const tFoto = w('Foto'), tPlan = w('Plan'), tEs = w('Es'), tVers = w('Versehen'), tHeil = w('Heiligabend'),
    t1968 = w('1968'), tMondf = w('Mondfähre'), tFertig = w('fertig'), tDoch = w('Doch'), tSow = w('Sowjets'), tAlso = w('Also'), tApollo = w('Apollo'), tOhne = w('ohne', bpl.s), tFaehre = w('Fähre'),
    t21 = w('21'), tDrei = w('Drei', bst.s), tSat = w('Saturn-Fünf-Rakete'), tAls = w('Als'), tErste = w('erste'), tMondS = w('Mond', bst.s),
    tHeil2 = w('Heiligabend', bo.s), tZehn = w('Zehnmal'), tAuf = w('Auftrag'), tKrater = w('Krater', bo.s), tKrater2 = w('Krater', w('Krater', bo.s) + .2),
    tWeiss = w('Weißt'), tFotos = w('Fotos'), tNied = w('niedrigste'), tPrio = w('Priorität'), tDreimal = w('Dreimal'), tKeiner2 = w('Keiner', bw.s + 4),
    tVierte = w('Vierte'), tKapsel = w('Kapsel'), tDreht = w('dreht'), tPloetz = w('Plötzlich'), tBill = w('Bill'), tOh = w('Oh'), tSchau = w('schau'), tDa = w('Da'), tErdeR = w('Erde', br.s),
    tKomm = w('Kommandant'), tBorman = w('Borman'), tScherzt = w('scherzt'), tNicht = w('Nicht', bj.s), tEing = w('eingeplant'),
    tErst = w('Erst'), tBild = w('Bild'), tSW = w('Schwarzweiß'), tDann = w('Dann'), tSchnell = w('Schnell'), tFarb = w('Farbfilm'), tJim = w('Jim'), tRolle = w('Rolle'), tKlick = w('Klick'),
    tAbend = w('Abend'), tLive = w('live'), tSchoepf = w('Schöpfungsgeschichte'), tDieX = w('Die', bx.s + 1), tGroesste = w('größte'), tZuh = w('Zuhörerschaft'),
    tWeihn = w('Weihnachtstag'), tZuend = w('zündet'), tTrieb = w('Triebwerk'), tHeim = w('Heimreise'), tLovellS = w('Lovell', bs.s), tEsS = w('Es', bs.s), tWM = w('Weihnachtsmann'),
    tFotoF = w('Foto', bfa.s), tErdauf = w('Erdaufgang'), tBer = w('berühmtesten'), tJahrh = w('Jahrhunderts'), tUndF = w('Und', bfa.s), t2026 = w('2026'), tWieder = w('wieder'), tUm = w('um', bfa.s),
    tAndersP = w('Anders', bp.s), tKamen = w('kamen'), tErk = w('erkunden'), tUndP = w('Und', bp.s), tEntd = w('entdeckten'), tErdeP = w('Erde', bp.s), tGanz = w('Ganz'), tPlanP = w('Plan', bp.s);
  KICKS = [{ t: tPlan, a: 9 }, { t: tVers, a: 10 }, { t: t1968, a: 6 }, { t: tFertig, a: 9 }, { t: tSow, a: 8 }, { t: tOhne, a: 10 }, { t: t21, a: 6 }, { t: tSat, a: 8 }, { t: tErste, a: 9 },
    { t: tZehn, a: 7 }, { t: tKrater, a: 5 }, { t: tWeiss, a: 6 }, { t: tNied, a: 9 }, { t: tKeiner2, a: 10 }, { t: tDreht, a: 7 }, { t: tOh, a: 10 }, { t: tErdeR, a: 12 }, { t: tNicht, a: 8 }, { t: tEing, a: 8 },
    { t: tBild, a: 7 }, { t: tFarb, a: 9 }, { t: tKlick, a: 12 }, { t: tLive, a: 7 }, { t: tGroesste, a: 9 }, { t: tZuend, a: 10 }, { t: tWM, a: 12 }, { t: tErdauf, a: 9 }, { t: tJahrh, a: 8 }, { t: t2026, a: 9 },
    { t: tErk, a: 6 }, { t: tErdeP, a: 12 }, { t: tPlanP, a: 14 }];
  TREMORS = [{ a: tAls - .3, b: bo.s, amp: 5 }, { a: tZuend - .1, b: tHeim + .6, amp: 2.6 }, { a: tOh - .1, b: tErdeR + .6, amp: 1.2 }];
  DANGER = [tFertig, tNied];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const SPC = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .3, y: -1.6, z: b, hy: 245, roll: r * 1.6 }]));
  SHOTS = [
    // H1 berühmtestes Foto – stand auf keinem Plan
    { s: 0, e: tEs - .05, light: () => ({ night: .25 }), cam: C(0, tEs, -10.4, -9.6, -2),
      draw: t => { bgPass({ cabin: true, earth: .85 + .15 * ramp(t, 0, 2.5) });
        person(anders({ x: -.9, z: -2.6, face: 1, pose: 'hold2', item: 'hassel', expr: 'grin' })); person(borman({ x: 1.45, z: -2.62, face: -1, pose: 'hold', item: 'clip', expr: 'neutral' }));
        label(0, -4.85, -2.2, tFoto - .1, 'DAS BERÜHMTESTE FOTO', .42, '#ffffff');
        if (t > tPlan - .1) stampText(0, -4.15, -2.15, tPlan, 'IN KEINEM PLAN!', .5, '#ffe14d'); } },
    // H2 aus Versehen – Heiligabend
    { s: tEs - .05, e: bpl.s, light: () => ({}), cam: SPC(tEs, bpl.s, -10.6, -9.6, 2), fx: () => flash(tVers, .7),
      draw: t => { bgPass({ earth: 1, ex: 10, er: 13 }); const u = (t - tEs) / 2.2;
        capsule(lerp(-1.2, .2, u), -2.0, -2.6, .95, PI / 2 - .25, { faces: true, lit: t > tVers && t < tVers + .3 });
        label(0, -4.85, -2.2, tEs, 'ENTSTANDEN…', .46, '#ffffff');
        if (t > tVers - .1) stampText(0, -4.15, -2.15, tVers, 'AUS VERSEHEN!', .5, '#ffe14d');
        if (t > tHeil - .1) label(0, -.4, -2.2, tHeil, 'HEILIGABEND 1968', .36, '#ffe14d'); } },
    // P1 1968: Mondfähre nicht fertig
    { s: bpl.s, e: tDoch - .05, light: () => ({}), cam: C(bpl.s, tDoch, -10.4, -9.6, -2),
      draw: t => { bgPass({ hangar: true }); scaffoldTower(-3.2, 3, 4.6); lander(0, 3, 1.0, 0);
        person(tech({ x: -1.5, z: -2.6, face: 1, pose: t > tFertig ? 'shock' : 'point', expr: t > tFertig ? 'worried' : 'smile' })); person(tech({ x: 1.5, z: -2.62, face: -1, pose: 'hold', item: 'hammer', expr: t > tFertig ? 'worried' : 'smile', seed: 52, c: '#e8ecf2' }));
        label(0, -4.85, -2.2, t1968 - .1, '1968', .62, '#ffffff');
        if (t > tMondf - .1) label(0, -4.3, -2.2, tMondf, 'DIE MONDFÄHRE', .3, '#ffe14d');
        if (t > tFertig - .1) stampText(0, -3.65, -2.15, tFertig, 'NICHT FERTIG!', .5, '#ff8a6a'); } },
    // P2 vor den Sowjets am Mond sein
    { s: tDoch - .05, e: tAlso - .05, light: () => ({ night: .2 }), cam: C(tDoch, tAlso, -10.4, -9.6, 2),
      draw: t => { bgPass({ board: true }); boardPanel(-2.45); const u = ramp(t, tDoch, tAlso - tDoch);
        earth(-1.6, -3.0, -2.45, .38, { rot: -.3 }); moonDisc(1.6, -3.3, -2.45, .3);
        rocketIcon(lerp(-1.1, 1.1, u), -3.55 + Math.sin(u * PI) * -.15, -2.44, .5, PI / 2 - .2, '#f2f2f4'); rocketIcon(lerp(-1.1, .95, u * .97), -2.55 - Math.sin(u * PI) * .05, -2.44, .5, PI / 2 + .1, '#e05a4a');
        label(-.2, -3.85, -2.4, tDoch, 'USA', .16, '#ffffff'); label(-.2, -2.15, -2.4, tDoch, 'UdSSR', .16, '#ff8a6a');
        person(eng({ x: -1.5, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(eng({ x: 1.55, z: -2.6, face: -1, pose: 'idle', expr: 'neutral', seed: 42, hat: 'blond' }));
        label(0, -4.85, -2.2, tDoch - .1, 'WETTLAUF ZUM MOND', .44, '#ffffff');
        if (t > tSow - .1) stampText(0, -4.3, -2.15, tSow, 'VOR DEN SOWJETS!', .4, '#ffe14d'); } },
    // P3 Apollo 8 fliegt ohne Fähre hin
    { s: tAlso - .05, e: bst.s, light: () => ({ night: .2 }), cam: C(tAlso, bst.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ board: true }); boardPanel(-2.45); setLayer(-2.45, 0); earth(-1.55, -3.0, -2.45, .38, { rot: -.3 }); moonDisc(1.5, -3.0, -2.45, .3);
        const path = u => { if (u < .45) { const v = u / .45; return [lerp(-1.1, 1.3, v), -3.0 - Math.sin(v * PI) * .55]; } if (u < .6) { const a = PI + (u - .45) / .15 * 2 * PI; return [1.5 + Math.cos(a) * .45, -3.0 + Math.sin(a) * .45]; } const v = (u - .6) / .4; return [lerp(1.3, -1.1, v), -3.0 + Math.sin(v * PI) * .55]; };
        setLayer(-2.45, 0); X.beginPath(); for (let i = 0; i <= 60; i++) { const q = path(i / 60); X.lineTo(q[0], q[1]); } X.setLineDash([.08, .07]); X.strokeStyle = 'rgba(255,225,120,.8)'; X.lineWidth = .03; X.stroke(); X.setLineDash([]);
        const q = path(clamp((t - tAlso) / 1.6, 0, 1) * .5); rocketIcon(q[0], q[1], -2.44, .45, PI / 2 - .3, '#f2f2f4');
        if (t > tFaehre - .2) { lander(0, -2.43, .17, 0, -2.2); cross(0, -2.55, -2.42, .3, ramp(t, tFaehre - .1, .4)); }
        person(eng({ x: -1.5, z: -2.6, face: 1, pose: t > tOhne ? 'cheer' : 'point', expr: 'grin' })); person(eng({ x: 1.55, z: -2.6, face: -1, pose: t > tOhne ? 'shock' : 'idle', expr: t > tOhne ? 'shock' : 'neutral', seed: 42, hat: 'blond' }));
        label(0, -4.85, -2.2, tApollo - .1, 'APOLLO 8', .62, '#ffffff');
        if (t > tOhne - .1) stampText(0, -4.15, -2.15, tOhne, 'OHNE MONDFÄHRE!', .44, '#ffe14d'); } },
    // S1 21. Dezember – Saturn V
    { s: bst.s, e: tAls - .05, light: () => ({ gold: .35 }), cam: C(bst.s, tAls, -10.6, -9.6, -2),
      draw: t => { bgPass({ launch: true }); const wk = (t - bst.s) * 7;
        person(borman({ x: -1.6 + (t - bst.s) * .12, z: -2.6, face: 1, walk: wk, jump: 0, expr: 'neutral' })); person(lovell({ x: -.4 + (t - bst.s) * .12, z: -2.62, face: 1, walk: wk + 1, jump: 0, expr: 'smile' })); person(anders({ x: .8 + (t - bst.s) * .12, z: -2.64, face: 1, walk: wk + 2, jump: 0, expr: 'grin' }));
        label(0, -4.85, -2.2, t21 - .1, '21. DEZEMBER 1968', .44, '#ffffff');
        if (t > tDrei - .1) label(0, -4.3, -2.2, tDrei, '3 ASTRONAUTEN', .3, '#ffe14d');
        if (t > tSat - .1) stampText(0, -3.65, -2.15, tSat, 'SATURN V', .5, '#ffe14d'); } },
    // S2 Start – erste Menschen zum Mond
    { s: tAls - .05, e: bo.s, light: () => ({ gold: .35 }), cam: C(tAls, bo.s, -10.2, -9.6, 3), fx: () => flash(tAls, .4, '255,220,160'),
      draw: t => { bgPass({ launch: true, ign: true, lift: ramp(t, tAls, 2.4) * .9 }); lightPool(4, -2, 40, 18, '255,190,90', .35);
        person(fan({ x: -1.5, z: -2.6, face: 1, pose: t > tErste ? 'cheer' : 'shock', expr: t > tErste ? 'grin' : 'shock' })); person(fan({ x: -.3, z: -2.64, face: 1, pose: 'point', hat: 'bun', c: '#3a8a8a', seed: 62, expr: 'shock', h: 1.66 }));
        person(fan({ x: 1.45, z: -2.62, face: -1, pose: t > tErste ? 'up' : 'shock', hat: 'cap', c: '#4a6a9a', seed: 63, expr: t > tErste ? 'grin' : 'shock' }));
        label(0, -4.85, -2.2, tAls - .05, 'ALS ERSTE MENSCHEN', .42, '#ffffff');
        if (t > tMondS - .1) stampText(0, -4.15, -2.15, tMondS, 'BIS ZUM MOND!', .5, '#ffe14d'); } },
    // O1 Heiligabend: 10 Runden
    { s: bo.s, e: tAuf - .05, light: () => ({}), cam: SPC(bo.s, tAuf, -10.4, -9.6, -2),
      draw: t => { bgPass({}); const u = (t - bo.s) / (tAuf - bo.s); capsule(lerp(-1.4, 1.2, u), -2.2 - Math.sin(u * PI) * .3, -2.6, .85, PI / 2, { faces: true });
        label(0, -4.85, -2.2, tHeil2 - .1, 'HEILIGABEND', .5, '#ffffff');
        if (t > tZehn - .1) { const n = Math.min(10, 1 + Math.floor(clamp((t - tZehn) / 1.2, 0, 1) * 9.99)); stampText(0, -4.15, -2.15, tZehn, `RUNDE ${n} / 10`, .44, '#ffe14d'); } } },
    // O2 Auftrag: den Mond studieren
    { s: tAuf - .05, e: bw.s, light: () => ({ night: .25 }), cam: C(tAuf, bw.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ cabin: true, earth: 0, drift: true });
        person(anders({ x: -1.5, z: -2.6, face: 1, pose: 'hold2', item: 'hassel', expr: 'smile' })); person(lovell({ x: .05, z: -2.64, face: 1, pose: 'hold', item: 'clip', expr: 'neutral' })); person(borman({ x: 1.55, z: -2.62, face: -1, pose: 'point', expr: 'neutral' }));
        label(0, -4.85, -2.2, tAuf - .1, 'AUFTRAG: DER MOND', .44, '#ffffff');
        if (t > tKrater - .1) stampText(0, -4.15, -2.15, tKrater, t > tKrater2 ? 'KRATER FÜR KRATER' : 'KRATER…', .42, '#ffe14d'); } },
    // W1 warum keiner die Erde fotografierte – niedrigste Priorität
    { s: bw.s, e: tDreimal - .05, light: () => ({ night: .25 }), cam: C(bw.s, tDreimal, -10.4, -9.6, -2),
      draw: t => { bgPass({ cabin: true, earth: 0 }); qmarks(0, -2.4, -2.3, tWeiss + .2, 3, .26);
        person(lovell({ x: -1.55, z: -2.6, face: 1, pose: 'hold', item: 'clip', expr: 'neutral' })); person(borman({ x: 1.55, z: -2.62, face: -1, pose: 'idle', expr: 'neutral' }));
        // Flugplan
        const k = gk(tFotos - .2); if (t > tFotos - .2) { setLayer(-2.4, 0); X.save(); X.translate(0, -3.0); X.scale(k, k); X.rotate(.03); rect(-.95, -1.0, 1.9, 2.0); X.fillStyle = '#f6f2e6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
          X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('FLUGPLAN', 0, -.72); X.font = '800 .12px Poppins'; X.textAlign = 'left';
          ['1  MONDKRATER', '2  LANDEPLÄTZE', '3  NAVIGATION', '4  MONDKRATER', '5  …', '9  ERDE'].forEach((s, i) => { X.fillStyle = i === 5 ? '#c8282e' : '#3a3040'; X.fillText(s, -.78, -.42 + i * .24); });
          X.restore(); X.textAlign = 'left'; }
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM KEIN ERDFOTO?', .42, '#ffffff');
        if (t > tNied - .1) stampText(0, -4.15, -2.15, tNied, 'NIEDRIGSTE PRIORITÄT', .38, '#ff8a6a'); } },
    // W2 dreimal ging sie auf – keiner sah hin
    { s: tDreimal - .05, e: br.s, light: () => ({ night: .25 }), cam: C(tDreimal, br.s, -10.4, -9.8, 2),
      draw: t => { const v = clamp((t - tDreimal) / (tKeiner2 - tDreimal), 0, 1) * 3, e = Math.sin((v % 1) * PI) * (v < 3 ? 1 : 0);
        bgPass({ cabin: true, earth: e, ex: -.6 + (v % 1) * 1.6, ey: -4.5 });
        person(anders({ x: -1.55, z: -2.6, face: -1, pose: 'hold', item: 'clip', expr: 'neutral' })); person(lovell({ x: 0, z: -2.64, face: -1, pose: 'hold', item: 'clip', expr: 'neutral' })); person(borman({ x: 1.55, z: -2.62, face: 1, pose: 'hold', item: 'clip', expr: 'neutral' }));
        label(0, -4.85, -2.2, tDreimal - .1, `ERDAUFGANG ${Math.min(3, Math.floor(v) + 1)}×`, .46, '#ffffff');
        if (t > tKeiner2 - .1) stampText(0, -4.15, -2.15, tKeiner2, 'KEINER SAH HIN!', .46, '#ff8a6a'); } },
    // R1 vierte Runde – die Kapsel dreht sich
    { s: br.s, e: tPloetz - .05, light: () => ({}), cam: SPC(br.s, tPloetz, -10.4, -9.6, -2),
      draw: t => { bgPass({ earth: 0, dark: false }); const r = ramp(t, tKapsel, 1.2) * PI;
        capsule(0, -2.3, -2.6, .95, PI / 2 + r, { faces: true });
        label(0, -4.85, -2.2, tVierte - .1, 'RUNDE 4', .56, '#ffffff');
        if (t > tDreht - .1) stampText(0, -4.15, -2.15, tDreht, 'KAPSEL DREHT SICH', .42, '#ffe14d'); } },
    // R2 Oh mein Gott – da geht die Erde auf
    { s: tPloetz - .05, e: bj.s, light: t => ({ night: .25 - .2 * ramp(t, tOh, 1.5), gold: .25 * ramp(t, tOh, 1.5) }), cam: t => keys(t, [{ t: tPloetz, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -1 }, { t: bj.s, x: 0, y: -1.7, z: -9.4, hy: 260, roll: 1.5 }]),
      fx: () => { sparkle(.9, -4.6, 7.8, tErdeR, 1.0, 7); },
      draw: t => { bgPass({ cabin: true, earth: ramp(t, tOh - .3, tErdeR - tOh + .6), ex: .9, ey: -4.6 });
        person(anders({ x: -1.4, z: -2.6, face: 1, pose: t > tOh ? 'point' : 'hold', item: t > tOh ? null : 'clip', expr: t > tOh ? 'shock' : 'neutral' })); person(lovell({ x: 1.5, z: -2.64, face: -1, pose: t > tSchau ? 'shock' : 'hold', item: t > tSchau ? null : 'clip', expr: t > tSchau ? 'shock' : 'neutral' }));
        label(-1.4, -2.35, -2.3, tBill, 'BILL ANDERS', .2, '#ffe14d');
        if (t > tOh - .1 && t < tDa - .1) bubbleText(-.35, -3.0, -2.3, tOh, 'OH MEIN GOTT!', .5);
        if (t > tDa - .1) stampText(0, -4.15, -2.15, tDa, 'DIE ERDE GEHT AUF!', .44, '#ffe14d');
        label(0, -4.85, -2.2, tPloetz - .1, 'PLÖTZLICH…', .5, '#ffffff'); } },
    // J1 Borman scherzt: nicht eingeplant!
    { s: bj.s, e: bf.s, light: () => ({ gold: .2 }), cam: C(bj.s, bf.s, -10.2, -9.4, -2),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: .9, ey: -4.6 });
        person(borman({ x: 1.35, z: -2.6, face: -1, pose: t > tNicht ? 'point' : 'idle', expr: t > tEing ? 'grin' : 'neutral' })); person(anders({ x: -1.45, z: -2.62, face: 1, pose: 'hold2', item: 'hassel', expr: t > tEing ? 'grin' : 'smile' }));
        label(0, -4.85, -2.2, tKomm - .1, 'KOMMANDANT FRANK BORMAN', .4, '#ffffff');
        if (t > tNicht - .1) bubbleText(.35, -3.05, -2.3, tNicht, 'NICHT EINGEPLANT!', .5);
        if (t > tEing + .3) stampText(0, -4.15, -2.15, tEing + .3, 'NUR EIN SCHERZ', .42, '#ffe14d'); } },
    // F1 erst Schwarzweiß
    { s: bf.s, e: tDann - .05, light: () => ({ gold: .2 }), cam: C(bf.s, tDann, -10.4, -9.6, 2), fx: () => flash(tBild, .6),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: .9, ey: -4.6 });
        person(anders({ x: -1.45, z: -2.6, face: 1, pose: 'hold2', item: 'hassel', expr: 'grin' })); person(lovell({ x: 1.5, z: -2.64, face: -1, pose: 'idle', expr: 'smile' }));
        photo(.25, -2.75, -2.35, 1.2, gk(tBild + .1), true);
        label(0, -4.85, -2.2, tErst - .1, 'ERST EIN BILD…', .46, '#ffffff');
        if (t > tSW - .1) stampText(0, -4.15, -2.15, tSW, 'SCHWARZWEISS', .5, '#e8e8e8'); } },
    // F2 schnell, einen Farbfilm! – Klick
    { s: tDann - .05, e: bx.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tDann, x: 0, y: -1.5, z: -10.4, hy: 250, roll: 1 }, { t: bx.s, x: 0, y: -1.6, z: -9.6, hy: 250, roll: -1.5 }]), fx: () => flash(tKlick, .85),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: .9, ey: -4.6 });
        person(anders({ x: -1.45, z: -2.6, face: 1, pose: t > tKlick - .3 ? 'hold2' : 'point', item: t > tKlick - .3 ? 'hassel' : null, expr: 'grin' }));
        person(lovell({ x: 1.45, z: -2.64, face: -1, pose: t > tJim ? 'point' : 'idle', item: t > tJim && t < tKlick - .3 ? 'roll' : null, expr: 'grin' }));
        if (t > tSchnell - .1 && t < tJim) bubbleText(-.3, -3.0, -2.3, tSchnell, 'SCHNELL, FARBFILM!', .5);
        if (t > tJim - .1 && t < tKlick) label(1.45, -2.35, -2.3, tJim, 'JIM LOVELL', .2, '#ffe14d');
        photo(.2, -2.8, -2.35, 1.3, gk(tKlick + .1), false, .05); if (t > tKlick) sparkle(.2, -2.8, -2.3, tKlick + .05, .6, 6);
        label(0, -4.85, -2.2, tDann - .1, 'DANN: FARBE!', .46, '#ffffff');
        if (t > tKlick - .1) stampText(0, -4.15, -2.15, tKlick, 'KLICK!', .6, '#ffe14d'); } },
    // X1 Lesung der Schöpfungsgeschichte, live
    { s: bx.s, e: tDieX - .05, light: () => ({ night: .4, gold: .15 }), cam: C(bx.s, tDieX, -10.4, -9.6, -2),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: -1.2, ey: -4.9 }); lightPool(0, -1.2, -2.6, 2.0, '255,215,150', .3);
        person(anders({ x: -1.6, z: -2.64, face: 1, pose: 'idle', expr: 'smile' })); person(borman({ x: 0, z: -2.6, face: 1, pose: 'hold2', item: 'bible', expr: 'smile' })); person(lovell({ x: 1.6, z: -2.64, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tAbend - .1, 'HEILIGABEND, LIVE', .46, '#ffffff');
        if (t > tSchoepf - .1) stampText(0, -4.15, -2.15, tSchoepf, 'SCHÖPFUNGSGESCHICHTE', .36, '#ffe14d'); } },
    // X2 die größte Zuhörerschaft
    { s: tDieX - .05, e: bs.s, light: () => ({ night: .45, gold: .2 }), cam: C(tDieX, bs.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ home: true });
        person(fan({ x: -1.0, z: -2.6, face: 1, pose: 'idle', hat: 'hair', c: '#6a4a3a', seed: 71, expr: t > tGroesste ? 'shock' : 'smile' })); person(fan({ x: .1, z: -2.64, face: 1, pose: 'hold', hat: 'bun', c: '#a83a4a', seed: 72, expr: 'smile', h: 1.66 }));
        person(fan({ x: -2.0, z: -2.5, face: 1, pose: t > tGroesste ? 'cheer' : 'idle', hat: 'beanie', c: '#3a7ac8', seed: 73, expr: 'grin', h: 1.15, kid: true }));
        label(0, -4.85, -2.2, tDieX - .1, 'DIE GRÖSSTE', .5, '#ffffff');
        if (t > tZuh - .1) stampText(0, -4.15, -2.15, tZuh, 'ZUHÖRERSCHAFT ALLER ZEITEN', .34, '#ffe14d'); } },
    // S1 Triebwerk hinter dem Mond – Heimreise
    { s: bs.s, e: tLovellS - .05, light: () => ({}), cam: SPC(bs.s, tLovellS, -10.4, -9.6, -2), fx: () => flash(tZuend, .5, '255,220,170'),
      draw: t => { bgPass({ dark: true }); const u = ramp(t, tZuend, 3); capsule(lerp(-.6, 1.6, u * u), -2.4 - u * .4, -2.6, .9, PI / 2 + .15, { faces: true, burn: t > tZuend ? 1 : 0 });
        label(0, -4.85, -2.2, tWeihn - .1, '1. WEIHNACHTSTAG', .46, '#ffffff');
        if (t > tTrieb - .1) label(0, -4.3, -2.2, tTrieb, 'HINTER DEM MOND', .3, '#ffe14d');
        if (t > tHeim - .1) stampText(0, -3.65, -2.15, tHeim, 'AB NACH HAUSE!', .48, '#ffe14d'); } },
    // S2 "Es gibt einen Weihnachtsmann!"
    { s: tLovellS - .05, e: bfa.s, light: () => ({ gold: .2 }), cam: C(tLovellS, bfa.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ mcc: true });
        person(ctrl({ x: -1.5, z: -2.6, face: 1, pose: t > tWM ? 'cheer' : 'idle', expr: t > tWM ? 'grin' : 'worried', jump: t > tWM ? -Math.abs(Math.sin(T * 7)) * .06 : 0 }));
        person(ctrl({ x: 0, z: -2.66, face: 1, pose: t > tWM ? 'up' : 'hold', expr: t > tWM ? 'grin' : 'neutral', seed: 32, hat: 'blond', c: '#dfe8f2' }));
        person(ctrl({ x: 1.5, z: -2.62, face: -1, pose: t > tWM ? 'cheer' : 'idle', expr: t > tWM ? 'grin' : 'worried', seed: 33, jump: t > tWM ? -Math.abs(Math.sin(T * 7 + 1)) * .06 : 0 }));
        label(0, -4.85, -2.2, tLovellS - .1, 'LOVELL FUNKT:', .5, '#ffffff');
        if (t > tEsS - .1) label(0, -4.3, -2.2, tEsS, 'ES GIBT EINEN', .34, '#ffe14d'); if (t > tWM - .1) stampText(0, -3.6, -2.15, tWM, 'WEIHNACHTSMANN!', .5, '#ffe14d');
        if (t > tWM) sparkle(0, -2.9, -2.3, tWM + .05, .35, 7); } },
    // FA1 Erdaufgang – eines der berühmtesten Bilder
    { s: bfa.s, e: tUndF - .05, light: () => ({}), cam: C(bfa.s, tUndF, -10.4, -9.6, -2),
      draw: t => { bgPass({ gallery: true }); photo(0, -4.1, 7.9, 3.4, 1, false, 0); setLayer(7.9, 0); rect(-1.95, -5.65, 3.9, 3.1); X.strokeStyle = '#6a4a2a'; X.lineWidth = .16; X.stroke();
        person(fan({ x: -1.5, z: -2.6, face: 1, pose: 'point', hat: 'fedora', c: '#4a5a7a', seed: 81, expr: 'grin' })); person(fan({ x: 1.5, z: -2.62, face: -1, pose: t > tBer ? 'cheer' : 'idle', hat: 'bun', c: '#7a3a5a', seed: 82, expr: 'grin', h: 1.66 }));
        label(0, -.35, -2.2, tErdauf - .1, '„ERDAUFGANG“', .34, '#ffffff');
        label(0, -4.85, -2.2, tBer - .1, 'EINES DER BERÜHMTESTEN', .4, '#ffffff');
        if (t > tJahrh - .1) stampText(0, -4.15, -2.15, tJahrh, 'BILDER DES JAHRHUNDERTS', .38, '#ffe14d'); } },
    // FA2 2026: wieder Menschen um den Mond
    { s: tUndF - .05, e: bp.s, light: () => ({ night: .3 }), cam: C(tUndF, bp.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ modern: true });
        person(fan({ x: -1.5, z: -2.6, face: 1, pose: t > tWieder ? 'cheer' : 'idle', hat: 'beanie', c: '#2a8a7a', seed: 91, expr: 'grin' })); person(fan({ x: 1.5, z: -2.62, face: -1, pose: 'point', hat: 'blond', c: '#e0803a', seed: 92, expr: 'grin', h: 1.68 }));
        label(0, -1.0, -2.2, t2026 - .1, 'ARTEMIS II · APRIL 2026', .24, '#ffe14d');
        label(0, -4.85, -2.2, t2026 - .1, '58 JAHRE SPÄTER', .44, '#ffffff');
        if (t > tWieder - .1) stampText(0, -4.15, -2.15, tWieder, 'WIEDER UM DEN MOND', .42, '#ffe14d'); } },
    // PA1 wir kamen, um den Mond zu erkunden
    { s: bp.s, e: tUndP - .05, light: () => ({ gold: .35 }), cam: C(bp.s, tUndP, -10.4, -9.6, -2),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: .9, ey: -4.6 });
        person(anders({ x: -1.5, z: -2.6, face: 1, pose: 'idle', expr: 'smile' })); person(borman({ x: 0, z: -2.66, face: 1, pose: 'idle', expr: 'smile' })); person(lovell({ x: 1.5, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tKamen - .1, 'ZIEL: DER MOND', .5, '#ffffff');
        if (t > tErk - .1) stampText(0, -4.15, -2.15, tErk, 'ERKUNDEN!', .5, '#e8e8f0'); } },
    // PA2 … und entdeckten die Erde. Ganz ohne Plan.
    { s: tUndP - .05, e: bp.e, light: () => ({ gold: .45 }), cam: t => keys(t, [{ t: tUndP, x: 0, y: -1.7, z: -10.0, hy: 270, roll: -1 }, { t: tGanz, x: .2, y: -2.0, z: -9.0, hy: 300, roll: 1 }, { t: bp.e, x: .2, y: -2.0, z: -8.8, hy: 300, roll: 2 }]),
      fx: () => sparkle(.9, -4.6, 7.8, tErdeP, 1.1, 8),
      draw: t => { bgPass({ cabin: true, earth: 1, ex: .9, ey: -4.6 });
        person(anders({ x: -1.4, z: -2.6, face: 1, pose: t > tEntd ? 'up' : 'idle', expr: 'grin' })); person(borman({ x: 1.45, z: -2.62, face: -1, pose: t > tGanz ? 'cheer' : 'idle', item: t > tGanz ? null : 'clip', expr: 'grin' }));
        if (t > tGanz) { const u = t - tGanz; setLayer(-2.4, 0); X.save(); X.translate(1.0 - u * .6, -2.6 - u * .5); X.rotate(u * 1.4); rect(-.17, -.22, .34, .44); X.fillStyle = '#8a5a32'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); rect(-.14, -.17, .28, .36); X.fillStyle = '#f6f2e6'; X.fill(); X.restore(); }
        label(0, -4.85, -2.2, tUndP - .1, 'UND ENTDECKTEN…', .46, '#ffffff');
        if (t > tErdeP - .1) stampText(0, -4.15, -2.15, tErdeP, 'DIE ERDE!', .62, '#7ac8ff');
        if (t > tGanz - .1) label(0, -.35, -2.2, tGanz, 'GANZ OHNE PLAN.', .36, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
