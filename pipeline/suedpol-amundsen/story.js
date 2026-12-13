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
// Amundsen am Südpol (14.12.1911): Der erste Mensch am Südpol wollte eigentlich zum Nordpol
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'hood' || t === 'hoodB') { // Pelzkapuze mit Fellrand
    const pc = t === 'hood' ? '#8a6038' : '#6a5038';
    X.beginPath(); X.ellipse(0, hy - .02 * HH, .66 * hw, .66 * HH, 0, PI * .78, PI * 2.22); X.lineWidth = .2 * hw; X.strokeStyle = col(pc, 0, 0); X.stroke();
    X.beginPath(); X.ellipse(0, hy - .02 * HH, .56 * hw, .57 * HH, 0, PI * .8, PI * 2.2); X.lineWidth = .14 * hw; X.strokeStyle = col('#efe4cf', 0, 0); X.stroke();
    for (let i = 0; i < 14; i++) { const a = PI * .82 + i / 13 * PI * 1.36; X.beginPath(); X.moveTo(Math.cos(a) * .5 * hw, hy - .02 * HH + Math.sin(a) * .5 * HH); X.lineTo(Math.cos(a) * .64 * hw, hy - .02 * HH + Math.sin(a) * .64 * HH); X.lineWidth = .025 * hw; X.strokeStyle = col('#c8b898', 0, 0); X.stroke(); }
    X.beginPath(); X.ellipse(0, hy - .02 * HH, .77 * hw, .77 * HH, 0, PI * .8, PI * 2.2); X.lineWidth = 3 / S; X.strokeStyle = PLUM; X.stroke();
    X.restore(); return; }
  if (t === 'navy') { // Marine-Schirmmütze
    rect(-.5 * hw, top - .02 * HH, hw, .2 * HH); X.fillStyle = col('#1e2a48', 0, 0); X.fill(); X.stroke();
    ell(0, top - .02 * HH, .56 * hw, .1 * HH); X.fillStyle = col('#24325a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.18 * hw, top + .2 * HH, .4 * hw, .07 * HH, 0, 0, PI); X.fillStyle = '#121216'; X.fill(); X.stroke();
    ell(0, top + .08 * HH, .07 * hw, .06 * HH); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'woolB') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#e8e8ec', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'cap2') { X.beginPath(); X.ellipse(0, top + .1 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a4a3a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .1 * HH, .32 * hw, .06 * HH, 0, 0, PI); X.fillStyle = col('#4a3a2a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'paper' || t === 'tele') { X.save(); X.translate((l[0] + r[0]) / 2 + .04, (l[1] + r[1]) / 2 - .12); X.rotate(-.06);
    rect(-.22, -.16, .44, .3); X.fillStyle = t === 'tele' ? '#f6ecc8' : '#f2efe4'; X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.17, -.08 + i * .06); X.lineTo(.17, -.08 + i * .06); } X.lineWidth = .014; X.stroke(); X.restore(); return; }
  if (t === 'letter') { X.save(); X.translate(r[0] + .08, r[1] - .06); X.rotate(-.2); rect(-.12, -.08, .24, .16); X.fillStyle = '#f6f0dc'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.12, -.08); X.lineTo(0, .01); X.lineTo(.12, -.08); X.lineWidth = .012; X.stroke(); X.restore(); return; }
  if (t === 'flagpole') { X.save(); X.beginPath(); X.moveTo(r[0], r[1] + .5); X.lineTo(r[0], r[1] - 1.3); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke(); X.restore();
    noFlag(r[0], r[1] - 1.3, null, .62, 1); return; }
  if (t === 'skis') { X.save(); for (const dx of [-.06, .06]) { X.beginPath(); X.moveTo(r[0] + dx, r[1] + .7); X.lineTo(r[0] + dx + .02, r[1] - 1.1); X.quadraticCurveTo(r[0] + dx + .03, r[1] - 1.22, r[0] + dx - .05, r[1] - 1.25);
      X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#b07a40', 0, 0); X.lineWidth = .045; X.stroke(); } X.restore(); return; }
  if (t === 'rope') { X.save(); X.beginPath(); X.moveTo(l[0], l[1]); X.lineTo(-1.4, -.25); X.strokeStyle = col('#c8b088', 0, 0); X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'map') { X.save(); X.translate(r[0] + .1, r[1] - .15); X.rotate(.1); rect(-.24, -.18, .48, .34); X.fillStyle = '#efe2bc'; X.fill(); X.stroke();
    ell(0, -.01, .1, .1); X.strokeStyle = '#3a6aa8'; X.lineWidth = .016; X.stroke(); X.restore(); return; }
  return _item(t, hands, h, p);
};
// ---------- characters ----------
const amu = (o) => Object.assign({ c: '#8a6038', hat: 'hood', belt: '#4a3020', shoe: '#5a3a22', seed: 11, h: 1.82, expr: 'smile' }, o);   // Amundsen (Fell)
const amuS = (o) => Object.assign({ c: '#2e3442', hat: 'cap2', belt: null, shoe: '#2a2228', seed: 11, h: 1.82, expr: 'smile' }, o);  // Amundsen (Stadt/Schiff)
const crew = (o) => Object.assign({ c: '#7a5a3a', hat: 'beanie', belt: '#3a2a1a', shoe: '#3a2a1a', seed: 21, h: 1.72, expr: 'smile' }, o);
const scott = (o) => Object.assign({ c: '#24325a', hat: 'navy', belt: '#f0c030', shoe: '#18181e', seed: 31, h: 1.78, expr: 'smile' }, o);
const brit = (o) => Object.assign({ c: '#6a6a58', hat: 'wool', belt: '#3a3a30', shoe: '#2a2a22', seed: 41, h: 1.74, expr: 'neutral' }, o);
const inuk = (o) => Object.assign({ c: '#6a5038', hat: 'hoodB', belt: '#e8dcc0', shoe: '#4a3828', seed: 51, h: 1.66, expr: 'smile' }, o);
const towns = (o) => Object.assign({ c: '#3a3442', hat: 'tophat', belt: null, shoe: '#1a1a20', seed: 61, h: 1.76, expr: 'neutral' }, o);
const sci = (o) => Object.assign({ c: '#eef0f2', hat: 'short', belt: null, shoe: '#2a2a30', seed: 71, h: 1.74, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ c: '#7a4a3a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 81, h: 1.3, expr: 'grin' }, o);
// kurzes Haar (für Forscher)
const _hat3 = hat; hat = function (t, hy, HH, hw, f, lift) { if (t === 'short') { const top = hy - HH * .5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  X.beginPath(); X.ellipse(0, top + .22 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#8a8a90', 0, 0); X.fill(); X.stroke(); X.restore(); return; } return _hat3(t, hy, HH, hw, f, lift); };
function ghost(a, fn) { X.save(); const ga = X.globalAlpha; const sl = setLayer; setLayer = (z, f) => { sl(z, f); X.globalAlpha = a; }; try { fn(); } finally { setLayer = sl; X.globalAlpha = ga; X.restore(); } }

// ---------- text helpers ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.5); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.45); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
bubbleText = function (x, y, z, t0, txt, s = 1, fill = '#ffffff', tc = PLUM) {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.font = '800 .62px Poppins'; let w = X.measureText(txt).width; const sc = Math.min(s, 2.7 / (w + .64));
  X.save(); X.translate(x, y); X.scale(k * sc, k * sc); X.textAlign = 'center'; X.textBaseline = 'middle';
  ell(0, 0, w / 2 + .32, .5); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.15, .42); X.lineTo(-.35, .8); X.lineTo(.1, .46); X.fillStyle = fill; X.fill();
  X.fillStyle = tc; X.fillText(txt, 0, .03); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic';
};
// ---------- effects ----------
function flash(t0, a = .8, c = '255,255,255') { const u = (T - t0) / .25; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(${c},${a * (1 - u)})`; X.fillRect(0, 0, W, H); }
function cross(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - s, y - s); X.lineTo(x - s + 2 * s * Math.min(1, k * 2), y - s + 2 * s * Math.min(1, k * 2));
  if (k > .5) { X.moveTo(x + s, y - s); X.lineTo(x + s - 2 * s * (k - .5) * 2, y - s + 2 * s * (k - .5) * 2); } X.strokeStyle = PLUM; X.lineWidth = .17; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#e02a2a'; X.lineWidth = .11; X.stroke(); }
function aurora(a = 1) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (let b = 0; b < 3; b++) { const y0 = 260 + b * 150; X.beginPath(); X.moveTo(-50, y0);
    for (let x = -50; x <= W + 50; x += 30) X.lineTo(x, y0 + Math.sin(x * .006 + T * .6 + b * 2) * 80 + Math.sin(x * .017 + T * 1.1 + b) * 26);
    for (let x = W + 50; x >= -50; x -= 30) X.lineTo(x, y0 + 260 + Math.sin(x * .006 + T * .6 + b * 2) * 80);
    X.closePath(); const g = X.createLinearGradient(0, y0 - 80, 0, y0 + 340); g.addColorStop(0, 'rgba(80,255,170,0)'); g.addColorStop(.35, `rgba(80,255,170,${.32 * a})`); g.addColorStop(1, 'rgba(120,80,255,0)'); X.fillStyle = g; X.fill(); }
  X.restore(); }
function windLines(n = 40, a = .6) { X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(255,255,255,${a})`; X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const y = rnd(i * 5) * H, x = ((rnd(i * 3) * (W + 600) - T * (900 + rnd(i) * 600)) % (W + 600) + W + 600) % (W + 600) - 300; X.lineWidth = 2 + rnd(i * 7) * 3; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 120 + rnd(i) * 160, y + 10); X.stroke(); } }
function blizzard(n = 220, a = 1) { X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sp = 260 + rnd(i) * 300, x = ((rnd(i * 3) * W * 1.4 - T * sp * 1.6) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, y = (rnd(i * 7) * H + T * sp * .7) % H, r = 2 + rnd(i * 9) * 5;
    X.fillStyle = `rgba(255,255,255,${a * (.5 + .5 * rnd(i * 5))})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); } }

// ---------- props ----------
function noFlag(x, y, z, w, k = 1) { // norwegische Flagge, wehend (Proportion 22:16)
  if (k <= 0) return; if (z !== null) setLayer(z, 0); const h = w * 16 / 22, n = 11;
  X.save(); X.translate(x, y); X.scale(k, k);
  for (let i = 0; i < n; i++) { const dy = Math.sin(T * 6 - i * .7) * w * .035 * (i / n); X.save(); X.beginPath(); X.rect(i * w / n - .002, -1, w / n + .004, 2); X.clip(); X.translate(0, dy);
    rect(0, 0, w, h); X.fillStyle = '#ba1c30'; X.fill(); rect(w * 6 / 22, 0, w * 4 / 22, h); X.fillStyle = '#ffffff'; X.fill(); rect(0, h * 6 / 16, w, h * 4 / 16); X.fill();
    rect(w * 7 / 22, 0, w * 2 / 22, h); X.fillStyle = '#123a7a'; X.fill(); rect(0, h * 7 / 16, w, h * 2 / 16); X.fill(); X.restore(); }
  X.beginPath(); X.moveTo(0, 0); for (let i = 0; i <= n; i++) X.lineTo(i * w / n, Math.sin(T * 6 - i * .7) * w * .035 * (i / n)); for (let i = n; i >= 0; i--) X.lineTo(i * w / n, h + Math.sin(T * 6 - i * .7) * w * .035 * (i / n)); X.closePath();
  X.strokeStyle = PLUM; X.lineWidth = w * .03; X.stroke(); X.restore(); }
function flagPole(x, z, hgt = 2.4, w = .8, k = 1) { setLayer(z, 0); const top = -hgt * Math.min(1, k * 1.5); X.beginPath(); X.moveTo(x, 0); X.lineTo(x, top); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = col('#8a6a4a', 0, 0); X.lineWidth = .05; X.stroke();
  noFlag(x, top, z, w, clamp(k * 1.5 - .5, 0, 1)); }
function dog(x, z, o = {}) { // Schlittenhund
  setLayer(z, 0); const f = o.f || 1, s = o.s || 1, run = o.run ?? null, ph = (run ?? 0);
  X.save(); X.translate(x, 0); X.scale(f * s, s); X.strokeStyle = PLUM; X.lineWidth = .025; X.lineCap = 'round';
  ell(0, -.01, .3, .04); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  const bob = run !== null ? -Math.abs(Math.sin(ph)) * .04 : 0; X.translate(0, bob);
  for (let i = 0; i < 4; i++) { const lx = [-.2, -.12, .14, .22][i], sw = run !== null ? Math.sin(ph + (i % 2 ? PI : 0) + (i > 1 ? PI / 2 : 0)) * .1 : 0;
    X.beginPath(); X.moveTo(lx, -.28); X.lineTo(lx + sw, -.02); X.lineWidth = .05; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .03; X.strokeStyle = col(i % 2 ? '#7a7f88' : '#9aa0aa', 0, 0); X.stroke(); }
  X.lineWidth = .025; X.strokeStyle = PLUM;
  X.beginPath(); X.moveTo(-.28, -.36); X.quadraticCurveTo(-.48, -.55 - (run !== null ? Math.sin(ph * 2) * .05 : 0), -.36, -.6); X.lineWidth = .07; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .045; X.strokeStyle = col('#8a8f99', 0, 0); X.stroke();
  ell(0, -.34, .3, .12); X.fillStyle = col('#8a8f99', 0, 0); X.fill(); X.lineWidth = .025; X.strokeStyle = PLUM; X.stroke();
  X.beginPath(); X.ellipse(.02, -.29, .24, .06, 0, 0, PI); X.fillStyle = col('#eef0f4', 0, 0); X.fill();
  ell(.33, -.46, .12, .1); X.fillStyle = col('#8a8f99', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.38, -.47); X.lineTo(.5, -.42); X.lineTo(.4, -.38); X.closePath(); X.fillStyle = col('#eef0f4', 0, 0); X.fill(); X.stroke(); ell(.5, -.425, .02, .02); X.fillStyle = PLUM; X.fill();
  for (const ex of [.26, .36]) { X.beginPath(); X.moveTo(ex - .04, -.53); X.lineTo(ex, -.64); X.lineTo(ex + .04, -.53); X.closePath(); X.fillStyle = col('#6a6f78', 0, 0); X.fill(); X.stroke(); }
  ell(.37, -.48, .018, .022); X.fillStyle = PLUM; X.fill();
  if (o.tongue) { X.beginPath(); X.ellipse(.45, -.37, .03, .05, .3, 0, PI); X.fillStyle = '#e06a7a'; X.fill(); }
  X.restore(); }
function pony(x, z, o = {}) { setLayer(z, 0); const f = o.f || 1, s = o.s || 1, sh = o.shiver ? Math.sin(T * 50) * .015 : 0;
  X.save(); X.translate(x + sh, 0); X.scale(f * s, s); X.strokeStyle = PLUM; X.lineWidth = .03; X.lineCap = 'round';
  ell(0, -.01, .55, .06); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  for (const lx of [-.38, -.26, .26, .38]) { X.beginPath(); X.moveTo(lx, -.6); X.lineTo(lx + (o.sag ? .04 : 0), -.03); X.lineWidth = .09; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .06; X.strokeStyle = col('#c8b494', 0, 0); X.stroke(); }
  X.lineWidth = .03; X.strokeStyle = PLUM;
  ell(0, -.78, .55, .24); X.fillStyle = col('#d8c8a8', 0, 0); X.fill(); X.stroke();
  rect(-.3, -1.0, .55, .38); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke(); // Decke
  X.beginPath(); X.moveTo(.4, -.86); X.lineTo(.62, -1.3 + (o.sag ? .25 : 0)); X.lineTo(.8, -1.24 + (o.sag ? .25 : 0)); X.lineTo(.58, -.75); X.closePath(); X.fillStyle = col('#d8c8a8', 0, 0); X.fill(); X.stroke();
  const hy = -1.3 + (o.sag ? .25 : 0); ell(.82, hy + .04, .2, .12, .5); X.fillStyle = col('#d8c8a8', 0, 0); X.fill(); X.stroke(); ell(.82, hy - .02, .02, .025); X.fillStyle = PLUM; X.fill();
  X.beginPath(); X.moveTo(.66, hy - .08); X.lineTo(.7, hy - .22); X.lineTo(.76, hy - .08); X.fillStyle = col('#c8b494', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.55, -.86); X.quadraticCurveTo(-.72, -.6, -.64, -.38); X.lineWidth = .08; X.strokeStyle = col('#8a7050', 0, 0); X.stroke();
  if (o.shiver) { X.lineWidth = .02; X.strokeStyle = '#bfe0ff'; for (const sx of [-.7, .95]) { X.beginPath(); X.moveTo(sx, -1.0); X.lineTo(sx + .06 * Math.sign(sx), -.9); X.lineTo(sx, -.8); X.stroke(); } }
  X.restore(); }
function sledge(x, z, s = 1, load = true) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .03; X.lineCap = 'round';
  X.beginPath(); X.moveTo(-.7, -.04); X.lineTo(.65, -.04); X.quadraticCurveTo(.85, -.04, .85, -.22); X.lineWidth = .06; X.stroke(); X.lineWidth = .035; X.strokeStyle = col('#b07a40', 0, 0); X.stroke();
  X.strokeStyle = PLUM; X.lineWidth = .03; for (const px of [-.55, -.1, .35]) { X.beginPath(); X.moveTo(px, -.04); X.lineTo(px, -.28); X.stroke(); }
  rect(-.7, -.32, 1.4, .06); X.fillStyle = col('#c08a50', 0, 0); X.fill(); X.stroke();
  if (load) { rect(-.6, -.62, 1.1, .3); X.fillStyle = col('#6a7a5a', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.6, -.47); X.lineTo(.5, -.47); X.moveTo(-.1, -.62); X.lineTo(-.1, -.32); X.strokeStyle = col('#3a3a2a', 0, 0); X.stroke(); }
  X.beginPath(); X.moveTo(-.7, -.32); X.lineTo(-.78, -.95); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore(); }
function dogTeam(x, z, n, run, o = {}) { // Schlitten bei x, Hunde nach +x
  const pairs = Math.ceil(n / 2); setLayer(z, 0);
  X.beginPath(); X.moveTo(x + .85, -.2); X.lineTo(x + 1.0 + pairs * .62, -.32); X.strokeStyle = col('#3a2a1a', 0, 0); X.lineWidth = .02; X.stroke();
  for (let i = pairs - 1; i >= 0; i--) { dog(x + 1.25 + i * .62, z + .25, { run: run + i * .9 + 1.3, s: .8 }); }
  sledge(x, z, 1, true);
  for (let i = pairs - 1; i >= 0; i--) { dog(x + 1.15 + i * .62, z - .05, { run: run + i * .9, s: .8, tongue: o.tongue }); } }
function motorSledge(x, z, o = {}) { setLayer(z, 0); const br = o.broken || 0; X.save(); X.translate(x + (br > 0 ? Math.sin(T * 40) * .02 * (1 - br) : 0), 0); X.strokeStyle = PLUM; X.lineWidth = .03; X.lineJoin = 'round';
  rect(-.8, -.3, 1.6, .26); X.fillStyle = '#2a2a2e'; X.fill(); X.stroke(); for (let i = 0; i < 6; i++) { ell(-.65 + i * .26, -.17, .09, .09); X.fillStyle = '#5a5a60'; X.fill(); X.stroke(); }
  rect(-.7, -.85, 1.25, .55); X.fillStyle = col('#7a6a5a', 0, 0); X.fill(); X.stroke(); rect(-.62, -.78, .5, .3); X.fillStyle = col('#2a2a30', 0, 0); X.fill();
  rect(.3, -1.25, .14, .42); X.fillStyle = '#3a3a40'; X.fill(); X.stroke();
  for (let i = 0; i < 6; i++) { const u = ((T * .7 + i / 6) % 1), r = .1 + u * .35; ell(.37 + Math.sin(u * 4 + i) * .15 + u * .3, -1.3 - u * 1.4, r, r * .8); X.fillStyle = br > 0 ? `rgba(40,36,44,${.85 * (1 - u)})` : `rgba(220,220,226,${.6 * (1 - u)})`; X.fill(); }
  X.restore(); }
function tent(x, z, s = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.95, 0); X.lineTo(0, -1.75); X.lineTo(.95, 0); X.closePath(); X.fillStyle = col(o.c || '#6a5a48', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.95, 0); X.lineTo(0, -1.75); X.lineTo(-.3, 0); X.closePath(); X.fillStyle = col('#56483a', 0, 0); X.fill();
  X.beginPath(); X.moveTo(-.1, 0); X.lineTo(0, -.85); X.lineTo(.32, 0); X.closePath(); X.fillStyle = o.lit ? '#ffcf6a' : '#2a221c'; X.fill(); X.stroke();
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .5, -.9); X.lineTo(sx * 1.4, 0); X.strokeStyle = col('#c8b898', 0, 0); X.lineWidth = .015; X.stroke(); }
  X.beginPath(); X.moveTo(0, -1.75); X.lineTo(0, -2.5); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.restore();
  if (o.flag !== false) noFlag(x + .0, -2.5 * s, z, .7 * s, o.flagK ?? 1); }
function igloo(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.arc(0, 0, 1.3, PI, 2 * PI); X.closePath(); X.fillStyle = col('#eef4fa', 0, 0); X.fill(); X.stroke();
  X.save(); X.beginPath(); X.arc(0, 0, 1.3, PI, 2 * PI); X.clip(); X.strokeStyle = col('#b8c8da', 0, 0); X.lineWidth = .02;
  for (let r = 0; r < 4; r++) { const y = -.3 - r * .3; X.beginPath(); X.moveTo(-1.4, y); X.lineTo(1.4, y); X.stroke(); for (let i = -4; i <= 4; i++) { const xx = i * .4 + (r % 2) * .2; X.beginPath(); X.moveTo(xx, y + .3); X.lineTo(xx, y); X.stroke(); } } X.restore();
  X.beginPath(); X.arc(.55, 0, .38, PI, 2 * PI); X.closePath(); X.fillStyle = col('#e4ecf4', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.arc(.55, 0, .24, PI, 2 * PI); X.closePath(); X.fillStyle = '#2a3446'; X.fill();
  X.restore(); }
function palm(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .05;
  X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(.3, -1.6, .1, -3.2); X.lineWidth = .22; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .16; X.strokeStyle = col('#8a6a4a'); X.stroke();
  for (let i = 0; i < 7; i++) { const a = -PI + i / 6 * PI + Math.sin(T * 1.5 + i) * .05; X.beginPath(); X.moveTo(.1, -3.2); X.quadraticCurveTo(.1 + Math.cos(a) * .9, -3.6 + Math.sin(a) * .5, .1 + Math.cos(a) * 1.6, -3.0 + Math.sin(a) * .3 + .4);
    X.lineWidth = .2; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .14; X.strokeStyle = col(i % 2 ? '#3a8a4a' : '#4a9a5a'); X.stroke(); }
  X.restore(); }
function ship(x, z, s = 1, o = {}) { // Polarschiff (Dreimaster, stilisiert)
  setLayer(z); X.save(); X.translate(x, (o.bob ?? Math.sin(T * 1.4) * .08) * s); X.scale(s * (o.f || 1), s); X.strokeStyle = PLUM; X.lineWidth = .06; X.lineJoin = 'round';
  for (const [mx, mh] of [[-2.2, 6.2], [0, 7.2], [2.0, 6.4]]) { X.beginPath(); X.moveTo(mx, -1.4); X.lineTo(mx, -1.4 - mh); X.lineWidth = .16; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .1; X.strokeStyle = col('#7a5a3a'); X.stroke();
    for (let k = 0; k < 3; k++) { const yy = -1.4 - mh * (.45 + k * .2), ww = 1.5 - k * .35; X.beginPath(); X.moveTo(mx - ww, yy); X.lineTo(mx + ww, yy); X.lineWidth = .08; X.strokeStyle = col('#5a4028'); X.stroke();
      if (o.sails) { X.beginPath(); X.moveTo(mx - ww, yy); X.quadraticCurveTo(mx, yy + .25, mx + ww, yy); X.lineTo(mx + ww * .9, yy + mh * .17); X.quadraticCurveTo(mx, yy + mh * .17 + .45, mx - ww * .9, yy + mh * .17); X.closePath(); X.fillStyle = col('#f2ecdc'); X.fill(); X.lineWidth = .04; X.strokeStyle = PLUM; X.stroke(); }
      else { rect(mx - ww, yy - .08, ww * 2, .16); X.fillStyle = col('#e8e0cc'); X.fill(); X.lineWidth = .03; X.strokeStyle = PLUM; X.stroke(); } } }
  X.beginPath(); X.moveTo(-3.8, -1.6); X.lineTo(-1.4 - 3.0, -3.0 - 4.4); X.moveTo(3.4, -1.6); X.lineTo(-2.2, -7.6); X.lineWidth = .025; X.strokeStyle = col('#3a2a1a'); X.stroke();
  X.beginPath(); X.moveTo(-4.2, -1.7); X.lineTo(4.4, -1.7); X.quadraticCurveTo(4.3, -.2, 3.2, .35); X.lineTo(-3.4, .35); X.quadraticCurveTo(-4.2, -.2, -4.2, -1.7); X.closePath(); X.fillStyle = col(o.hull || '#2a2624'); X.fill(); X.lineWidth = .07; X.strokeStyle = PLUM; X.stroke();
  rect(-4.15, -1.75, 8.5, .14); X.fillStyle = col('#c8b088'); X.fill();
  X.font = '800 .5px Poppins'; X.fillStyle = col('#f2ecdc'); X.textAlign = 'center'; X.fillText(o.name ?? 'FRAM', 3.0, -.8); X.textAlign = 'left';
  X.restore(); if (o.flag !== false) noFlag(x - 4.0 * s * (o.f || 1), -2.9 * s, z, .9 * s); }
function seaWater(z, c = '#2f5f8a') { lawn(z, c); for (let i = 0; i < 9; i++) { const zz = z * (.15 + i * .1); setLayer(zz); X.beginPath(); for (let x = -60; x < 60; x += .8) { X.moveTo(x + Math.sin(T + i) * .4, 0 + .02); X.lineTo(x + .4 + Math.sin(T + i) * .4, .02); } X.strokeStyle = col('#9ac0e0'); lw(2); X.stroke(); } }
function airship(x, y, z, s = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .05; X.lineJoin = 'round';
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(-2.3, 0); X.lineTo(-3.0, sg * .75); X.lineTo(-2.7, 0); X.closePath(); X.fillStyle = col('#a8aeb8', 0, 0); X.fill(); X.stroke(); }
  ell(0, 0, 2.7, .62); const g = X.createLinearGradient(0, -.62, 0, .62); g.addColorStop(0, '#f2f4f8'); g.addColorStop(.5, '#c8ccd6'); g.addColorStop(1, '#8a90a0'); X.fillStyle = g; X.fill(); X.stroke();
  X.beginPath(); for (const xx of [-1.6, -.8, 0, .8, 1.6]) { const hh = .62 * Math.sqrt(1 - (xx / 2.7) ** 2); X.moveTo(xx, -hh); X.lineTo(xx, hh); } X.strokeStyle = 'rgba(80,80,100,.35)'; X.lineWidth = .02; X.stroke();
  X.font = '800 .34px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a3a6a'; X.fillText('NORGE', .3, .12); X.textAlign = 'left';
  X.beginPath(); X.moveTo(.2, .58); X.lineTo(.55, .8); X.lineTo(1.5, .8); X.lineTo(1.75, .5); X.closePath(); X.fillStyle = col('#5a5a64', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const wx of [.75, 1.05, 1.35]) { rect(wx - .1, .6, .2, .14); X.fillStyle = '#ffe9a8'; X.fill(); }
  X.restore(); }
function sheet(x, y, z, w, h, k, draw) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.03); X.scale(k, k); rect(-w / 2, -h / 2, w, h); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); draw(w, h); X.restore(); X.textAlign = 'left'; }
function txtC(t, x, y, size, c = PLUM) { X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.fillStyle = c; X.fillText(t, x, y); }
function compass(x, y, z, r, ang, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); ell(0, 0, r, r); X.fillStyle = '#f4efe0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke();
  ell(0, 0, r * .82, r * .82); X.strokeStyle = '#b89a5a'; X.lineWidth = r * .03; X.stroke(); X.font = `800 ${r * .3}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('N', 0, -r * .52); X.fillText('S', 0, r * .7);
  X.rotate(ang); X.beginPath(); X.moveTo(0, -r * .7); X.lineTo(r * .14, 0); X.lineTo(-r * .14, 0); X.closePath(); X.fillStyle = '#d8282e'; X.fill(); X.beginPath(); X.moveTo(0, r * .7); X.lineTo(r * .14, 0); X.lineTo(-r * .14, 0); X.closePath(); X.fillStyle = '#3a3a48'; X.fill();
  ell(0, 0, r * .08, r * .08); X.fillStyle = '#f0c030'; X.fill(); X.restore(); X.textAlign = 'left'; }
function poleMarker(x, z, txt = 'NORDPOL') { setLayer(z, 0); rect(x - .08, -2.0, .16, 2.0); X.fillStyle = '#ffffff'; X.fill(); X.save(); X.beginPath(); X.rect(x - .08, -2.0, .16, 2.0); X.clip();
  for (let i = 0; i < 10; i++) { X.beginPath(); X.moveTo(x - .1, -2 + i * .4); X.lineTo(x + .1, -2 + i * .4 - .12); X.lineTo(x + .1, -2 + i * .4 + .08); X.lineTo(x - .1, -2 + i * .4 + .2); X.closePath(); X.fillStyle = '#d8282e'; X.fill(); } X.restore();
  rect(x - .08, -2.0, .16, 2.0); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); ell(x, -2.08, .14, .14); X.fillStyle = '#c8ccd6'; X.fill(); X.stroke();
  if (txt) { rect(x - .7, -1.85, 1.4, .36); X.fillStyle = '#f4efe0'; X.fill(); X.stroke(); X.font = '800 .22px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, x, -1.6); X.textAlign = 'left'; } }
function snowGround(z0 = 30, scroll = 0, c = '#e8eff6') { lawn(z0, c);
  for (let i = 0; i < 40; i++) { const z = -1.5 + rnd(i * 7) * z0 * .8, span = 14 + z * 1.2, x = ((rnd(i * 3) * span - scroll * 1.0) % span + span) % span - span / 2; setLayer(z, 0);
    X.beginPath(); X.moveTo(x - .5 - z * .02, .01); X.quadraticCurveTo(x, -.05, x + .5 + z * .02, .01); X.strokeStyle = col('#b8c8dc', 0, 0); lw(2.2); X.stroke(); } }

// ---------- Welten ----------
function iceWorld(o = {}) { sky(); if (o.aurora) aurora(o.aurora);
  ridge(3200, '#9ab0c8', -140, 170, .0011, 1.3, .35); ridge(1300, '#c0d0e2', -40, 55, .003, 4.2, .2);
  lawn(600, '#dde6f0'); for (let i = 0; i < 10; i++) { const z = 60 + rnd(i * 5) * 260, x = (rnd(i * 3) - .5) * z * .9; setLayer(z); X.beginPath(); X.moveTo(x - 4, 0); X.lineTo(x - 1, -2 - rnd(i) * 3); X.lineTo(x + 1.5, -1.2 - rnd(i) * 2); X.lineTo(x + 4, 0); X.closePath(); X.fillStyle = col('#eef3f9'); X.fill(); X.strokeStyle = col('#a8bcd4'); lw(2); X.stroke(); }
  snowGround(40, o.scroll || 0); }
function fjord() { sky(); ridge(2400, '#5a7a8a', -120, 150, .0013, 2.2, .3); ridge(900, '#3e6a5a', -30, 60, .004, 5.1, .2);
  for (let i = 0; i < 12; i++) { const z = 500, x = -260 + i * 46 + rnd(i) * 20; setLayer(z); rect(x, -8 - rnd(i) * 6, 6, 8 + rnd(i) * 6); X.fillStyle = col(['#b84a3a', '#e8d8b0', '#c8a040'][i % 3]); X.fill(); }
  seaWater(400, '#2f5f8a'); ship(3.2, 18, 1.0, {}); lawn(9, '#7a5a3e', -40, 40);
  for (const z of [7.5, 6, 4.5, 3, 1.5, 0, -1.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#5a3e28'); lw(2.4); X.stroke(); }
  for (const bx of [-2.6, 4.4]) { setLayer(8.6, 0); rect(bx - .25, -1.0, .5, 1.0); X.fillStyle = col('#4a3424'); X.fill(); ink(2.2, PLUM); } }
function deck(o = {}) { sky(); if (o.madeira) { ridge(700, '#4a7a4a', -10, 30, .006, 2.8, .2); for (let i = 0; i < 8; i++) palm(-90 + i * 26 + rnd(i) * 10, 600, 3 + rnd(i) * 1.5);
    for (let i = 0; i < 10; i++) { setLayer(640); const x = -150 + i * 30 + rnd(i) * 10; rect(x, -6 - rnd(i * 2) * 5, 9, 6 + rnd(i * 2) * 5); X.fillStyle = col(['#f2ecdc', '#e8c8a0', '#d89a7a'][i % 3]); X.fill(); } }
  else if (o.harbor) { ridge(800, '#5a6a7a', -14, 24, .005, 3.1, .25); for (let i = 0; i < 14; i++) { setLayer(560); const x = -200 + i * 30 + rnd(i) * 10; rect(x, -8 - rnd(i * 2) * 8, 10, 8 + rnd(i * 2) * 8); X.fillStyle = col(['#b8a088', '#9a8a7a', '#c8b498'][i % 3]); X.fill();
      if (NIGHT > .3) for (let j = 0; j < 3; j++) { rect(x + 2 + j * 2.6, -5 - rnd(i * 4 + j) * 4, 1.2, 1.2); X.fillStyle = '#ffd27a'; X.fill(); } } }
  seaWater(400, o.madeira ? '#2a7aa8' : '#2f5f8a'); if (o.other) ship(-6, 40, 1.1, { hull: '#3a3028', name: '', flag: false, sails: false });
  // Deck
  setLayer(7, 0); rect(-40, -1.15, 80, .16); X.fillStyle = col('#7a5232'); X.fill(); ink(2.4, PLUM); for (let x = -40; x < 40; x += 1.1) { rect(x, -1.15, .1, 1.15); X.fillStyle = col('#6a4428'); X.fill(); }
  setLayer(6.5, 0); X.beginPath(); X.moveTo(3.1, 0); X.lineTo(3.1, -16); X.lineWidth = .3; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .22; X.strokeStyle = col('#7a5a3a'); X.stroke();
  lawn(6.9, '#a87a4e', -40, 40); for (const z of [6, 4.8, 3.6, 2.4, 1.2, 0, -1.2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#8a6038'); lw(2.4); X.stroke(); } }
function hobart() { sky(); ridge(1200, '#4a6a5a', -60, 70, .002, 3.3, .25); for (let i = 0; i < 14; i++) { setLayer(420); const x = -160 + i * 24 + rnd(i) * 8; rect(x, -6 - rnd(i * 2) * 5, 8, 6 + rnd(i * 2) * 5); X.fillStyle = col(['#c8a888', '#e8dcc0', '#a87a5a'][i % 3]); X.fill(); }
  seaWater(380, '#2f6a8a'); ship(-3.5, 16, .95, {}); lawn(8.5, '#8a8a84', -40, 40); for (const z of [7, 5, 3, 1, -1]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6a6a64'); lw(2); X.stroke(); } }
function farWorld(o = {}) { if (o.fjord) return fjord(); if (o.deck) return deck(o); if (o.hobart) return hobart(); return iceWorld(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bpl = B('plan'), bse = B('secret'), bte = B('telegram'), bwh = B('why'), bra = B('race'), bpo = B('pole'), bsc = B('scott'), bne = B('news'), btw = B('twist'), bpa = B('payoff');
  const tSued = w('Südpol'), tNord = w('Nordpol'), tUnd = w('Und'), tMann = w('Mannschaft'), tWohin = w('wohin'),
    t1909 = w('1909'), tAm1 = w('Amundsen', bpl.s), tFram = w('Fram'), tNord2 = w('Nordpol', bpl.s), tDann = w('Dann'), tAmer = w('Amerikaner'), tDort = w('dort', bpl.s), tGeld = w('Geldgeber'), tAb = w('ab', bpl.s),
    tAend = w('ändert'), tHeim = w('heimlich'), tKurs = w('Kurs'), tErst = w('Erst'), tMad = w('Madeira'), tWir2 = w('Wir', bse.s), tSued2 = w('Südpol', bse.s),
    tTele = w('Telegramm'), tBrite = w('Brite'), tScott1 = w('Scott', bte.s), tFram2 = w('Fram', bte.s), tAnt = w('Antarktis'), tRenn = w('Rennen'),
    tWeiss = w('Weißt'), tGew = w('gewann'), tInuit = w('Inuit'), tPelze = w('Pelze'), tSkier = w('Skier'), tHunde = w('Schlittenhunde'), tScott2 = w('Scott', bwh.s), tPonys = w('Ponys', bwh.s), tMotor = w('Motorschlitten', bwh.s),
    tOkt = w('Oktober'), t52 = w('52'), tHunden = w('Hunden'), tBei = w('Bei'), tStreik = w('streiken'), tPonys2 = w('Ponys', bra.s), tKaelte = w('Kälte'), tSeine = w('Seine'), tZiehen = w('ziehen'),
    t14 = w('14'), tErr = w('erreicht'), tSued3 = w('Südpol', bpo.s), tZelt = w('Zelt'), tBrief = w('Brief'),
    tMonat = w('Monat'), tSieht = w('sieht'), tFlagge = w('Flagge'), tRueck = w('Rückweg'), tSterb = w('sterben'),
    tTasm = w('Tasmanien'), tZeit = w('Zeitungen'), tScott3 = w('Scott', bne.s), tErfolg = w('erfolgreich'), tFalsch = w('Falsch'),
    tNord4 = w('Nordpol', btw.s), tForscher = w('Forscher'), tKeiner = w('Keiner'), tAmer2 = w('Amerikaner', btw.s), tWirkl = w('wirklich'),
    t1926 = w('1926'), tUeber = w('überfliegt'), tNord5 = w('Nordpol', bpa.s), tLuft = w('Luftschiff'), tNorge = w('Norge'), tViel = w('Vielleicht'), tErster = w('Erster'), tGab = w('gab', bpa.s), tAuf = w('auf', bpa.s), tRek = w('Rekord'), tNie = w('nie');
  KICKS = [{ t: tSued, a: 7 }, { t: tNord, a: 11 }, { t: tWohin, a: 8 }, { t: t1909, a: 6 }, { t: tNord2, a: 8 }, { t: tDort, a: 10 }, { t: tAb, a: 9 }, { t: tKurs, a: 8 }, { t: tSued2, a: 11 },
    { t: tTele, a: 6 }, { t: tAnt, a: 9 }, { t: tRenn, a: 10 }, { t: tWeiss, a: 6 }, { t: tPelze, a: 6 }, { t: tSkier, a: 6 }, { t: tHunde, a: 7 }, { t: tMotor, a: 7 }, { t: t52, a: 8 }, { t: tStreik, a: 10 }, { t: tKaelte, a: 8 },
    { t: tErr, a: 8 }, { t: tSued3, a: 12 }, { t: tBrief, a: 6 }, { t: tFlagge, a: 12 }, { t: tErfolg, a: 7 }, { t: tFalsch, a: 14 }, { t: tNord4, a: 7 }, { t: tWirkl, a: 11 },
    { t: tLuft, a: 8 }, { t: tErster, a: 10 }, { t: tRek, a: 8 }, { t: tNie, a: 14 }];
  TREMORS = [{ a: tStreik - .1, b: tStreik + 1.0, amp: 3 }, { a: tSeine - .1, b: bpo.s, amp: 1.2 }, { a: tRueck - .2, b: bne.s, amp: 1.6 }, { a: tRenn - .1, b: tRenn + .8, amp: 2 }];
  DANGER = [tNord, tStreik, tFlagge, tFalsch];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  SHOTS = [
    // H1 Erster am Südpol – wollte zum Nordpol
    { s: 0, e: tUnd - .05, light: () => ({ gold: .45 }), cam: C(0, tUnd, -11.2, -9.6, -2),
      draw: t => { bgPass({}); tent(-1.35, -1.6, .85, {}); signpost(.95, -2.3, 'NORDPOL');
        person(amu({ x: -.25, z: -2.6, face: 1, pose: t > tNord ? 'point' : 'cheer', expr: t > tNord ? 'grin' : 'grin' }));
        label(0, -4.85, -2.2, tSued - .2, 'ERSTER AM SÜDPOL…', .44, '#ffffff');
        if (t > tNord - .1) stampText(0, -4.15, -2.15, tNord, 'WOLLTE ZUM NORDPOL!', .44, '#ffe14d'); } },
    // H2 Mannschaft wusste nicht wohin
    { s: tUnd - .05, e: bpl.s, light: () => ({ night: .55 }), cam: C(tUnd, bpl.s, -10.6, -9.6, 2),
      draw: t => { bgPass({ deck: true }); qmarks(0, -2.5, -2.3, tWohin, 3, .26);
        person(crew({ x: -1.5, z: -2.6, face: 1, pose: 'shock', expr: 'worried' })); person(crew({ x: 0, z: -2.66, face: 1, pose: 'idle', hat: 'woolB', c: '#5a6a7a', seed: 22, expr: 'neutral' })); person(crew({ x: 1.5, z: -2.62, face: -1, pose: 'shock', hat: 'cap2', c: '#7a4a3a', seed: 23, expr: 'shock' }));
        label(0, -4.85, -2.2, tMann - .1, 'DIE MANNSCHAFT:', .42, '#ffffff');
        if (t > tWohin - .1) stampText(0, -4.15, -2.15, tWohin, 'WOHIN GEHT’S?', .5, '#ffe14d'); } },
    // P1 1909: Fram – Ziel Nordpol
    { s: bpl.s, e: tDann - .05, light: () => ({}), cam: C(bpl.s, tDann, -10.6, -9.6, -2),
      draw: t => { bgPass({ fjord: true });
        person(amuS({ x: -1.2, z: -2.6, face: 1, pose: 'point', item: null, expr: 'grin' })); person(crew({ x: 1.3, z: -2.62, face: -1, pose: 'hold', item: 'map', expr: 'smile' }));
        label(0, -4.85, -2.2, t1909 - .1, '1909', .62, '#ffffff');
        if (t > tAm1 - .1) label(0, -4.3, -2.2, tAm1, t > tFram - .1 ? 'MIT DEM SCHIFF „FRAM“' : 'ROALD AMUNDSEN', .3, '#ffe14d');
        if (t > tNord2 - .1) stampText(0, -3.65, -2.15, tNord2, 'ZIEL: NORDPOL', .46, '#ffe14d'); } },
    // P2 Amerikaner: Wir waren schon dort
    { s: tDann - .05, e: tGeld - .05, light: () => ({}), cam: C(tDann, tGeld, -10.4, -9.6, 2),
      draw: t => { bgPass({ fjord: true });
        sheet(0, -3.25, -2.4, 2.5, 1.5, gk(tDann), (w, h) => { txtC('NEUESTE NACHRICHT', 0, -h / 2 + .24, .14); X.beginPath(); X.moveTo(-w / 2 + .1, -h / 2 + .32); X.lineTo(w / 2 - .1, -h / 2 + .32); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
          txtC('NORDPOL', 0, -.12, .36, '#c8282e'); txtC('ERREICHT!', 0, .26, .3, PLUM); txtC('…melden zwei Amerikaner', 0, .56, .13, '#5a4a4a'); });
        person(amuS({ x: -1.45, z: -2.6, face: 1, pose: t > tDort ? 'shock' : 'hold', item: t > tDort ? null : 'paper', expr: t > tDort ? 'shock' : 'neutral' })); person(crew({ x: 1.5, z: -2.62, face: -1, pose: t > tDort ? 'shock' : 'idle', expr: t > tDort ? 'shock' : 'smile' }));
        label(0, -4.85, -2.2, tAmer - .1, 'ZWEI AMERIKANER:', .42, '#ffffff');
        if (t > tDort - .1) stampText(0, -4.3, -2.15, tDort, '„SCHON DORT!“', .44, '#ffe14d'); } },
    // P3 Geldgeber springen ab
    { s: tGeld - .05, e: bse.s, light: () => ({ gold: .2 }), cam: C(tGeld, bse.s, -10.4, -9.8, -2),
      draw: t => { bgPass({ fjord: true }); const wk = (t - tGeld) * 7, dx = (t - tGeld) * .55;
        person(towns({ x: .35 + dx, z: -2.62, face: 1, walk: wk, pose: 'idle', item: 'bag' })); person(towns({ x: 1.35 + dx, z: -2.66, face: 1, walk: wk + 1, hat: 'fedora', c: '#4a3a3a', seed: 62, item: 'bag' }));
        person(amuS({ x: -1.4, z: -2.6, face: 1, pose: 'shock', expr: 'worried' }));
        label(0, -4.85, -2.2, tGeld - .05, 'DIE GELDGEBER…', .44, '#ffffff');
        if (t > tAb - .1) stampText(0, -4.15, -2.15, tAb, 'SPRINGEN AB!', .5, '#ff8a6a'); } },
    // S1 heimlich Kurs ändern
    { s: bse.s, e: tErst - .05, light: () => ({ gold: .3 }), cam: C(bse.s, tErst, -10.4, -9.6, 2),
      draw: t => { bgPass({ deck: true }); const a = lerp(0, PI, sst((t - tHeim) / 1.0));
        compass(.55, -3.2, -2.4, .8, a, gk(bse.s));
        person(amuS({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        bubbleText(-.9, -2.35, -2.3, tHeim, 'PSST!', .7);
        label(0, -4.85, -2.2, tHeim - .1, 'GANZ HEIMLICH:', .44, '#ffffff');
        if (t > tKurs - .1) stampText(0, -4.3, -2.15, tKurs, 'KURSWECHSEL!', .5, '#ffe14d'); } },
    // S2 Madeira: Wir fahren zum Südpol
    { s: tErst - .05, e: bte.s, light: () => ({ gold: .65 }), cam: C(tErst, bte.s, -10.6, -9.6, -2), fx: () => flash(tSued2, .35, '255,230,170'),
      draw: t => { bgPass({ deck: true, madeira: true }); const on = t > tSued2;
        person(crew({ x: -1.55, z: -2.62, face: 1, pose: on ? 'shock' : 'idle', expr: on ? 'shock' : 'smile' })); person(amuS({ x: 0, z: -2.58, face: 1, pose: t > tWir2 ? 'cheer' : 'idle', expr: 'grin' }));
        person(crew({ x: 1.55, z: -2.64, face: -1, pose: on ? 'cheer' : 'idle', hat: 'woolB', c: '#5a6a7a', seed: 22, expr: on ? 'grin' : 'smile' }));
        label(0, -4.85, -2.2, tMad - .1, 'MADEIRA, SEPT. 1910', .42, '#ffffff');
        if (t > tSued2 - .1) stampText(0, -4.15, -2.15, tSued2, 'ZUM SÜDPOL!', .56, '#ffe14d'); } },
    // T1 Telegramm an Scott
    { s: bte.s, e: tFram2 - .05, light: () => ({ night: .55 }), cam: C(bte.s, tFram2, -10.4, -9.6, 2),
      draw: t => { bgPass({ deck: true, harbor: true, other: true });
        person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'hold', item: 'tele' })); person(scott({ x: 1.0, z: -2.6, face: -1, pose: t > tScott1 ? 'hold' : 'idle', item: t > tScott1 ? 'tele' : null, expr: t > tScott1 ? 'neutral' : 'smile' }));
        label(0, -4.85, -2.2, tTele - .1, 'TELEGRAMM!', .5, '#ffffff');
        if (t > tBrite - .1) label(0, -4.3, -2.2, tBrite, 'FÜR DEN BRITEN ROBERT SCOTT', .26, '#ffe14d'); } },
    // T2 Fram fährt in die Antarktis – Rennen beginnt
    { s: tFram2 - .05, e: bwh.s, light: () => ({ night: .55 }), cam: C(tFram2, bwh.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ deck: true, harbor: true, other: true }); const rk = clamp((t - tRenn) / 1.2, 0, 1);
        sheet(0, -3.1, -2.4, 2.6, 1.6, gk(tFram2 - .1), (w, h) => { txtC('TELEGRAMM', 0, -h / 2 + .24, .16, '#8a5a2a');
          txtC('FRAM FÄHRT IN', 0, -.18, .22); txtC('DIE ANTARKTIS.', 0, .1, .22); txtC('– AMUNDSEN', .5, .42, .14, '#5a4a4a');
          if (rk > 0) { X.globalAlpha = rk; ell(-.95, .45, .1, .1); X.fillStyle = '#ba1c30'; X.fill(); ell(-.95 + .5 * rk, .45, .07, .07); X.fillStyle = '#24325a'; X.fill(); X.globalAlpha = 1; } });
        person(scott({ x: 1.45, z: -2.6, face: -1, pose: t > tRenn ? 'point' : 'shock', expr: t > tRenn ? 'neutral' : 'worried' }));
        if (t > tRenn - .1) stampText(0, -4.45, -2.15, tRenn, 'DAS RENNEN BEGINNT!', .44, '#ffe14d'); } },
    // W1 warum gewann Amundsen – Inuit
    { s: bwh.s, e: tPelze - .05, light: () => ({}), cam: C(bwh.s, tPelze, -10.4, -9.6, 2),
      draw: t => { bgPass({}); igloo(1.6, 2.5, 1.0); qmarks(0, -2.6, -2.3, tWeiss + .2, 3, .26); dog(.3, -2.2, { s: .9 });
        person(amuS({ x: -1.45, z: -2.6, face: 1, pose: t > tInuit ? 'hold' : 'idle', expr: 'smile', item: t > tInuit ? 'map' : null })); person(inuk({ x: 1.2, z: -2.62, face: -1, pose: t > tInuit ? 'point' : 'wave' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM GEWANN ER?', .44, '#ffffff');
        if (t > tInuit - .1) stampText(0, -4.15, -2.15, tInuit, 'VON DEN INUIT', .48, '#ffe14d'); } },
    // W2 Pelze, Skier, Schlittenhunde
    { s: tPelze - .05, e: tScott2 - .05, light: () => ({}), cam: C(tPelze, tScott2, -10.4, -9.6, -2), fx: () => { sparkle(0, -3.2, -2.3, tPelze, .3); },
      draw: t => { bgPass({}); igloo(2.2, 4, 1.0);
        person(amu({ x: -.6, z: -2.6, face: 1, pose: t > tSkier ? 'hold' : 'cheer', item: t > tSkier ? 'skis' : null, expr: 'grin' }));
        if (t > tHunde - .1) { dog(.75, -2.5, { s: 1.0, tongue: true }); dog(1.45, -2.2, { s: .9, f: -1 }); }
        label(0, -4.85, -2.2, tPelze - .05, 'PELZE', .5, '#ffffff');
        if (t > tSkier - .1) label(0, -4.3, -2.2, tSkier, 'SKIER', .42, '#ffe14d');
        if (t > tHunde - .1) stampText(0, -3.65, -2.15, tHunde, 'SCHLITTENHUNDE', .44, '#ffe14d'); } },
    // W3 Scott: Ponys + Motorschlitten
    { s: tScott2 - .05, e: bra.s, light: () => ({}), cam: C(tScott2, bra.s, -10.4, -9.6, 2),
      draw: t => { bgPass({}); if (t > tMotor - .2) motorSledge(1.0, 1.2, {}); pony(-.05, -2.0, { s: .95 });
        person(scott({ x: -1.3, z: -2.62, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tScott2 - .1, 'SCOTT SETZT AUF:', .44, '#ffffff');
        if (t > tPonys - .1) label(0, -4.3, -2.2, tPonys, 'PONYS', .4, '#ffe14d');
        if (t > tMotor - .1) stampText(0, -3.7, -2.15, tMotor, 'MOTORSCHLITTEN', .44, '#ffe14d'); } },
    // R1 Oktober 1911 – 52 Hunde
    { s: bra.s, e: tBei - .05, light: () => ({}), cam: C(bra.s, tBei, -10.8, -10.3, -1.5), fx: () => windLines(14, .35),
      draw: t => { bgPass({ scroll: t * 9 }); const run = t * 15;
        dogTeam(-1.4, -1.2, 6, run, { tongue: true }); person(amu({ x: -1.78, z: -1.25, y: -.06, face: 1, pose: 'hold', expr: 'grin', jump: -Math.abs(Math.sin(run * .5)) * .03 }));
        label(0, -5.1, -2.2, tOkt - .1, 'OKTOBER 1911', .5, '#ffffff');
        if (t > t52 - .1) { const n = Math.min(52, Math.round(clamp((t - t52) / .7, 0, 1) * 52)); stampText(0, -4.4, -2.15, t52, `${n} HUNDE`, .56, '#ffe14d'); } } },
    // R2 Scott: Motorschlitten streiken, Ponys versagen
    { s: tBei - .05, e: tSeine - .05, light: () => ({ night: .2 }), cam: C(tBei, tSeine, -10.4, -9.8, 2), fx: () => { windLines(30, .45); blizzard(80, .6); },
      draw: t => { bgPass({}); const brk = t > tStreik; motorSledge(.1, -.8, { broken: brk ? 1 : 0 }); if (brk) puff(.3, -.7, tStreik, .3, -.9);
        pony(1.05, -2.2, { s: .9, shiver: t > tPonys2, sag: t > tKaelte, f: -1 });
        person(scott({ x: -1.25, z: -2.7, face: 1, pose: brk ? 'shock' : 'point', expr: brk ? 'shock' : 'smile' }));
        if (t > tStreik - .1) stampText(0, -4.6, -2.15, tStreik, 'KAPUTT!', .56, '#ff8a6a');
        if (t > tKaelte - .1) stampText(0, -3.9, -2.15, tKaelte, 'ZU KALT!', .48, '#bfe0ff'); } },
    // R3 Männer ziehen selbst
    { s: tSeine - .05, e: bpo.s, light: () => ({ night: .25 }), cam: C(tSeine, bpo.s, -10.4, -9.8, -2), fx: () => { windLines(30, .5); blizzard(110, .7); },
      draw: t => { bgPass({ scroll: t * 1.2 }); const wk = t * 4; sledge(-1.7, -2.3, 1, true);
        person(brit({ x: -.35, z: -2.62, face: 1, walk: wk, lean: 14, pose: 'push', item: 'rope' })); person(scott({ x: .65, z: -2.66, face: 1, walk: wk + 1.2, lean: 14, pose: 'push', expr: 'worried' })); person(brit({ x: 1.55, z: -2.7, face: 1, walk: wk + 2.1, lean: 14, pose: 'push', hat: 'woolB', seed: 42, expr: 'worried' }));
        setLayer(-2.6, 0); X.beginPath(); X.moveTo(-1.0, -.3); X.lineTo(1.4, -1.05); X.strokeStyle = col('#c8b088', 0, 0); X.lineWidth = .03; X.stroke();
        label(0, -4.85, -2.2, tSeine - .1, 'SEINE MÄNNER…', .44, '#ffffff');
        if (t > tZiehen - .1) stampText(0, -4.15, -2.15, tZiehen, 'ZIEHEN SELBST!', .5, '#ffe14d'); } },
    // PO1 14. Dezember 1911 – Südpol
    { s: bpo.s, e: tZelt - .05, light: () => ({ gold: .55 }), cam: C(bpo.s, tZelt, -10.8, -9.6, -2), fx: () => { flash(tSued3, .45, '255,240,200'); sparkle(-.2, -3.5, -2.3, tSued3, .4, 7); },
      draw: t => { bgPass({}); lightPool(0, -2, 40, 18, '255,200,120', .2);
        person(crew({ x: -1.6, z: -2.7, face: 1, pose: t > tSued3 ? 'cheer' : 'idle', hat: 'hood', c: '#7a5a3a', expr: 'grin' }));
        person(amu({ x: -.25, z: -2.6, face: 1, pose: 'hold', item: 'flagpole', expr: t > tSued3 ? 'grin' : 'smile' }));
        person(crew({ x: 1.25, z: -2.66, face: -1, pose: t > tSued3 ? 'cheer' : 'idle', hat: 'hood', c: '#6a5038', seed: 22, expr: 'grin' }));
        label(0, -4.85, -2.2, t14 - .1, '14. DEZEMBER 1911', .46, '#ffffff');
        if (t > tSued3 - .1) stampText(0, -4.2, -2.15, tSued3, 'SÜDPOL!', .62, '#ffe14d'); } },
    // PO2 Zelt mit Brief für Scott
    { s: tZelt - .05, e: bsc.s, light: () => ({ gold: .55 }), cam: C(tZelt, bsc.s, -10.2, -9.6, 2),
      draw: t => { bgPass({}); tent(.6, -2.0, 1.0, {});
        person(amu({ x: -1.15, z: -2.6, face: 1, pose: t > tBrief ? 'point' : 'hold', item: t > tBrief ? 'letter' : null, expr: 'smile' }));
        label(0, -4.85, -2.2, tZelt - .1, 'IM ZELT:', .44, '#ffffff');
        if (t > tBrief - .1) stampText(0, -4.2, -2.15, tBrief, 'BRIEF FÜR SCOTT', .48, '#ffe14d'); } },
    // SC1 Scott sieht die Flagge
    { s: bsc.s, e: tRueck - .05, light: () => ({ night: .2, gold: .2 }), cam: C(bsc.s, tRueck, -10.6, -9.8, -2), fx: () => windLines(16, .35),
      draw: t => { bgPass({}); tent(1.05, -1.6, .85, {});
        person(brit({ x: -1.7, z: -2.7, face: 1, pose: t > tFlagge ? 'shock' : 'idle', expr: t > tFlagge ? 'worried' : 'neutral' })); person(scott({ x: -.45, z: -2.6, face: 1, pose: t > tFlagge ? 'shock' : 'idle', expr: t > tFlagge ? 'shock' : 'neutral' }));
        label(0, -4.85, -2.2, tMonat - .1, 'EINEN MONAT SPÄTER', .44, '#ffffff');
        if (t > tFlagge - .1) stampText(0, -4.2, -2.15, tFlagge, 'ZU SPÄT!', .56, '#ff8a6a'); } },
    // SC2 Rückweg im Schneesturm
    { s: tRueck - .05, e: bne.s, light: () => ({ night: .8 }), cam: C(tRueck, bne.s, -10.2, -9.4, 1.5), fx: () => { blizzard(260, .9); windLines(40, .5); },
      draw: t => { bgPass({}); tent(0, -1.2, .95, { flag: false, lit: true, c: '#5a5048' }); lightPool(.1, -.4, -1.2, 1.4, '255,200,120', .3);
        const wk2 = t * 3; person(scott({ x: -1.35 + (t - tRueck) * .08, z: -2.4, face: 1, walk: wk2, lean: 16, pose: 'idle', expr: 'worried' })); person(brit({ x: 1.35, z: -2.45, face: -1, walk: wk2 + 1, lean: 16, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, tRueck - .1, 'AUF DEM RÜCKWEG', .44, '#ffffff');
        if (t > tSterb - .1) label(0, -4.3, -2.2, tSterb, 'SCOTT UND SEINE GEFÄHRTEN STERBEN', .24, '#bfe0ff'); } },
    // N1 Tasmanien
    { s: bne.s, e: tZeit - .05, light: () => ({}), cam: C(bne.s, tZeit, -10.4, -9.6, 2),
      draw: t => { bgPass({ hobart: true }); const wk = (t - bne.s) * 6;
        person(amuS({ x: -1.4 + (t - bne.s) * .3, z: -2.6, face: 1, walk: wk, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tTasm - .1, 'TASMANIEN, MÄRZ 1912', .42, '#ffffff'); } },
    // N2 Zeitung: Scott war erfolgreich – Falsch
    { s: tZeit - .05, e: btw.s, light: () => ({}), cam: C(tZeit, btw.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ hobart: true });
        sheet(0, -3.25, -2.4, 2.5, 1.6, gk(tZeit - .1), (w, h) => { txtC('DIE ZEITUNG', 0, -h / 2 + .24, .14); X.beginPath(); X.moveTo(-w / 2 + .1, -h / 2 + .32); X.lineTo(w / 2 - .1, -h / 2 + .32); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
          if (T > tScott3 - .1) txtC('SCOTT', 0, -.05, .4, PLUM); if (T > tErfolg - .1) txtC('ERFOLGREICH!', 0, .35, .3, '#2a5a2a'); });
        if (t > tFalsch - .1) cross(0, -3.15, -2.38, .55, clamp((t - tFalsch) / .35, 0, 1));
        person(kid({ x: -1.5, z: -2.6, face: 1, pose: 'up', item: null, expr: 'grin' })); person(amuS({ x: 1.45, z: -2.6, face: -1, pose: t > tFalsch ? 'shock' : 'idle', expr: t > tFalsch ? 'grin' : 'neutral' }));
        if (t > tFalsch - .1) stampText(0, -4.55, -2.15, tFalsch, 'FALSCH!', .62, '#ff5a4a'); } },
    // TW1 Und der Nordpol? Forscher
    { s: btw.s, e: tKeiner - .05, light: () => ({ night: .75 }), cam: C(btw.s, tKeiner, -10.6, -9.6, 2),
      draw: t => { bgPass({ aurora: 1 }); poleMarker(.6, -2.2); qmarks(.6, -3.0, -2.3, tNord4, 3, .26);
        if (t > tForscher - .2) person(sci({ x: -1.35, z: -2.6, face: 1, pose: 'hold', item: 'map', expr: 'neutral' }));
        label(0, -4.85, -2.2, tNord4 - .2, 'UND DER NORDPOL?', .46, '#ffffff');
        if (t > tForscher - .1) label(0, -4.3, -2.2, tForscher, 'VIELE FORSCHER GLAUBEN:', .28, '#ffe14d'); } },
    // TW2 Keiner war wirklich dort
    { s: tKeiner - .05, e: bpa.s, light: () => ({ night: .75 }), cam: C(tKeiner, bpa.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ aurora: 1 }); poleMarker(-.1, -2.2);
        const ga = .55 * (1 - clamp((t - tWirkl - .3) / .8, 0, 1)) + .12;
        ghost(ga, () => { person(brit({ x: -1.3, z: -2.6, face: 1, pose: 'cheer', hat: 'hood', c: '#6a5a4a', seed: 91, expr: 'grin' })); person(brit({ x: 1.25, z: -2.62, face: -1, pose: 'cheer', hat: 'hood', c: '#7a6a5a', seed: 92, expr: 'grin' })); });
        if (t > tWirkl) { cross(-1.3, -1.2, -2.5, .35, clamp((t - tWirkl) / .3, 0, 1)); cross(1.25, -1.2, -2.5, .35, clamp((t - tWirkl - .15) / .3, 0, 1)); }
        label(0, -4.85, -2.2, tKeiner - .1, 'KEINER DER BEIDEN…', .44, '#ffffff');
        if (t > tWirkl - .1) stampText(0, -4.15, -2.15, tWirkl, 'WOHL NIE DORT!', .5, '#ffe14d'); } },
    // PA1 1926 Luftschiff Norge
    { s: bpa.s, e: tViel - .05, light: () => ({ gold: .3 }), cam: C(bpa.s, tViel, -10.8, -9.8, -1.5),
      draw: t => { bgPass({}); poleMarker(.2, -1.5); const u = clamp((t - bpa.s) / (tViel - bpa.s), 0, 1);
        airship(lerp(-2.6, 1.0, u), -3.25, -2.2, .62);
        const fd = t - (tNorge - .3); if (fd > 0) { const fy = Math.min(-.55, -2.6 + fd * fd * 5); noFlag(.6, fy, -1.6, .35, 1); }
        label(0, -4.85, -2.2, t1926 - .1, '1926', .62, '#ffffff');
        if (t > tLuft - .1) stampText(0, -4.25, -2.15, tLuft, 'LUFTSCHIFF „NORGE“', .4, '#ffe14d'); } },
    // PA2 Vielleicht als Erster (Amundsen in der Gondel)
    { s: tViel - .05, e: tGab - .05, light: () => ({ gold: .3 }), cam: C(tViel, tGab, -9.8, -9.4, 2), fx: () => sparkle(.2, -3.6, -2.0, tErster, .35, 7),
      draw: t => { bgPass({}); poleMarker(-.9, 2.5); noFlag(-.75, -.5, 2.5, .4, 1);
        airship(-.1, -3.55, -2.05, .6); setLayer(-2.0, 0);
        X.beginPath(); for (const sx of [-.3, .9]) { X.moveTo(sx, -3.2); X.lineTo(sx, -2.75); } X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
        person(amu({ x: .3, y: -2.05, z: -2.0, h: 1.0, face: 1, pose: t > tErster ? 'cheer' : 'wave', expr: 'grin' }));
        setLayer(-2.0, 0); rect(-.45, -2.75, 1.5, .72); X.fillStyle = col('#8a8a96', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
        for (const wx of [.75]) { rect(wx - .14, -2.62, .28, .22); X.fillStyle = '#ffe9a8'; X.fill(); X.stroke(); }
        label(0, -4.85, -2.2, tViel - .1, 'VIELLEICHT…', .46, '#ffffff');
        if (t > tErster - .1) stampText(0, -4.3, -2.15, tErster, 'ALS ERSTER!', .5, '#ffe14d'); } },
    // PA3 Pointe
    { s: tGab - .05, e: 999, light: () => ({ gold: .5 }), cam: C(tGab, tNie + 1, -10.4, -9.4, -2),
      draw: t => { bgPass({}); poleMarker(.05, -2.2);
        ghost(.22, () => { person(brit({ x: -1.45, z: -2.5, face: 1, pose: 'cheer', hat: 'hood', c: '#6a5a4a', seed: 91 })); });
        person(amu({ x: 1.25, z: -2.62, face: -1, pose: t > tNie ? 'shock' : 'idle', expr: t > tNie ? 'shock' : 'neutral' }));
        qmarks(1.25, -2.5, -2.3, tNie + .2, 3, .24);
        label(0, -4.85, -2.2, tGab - .05, 'NORDPOL AUFGEGEBEN…', .42, '#ffffff');
        if (t > tRek - .1) label(0, -4.3, -2.2, tRek, 'FÜR EINEN REKORD,', .34, '#ffe14d');
        if (t > tNie - .1) stampText(0, -3.65, -2.15, tNie, 'DEN ES NIE GAB!', .5, '#ff8a6a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
