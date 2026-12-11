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
// Marconi 1901 – der erste Funkspruch über den Atlantik: drei Punkte, zwei Zeugen und ein Drache … an einer Schnur
// ---------- hats / figure extras ----------
const _hat2 = hat;
let EAR = 0;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (EAR) { // Telefon-Hörer am Ohr + Kabel
    X.beginPath(); X.moveTo(-.5 * hw, hy + .1 * HH); X.quadraticCurveTo(-.7 * hw, hy + 1.2 * HH, -.2 * hw, hy + 2.2 * HH); X.strokeStyle = '#1a1620'; X.lineWidth = .025; X.stroke();
    X.strokeStyle = PLUM; X.lineWidth = 3.2 / S; ell(-.52 * hw, hy + .02 * HH, .13 * hw, .2 * HH); X.fillStyle = '#26222c'; X.fill(); X.stroke(); }
  if (t === 'slick') { // dunkles, gescheiteltes Haar
    X.beginPath(); X.ellipse(0, top + .22 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#2a1e18', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.05 * hw, top - .06 * HH); X.quadraticCurveTo(.25 * hw, top + .05 * HH, .45 * hw, top + .2 * HH); X.strokeStyle = col('#4a3a30', 0, 0); X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'capb') { // Schiebermütze + Bart (Assistent)
    X.beginPath(); X.moveTo(-.3 * hw, hy + .1 * HH); X.quadraticCurveTo(-.2 * hw, hy + .6 * HH, .1 * hw, hy + .62 * HH); X.quadraticCurveTo(.42 * hw, hy + .55 * HH, .44 * hw, hy + .1 * HH);
    X.quadraticCurveTo(.1 * hw, hy + .3 * HH, -.3 * hw, hy + .1 * HH); X.fillStyle = col('#7a5a40', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5048', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .12 * HH, .3 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#4a423c', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'prof') { // Zylinder + weißer Bart (Experte)
    X.beginPath(); X.moveTo(-.36 * hw, hy + .05 * HH); X.quadraticCurveTo(-.3 * hw, hy + .7 * HH, .08 * hw, hy + .78 * HH); X.quadraticCurveTo(.46 * hw, hy + .7 * HH, .44 * hw, hy + .05 * HH);
    X.quadraticCurveTo(.08 * hw, hy + .32 * HH, -.36 * hw, hy + .05 * HH); X.fillStyle = col('#e8e4ea', 0, 0); X.fill(); X.stroke(); X.restore(); return _hat2('tophat', hy, HH, hw, f, lift); }
  if (t === 'navy') { // Kapitänsmütze
    rect(-.5 * hw, top + .02 * HH, hw, .16 * HH); X.fillStyle = col('#1e2a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top - .02 * HH, .56 * hw, .16 * HH, 0, 0, 2 * PI); X.fillStyle = col('#f2f2f2', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.36 * hw, top + .18 * HH, .28 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = '#161a26'; X.fill(); X.stroke(); ell(0, top + .1 * HH, .07 * hw, .05 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _person = person;
person = function (p) { EAR = p.ear ? 1 : 0; _person(p); EAR = 0; };
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'letter') { X.save(); X.translate(r[0] + .06, r[1] - .12); X.rotate(.15); rect(-.15, -.2, .3, .38); X.fillStyle = '#f6f0e0'; X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.1, -.12 + i * .07); X.lineTo(.1, -.12 + i * .07); } X.lineWidth = .012; X.stroke(); ell(.06, .12, .05, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  if (t === 'key') { X.save(); X.translate(r[0] + .05, r[1] + .02); rect(-.16, -.05, .32, .08); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.stroke(); rect(-.1, -.1, .2, .04); X.fillStyle = '#c8962a'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'spool') { X.save(); X.translate(r[0] + .05, r[1] - .05); ell(0, 0, .14, .14); X.fillStyle = col('#a8743e', 0, 0); X.fill(); X.stroke(); ell(0, 0, .05, .05); X.fillStyle = '#c8c4cc'; X.fill(); X.stroke(); X.restore(); return; }
  return _item(t, hands, h, p);
};
const marconi = (o) => Object.assign({ c: '#2a2e3a', hat: 'slick', belt: null, shoe: '#1a1414', seed: 11, h: 1.78, expr: 'smile', must: '#2a1e18' }, o);
const kemp = (o) => Object.assign({ c: '#6a5a44', hat: 'capb', belt: '#3a2a1e', shoe: '#2a1e16', seed: 12, h: 1.74, expr: 'smile' }, o);
const prof = (o) => Object.assign({ c: '#24202a', hat: 'prof', belt: null, shoe: '#1a1614', seed: 21, h: 1.76, expr: 'grin' }, o);
const lawyer = (o) => Object.assign({ c: '#1e1c24', hat: 'tophat', belt: null, shoe: '#141012', seed: 31, h: 1.8, expr: 'neutral', must: '#3a3038' }, o);
const clerk = (o) => Object.assign({ c: '#4a5a7a', hat: 'fedora', belt: null, shoe: '#2a1e16', seed: 41, h: 1.72, expr: 'smile' }, o);
const captain = (o) => Object.assign({ c: '#1e2a4a', hat: 'navy', belt: '#f0c030', shoe: '#141012', seed: 51, h: 1.8, expr: 'neutral', must: '#e8e4ea' }, o);
const worker = (o) => Object.assign({ c: '#8a5a3a', hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e16', seed: 61, h: 1.72, expr: 'smile' }, o);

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
function P(x, y, z) { setLayer(z, 0); const M = X.getTransform(); return [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f]; }

// ---------- effects ----------
function rain(a = 1, n = 160) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,215,240,${.45 * a})`; X.lineWidth = 2.2; X.beginPath();
  for (let i = 0; i < n; i++) { const sp = 1500 + rnd(i) * 900, x = (rnd(i * 3) * (W + 400) - T * 420 + 4000) % (W + 400) - 200, y = (rnd(i * 7) * H + T * sp) % H; X.moveTo(x, y); X.lineTo(x - 22, y + 60); } X.stroke(); }
function windLines(a = 1) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(240,245,255,${.5 * a})`; X.lineWidth = 4; X.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = 200 + rnd(i * 5) * 1300, x = ((T * 1400 + rnd(i) * 2400) % 2400) - 600; X.beginPath(); X.moveTo(W - x, y); X.quadraticCurveTo(W - x - 120, y - 30, W - x - 260, y + 10); X.stroke(); } }
function flash(t0, a = .8) { const u = (T - t0) / .25; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(235,240,255,${a * (1 - u)})`; X.fillRect(0, 0, W, H); }
function dots(x, y, z, times, r = .2, gap = .62) { setLayer(z, 0);
  times.forEach((t0, i) => { if (T < t0) return; const k = eob((T - t0) / .25), pulse = 1 + .15 * Math.max(0, 1 - (T - t0) * 3);
    X.save(); X.translate(x + (i - 1) * gap, y); X.scale(k * pulse, k * pulse); ell(0, 0, r, r); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .25; X.stroke(); X.restore();
    if (T - t0 < .6) lightPool(x + (i - 1) * gap, y, z, r * 3, '255,230,120', .5 * (1 - (T - t0) / .6)); setLayer(z, 0); }); }
function rings(x, y, z, t0, c = '255,225,120', n = 3, s = 1, dir = 0) { if (T < t0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const u = ((T - t0) * .9 + i / n) % 1, r = (.2 + u * 1.4) * s; X.beginPath(); if (dir) X.arc(x, y, r, dir > 0 ? -PI * .35 : PI * .65, dir > 0 ? PI * .35 : PI * 1.35); else X.arc(x, y, r, PI * 1.1, PI * 1.9);
    X.strokeStyle = `rgba(${c},${(1 - u) * .9})`; X.lineWidth = .06 * s; X.stroke(); } }
function kite(x, y, z, s = 1, rot = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot + Math.sin(T * 5 + x) * .12); X.scale(s, s);
  X.beginPath(); for (let j = 0; j < 6; j++) { const a = -PI / 2 + j * PI / 3; X.lineTo(Math.cos(a) * .42, Math.sin(a) * .5); } X.closePath(); X.fillStyle = col('#d8383a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(0, -.5); X.lineTo(0, .5); X.moveTo(-.36, -.25); X.lineTo(.36, .25); X.moveTo(.36, -.25); X.lineTo(-.36, .25); X.strokeStyle = '#f4ead0'; X.lineWidth = .045; X.stroke();
  X.beginPath(); X.moveTo(0, .5); for (let i = 1; i < 12; i++) X.lineTo(Math.sin(T * 7 + i * .8) * .12, .5 + i * .12); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (let i = 1; i < 4; i++) { const yy = .5 + i * .3; ell(Math.sin(T * 7 + i * 2.4) * .1, yy, .07, .04); X.fillStyle = '#f0c030'; X.fill(); } X.restore(); }
function string2(a, b, c = '#f4ead0', sag = 40, w = 3) { X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.moveTo(a[0], a[1]); X.quadraticCurveTo((a[0] + b[0]) / 2 + sag * .3, (a[1] + b[1]) / 2 + sag, b[0], b[1]);
  X.strokeStyle = '#241726'; X.lineWidth = w + 2.5; X.stroke(); X.strokeStyle = c; X.lineWidth = w; X.stroke(); }
function balloon(x, y, z, s = 1, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, .5); X.lineTo(0, 1.1); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); ell(0, 0, .42, .5); X.fillStyle = col('#e8e0c8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(0, -.5); X.quadraticCurveTo(-.25, 0, 0, .5); X.moveTo(0, -.5); X.quadraticCurveTo(.25, 0, 0, .5); X.strokeStyle = col('#b8ac90', 0, 0); X.lineWidth = .03; X.stroke(); X.restore(); }
function cross(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - s, y - s); X.lineTo(x - s + 2 * s * Math.min(1, k * 2), y - s + 2 * s * Math.min(1, k * 2));
  if (k > .5) { X.moveTo(x + s, y - s); X.lineTo(x + s - 2 * s * (k - .5) * 2, y - s + 2 * s * (k - .5) * 2); } X.strokeStyle = PLUM; X.lineWidth = .17; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#e02a2a'; X.lineWidth = .11; X.stroke(); }
function medal(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.25, -1); X.lineTo(0, -.3); X.lineTo(.25, -1); X.strokeStyle = PLUM; X.lineWidth = .16; X.stroke(); X.strokeStyle = '#2f6fd0'; X.lineWidth = .1; X.stroke();
  ell(0, 0, .42, .42); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(0, 0, .3, .3); X.strokeStyle = '#c8901a'; X.lineWidth = .04; X.stroke();
  X.save(); X.globalCompositeOperation = 'screen'; ell(-.12, -.14, .1, .06, -.6); X.fillStyle = 'rgba(255,255,240,.7)'; X.fill(); X.restore(); X.restore(); }

// ---------- props ----------
function receiver(x, z, o = {}) { setLayer(z, 0); // Empfänger auf dem Tisch
  rect(x - .55, -1.22, .7, .4); fillInk(col('#7a4e2e'), 2.4, PLUM); rect(x - .5, -1.17, .6, .06); X.fillStyle = col('#c8962a'); X.fill();
  for (let i = 0; i < 3; i++) { ell(x - .38 + i * .2, -1.0, .05, .05); X.fillStyle = col('#2a2228'); X.fill(); }
  rect(x + .25, -1.12, .35, .3); fillInk(col('#3a3440'), 2.2, PLUM); for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(x + .28 + i * .05, -1.12); X.lineTo(x + .3 + i * .05, -.82); X.strokeStyle = col('#c8762a'); X.lineWidth = .025; X.stroke(); }
  if (o.wire) { X.beginPath(); X.moveTo(x - .2, -1.22); X.lineTo(o.wire[0], o.wire[1]); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.strokeStyle = col('#c8762a'); X.lineWidth = .025; X.stroke(); }
  if (o.tape !== undefined) { rect(x - 1.25, -1.15, .5, .33); fillInk(col('#5a5a6a'), 2.2, PLUM); ell(x - 1.0, -1.25, .14, .14); fillInk(col('#f2ead8'), 2, PLUM);
    const len = .9 * o.tape; rect(x - 1.25 - len, -.98, len, .08); X.fillStyle = '#f8f4e8'; X.fill(); ink(1.6, PLUM);
    if (o.marks) for (let i = 0; i < 9; i++) { const xx = x - 1.32 - i * .1; if (xx < x - 1.25 - len) break; if (i % 4 === 3) continue; ell(xx, -.94, .025, .02); X.fillStyle = PLUM; X.fill(); } } }
function telegraphKey(x, z) { setLayer(z, 0); rect(x - .3, -.9, .6, .08); fillInk(col('#6a4428'), 2, PLUM); const d = Math.sin(T * 18) > .3 ? .03 : 0;
  X.beginPath(); X.moveTo(x - .2, -.95); X.lineTo(x + .22, -.98 + d); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(x + .22, -1.0 + d, .06, .04); X.fillStyle = '#1e1a20'; X.fill(); }

// ---------- worlds ----------
function seaWaves(zs, c) { for (const z of zs) { setLayer(z); X.beginPath(); const sp = 2 + z * .05; for (let i = -20; i < 20; i++) { const x = i * sp + ((T * .6 * sp + rnd(z) * 9) % sp); X.moveTo(x, 0); X.quadraticCurveTo(x + sp * .2, -.02 * sp - Math.sin(T * 2 + i) * .01 * sp, x + sp * .4, 0); }
  X.strokeStyle = col(c); lw(2.4); X.stroke(); } }
function hospital(x, z) { setLayer(z); const w = 7, h = 4.2;
  rect(x - w / 2, -h, w, h); fillInk(col('#b8a890'), 2.6, PLUM); for (let i = 0; i < 4; i++) { rect(x - w / 2 + .7 + i * 1.6, -h + .8, .8, 1.1); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#5a6478'); X.fill(); ink(2.2, PLUM); }
  rect(x - .5, -1.8, 1, 1.8); fillInk(col('#5a3a22'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .4, -h); X.lineTo(x - w / 2 + 1, -h - 1.8); X.lineTo(x + w / 2 - 1, -h - 1.8); X.lineTo(x + w / 2 + .4, -h); X.closePath(); fillInk(col('#5a5060'), 2.6, PLUM);
  rect(x + 1.6, -h - 2.6, .5, 1.4); fillInk(col('#7a6a5a'), 2.2, PLUM); }
function coast(o = {}) {
  sky(); const SEA = o.storm ? '#2e4a68' : '#3d7099';
  lawn(3000, SEA); seaWaves([600, 300, 150, 90, 60], o.storm ? '#5a7a98' : '#7aa8cc');
  ridge(700, '#4a5a6a', 10, 30, 0.01, 3.3, .4);
  setLayer(40); X.beginPath(); X.moveTo(-200, 0); for (let x = -200; x <= 200; x += 2) X.lineTo(x, -1.2 - Math.abs(Math.sin(x * .37)) * 1.6 - rnd(x) * .4); X.lineTo(200, 3); X.lineTo(-200, 3); X.closePath(); fillInk(col('#5a5a52'), 2.6, PLUM);
  lawn(36, o.snow ? '#c8d2da' : '#6a8a52');
  hospital(o.hx ?? -6.5, 22);
  for (let i = 0; i < 7; i++) { const x = -9 + i * 3 + rnd(i) * 1.5, z = 10 + rnd(i * 3) * 8; setLayer(z); ell(x, -.2, .9 + rnd(i) * .5, .5); fillInk(col('#7a7a70'), 2.2, PLUM); }
  lawn(6, o.snow ? '#d2dbe2' : '#769a5c', -40, 40);
  for (let i = 0; i < 30; i++) { setLayer(4 + rnd(i) * 6); const x = -8 + rnd(i * 5) * 16; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + .1 + Math.sin(T * 3 + i) * .08 * (o.storm ? 2 : 1), -.35); X.strokeStyle = col('#4e6e3a'); lw(2); X.stroke(); }
}
function room(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H);
  plankWall(8, o.wall || '#8a7458', o.wall2 || '#7a6448');
  rect(-40, -1, 80, 1); X.fillStyle = col('#4a3020'); X.fill(); ink(2, PLUM);
  const wx = o.winX ?? -2.9; windowAt(wx, -1.7, 8, 1.6, 2.0, NIGHT > .4 ? '#1e2a50' : '#8aa4c4');
  if (o.storm) { setLayer(8, 0); X.save(); X.beginPath(); X.rect(wx - .8, -3.7, 1.6, 2.0); X.clip(); X.strokeStyle = 'rgba(200,215,240,.6)'; X.lineWidth = .02; X.beginPath();
    for (let i = 0; i < 18; i++) { const x = wx - .8 + rnd(i) * 1.8, y = -3.7 + ((T * 4 + rnd(i * 3) * 2) % 2.2); X.moveTo(x, y); X.lineTo(x - .05, y + .2); } X.stroke(); X.restore(); }
  floorBoards('#6a4a32', '#523a24');
  if (o.app) { table(.55, 1.6, 3.0, '#6a4428'); receiver(.85, 1.55, { wire: [wx + .7, -3.5 + 0], tape: o.tape, marks: o.marks }); setLayer(8, 0); }
}
function hall(diag) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2420'); X.fillRect(0, 0, W, H);
  plankWall(8, '#7a6a58', '#6c5c4a'); setLayer(7.9, 0);
  rect(-4.2, -6.6, 8.4, 4.4); fillInk(col('#8a5a32'), 3, PLUM); rect(-4.0, -6.4, 8.0, 4.0); X.fillStyle = col('#24443a'); X.fill();
  if (diag) diag(); floorBoards('#6a4a32', '#523a24');
  setLayer(3, 0); rect(-2.8, -1.0, 5.6, 1.0); fillInk(col('#6a4428'), 2.4, PLUM); }
function boardEarth(cx, cy, R, path) { // Kreide-Erde auf der Tafel (bei z 7.9)
  setLayer(7.9, 0); X.save(); X.beginPath(); X.rect(-4, -6.4, 8, 4); X.clip(); X.beginPath(); X.arc(cx, cy + R, R, PI * 1.12, PI * 1.88); X.strokeStyle = 'rgba(240,240,230,.9)'; X.lineWidth = .08; X.stroke();
  const a0 = PI * 1.5 - .5, a1 = PI * 1.5 + .5, A = [cx + R * Math.cos(a1), cy + R + R * Math.sin(a1)], B = [cx + R * Math.cos(a0), cy + R + R * Math.sin(a0)];
  ell(A[0], A[1], .15, .15); X.fillStyle = '#ffe14d'; X.fill(); ell(B[0], B[1], .15, .15); X.fillStyle = '#ff8a6a'; X.fill();
  if (path > 0) { const dx = -Math.cos(.5), dy = -Math.sin(.5), L = 6.5 * path; X.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const u = i / n * L; X.lineTo(A[0] + dx * u + Math.sin(u * 7) * .1 * -dy, A[1] + dy * u + Math.sin(u * 7) * .1 * dx); }
    X.strokeStyle = '#ffe14d'; X.lineWidth = .07; X.stroke(); }
  X.restore(); return [A, B]; }
function cornwall(o = {}) {
  sky(); ridge(2400, o.sand ? '#7a8aa0' : '#6a8a6a', -60, 90, 0.002, 2.2, .4);
  if (o.sand) { lawn(1200, '#3d7099'); seaWaves([600, 300], '#7aa8cc'); lawn(160, '#d8c89a'); } else { lawn(600, '#7aa05a'); }
  const cx = o.cx ?? 0, cz = 80, R = 16, n = 20, fall = o.fall || 0;
  const ms = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; ms.push({ x: cx + R * Math.cos(a), z: cz + R * .55 * Math.sin(a), i }); } ms.sort((a, b) => b.z - a.z);
  const top = (m) => { const f = clamp(fall * 1.6 - rnd(m.i) * .6, 0, 1), ang = sst(f) * (PI / 2 - .05) * (rnd(m.i * 3) > .5 ? 1 : -1); return [m.x + Math.sin(ang) * 20, -Math.cos(ang) * 20]; };
  setLayer(cz); rect(cx - 3, -3, 6, 3); fillInk(col('#a89a80'), 2.4, PLUM);
  for (const m of ms) { setLayer(m.z); const [tx, ty] = top(m);
    X.beginPath(); X.moveTo(m.x, 0); X.lineTo(tx, ty); X.strokeStyle = PLUM; lw(7); X.stroke(); X.strokeStyle = col('#8a6a48'); lw(4); X.stroke();
    if (fall < .05) { const c = P(cx, -2.5, cz), t = P(tx, ty, m.z); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.moveTo(t[0], t[1]); X.lineTo(c[0], c[1]); X.strokeStyle = 'rgba(40,30,50,.45)'; X.lineWidth = 1.5; X.stroke(); } }
  lawn(16, o.sand ? '#e0d2a4' : '#82aa60', -60, 60);
  for (let i = 0; i < 26; i++) { setLayer(4 + rnd(i) * 8); const x = -9 + rnd(i * 5) * 18; X.beginPath(); X.moveTo(x, 0); X.lineTo(x + .1 + Math.sin(T * 3 + i) * .15 * (o.storm ? 2 : 1), -.35); X.strokeStyle = col(o.sand ? '#a89a60' : '#4e6e3a'); lw(2); X.stroke(); }
}
function deck(o = {}) {
  sky(); lawn(3000, '#3d7099'); seaWaves([700, 350, 160, 80, 40], '#7aa8cc');
  setLayer(9, 0); const sway = Math.sin(T * 1.2) * .05; X.rotate(sway * .2);
  rect(2.4, -7.5, 1.4, 4.5); fillInk(col('#c8402e'), 2.6, PLUM); rect(2.4, -7.5, 1.4, .8); X.fillStyle = col('#1e1a20'); X.fill(); ink(2.6, PLUM);
  rect(-3.8, -9.5, .2, 9.5); fillInk(col('#7a5232'), 2.4, PLUM); X.beginPath(); X.moveTo(-3.7, -9.4); X.lineTo(-1.2, -3.2); X.moveTo(-3.7, -9.4); X.lineTo(-1.5, -3.2); X.moveTo(-3.7, -9.4); X.lineTo(-1.8, -3.2); X.strokeStyle = col('#3a3040'); lw(2); X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * .6 + i / 4) % 1); ell(3.1 + Math.sin(u * 4) * .3, -7.8 - u * 3, .4 + u * .8, .3 + u * .6); X.fillStyle = `rgba(80,76,86,${.6 * (1 - u)})`; X.fill(); }
  setLayer(6, 0); rect(-40, -3, 80, 3); fillInk(col('#e8e2d2'), 2.6, PLUM); for (let i = 0; i < 14; i++) { ell(-6 + i * .9, -2.1, .16, .16); X.fillStyle = col('#3a4a5a'); X.fill(); ink(1.6, PLUM); }
  lawn(5.5, '#a87e52', -40, 40, 0); for (const z of [4, 2.5, 1, -.5, -2, -3.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#8a6440'); lw(2.5); X.stroke(); }
}
function stage() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1018'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a1e2a'); X.fill(); for (let x = -40; x < 40; x += 1.2) { rect(x, -16, .45, 16); X.fillStyle = col('#3e1822'); X.fill(); }
  setLayer(7.8, 0); for (let i = 0; i < 30; i++) { ell(-8 + rnd(i * 3) * 16, -4 - rnd(i * 7) * 7, .05, .05); X.fillStyle = `rgba(255,240,200,${.4 + .5 * Math.abs(Math.sin(T * 2 + i))})`; X.fill(); }
  lightPool(0, -3, 7.8, 5, '255,220,150', .35); lawn(2, '#5a3a2a', -40, 40, 0); }
function seaBoard() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#16263a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#1e3248'); X.fill(); for (let i = 0; i < 50; i++) { ell(-20 + rnd(i) * 40, -14 + rnd(i * 3) * 13, .04, .04); X.fillStyle = 'rgba(255,255,255,.2)'; X.fill(); }
  lawn(2, '#24384a', -40, 40, 0); }
function farWorld(o = {}) {
  if (o.room) return room(o); if (o.hall) return hall(o.diag); if (o.field) return cornwall(o); if (o.deck) return deck(o); if (o.stage) return stage(); if (o.board) return seaBoard();
  return coast(o);
}
// Querschnitt Ozean mit Kabel (Diagramm, Ebene z ≈ -2.45)
function cableDiagram(z, t0) { setLayer(z, 0);
  rect(-1.95, -3.75, 3.9, 1.6); X.fillStyle = '#2a6a9a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(-1.95, -3.75); for (let x = -1.95; x <= 1.95; x += .05) X.lineTo(x, -3.75 + Math.sin(x * 9 + T * 3) * .03); X.strokeStyle = '#bfe0f4'; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.moveTo(-1.95, -2.15); for (let x = -1.95; x <= 1.95; x += .1) X.lineTo(x, -2.38 + Math.sin(x * 4) * .05); X.lineTo(1.95, -2.15); X.closePath(); X.fillStyle = '#c8a870'; X.fill(); X.stroke();
  for (const [x, c] of [[-2.0, '#6a8a52'], [2.0, '#6a8a52']]) { rect(x - .2, -3.95, .4, 1.8); X.fillStyle = c; X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-1.85, -3.8); X.lineTo(-1.6, -2.45); for (let x = -1.6; x <= 1.6; x += .1) X.lineTo(x, -2.45 + Math.sin(x * 4) * .05); X.lineTo(1.85, -3.8); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = '#1e1a20'; X.lineWidth = .05; X.stroke();
  if (T > t0) for (let i = 0; i < 3; i++) { const u = ((T - t0) * .7 + i / 3) % 1, x = -1.6 + u * 3.2; ell(x, -2.45 + Math.sin(x * 4) * .05, .07, .07); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
}
// Erde + Ionosphäre (Diagramm)
function ionoDiagram(z, path, glow, straight = 0) { setLayer(z, 0); const cx = 0, cy = -1.75, R = 5.2;
  X.save(); X.beginPath(); X.rect(-2.2, -4.0, 4.4, 4.0); X.clip();
  // Ionosphäre
  const RI = R + 1.75; X.beginPath(); X.arc(cx, cy + R, RI, PI * 1.15, PI * 1.85); X.strokeStyle = `rgba(150,120,255,${.35 + .5 * glow})`; X.lineWidth = .28 + .12 * glow * Math.sin(T * 6); X.stroke();
  if (glow > 0) { X.beginPath(); X.arc(cx, cy + R, RI, PI * 1.15, PI * 1.85); X.strokeStyle = `rgba(230,220,255,${.6 * glow})`; X.lineWidth = .06; X.stroke(); }
  // Erde
  X.beginPath(); X.arc(cx, cy + R, R, 0, 2 * PI); X.fillStyle = '#2a6a9a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  const a0 = PI * 1.5 - .3, a1 = PI * 1.5 + .3, A = [cx + R * Math.cos(a1), cy + R + R * Math.sin(a1)], B = [cx + R * Math.cos(a0), cy + R + R * Math.sin(a0)];
  for (const [p, a] of [[A, a1], [B, a0]]) { X.beginPath(); X.arc(cx, cy + R, R, a - .12, a + .12); X.arc(cx, cy + R, R - .5, a + .12, a - .12, true); X.closePath(); X.fillStyle = '#5a8a4a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  X.restore();
  ell(A[0], A[1], .1, .1); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); ell(B[0], B[1], .1, .1); X.fillStyle = '#ff8a6a'; X.fill(); X.stroke();
  const M = [cx, cy + R - RI + .1];
  if (straight > 0) { const dx = -Math.cos(.3), dy = -Math.sin(.3); X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(A[0] + dx * 4.5 * straight, A[1] + dy * 4.5 * straight); X.setLineDash([.12, .09]); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .04; X.stroke(); X.setLineDash([]); }
  if (path > 0) { X.beginPath(); const n = 60; for (let i = 0; i <= n * path; i++) { const u = i / n; const q = u < .5 ? [lerp(A[0], M[0], u * 2), lerp(A[1], M[1], u * 2)] : [lerp(M[0], B[0], u * 2 - 1), lerp(M[1], B[1], u * 2 - 1)]; X.lineTo(q[0], q[1]); }
    X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke();
    if (path >= .5) { lightPool(M[0], M[1], z, .6, '255,230,150', .6); setLayer(z, 0); } }
  return { A, B, M }; }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bk = B('kabel'), bm = B('marconi'), be = B('experts'), bs = B('storm'), bw = B('why'), bg = B('signal'), br = B('hear'), bi = B('iono'), bd = B('doubt'), bpr = B('proof'), bp = B('payoff');
  const tFunk = w('Funkspruch'), tAtl = w('Atlantik'), tBuch = w('Buchstabe'), tUnd = w('Und'), tZwei = w('zwei'), tMaen = w('Männer'),
    t1901 = w('1901'), tNach = w('Nachrichten'), tKabel = w('Kabel', bk.s), tMeer = w('Meer'),
    tGug = w('Guglielmo'), t27 = w('27'), tOhne = w('ohne'), tSchaf = w('schaffen'),
    tExp = w('Experten'), tLach = w('lachen'), tFunkw = w('Funkwellen'), tGerade = w('geradeaus'), tErde = w('Erde', be.s), tRund = w('rund'), tWellen = w('Wellen', be.s), tDavon = w('davon'),
    tBaut = w('baut'), tCorn = w('Cornwall', bs.s), t20 = w('20'), t60 = w('60'), tSturm1 = w('Sturm', bs.s), tUm = w('um', bs.s), tStat = w('Station'), tAmer = w('Amerika'), tWeg = w('weggeweht'),
    tWeiss = w('Weißt'), tDrachen = w('Drachen', bw.s), tNeuf = w('Neufundland'), tAnt = w('Antenne'), tDraht = w('Draht'), t150 = w('150'), tHoch = w('hoch', bw.s), tDrache1 = w('Drache', bw.s), tLos = w('los'), tBallon = w('Ballon'), tVersagt = w('versagt'),
    t12 = w('12'), tSturm2 = w('Sturm', bg.s), tHaelt = w('hält'), tVerab = w('Verabredet'), tEngl = w('England'), tMorst = w('morst'), tS = w('S', bg.s), tDrei = w('Drei', bg.s), tPunkte = w('Punkte', bg.s),
    tHalb = w('halb'), tP1 = w('piep', br.s), tHoeren = w('Hören'), tKemp = w('Kemp', br.s), tKemp2 = w('Kemp', w('Kemp', br.s) + .3), tAuch = w('auch', br.s),
    t3000 = w('3000'), tKruemm = w('Erdkrümmung'), tGrund = w('Grund'), tGel = w('geladene'), tSchicht = w('Schicht'), tZur = w('zurück', bi.s), tIono = w('Ionosphäre'),
    tDoch = w('Doch'), tSchwach = w('schwach'), tSchreib = w('Schreiber'), tKabG = w('Kabelgesellschaft'), tKlage = w('Klage'),
    tMonate = w('Monate'), tGeraet = w('Gerät'), tSchiff = w('Schiff'), tVor = w('Vor', bpr.s), tZeugen1 = w('Zeugen', bpr.s), t1909 = w('1909'), tNobel = w('Nobelpreis'),
    tKabl = w('kabellose'), tDreiP = w('drei', bp.s), tZweiZ = w('zwei', bp.s), tDrachenP = w('Drachen', bp.s), tAn = w('An', bp.s), tSchnur = w('Schnur');
  const tP2 = w('piep', tP1 + .15), tP3 = w('piep', tP2 + .15);
  KICKS = [{ t: tBuch, a: 9 }, { t: tZwei, a: 10 }, { t: t1901, a: 6 }, { t: tKabel, a: 7 }, { t: tOhne, a: 9 }, { t: tLach, a: 8 }, { t: tRund, a: 7 }, { t: tDavon, a: 9 },
    { t: t20, a: 7 }, { t: tUm, a: 14 }, { t: tWeg, a: 12 }, { t: tWeiss, a: 6 }, { t: t150, a: 8 }, { t: tLos, a: 9 }, { t: tVersagt, a: 9 }, { t: t12, a: 8 }, { t: tHaelt, a: 9 }, { t: tS, a: 8 },
    { t: tP1, a: 6 }, { t: tP2, a: 6 }, { t: tP3, a: 7 }, { t: tAuch, a: 10 }, { t: t3000, a: 9 }, { t: tIono, a: 10 }, { t: tSchwach, a: 8 }, { t: tKlage, a: 14 },
    { t: tZeugen1, a: 9 }, { t: tNobel, a: 11 }, { t: tDreiP, a: 7 }, { t: tZweiZ, a: 7 }, { t: tDrachenP, a: 8 }, { t: tSchnur, a: 14 }];
  TREMORS = [{ a: tSturm1 - .1, b: tUm + .8, amp: 2.6 }, { a: tStat, b: tWeg + .7, amp: 2.2 }, { a: tLos - .2, b: tLos + .6, amp: 1.6 }, { a: bg.s, b: tHaelt + .3, amp: 1.4 }, { a: tKlage - .05, b: tKlage + .7, amp: 2 }, { a: tSchnur - .05, b: tSchnur + .8, amp: 1.8 }];
  DANGER = [tUm + .1, tWeg, tKlage + .1];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const kiteRig = (hx, hy, kx, ky, kz = -2.6, s = .55) => { kite(kx, ky, kz, s); string2(P(hx, hy, -2.6), P(kx, ky + .5 * s, kz), '#f4ead0', 30, 3); };
  SHOTS = [
    // H1 der erste Funkspruch über den Atlantik: ein Buchstabe
    { s: 0, e: tUnd - .05, light: () => ({ night: .75 }), cam: C(0, tUnd, -10.4, -9.4, -2), fx: () => { rain(.8); flash(.4, .6); },
      draw: t => { bgPass({ storm: true });
        person(marconi({ x: -.9, z: -2.6, face: 1, pose: 'hold', ear: 1, expr: t > tBuch ? 'grin' : 'neutral' }));
        kiteRig(-.75, -1.05, 1.3, -3.25, -2.6, .5);
        if (t > tBuch - .1) dots(.15, -3.05, -2.35, [tBuch, tBuch + .2, tBuch + .4], .17, .5);
        label(0, -4.85, -2.2, tFunk - .1, 'DER ERSTE FUNKSPRUCH', .42, '#ffffff');
        if (t > tBuch - .1) stampText(0, -4.15, -2.15, tBuch, 'EIN BUCHSTABE!', .5, '#ffe14d'); } },
    // H2 gehört nur von zwei Männern
    { s: tUnd - .05, e: bk.s, light: () => ({ night: .6, gold: .25 }), cam: C(tUnd, bk.s, -10.2, -9.4, 2), fx: () => rain(.35),
      draw: t => { bgPass({ room: true, app: true, storm: true }); lightPool(.6, -1.4, 1.5, 1.8, '255,200,110', .4);
        person(marconi({ x: -1.25, z: -2.6, face: 1, pose: 'hold', ear: 1, expr: 'grin' })); person(kemp({ x: 1.3, z: -2.62, face: -1, pose: 'point', ear: t > tZwei ? 1 : 0, expr: t > tZwei ? 'shock' : 'smile' }));
        label(0, -4.85, -2.2, tUnd, 'GEHÖRT VON…', .46, '#ffffff');
        if (t > tZwei - .1) stampText(0, -4.15, -2.15, tZwei, 'NUR 2 MÄNNERN', .46, '#ffe14d'); } },
    // K1 1901: Nachrichten nur per Kabel im Meer
    { s: bk.s, e: bm.s, light: () => ({ gold: .1 }), cam: C(bk.s, bm.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ board: true }); cableDiagram(-2.45, tNach);
        label(-1.45, -3.95, -2.4, tNach, 'AMERIKA', .18, '#ffffff'); label(1.5, -3.95, -2.4, tNach, 'EUROPA', .18, '#ffffff');
        setLayer(-2.55, 0); table(-1.2, -2.45, 1.4, '#6a4428'); telegraphKey(-1.2, -2.47); table(1.25, -2.45, 1.4, '#6a4428'); telegraphKey(1.25, -2.47);
        person(clerk({ x: -1.55, z: -2.62, face: 1, pose: 'hold', expr: 'smile', h: 1.45 })); person(clerk({ x: 1.6, z: -2.62, face: -1, pose: 'hold', expr: 'smile', h: 1.45, c: '#6a4a3a', seed: 42 }));
        label(0, -4.85, -2.2, t1901 - .1, '1901', .62, '#ffffff');
        if (t > tKabel - .1) stampText(0, -4.15, -2.15, tKabel, 'NUR PER SEEKABEL', .42, '#ffe14d'); } },
    // M1 Marconi, 27: ohne Kabel!
    { s: bm.s, e: be.s, light: () => ({ gold: .3 }), cam: C(bm.s, be.s, -10.4, -9.4, 2),
      draw: t => { bgPass({ room: true, app: true, wall: '#7a6a5a', wall2: '#6a5a4a' }); lightPool(.6, -1.4, 1.5, 1.6, '255,210,130', .3);
        person(marconi({ x: -.9, z: -2.6, face: 1, pose: t > tOhne ? 'cheer' : 'point', expr: 'grin', jump: t > tOhne ? -Math.abs(Math.sin(T * 6)) * .06 : 0 }));
        rings(1.2, -2.2, -2.4, tOhne, '255,225,120', 3, 1.0, -1);
        if (t > tOhne) { setLayer(-2.4, 0); X.beginPath(); X.moveTo(.75, -3.1); X.bezierCurveTo(1.1, -3.5, 1.4, -2.7, 1.75, -3.1); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#2a2228'; X.lineWidth = .06; X.stroke(); cross(1.25, -3.1, -2.38, .32, ramp(t, tOhne, .5)); }
        label(0, -4.85, -2.2, tGug - .2, 'GUGLIELMO MARCONI', .4, '#ffffff'); if (t > t27 - .1) label(0, -4.3, -2.2, t27, '27 JAHRE ALT', .3, '#ffe14d');
        if (t > tOhne - .1) stampText(0, -3.65, -2.15, tOhne, 'OHNE KABEL!', .46, '#ffe14d'); } },
    // E1 Experten lachen
    { s: be.s, e: tErde - .05, light: () => ({ gold: .2 }), cam: C(be.s, tErde, -10.4, -9.6, -2),
      draw: t => { bgPass({ hall: true, diag: () => { label(0, -5.2, 7.9, tFunkw, 'FUNKWELLEN', .5, '#f4f0e0'); if (t > tGerade - .1) { setLayer(7.9, 0); X.beginPath(); X.moveTo(-2.6, -3.6); X.lineTo(-2.6 + 5 * ramp(t, tGerade, .5), -3.6); X.strokeStyle = '#ffe14d'; X.lineWidth = .1; X.stroke(); } } });
        person(prof({ x: -1.5, z: -2.62, face: 1, pose: t > tLach ? 'cheer' : 'idle', expr: 'grin', jump: t > tLach ? -Math.abs(Math.sin(T * 9)) * .05 : 0 }));
        person(prof({ x: -.55, z: -2.6, face: 1, pose: t > tLach ? 'cheer' : 'idle', expr: 'grin', c: '#3a3040', seed: 22, jump: t > tLach ? -Math.abs(Math.sin(T * 9 + 1)) * .05 : 0 }));
        person(marconi({ x: 1.5, z: -2.62, face: -1, pose: 'idle', expr: t > tLach ? 'worried' : 'smile' }));
        label(0, -4.85, -2.2, tExp - .1, 'VIELE EXPERTEN…', .44, '#ffffff');
        if (t > tLach - .1) stampText(0, -4.15, -2.15, tLach, 'HAHA! UNMÖGLICH!', .42, '#ff8a6a'); } },
    // E2 Erde ist rund – Wellen fliegen davon
    { s: tErde - .05, e: bs.s, light: () => ({ gold: .2 }), cam: C(tErde, bs.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ hall: true, diag: () => boardEarth(0, -4.4, 2.6, ramp(t, tWellen - .1, 1.0)) });
        person(prof({ x: -1.5, z: -2.62, face: 1, pose: 'point', expr: 'grin' })); person(marconi({ x: 1.5, z: -2.62, face: -1, pose: t > tDavon ? 'shock' : 'idle', expr: t > tDavon ? 'shock' : 'worried' }));
        label(0, -4.85, -2.2, tErde - .1, 'DIE ERDE IST RUND', .42, '#ffffff');
        if (t > tDavon - .1) stampText(0, -4.15, -2.15, tDavon, 'WELLEN FLIEGEN DAVON!', .38, '#ff8a6a'); } },
    // S1 Cornwall: 20 Masten
    { s: bs.s, e: tSturm1 - .05, light: () => ({ gold: .2 }), cam: C(bs.s, tSturm1, -10.4, -9.6, -2),
      draw: t => { bgPass({ field: true });
        person(marconi({ x: -1.4, z: -2.6, face: 1, pose: t > t20 ? 'point' : 'idle', expr: 'grin' })); person(worker({ x: 1.45, z: -2.62, face: -1, pose: 'hold', item: 'hammer', expr: 'smile' }));
        label(0, -4.85, -2.2, tCorn - .1, 'CORNWALL, ENGLAND', .42, '#ffffff');
        if (t > t20 - .1) label(0, -4.25, -2.2, t20, '20 MASTEN', .36, '#ffe14d'); if (t > t60 - .1) stampText(0, -3.6, -2.15, t60, 'JE 60 METER', .42, '#ffe14d'); } },
    // S2 Sturm reißt sie um
    { s: tSturm1 - .05, e: tStat - .05, light: () => ({ night: .55 }), cam: C(tSturm1, tStat, -10.2, -9.6, 3), fx: () => { rain(1); windLines(1); flash(tUm - .1, .7); },
      draw: t => { bgPass({ field: true, storm: true, fall: ramp(t, tSturm1 + .2, 1.4) });
        person(marconi({ x: -1.15, z: -2.6, face: 1, pose: 'shock', expr: 'shock', lean: -6 })); person(worker({ x: 1.2, z: -2.62, face: -1, pose: 'shock', expr: 'shock', lean: -8 }));
        label(0, -4.85, -2.2, tSturm1 - .1, 'EIN STURM…', .5, '#ffffff');
        if (t > tUm - .1) stampText(0, -4.15, -2.15, tUm, 'ALLES UMGERISSEN!', .42, '#ff8a6a'); } },
    // S3 Amerika: auch weggeweht
    { s: tStat - .05, e: bw.s, light: () => ({ night: .5, gold: .1 }), cam: C(tStat, bw.s, -10.4, -9.6, -2), fx: () => { rain(.9); windLines(1); },
      draw: t => { bgPass({ field: true, sand: true, storm: true, fall: ramp(t, tWeg - .4, 1.0) });
        person(kemp({ x: -1.2, z: -2.6, face: 1, pose: 'shock', expr: 'shock', lean: -6 })); person(worker({ x: 1.3, z: -2.62, face: -1, pose: t > tWeg ? 'shock' : 'hold', item: t > tWeg ? null : 'hammer', expr: t > tWeg ? 'shock' : 'worried', c: '#4a6a8a', hat: 'cap', seed: 62 }));
        label(0, -4.85, -2.2, tStat - .1, 'DIE STATION IN AMERIKA?', .38, '#ffffff');
        if (t > tWeg - .1) stampText(0, -4.15, -2.15, tWeg, 'AUCH WEGGEWEHT!', .44, '#ff8a6a'); } },
    // W1 Warum Drachen nach Neufundland?
    { s: bw.s, e: tAnt - .05, light: () => ({ gold: .15 }), cam: C(bw.s, tAnt, -10.4, -9.6, 2),
      draw: t => { bgPass({ hx: -3.5 }); qmarks(0, -3.25, -2.3, tWeiss + .2, 3, .3);
        person(marconi({ x: -1.45, z: -2.6, face: 1, pose: 'hold', item: 'spool', expr: 'smile' })); person(kemp({ x: 1.45, z: -2.62, face: -1, pose: 'carry', expr: 'grin' })); kite(1.45, -2.25, -2.65, .55, .3);
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM DRACHEN?', .5, '#ffffff');
        if (t > tNeuf - .1) stampText(0, -4.15, -2.15, tNeuf, 'NEUFUNDLAND', .46, '#ffe14d'); } },
    // W2 Antenne = Draht, 150 m, so hoch wie möglich
    { s: tAnt - .05, e: tDrache1 - .05, light: () => ({ gold: .15 }), cam: t => keys(t, [{ t: tAnt, x: 0, y: -1.5, z: -10.6, hy: 250, roll: -1 }, { t: tDrache1, x: 0, y: -1.9, z: -9.8, hy: 300, roll: -2 }]),
      draw: t => { bgPass({ hx: -3.5 }); const up = ramp(t, tDraht, 1.8);
        person(marconi({ x: -1.2, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(kemp({ x: .2, z: -2.6, face: 1, pose: 'up', expr: 'grin' }));
        kiteRig(.45, -1.5, lerp(.6, 1.4, up), lerp(-2.4, -3.4, up), lerp(-2.6, -1.2, up), .5);
        label(0, -4.85, -2.2, tAnt - .1, 'ANTENNE = DRAHT', .46, '#ffffff');
        if (t > t150 - .1) stampText(0, -4.15, -2.15, t150, '150 METER', .5, '#ffe14d'); } },
    // W3 Drache reißt los, Ballon versagt
    { s: tDrache1 - .05, e: bg.s, light: () => ({ night: .35 }), cam: C(tDrache1, bg.s, -10.4, -9.6, -2), fx: () => windLines(.8),
      draw: t => { bgPass({ storm: true, hx: -3.5 }); const fly = ramp(t, tLos, 1.2), bl = ramp(t, tBallon - .3, .5);
        person(marconi({ x: -1.4, z: -2.6, face: 1, pose: t > tLos ? 'shock' : 'up', expr: t > tLos ? 'shock' : 'smile' }));
        person(kemp({ x: 1.4, z: -2.62, face: -1, pose: t > tVersagt ? 'shock' : 'up', expr: t > tVersagt ? 'shock' : 'worried' }));
        if (t < tLos) kiteRig(-1.25, -1.55, -.6, -3.3, -2.6, .45); else { kite(-.6 - fly * 2.2, -3.3 - fly * 1.6, -2.6 + fly * 2, .45, fly * 3); }
        if (t > tBallon - .3) { if (t < tVersagt) { balloon(1.0, -2.6 - bl * .2, -2.62, .6, bl); string2(P(1.25, -1.55, -2.6), P(1.0, -2.2, -2.62), '#f4ead0', 10, 2); } else { puff(1.0, -2.62, tVersagt, .3, -2.6); balloon(1.0 + (t - tVersagt) * .3, -1.0, -2.62, .45 * clamp(1 - (t - tVersagt) * 1.2, 0, 1) + .001, 1); } }
        label(0, -4.85, -2.2, tDrache1 - .1, 'DRACHE: LOSGERISSEN', .38, '#ffffff');
        if (t > tVersagt - .1) stampText(0, -4.15, -2.15, tVersagt, 'BALLON: VERSAGT', .42, '#ff8a6a'); } },
    // G1 12. Dezember, Sturm, ein Drache hält
    { s: bg.s, e: tVerab - .05, light: () => ({ night: .6 }), cam: t => keys(t, [{ t: bg.s, x: 0, y: -1.5, z: -10.4, hy: 250, roll: 2 }, { t: tVerab, x: 0, y: -1.7, z: -9.6, hy: 270, roll: -1 }]), fx: () => { rain(1); windLines(.8); flash(tSturm2, .5); },
      draw: t => { bgPass({ storm: true, hx: -3.0 });
        person(kemp({ x: -1.35, z: -2.62, face: 1, pose: 'up', expr: t > tHaelt ? 'grin' : 'worried', lean: -4 })); person(marconi({ x: 1.4, z: -2.6, face: -1, pose: 'point', expr: t > tHaelt ? 'grin' : 'worried' }));
        kiteRig(-1.2, -1.6, .3, -3.3 + Math.sin(T * 3) * .1, -2.6, .5);
        label(0, -4.85, -2.2, bg.s, '12. DEZEMBER 1901', .44, '#ffffff');
        if (t > tHaelt - .1) stampText(0, -4.15, -2.15, tHaelt, 'EIN DRACHE HÄLT!', .44, '#ffe14d'); } },
    // G2 England morst immer wieder: S = drei Punkte
    { s: tVerab - .05, e: br.s, light: () => ({ night: .45, gold: .2 }), cam: C(tVerab, br.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: true, wall: '#6a6a7a', wall2: '#5a5a6a', winX: 2.9 }); lightPool(0, -1.4, -2.5, 1.8, '255,210,130', .3);
        setLayer(-2.5, 0); table(.05, -2.5, 1.6, '#6a4428'); telegraphKey(.05, -2.52);
        person(clerk({ x: -1.25, z: -2.6, face: 1, pose: 'hold', expr: 'smile', hat: 'fedora' })); person(worker({ x: 1.35, z: -2.62, face: -1, pose: 'idle', expr: 'smile', hat: 'capb' }));
        rings(.05, -1.2, -2.48, tMorst, '255,225,120', 3, .9);
        if (t > tDrei - .1) dots(.05, -3.0, -2.35, [tDrei, tDrei + .18, tDrei + .36], .17, .5);
        label(0, -4.85, -2.2, tEngl - .1, 'ENGLAND MORST…', .44, '#ffffff');
        if (t > tS - .1) stampText(0, -4.15, -2.15, tS, '„S“ = · · ·', .5, '#ffe14d'); } },
    // R1 halb eins: piep piep piep
    { s: br.s, e: tHoeren - .05, light: () => ({ night: .55, gold: .25 }), cam: t => keys(t, [{ t: br.s, x: 0, y: -1.5, z: -10.0, hy: 250, roll: -1 }, { t: tHoeren, x: -.2, y: -1.7, z: -9.0, hy: 270, roll: 1 }]), fx: () => rain(.3),
      draw: t => { bgPass({ room: true, app: true, storm: true }); lightPool(.6, -1.4, 1.5, 1.8, '255,200,110', .45);
        person(marconi({ x: -.9, z: -2.6, face: 1, pose: 'hold', ear: 1, expr: t > tP1 ? 'shock' : 'neutral' })); person(kemp({ x: 1.35, z: -2.64, face: -1, pose: 'idle', expr: 'worried' }));
        dots(.25, -3.15, -2.35, [tP1, tP2, tP3], .2, .55);
        label(0, -4.85, -2.2, tHalb - .2, '12:30 UHR', .5, '#ffffff'); } },
    // R2 Hören Sie etwas, Mr. Kemp? – Kemp hört es auch
    { s: tHoeren - .05, e: bi.s, light: () => ({ night: .5, gold: .3 }), cam: C(tHoeren, bi.s, -10.2, -9.4, 2), fx: () => rain(.3),
      draw: t => { bgPass({ room: true, app: true, storm: true }); lightPool(.6, -1.4, 1.5, 1.8, '255,200,110', .45);
        person(marconi({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(kemp({ x: 1.0, z: -2.62, face: -1, pose: 'hold', ear: 1, expr: t > tAuch ? 'grin' : 'neutral', jump: t > tAuch ? -Math.abs(Math.sin(T * 8)) * .06 : 0 }));
        if (t > tAuch) sparkle(1.0, -2.2, -2.4, tAuch, .5, 6);
        bubbleText(.15, -3.3, -2.3, tHoeren, 'HÖREN SIE ETWAS?', .4);
        if (t > tAuch - .1) stampText(0, -4.15, -2.15, tAuch, 'KEMP HÖRT ES AUCH!', .42, '#ffe14d'); } },
    // I1 über 3000 km – um die Erdkrümmung herum
    { s: bi.s, e: tGrund - .05, light: () => ({ night: .3 }), cam: C(bi.s, tGrund, -10.4, -9.6, -2),
      draw: t => { bgPass({ board: true }); const d = ionoDiagram(-2.45, ramp(t, bi.s + .2, 1.6), 0, 0);
        label(d.A[0] - .2, d.A[1] - .25, -2.4, bi.s + .3, 'CORNWALL', .17, '#ffe14d'); label(d.B[0] + .3, d.B[1] - .25, -2.4, bi.s + .3, 'NEUFUNDLAND', .17, '#ff8a6a');
        person(marconi({ x: -1.5, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', h: 1.3 })); person(kemp({ x: 1.55, z: -2.6, face: -1, pose: 'cheer', expr: 'grin', h: 1.25 }));
        label(0, -4.85, -2.2, t3000 - .1, 'ÜBER 3000 KM', .52, '#ffffff');
        if (t > tKruemm - .1) stampText(0, -4.15, -2.15, tKruemm, 'UM DIE KRÜMMUNG!', .42, '#ffe14d'); } },
    // I2 der Grund: Ionosphäre
    { s: tGrund - .05, e: bd.s, light: () => ({ night: .35 }), cam: t => keys(t, [{ t: tGrund, x: 0, y: -1.5, z: -10.4, hy: 250, roll: 1 }, { t: bd.s, x: 0, y: -1.8, z: -9.6, hy: 280, roll: -1 }]),
      draw: t => { bgPass({ board: true }); const d = ionoDiagram(-2.45, 1, ramp(t, tGel, .8), 0);
        if (t > tZur) { const u = ((t - tZur) * .8) % 1; setLayer(-2.45, 0); const q = u < .5 ? [lerp(d.A[0], d.M[0], u * 2), lerp(d.A[1], d.M[1], u * 2)] : [lerp(d.M[0], d.B[0], u * 2 - 1), lerp(d.M[1], d.B[1], u * 2 - 1)]; ell(q[0], q[1], .09, .09); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
        person(marconi({ x: -1.5, z: -2.6, face: 1, pose: 'point', expr: 'grin', h: 1.3 })); person(prof({ x: 1.55, z: -2.6, face: -1, pose: t > tIono ? 'shock' : 'idle', expr: t > tIono ? 'shock' : 'worried', h: 1.3 }));
        label(0, -4.85, -2.2, tGrund - .1, 'GELADENE SCHICHT', .44, '#ffffff');
        if (t > tIono - .1) stampText(0, -4.15, -2.15, tIono, 'IONOSPHÄRE', .5, '#c8b8ff'); } },
    // D1 Signal zu schwach für einen Schreiber
    { s: bd.s, e: tKabG - .2, light: () => ({ gold: .2, night: .2 }), cam: C(bd.s, tKabG, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, app: true, tape: .6 + ramp(t, bd.s, 2) * .3, marks: false }); lightPool(.6, -1.4, 1.5, 1.6, '255,210,130', .3);
        person(marconi({ x: -1.4, z: -2.6, face: 1, pose: 'point', expr: t > tSchwach ? 'worried' : 'neutral' })); person(prof({ x: 1.5, z: -2.62, face: -1, pose: t > tSchreib ? 'point' : 'idle', expr: 'neutral' })); qmarks(1.5, -2.75, -2.3, tSchreib, 3, .26);
        label(0, -4.85, -2.2, tDoch - .1, 'DAS SIGNAL?', .5, '#ffffff');
        if (t > tSchwach - .1) stampText(0, -4.15, -2.15, tSchwach, 'ZU SCHWACH ZUM SCHREIBEN', .36, '#ff8a6a'); } },
    // D2 Kabelgesellschaft droht mit Klage
    { s: tKabG - .2, e: bpr.s, light: () => ({ night: .5, gold: .1 }), cam: C(tKabG, bpr.s, -10.4, -9.6, 2), fx: () => rain(.6),
      draw: t => { bgPass({ storm: true, hx: -2.5 });
        person(lawyer({ x: -1.3, z: -2.6, face: 1, pose: t > tKlage ? 'point' : 'hold', item: t > tKlage ? null : 'letter', expr: 'neutral' }));
        person(marconi({ x: 1.45, z: -2.62, face: -1, pose: t > tKlage ? 'shock' : 'idle', expr: t > tKlage ? 'shock' : 'worried' }));
        label(0, -4.85, -2.2, tKabG - .1, 'DIE KABELGESELLSCHAFT', .4, '#ffffff');
        if (t > tKlage - .1) stampText(0, -4.15, -2.15, tKlage, 'DROHT MIT KLAGE!', .44, '#ff8a6a'); } },
    // P1 zwei Monate später, auf einem Schiff, vor Zeugen
    { s: bpr.s, e: t1909 - .05, light: () => ({ gold: .2 }), cam: C(bpr.s, t1909, -10.4, -9.6, -2),
      draw: t => { bgPass({ deck: true }); setLayer(-2.5, 0); table(0, -2.5, 1.8, '#6a4428'); receiver(.6, -2.52, { tape: ramp(t, tGeraet, 1.6), marks: true });
        person(marconi({ x: -1.55, z: -2.62, face: 1, pose: t > tZeugen1 ? 'cheer' : 'point', expr: 'grin' }));
        person(captain({ x: 1.6, z: -2.64, face: -1, pose: t > tZeugen1 ? 'cheer' : 'idle', expr: t > tZeugen1 ? 'grin' : 'neutral' }));
        label(0, -4.85, -2.2, bpr.s, '2 MONATE SPÄTER', .46, '#ffffff'); if (t > tSchiff - .1) label(0, -4.3, -2.2, tSchiff, 'AUF EINEM SCHIFF', .3, '#ffe14d');
        if (t > tZeugen1 - .1) stampText(0, -3.65, -2.15, tZeugen1, 'VOR ZEUGEN!', .46, '#ffe14d'); } },
    // P2 1909 Nobelpreis
    { s: t1909 - .05, e: bp.s, light: () => ({ gold: .35 }), cam: C(t1909, bp.s, -10.2, -9.4, 2),
      draw: t => { bgPass({ stage: true }); lightPool(0, -1.2, -2.5, 1.8, '255,220,150', .45);
        person(marconi({ x: 0, z: -2.6, face: 1, pose: t > tNobel ? 'cheer' : 'idle', expr: 'grin', jump: t > tNobel ? -Math.abs(Math.sin(T * 6)) * .06 : 0 }));
        medal(0, -2.95, -2.4, .55, gk(tNobel - .1)); sparkle(0, -2.95, -2.35, tNobel, .5, 7);
        person(clerk({ x: -1.6, z: -2.66, face: 1, pose: 'cheer', expr: 'grin', hat: 'tophat', c: '#1e1c24' })); person(kemp({ x: 1.6, z: -2.66, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, t1909 - .1, '1909', .62, '#ffffff');
        if (t > tNobel - .1) stampText(0, -4.15, -2.15, tNobel, 'NOBELPREIS!', .5, '#ffe14d'); } },
    // F1 das kabellose Zeitalter begann mit: 3 Punkten, 2 Zeugen, 1 Drachen
    { s: bp.s, e: tAn - .05, light: () => ({ gold: .5 }), cam: C(bp.s, tAn, -10.4, -9.6, -2),
      draw: t => { bgPass({ hx: -3.5 });
        person(marconi({ x: -1.35, z: -2.6, face: 1, pose: 'up', expr: 'grin' })); person(kemp({ x: 1.4, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        kiteRig(-1.2, -1.65, .5, -3.05, -2.6, .48);
        label(0, -4.85, -2.2, tKabl - .1, 'DAS KABELLOSE ZEITALTER', .38, '#ffffff');
        if (t > tDreiP - .1) label(0, -4.3, -2.2, tDreiP, t > tZweiZ - .05 ? '3 PUNKTE · 2 ZEUGEN' : '3 PUNKTE', .32, '#ffe14d');
        if (t > tDrachenP - .1) stampText(0, -3.7, -2.15, tDrachenP, '1 DRACHEN', .42, '#ffe14d'); } },
    // F2 … an einer Schnur
    { s: tAn - .05, e: bp.e, light: () => ({ gold: .55 }), cam: t => keys(t, [{ t: tAn, x: -.3, y: -1.7, z: -9.8, hy: 270, roll: -1 }, { t: tSchnur + .4, x: -.5, y: -2.0, z: -8.6, hy: 300, roll: 2 }, { t: bp.e, x: -.5, y: -2.0, z: -8.4, hy: 300, roll: 3 }]),
      draw: t => { bgPass({ hx: -3.5 });
        person(marconi({ x: -1.15, z: -2.6, face: 1, pose: 'up', expr: t > tSchnur ? 'grin' : 'smile' }));
        const hl = t > tSchnur - .1; kite(.55, -3.25, -2.6, .48); string2(P(-1.0, -1.65, -2.6), P(.55, -3.25 + .24, -2.6), hl ? '#ffe14d' : '#f4ead0', 30, hl ? 6 : 3);
        if (hl) sparkle(-.2, -2.6, -2.4, tSchnur, .4, 6);
        label(-.4, -4.75, -2.2, tAn - .1, 'KABELLOS?', .46, '#ffffff');
        if (t > tSchnur - .1) stampText(-.4, -4.1, -2.15, tSchnur, 'AN EINER SCHNUR!', .42, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
