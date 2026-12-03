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
// Die gestohlenen Knochen des Nikolaus – Myra -> Bari 1087
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'mitre') { // white beard + bishop's mitre
    X.beginPath(); X.moveTo(-.32 * hw, hy + .05 * HH); X.quadraticCurveTo(-.3 * hw, hy + .62 * HH, .08 * hw, hy + .72 * HH); X.quadraticCurveTo(.46 * hw, hy + .62 * HH, .44 * hw, hy + .05 * HH);
    X.quadraticCurveTo(.08 * hw, hy + .3 * HH, -.32 * hw, hy + .05 * HH); X.fillStyle = '#f6f4f0'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.06 * hw, hy + .2 * HH); X.quadraticCurveTo(.07 * hw, hy + .28 * HH, .2 * hw, hy + .2 * HH); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .16 * HH); X.lineTo(-.34 * hw, top - .5 * HH); X.quadraticCurveTo(0, top - .95 * HH, .34 * hw, top - .5 * HH); X.lineTo(.4 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.stroke();
    rect(-.04 * hw, top - .7 * HH, .08 * hw, .86 * HH); X.fillStyle = col('#d4a020', 0, 0); X.fill();
    rect(-.4 * hw, top + .04 * HH, .8 * hw, .1 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'sock') { const c = arguments[6] || '#c8382e'; X.beginPath(); X.moveTo(-.48 * hw, top + .16 * HH); X.quadraticCurveTo(-.4 * hw, top - .3 * HH, .1 * hw, top - .25 * HH); X.quadraticCurveTo(.45 * hw, top - .2 * HH, .62 * hw, top + .1 * HH);
    X.quadraticCurveTo(.5 * hw, top + .02 * HH, .46 * hw, top + .16 * HH); X.closePath(); X.fillStyle = col(SOCKC, 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .08 * HH, hw, .1 * HH); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, hy - .06 * HH, .64 * hw, .64 * HH, 0, PI * .8, PI * 2.2); X.lineTo(.52 * hw, hy + .45 * HH); X.lineTo(-.52 * hw, hy + .45 * HH); X.closePath();
    X.ellipse(.06 * hw, hy + .04 * HH, .4 * hw, .44 * HH, 0, 0, 2 * PI);
    X.fillStyle = col(SOCKC, 0, 0); X.fill('evenodd'); X.stroke(); X.restore(); return; }
  if (t === 'kerchief') { X.beginPath(); X.ellipse(0, top + .22 * HH, .52 * hw, .44 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col(SOCKC, 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.45 * hw, top + .3 * HH); X.lineTo(-.6 * hw, top + .6 * HH); X.lineTo(-.38 * hw, top + .4 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'labhair') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#5a3a26', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(.08 * hw + s * .13 * hw, hy, .1 * hw, .1 * hw); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.beginPath(); X.moveTo(.03 * hw, hy); X.lineTo(.13 * hw, hy); X.stroke(); X.restore(); return; }
  if (t === 'zucchetto') { X.beginPath(); X.ellipse(0, top + .12 * HH, .3 * hw, .14 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = '#1e1a22'; X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .3 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 1.2); X.strokeStyle = '#8a8a8a'; X.lineWidth = .05 * hw; X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
let SOCKC = '#c8382e';
const _person = person;
person = function (p) { SOCKC = p.hc || (p.hat === 'kerchief' ? '#7a5aa0' : p.hat === 'hood' ? '#5a3e28' : '#c8382e'); _person(p);
  if (p.tied) { setLayer(p.z, 0); X.save(); X.translate(p.x, 0); for (const y of [-.82, -1.0, -1.18]) { ell(0, y * p.h / 1.7, .26, .05); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.strokeStyle = col('#c8a060', 0, 0); X.lineWidth = .028; X.stroke(); } X.restore(); } };
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'goldbag') { ell(r[0] + .04, r[1] + .1, .13, .12); X.fillStyle = col('#8a6a3a', 0, 0); X.fill(); X.stroke(); rect(r[0] - .04, r[1] - .04, .09, .05); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); return; }
  if (t === 'bone') { boneShape(r[0] + .02, r[1] - .14, .34, -1.2); return; }
  if (t === 'vial') { rect(r[0] - .05, r[1] - .26, .1, .24); X.fillStyle = 'rgba(190,230,255,.9)'; X.fill(); X.stroke(); rect(r[0] - .03, r[1] - .32, .06, .06); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.stroke();
    ell(r[0], r[1] - .14, .2, .2); X.fillStyle = 'rgba(255,240,180,.25)'; X.fill(); return; }
  if (t === 'boot') { bootShape(r[0] + .02, r[1] + .18, .55, true); return; }
  if (t === 'hammer2') { X.beginPath(); X.moveTo(r[0], r[1] + .12); X.lineTo(r[0] + .05, r[1] - .45); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke(); rect(r[0] - .1, r[1] - .55, .3, .13); X.fillStyle = '#8c8f99'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); return; }
  if (t === 'scroll') { rect(r[0] - .2, r[1] - .3, .4, .3); X.fillStyle = '#f2e6c4'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(r[0] - .12, r[1] - .2); X.lineTo(r[0] + .1, r[1] - .2); X.moveTo(r[0] - .12, r[1] - .12); X.lineTo(r[0] + .06, r[1] - .12); X.stroke(); return; }
  return _item(t, hands, h, p);
};
const nikolaus = (o) => Object.assign({ c: '#b8282e', hat: 'mitre', belt: '#d4a020', shoe: '#3a2a1e', seed: 41, h: 1.8, expr: 'smile' }, o);
const sailor = (o) => Object.assign({ c: '#3a5a7a', hat: 'sock', belt: '#7a5a3a', shoe: '#2a1e16', seed: 42, h: 1.74, expr: 'grin' }, o);
const sailor2 = (o) => Object.assign({ c: '#8a5a3a', hat: 'sock', hc: '#3a6a9a', belt: null, shoe: '#2a1e16', seed: 43, h: 1.68, expr: 'grin' }, o);
const monk = (o) => Object.assign({ c: '#7a5634', hat: 'hood', belt: '#c8a060', shoe: '#3a2a1e', seed: 44, h: 1.7, expr: 'smile' }, o);
const father = (o) => Object.assign({ c: '#7a6a58', hat: 'wool', belt: '#4a3a2a', shoe: '#3a2a1e', seed: 45, h: 1.72, expr: 'worried' }, o);
const girl = (o) => Object.assign({ c: '#a8506a', hat: 'kerchief', belt: null, shoe: '#3a2a1e', seed: 46, h: 1.5, expr: 'worried' }, o);
const merchant = (o) => Object.assign({ c: '#5a3a6a', hat: 'sock', hc: '#2a7a5a', belt: '#d4a020', shoe: '#2a1e16', seed: 47, h: 1.74, expr: 'grin', must: '#3a2418' }, o);
const venetian = (o) => Object.assign({ c: '#c8a040', hat: 'sock', hc: '#2a4a9a', belt: '#7a2a2a', shoe: '#2a1e16', seed: 48, h: 1.72, expr: 'grin' }, o);
const priest = (o) => Object.assign({ c: '#2a2630', hat: 'zucchetto', belt: '#c8282e', shoe: '#1e1a20', seed: 49, h: 1.72, expr: 'smile' }, o);
const scientist = (o) => Object.assign({ c: '#eef2f6', hat: 'labhair', belt: null, shoe: '#2a2a32', seed: 50, h: 1.72, expr: 'smile' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#2f8a5a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.62, expr: 'smile' }, o);

// ---------- props ----------
function boneShape(x, y, L, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); const r = L * .14;
  X.beginPath(); X.rect(-L / 2, -r * .5, L, r); X.fillStyle = '#f4eedc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { ell(sx * L / 2, sy * r * .55, r * .7, r * .7); X.fillStyle = '#f4eedc'; X.fill(); X.stroke(); }
  rect(-L / 2 + r * .2, -r * .45, L - r * .4, r * .9); X.fillStyle = '#f4eedc'; X.fill(); X.restore(); }
function bootShape(x, y, s, full) { X.save(); X.translate(x, y); X.scale(s, s);
  if (full) { for (let i = 0; i < 4; i++) { ell(-.12 + i * .09, -.62 - (i % 2) * .06, .09, .09); X.fillStyle = ['#e04a3a', '#f0c030', '#c87a3a', '#4a8ae0'][i]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S / s; X.stroke(); }
    X.beginPath(); X.moveTo(.0, -.62); X.lineTo(.02, -.9); X.strokeStyle = '#7a4a2a'; X.lineWidth = .04; X.stroke(); }
  X.beginPath(); X.moveTo(-.2, -.6); X.lineTo(.12, -.6); X.lineTo(.12, -.18); X.quadraticCurveTo(.42, -.16, .44, 0); X.lineTo(-.22, 0); X.closePath();
  X.fillStyle = col('#2a1e1a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  rect(-.24, -.66, .4, .1); X.fillStyle = '#f2f2f2'; X.fill(); X.stroke(); X.restore(); }
function boots(x, z, n = 2, full = true) { setLayer(z, 0); for (let i = 0; i < n; i++) bootShape(x + i * .5, 0, .95, full); }
function sarcophagus(x, z, s, open = 0, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  ell(0, 0, 1.05, .07); X.fillStyle = 'rgba(20,15,35,.35)'; X.fill();
  rect(-.95, -.8, 1.9, .8); fillInk(col(o.c || '#c8bca4'), 3, PLUM);
  rect(-.8, -.66, 1.6, .5); X.strokeStyle = col('#a89a80'); lw(3); X.stroke();
  X.beginPath(); X.moveTo(0, -.62); X.lineTo(0, -.22); X.moveTo(-.14, -.48); X.lineTo(.14, -.48); X.strokeStyle = col('#8a7a60'); lw(4); X.stroke();
  if (open > 0 && !o.empty) { for (let i = 0; i < 5; i++) { X.save(); boneShape(-.55 + i * .27, -.84 - (i % 2) * .04, .3, (rnd(i * 3) - .5) * .8); X.restore(); }
    X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -.9, .05, 0, -.9, 1.1); g.addColorStop(0, `rgba(255,220,140,${.5 * open})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-1.2, -2, 2.4, 1.6); X.restore(); }
  const lx = open * 1.1, lr = open * .5; X.save(); X.translate(lx, -.8 + open * .55); X.rotate(lr);
  X.beginPath(); X.moveTo(-1.0, 0); X.lineTo(1.0, 0); X.lineTo(.85, -.22); X.lineTo(-.85, -.22); X.closePath(); fillInk(col(o.lid || '#b8ac94'), 3, PLUM); X.restore();
  if (o.cracks) { X.beginPath(); X.moveTo(-.3, -.8); X.lineTo(-.2, -.6); X.lineTo(-.32, -.45); X.lineTo(-.18, -.3); X.strokeStyle = PLUM; lw(3); X.stroke(); }
  X.restore(); }
function crateBox(x, y, z, w, h, txt) { setLayer(z, 0); rect(x - w / 2, y - h, w, h); fillInk(col('#a8784a'), 3, PLUM); X.beginPath(); X.moveTo(x - w / 2, y - h); X.lineTo(x + w / 2, y); X.strokeStyle = col('#7a5230'); lw(3); X.stroke();
  if (txt) { X.font = `800 ${h * .3}px Poppins`; X.textAlign = 'center'; X.lineWidth = h * .06; X.strokeStyle = PLUM; X.strokeText(txt, x, y - h * .38); X.fillStyle = '#ffe14d'; X.fillText(txt, x, y - h * .38); X.textAlign = 'left'; } }
function ship(x, z, s, sail = '#f2ead8', y0 = 0) { setLayer(z, 0); X.save(); X.translate(x, y0 + Math.sin(T * 1.4 + x) * .08 * s); X.rotate(Math.sin(T * 1.1 + x) * .025);
  X.beginPath(); X.moveTo(-3 * s, -1.2 * s); X.lineTo(3.4 * s, -1.2 * s); X.lineTo(2.6 * s, .2 * s); X.lineTo(-2.4 * s, .2 * s); X.closePath(); fillInk(col('#6a3e26'), 3, PLUM);
  rect(-2.8 * s, -1.2 * s, 6 * s, .25 * s); fillInk(col('#c8a040'), 2.4, PLUM);
  const mx = .2; rect(mx * s - .08 * s, -6 * s, .16 * s, 4.8 * s); fillInk(col('#4a3020'), 2.4, PLUM);
  X.beginPath(); X.moveTo(mx * s - 2.2 * s, -5.6 * s); X.lineTo(mx * s + 2.4 * s, -5.6 * s); X.lineTo(mx * s + 2.0 * s, -1.9 * s); X.lineTo(mx * s - 1.8 * s, -1.9 * s); X.closePath(); fillInk(col(sail), 2.4, PLUM);
  X.beginPath(); X.moveTo(mx * s - .9 * s, -5.6 * s); X.lineTo(mx * s - .75 * s, -1.9 * s); X.moveTo(mx * s + 1 * s, -5.6 * s); X.lineTo(mx * s + .9 * s, -1.9 * s); X.strokeStyle = col('#c8282e'); lw(3 + 6 * s); X.stroke();
  X.beginPath(); X.moveTo(mx * s, -6 * s); X.lineTo(mx * s, -6.7 * s); X.lineTo(mx * s + .8 * s, -6.45 * s); X.lineTo(mx * s, -6.2 * s); fillInk(col('#c8282e'), 2, PLUM);
  X.restore(); }
function waves(z, c = '#bfe0f4', y0 = -.1) { setLayer(z, 0); for (let r = 0; r < 3; r++) { X.beginPath(); for (let x = -30; x <= 30; x += .4) X.lineTo(x, y0 + r * .5 + Math.sin(x * 1.5 + T * 2 + r) * .08); X.strokeStyle = col(c); lw(3); X.stroke(); } }
function seaFront(z, y = -.15) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 3); for (let x = -40; x <= 40; x += .3) X.lineTo(x, y + Math.sin(x * 2.1 + T * 2.4) * .06); X.lineTo(40, 3); X.closePath(); X.fillStyle = col('#2e6ea6'); X.fill();
  X.beginPath(); for (let x = -40; x <= 40; x += .3) X.lineTo(x, y + Math.sin(x * 2.1 + T * 2.4) * .06); X.strokeStyle = col('#cfe8f8'); lw(4); X.stroke(); }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function goldArc(x0, y0, x1, y1, z, k) { if (k <= 0 || k >= 1) return; setLayer(z, 0); const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * PI) * .9;
  for (let i = 1; i < 6; i++) { const kk = k - i * .04; if (kk < 0) break; ell(lerp(x0, x1, kk), lerp(y0, y1, kk) - Math.sin(kk * PI) * .9, .03, .03); X.fillStyle = `rgba(255,225,77,${1 - i / 6})`; X.fill(); }
  X.save(); X.translate(x, y); X.rotate(k * 8); ell(0, 0, .12, .11); X.fillStyle = col('#8a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); rect(-.04, -.14, .08, .05); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); X.restore(); }
function drops(x, z, t0, n = 6) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < n; i++) { const u = ((T - t0) * .9 + i / n) % 1, xx = x + (rnd(i * 7) - .5) * 1.2;
  X.beginPath(); X.moveTo(xx, -3.2 + u * 2.4 - .08); X.quadraticCurveTo(xx + .05, -3.2 + u * 2.4, xx, -3.2 + u * 2.4 + .04); X.quadraticCurveTo(xx - .05, -3.2 + u * 2.4, xx, -3.2 + u * 2.4 - .08); X.fillStyle = 'rgba(150,210,255,.95)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); } }
function candle(x, z, h = .5, y = 0) { setLayer(z, 0); rect(x - .05, y - h, .1, h); fillInk(col('#f2ead2'), 2, PLUM); const fl = 1 + Math.sin(T * 13 + x * 7) * .15;
  X.beginPath(); X.ellipse(x, y - h - .08 * fl, .04, .09 * fl, 0, 0, 2 * PI); X.fillStyle = '#ffd24a'; X.fill();
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y - h - .1, .02, x, y - h - .1, .7); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,200,110,0)'); X.fillStyle = g; X.fillRect(x - .8, y - h - .9, 1.6, 1.6); X.restore(); }
function basilica(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.beginPath(); X.rect(-30, -k * 14 * s, 60, k * 14 * s + .5); X.clip(); X.scale(s, s);
  const c = '#e8dcc0'; rect(-3, -6, 6, 6); fillInk(col(c), 3, PLUM); X.beginPath(); X.moveTo(-3.2, -6); X.lineTo(0, -8); X.lineTo(3.2, -6); X.closePath(); fillInk(col('#d8ccb0'), 3, PLUM);
  for (const tx of [-4.2, 4.2]) { rect(tx - 1.1, -9.5, 2.2, 9.5); fillInk(col('#e0d4b8'), 3, PLUM); rect(tx - .4, -8.8, .8, 1.2); X.fillStyle = col('#3a3456'); X.fill(); ink(2.4, PLUM);
    X.beginPath(); X.moveTo(tx - 1.2, -9.5); X.lineTo(tx + 1.2, -9.5); X.lineTo(tx + 1.0, -9.9); X.lineTo(tx - 1.0, -9.9); X.closePath(); fillInk(col('#c8bca0'), 2.4, PLUM); }
  ell(0, -4.4, .8, .8); fillInk(col('#3a3456'), 3, PLUM); for (let i = 0; i < 8; i++) { const a = i * PI / 4; X.beginPath(); X.moveTo(0, -4.4); X.lineTo(Math.cos(a) * .8, -4.4 + Math.sin(a) * .8); X.strokeStyle = col('#e8dcc0'); lw(3); X.stroke(); }
  X.beginPath(); X.moveTo(-.9, 0); X.lineTo(-.9, -2.2); X.arc(0, -2.2, .9, PI, 0); X.lineTo(.9, 0); X.closePath(); fillInk(col('#5a3a26'), 3, PLUM);
  for (const ax of [-2.2, 2.2]) { X.beginPath(); X.moveTo(ax - .35, -1.2); X.lineTo(ax - .35, -2.6); X.arc(ax, -2.6, .35, PI, 0); X.lineTo(ax + .35, -1.2); X.closePath(); fillInk(col('#3a3456'), 2.4, PLUM); }
  X.restore(); }
function arrowPath(x0, y0, x1, y1, z, k) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); for (let i = 0; i <= 30 * k; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * .6); }
  X.setLineDash([.12, .09]); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .05; X.stroke(); X.setLineDash([]); }
function zzz(x, y, z, t0, s = 1) { if (T < t0) return; setLayer(z, 0); X.font = `800 ${.32 * s}px Poppins`; X.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const u = ((T - t0) * .6 + i / 3) % 1; X.globalAlpha = Math.sin(u * PI); X.lineWidth = .06 * s; X.strokeStyle = PLUM; X.strokeText('z', x + u * .5 * s, y - u * .8 * s); X.fillStyle = '#bfe8ff'; X.fillText('z', x + u * .5 * s, y - u * .8 * s); }
  X.globalAlpha = 1; X.textAlign = 'left'; }
function microscope(x, z, s, y = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s;
  rect(-.3, -.1, .6, .1); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.15, -.1); X.quadraticCurveTo(.3, -.5, .05, -.75); X.lineWidth = .08; X.strokeStyle = col('#2a2a3a', 0, 0); X.stroke(); X.lineWidth = 3 / S / s; X.strokeStyle = PLUM;
  rect(-.25, -.42, .4, .05); X.fillStyle = col('#8a8a9a', 0, 0); X.fill(); X.stroke();
  X.save(); X.translate(-.02, -.75); X.rotate(-.4); rect(-.06, -.05, .12, .5); X.fillStyle = col('#e8e8f0', 0, 0); X.fill(); X.stroke(); rect(-.04, -.15, .08, .12); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke(); X.restore();
  X.restore(); }
function flask(x, y, z, k = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath(); X.moveTo(-.06, -.5); X.lineTo(-.06, -.3); X.lineTo(-.22, 0); X.lineTo(.22, 0); X.lineTo(.06, -.3); X.lineTo(.06, -.5); X.closePath();
  X.fillStyle = 'rgba(230,245,255,.85)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); X.beginPath(); X.moveTo(-.16, -.1); X.lineTo(-.2, 0); X.lineTo(.2, 0); X.lineTo(.16, -.1); X.closePath(); X.fillStyle = '#8ad0ff'; X.fill(); X.restore(); }
function h2o(x, y, z, t0) { if (T < t0) return; const k = eob((T - t0) / .4); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  const at = (ax, ay, r, c, t) => { ell(ax, ay, r, r); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.font = `800 ${r}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText(t, ax, ay + r * .35); };
  X.beginPath(); X.moveTo(-.32, .16); X.lineTo(0, 0); X.lineTo(.32, .16); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  at(0, 0, .26, '#e04a3a', 'O'); at(-.36, .2, .17, '#7ab0e0', 'H'); at(.36, .2, .17, '#7ab0e0', 'H'); X.restore(); X.textAlign = 'left'; }

// ---------- worlds ----------
function room(o = {}) { // simple interior: night home or poor room
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#7d5f7a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#6c4f69'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? 2.6, -1.4, 8, 1.4, 1.9, '#24306a');
  setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? 2.6) - .6 + rnd(i * 3) * 1.2, -3.3 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
  floorBoards(o.floor || '#6a4630', '#523522'); }
function myra() { sky(); ridge(4200, '#b0907a', -230, 200, 0.0012, 2.1, .5); ridge(1800, '#a8a070', -60, 70, 0.0026, 5.3, .3); lawn(600, '#2e78b4'); waves(300);
  setLayer(60); for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5 + rnd(i) * 2, h = 3 + rnd(i * 3) * 3, w = 3.5 + rnd(i * 5) * 2;
    rect(x - w / 2, -h, w, h); fillInk(col(['#f2eadc', '#e8dcc4', '#f4e2c8'][i % 3]), 2.4, PLUM); rect(x - .5, -h + .8, 1, 1); X.fillStyle = col('#3a5a8a'); X.fill(); ink(2, PLUM); }
  setLayer(45); rect(4, -6, 8, 6); fillInk(col('#ead8b8'), 2.6, PLUM); X.beginPath(); X.arc(8, -6, 2.6, PI, 0); X.closePath(); fillInk(col('#c87a4a'), 2.6, PLUM); rect(7.85, -9.8, .3, 1.2); X.fillStyle = col('#c8a040'); X.fill(); rect(7.5, -9.4, 1, .3); X.fill();
  for (const [x, s] of [[-14, 1.3], [-9, 1], [16, 1.2]]) palm(x, 30, s);
  lawn(14, '#d8c08a', -60, 60); }
function palm(x, z, s) { setLayer(z, 0); X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .6 * s, -3 * s, x + .3 * s, -5.5 * s); X.strokeStyle = col('#7a5a3a'); lw(10); X.stroke(); ink(2, PLUM);
  for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * .55 + Math.sin(T + i) * .04; X.beginPath(); X.moveTo(x + .3 * s, -5.5 * s); X.quadraticCurveTo(x + .3 * s + Math.cos(a) * 1.5 * s, -5.5 * s + Math.sin(a) * 1.5 * s - .5 * s, x + .3 * s + Math.cos(a) * 2.6 * s, -5.5 * s + Math.sin(a) * 1.2 * s + .8 * s);
    X.strokeStyle = col('#3a8a4a'); lw(12); X.stroke(); } }
function nightStreet() { sky(); ridge(1800, '#3a4a6a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#5a5a6a');
  setLayer(40); for (let i = 0; i < 8; i++) { const x = -24 + i * 7, h = 4 + rnd(i) * 3; rect(x - 3, -h, 6, h); fillInk(col(['#c8b898', '#b8a888'][i % 2]), 2.4, PLUM); rect(x - .6, -h + 1.2, 1.2, 1); X.fillStyle = rnd(i * 9) > .5 ? '#ffd27a' : col('#2a3050'); X.fill(); ink(2, PLUM); }
  setLayer(2.2, 0); rect(-6, -4.2, 12, 4.2); fillInk(col('#cdbb98'), 3, PLUM); for (let y = -4; y < 0; y += .5) { X.beginPath(); X.moveTo(-6, y); X.lineTo(6, y); X.strokeStyle = col('#b8a684'); lw(2); X.stroke(); }
  rect(1.0, -3.1, 1.1, 1.0); X.fillStyle = '#ffd27a'; X.fill(); ink(3, PLUM); X.beginPath(); X.moveTo(1.55, -3.1); X.lineTo(1.55, -2.1); X.strokeStyle = col('#4a3226'); lw(4); X.stroke();
  rect(-1.9, -1.9, .9, 1.9); fillInk(col('#5a3a22'), 3, PLUM);
  lawn(1.5, '#7a7a88', -40, 40); }
function harbor(o = {}) { sky(); ridge(4200, '#8a9ab0', -150, 120, 0.0012, 2.1, .5); lawn(600, '#3a78b0'); waves(60);
  if (o.town) { setLayer(70); for (let i = 0; i < 10; i++) { const x = -40 + i * 8, h = 6 + rnd(i) * 5; rect(x - 3.5, -h, 7, h); fillInk(col(['#e8d8b8', '#d8c0a0', '#f0e2c8'][i % 3]), 2.4, PLUM); X.beginPath(); X.moveTo(x - 3.8, -h); X.lineTo(x, -h - 1.8); X.lineTo(x + 3.8, -h); X.closePath(); fillInk(col('#c06a4a'), 2.4, PLUM); } }
  ship(o.sx ?? -4.5, 22, 1.0, o.sail); waves(18, '#cfe8f8', .05);
  lawn(14, '#9a7a5a', -60, 60); setLayer(13, 0); for (let x = -40; x < 40; x += .9) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, .4); X.strokeStyle = col('#6a4a32'); lw(3); X.stroke(); } }
function openSea() { sky(); ridge(4200, '#8aa0b8', -60, 40, 0.0012, 2.1, .5); lawn(600, '#2e6ea6'); waves(200); waves(80); }
function crypt(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a7c6a'); X.fill();
  for (let r = 0; r < 30; r++) for (let c = 0; c < 70; c++) { const y = -r * .55, x = -40 + c * 1.1 + (r % 2) * .55; X.beginPath(); X.rect(x, y - .55, 1.1, .55); X.strokeStyle = col(o.wall2 || '#6e6252'); lw(2); X.stroke(); }
  for (const ax of [-4.5, 0, 4.5]) { X.beginPath(); X.moveTo(ax - 1.6, 0); X.lineTo(ax - 1.6, -3.4); X.arc(ax, -3.4, 1.6, PI, 0); X.lineTo(ax + 1.6, 0); X.closePath(); X.fillStyle = col('#3a3040'); X.fill(); ink(3, PLUM); }
  setLayer(7.5, 0); for (const cx of [-2.25, 2.25]) { rect(cx - .35, -6, .7, 6); fillInk(col('#a89a84'), 3, PLUM); }
  lawn(7, o.floor || '#6a5e50', -40, 40); for (const z of [6, 4, 2, 0, -2]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#5a4e42'); lw(2.5); X.stroke(); } }
function plaza() { sky(); ridge(1800, '#9aaac0', -40, 40, 0.0026, 5.3, .3); lawn(600, '#d8c8a8'); lawn(30, '#e0d0b0', -60, 60); }
function lab() { room({ wall: '#5a7a8a', wall2: '#4c6a7a', floor: '#8a7a6a', wx: -2.8 }); setLayer(7.9, 0);
  for (const y of [-2.6, -3.6]) { rect(.4, y, 5, .1); fillInk(col('#8a6a4a'), 2, PLUM); for (let i = 0; i < 5; i++) { rect(.8 + i * .95, y - .4, .22, .4); X.fillStyle = col(['#8ad0a0', '#d08aa0', '#a0b0e0'][i % 3]); X.fill(); ink(2, PLUM); } } }
function farWorld(o = {}) { if (o.myra) return myra(); if (o.street) return nightStreet(); if (o.harbor) return harbor(o); if (o.sea) return openSea(); if (o.crypt) return crypt(o); if (o.plaza) return plaza(); if (o.lab) return lab(); return room(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bl = B('legend'), bw = B('why'), br = B('raid'), bb = B('bari'), bs = B('science'), bz = B('payoff');
  const tNik = w('Nikolaus'), tGesch = w('Geschenke'), tDabei = w('Dabei'), tGeklaut = w('geklaut'), t700 = w('siebenhundert'), tTod = w('Tod'),
    tEcht = w('echte'), tBisch = w('Bischof'), tTuerk = w('Türkei'), tVierten = w('vierten'), tLeg = w('Legende'), tArmer = w('armer'), tMitg = w('Mitgift'), tToecht = w('Töchter'),
    tNachts = w('Nachts'), tWirft = w('wirft'), tGold = w('Gold'), tFenst = w('Fenster'), tDaher = w('Daher'), tHeiml = w('heimlichen'),
    tWeiss = w('Weißt'), tItal = w('Italien'), tSein = w('Sein'), tPilg = w('Pilger'), tReliq = w('Reliquien'), tRuhm = w('Ruhm'), tGeld = w('Geld', bw.s), tVened = w('Venedig'), tMarkus = w('Markus'), tAeg = w('Ägypten'),
    tAls = w('Als'), tTuerken = w('Türken'), tKauf = w('Kaufleute'), tChance = w('Chance'), t1087 = w('1087'), tSchiffe = w('Schiffe'), tMaenner = w('Männer'), tFess = w('fesseln'), tMoench = w('Mönche'), tBrech = w('brechen'), tSarg = w('Sarg'), tTragen = w('tragen'), tKnochen = w('Knochen'),
    tMai = w('Mai'), tBari = w('Bari', bb.s), tStadt = w('Stadt'), tBasil = w('Basilika'), tZwoelf = w('Zwölf'), tVenez = w('Venezianer'), tReste = w('Reste'),
    tFeucht = w('feucht'), tJedes = w('Jedes'), tPriest = w('Priester'), tFluess = w('Flüssigkeit'), tManna = w('Manna'), tAnal = w('Analysen'), tWasser = w('Wasser'), t2017 = w('2017'), tOxf = w('Oxford'), tKnSt = w('Knochenstück'), tViertes = w('viertes'),
    tLeer = w('leeres'), tMann = w('Mann'), tGesch2 = w('Geschenke', bz.s), tSelbst = w('selbst', bz.s), tMitg2 = w('mitgenommen'), tAlso = w('Also'), tStief = w('Stiefel', bz.s), tAber = w('Aber'), tFest = w('festhalten');
  KICKS = [{ t: tNik, a: 6 }, { t: tGeklaut, a: 13 }, { t: t700, a: 8 }, { t: tBisch, a: 6 }, { t: tTuerk, a: 6 }, { t: tMitg, a: 7 }, { t: tGold, a: 8 }, { t: tFenst, a: 8 }, { t: tHeiml, a: 7 },
    { t: tItal, a: 9 }, { t: tGeld, a: 9 }, { t: tMarkus, a: 8 }, { t: tChance, a: 9 }, { t: t1087, a: 8 }, { t: tFess, a: 10 }, { t: tBrech, a: 12 }, { t: tKnochen, a: 11 },
    { t: tBari, a: 8 }, { t: tBasil, a: 9 }, { t: tReste, a: 9 }, { t: tFeucht, a: 8 }, { t: tManna, a: 9 }, { t: tWasser, a: 10 }, { t: tViertes, a: 10 },
    { t: tLeer, a: 9 }, { t: tMitg2, a: 13 }, { t: tStief, a: 7 }, { t: tFest, a: 12 }];
  TREMORS = [{ a: tGeklaut - .2, b: tGeklaut + .8, amp: 2 }, { a: tBrech - .2, b: tKnochen + .9, amp: 2.4 }, { a: tMitg2 - .2, b: tMitg2 + .8, amp: 2 }];
  DANGER = [tGeklaut, tBrech, tMitg2];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const home = () => { bgPass({ wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.4); };
  const carryBox = (t, x, z, txt, sp = 7) => { crateBox(x, -.95, z + .02, 1.5, .7, txt); person(sailor({ x: x - .85, z, face: 1, pose: 'carry', walk: t * sp })); person(sailor2({ x: x + .85, z: z - .02, face: 1, pose: 'carry', walk: t * sp + 1.5 })); };
  SHOTS = [
    // 0a hook – Nikolaus brings gifts secretly
    { s: 0, e: tDabei - .05, light: () => ({ night: .5 }), cam: C(0, tDabei, -11.2, -10.0, -2),
      draw: t => { home(); boots(.35, -2.4, 2, t > tGesch - .2); person(lady({ x: 1.6, z: -2.68, face: -1, pose: 'idle', expr: 'smile' })); person(kid({ x: -.9, z: -2.6, face: 1, pose: t > tGesch ? 'cheer' : 'point', expr: 'grin' }));
        if (t > tNik - .1) label(0, -4.45, -2.2, tNik, 'NIKOLAUS', .56, '#ffe14d');
        if (t > tGesch - .1) { label(0, -3.85, -2.2, tGesch, 'BRINGT HEIMLICH GESCHENKE', .26, '#ffffff'); sparkle(.6, -.8, -2.15, tGesch, .8, 8); } } },
    // 0b … but he was stolen himself, 700+ years after his death
    { s: tDabei - .05, e: bl.s, light: () => ({ night: .35, gold: .2 }), cam: C(tDabei, bl.s, -10.8, -9.8, 2.5), shake: 1,
      draw: t => { bgPass({ harbor: true, sx: 3 }); carryBox(t, lerp(-.6, .5, ramp(t, tDabei, 4)), -2.6, 'NIKOLAUS');
        if (t > tGeklaut - .1) stampText(0, -4.3, -2.15, tGeklaut, 'GEKLAUT!', .62);
        if (t > t700 - .1) label(0, -3.55, -2.2, t700, 'ÜBER 700 JAHRE NACH SEINEM TOD', .22, '#ffffff'); } },
    // 1a the real Nikolaus – bishop of Myra, today Turkey, 4th century
    { s: bl.s, e: tLeg - .05, light: () => ({ gold: .2 }), cam: C(bl.s, tLeg, -11.4, -10.2, -2),
      draw: t => { bgPass({ myra: true }); person(nikolaus({ x: .2, z: -2.6, face: 1, pose: t > tBisch ? 'wave' : 'idle', expr: 'smile' }));
        if (t > tBisch - .1) label(0, -4.45, -2.2, tBisch, 'BISCHOF VON MYRA', .36, '#ffe14d');
        if (t > tTuerk - .1) label(0, -3.95, -2.2, tTuerk, 'HEUTE: TÜRKEI', .3, '#ffffff');
        if (t > tVierten - .1) label(0, -3.5, -2.2, tVierten, '4. JAHRHUNDERT', .3, '#bfe8ff'); } },
    // 1b legend: poor father, no dowry for three daughters
    { s: tLeg - .05, e: tNachts - .05, light: () => ({ night: .3 }), cam: C(tLeg, tNachts, -11.2, -10, 2),
      draw: t => { bgPass({ wall: '#8a7a68', wall2: '#7a6a58', floor: '#6a5a48', wx: -2.9 }); person(father({ x: -1.15, z: -2.62, face: 1, pose: t > tMitg ? 'shock' : 'idle', expr: 'worried' }));
        const g = ramp(t, tToecht - .4, .5); for (let i = 0; i < 3; i++) if (g > i / 3) person(girl({ x: .1 + i * .6, z: -2.6 - i * .02, face: -1, seed: 60 + i, h: 1.5 - i * .08, hc: ['#7a5aa0', '#3a8a6a', '#c8782e'][i], c: ['#a8506a', '#5a6aa8', '#8a6a3a'][i] }));
        if (t > tLeg - .1) label(0, -4.45, -2.2, tLeg, 'DIE LEGENDE', .44, '#ffe14d');
        if (t > tMitg - .1) { stampText(0, -3.85, -2.15, tMitg, 'KEIN GELD FÜR DIE MITGIFT', .24); qmarks(-1.15, -2.3, -2.2, tMitg + .2, 3, .3); } } },
    // 1c at night he throws gold through the window
    { s: tNachts - .05, e: tDaher - .05, light: () => ({ night: .8 }), cam: C(tNachts, tDaher, -11.2, -10, -2),
      draw: t => { bgPass({ street: true }); person(nikolaus({ x: -1.2, z: -2.6, face: 1, pose: t > tWirft && t < tWirft + .5 ? 'up' : 'point', expr: 'grin' }));
        goldArc(-1.0, -1.7, 1.55, -2.6, -2.4, ramp(t, tWirft, .9)); if (t > tFenst - .1) { sparkle(1.55, -2.6, -2.3, tFenst, 1, 10); }
        if (t > tNachts - .1) label(0, -4.45, -2.2, tNachts, 'NACHTS. HEIMLICH.', .36, '#bfe8ff');
        if (t > tGold - .1) label(0, -3.9, -2.2, tGold, 'GOLD DURCHS FENSTER!', .3, '#ffe14d'); } },
    // 1d hence the secret gifts
    { s: tDaher - .05, e: bw.s, light: () => ({ night: .5 }), cam: C(tDaher, bw.s, -10.8, -9.8, 2),
      draw: t => { home(); boots(.2, -2.4, 3, true); person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        if (t > tDaher - .1) label(0, -4.45, -2.2, tDaher, 'DAHER:', .4, '#ffffff');
        if (t > tHeiml - .1) { stampText(0, -3.85, -2.15, tHeiml, 'HEIMLICHE GESCHENKE', .3, '#ffe14d'); sparkle(.75, -.6, -2.15, tHeiml, .9, 8); } } },
    // 2a why is he in Italy?
    { s: bw.s, e: tSein - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tSein, -11, -9.9, -2),
      draw: t => { bgPass({ crypt: true, wall: '#a09080', wall2: '#857565' }); candle(-1.7, -2.3, .6); candle(1.8, -2.3, .6); sarcophagus(.55, -2.45, .8); person(kid({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        qmarks(.55, -2.0, -2.2, tWeiss, 3, .35);
        if (t > tItal - .1) { label(0, -4.45, -2.2, tItal - .3, 'WARUM LIEGT ER', .36, '#ffffff'); stampText(0, -3.85, -2.15, tItal, 'IN ITALIEN?', .36, '#8aff9a'); } } },
    // 2b grave attracts pilgrims – relics = fame and money
    { s: tSein - .05, e: tVened - .05, light: () => ({ gold: .45 }), cam: C(tSein, tVened, -11.6, -10.4, 2),
      draw: t => { bgPass({ crypt: true, wall: '#a09080', wall2: '#857565' }); candle(-1.9, -2.3, .6); sarcophagus(0, -2.4, .8);
        const k = ramp(t, tPilg - .5, 1); for (let i = 0; i < 3; i++) person(monk({ x: lerp(-2.6, -1.5 + i * .4, k) , z: -2.7 - i * .03, c: ['#6a7a4a', '#7a5a6a', '#4a6a8a'][i], hat: ['wool', 'scarf', 'cap'][i], face: 1, pose: 'hold', seed: 70 + i, walk: k < 1 ? t * 7 : null, h: 1.62 + i * .05 }));
        person(monk({ x: 1.3, z: -2.6, face: -1, pose: t > tGeld ? 'cheer' : 'idle', expr: 'grin' }));
        if (t > tGeld - .2) coinRain(tGeld - .2, -2.35, 20, 1.3, 1.6);
        if (t > tPilg - .1) label(0, -4.45, -2.2, tPilg, 'PILGER STRÖMEN HERBEI', .3, '#ffffff');
        if (t > tRuhm - .1) label(0, -3.9, -2.2, tRuhm, 'RELIQUIEN = RUHM', .34, '#ffe14d');
        if (t > tGeld - .1) label(0, -3.4, -2.2, tGeld, '+ GELD', .44, '#8aff9a'); } },
    // 2c Venice already got St Mark from Egypt
    { s: tVened - .05, e: br.s, light: () => ({ gold: .35 }), cam: C(tVened, br.s, -11, -9.9, -2),
      draw: t => { bgPass({ harbor: true, sx: 3.5, sail: '#e8c070' }); crateBox(.7, 0, -2.5, 1.3, .7, 'MARKUS'); person(venetian({ x: -.8, z: -2.62, face: 1, pose: t > tMarkus ? 'cheer' : 'point', expr: 'grin' }));
        if (t > tVened - .1) label(0, -4.45, -2.2, tVened, 'VENEDIG', .56, '#ffe14d');
        if (t > tMarkus - .1) label(0, -3.85, -2.2, tMarkus, 'HAT SCHON DEN HL. MARKUS', .26, '#ffffff');
        if (t > tAeg - .1) label(0, -3.45, -2.2, tAeg, 'AUS ÄGYPTEN GEHOLT', .26, '#ffffff'); } },
    // 3a Turks conquer Asia Minor – merchants of Bari see their chance
    { s: br.s, e: t1087 - .05, light: () => ({ gold: .4 }), cam: C(br.s, t1087, -11.2, -10, 2),
      draw: t => { bgPass({ harbor: true, town: true, sx: 4 }); person(merchant({ x: -1.0, z: -2.62, face: 1, pose: t > tChance ? 'cheer' : 'hold', item: 'scroll', expr: 'grin' }));
        person(merchant({ x: 1.0, z: -2.62, face: -1, c: '#2a5a5a', hc: '#a8382e', must: null, seed: 51, pose: t > tChance ? 'cheer' : 'idle', expr: t > tChance ? 'grin' : 'neutral' }));
        if (t > tTuerken - .1) label(0, -4.45, -2.2, tTuerken, 'TÜRKEN EROBERN KLEINASIEN', .25, '#ffffff');
        if (t > tKauf - .1) label(0, -3.95, -2.2, tKauf, 'KAUFLEUTE AUS BARI', .32, '#ffe14d');
        if (t > tChance - .1) bubbleText(0, -2.75, -2.15, tChance, 'UNSERE CHANCE!', .6); } },
    // 3b 1087 three ships sail to Myra
    { s: t1087 - .05, e: tMaenner - .05, light: () => ({ gold: .3 }), cam: C(t1087, tMaenner, -11.4, -10.4, -2),
      draw: t => { bgPass({ sea: true }); const k = ramp(t, t1087 - .3, 3);
        for (let i = 0; i < 3; i++) ship(-1.6 + i * 1.4 + k * .7, -2.5 - i * .2, .26, '#f2ead8', -.05);
        seaFront(-2.75, -.02);
        if (t > t1087 - .1) label(0, -4.45, -2.2, t1087, '1087', .66, '#ffe14d');
        if (t > tSchiffe - .1) label(0, -3.75, -2.2, tSchiffe, '3 SCHIFFE → MYRA', .32, '#ffffff'); } },
    // 3c they tie up the monks and break open the sarcophagus
    { s: tMaenner - .05, e: tTragen - .05, light: () => ({ night: .5 }), cam: C(tMaenner, tTragen, -11, -9.8, 2),
      draw: t => { bgPass({ crypt: true }); candle(1.9, -2.3, .6); const op = ramp(t, tSarg - .1, .5); sarcophagus(.45, -2.45, .8, op * .6, { cracks: t > tBrech });
        person(monk({ x: -1.6, z: -2.62, face: 1, tied: t > tFess, pose: t > tFess ? 'idle' : 'shock', expr: 'shock' }));
        person(sailor({ x: -.5, z: -2.6, face: 1, pose: t > tBrech ? (Math.sin(t * 14) > 0 ? 'up' : 'hold') : 'point', item: t > tBrech ? 'hammer2' : null, expr: 'grin' }));
        if (t > tBrech) debris(.45, -.8, -2.4, tBrech, 10, 2);
        if (t > tFess - .1) label(0, -4.45, -2.2, tFess, 'MÖNCHE GEFESSELT', .32, '#ffffff');
        if (t > tBrech - .1) stampText(0, -3.85, -2.15, tBrech, 'SARG AUFGEBROCHEN!', .32); } },
    // 3d … and carry off the bones
    { s: tTragen - .05, e: bb.s, light: () => ({ night: .4 }), cam: C(tTragen, bb.s, -10.8, -9.8, -2),
      draw: t => { bgPass({ crypt: true }); candle(-1.9, -2.3, .6); carryBox(t, lerp(-.3, .8, ramp(t, tTragen, 2.4)), -2.6, 'KNOCHEN', 9);
        if (t > tKnochen - .1) { stampText(0, -4.3, -2.15, tKnochen, 'DIE KNOCHEN!', .48); boneShape(1.4, -2.0, .4, .5); } } },
    // 4a May: arrival in Bari
    { s: bb.s, e: tStadt - .05, light: () => ({ gold: .35 }), cam: C(bb.s, tStadt, -11.2, -10, 2),
      draw: t => { bgPass({ harbor: true, town: true, sx: -2 });
        person(lady({ x: -1.4, z: -2.68, face: 1, pose: 'cheer', expr: 'grin', seed: 80 })); person(priest({ x: -.4, z: -2.62, face: 1, pose: 'wave', expr: 'grin' }));
        crateBox(1.0, 0, -2.55, 1.2, .55, 'NIKOLAUS'); person(sailor({ x: 1.8, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        if (t > tMai - .1) label(0, -4.45, -2.2, tMai, 'MAI 1087', .5, '#ffe14d');
        if (t > tBari - .1) { label(0, -3.9, -2.2, tBari, 'ANKUNFT IN BARI', .34, '#ffffff'); sparkle(1.0, -.8, -2.15, tBari, .8, 8); } } },
    // 4b Bari builds a huge basilica
    { s: tStadt - .05, e: tZwoelf - .05, light: () => ({ gold: .5 }), cam: C(tStadt, tZwoelf, -11.6, -10.6, -2),
      draw: t => { bgPass({ plaza: true }); basilica(0, 6, .62, eob(ramp(t, tStadt, 1.4)));
        person(priest({ x: -1.3, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); person(kid({ x: 1.3, z: -2.6, face: -1, pose: 'point', expr: 'grin', hat: 'cap', c: '#a8603a' }));
        if (t > tBasil - .1) { stampText(0, -4.6, -2.15, tBasil, 'BASILIKA SAN NICOLA', .3, '#ffe14d'); sparkle(0, -3.0, -2.15, tBasil, 1, 10); } } },
    // 4c 12 years later the Venetians take the rest
    { s: tZwoelf - .05, e: bs.s, light: () => ({ night: .35 }), cam: C(tZwoelf, bs.s, -11, -9.9, 2),
      draw: t => { bgPass({ crypt: true }); candle(1.9, -2.3, .6); sarcophagus(-.2, -2.45, .8, .6, {});
        person(venetian({ x: 1.05, z: -2.6, face: -1, pose: t > tReste ? 'hold' : 'point', item: t > tReste ? 'bone' : null, expr: 'grin' }));
        if (t > tZwoelf - .1) label(0, -4.45, -2.2, tZwoelf, '12 JAHRE SPÄTER', .4, '#ffffff');
        if (t > tVenez - .1) label(0, -3.95, -2.2, tVenez, 'VENEDIG', .4, '#ffe14d');
        if (t > tReste - .1) stampText(0, -3.4, -2.15, tReste, 'HOLT DEN REST', .34); } },
    // 5a the tomb in Bari is wet
    { s: bs.s, e: tJedes - .05, light: () => ({ night: .4 }), cam: C(bs.s, tJedes, -11.2, -10, -2),
      draw: t => { bgPass({ crypt: true, wall: '#7a7c8a', wall2: '#626474' }); candle(-1.9, -2.3, .6); candle(1.9, -2.3, .6); sarcophagus(.3, -2.45, .8); drops(.3, -2.4, bs.s, 7);
        person(kid({ x: -1.1, z: -2.6, face: 1, pose: t > tFeucht ? 'shock' : 'idle', expr: t > tFeucht ? 'shock' : 'smile', hat: 'cap', c: '#a8603a' }));
        if (t > tBari - .1) label(0, -4.45, -2.2, bs.s + .2, 'GRAB IN BARI', .4, '#ffffff');
        if (t > tFeucht - .1) stampText(0, -3.85, -2.15, tFeucht, 'FEUCHT?!', .52, '#8ad0ff'); } },
    // 5b every year priests draw out "manna"
    { s: tJedes - .05, e: tAnal - .05, light: () => ({ gold: .35 }), cam: C(tJedes, tAnal, -10.8, -9.8, 2),
      draw: t => { bgPass({ crypt: true, wall: '#7a7c8a', wall2: '#626474' }); candle(-1.9, -2.3, .6); sarcophagus(-.6, -2.45, .7); drops(-.6, -2.4, tJedes - 2, 5);
        person(priest({ x: .9, z: -2.6, face: -1, pose: t > tFluess ? 'hold' : 'idle', item: t > tFluess ? 'vial' : null, expr: 'grin' }));
        if (t > tJedes - .1) label(0, -4.45, -2.2, tJedes, 'JEDES JAHR', .4, '#ffffff');
        if (t > tManna - .1) { stampText(0, -3.85, -2.15, tManna, '„MANNA“', .5, '#ffe14d'); sparkle(.9, -1.4, -2.15, tManna, .8, 8); } } },
    // 5c analyses: it's water
    { s: tAnal - .05, e: t2017 - .05, light: () => ({ gold: .1 }), cam: C(tAnal, t2017, -11, -9.9, -2),
      draw: t => { bgPass({ lab: true }); table(.6, -2.45, 1.6, '#6a5a4a'); flask(.4, -.82, -2.44); microscope(.95, -2.44, .9, -.82);
        person(scientist({ x: -.8, z: -2.62, face: 1, pose: t > tWasser ? 'point' : 'hold', expr: t > tWasser ? 'grin' : 'smile' }));
        if (t > tAnal - .1) label(0, -4.45, -2.2, tAnal, 'ANALYSE:', .42, '#ffffff');
        if (t > tWasser - .1) { stampText(0, -3.85, -2.15, tWasser, 'WASSER!', .56, '#8ad0ff'); h2o(.4, -2.5, -2.2, tWasser + .1); } } },
    // 5d 2017 Oxford – bone fragment dates to the 4th century
    { s: t2017 - .05, e: bz.s, light: () => ({ gold: .2 }), cam: C(t2017, bz.s, -10.8, -9.7, 2.5),
      draw: t => { bgPass({ lab: true }); table(.6, -2.45, 1.6, '#6a5a4a'); microscope(1.0, -2.44, .9, -.82); setLayer(-2.44, 0); boneShape(.3, -.9, .45, .2);
        person(scientist({ x: -.8, z: -2.62, face: 1, pose: t > tViertes ? 'cheer' : 'point', expr: t > tViertes ? 'shock' : 'smile' }));
        if (t > t2017 - .1) label(0, -4.45, -2.2, t2017, '2017 · OXFORD', .4, '#ffe14d');
        if (t > tKnSt - .1) label(0, -3.95, -2.2, tKnSt, 'C-14-DATIERUNG', .3, '#ffffff');
        if (t > tViertes - .1) { stampText(0, -3.35, -2.15, tViertes, '4. JAHRHUNDERT!', .4, '#8aff9a'); sparkle(.3, -.9, -2.15, tViertes, .8, 8); } } },
    // 6a in Myra only an empty tomb remains
    { s: bz.s, e: tMann - .3, light: () => ({ night: .45 }), cam: C(bz.s, tMann, -11.2, -10.2, -2),
      draw: t => { bgPass({ crypt: true, wall: '#a09080', wall2: '#857565' }); sarcophagus(.4, -2.45, .85, .6, { empty: true, cracks: true });
        person(monk({ x: -1.2, z: -2.62, face: 1, pose: 'idle', expr: 'neutral' }));
        if (t > bz.s + .1) label(0, -4.45, -2.2, bz.s + .1, 'MYRA HEUTE', .44, '#ffffff');
        if (t > tLeer - .1) stampText(0, -3.85, -2.15, tLeer, 'LEERES GRAB', .44); } },
    // 6b the man who secretly brought gifts – was secretly taken himself
    { s: tMann - .3, e: tAlso - .05, light: () => ({ night: .6 }), cam: C(tMann, tAlso, -11, -9.8, 2),
      draw: t => { bgPass({ street: true }); const k = ramp(t, tSelbst - .3, .6);
        if (k < 1) person(nikolaus({ x: lerp(-1.2, -1.0, k), z: -2.6, face: 1, pose: 'hold', item: 'goldbag', walk: t * 5, expr: 'grin' }));
        if (k > 0) carryBox(t, lerp(-2.2, .3, ramp(t, tSelbst - .3, 2)), -2.62, 'NIKOLAUS', 9);
        if (t > tGesch2 - .1 && t < tSelbst) label(0, -4.45, -2.2, tGesch2, 'BRACHTE HEIMLICH GESCHENKE', .24, '#ffe14d');
        if (t > tMitg2 - .1) stampText(0, -4.2, -2.15, tMitg2, 'SELBST MITGENOMMEN!', .34); } },
    // 6c so: put your boots out – but hold on tight
    { s: tAlso - .05, e: bz.e, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tAlso, x: 0, y: -1.5, z: -11, hy: 250, roll: 2 }, { t: tFest, x: 0, y: -1.6, z: -9.9, hy: 245, roll: 3 }, { t: bz.e, x: 0, y: -1.6, z: -9.6, hy: 245, roll: 3.5 }]),
      draw: t => { home(); boots(.8, -2.4, 1, true);
        person(kid({ x: -.6, z: -2.6, face: 1, pose: t > tAber ? 'hold2' : 'point', item: t > tAber ? 'boot' : null, expr: 'grin' }));
        person(lady({ x: -1.6, z: -2.68, face: 1, pose: t > tFest ? 'cheer' : 'idle', expr: 'grin' }));
        if (t > tStief - .1) label(0, -4.55, -2.2, tStief, 'STIEFEL RAUSSTELLEN …', .3, '#ffffff');
        if (t > tFest - .1) { stampText(0, -3.7, -2.15, tFest, 'GUT FESTHALTEN!', .38, '#8aff9a'); sparkle(-.4, -1.3, -2.15, tFest, .9, 8); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
