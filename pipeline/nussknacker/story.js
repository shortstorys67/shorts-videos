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
// Der Nussknacker – bei der Premiere durchgefallen, heute bezahlt er die Miete
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tchai') { // grey hair + full grey beard
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#b8b4ae', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, hy + .18 * HH); X.quadraticCurveTo(-.3 * hw, hy + .72 * HH, .07 * hw, hy + .74 * HH); X.quadraticCurveTo(.42 * hw, hy + .7 * HH, .44 * hw, hy + .18 * HH);
    X.quadraticCurveTo(.3 * hw, hy + .34 * HH, .07 * hw, hy + .36 * HH); X.quadraticCurveTo(-.2 * hw, hy + .34 * HH, -.36 * hw, hy + .18 * HH); X.closePath(); X.fillStyle = col('#c4c0ba', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'wild') { X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .38 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#2a1c18', 0, 0); X.fill(); X.stroke();
    for (const [dx, dy] of [[-.45, .05], [-.2, -.12], [.1, -.15], [.38, -.05], [.52, .15]]) { ell(dx * hw, top + dy * HH, .13 * hw, .12 * HH); X.fillStyle = col('#2a1c18', 0, 0); X.fill(); }
    X.restore(); return; }
  if (t === 'bun') { ell(0, top + .1 * HH, .44 * hw, .22 * HH); X.fillStyle = col(f === 2 ? '#e0b060' : '#6a3e26', 0, 0); X.fill(); ell(0, top - .1 * HH, .17 * hw, .14 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'ballet') { ell(0, top + .12 * HH, .44 * hw, .2 * HH); X.fillStyle = col('#e0b060', 0, 0); X.fill(); X.stroke(); ell(0, top - .1 * HH, .18 * hw, .15 * HH); X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) { ell((-.3 + i * .15) * hw, top + .02 * HH - Math.sin(i / 4 * PI) * .06 * HH, .05 * hw, .05 * hw); X.fillStyle = '#ffffff'; X.fill(); } X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .25, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); return; }
  if (t === 'letter') { rect(r[0] - .12, r[1] - .3, .26, .32); X.fillStyle = '#f6efdc'; X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(r[0] - .08, r[1] - .24 + i * .06); X.lineTo(r[0] + .1, r[1] - .24 + i * .06); X.lineWidth = .012; X.stroke(); } return; }
  if (t === 'baton') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .1, r[1] - .45); X.strokeStyle = '#ffffff'; X.lineWidth = .03; X.stroke(); return; }
  if (t === 'coins') { for (let i = 0; i < 4; i++) { ell(r[0], r[1] - .04 - i * .05, .1, .035); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); } return; }
  return _item(t, hands, h, p);
};
const tchai = (o) => Object.assign({ c: '#2a2a3a', hat: 'tchai', belt: null, shoe: '#1e1a20', seed: 21, h: 1.78, expr: 'smile', must: '#9a968e' }, o);
const hoff = (o) => Object.assign({ c: '#3a2e46', hat: 'wild', belt: null, shoe: '#1e1a20', seed: 22, h: 1.6, expr: 'grin' }, o);
const director = (o) => Object.assign({ c: '#2e4a3a', hat: 'tophat', belt: '#c8a040', shoe: '#1e1a20', seed: 23, h: 1.8, expr: 'smile', must: '#3a2a20' }, o);
const critic = (o) => Object.assign({ c: '#3a3a44', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 24, h: 1.74, expr: 'neutral' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.62, expr: 'smile' }, o);
const fan = (o) => Object.assign({ c: '#3a5a7a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 26, h: 1.7, expr: 'grin' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#d2506a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
function ballerina(o) { const p = Object.assign({ c: '#f0a6c0', hat: 'ballet', belt: null, shoe: '#f0a6c0', seed: 28, h: 1.6, expr: 'smile', pose: 'up' }, o);
  person(p); const h = p.h, hip = -1.4 * h / 3.5; setLayer(p.z, 0); X.save(); X.translate(p.x, (p.y || 0) + (p.jump || 0));
  for (let i = 0; i < 3; i++) { ell(0, hip + .02 - i * .03, .42 - i * .07, .09); X.fillStyle = col(['#ffd6e4', '#ffe4ee', '#fff0f6'][i], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); }
  X.restore(); }

// ---------- props ----------
function nutShape(x, y, s, o = {}) { // wooden nutcracker, feet at y, height ~2.1*s
  X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s; X.lineJoin = 'round';
  const jaw = o.jaw || 0;
  rect(-.32, -.08, .64, .08); X.fillStyle = col('#2a2a32', 0, 0); X.fill(); X.stroke();                  // base
  for (const sx of [-1, 1]) { rect(sx * .17 - .1, -.62, .2, .56); X.fillStyle = col('#f2f2ea', 0, 0); X.fill(); X.stroke(); rect(sx * .17 - .11, -.26, .22, .2); X.fillStyle = col('#1e1a20', 0, 0); X.fill(); X.stroke(); }
  rect(-.34, -1.25, .68, .66); X.fillStyle = col(o.coat || '#c8282e', 0, 0); X.fill(); X.stroke();       // coat
  rect(-.34, -.72, .68, .08); X.fillStyle = col('#1e1a20', 0, 0); X.fill(); ell(0, -.68, .06, .05); X.fillStyle = '#f0c030'; X.fill();
  for (let i = 0; i < 3; i++) { ell(0, -1.15 + i * .14, .035, .035); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); }
  for (const sx of [-1, 1]) { X.save(); X.translate(sx * .38, -1.2); X.rotate(sx * (o.arm || .15)); rect(-.08, 0, .16, .5); X.fillStyle = col(o.coat || '#c8282e', 0, 0); X.fill(); X.stroke(); ell(0, .55, .08, .07); X.fillStyle = '#f6e6cc'; X.fill(); X.stroke(); X.restore(); }
  // head
  rect(-.3, -1.85, .6, .6); X.fillStyle = col('#f6dcc0', 0, 0); X.fill(); X.stroke();
  for (const sx of [-1, 1]) { ell(sx * .13, -1.66, .065, .075); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); ell(sx * .13 + .015, -1.65, .03, .035); X.fillStyle = PLUM; X.fill();
    X.beginPath(); X.moveTo(sx * .22, -1.8); X.lineTo(sx * .05, -1.75); X.lineWidth = .05; X.stroke(); X.lineWidth = 3.4 / S / s; }
  ell(0, -1.55, .06, .05); X.fillStyle = col('#e89a8a', 0, 0); X.fill(); X.stroke();
  // mouth with teeth + jaw drop
  rect(-.18, -1.47, .36, .1 + jaw * .12); X.fillStyle = '#3a0e18'; X.fill(); X.stroke();
  for (let i = 0; i < 5; i++) { rect(-.16 + i * .065, -1.47, .05, .05); X.fillStyle = '#ffffff'; X.fill(); }
  // beard
  X.beginPath(); X.moveTo(-.32, -1.5); X.quadraticCurveTo(-.3, -1.05 + jaw * .12, 0, -1.0 + jaw * .12); X.quadraticCurveTo(.3, -1.05 + jaw * .12, .32, -1.5); X.lineTo(.2, -1.38 + jaw * .12); X.lineTo(-.2, -1.38 + jaw * .12); X.closePath(); X.fillStyle = col('#f6f6f6', 0, 0); X.fill(); X.stroke();
  // tall hat
  rect(-.32, -2.45, .64, .62); X.fillStyle = col('#1e1a26', 0, 0); X.fill(); X.stroke();
  rect(-.32, -1.98, .64, .1); X.fillStyle = '#f0c030'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(0, -2.42); X.lineTo(-.06, -2.62); X.lineTo(0, -2.75); X.lineTo(.06, -2.62); X.closePath(); X.fillStyle = '#e04a3a'; X.fill(); X.stroke();
  if (o.sword) { X.beginPath(); X.moveTo(.45, -.7); X.lineTo(.95, -1.6); X.strokeStyle = '#d8dce6'; X.lineWidth = .06; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke(); rect(.38, -.76, .16, .06); X.fillStyle = '#f0c030'; X.fill(); }
  X.restore(); }
function nut(x, z, s, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); ell(x + .05, 0, .4 * s, .06); X.fillStyle = 'rgba(25,20,45,.35)'; X.fill();
  X.save(); X.translate(x, (o.y || 0) + (o.hop ? -Math.abs(Math.sin(T * 6)) * .12 : 0)); X.scale(k * (o.face || 1), k); X.rotate(Math.sin(T * 2.2 + x * 3) * (o.wob ?? .04)); nutShape(0, 0, s, o); X.restore(); }
function mouseHead(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot);
  for (const sx of [-1, 1]) { ell(sx * r * .75, -r * .7, r * .5, r * .5); X.fillStyle = col('#8a8494', 0, 0); X.fill(); X.stroke(); ell(sx * r * .75, -r * .7, r * .28, r * .28); X.fillStyle = col('#e8a0b0', 0, 0); X.fill(); }
  ell(0, 0, r, r * .85); X.fillStyle = col('#9a94a4', 0, 0); X.fill(); X.stroke();
  ell(r * .85, r * .15, r * .18, r * .15); X.fillStyle = '#e86a8a'; X.fill(); X.stroke();
  for (const sx of [-1, 1]) { ell(r * .2 + sx * r * .28, -r * .1, r * .11, r * .14); X.fillStyle = '#ff3a3a'; X.fill(); }
  X.beginPath(); X.moveTo(-r * .45, -r * .8); X.lineTo(-r * .45, -r * 1.25); X.lineTo(-r * .2, -r * 1.0); X.lineTo(0, -r * 1.35); X.lineTo(r * .2, -r * 1.0); X.lineTo(r * .45, -r * 1.25); X.lineTo(r * .45, -r * .8); X.closePath(); X.fillStyle = '#f0c030'; X.fill(); X.stroke();
  X.restore(); }
function mouseKing(x, z, s, k = 1, face = -1) { if (k <= 0) return; setLayer(z, 0); ell(x, 0, .5 * s, .07); X.fillStyle = 'rgba(25,20,45,.35)'; X.fill();
  X.save(); X.translate(x, 0); X.scale(s * k * face, s * k); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.4, -.2); X.quadraticCurveTo(-1.1, -.1, -1.0, -.6); X.strokeStyle = col('#e8a0b0', 0, 0); X.lineWidth = .06; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s;
  X.beginPath(); X.moveTo(-.45, 0); X.quadraticCurveTo(-.55, -.9, 0, -1.15); X.quadraticCurveTo(.55, -.9, .45, 0); X.closePath(); X.fillStyle = col('#7a7484', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.5, -.95); X.quadraticCurveTo(-.75, -.4, -.6, 0); X.lineTo(.6, 0); X.quadraticCurveTo(.75, -.4, .5, -.95); X.closePath(); X.fillStyle = col('#8a1e3a', 0, 0); X.fill(); X.stroke(); // cape
  X.beginPath(); X.moveTo(.3, -.7); X.lineTo(.95, -1.3); X.strokeStyle = '#d8dce6'; X.lineWidth = .05; X.stroke();
  const P = [[0, -1.75], [-.42, -1.55], [.42, -1.55], [-.7, -1.2], [.7, -1.2], [-.22, -1.3], [.22, -1.3]];
  P.forEach(([hx2, hy2], i) => mouseHead(hx2, hy2 + Math.sin(T * 5 + i) * .03, .2, Math.sin(T * 3 + i * 1.7) * .15));
  X.restore(); }
function celestaInst(x, z, s, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s;
  rect(-.75, -1.35, 1.5, .85); X.fillStyle = col('#6a3a22', 0, 0); X.fill(); X.stroke();
  rect(-.6, -1.25, 1.2, .6); X.fillStyle = col('#8a5232', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { ell(-.42 + i * .28, -.95, .09, .16); X.strokeStyle = '#f0c030'; X.lineWidth = .03; X.stroke(); } X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s;
  rect(-.8, -.55, 1.6, .14); X.fillStyle = '#f6f2e8'; X.fill(); X.stroke(); for (let i = 0; i < 12; i++) { rect(-.74 + i * .13, -.55, .06, .08); X.fillStyle = '#1a1416'; X.fill(); }
  for (const lx of [-.65, .65]) { rect(lx - .05, -.41, .1, .41); X.fillStyle = col('#6a3a22', 0, 0); X.fill(); X.stroke(); }
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; X.fillText('CELESTA', 0, -1.4); X.textAlign = 'left';
  if (o.cover > 0) { X.globalAlpha = 1; X.beginPath(); const c = o.cover; X.moveTo(-.9, -1.45 - (1 - c) * 1.5); X.quadraticCurveTo(0, -1.65 - (1 - c) * 1.5, .9, -1.45 - (1 - c) * 1.5); X.lineTo(.95, -.05 * c - (1 - c) * 1.2); X.quadraticCurveTo(0, .02 * c - (1 - c) * 1.2, -.95, -.05 * c - (1 - c) * 1.2); X.closePath(); X.fillStyle = col('#4a5a8a', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(-.6 + i * .4, -1.5 - (1 - c) * 1.5); X.lineTo(-.65 + i * .43, -.1 - (1 - c) * 1.2); X.strokeStyle = col('#3a4a78', 0, 0); X.lineWidth = .03; X.stroke(); } }
  X.restore(); }
function bell(x, y, z, s, t0, i = 0) { if (T < t0) return; const u = T - t0, k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0); X.save(); X.translate(x + Math.sin(T * 2 + i) * .1, y - u * .12); X.rotate(Math.sin(T * 6 + i) * .3); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.2, 0); X.quadraticCurveTo(-.18, -.35, 0, -.38); X.quadraticCurveTo(.18, -.35, .2, 0); X.closePath(); X.fillStyle = 'rgba(200,235,255,.85)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(0, .03, .05, .05); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.restore(); }
function bells(x, y, z, t0, n = 5, spread = 1.6, s = .8) { for (let i = 0; i < n; i++) bell(x + (rnd(i * 3 + 2) - .5) * spread, y - rnd(i * 5 + 1) * 1.1, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .1, i); }
function crate(x, z, s, txt, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k);
  rect(-.5, -.8, 1, .8); X.fillStyle = col('#c8a06a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.beginPath(); X.moveTo(-.5, -.8); X.lineTo(.5, 0); X.moveTo(.5, -.8); X.lineTo(-.5, 0); X.strokeStyle = col('#a07a4a', 0, 0); X.lineWidth = .05; X.stroke();
  rect(-.36, -.55, .72, .26); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(txt, 0, -.36); X.textAlign = 'left'; X.restore(); }
function zzz(x, y, z, t0, s = 1) { if (T < t0) return; setLayer(z, 0); X.font = `800 ${.32 * s}px Poppins`; X.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const u = ((T - t0) * .6 + i / 3) % 1; X.globalAlpha = Math.sin(u * PI); X.lineWidth = .06 * s; X.strokeStyle = PLUM; X.strokeText('z', x + u * .5 * s, y - u * .8 * s); X.fillStyle = '#bfe8ff'; X.fillText('z', x + u * .5 * s, y - u * .8 * s); }
  X.globalAlpha = 1; X.textAlign = 'left'; }
function tvSet(x, z, s, on = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S / s;
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .4, -.5); X.lineTo(sx * .55, 0); X.lineWidth = .05; X.stroke(); } X.lineWidth = 3.4 / S / s;
  rect(-.8, -1.6, 1.6, 1.15); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.stroke();
  rect(-.66, -1.48, 1.0, .9); X.fillStyle = on ? '#bcd6e6' : '#2a3036'; X.fill(); X.stroke();
  if (on) { X.save(); X.beginPath(); X.rect(-.66, -1.48, 1.0, .9); X.clip(); X.fillStyle = 'rgba(40,60,80,.35)'; X.fillRect(-.66, -.75, 1, .2); nutShape(-.38, -.62, .3, { jaw: Math.abs(Math.sin(T * 5)) });
      X.save(); X.translate(-.02, -.62); const k = .34; X.scale(k, k); ell(0, -1.5, .22, .26); X.fillStyle = '#fdf8f3'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, -1.25); X.lineTo(0, -.55); X.moveTo(0, -1.15); X.lineTo(-.45, -1.6 - Math.sin(T * 4) * .2); X.moveTo(0, -1.15); X.lineTo(.45, -1.6 + Math.sin(T * 4) * .2); X.moveTo(0, -.55); X.lineTo(-.25, 0); X.moveTo(0, -.55); X.lineTo(.35, -.3); X.lineWidth = .08; X.stroke(); ell(0, -.6, .4, .1); X.fillStyle = '#ffd6e4'; X.fill(); X.stroke(); X.restore();
      for (let i = 0; i < 30; i++) { X.fillStyle = `rgba(255,255,255,${.15 * rnd(i + Math.floor(T * 12))})`; X.fillRect(-.66 + rnd(i * 3 + Math.floor(T * 12)) * 1.0, -1.48 + rnd(i * 5) * .9, .02, .01); } X.restore(); }
  for (let i = 0; i < 2; i++) { ell(.55, -1.3 + i * .3, .07, .07); X.fillStyle = col('#c8a06a', 0, 0); X.fill(); X.stroke(); }
  X.restore(); }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function note(x, y, z, s, t0, i = 0) { if (T < t0) return; const u = T - t0, k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0);
  X.save(); X.translate(x + Math.sin(T * 2 + i) * .08, y - (u * .15) % 1); X.scale(s * k, s * k); X.rotate(Math.sin(T * 1.6 + i) * .2);
  ell(0, 0, .16, .12, -.4); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.13, -.04); X.lineTo(.13, -.62); X.quadraticCurveTo(.3, -.5, .34, -.3); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.restore(); }
function notes(x, y, z, t0, n = 5, spread = 1.6, s = .7) { for (let i = 0; i < n; i++) note(x + (rnd(i * 3 + 1) - .5) * spread, y - rnd(i * 5) * 1.2, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .12, i); }
function candle(x, y, z, s, lit = 1) { setLayer(z, 0); rect(x - .04 * s, y - .3 * s, .08 * s, .3 * s); X.fillStyle = '#f6efdc'; X.fill(); ink(2, PLUM);
  if (lit > 0) { ell(x, y - .38 * s, .04 * s * lit, (.08 * s + Math.sin(T * 12) * .01) * lit); X.fillStyle = '#ffc040'; X.fill(); lightPool(x, y - .38 * s, z, .9 * s, '255,190,90', .35 * lit); }
  else { const u = (T * .5) % 1; ell(x + Math.sin(u * 6) * .04, y - .45 * s - u * .5, .04 + u * .06, .04 + u * .06); X.fillStyle = `rgba(200,200,210,${.6 * (1 - u)})`; X.fill(); } }
function xtree(x, z, s) { pine(z, x, s); setLayer(z, 0); for (let i = 0; i < 10; i++) { const yy = -1.1 * s - rnd(i * 3) * 3.2 * s, ww = (1.3 - (-yy / s - 1) * .3) * s; ell(x + (rnd(i * 5) - .5) * ww, yy, .07 * s, .07 * s); X.fillStyle = ['#e04a3a', '#f0c030', '#4a8ae0'][i % 3]; X.fill(); ink(1.6, PLUM); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? .1 * s : .25 * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * r, -4.75 * s + Math.sin(a) * r); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM); }
function letterCard(x, y, z, s, k, lines) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(.06); X.scale(s * k, s * k);
  rect(-.8, -.5, 1.6, 1.0); X.fillStyle = '#f6efdc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.font = 'italic 800 .15px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a5a'; lines.forEach((l, i) => X.fillText(l, 0, -.2 + i * .22)); X.textAlign = 'left'; X.restore(); }
function tag(x, y, z, t0, txt, size = .3, fill = '#ffe14d') { label(x, y, z, t0, txt, size, fill); }

// ---------- worlds ----------
function stage(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a0f18'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.back || '#2a3a5a'); X.fill();
  for (let i = 0; i < 40; i++) { ell(-8 + rnd(i * 3) * 16, -3 - rnd(i * 7) * 9, .05, .05); X.fillStyle = `rgba(255,250,220,${.4 + .5 * Math.abs(Math.sin(T * 2 + i))})`; X.fill(); }
  for (let i = 0; i < 8; i++) tree2(8.5, -9 + i * 2.6, 1.4 + rnd(i) * .5, '#1e3a3a');
  if (o.tree) xtree(0, 8.4, 1.5);
  floorBoards('#7a4e2e', '#5a3820');
  for (const s of [-1, 1]) { setLayer(-.5, 0); X.beginPath(); const x0 = s * 6.5; X.moveTo(x0, -12); for (let i = 0; i <= 8; i++) X.lineTo(s * (2.5 + Math.sin(i * 1.3) * .2 + i * .02), -12 + i * 1.5); X.lineTo(x0, 1); X.closePath(); X.fillStyle = col('#a8202e'); X.fill(); ink(4, PLUM);
    for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(s * (3 + i * .7), -11); X.lineTo(s * (3 + i * .7), .5); X.strokeStyle = col('#7a1424'); lw(5); X.stroke(); } }
  setLayer(-.5, 0); rect(-8, -12, 16, 1.8); X.fillStyle = col('#a8202e'); X.fill(); ink(4, PLUM); X.beginPath(); for (let i = 0; i <= 16; i++) X.lineTo(-8 + i, -10.2 + (i % 2) * .4); X.strokeStyle = '#f0c030'; lw(5); X.stroke();
}
function tree2(z, x, s, c) { setLayer(z); rect(x - .12 * s, -1 * s, .24 * s, 1 * s); X.fillStyle = col('#3a2a1e'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.4 - k * .65) * s, yb = -.7 * s - k * 1.1 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 1.9 * s); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(c); X.fill(); ink(2, PLUM); } }
function theaterHall(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a1420'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#5a1e2a'); X.fill();
  for (const px of [-4.6, 4.6]) { rect(px - .35, -16, .7, 16); fillInk(col('#c89a4a'), 3, PLUM); }
  for (let i = 0; i < 7; i++) { ell(-3.6 + i * 1.2, -7.5, .25, .25); X.fillStyle = '#ffd27a'; X.fill(); lightPool(-3.6 + i * 1.2, -7.5, 9, 1.4, '255,200,110', .3); }
  // balconies with tiny crowd
  for (const by of [-3.2, -5.4]) { setLayer(8.5, 0); rect(-6, by, 12, .5); fillInk(col('#8a2a34'), 3, PLUM); for (let i = 0; i < 18; i++) { ell(-5.5 + i * .65, by - .18, .16, .2); X.fillStyle = col(['#f2e6d8', '#e8d6c4'][i % 2]); X.fill(); ink(1.6, PLUM); } }
  floorBoards('#6a2a34', '#4a1e26'); }
function seats(z, n = 9, x0 = -2.4) { setLayer(z, 0); for (let i = 0; i < n; i++) { const x = x0 + i * .6; rect(x - .26, -.9, .52, .5); fillInk(col('#a8202e', 0, 0), 2.4, PLUM); rect(x - .28, -.45, .56, .45); fillInk(col('#8a1a26', 0, 0), 2.4, PLUM); } }
function writing(o = {}) { parlor(o); }
function nyc() { sky(); ridge(1800, '#56658a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#cfd8e6');
  setLayer(60); const cols = ['#5a6a8a', '#7a7a92', '#4a5a7a', '#8a8aa0', '#6a7a9a'];
  for (let i = 0; i < 12; i++) { const x = -30 + i * 5.4, h = 12 + rnd(i * 2) * 16, w = 4.2;
    rect(x - w / 2, -h, w, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    if (i % 4 === 1) { X.beginPath(); X.moveTo(x - 1, -h); X.lineTo(x, -h - 4); X.lineTo(x + 1, -h); X.closePath(); fillInk(col('#c8ccd8'), 2.4, PLUM); }
    for (let r = 0; r < Math.floor(h / 1.6) - 1; r++) for (let c = 0; c < 3; c++) { rect(x - 1.6 + c * 1.2, -h + 1 + r * 1.6, .7, .8); X.fillStyle = col(rnd(i * 31 + r * 7 + c) > .5 ? '#ffe09a' : '#3a4466'); X.fill(); } }
  lawn(30, '#dfe6ef'); lawn(6, '#e9eef4', -40, 40); }
function sf() { sky(); ridge(1800, '#6a8a7a', -80, 90, 0.002, 2.3, .3); lawn(600, '#a8c0a0');
  setLayer(50); const cols = ['#f0c8a0', '#a8d0e0', '#f0b0b8', '#e8e0a0', '#c0e0b0'];
  for (let i = 0; i < 10; i++) { const x = -24 + i * 5, base = -i * .9 + 4, h = 6;
    rect(x - 2.3, base - h, 4.6, h + 8); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 2.6, base - h); X.lineTo(x, base - h - 2.4); X.lineTo(x + 2.6, base - h); X.closePath(); fillInk(col('#7a5a6a'), 2.4, PLUM);
    for (const wx of [-1.2, 1.2]) { rect(x + wx - .6, base - h + 1.4, 1.2, 1.6); X.fillStyle = col('#ffffff'); X.fill(); ink(2.4, PLUM); } }
  lawn(30, '#c8d4b8'); lawn(6, '#d8dcc8', -40, 40); }
function farWorld(o = {}) { if (o.stage) return stage(o); if (o.hall) return theaterHall(o); if (o.parlor) return parlor(o); if (o.street) return street(); if (o.nyc) return nyc(); if (o.sf) return sf(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bf = B('hoff'), bw = B('why'), bs = B('secret'), bp = B('premiere'), bd = B('died'), br = B('rescue'), bz = B('payoff');
  const tWB = w('Weihnachtsballett'), tPrem = w('Premiere'), tDurch = w('durchgefallen'), tHeute = w('Heute'), tKomp = w('Ballett-Kompanien'), tRech = w('Rechnungen'),
    t1816 = w('1816'), tBerl = w('Berliner'), tHoff = w('Hoffmann'), tDuest = w('düsteres'), tEin = w('Ein', bf.s), tNuss = w('Nussknacker'), tKaempft = w('kämpft'), tMK = w('Mäusekönig'), tSieben = w('sieben'), tKoepf = w('Köpfen'),
    tWeiss = w('Weißt'), tMusik = w('Musik'), tZar = w('Zarentheater'), tRuss = w('Russland'), tTsch = w('Tschaikowsky'), tBall = w('Ballett', bw.s), tParis = w('Paris'), tInst = w('Instrument'), tCel = w('Celesta'), tGlock = w('Glöckchen'), tGlas = w('Glas'),
    tGeh = w('Geheimnis'), tVerl = w('Verleger'), tNiem = w('Niemand'), tKlang = w('Klang'), tKein = w('Kein'), tKompo = w('Komponist'), tZuvor = w('zuvorkommen'),
    tDez = w('Dezember'), t1892 = w('1892'), tPrem2 = w('Premiere', bp.s), tSankt = w('Sankt'), tDann = w('dann'), tPubl = w('Publikum'), tLangw = w('langweilt'), tKrit = w('Kritiker'), tSchw = w('schwerfällig'), tHolz = w('hölzern'),
    tTsch2 = w('Tschaikowsky', bd.s), tStirbt = w('stirbt'), tNov = w('November'), tJahr = w('Jahr', bd.s), tErf = w('Erfolg'), tNie = w('nie'),
    t1944 = w('1944'), tSF = w('San'), tAmer = w('Amerika'), t1954 = w('1954'), tNY = w('New'), tFern = w('Fernsehen'), tNuss2 = w('Nussknacker', br.s), tRit = w('Weihnachts-Ritual'),
    tHeute2 = w('Heute', bz.s), tHaelf = w('Hälfte'), tTick = w('Ticket-Einnahmen'), tJahr2 = w('Jahr', bz.s), tStueck = w('Stück'), tGel = w('gelangweilt'), tBez = w('bezahlt', bz.s), tMiete = w('Miete');
  KICKS = [{ t: tWB, a: 6 }, { t: tDurch, a: 12 }, { t: tRech, a: 8 }, { t: t1816, a: 7 }, { t: tNuss, a: 7 }, { t: tMK, a: 10 }, { t: tKoepf, a: 8 }, { t: tTsch, a: 6 }, { t: tCel, a: 9 }, { t: tGeh, a: 9 },
    { t: tNiem, a: 7 }, { t: tZuvor, a: 6 }, { t: t1892, a: 7 }, { t: tDann, a: 8 }, { t: tLangw, a: 9 }, { t: tHolz, a: 11 }, { t: tNie, a: 10 }, { t: t1944, a: 7 }, { t: t1954, a: 7 }, { t: tFern, a: 7 }, { t: tRit, a: 8 },
    { t: tHaelf, a: 10 }, { t: tGel, a: 7 }, { t: tMiete, a: 13 }];
  TREMORS = [{ a: tMK - .2, b: tKoepf + .9, amp: 2.4 }, { a: tDann - .2, b: tLangw + .4, amp: 1.2 }, { a: tNie - .3, b: tNie + 1.0, amp: 1.6 }];
  DANGER = [tDurch, tMK, tHolz, tNie];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const study = () => { bgPass({ parlor: true, wall: '#4a4a62', wall2: '#3e3e54' }); warmGlow(.3); };
  const studio = () => { bgPass({ parlor: true, wall: '#6a5a7a', wall2: '#5a4c6a' }); warmGlow(.3); };
  SHOTS = [
    // 0a hook: Christmas ballet on stage – flop
    { s: 0, e: tHeute - .05, light: () => ({ gold: .2 }), cam: C(0, tHeute, -11.4, -10, -2),
      draw: t => { bgPass({ stage: true, tree: true }); lightPool(0, -1.5, -2.5, 2.6, '255,230,160', .3);
        ballerina({ x: -.7, z: -2.6, face: 1, pose: t > tDurch ? 'shock' : 'up', expr: t > tDurch ? 'shock' : 'smile', jump: t < tDurch ? -Math.abs(Math.sin(T * 4)) * .15 : 0 });
        nut(.75, -2.6, .62, 1, { face: -1, jaw: t > tDurch ? .8 : Math.abs(Math.sin(T * 5)) * .5, hop: t < tDurch });
        if (t > tWB - .1) label(0, -4.45, -2.2, tWB, 'DER NUSSKNACKER', .38, '#ffe14d');
        if (t > tPrem - .1) label(0, -3.95, -2.2, tPrem, 'PREMIERE', .3, '#ffffff');
        if (t > tDurch - .1) { stampText(0, -3.0, -2.15, tDurch, 'DURCHGEFALLEN!', .34); qmarks(-.7, -2.25, -2.2, tDurch + .2, 3, .35); } } },
    // 0b today it pays the bills
    { s: tHeute - .05, e: bf.s, light: () => ({ gold: .4 }), cam: C(tHeute, bf.s, -10.6, -9.8, 2.5),
      draw: t => { bgPass({ hall: true }); warmGlow(.3);
        ballerina({ x: -.65, z: -2.62, face: 1, pose: 'cheer', expr: 'grin' });
        nut(.7, -2.6, .62, 1, { face: -1, jaw: Math.abs(Math.sin(T * 6)) * .8, arm: 2.6, hop: true });
        coinRain(tKomp - .2, -2.45, 26, 0, 3.2);
        if (t > tHeute - .1) label(0, -4.45, -2.2, tHeute, 'HEUTE', .44, '#ffe14d');
        if (t > tRech - .1) { stampText(0, -3.85, -2.15, tRech, 'RECHNUNGEN BEZAHLT', .28, '#8aff9a'); sparkle(0, -2.2, -2.15, tRech, .8, 8); } } },
    // 1a 1816 Berlin: Hoffmann writes a dark fairy tale
    { s: bf.s, e: tEin - .05, light: () => ({ night: .55 }), cam: C(bf.s, tEin, -11.3, -10, -2),
      draw: t => { study(); table(.25, -2.4, 2.0, '#5a3820'); candle(.85, -.82, -2.39, 1);
        person(hoff({ x: -.75, z: -2.62, face: 1, pose: 'hold', item: 'quill', expr: t > tDuest ? 'grin' : 'smile' }));
        book(.15, -1.05, -2.35, .5, eob((t - tHoff + .2) / .35), 'NUSSKNACKER|UND|MAUSEKÖNIG');
        label(0, -4.45, -2.2, t1816, 'BERLIN 1816', .5, '#ffe14d');
        if (t > tHoff - .1) label(0, -3.95, -2.2, tHoff, 'E.T.A. HOFFMANN', .32, '#ffffff');
        if (t > tDuest - .1) { label(.2, -3.2, -2.2, tDuest, 'DÜSTER!', .34, '#c8a0ff'); } } },
    // 1b nutcracker vs seven-headed mouse king
    { s: tEin - .05, e: bw.s, light: () => ({ night: .65 }), cam: C(tEin, bw.s, -11, -9.6, 3),
      draw: t => { bgPass({ parlor: true, wall: '#3a3a5a', wall2: '#30304c' }); lightPool(0, -1.5, -2.5, 2.4, '170,190,255', .25);
        nut(lerp(-1.6, -.85, ramp(t, tNuss - .3, .6)), -2.6, .62, 1, { face: 1, sword: true, jaw: t > tKaempft ? Math.abs(Math.sin(T * 8)) : 0, arm: .5, hop: t > tKaempft });
        if (t > tMK - .3) mouseKing(.85, -2.6, .8, eob((t - tMK + .3) / .4), -1);
        if (t > tKaempft - .1) { setLayer(-2.4, 0); for (let i = 0; i < 6; i++) { const a = T * 9 + i; ell(0 + Math.cos(a) * .25, -1.5 + Math.sin(a) * .25, .03, .03); X.fillStyle = '#ffe14d'; X.fill(); } }
        if (t > tNuss - .1) label(-.85, -3.4, -2.2, tNuss, 'NUSSKNACKER', .26, '#ffffff');
        if (t > tMK - .1) label(.6, -3.85, -2.2, tMK, 'MÄUSEKÖNIG', .36, '#ff9a9a');
        if (t > tSieben - .1) stampText(0, -4.45, -2.15, tSieben, '7 KÖPFE!', .4); } },
    // 2a why – kid with nutcracker toy
    { s: bw.s, e: tZar - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tZar, -10.6, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.35); xtree(1.25, -2.3, .55);
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); nut(.1, -2.55, .45, 1, { face: -1 });
        qmarks(.1, -1.75, -2.2, tWeiss, 3, .4);
        if (t > tMusik - .1) { label(0, -4.45, -2.2, tMusik, 'WIE WURDE DARAUS MUSIK?', .3, '#ffe14d'); notes(.1, -2.6, -2.2, tMusik, 4, 1.4, .5); } } },
    // 2b imperial theatre commissions Tchaikovsky
    { s: tZar - .05, e: tParis - .05, light: () => ({ gold: .25 }), cam: C(tZar, tParis, -11.4, -10.2, -2),
      draw: t => { bgPass({ hall: true, wall: '#2e4a3a' });
        person(director({ x: -.8, z: -2.62, face: 1, pose: t > tBall - .2 ? 'point' : 'hold', item: t > tBall - .2 ? null : 'letter' }));
        person(tchai({ x: .8, z: -2.6, face: -1, pose: t > tBall ? 'hold' : 'idle', item: t > tBall ? 'letter' : null, expr: t > tBall ? 'grin' : 'smile' }));
        if (t > tZar - .1) { crown(0, -4.75, -2.2, .7, eob((t - tZar + .1) / .3)); label(0, -4.25, -2.2, tZar, 'ZARENTHEATER', .38, '#ffe14d'); }
        if (t > tTsch - .1) label(.8, -2.6, -2.15, tTsch, 'TSCHAIKOWSKY', .24, '#ffffff');
        if (t > tBall - .1) bubbleText(-.75, -2.65, -2.15, tBall, 'EIN BALLETT!', .7); } },
    // 2c celesta from Paris – sounds like glass bells
    { s: tParis - .05, e: bs.s, light: () => ({ gold: .35 }), cam: C(tParis, bs.s, -11.2, -9.9, 2),
      draw: t => { studio(); const arr = ramp(t, tParis - .1, .8);
        if (t < tInst) crate(lerp(2.6, .6, arr), -2.55, .85, 'PARIS');
        else { celestaInst(.6, -2.55, .85); puff(.6, -2.5, tInst - .05, .35, -.4); }
        person(tchai({ x: -.85, z: -2.62, face: 1, pose: t > tGlock ? 'cheer' : (t > tInst ? 'point' : 'idle'), expr: t > tInst ? 'grin' : 'smile' }));
        if (t > tParis - .1) label(0, -4.45, -2.2, tParis, 'AUS PARIS', .44, '#ffe14d');
        if (t > tCel - .1) { label(0, -3.95, -2.2, tCel, 'DIE CELESTA', .36, '#bfe8ff'); sparkle(.6, -1.4, -2.15, tCel, .6, 7); }
        if (t > tGlock - .2) { bells(.75, -2.0, -2.2, tGlock - .2, 7, 1.5, .8); if (t > tGlas - .1) label(0, -3.4, -2.2, tGlas, 'GLÖCKCHEN AUS GLAS', .26, '#ffffff'); } } },
    // 3a he keeps it a secret – covers it
    { s: bs.s, e: tKein - .05, light: () => ({ gold: .2, night: .35 }), cam: C(bs.s, tKein, -10.8, -9.7, -2.5),
      draw: t => { studio(); const cv = ramp(t, tGeh - .4, .6);
        celestaInst(.65, -2.55, .85, { cover: cv });
        person(tchai({ x: -.8, z: -2.62, face: 1, pose: t > tVerl - .1 ? 'hold' : 'push', item: t > tVerl - .1 ? 'letter' : null, expr: 'grin' }));
        if (t > tGeh - .1) stampText(0, -4.45, -2.15, tGeh, 'STRENG GEHEIM!', .38);
        if (t > tVerl - .1) label(-.6, -3.85, -2.2, tVerl, 'BRIEF AN DEN VERLEGER', .22, '#ffffff');
        if (t > tNiem - .2) letterCard(.25, -3.1, -2.2, .85, eob((t - tNiem + .2) / .35), ['„Niemand außer mir', 'soll sie hören!“']); } },
    // 3b no other composer should beat him to it
    { s: tKein - .05, e: bp.s, light: () => ({ night: .5 }), cam: C(tKein, bp.s, -10.6, -9.8, 2),
      draw: t => { studio(); celestaInst(.2, -2.55, .85, { cover: 1 }); windowAt(-1.2, -1.7, -2.7, 1.0, 1.3, '#26336a');
        const peek = ramp(t, tKompo - .5, .5); person(critic({ x: lerp(-1.9, -1.25, peek), z: -2.75, face: 1, c: '#4a3a2a', hat: 'hair', must: '#3a2620', expr: 'grin', seed: 31, pose: 'idle' }));
        person(tchai({ x: 1.2, z: -2.6, face: -1, pose: 'shock', expr: t > tKompo ? 'shock' : 'worried' }));
        if (t > tKompo - .1) { label(-1.2, -3.3, -2.2, tKompo, 'KONKURRENZ?', .28, '#ff9a9a'); qmarks(-1.2, -2.6, -2.2, tKompo + .1, 2, .3); }
        if (t > tZuvor - .1) bubbleText(1.05, -2.75, -2.15, tZuvor, 'PSST!', .7); } },
    // 4a premiere St. Petersburg December 1892
    { s: bp.s, e: tDann - .05, light: () => ({ gold: .15 }), cam: C(bp.s, tDann, -11.6, -10.2, -2),
      draw: t => { bgPass({ stage: true, tree: true, back: '#2a4a6a' }); lightPool(0, -1.5, -2.5, 2.6, '255,230,160', .32); snowfall(25);
        ballerina({ x: -.7, z: -2.6, face: 1, pose: 'up', jump: -Math.abs(Math.sin(T * 4)) * .15 });
        nut(.75, -2.6, .62, 1, { face: -1, jaw: Math.abs(Math.sin(T * 5)) * .5, hop: true });
        if (t > t1892 - .2) label(0, -4.45, -2.2, t1892 - .2, 'DEZEMBER 1892', .44, '#ffe14d');
        if (t > tSankt - .1) label(0, -3.95, -2.2, tSankt, 'ST. PETERSBURG', .3, '#ffffff');
        if (t > tPrem2 - .1) sparkle(0, -2.0, -2.15, tPrem2, .9, 8); } },
    // 4b audience bored, critics: heavy and wooden
    { s: tDann - .05, e: bd.s, light: () => ({ gold: .1, night: .25 }), cam: C(tDann, bd.s, -10.8, -9.8, 3),
      draw: t => { bgPass({ hall: true });
        const bored = t > tLangw - .2;
        crowdPerson([lady({ x: -1.35, z: -2.7, face: 1, expr: bored ? 'neutral' : 'smile', lean: bored ? -8 : 0 }), critic({ x: -.45, z: -2.66, face: 1, pose: t > tKrit ? 'hold' : 'idle', item: t > tKrit ? 'quill' : null, expr: t > tKrit ? 'neutral' : 'smile', seed: 32 }),
          fan({ x: .45, z: -2.68, face: -1, hat: 'tophat', c: '#5a4a3a', expr: bored ? 'neutral' : 'smile', seed: 33, lean: bored ? 10 : 0 }), lady({ x: 1.3, z: -2.7, face: -1, c: '#3a6a5a', hat: 'bun', expr: bored ? 'neutral' : 'smile', seed: 34 })]);
        seats(-2.45, 9, -2.4);
        if (bored) { zzz(-1.2, -2.0, -2.2, tLangw - .2); zzz(.6, -2.1, -2.2, tLangw); zzz(1.45, -1.95, -2.2, tLangw + .2); }
        if (t > tDann - .1 && t < tPubl) qmarks(0, -3.7, -2.2, tDann, 3, .45);
        if (t > tLangw - .1) label(0, -4.45, -2.2, tLangw, 'GÄHN …', .48, '#bfe8ff');
        if (t > tSchw - .1) stampText(-.3, -3.75, -2.15, tSchw, 'SCHWERFÄLLIG', .3);
        if (t > tHolz - .1) stampText(.35, -3.15, -2.1, tHolz, 'HÖLZERN!', .36); } },
    // 5 Tchaikovsky dies Nov 1893 – never sees the success
    { s: bd.s, e: br.s, light: () => ({ night: .7 }), cam: C(bd.s, br.s, -11.0, -9.7, -2),
      draw: t => { studio(); celestaInst(.7, -2.55, .85); const out = t > tNie;
        candle(-.15, -.0, -2.45, 1.4, out ? 0 : 1);
        if (!out) person(tchai({ x: -.85, z: -2.62, face: 1, pose: 'idle', expr: 'worried' }));
        else { person(tchai({ x: -.85, z: -2.62, face: 1, pose: 'idle', expr: 'worried', fog: .55 })); }
        if (t > tNov - .2) label(0, -4.45, -2.2, tNov - .2, 'NOVEMBER 1893', .44, '#ffffff');
        if (t > tJahr - .1) label(0, -3.95, -2.2, tJahr, '< 1 JAHR SPÄTER', .3, '#bfe8ff');
        if (t > tErf - .1) label(.7, -3.1, -2.2, tErf, 'DER ERFOLG?', .3, '#ffe14d');
        if (t > tNie - .1) stampText(.3, -2.5, -2.15, tNie, 'NIE ERLEBT', .34); } },
    // 6a 1944 San Francisco
    { s: br.s, e: t1954 - .05, light: () => ({ gold: .2 }), cam: C(br.s, t1954, -11.4, -10.2, 2),
      draw: t => { bgPass({ sf: true });
        ballerina({ x: -.65, z: -2.6, face: 1, pose: 'up', jump: -Math.abs(Math.sin(T * 4)) * .15 }); nut(.7, -2.6, .6, 1, { face: -1, hop: true, jaw: Math.abs(Math.sin(T * 5)) * .5 });
        if (t > t1944 - .2) label(0, -4.45, -2.2, t1944 - .2, '1944', .56, '#ffe14d');
        if (t > tSF - .1) label(0, -3.95, -2.2, tSF, 'SAN FRANCISCO', .34, '#ffffff');
        if (t > tAmer - .1) { label(0, -3.45, -2.2, tAmer, 'ERSTMALS KOMPLETT IN DEN USA', .2, '#ffffff'); sparkle(0, -2.0, -2.15, tAmer, .8, 7); } } },
    // 6b 1954 New York
    { s: t1954 - .05, e: tFern - .4, light: () => ({ night: .45 }), cam: C(t1954, tFern, -11, -10.1, -2),
      draw: t => { bgPass({ nyc: true }); snowfall(40);
        crowdPerson([fan({ x: -1.3, z: -2.7, face: 1, pose: 'cheer', seed: 41 }), lady({ x: 1.3, z: -2.7, face: -1, pose: 'cheer', expr: 'grin', seed: 42 })]);
        ballerina({ x: -.4, z: -2.6, face: 1, pose: 'up', jump: -Math.abs(Math.sin(T * 4)) * .15 }); nut(.45, -2.6, .55, 1, { face: -1, hop: true });
        if (t > t1954 - .2) label(0, -4.45, -2.2, t1954 - .2, '1954', .56, '#ffe14d');
        if (t > tNY - .1) label(0, -3.95, -2.2, tNY, 'NEW YORK', .4, '#ffffff'); } },
    // 6c TV – becomes a Christmas ritual
    { s: tFern - .4, e: bz.s, light: () => ({ gold: .4 }), cam: C(tFern - .4, bz.s, -10.8, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#7a5a4a', wall2: '#6a4c3e' }); warmGlow(.4); xtree(1.55, -2.3, .55);
        tvSet(.35, -2.5, .9, 1);
        crowdPerson([kid({ x: -.85, z: -2.6, face: 1, pose: t > tRit ? 'cheer' : 'idle', expr: 'grin' }), lady({ x: -1.5, z: -2.68, face: 1, pose: 'idle', expr: 'smile', seed: 43 })]);
        if (t > tFern - .1) label(0, -4.45, -2.2, tFern, 'IM FERNSEHEN', .42, '#ffe14d');
        if (t > tRit - .1) { label(0, -3.95, -2.2, tRit, 'WEIHNACHTS-RITUAL', .32, '#ffffff'); sparkle(.35, -1.3, -2.15, tRit, .8, 8); } } },
    // 7a today almost half of annual ticket revenue
    { s: bz.s, e: tStueck - .05, light: () => ({ gold: .3 }), cam: C(bz.s, tStueck, -11.4, -10, -2),
      draw: t => { bgPass({ hall: true }); warmGlow(.3);
        crowdPerson([fan({ x: -1.45, z: -2.72, pose: 'cheer', seed: 51 }), lady({ x: -.7, z: -2.66, pose: 'cheer', expr: 'grin', seed: 52 }), director({ x: .15, z: -2.62, face: -1, pose: t > tHaelf ? 'cheer' : 'hold', item: 'coins', expr: 'grin' }), fan({ x: .95, z: -2.68, c: '#5a7a3a', hat: 'bun', pose: 'cheer', seed: 53, h: 1.6 }), kid({ x: 1.55, z: -2.7, face: -1, pose: 'cheer', expr: 'grin', seed: 54 })]);
        coinRain(tHaelf - .3, -2.45, 30, 0, 3.6);
        if (t > tHeute2 - .1) label(0, -4.45, -2.2, tHeute2, 'HEUTE', .44, '#ffe14d');
        if (t > tHaelf - .1) { label(0, -3.85, -2.2, tHaelf, 'FAST 50 %', .62, '#8aff9a'); sparkle(0, -4.0, -2.15, tHaelf, .9, 8); }
        if (t > tTick - .1) label(0, -3.3, -2.2, tTick, 'DER TICKET-EINNAHMEN IM JAHR', .2, '#ffffff'); } },
    // 7b the piece that bored everyone now pays the rent
    { s: tStueck - .05, e: bz.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tStueck, x: 0, y: -1.5, z: -11, hy: 250, roll: 2 }, { t: tMiete, x: 0, y: -1.6, z: -9.7, hy: 245, roll: 3 }, { t: bz.e, x: 0, y: -1.6, z: -9.4, hy: 245, roll: 3.5 }]),
      draw: t => { bgPass({ stage: true, tree: true }); lightPool(0, -1.5, -2.5, 2.6, '255,230,160', .32);
        ballerina({ x: -.75, z: -2.6, face: 1, pose: t > tMiete ? 'cheer' : 'up', expr: 'grin', jump: -Math.abs(Math.sin(T * 4)) * .12 });
        nut(.75, -2.6, .62, 1, { face: -1, jaw: Math.abs(Math.sin(T * 6)) * .9, hop: true, arm: t > tMiete ? 2.6 : .2 });
        if (t > tGel - .1 && t < tBez) { label(0, -4.4, -2.2, tGel, 'DAMALS: GÄHN …', .34, '#bfe8ff'); zzz(0, -3.6, -2.2, tGel); }
        if (t > tBez - .1) { coinRain(tBez, -2.45, 28, 0, 3.2); label(0, -4.4, -2.2, tBez, 'HEUTE:', .34, '#ffffff'); }
        if (t > tMiete - .1) { stampText(0, -3.7, -2.15, tMiete, 'MIETE BEZAHLT!', .4, '#8aff9a'); sparkle(0, -2.3, -2.15, tMiete, .9, 8); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
