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
// Newgrange – 5000 Jahre altes Sonnen-Grab, Lotterie zur Wintersonnenwende … und dann: eine Wolke
// ---------- hats ----------
const _hat2 = hat;
function hairCap(top, HH, hw, c) { X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); }
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'fur') { X.beginPath(); X.ellipse(0, top + .22 * HH, .56 * hw, .42 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#8a6a46', 0, 0); X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 9; i++) { const a = PI + i / 8 * PI; X.moveTo(Math.cos(a) * .5 * hw, top + .22 * HH + Math.sin(a) * .38 * HH); X.lineTo(Math.cos(a) * .6 * hw, top + .22 * HH + Math.sin(a) * .48 * HH); } X.strokeStyle = col('#5a4228', 0, 0); X.lineWidth = .03 * hw; X.stroke(); }
  else if (t === 'tricorn') { X.beginPath(); X.moveTo(-.68 * hw, top + .14 * HH); X.quadraticCurveTo(0, top - .48 * HH, .68 * hw, top + .14 * HH); X.quadraticCurveTo(0, top - .02 * HH, -.68 * hw, top + .14 * HH); X.closePath(); X.fillStyle = col('#2a2230', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.6 * hw, top + .1 * HH); X.quadraticCurveTo(0, top - .36 * HH, .6 * hw, top + .1 * HH); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .03 * hw; X.stroke(); }
  else if (t === 'bobble') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2f8a4a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#f2f2f2', 0, 0); X.fill(); X.stroke(); ell(0, top - .24 * HH, .12 * hw, .12 * hw); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'curls') { for (let i = 0; i < 7; i++) { ell(-.4 * hw + i * .133 * hw, top + .12 * HH - Math.sin(i / 6 * PI) * .16 * HH, .12 * hw, .12 * hw); X.fillStyle = col('#a8582a', 0, 0); X.fill(); X.stroke(); } }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'pick') { X.save(); X.translate(r[0], r[1]); X.rotate(-.3 + (p.swing ? Math.sin(T * 9) * .7 : 0)); X.beginPath(); X.moveTo(0, .15); X.lineTo(0, -.7); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(-.28, -.62); X.quadraticCurveTo(0, -.8, .28, -.62); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#9aa0aa', 0, 0); X.lineWidth = .045; X.stroke(); X.restore(); return; }
  if (t === 'ticket') { X.save(); X.translate(r[0] + .02, r[1] - .12); X.rotate(-.2 + Math.sin(T * 3) * .1); rect(-.16, -.09, .32, .18); X.fillStyle = col('#ffe14d', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.06, -.09); X.lineTo(.06, .09); X.setLineDash([.02, .02]); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.setLineDash([]); X.restore(); return; }
  if (t === 'lantern') { X.save(); X.translate(r[0], r[1] + .08); rect(-.08, 0, .16, .2); X.fillStyle = '#ffd27a'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.06, 0); X.quadraticCurveTo(0, -.1, .06, 0); X.stroke(); X.restore();
    return; }
  if (t === 'rope') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] - 1.6, -.25); X.strokeStyle = col('#b8945a', 0, 0); X.lineWidth = .035; X.stroke(); return; }
  return _item(t, hands, h, p);
};
const visitor = (o) => Object.assign({ c: '#c8463a', hat: 'bobble', belt: null, shoe: '#2a1e1a', seed: 11, h: 1.74, expr: 'grin' }, o);
const visitor2 = (o) => Object.assign({ c: '#3a6a9a', hat: 'curls', belt: null, shoe: '#2a1e1a', seed: 12, h: 1.68, expr: 'smile' }, o);
const visitor3 = (o) => Object.assign({ c: '#e0a030', hat: 'wool', belt: null, shoe: '#2a1e1a', seed: 13, h: 1.78, expr: 'smile' }, o);
const stoneman = (o) => Object.assign({ c: '#9a7a52', hat: 'fur', belt: '#5a4228', shoe: '#5a4228', seed: 21, h: 1.72, expr: 'grin' }, o);
const stoneman2 = (o) => Object.assign({ c: '#7a6a4a', hat: 'hair', belt: '#4a3420', shoe: '#5a4228', seed: 22, h: 1.66, expr: 'smile' }, o);
const lord = (o) => Object.assign({ c: '#6a2a3a', hat: 'tricorn', belt: '#c8a040', shoe: '#1e1a20', seed: 31, h: 1.76, expr: 'neutral' }, o);
const worker = (o) => Object.assign({ c: '#7a8a5a', hat: 'cap', belt: '#4a3420', shoe: '#3a2a20', seed: 32, h: 1.7, expr: 'smile' }, o);
const arch = (o) => Object.assign({ c: '#b89a6a', hat: 'fedora', belt: '#5a4228', shoe: '#3a2a20', seed: 41, h: 1.78, expr: 'smile' }, o);

// ---------- text helpers ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.1); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function arrowPath(x0, y0, x1, y1, z, k, bend = .3, c = '#ffe14d') { if (k <= 0) return; setL(z); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.14, .1]); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = c; X.lineWidth = .045; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .09, .09); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }

// ---------- props ----------
let OX = 0, OY = 0, SC = 1; function setL(z) { setLayer(z, 0); X.translate(OX, OY); X.scale(SC, SC); }
function spiral(x, y, r, turns = 2.5, c = '#3a3440', w = .04) { X.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * turns * 2 * PI, rr = r * u; X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } X.strokeStyle = c; X.lineWidth = w; X.lineCap = 'round'; X.stroke(); }
function triSpiral(x, y, r, c, w) { for (const a of [-PI / 2, PI / 6, PI * 5 / 6]) spiral(x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 1.05, r, 2.2, c, w); }
function kerbstone(x, z, w, h, seed, carve = false) { setLayer(z); X.beginPath(); X.moveTo(x - w / 2, 0); X.quadraticCurveTo(x - w / 2 - .05, -h, x - w * .1, -h * 1.02); X.quadraticCurveTo(x + w / 2 + .05, -h * .98, x + w / 2, 0); X.closePath();
  fillInk(col(['#8a8a90', '#7e7e86', '#92929a'][seed % 3]), 2.6, PLUM); if (carve) { X.save(); X.globalAlpha = .9; spiral(x - w * .22, -h * .5, h * .3, 2.3, col('#4a4650'), .05); spiral(x + w * .2, -h * .5, h * .3, 2.3, col('#4a4650'), .05); X.restore(); } }
// Newgrange-Hügel. o.k: Bauhöhe 0..1, o.facade: Quarzfront sichtbar, o.over: Überwucherung 0..1, o.open: Eingang 0..1, o.box: Dachbox-Glühen
function mound(z, o = {}) {
  const k = o.k ?? 1, over = o.over || 0, open = o.open ?? 1; setLayer(z);
  const R = 40, Hh = 11 * k;
  X.beginPath(); X.moveTo(-R, 0); X.bezierCurveTo(-R * .9, -Hh * 1.1, -R * .35, -Hh * 1.02, 0, -Hh); X.bezierCurveTo(R * .35, -Hh * 1.02, R * .9, -Hh * 1.1, R, 0); X.closePath();
  const g = X.createLinearGradient(0, -Hh, 0, 0); g.addColorStop(0, col('#6ab84a')); g.addColorStop(1, col('#3e8a3a')); X.fillStyle = g; X.fill(); ink(3, PLUM);
  if (k < 1) { // unfertig: Steinhaufen
    for (let i = 0; i < 70; i++) { const xx = (rnd(i) - .5) * 2 * R * .9, top = -Hh * (1 - Math.pow(xx / R, 2)) * .95; const yy = top * rnd(i * 3);
      ell(xx, yy, .6 + rnd(i * 5) * .7, .4 + rnd(i * 7) * .3); X.fillStyle = col(['#8a8a90', '#a09a8a', '#7a7a82'][i % 3]); X.fill(); ink(1.4, PLUM); } return; }
  // Gras-Streifen
  X.save(); X.beginPath(); X.moveTo(-R, 0); X.bezierCurveTo(-R * .9, -Hh * 1.1, -R * .35, -Hh * 1.02, 0, -Hh); X.bezierCurveTo(R * .35, -Hh * 1.02, R * .9, -Hh * 1.1, R, 0); X.closePath(); X.clip();
  for (let i = 0; i < 40; i++) { const xx = -R + rnd(i * 3) * 2 * R, yy = -rnd(i * 5) * Hh; X.beginPath(); X.moveTo(xx, yy); X.lineTo(xx + .25, yy - .5); X.strokeStyle = col('#2e7a2e'); lw(2); X.stroke(); } X.restore();
  // Quarzfront
  const fa = 1 - over, FH = 3.6;
  if (fa > 0.01) { X.save(); X.globalAlpha = fa; X.beginPath(); X.moveTo(-14, 0); X.quadraticCurveTo(-14, -FH * .75, -7, -FH * .95); X.lineTo(7, -FH * .95); X.quadraticCurveTo(14, -FH * .75, 14, 0); X.closePath();
    X.fillStyle = col('#f4f2ec'); X.fill(); ink(2.6, PLUM);
    for (let i = 0; i < 90; i++) { const xx = -12 + rnd(i) * 24, yy = -.3 - rnd(i * 3) * FH * .75; ell(xx, yy, .16 + rnd(i * 7) * .12, .12); X.fillStyle = col(i % 4 ? '#d8d6d0' : '#6a6a74'); X.fill(); }
    X.restore(); }
  // Eingang + Dachbox
  if (open > 0 && fa > 0.01) { X.save(); X.globalAlpha = fa; rect(-.95, -1.9, 1.9, .28); X.fillStyle = col('#8a8a92'); X.fill(); ink(2.4, PLUM);
    rect(-.6, -2.55, 1.2, .55); X.fillStyle = col('#9a9aa2'); X.fill(); ink(2.4, PLUM);
    rect(-.42, -2.42, .84, .26); X.fillStyle = o.box ? `rgba(255,${200 + 40 * o.box | 0},120,1)` : '#120c18'; X.fill(); ink(2, PLUM);
    for (const sx of [-1, 1]) { rect(sx * .75 - .18, -1.62, .36, 1.62); X.fillStyle = col('#8a8a92'); X.fill(); ink(2.4, PLUM); }
    X.beginPath(); X.moveTo(-.57, 0); X.lineTo(-.57, -1.62 * open); X.lineTo(.57, -1.62 * open); X.lineTo(.57, 0); X.closePath(); X.fillStyle = '#0c0810'; X.fill();
    X.restore(); }
  // Randsteine
  if (!o.noKerb) for (let i = -12; i <= 12; i++) { if (Math.abs(i) < 1) continue; kerbstone(i * 1.6, z - .4, 1.5, .8 + rnd(i + 40) * .25, i + 20, i % 3 === 0); }
  // Eingangsstein mit Spiralen
  if (!o.noKerb && !o.noStone) { setLayer(z - 1.5); X.save(); X.scale(1, .7); X.beginPath(); X.moveTo(-1.6, 0); X.quadraticCurveTo(-1.7, -1.15, 0, -1.2); X.quadraticCurveTo(1.7, -1.15, 1.6, 0); X.closePath(); fillInk(col('#8e8e96'), 2.8, PLUM);
    triSpiral(-.65, -.62, .22, col('#4a4650'), .05); triSpiral(.65, -.62, .22, col('#4a4650'), .05); X.beginPath(); X.moveTo(0, -1.15); X.lineTo(0, -.05); X.strokeStyle = col('#4a4650'); X.lineWidth = .05; X.stroke(); X.restore(); }
  // Überwucherung (Gras + Büsche)
  if (over > 0) { setLayer(z - 1.6); X.save(); X.globalAlpha = over; X.beginPath(); X.moveTo(-16, 0); X.quadraticCurveTo(0, -4.4 - .2, 16, 0); X.closePath(); X.fillStyle = col('#4e9a3e'); X.fill(); ink(2.6, PLUM);
    for (let i = 0; i < 14; i++) { const xx = -12 + rnd(i * 9) * 24, yy = -Math.max(.2, 3.6 * (1 - Math.pow(xx / 16, 2)) - .6); ell(xx, yy, .9 + rnd(i) * .5, .55); X.fillStyle = col('#3a7a30'); X.fill(); ink(2, PLUM); }
    X.restore(); }
}
function sunDisk(x, y, z, r, a = 1) { if (a <= 0) return; setL(z); X.save(); X.globalAlpha = a; X.globalCompositeOperation = 'screen';
  const g = X.createRadialGradient(x, y, r * .2, x, y, r * 4); g.addColorStop(0, 'rgba(255,230,160,.9)'); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; X.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); X.restore();
  X.save(); X.globalAlpha = a; ell(x, y, r, r); X.fillStyle = '#ffe9a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .06; X.stroke(); X.restore(); }
function cloud(x, y, z, s, dark = 0, a = 1) { setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s);
  const c1 = `rgb(${lerp(250, 120, dark) | 0},${lerp(250, 124, dark) | 0},${lerp(255, 140, dark) | 0})`, c2 = `rgb(${lerp(215, 90, dark) | 0},${lerp(218, 94, dark) | 0},${lerp(235, 112, dark) | 0})`;
  X.beginPath(); X.arc(-.9, .1, .55, 0, 2 * PI); X.arc(-.2, -.25, .75, 0, 2 * PI); X.arc(.6, -.05, .6, 0, 2 * PI); X.arc(1.1, .25, .42, 0, 2 * PI); X.fillStyle = c1; X.fill();
  X.beginPath(); X.ellipse(.1, .38, 1.4, .3, 0, 0, 2 * PI); X.fillStyle = c2; X.fill();
  X.beginPath(); X.arc(-.9, .1, .55, PI * .6, PI * 1.6); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.restore(); }
function rain(z, a = 1, n = 60) { if (a <= 0) return; setLayer(z, 0); X.save(); X.globalAlpha = a; X.strokeStyle = 'rgba(190,210,240,.8)'; X.lineWidth = .025;
  X.beginPath(); for (let i = 0; i < n; i++) { const xx = -2.5 + rnd(i) * 5, yy = -6 + ((T * 7 + rnd(i * 3) * 6) % 6.2); X.moveTo(xx, yy); X.lineTo(xx - .06, yy + .3); } X.stroke(); X.restore(); }
// Lichtstrahl (additiv), von (x0,y0) zu (x1,y1) mit Breiten w0 -> w1
function beam(x0, y0, x1, y1, z, w0, w1, a) { if (a <= 0) return; setL(z); X.save(); X.globalCompositeOperation = 'screen';
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(255,214,130,${.85 * a})`); g.addColorStop(1, `rgba(255,190,90,${.55 * a})`);
  X.beginPath(); X.moveTo(x0 + nx * w0, y0 + ny * w0); X.lineTo(x1 + nx * w1, y1 + ny * w1); X.lineTo(x1 - nx * w1, y1 - ny * w1); X.lineTo(x0 - nx * w0, y0 - ny * w0); X.closePath(); X.fillStyle = g; X.fill();
  const pg = X.createRadialGradient(x1, y1, 0, x1, y1, w1 * 2.2); pg.addColorStop(0, `rgba(255,220,140,${.8 * a})`); pg.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = pg; X.fillRect(x1 - w1 * 2.2, y1 - w1 * 2.2, w1 * 4.4, w1 * 4.4);
  for (let i = 0; i < 14; i++) { const u = (T * .08 + rnd(i)) % 1, px = lerp(x0, x1, u) + nx * (rnd(i * 3) - .5) * lerp(w0, w1, u) * 1.4, py = lerp(y0, y1, u) + ny * (rnd(i * 3) - .5) * lerp(w0, w1, u) * 1.4;
    ell(px, py, .015, .015); X.fillStyle = `rgba(255,240,200,${.8 * a})`; X.fill(); }
  X.restore(); }
function drum(x, z, spin, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.7, 0); X.lineTo(-.4, -1.0); X.moveTo(.7, 0); X.lineTo(.4, -1.0); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .06; X.stroke();
  X.translate(0, -1.35); X.rotate(spin); rect(-.6, -.6, 1.2, 1.2); X.save(); X.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; X.lineTo(Math.cos(a) * .65, Math.sin(a) * .65); } X.closePath(); X.fillStyle = 'rgba(190,225,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.clip();
  for (let i = 0; i < 22; i++) { const a = rnd(i) * 2 * PI, r = rnd(i * 3) * .5; X.save(); X.translate(Math.cos(a) * r, Math.sin(a) * r + .15); X.rotate(rnd(i * 5) * 6); rect(-.1, -.05, .2, .1); X.fillStyle = ['#ffe14d', '#ff8a6a', '#9ad0ff', '#9ae04a'][i % 4]; X.fill(); X.lineWidth = .01; X.stroke(); X.restore(); }
  X.restore(); ell(0, 0, .08, .08); X.fillStyle = '#c8a040'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(.0, 0); X.lineTo(.62, .4); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .04; X.stroke(); X.restore(); }
function ticketsFly(t0, z, n = 16) { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.5; if (dd < 0) continue; const x = (rnd(i) - .5) * 4 + Math.sin(T * 2 + i) * .2, y = -6 + ((dd * (.9 + rnd(i * 3) * .6)) % 7);
    X.save(); X.translate(x, y); X.rotate(T * (1 + rnd(i)) + i); X.scale(1, Math.cos(T * 3 + i)); rect(-.14, -.07, .28, .14); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); X.restore(); } }
function stopwatch(x, y, z, r, u, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-.08 * r, -1.25 * r, .16 * r, .2 * r); X.fillStyle = '#c8a040'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05 * r; X.stroke();
  ell(0, 0, r, r); X.fillStyle = '#fbf6ea'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r * .86, -PI / 2, -PI / 2 + u * 2 * PI); X.closePath(); X.fillStyle = 'rgba(255,200,80,.85)'; X.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; X.beginPath(); X.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); X.lineTo(Math.cos(a) * r * .92, Math.sin(a) * r * .92); X.strokeStyle = PLUM; X.lineWidth = .04 * r; X.stroke(); }
  X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(-PI / 2 + u * 2 * PI) * r * .75, Math.sin(-PI / 2 + u * 2 * PI) * r * .75); X.strokeStyle = '#c8282e'; X.lineWidth = .06 * r; X.stroke(); X.restore(); }
function ghost(x, y, z, s, a) { if (a <= 0) return; setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y + Math.sin(T * 2.4) * .08); X.scale(s, s);
  X.beginPath(); X.moveTo(-.5, .6); X.quadraticCurveTo(-.6, -.7, 0, -.8); X.quadraticCurveTo(.6, -.7, .5, .6); for (let i = 0; i < 5; i++) X.quadraticCurveTo(.5 - (i + .5) * .2, .6 + (i % 2 ? -.12 : .12) + Math.sin(T * 5 + i) * .04, .5 - (i + 1) * .2, .6);
  X.closePath(); X.fillStyle = 'rgba(220,240,255,.75)'; X.fill(); X.strokeStyle = 'rgba(36,23,38,.8)'; X.lineWidth = .04; X.stroke();
  ell(-.16, -.25, .07, .1); X.fillStyle = PLUM; X.fill(); ell(.16, -.25, .07, .1); X.fill(); X.beginPath(); X.moveTo(-.22, -.42); X.lineTo(-.06, -.36); X.moveTo(.22, -.42); X.lineTo(.06, -.36); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(0, .02, .08, .05); X.fill(); X.restore(); }
function pyramid(x, z, s, c = '#e0c080') { setL(z); X.beginPath(); X.moveTo(x - s, 0); X.lineTo(x, -s * .95); X.lineTo(x + s, 0); X.closePath(); fillInk(col(c), 2.6, PLUM);
  X.beginPath(); X.moveTo(x, -s * .95); X.lineTo(x + s * .25, 0); X.lineTo(x + s, 0); X.closePath(); X.fillStyle = col('#c8a468'); X.fill(); ink(2.6, PLUM); }
function henge(x, z, s) { setL(z); for (const dx of [-1.2, 0, 1.2]) { for (const sx of [-.32, .32]) { rect(x + (dx + sx) * s - .14 * s, -1.0 * s, .28 * s, 1.0 * s); fillInk(col('#9a9aa2'), 2.4, PLUM); }
    rect(x + dx * s - .55 * s, -1.2 * s, 1.1 * s, .22 * s); fillInk(col('#8a8a92'), 2.4, PLUM); } }
function logRollers(x0, x1, z, phase) { setLayer(z, 0); for (let x = x0; x < x1; x += .55) { ell(x + (phase % .55), -.1, .1, .1); X.fillStyle = col('#8a6a42'); X.fill(); ink(2, PLUM); } }
function bigStone(x, y, z, w, h, carve = false) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2, y); X.quadraticCurveTo(x - w / 2 - .05, y - h, x - w * .1, y - h * 1.02); X.quadraticCurveTo(x + w / 2 + .05, y - h * .98, x + w / 2, y); X.closePath();
  fillInk(col('#8e8e96'), 2.6, PLUM); if (carve) { spiral(x - w * .2, y - h * .5, h * .28, 2.3, col('#4a4650'), .04); spiral(x + w * .2, y - h * .5, h * .28, 2.3, col('#4a4650'), .04); } }
// Querschnitt-Diagramm: Gang steigt leicht an, Dachbox über dem Eingang. sunA = Sonnenhöhe (0..1), aligned -> Strahl
function crossSection(z, sunY, beamK) { setL(z);
  rect(-2.4, -.05, 4.8, 1.2); X.fillStyle = col('#5a4632'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); X.moveTo(-1.4, -.05); X.quadraticCurveTo(.3, -2.6, 2.2, -.05); X.closePath(); X.fillStyle = col('#4e9a3e'); X.fill(); ink(2.6, PLUM);
  X.beginPath(); X.moveTo(-1.3, -.35); X.lineTo(1.0, -.7); X.lineTo(1.0, -1.25); X.lineTo(1.5, -1.25); X.lineTo(1.5, -.55); X.lineTo(1.0, -.55); X.lineTo(-1.3, -.15); X.closePath(); X.fillStyle = '#1a1220'; X.fill(); ink(2, PLUM);
  rect(-1.32, -.5, .14, .1); X.fillStyle = beamK > 0 ? '#ffd27a' : '#1a1220'; X.fill(); ink(1.6, PLUM);
  sunDisk(-2.0, sunY, z, .22, 1);
  if (beamK > 0) beam(-2.0, sunY, lerp(-1.25, 1.25, beamK), lerp(-.45, -.62, beamK), z, .05, .07, 1); }

// ---------- worlds ----------
function irishLand(o = {}) { sky(); ridge(4200, '#6a84a0', -160, 140, 0.0012, 2.1, .5); ridge(1500, '#4e8a52', -40, 40, 0.0026, 5.3, .3);
  lawn(600, '#5aa04a'); setLayer(300); for (let i = 0; i < 18; i++) { const x = -260 + i * 30 + rnd(i) * 10; ell(x, -2, 4 + rnd(i) * 3, 3); X.fillStyle = col('#3a7a3a'); X.fill(); }
  if (o.mound !== false) mound(o.mz ?? 60, o.m || {});
  lawn(16, '#62aa4e', -80, 80); setLayer(14); for (let i = 0; i < 40; i++) { const x = -20 + rnd(i) * 40; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .2, -.4, x + .35 + Math.sin(T * 2 + i) * .1, -.6); X.strokeStyle = col('#3e8a3a'); lw(2); X.stroke(); } }
function chamber(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1418'); X.fillRect(0, 0, W, H);
  setLayer(6, 0); rect(-30, -14, 60, 14); X.fillStyle = col('#4a4448'); X.fill();
  for (let r = 0; r < 9; r++) for (let i = -8; i < 8; i++) { const x = i * 1.5 + (r % 2) * .75, y = -r * 1.1 - 1.1; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + .75, y - .2, x + 1.45, y); X.lineTo(x + 1.45, y + 1.0); X.quadraticCurveTo(x + .75, y + 1.1, x, y + 1.0); X.closePath();
    X.fillStyle = col(['#6a6268', '#5e575e', '#726a70'][(r + i + 30) % 3]); X.fill(); ink(2.2, PLUM); }
  // Steinplatten links/rechts (Orthostaten) + Spiralen
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = sx * (2.8 + i * 1.7); X.beginPath(); X.moveTo(x - .7, 0); X.lineTo(x - .6, -2.6 - rnd(i + sx * 5) * .6); X.lineTo(x + .6, -2.8); X.lineTo(x + .7, 0); X.closePath(); X.fillStyle = col('#7a7278'); X.fill(); ink(2.6, PLUM);
    if (i === 0) triSpiral(x, -1.6, .24, col('#3a3440'), .045); }
  setLayer(6, 0); triSpiral(0, -3.2, .32, col('#3a3440'), .05);
  rect(-30, 0, 60, 6); X.fillStyle = col('#5a4a3a'); X.fill();
  lawn(2, '#6a5a46', -40, 40, 0); setLayer(1.9, 0); for (let i = 0; i < 30; i++) { ell(-8 + rnd(i) * 16, rnd(i * 3) * 3, .1 + rnd(i * 5) * .12, .05); X.fillStyle = col('#4a3e30'); X.fill(); } }
function hall(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3e6a54'); X.fill(); for (let x = -40; x < 40; x += 1.3) { rect(x, -16, .5, 14.6); X.fillStyle = col('#376250'); X.fill(); }
  rect(-40, -1.4, 80, 1.4); X.fillStyle = col('#4a3226'); X.fill(); ink(2, PLUM);
  setLayer(7.9, 0); for (let i = 0; i < 12; i++) { const x = -5.5 + i, y = -5.2 + Math.sin(i * 1.3) * .2; X.beginPath(); X.moveTo(x, y); X.lineTo(x + .5, y + .7); X.lineTo(x + 1, y); X.closePath(); X.fillStyle = ['#e0453a', '#f0c030', '#2f8a4a', '#f4f2ec'][i % 4]; X.fill(); ink(1.6, PLUM); }
  floorBoards('#6a4630', '#523522'); }
function blackboard() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e2e3a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#24384a'); X.fill(); for (let i = 0; i < 40; i++) { ell(-20 + rnd(i) * 40, -14 + rnd(i * 3) * 13, .04, .04); X.fillStyle = 'rgba(255,255,255,.25)'; X.fill(); } }
function farWorld(o = {}) {
  if (o.chamber) return chamber(o); if (o.hall) return hall(o); if (o.board) return blackboard();
  return irishLand(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bt = B('tomb'), bb = B('build'), bf = B('find'), bx = B('box'), bs = B('sun'), by = B('why'), bd = B('today'), bz = B('payoff');
  const tZehn = w('Zehntausende'), tLott = w('Lotterie'), tDer = w('Der'), tHaupt = w('Hauptgewinn'), t17 = w('17'), tDunkel = w('dunklen'), tGrab = w('Grab'),
    tNew = w('Newgrange'), tIrl = w('Irland'), tGeb = w('Gebaut'), t5000 = w('5000'), tAelter = w('Älter'), tStone = w('Stonehenge'), tPyr = w('Pyramiden'),
    tBauern = w('Steinzeit-Bauern'), t200 = w('200000'), tHuegel = w('Hügel', bb.s), tRund = w('Rundherum'), t97 = w('97'), tDann = w('Dann', bb.s), tGras = w('Gras'),
    t1699 = w('1699'), tGuts = w('Gutsbesitzer'), tSeine = w('Seine'), tStoss = w('stoßen'), tEing = w('Eingang', bf.s),
    tWeiss = w('Weißt'), t1963 = w('1963'), tArch = w('Archäologe'), tSchlitz = w('Schlitz', bx.s), tEine = w('Eine', bx.s), tFenster = w('Fenster'),
    t21 = w('21', bs.s), t1967 = w('1967'), tAllein = w('allein'), tDraus = w('Draußen'), tSonne = w('Sonne', bs.s), tWenige = w('Wenige'), tKriecht = w('kriecht'), t19 = w('19'), tBis = w('Bis', bs.s), tKurz = w('Kurz'), tGeist = w('Geist'), tVer = w('verärgert'),
    tSchl2 = w('Schlitz', by.s), tAus = w('ausgerichtet'), tNur = w('Nur', by.s), tWinter = w('Wintersonnenwende'), tLicht = w('Licht', by.s), tKammer2 = w('Kammer', by.s), tFuer = w('Für', by.s), t172 = w('17', by.s),
    tDarum = w('Darum'), t38 = w('38'), tBegl = w('Begleitung'), tGrab2 = w('Grab', bd.s),
    tNur2 = w('Nur', bz.s), tBau = w('Baumeister'), tWetter = w('Wetter'), tHaengt = w('Hängt'), tWolke1 = w('Wolke', bz.s), tDunkel2 = w('dunkel', bz.s), t50002 = w('5000', bz.s), tPraez = w('Präzision'), tUnd = w('Und', bz.s), tWolke2 = w('Wolke', tUnd);
  KICKS = [{ t: tLott, a: 6 }, { t: t17, a: 10 }, { t: tGrab, a: 9 }, { t: tNew, a: 7 }, { t: t5000, a: 10 }, { t: tPyr, a: 7 }, { t: t200, a: 10 }, { t: t97, a: 8 }, { t: tGras, a: 5 },
    { t: t1699, a: 8 }, { t: tEing, a: 12 }, { t: tWeiss, a: 6 }, { t: t1963, a: 7 }, { t: tFenster, a: 8 }, { t: t1967, a: 7 }, { t: tSonne, a: 6 }, { t: t19, a: 10 }, { t: tBis, a: 8 }, { t: tGeist, a: 10 },
    { t: tAus, a: 7 }, { t: tWinter, a: 8 }, { t: t172, a: 10 }, { t: t38, a: 8 }, { t: tWetter, a: 9 }, { t: tWolke1, a: 9 }, { t: tPraez, a: 7 }, { t: tWolke2, a: 14 }];
  TREMORS = [{ a: tStoss - .1, b: tEing + .9, amp: 2.4 }, { a: tKriecht - .2, b: tBis + .5, amp: 1.0 }, { a: tGeist - .1, b: tVer + .6, amp: 2.2 }, { a: tWolke2 - .05, b: tWolke2 + .8, amp: 2.5 }];
  DANGER = [tEing + .1, tGeist + .1, tWolke2 + .1];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  SHOTS = [
    // H1 Lotterie: Zehntausende machen mit
    { s: 0, e: tDer - .05, light: () => ({ gold: .2 }), cam: C(0, tDer, -10.4, -9.6, -2),
      draw: t => { bgPass({ hall: true }); drum(.3, -2.5, T * 3, 1.1); ticketsFly(tZehn, -2.4, 20);
        person(visitor({ x: -1.45, z: -2.6, face: 1, pose: 'hold', item: 'ticket', expr: 'grin', jump: -Math.abs(Math.sin(T * 6)) * .1 })); person(visitor2({ x: 1.6, z: -2.65, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tZehn - .1, 'ZEHNTAUSENDE BEWERBER', .36, '#ffffff');
        if (t > tLott - .1) stampText(0, -4.15, -2.15, tLott, 'EINE LOTTERIE!', .46, '#ffe14d'); } },
    // H2 Hauptgewinn: 17 Minuten in einem dunklen Grab
    { s: tDer - .05, e: bt.s, light: () => ({ gold: .25, night: .55 }), cam: C(tDer, bt.s, -10.2, -9.2, 2),
      draw: t => { bgPass({ mz: 7, m: {} });
        person(visitor({ x: -1.35, z: -2.6, face: 1, pose: t > tGrab ? 'shock' : 'cheer', item: 'ticket', expr: t > tGrab ? 'shock' : 'grin' }));
        label(0, -4.85, -2.2, tHaupt - .1, 'DER HAUPTGEWINN:', .4, '#ffffff');
        if (t > t17 - .1) stampText(0, -4.15, -2.15, t17, '17 MINUTEN', .5, '#ffe14d');
        if (t > tGrab - .1) stampText(.55, -3.35, -2.15, tGrab, '…IN EINEM GRAB', .4, '#ff8a6a'); } },
    // T1 Newgrange, Irland
    { s: bt.s, e: tGeb - .05, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: bt.s, x: 0, y: -1.8, z: -11.2, hy: 250, roll: -2 }, { t: tGeb, x: .3, y: -1.9, z: -10.2, hy: 250, roll: 1 }]),
      draw: t => { bgPass({ mz: 30, m: {} });
        person(visitor({ x: -1.55, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(visitor3({ x: 1.6, z: -2.65, face: -1, pose: 'wave', expr: 'smile' }));
        label(0, -4.85, -2.2, tNew - .1, 'NEWGRANGE', .55, '#ffffff');
        if (t > tIrl - .1) label(0, -4.2, -2.2, tIrl, 'IRLAND', .34, '#9ae04a'); } },
    // T2 über 5000 Jahre – älter als Stonehenge und Pyramiden
    { s: tGeb - .05, e: bb.s, light: () => ({ gold: .3 }), cam: C(tGeb, bb.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ board: true }); OY = -2.3;
        if (t > tGeb - .1) { setL(-2.45); X.translate(-.95, 0); X.scale(.05, .05); mound2d(); }
        if (t > tStone - .1) henge(.2, -2.45, .36);
        if (t > tPyr - .1) pyramid(1.25, -2.45, .5);
        OY = 0;
        label(-.95, -3.1, -2.3, tGeb, '3200 v. Chr.', .2, '#9ae04a');
        if (t > tStone - .1) label(.2, -3.1, -2.3, tStone, 'JÜNGER', .2, '#ffffff');
        if (t > tPyr - .1) label(1.25, -3.1, -2.3, tPyr, 'JÜNGER', .2, '#ffffff');
        label(0, -4.85, -2.2, tGeb - .1, 'ÜBER 5000 JAHRE ALT', .4, '#ffffff');
        if (t > tAelter - .1) stampText(0, -4.15, -2.15, tAelter, 'ÄLTER ALS DIE PYRAMIDEN', .32, '#ffe14d');
        person(stoneman({ x: -.2, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); } },
    // B1 Steinzeit-Bauern: 200.000 Tonnen
    { s: bb.s, e: tRund - .05, light: () => ({ gold: .15 }), cam: C(bb.s, tRund, -10.6, -9.8, 2),
      draw: t => { bgPass({ mz: 30, m: { k: lerp(.35, .95, ramp(t, bb.s, tRund - bb.s)) } });
        const u = (t - bb.s); logRollers(-2.5, 1.5, -2.55, u * .5); bigStone(-.1 + u * .2, -.2, -2.55, 1.3, .9);
        person(stoneman({ x: 1.15 + u * .2, z: -2.6, face: 1, pose: 'push', item: 'rope', expr: 'worried', lean: 14, walk: T * 6 })); person(stoneman2({ x: -1.4 + u * .2, z: -2.62, face: 1, pose: 'push', expr: 'worried', lean: 16, walk: T * 6 + 1 }));
        label(0, -4.85, -2.2, tBauern - .1, 'STEINZEIT-BAUERN', .42, '#ffffff');
        if (t > t200 - .1) stampText(0, -4.15, -2.15, t200, '200.000 TONNEN', .46, '#ffe14d'); } },
    // B2 97 riesige Randsteine
    { s: tRund - .05, e: tDann - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tRund, x: -.6, y: -1.5, z: -10.2, hy: 250, roll: -1 }, { t: tDann, x: .6, y: -1.6, z: -9.8, hy: 250, roll: 1 }]),
      draw: t => { bgPass({ mz: 5, m: { noKerb: true } });
        for (let i = -3; i <= 3; i++) { const k = eob((t - tRund - (i + 3) * .1) / .3); if (k <= 0) continue; setLayer(-.8, 0); X.save(); X.translate(i * 1.5, 0); X.scale(1, k); kerbstone(0, -.8, 1.35, 1.05 + rnd(i + 9) * .2, i + 9, i % 2 === 0); X.restore(); }
        person(stoneman({ x: -1.6, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tRund - .1, 'RUNDHERUM:', .42, '#ffffff');
        if (t > t97 - .1) stampText(0, -4.15, -2.15, t97, '97 RANDSTEINE', .46, '#ffe14d'); } },
    // B3 Gras wächst darüber
    { s: tDann - .05, e: bf.s, light: t => { const c = Math.sin((t - tDann) * 5); return { gold: .2 + .2 * c, night: Math.max(0, -c) * .5 }; }, cam: C(tDann, bf.s, -11, -10.4, -2),
      draw: t => { bgPass({ mz: 30, m: { over: ramp(t, tDann, bf.s - tDann - .2) } });
        person(worker({ x: -1.5 + (t - tDann) * .3, z: -2.6, face: 1, walk: T * 8, pose: 'idle', expr: 'smile', hat: 'wool', c: '#6a5a8a' }));
        label(0, -4.85, -2.2, tDann - .1, 'JAHRTAUSENDE…', .42, '#ffffff');
        if (t > tGras - .1) label(0, -4.2, -2.2, tGras, '…GRAS DARÜBER', .34, '#9ae04a'); } },
    // F1 1699: Gutsbesitzer will Steine
    { s: bf.s, e: tSeine - .05, light: () => ({ gold: .25 }), cam: C(bf.s, tSeine, -10.4, -9.6, 2),
      draw: t => { bgPass({ mz: 8, m: { over: 1 } });
        person(lord({ x: -1.4, z: -2.6, face: 1, pose: 'point', expr: 'neutral' })); person(worker({ x: 1.0, z: -2.62, face: -1, pose: 'hold', item: 'pick', expr: 'worried' }));
        label(0, -4.85, -2.2, t1699 - .1, '1699', .6, '#ffffff');
        if (t > tGuts - .1) label(0, -4.15, -2.2, tGuts, 'EIN GUTSBESITZER WILL STEINE', .26, '#ffe14d'); } },
    // F2 Arbeiter stoßen auf einen Eingang
    { s: tSeine - .05, e: bx.s, light: () => ({ gold: .25 }), cam: t => keys(t, [{ t: tSeine, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -2 }, { t: tEing, x: 0, y: -1.6, z: -9.6, hy: 250, roll: 2 }, { t: bx.s, x: 0, y: -1.6, z: -9.2, hy: 250, roll: 3 }]),
      draw: t => { const op = ramp(t, tStoss, tEing - tStoss + .2); bgPass({ mz: 6, m: { over: 1 - op * .85, open: op } }); debris(0, -2.4, 5, tStoss, 12, 4);
        person(worker({ x: -1.5, z: -2.6, face: 1, pose: t > tEing ? 'shock' : 'hold', item: t > tEing ? null : 'pick', swing: t < tEing, expr: t > tEing ? 'shock' : 'worried' }));
        person(worker({ x: 1.5, z: -2.62, face: -1, pose: t > tEing ? 'shock' : 'hold', item: 'pick', swing: t < tEing, expr: t > tEing ? 'shock' : 'smile', c: '#5a6a8a', seed: 33 }));
        if (t > tEing - .1) stampText(0, -4.6, -2.15, tEing, 'EIN EINGANG!', .52, '#ffe14d'); } },
    // X1 Weißt du, was so besonders ist?
    { s: bx.s, e: t1963 - .05, light: () => ({ gold: .15 }), cam: C(bx.s, t1963, -10.4, -9.6, -2),
      draw: t => { bgPass({ mz: 6, m: {} }); qmarks(0, -3.0, -2.2, tWeiss + .2, 3, .32);
        person(visitor3({ x: -1.5, z: -2.6, face: 1, pose: 'idle', expr: 'worried' })); person(visitor2({ x: 1.55, z: -2.62, face: -1, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WAS IST SO BESONDERS?', .38, '#ffffff'); } },
    // X2 1963: Archäologe entdeckt Schlitz
    { s: t1963 - .05, e: tEine - .05, light: () => ({ gold: .15 }), cam: C(t1963, tEine, -10.0, -9.2, 2),
      draw: t => { bgPass({ mz: 4, m: {} });
        person(arch({ x: -1.5, z: -2.6, face: 1, pose: 'point', expr: t > tSchlitz ? 'shock' : 'smile' }));
        arrowPath(-.9, -3.2, -.05, -2.35, -2.3, ramp(t, tSchlitz - .2, .5), -.3);
        label(0, -4.85, -2.2, t1963 - .1, '1963', .6, '#ffffff');
        if (t > tArch - .1) label(0, -4.15, -2.2, tArch, 'EIN ARCHÄOLOGE', .34, '#ffe14d');
        if (t > tSchlitz - .1) stampText(.7, -3.35, -2.15, tSchlitz, 'SCHLITZ!', .4, '#ffe14d'); } },
    // X3 Fenster aus Stein (Nahaufnahme Dachbox)
    { s: tEine - .05, e: bs.s, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tEine, x: 0, y: -2.2, z: -9.6, hy: 250, roll: -1 }, { t: bs.s, x: 0, y: -2.3, z: -8.4, hy: 250, roll: 1 }]),
      draw: t => { bgPass({ mz: 1, m: { box: .5 + .5 * Math.sin(T * 4) } }); sparkle(0, -2.3, -.1, tFenster, .4, 6);
        person(arch({ x: -1.55, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tEine - .1, 'EIN FENSTER AUS STEIN', .38, '#ffffff'); } },
    // S1 21.12.1967: allein in der Kammer
    { s: bs.s, e: tDraus - .05, light: () => ({ night: .5 }), cam: C(bs.s, tDraus, -10.4, -9.6, 2),
      draw: t => { bgPass({ chamber: true }); lightPool(-.9, -1.2, -2.5, 1.6, '255,200,120', .35);
        person(arch({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'lantern', expr: 'worried' }));
        label(0, -4.85, -2.2, t21 - .1, '21. DEZEMBER 1967', .4, '#ffffff');
        if (t > tAllein - .1) label(0, -4.2, -2.2, tAllein, 'ALLEIN IM DUNKELN', .32, '#ffe14d'); } },
    // S2 Draußen: Sonnenaufgang
    { s: tDraus - .05, e: tWenige - .05, light: t => ({ gold: .8, night: .35 - .25 * ramp(t, tDraus, 1.6) }), cam: C(tDraus, tWenige, -10.6, -10.0, -2),
      draw: t => { bgPass({ mz: 14, m: { box: ramp(t, tSonne + .3, .8), noStone: true } }); sunDisk(2.0 - .5 * ramp(t, tDraus, 2), -1.3 - 1.3 * ramp(t, tDraus, 2), -1.5, .35);
        person(arch({ x: -.05, z: 13.9, face: 1, pose: 'idle', expr: 'worried', h: 1.5 }));
        label(0, -4.85, -2.2, tDraus - .1, 'DRAUSSEN…', .42, '#ffffff');
        if (t > tSonne - .1) label(0, -4.2, -2.2, tSonne, 'SONNENAUFGANG', .34, '#ffe14d'); } },
    // S3 Lichtstrahl kriecht 19 Meter bis zu ihm
    { s: tWenige - .05, e: tKurz - .05, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tWenige, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -2 }, { t: tBis, x: .1, y: -1.5, z: -9.6, hy: 250, roll: 2 }, { t: tKurz, x: .1, y: -1.6, z: -9.2, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ chamber: true }); const k = ramp(t, tKriecht - .2, tBis - tKriecht + .3);
        beam(-2.6, -2.6, lerp(-2.2, .9, k), lerp(-1.6, -.05, k), -2.5, .1, .28, ramp(t, tWenige, .6));
        person(arch({ x: 1.15, z: -2.6, face: -1, pose: t > tBis ? 'shock' : 'hold', item: t > tBis ? null : 'lantern', expr: t > tBis - .2 ? 'shock' : 'worried' }));
        if (t > tKriecht - .1) label(0, -4.85, -2.2, tKriecht, 'EIN LICHTSTRAHL…', .4, '#ffffff');
        if (t > t19 - .1) stampText(-.3, -4.15, -2.15, t19, '19 METER', .48, '#ffe14d');
        if (t > tBis - .1) stampText(.3, -3.4, -2.15, tBis, 'BIS ZU IHM!', .4, '#ff8a6a'); } },
    // S4 Geist des Hügels?
    { s: tKurz - .05, e: by.s, light: () => ({ night: .55 }), cam: C(tKurz, by.s, -10.2, -9.4, -2),
      draw: t => { bgPass({ chamber: true }); beam(-2.6, -2.6, .7, -.05, -2.5, .1, .28, 1); ghost(-.3, -2.4, -2.3, .9, ramp(t, tGeist - .2, .4) * .9);
        person(arch({ x: 1.2, z: -2.6, face: -1, pose: 'shock', expr: 'shock', hatLift: t > tGeist ? .12 + Math.abs(Math.sin(T * 9)) * .06 : 0, lean: t > tGeist ? 6 : 0 }));
        label(0, -4.85, -2.2, tKurz, 'KURZ FÜRCHTET ER…', .38, '#ffffff');
        if (t > tGeist - .1) stampText(0, -4.15, -2.15, tGeist, 'DER GEIST DES HÜGELS?', .34, '#9ad0ff'); } },
    // Y1 genau ausgerichtet (Querschnitt)
    { s: by.s, e: tNur - .05, light: () => ({ gold: .2 }), cam: C(by.s, tNur, -10.2, -9.6, 2),
      draw: t => { bgPass({ board: true }); OY = -1.9; SC = .85; crossSection(-2.45, -1.6, 0); arrowPath(-1.25, -1.5, -1.25, -.62, -2.3, ramp(t, tSchl2, .5), .0); OY = 0; SC = 1;
        person(arch({ x: 1.35, z: -2.62, face: -1, pose: 'point', expr: 'smile' }));
        label(0, -4.85, -2.2, by.s, 'DER SCHLITZ IST…', .4, '#ffffff');
        if (t > tAus - .1) stampText(0, -4.15, -2.15, tAus, 'GENAU AUSGERICHTET', .4, '#ffe14d'); } },
    // Y2 nur zur Wintersonnenwende fällt das Licht hinein
    { s: tNur - .05, e: tFuer - .05, light: () => ({ gold: .3 }), cam: C(tNur, tFuer, -10.2, -9.6, -2),
      draw: t => { bgPass({ board: true }); const u = ramp(t, tNur, tLicht - tNur); const sy = lerp(-2.6, -.32, u);
        OY = -1.9; SC = .85; crossSection(-2.45, sy, ramp(t, tLicht - .1, tKammer2 - tLicht + .4) * (u > .95 ? 1 : 0)); OY = 0; SC = 1;
        person(arch({ x: 1.35, z: -2.62, face: -1, pose: t > tLicht ? 'cheer' : 'idle', expr: t > tLicht ? 'grin' : 'smile' }));
        label(0, -4.85, -2.2, tNur - .1, 'NUR ZUR', .36, '#ffffff');
        if (t > tWinter - .1) stampText(0, -4.2, -2.15, tWinter, 'WINTERSONNENWENDE', .42, '#9ad0ff');
        if (t > tKammer2 - .1) label(1.06, -3.35, -2.3, tKammer2, 'KAMMER', .22, '#ffe14d'); } },
    // Y3 17 Minuten
    { s: tFuer - .05, e: bd.s, light: () => ({ night: .4 }), cam: C(tFuer, bd.s, -10.2, -9.4, 2),
      draw: t => { bgPass({ chamber: true }); beam(-2.6, -2.6, .6, -.05, -2.5, .1, .32, 1); stopwatch(.95, -2.7, -2.3, .55, ramp(t, tFuer, bd.s - tFuer), eob((t - tFuer) / .35));
        person(arch({ x: -.8, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        if (t > t172 - .1) stampText(0, -4.6, -2.15, t172, '17 MINUTEN', .5, '#ffe14d'); } },
    // D1 darum die Lotterie
    { s: bd.s, e: t38 - .05, light: () => ({ gold: .2 }), cam: C(bd.s, t38, -10.4, -9.6, -2),
      draw: t => { bgPass({ hall: true }); drum(.2, -2.5, T * 5, 1.15); ticketsFly(bd.s, -2.4, 14);
        person(visitor2({ x: -1.5, z: -2.6, face: 1, pose: 'hold', item: 'ticket', expr: 'worried' })); person(visitor3({ x: 1.6, z: -2.65, face: -1, pose: 'hold', item: 'ticket', expr: 'worried' }));
        label(0, -4.85, -2.2, tDarum - .1, 'DARUM DIE LOTTERIE', .4, '#ffffff'); } },
    // D2 38 Gewinner + Begleitung
    { s: t38 - .05, e: bz.s, light: () => ({ gold: .6, night: .3 }), cam: C(t38, bz.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ mz: 8, m: {} }); const u = t - t38;
        person(visitor({ x: -1.9 + u * .25, z: -2.6, face: 1, walk: T * 9, pose: 'cheer', expr: 'grin' })); person(visitor2({ x: -1.2 + u * .25, z: -2.7, face: 1, walk: T * 9 + 1, pose: 'idle', expr: 'grin' }));
        person(visitor3({ x: 1.0 + u * .12, z: -2.62, face: 1, walk: T * 8, pose: 'wave', expr: 'smile' }));
        stampText(0, -4.6, -2.15, t38, '38 GEWINNER', .5, '#ffe14d');
        if (t > tBegl - .1) label(0, -3.85, -2.2, tBegl, '+ JE EINE BEGLEITUNG', .3, '#ffffff'); } },
    // P1 das irische Wetter
    { s: bz.s, e: tHaengt - .05, light: t => ({ gold: .2, night: .25 * ramp(t, tWetter - .3, .6) }), cam: C(bz.s, tHaengt, -10.4, -9.6, -2),
      draw: t => { bgPass({ mz: 30, m: {} }); const wk = ramp(t, tWetter - .3, .6);
        cloud(-1.0 + wk * .6, -3.2, -2.3, .7, wk * .6, wk); cloud(1.3 - wk * .4, -2.9, -2.3, .6, wk * .7, wk); rain(-2.35, wk);
        person(stoneman({ x: -1.3, z: -2.6, face: 1, pose: t > tWetter ? 'shock' : 'cheer', expr: t > tWetter ? 'shock' : 'grin' })); person(stoneman2({ x: 1.35, z: -2.62, face: -1, pose: t > tWetter ? 'shock' : 'point', expr: t > tWetter ? 'worried' : 'smile' }));
        label(0, -4.85, -2.2, tBau - .1, 'NICHT EINGEPLANT:', .4, '#ffffff');
        if (t > tWetter - .1) stampText(0, -4.15, -2.15, tWetter, 'DAS IRISCHE WETTER', .4, '#9ad0ff'); } },
    // P2 Wolke vor der Sonne -> dunkel
    { s: tHaengt - .05, e: t50002 - .05, light: t => ({ gold: .8 - .5 * ramp(t, tWolke1, .8), night: .3 + .35 * ramp(t, tWolke1, .8) }), cam: C(tHaengt, t50002, -10.6, -10.0, 2),
      draw: t => { bgPass({ mz: 14, m: { box: 1 - ramp(t, tWolke1, .8), noStone: true } }); sunDisk(1.4, -3.1, -1.5, .38); const dk = t > tDunkel2 ? 'worried' : 'grin';
        person(visitor({ x: -.2, z: 13.9, face: 1, pose: 'idle', expr: dk, h: 1.5 })); person(visitor2({ x: .25, z: 13.85, face: -1, pose: 'idle', expr: dk, h: 1.45 }));
        cloud(lerp(-3.2, 1.4, ramp(t, tHaengt, tWolke1 - tHaengt + .3)), -3.0, -1.6, .95, .55);
        label(0, -4.85, -2.2, tWolke1 - .1, 'EINE WOLKE VOR DER SONNE…', .3, '#ffffff');
        if (t > tDunkel2 - .1) stampText(0, -4.15, -2.15, tDunkel2, 'DUNKEL.', .5, '#9ad0ff'); } },
    // P3 5000 Jahre Präzision – und dann: eine Wolke
    { s: t50002 - .05, e: bz.e, light: () => ({ night: .75 }), cam: t => keys(t, [{ t: t50002, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -2 }, { t: tWolke2 + .3, x: 0, y: -1.6, z: -9.4, hy: 250, roll: 2 }, { t: bz.e, x: 0, y: -1.6, z: -9.2, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ chamber: true }); beam(-2.6, -2.6, .3, -.05, -2.5, .1, .3, .35 * (1 - ramp(t, tUnd, .6)));
        person(visitor({ x: -1.35, z: -2.6, face: 1, pose: t > tWolke2 ? 'shock' : 'hold', item: 'ticket', expr: t > tWolke2 ? 'shock' : 'worried' }));
        person(visitor2({ x: 1.4, z: -2.62, face: -1, pose: t > tWolke2 ? 'shock' : 'idle', expr: t > tWolke2 ? 'shock' : 'worried' }));
        label(0, -4.85, -2.2, t50002 - .1, '5000 JAHRE PRÄZISION', .38, '#ffffff');
        if (t > tWolke2 - .1) { stampText(0, -3.9, -2.15, tWolke2, 'EINE WOLKE.', .58, '#9ad0ff'); cloud(0, -2.9, -2.3, .55 * eob((t - tWolke2) / .4), .5); rain(-2.35, ramp(t, tWolke2 + .2, .4) * .8, 30); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
// kleiner flacher Hügel (für Vergleich)
function mound2d() { X.beginPath(); X.moveTo(-14, 0); X.quadraticCurveTo(0, -11, 14, 0); X.closePath(); X.fillStyle = col('#4e9a3e'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .6; X.stroke();
  X.beginPath(); X.moveTo(-8, 0); X.quadraticCurveTo(0, -4.5, 8, 0); X.closePath(); X.fillStyle = col('#f4f2ec'); X.fill(); X.stroke(); rect(-.9, -2.6, 1.8, 2.6); X.fillStyle = '#120c18'; X.fill(); }
build();
window.render = render;
