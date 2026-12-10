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
// Der erste Motorflug – "eine Million Jahre" (Gebrüder Wright, 17.12.1903)
// ---------- hats ----------
const _hat2 = hat;
function hairCap(top, HH, hw, c) { X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); }
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
  if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .16 * HH, .5 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5e6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.36 * hw, top + .15 * HH, .32 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#4a4e5a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'derby') { rect(-.58 * hw, top + .1 * HH, 1.16 * hw, .07 * HH); X.fillStyle = col('#4a3426', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .12 * HH, .38 * hw, .38 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a4030', 0, 0); X.fill(); X.stroke();
    rect(-.38 * hw, top + .03 * HH, .76 * hw, .07 * HH); X.fillStyle = '#2a1e18'; X.fill(); }
  else if (t === 'visor') { hairCap(top, HH, hw, '#6a4a32'); X.beginPath(); X.moveTo(-.46 * hw, top + .16 * HH); X.lineTo(.62 * hw, top + .2 * HH); X.lineTo(.5 * hw, top + .3 * HH); X.lineTo(-.4 * hw, top + .26 * HH); X.closePath();
    X.fillStyle = 'rgba(60,170,90,.85)'; X.fill(); X.stroke(); }
  else if (t === 'grey') { hairCap(top, HH, hw, '#d8d6d2'); for (const s of [-1, 1]) { ell(s * .44 * hw, hy - .1 * HH, .08 * hw, .16 * HH); X.fillStyle = col('#d8d6d2', 0, 0); X.fill(); X.stroke(); } }
  else if (t === 'sailor') { X.beginPath(); X.ellipse(0, top + .14 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#24324a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .15 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1e2a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'astro') { X.restore(); X.save(); X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
    ell(0, hy, .62 * hw, .62 * HH * 1.05); X.fillStyle = 'rgba(240,244,250,.95)'; X.fill(); X.stroke();
    ell(.08 * hw, hy, .44 * hw, .36 * HH); X.fillStyle = '#d8a030'; X.fill(); X.stroke(); ell(-.06 * hw, hy - .1 * HH, .12 * hw, .08 * HH); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  if (t === 'wrench') { X.save(); X.translate(r[0], r[1]); X.rotate(-.6 + Math.sin(T * 8) * .3); rect(-.025, -.32, .05, .34); X.fillStyle = col('#9aa0aa', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.arc(0, -.36, .07, .4, 2 * PI - .4 + PI); X.strokeStyle = col('#9aa0aa', 0, 0); X.lineWidth = .05; X.stroke(); X.restore(); return; }
  if (t === 'paper') { X.save(); X.translate((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .12); rect(-.25, -.2, .5, .36); X.fillStyle = col('#f2ecd8', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { rect(-.18, -.12 + i * .08, .36 - (i % 2) * .1, .025); X.fillStyle = '#8a8070'; X.fill(); } X.restore(); return; }
  if (t === 'cloth') { X.save(); X.translate(r[0] + .02, r[1] - .14); X.rotate(Math.sin(T * 2) * .06); rect(-.12, -.1, .24, .2); X.fillStyle = '#f2ead2'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.1, -.03); X.lineTo(.1, -.03); X.moveTo(-.1, .04); X.lineTo(.1, .04); X.strokeStyle = 'rgba(150,130,100,.7)'; X.lineWidth = .012; X.stroke(); X.restore(); return; }
  return _item(t, hands, h, p);
};
const bro1 = (o) => Object.assign({ c: '#3a4a6a', hat: 'flatcap', belt: null, shoe: '#2a1e1a', seed: 71, h: 1.8, expr: 'smile' }, o);   // Wilbur (generisch)
const bro2 = (o) => Object.assign({ c: '#6a4a3a', hat: 'derby', belt: null, shoe: '#2a1e1a', seed: 72, h: 1.74, expr: 'smile' }, o);    // Orville (generisch)
const editor = (o) => Object.assign({ c: '#f0ece2', hat: 'visor', belt: '#3a2a3a', shoe: '#1e1a20', seed: 73, h: 1.72, expr: 'grin' }, o);
const prof = (o) => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 74, h: 1.76, expr: 'neutral' }, o);
const lifesaver = (o) => Object.assign({ c: '#2a3a5a', hat: 'sailor', belt: '#c8901a', shoe: '#1e1a20', seed: 75, h: 1.78, expr: 'grin' }, o);
const father = (o) => Object.assign({ c: '#2a2a32', hat: 'grey', belt: null, shoe: '#1e1a20', seed: 76, h: 1.7, expr: 'neutral' }, o);
const astro = (o) => Object.assign({ c: '#eceef2', hat: 'astro', belt: '#9aa0aa', shoe: '#c8ccd4', seed: 77, h: 1.8, expr: 'smile' }, o);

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
function arrowPath(x0, y0, x1, y1, z, k, bend = .3, c = '#ffe14d') { if (k <= 0) return; setLayer(z, 0); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.14, .1]); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = c; X.lineWidth = .045; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .09, .09); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }

// ---------- props ----------
// Wright-artiger Doppeldecker, schräge 3/4-Ansicht; Flugrichtung +x. o.spin: Propeller drehen, o.pilot: liegender Pilot (hat)
function flyer(x, y, z, s = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(s * (o.face || 1), s);
  const V = [.78, -.42], C = [.36, 0], G = .62; // span half-vector, chord half-vector, gap
  const P = (sx, cx, yy = 0) => [sx * V[0] + cx * C[0], sx * V[1] + cx * C[1] + yy];
  const quad = (pts, fill) => { X.beginPath(); pts.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.closePath(); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); };
  const wing = (yy, hs = 1, cs = 1, ox = 0) => { const pts = [[-hs, -cs], [hs, -cs], [hs, cs], [-hs, cs]].map(([a, b]) => { const p = P(a, b, yy); return [p[0] + ox, p[1]]; });
    quad(pts, col('#f2e8cc', 0, 0)); X.beginPath(); for (let i = 1; i < 8; i++) { const a = -hs + i * 2 * hs / 8, p0 = P(a, -cs, yy), p1 = P(a, cs, yy); X.moveTo(p0[0] + ox, p0[1]); X.lineTo(p1[0] + ox, p1[1]); }
    X.strokeStyle = 'rgba(160,130,90,.55)'; X.lineWidth = .012; X.stroke(); };
  const prop = (sx) => { const [px, py] = P(sx, -1.25, -G * .5); if (o.spin) { ell(px, py, .06, .3); X.fillStyle = 'rgba(200,190,170,.45)'; X.fill(); X.strokeStyle = 'rgba(60,40,50,.5)'; X.lineWidth = .012; X.stroke(); }
    const a = o.spin ? T * 40 + sx * 2 : .4; X.beginPath(); X.moveTo(px, py - Math.cos(a) * .28); X.lineTo(px, py + Math.cos(a) * .28); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke(); };
  // rudder (behind)
  const [rx, ry] = P(0, -3.1, 0); rect(rx - .04, ry - G * .9, .08, G * .85); X.fillStyle = col('#f2e8cc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  rect(rx + .06, ry - G * .9, .08, G * .85); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(rx, ry - G * .5); X.lineTo(P(0, -1, 0)[0], P(0, -1, 0)[1] - G * .5); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .02; X.stroke();
  prop(.45); // far prop
  // skids
  for (const sx of [-.15, .15]) { const a = P(sx, -1, 0), b = P(sx, 2.6, 0); X.beginPath(); X.moveTo(a[0], a[1] + .1); X.lineTo(b[0], b[1] + .1); X.quadraticCurveTo(b[0] + .15, b[1] + .05, b[0] + .05, b[1] - .15); X.strokeStyle = col('#6a4628', 0, 0); X.lineWidth = .03; X.stroke(); }
  wing(0); // lower
  // pilot lying on lower wing
  if (o.pilot) { const [qx, qy] = P(.05, .1, -.04); X.save(); X.translate(qx, qy); ell(-.12, -.04, .26, .07); X.fillStyle = col(o.pc || '#6a4a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    bean(.2, -.1, .17, .16); X.fillStyle = '#fdf8f3'; X.fill(); X.stroke(); ell(.24, -.11, .012, .018); X.fillStyle = PLUM; X.fill();
    X.translate(.2, -.1); X.scale(.17 / 1.0, .16 / 0.94); X.lineWidth = .1; hat(o.pilot, 0, .94, 1.0, 1, 0); X.restore(); }
  // struts
  X.beginPath(); for (const sx of [-1, -.62, -.25, .25, .62, 1]) for (const cx of [-.9, .9]) { const a = P(sx, cx, 0); X.moveTo(a[0], a[1]); X.lineTo(a[0], a[1] - G); } X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .022; X.stroke();
  X.beginPath(); for (const sx of [-1, -.62, -.25, .25, .62]) { const a = P(sx, .9, 0), b = P(sx + .37, .9, -G); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); } X.strokeStyle = 'rgba(60,50,60,.5)'; X.lineWidth = .008; X.stroke();
  wing(-G); // upper
  // elevator in front
  const ex = P(0, 3.0, 0)[0]; wing(-G * .25, .32, .6, ex - P(0, 0, 0)[0]); wing(-G * .62, .32, .6, ex - P(0, 0, 0)[0]);
  X.beginPath(); const e0 = P(0, 1, -G * .4), e1 = P(0, 2.6, -G * .4); X.moveTo(e0[0], e0[1]); X.lineTo(e1[0], e1[1]); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .02; X.stroke();
  prop(-.45); // near prop
  X.restore(); }
// Tandem-Flugzeug eines Forschers (generisch)
function tandem(x, y, z, s = 1, rot = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rect(-1.1, -.05, 2.2, .1); X.fillStyle = col('#8a8a96', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (const wx of [-.65, .55]) { for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(wx - .25, 0); X.lineTo(wx - .1, -.9 * sd); X.lineTo(wx + .25, -.9 * sd); X.lineTo(wx + .2, 0); X.closePath(); X.fillStyle = col(sd > 0 ? '#f0e6cc' : '#ddd0b0', 0, 0); X.fill(); X.stroke(); } }
  ell(1.15, 0, .08, .08); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.stroke(); X.restore(); }
function splash(x, z, t0, s = 1) { const u = (T - t0) / 1.0; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < 12; i++) { const a = PI + .2 + i / 11 * (PI - .4), r = s * (.3 + 1.6 * u); const yy = -Math.sin(a) * r * 1.4 * (1 - u * .6) - 0; ell(x + Math.cos(a) * r, Math.min(0, yy * -1) - .1, .12 * s * (1 - u * .5), .2 * s * (1 - u * .5));
    X.fillStyle = `rgba(220,240,255,${1 - u})`; X.fill(); X.strokeStyle = `rgba(36,23,38,${.6 * (1 - u)})`; X.lineWidth = .02; X.stroke(); } }
function newspaper(x, y, z, s, k, head, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate((o.rot ?? -.05) + (1 - k) * 2.5); X.scale(s * k, s * k);
  rect(-1, -1.3, 2, 2.6); X.fillStyle = col('#f2ecd8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.textAlign = 'center'; X.font = '800 .2px Poppins'; X.fillStyle = '#2a1e18'; X.fillText(o.mast || 'DIE ZEITUNG', 0, -1.05); rect(-.9, -1.0, 1.8, .02); X.fill(); X.font = '800 .08px Poppins'; X.fillText(o.date || 'OKTOBER 1903', 0, -.9);
  head.forEach((l, i) => { let fs = o.fs || .22; X.font = `800 ${fs}px Poppins`; while (X.measureText(l).width > 1.8) { fs -= .01; X.font = `800 ${fs}px Poppins`; } X.fillStyle = o.hc || '#2a1e18'; X.fillText(l, 0, -.62 + i * (fs + .06)); });
  X.beginPath(); for (let c = 0; c < 3; c++) for (let i = 0; i < 9; i++) { const yy = .05 + i * .12; X.moveTo(-.9 + c * .62, yy); X.lineTo(-.4 + c * .62 - (i % 4 === 3 ? .2 : 0), yy); } X.strokeStyle = col('#9a8a70', 0, 0); X.lineWidth = .03; X.stroke();
  if (o.cross) { const kk = clamp(o.cross, 0, 1); X.beginPath(); X.moveTo(-.9, -.75); X.lineTo(-.9 + 1.8 * kk, -.75 + 1.0 * kk); X.strokeStyle = '#d2283a'; X.lineWidth = .08; X.stroke(); }
  X.textAlign = 'left'; X.restore(); }
function telegram(x, y, z, s, k, lines, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate((o.rot ?? .03) + (1 - k) * 1.2); X.scale(s * k, s * k);
  rect(-1.1, -.8, 2.2, 1.6); X.fillStyle = col('#efe2b8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.textAlign = 'center'; X.font = '800 .13px Poppins'; X.fillStyle = '#7a2a2a'; X.fillText('TELEGRAMM · 17. DEZ. 1903', 0, -.6);
  lines.forEach((l, i) => { const n = o.reveal === undefined ? 99 : Math.floor(o.reveal) - i * 14; if (n <= 0) return; let fs = .14; X.font = `800 ${fs}px Poppins`; const ts = l.slice(0, n); X.fillStyle = '#2a2a3a'; X.fillText(ts, 0, -.32 + i * .24); });
  X.textAlign = 'left'; X.restore(); }
function desk(x, z, w = 2.0) { setLayer(z, 0); rect(x - w / 2, -.82, w, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - w / 2 + .1, -.7, .1, .7); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.7, .1, .7); X.fill(); ink(2, PLUM); }
function typewriter(x, z) { setLayer(z, 0); rect(x - .35, -1.12, .7, .3); fillInk(col('#2a2a32'), 2.4, PLUM); rect(x - .3, -1.3, .6, .18); X.fillStyle = col('#f2ecd8'); X.fill(); ink(2, PLUM);
  for (let i = 0; i < 6; i++) { ell(x - .25 + i * .1, -.92 + Math.max(0, Math.sin(T * 20 + i * 2)) * -.02, .03, .03); X.fillStyle = '#d8d4c8'; X.fill(); } }
function telegraphKey(x, z, down) { setLayer(z, 0); rect(x - .3, -.95, .6, .13); fillInk(col('#6a4628'), 2.4, PLUM); X.save(); X.translate(x - .15, -.98); X.rotate(down ? .12 : 0); rect(0, -.03, .38, .05); X.fillStyle = '#c8a040'; X.fill(); ink(2, PLUM); ell(.36, -.04, .05, .04); X.fillStyle = '#2a2a2a'; X.fill(); X.restore(); }
function bikeWheel(x, y, z, r, spin = 0) { setLayer(z, 0); X.save(); X.translate(x, y); ell(0, 0, r, r); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#3a3a42', 0, 0); X.lineWidth = .045; X.stroke();
  X.beginPath(); for (let i = 0; i < 12; i++) { const a = spin + i * PI / 6; X.moveTo(0, 0); X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.strokeStyle = 'rgba(200,200,210,.8)'; X.lineWidth = .01; X.stroke(); ell(0, 0, .04, .04); X.fillStyle = '#9aa0aa'; X.fill(); X.restore(); }
function bicycle(x, z, s = 1, spin = 0, c = '#b8343a') { const r = .32 * s; bikeWheel(x - .5 * s, -r, z, r, spin); bikeWheel(x + .5 * s, -r, z, r, spin);
  setLayer(z, 0); X.beginPath(); X.moveTo(x - .5 * s, -r); X.lineTo(x - .05 * s, -r); X.lineTo(x + .25 * s, -r - .45 * s); X.lineTo(x - .2 * s, -r - .45 * s); X.closePath(); X.moveTo(x - .2 * s, -r - .45 * s); X.lineTo(x - .05 * s, -r); X.moveTo(x + .25 * s, -r - .45 * s); X.lineTo(x + .5 * s, -r);
  X.moveTo(x + .25 * s, -r - .45 * s); X.lineTo(x + .3 * s, -r - .6 * s); X.lineTo(x + .42 * s, -r - .62 * s); X.strokeStyle = PLUM; X.lineWidth = .06 * s; X.stroke(); X.strokeStyle = col(c, 0, 0); X.lineWidth = .035 * s; X.stroke();
  ell(x - .22 * s, -r - .5 * s, .1 * s, .035 * s); X.fillStyle = '#2a1e18'; X.fill(); }
function engine(x, z, s = 1, run = 1) { setLayer(z, 0); X.save(); X.translate(x, -.82); X.scale(s, s); const j = run ? Math.sin(T * 30) * .01 : 0; X.translate(j, 0);
  rect(-.4, -.32, .8, .32); fillInk(col('#4a4e5a'), 2.4, PLUM); for (let i = 0; i < 4; i++) { const py = run ? Math.sin(T * 25 + i * PI / 2) * .05 : 0; rect(-.34 + i * .18, -.6 + py, .14, .3); X.fillStyle = col('#7a808c', 0, 0); X.fill(); ink(2, PLUM); }
  ell(.52, -.16, .14, .14); X.fillStyle = col('#2a2a30', 0, 0); X.fill(); ink(2, PLUM); X.beginPath(); X.moveTo(.52, -.16); X.lineTo(.52 + Math.cos(T * 20) * .12, -.16 + Math.sin(T * 20) * .12); X.strokeStyle = '#c8c8d0'; X.lineWidth = .02; X.stroke();
  X.restore(); if (run) for (let i = 0; i < 4; i++) { const u = ((T * 1.5 + i / 4) % 1); setLayer(z, 0); ell(x - .2 + i * .12, -1.5 - u * .6, .06 + u * .1, .05 + u * .08); X.fillStyle = `rgba(200,200,210,${.6 * (1 - u)})`; X.fill(); } }
function windLines(z, n = 9, speed = 9, y0 = -4, y1 = -.3, a = .8) { setLayer(z, 0); X.save(); X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const yy = lerp(y0, y1, rnd(i * 3)), u = ((T * speed * (.7 + rnd(i) * .6) / 6 + rnd(i * 7)) % 1), xx = lerp(3.5, -3.5, u), L = .5 + rnd(i * 5) * .8;
    X.beginPath(); X.moveTo(xx, yy); X.quadraticCurveTo(xx + L * .5, yy - .08, xx + L, yy); X.strokeStyle = `rgba(255,255,255,${a * Math.sin(u * PI)})`; X.lineWidth = .035; X.stroke(); } X.restore(); }
function sandBlow(z, t0) { setLayer(z, 0); for (let i = 0; i < 30; i++) { const u = ((T * .9 + rnd(i)) % 1); ell(lerp(2.8, -2.8, u), -.05 - rnd(i * 3) * .6 - Math.sin(u * PI) * .3, .02, .02); X.fillStyle = `rgba(230,200,140,${.8 * Math.sin(u * PI)})`; X.fill(); } }
function rail(x0, x1, z) { setLayer(z, 0); rect(x0, -.08, x1 - x0, .08); X.fillStyle = col('#8a6a42', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); rect(x0, -.12, x1 - x0, .04); X.fillStyle = col('#9aa0aa', 0, 0); X.fill(); }
function shutterFlash(t0) { const u = (T - t0) / .25; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,255,255,${.75 * (1 - u)})`; X.fillRect(0, 0, W, H); }
function boxCamera(x, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .25, 0); X.lineTo(x, -1.2); X.lineTo(x + .25, 0); X.moveTo(x, -1.2); X.lineTo(x, 0); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.strokeStyle = col('#6a4628', 0, 0); X.lineWidth = .03; X.stroke();
  rect(x - .22, -1.55, .44, .38); fillInk(col('#4a3426'), 2.4, PLUM); ell(x + .24, -1.36, .08, .1); X.fillStyle = '#2a2a30'; X.fill(); ink(2, PLUM); }
function heli(x, y, z, s = 1, spin = 0, patch = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .16, -.32); X.lineTo(sd * .42, 0); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); X.strokeStyle = col('#c8ccd4', 0, 0); X.lineWidth = .025; X.stroke(); }
  rect(-.2, -.55, .4, .3); X.fillStyle = col('#d8dce4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); rect(-.2, -.55, .4, .06); X.fillStyle = col('#c89a2a', 0, 0); X.fill();
  rect(-.025, -1.35, .05, .8); X.fillStyle = col('#9aa0aa', 0, 0); X.fill(); X.stroke();
  if (patch > 0) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -.72, 0, 0, -.72, .35); g.addColorStop(0, `rgba(255,230,150,${.8 * patch})`); g.addColorStop(1, 'rgba(255,230,150,0)'); X.fillStyle = g; X.fillRect(-.4, -1.1, .8, .8); X.restore(); }
  rect(-.06, -.78, .12, .1); X.fillStyle = '#f2ead2'; X.fill(); X.lineWidth = .015; X.stroke();
  for (const ry of [-.95, -1.15]) { const a = T * 30 * spin + ry * 3; if (spin > .3) { ell(0, ry, .75, .07); X.fillStyle = 'rgba(220,220,230,.4)'; X.fill(); }
    X.beginPath(); X.moveTo(-Math.cos(a) * .75, ry); X.lineTo(Math.cos(a) * .75, ry); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); X.strokeStyle = col('#4a4e5a', 0, 0); X.lineWidth = .03; X.stroke(); }
  rect(-.32, -1.45, .64, .08); X.fillStyle = col('#2a3a7a', 0, 0); X.fill(); X.lineWidth = .02; X.stroke();
  X.restore(); }
function earth(x, y, z, r) { setLayer(z, 0); ell(x, y, r, r); X.fillStyle = '#3a7ad0'; X.fill(); X.save(); X.clip(); for (let i = 0; i < 5; i++) { ell(x - r * .4 + rnd(i) * r, y - r * .5 + rnd(i * 3) * r, r * .3, r * .18, rnd(i) * 2); X.fillStyle = '#4aa05a'; X.fill(); }
  for (let i = 0; i < 4; i++) { ell(x - r * .6 + rnd(i * 9) * r * 1.2, y - r * .6 + rnd(i * 4) * r * 1.2, r * .4, r * .08, .3); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); } X.restore(); ell(x, y, r, r); X.strokeStyle = PLUM; X.lineWidth = r * .06; X.stroke(); }
function signBoard(x, z, lines, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(1, k); rect(-.05, -1.6, .1, 1.6); fillInk(col('#7a7a86'), 2.4, PLUM);
  rect(-1.25, -2.35, 2.5, .8); fillInk(col('#f2ecd8'), 3, PLUM); X.textAlign = 'center'; lines.forEach((l, i) => { X.font = `800 ${i ? .2 : .26}px Poppins`; X.fillStyle = i ? '#7a2a2a' : '#2a1e18'; X.fillText(l, 0, -2.0 + i * .3); }); X.textAlign = 'left'; X.restore(); }
function coinFlip(x, z, t0, k) { if (T < t0) return; const u = clamp((T - t0) / 1.1, 0, 1); const y = -1.3 - Math.sin(u * PI) * 2.0; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(Math.cos(T * 18) * .9 + (Math.cos(T * 18) >= 0 ? .1 : -.1), 1);
  ell(0, 0, .16, .16); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); ell(0, 0, .1, .1); X.strokeStyle = '#c8901a'; X.lineWidth = .02; X.stroke(); X.restore(); }
function tinyArticle(x, y, z, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); rect(-.3, -.18, .6, .36); X.fillStyle = '#fff6c8'; X.fill(); X.strokeStyle = '#d2283a'; X.lineWidth = .04; X.stroke(); X.restore(); }

// ---------- worlds ----------
function office(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#5a6a5a'); X.fill();
  for (let x = -40; x < 40; x += 1.3) { rect(x, -16, .5, 14.6); X.fillStyle = col(o.wall2 || '#52624f'); X.fill(); }
  rect(-40, -1.4, 80, 1.4); X.fillStyle = col('#4a3226'); X.fill(); ink(2, PLUM);
  windowAt(-3.3, -1.8, 8, 1.6, 2.2, NIGHT > .3 ? '#1e2a5a' : (GOLD > .3 ? '#f0b878' : '#bcd3ea'));
  setLayer(7.9, 0); for (let i = 0; i < 4; i++) { rect(2.2 + i * .9, -4.6 - (i % 2) * .3, .7, .95); X.fillStyle = col('#efe8d4'); X.fill(); ink(1.6, PLUM); rect(2.28 + i * .9, -4.48 - (i % 2) * .3, .54, .1); X.fillStyle = col('#3a3a3a'); X.fill(); }
  setLayer(7.9, 0); X.beginPath(); X.moveTo(2, -4.75); X.lineTo(5.8, -4.75); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke();
  floorBoards('#6a4630', '#523522'); }
function shop() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a22'); X.fillRect(0, 0, W, H);
  plankWall(8, '#8a6440', '#76532f', -16); setLayer(7.9, 0); rect(-40, -1.2, 80, 1.2); X.fillStyle = col('#5a3a22'); X.fill();
  windowAt(3.4, -1.9, 8, 1.6, 2.0, GOLD > .3 ? '#f0b878' : '#bcd3ea');
  for (let i = 0; i < 4; i++) bikeWheel(-4.6 + i * .95, -4.2, 7.8, .4, i);
  setLayer(7.8, 0); X.font = '800 .5px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#f2e2b0'); X.strokeStyle = PLUM; X.lineWidth = .08; X.strokeText('FAHRRÄDER', 0, -5.6); X.fillText('FAHRRÄDER', 0, -5.6); X.textAlign = 'left';
  floorBoards('#7a5434', '#5a3a22'); }
function dunes(o = {}) { sky(); ridge(4200, '#7a90b0', -60, 40, 0.0012, 2.1, .5);
  lawn(900, '#4a86b8'); setLayer(880); for (let i = 0; i < 26; i++) { const x = -700 + i * 55 + Math.sin(T * .8 + i) * 6; rect(x, 4 + rnd(i) * 40, 22, 1.2); X.fillStyle = col('#d8ecff'); X.fill(); }
  ridge(400, '#d8bc84', -8, 14, 0.012, 3.3, .2); lawn(200, '#e2c890');
  // camp sheds
  setLayer(60); for (const [sx, w] of [[-9, 6], [-2.5, 4.5]]) { rect(sx - w / 2, -3.2, w, 3.2); fillInk(col('#9a7a52'), 2.4, PLUM); X.beginPath(); X.moveTo(sx - w / 2 - .3, -3.2); X.lineTo(sx, -4.6); X.lineTo(sx + w / 2 + .3, -3.2); X.closePath(); fillInk(col('#6a5a4a'), 2.4, PLUM);
    X.beginPath(); for (let k = 1; k < 8; k++) { X.moveTo(sx - w / 2 + k * w / 8, -3.2); X.lineTo(sx - w / 2 + k * w / 8, 0); } X.strokeStyle = col('#7a5a3a'); lw(2); X.stroke(); }
  setLayer(60); rect(8, -6, .25, 6); X.fillStyle = col('#7a5a3a'); X.fill(); ink(2, PLUM);
  ridge(80, '#e6cc94', -1.2, 1.6, 0.06, 1.7, 0); lawn(14, '#ecd49c', -60, 60);
  setLayer(14); for (let i = 0; i < 40; i++) { const x = -30 + rnd(i) * 60; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .3, -.5 - rnd(i * 3) * .4, x + .5 + Math.sin(T * 3 + i) * .15, -.8); X.strokeStyle = col('#8a9a52'); lw(2); X.stroke(); } }
function river() { sky(); ridge(4200, '#6a84a8', -160, 120, 0.0012, 2.1, .5); ridge(1500, '#5a7a5a', -40, 40, 0.0026, 5.3, .3);
  lawn(600, '#3a6a9a'); setLayer(500); for (let i = 0; i < 20; i++) { rect(-500 + i * 50 + Math.sin(T + i) * 4, 5 + rnd(i) * 40, 20, .8); X.fillStyle = col('#a8d0f0'); X.fill(); }
  lawn(30, '#3e72a2', -60, 60); setLayer(30); for (let i = 0; i < 30; i++) { rect(-20 + rnd(i) * 40 + Math.sin(T * 1.3 + i) * .3, 2 + rnd(i * 3) * 6, 1.2, .08); X.fillStyle = col('#9ac8ec'); X.fill(); }
  lawn(12, '#4278aa', -60, 60); }
function houseboat(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); const bob = Math.sin(T * 1.6) * .03; X.translate(0, bob);
  X.beginPath(); X.moveTo(-1.6, -.4); X.lineTo(1.6, -.4); X.lineTo(1.4, .1); X.lineTo(-1.4, .1); X.closePath(); fillInk(col('#6a4a32'), 2.6, PLUM);
  rect(-1.2, -1.5, 2.4, 1.1); fillInk(col('#9a8a6a'), 2.6, PLUM); for (const wx of [-.7, 0, .7]) { rect(wx - .18, -1.25, .36, .3); X.fillStyle = col('#3a4a6a'); X.fill(); ink(2, PLUM); }
  rect(-1.3, -1.6, 2.6, .1); fillInk(col('#5a4030'), 2.4, PLUM);
  X.beginPath(); X.moveTo(-1.2, -1.6); X.lineTo(-1.0, -2.4); X.lineTo(1.4, -2.4); X.lineTo(1.2, -1.6); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.strokeStyle = col('#8a6a42'); X.lineWidth = .035; X.stroke();
  X.restore(); }
function moonScape() { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05060f'); g.addColorStop(1, '#141a2e'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 120; i++) { X.fillStyle = `rgba(255,250,230,${.4 + .6 * rnd(i * 5)})`; X.beginPath(); X.arc(rnd(i * 3) * W, rnd(i * 7) * H * .6, 1 + 2 * rnd(i + 11), 0, 2 * PI); X.fill(); }
  earth(12, -24, 60, 5.5); ridge(300, '#6a6a72', -6, 10, 0.02, 2.2, 0); lawn(100, '#8a8a92');
  ridge(40, '#9a9aa2', -.6, .8, 0.2, 1.3, 0); lawn(14, '#a2a2aa', -60, 60);
  setLayer(14); for (let i = 0; i < 10; i++) { ell(-8 + rnd(i) * 16, rnd(i * 3) * 4 + .5, .5 + rnd(i * 5) * .7, .12 + rnd(i) * .1); X.fillStyle = col('#7a7a84'); X.fill(); ink(1.6, PLUM); } }
function marsScape() { X.setTransform(1, 0, 0, 1, 0, 0); X.translate(0, cam.hy); const g = X.createLinearGradient(0, -400, 0, H / 2 + 200); g.addColorStop(0, '#c89a6a'); g.addColorStop(1, '#f0c890'); X.fillStyle = g; X.fillRect(0, -1200, W, H + 2400); X.setTransform(1, 0, 0, 1, 0, 0);
  ridge(3000, '#a86a4a', -220, 160, 0.0012, 2.4, .2); ridge(900, '#b8744a', -50, 50, 0.004, 1.7, .1); lawn(600, '#c8804e');
  lawn(60, '#cc8652', -200, 200); setLayer(30); for (let i = 0; i < 30; i++) { ell(-20 + rnd(i) * 40, rnd(i * 3) * 6, .25 + rnd(i * 5) * .4, .1 + rnd(i) * .1); X.fillStyle = col('#8a4a30'); X.fill(); ink(1.4, PLUM); }
  lawn(12, '#d08a58', -60, 60); setLayer(12); for (let i = 0; i < 20; i++) { ell(-10 + rnd(i * 2) * 20, rnd(i * 4) * 3, .12 + rnd(i * 6) * .2, .06 + rnd(i) * .05); X.fillStyle = col('#7a3e2a'); X.fill(); ink(1.2, PLUM); } }
function farWorld(o = {}) {
  if (o.dunes) return dunes(o); if (o.shop) return shop(); if (o.river) return river(); if (o.moon) return moonScape(); if (o.mars) return marsScape();
  return office(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwy = B('why'), bb = B('brothers'), bc = B('coin'), bf = B('flight'), bk = B('crash'), bt = B('telegram'), bz = B('payoff');
  const tOkt = w('Oktober'), tTimes = w('Times'), tEin = w('Ein'), tMio = w('Million'), tJahre = w('Jahre'), t69 = w('69'), tFahrr = w('Fahrradmechaniker'),
    tWeiss = w('Weißt'), tSicher = w('sicher'), tZwei = w('Zwei', bwy.s), tStuerz = w('stürzte'), tPot = w('Potomac'), tMil = w('Militär'), t50 = w('50000'),
    tBrued = w('Brüder', bb.s), tRep = w('reparieren'), tSelbst = w('selbst'), tSie1 = w('Sie', bb.s), tMotor = w('Motor'), tGet = w('Getestet'), tKitty = w('Kitty'), tWind = w('Wind', bb.s), tSand1 = w('Sand', bb.s),
    t14 = w('14'), tMuenze = w('Münze'), tGew = w('gewinnt'), tSteil = w('steil'), tKracht = w('kracht'),
    tDrei = w('Drei'), tStark = w('Starker'), tFlieger = w('Flieger'), tHebt = w('hebt'), t12 = w('12'), t37 = w('37'),
    tBeim = w('Beim'), t59 = w('59'), tDann = w('Dann'), tBoe = w('Windböe'), tNie = w('nie', bk.s),
    tTel = w('telegrafieren'), tErf = w('Erfolg'), tPresse = w('Presse'), tWeih = w('Weihnachten'), tUnt = w('Unterwegs'), tOrev = w('Orevelle'), tZeit = w('Zeitungen', bt.s), tKaum = w('kaum'),
    tStueck = w('Stück', bz.s), t1969 = w('1969'), tMond = w('Mond'), tAnd = w('anderes'), tIng = w('Ingenuity'), t2021 = w('2021'), tMars = w('Mars'), tStart = w('Startplatz'), tField = w('Field'),
    tEine2 = w('Eine', tField), tMio2 = w('Million', tField), tEs = w('Es', tField), t692 = w('69', tField), tTage2 = w('Tage', tField);
  KICKS = [{ t: tTimes, a: 6 }, { t: tMio, a: 12 }, { t: t69, a: 8 }, { t: tFahrr, a: 7 }, { t: tSicher, a: 6 }, { t: tStuerz + .3, a: 13 }, { t: t50, a: 9 },
    { t: tSelbst, a: 8 }, { t: tMotor, a: 7 }, { t: tKitty, a: 7 }, { t: tMuenze, a: 6 }, { t: tKracht + .1, a: 14 }, { t: tHebt, a: 9 }, { t: t12, a: 9 }, { t: t37, a: 9 },
    { t: t59, a: 8 }, { t: tBoe + .2, a: 13 }, { t: tNie, a: 9 }, { t: tErf, a: 6 }, { t: tOrev, a: 10 }, { t: tKaum, a: 7 }, { t: tMond, a: 8 }, { t: tMars, a: 9 }, { t: tField, a: 9 }, { t: t692, a: 14 }];
  TREMORS = [{ a: tStuerz, b: tStuerz + 1.1, amp: 3 }, { a: tKracht - .1, b: tKracht + .8, amp: 3 }, { a: tHebt - .2, b: t37 + .5, amp: 1.2 }, { a: tBoe - .1, b: tBoe + 1.2, amp: 3.5 }];
  DANGER = [tStuerz + .3, tKracht + .1, tBoe + .2];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const flyX = (t, t0, d, x0, x1) => lerp(x0, x1, ramp(t, t0, d));
  SHOTS = [
    // H1 newsroom, October 1903
    { s: 0, e: tEin - .05, light: () => ({ gold: .35 }), cam: C(0, tEin, -10.4, -9.6, -2),
      draw: t => { bgPass({}); desk(.5, -2.5, 2.2); typewriter(.4, -2.45);
        person(editor({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tOkt - .1, 'OKTOBER 1903', .42, '#ffffff');
        if (t > tTimes - .1) label(0, -4.25, -2.2, tTimes, 'EINE GROSSE ZEITUNG SCHREIBT…', .24, '#ffe14d'); } },
    // H2 headline: one million years
    { s: tEin - .05, e: t69 - .05, light: () => ({ gold: .35 }), cam: C(tEin, t69, -10.0, -9.0, 2),
      draw: t => { bgPass({}); newspaper(.35, -2.9, -2.45, 1.0, eob((t - tEin + .1) / .45), ['FLUGZEUG?', 'IN 1 MILLION', 'JAHREN!'], { fs: .3 });
        person(editor({ x: -1.15, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        if (t > tMio - .1) stampText(.2, -1.3, -2.15, tMio, '1.000.000 JAHRE', .42, '#ffe14d'); } },
    // H3 69 days later: two bicycle mechanics fly
    { s: t69 - .05, e: bwy.s, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: t69, x: 0, y: -1.8, z: -10.4, hy: 250, roll: -2 }, { t: bwy.s, x: .4, y: -2.1, z: -9.8, hy: 250, roll: 2 }]),
      draw: t => { bgPass({ dunes: true }); rail(-3, 1, -2.4); const fx = flyX(t, t69, 2.6, -1.4, 1.6), fy = -.25 - ramp(t, t69 + .6, 1.6) * 1.6;
        flyer(fx, fy, -2.45, .95, { spin: true, pilot: 'derby' }); windLines(-2.3, 8, 10);
        person(bro1({ x: -1.5, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', jump: -Math.abs(Math.sin(T * 7)) * .15 }));
        label(0, -4.85, -2.2, t69 - .1, '69 TAGE SPÄTER…', .4, '#ffffff');
        if (t > tFahrr - .1) stampText(0, -4.2, -2.15, tFahrr, 'ZWEI FAHRRAD-MECHANIKER!', .3, '#ffe14d'); } },
    // W1 why so sure?
    { s: bwy.s, e: tZwei - .05, light: () => ({ gold: .35 }), cam: C(bwy.s, tZwei, -10.4, -9.6, 2),
      draw: t => { bgPass({}); desk(.6, -2.5, 2.2); newspaper(.6, -1.25, -2.45, .32, 1, ['1 MILLION', 'JAHRE'], { rot: .1 });
        person(editor({ x: -.75, z: -2.6, face: 1, pose: 'hold', expr: 'neutral' })); qmarks(.6, -2.6, -2.2, tWeiss + .2, 3, .3);
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM SO SICHER?', .42, '#ffffff'); } },
    // W2 a famous researcher's plane crashes into the river
    { s: tZwei - .05, e: tMil - .05, light: () => ({ gold: .15 }), cam: t => keys(t, [{ t: tZwei, x: 0, y: -1.7, z: -10.8, hy: 250, roll: -2 }, { t: tMil, x: .2, y: -1.5, z: -10.0, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ river: true }); houseboat(-1.3, -2.55, .85);
        const u = ramp(t, tZwei + .3, tStuerz - tZwei + .3), fall = ramp(t, tStuerz - .2, .6);
        const ax = lerp(-.9, .9, u) + fall * .4, ay = lerp(-2.2, -2.5, u) + fall * 2.4; if (fall < 1) tandem(ax, ay, -2.48, .7, fall * 1.1);
        splash(1.3, -2.47, tStuerz + .35, 1.1);
        person(prof({ x: -1.5, z: -2.58, y: -1.4 + Math.sin(T * 1.6) * .03 * .85, face: 1, pose: t > tStuerz + .3 ? 'shock' : 'point', expr: t > tStuerz + .3 ? 'shock' : 'grin', h: 1.4 }));
        label(0, -4.85, -2.2, tZwei - .1, 'ZWEI TAGE VORHER…', .38, '#ffffff');
        if (t > tStuerz + .3) stampText(.3, -3.95, -2.15, tStuerz + .3, 'PLATSCH!', .55, '#9ad0ff');
        if (t > tPot - .1) label(.3, -3.2, -2.2, tPot, 'FLUSS POTOMAC', .3, '#ffe14d'); } },
    // W3 the military had paid him 50,000 dollars
    { s: tMil - .05, e: bb.s, light: () => ({ gold: .2 }), cam: C(tMil, bb.s, -10.2, -9.4, -2),
      draw: t => { bgPass({ river: true }); coinRain(t50 - .5, -2.5, 30, .2, 2.6);
        person(prof({ x: -.9, z: -2.6, face: 1, pose: 'hold', expr: 'worried' }));
        label(0, -4.85, -2.2, tMil - .1, 'VOM MILITÄR:', .4, '#ffffff');
        if (t > t50 - .1) stampText(0, -4.15, -2.15, t50, '50.000 DOLLAR', .48, '#ffe14d'); } },
    // B1 the brothers fix bikes and pay everything themselves
    { s: bb.s, e: tSie1 - .05, light: () => ({ gold: .3 }), cam: C(bb.s, tSie1, -10.4, -9.6, 2),
      draw: t => { bgPass({ shop: true }); bicycle(.15, -2.5, 1.1, t * 6);
        person(bro1({ x: -1.15, z: -2.6, face: 1, pose: 'hold', item: 'wrench', expr: 'smile' })); person(bro2({ x: 1.3, z: -2.6, face: -1, pose: 'point', expr: 'grin' }));
        label(0, -4.85, -2.2, tBrued - .1, 'DIE BRÜDER WRIGHT', .42, '#ffffff');
        if (t > tSelbst - .1) stampText(0, -4.15, -2.15, tSelbst, 'ALLES SELBST BEZAHLT', .36, '#ffe14d'); } },
    // B2 their own engine
    { s: tSie1 - .05, e: tGet - .05, light: () => ({ gold: .3 }), cam: C(tSie1, tGet, -10.0, -9.2, -2),
      draw: t => { bgPass({ shop: true }); desk(.35, -2.5, 1.8); engine(.35, -2.46, 1, t > tSie1 + .3 ? 1 : 0);
        person(bro2({ x: -.95, z: -2.6, face: 1, pose: 'hold', item: 'hammer', expr: t > tMotor ? 'grin' : 'neutral' }));
        if (t > tMotor - .1) stampText(0, -4.6, -2.15, tMotor, 'EIGENER MOTOR!', .5, '#ffe14d'); } },
    // B3 Kitty Hawk: wind and sand
    { s: tGet - .05, e: bc.s, light: () => ({ gold: .05 }), cam: C(tGet, bc.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ dunes: true }); rail(-1.5, 2.5, -2.45); flyer(.4, -.25, -2.48, .95, {}); windLines(-2.3, 12, 12); sandBlow(-2.3);
        person(bro1({ x: -1.4, z: -2.6, face: 1, pose: 'hold', expr: 'smile', lean: -6 }));
        label(0, -4.85, -2.2, tKitty - .1, 'KITTY HAWK', .5, '#ffffff');
        if (t > tWind - .1) label(0, -4.25, -2.2, tWind, t > tSand1 - .1 ? 'VIEL WIND · WEICHER SAND' : 'VIEL WIND', .3, '#ffe14d'); } },
    // C1 coin toss
    { s: bc.s, e: tGew - .05, light: () => ({ gold: .15 }), cam: C(bc.s, tGew, -10.2, -9.4, -2),
      draw: t => { bgPass({ dunes: true }); coinFlip(.0, -2.45, tMuenze - .5);
        person(bro1({ x: -.7, z: -2.6, face: 1, pose: t < tMuenze - .3 ? 'point' : 'idle', expr: 'worried' })); person(bro2({ x: .7, z: -2.6, face: -1, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, t14 - .1, '14. DEZEMBER', .42, '#ffffff');
        if (t > tMuenze - .1) label(0, -4.25, -2.2, tMuenze, 'KOPF ODER ZAHL?', .3, '#ffe14d'); } },
    // C2 Wilbur wins, climbs too steep, crashes into the sand
    { s: tGew - .05, e: bf.s, light: () => ({ gold: .15 }), cam: C(tGew, bf.s, -10.8, -10.2, 2),
      draw: t => { bgPass({ dunes: true }); rail(-3, 0, -2.45);
        const u = ramp(t, tGew + .1, tKracht - tGew - .1); const crash = t > tKracht; let fx, fy, rot;
        if (!crash) { fx = lerp(-1.8, .2, u); fy = -.25 - Math.sin(u * PI * .9) * 1.4 * u; rot = -.5 * Math.sin(u * PI); } else { fx = .5; fy = -.2; rot = .25; }
        flyer(fx, fy, -2.45, .9, { spin: !crash, pilot: 'flatcap', rot });
        if (crash) { puff(.7, -2.4, tKracht, .5); debris(.6, -.4, -2.4, tKracht, 8, 1); }
        person(bro2({ x: -1.5, z: -2.6, face: 1, pose: crash ? 'shock' : 'cheer', expr: crash ? 'shock' : 'grin' }));
        label(0, -4.85, -2.2, tGew - .1, 'WILBUR GEWINNT…', .38, '#ffffff');
        if (t > tSteil - .1) label(0, -4.25, -2.2, tSteil, 'ZU STEIL!', .34, '#ff8a6a');
        if (crash) stampText(.4, -3.4, -2.15, tKracht, 'KRACH!', .6, '#ffe14d'); } },
    // F1 three days later: Orville's turn, strong headwind
    { s: bf.s, e: tFlieger - .05, light: () => ({ gold: .05 }), cam: C(bf.s, tFlieger, -10.4, -9.6, -2),
      draw: t => { bgPass({ dunes: true }); rail(-2.5, 2.5, -2.45); flyer(.1, -.25, -2.48, .95, { pilot: 'derby', spin: t > tStark }); windLines(-2.3, 14, 14);
        person(bro1({ x: 1.6, z: -2.6, face: -1, pose: 'hold', expr: 'worried', lean: 8 })); boxCamera(-1.55, -2.55); person(lifesaver({ x: -1.95, z: -2.6, face: 1, pose: 'push', expr: 'neutral' }));
        label(0, -4.85, -2.2, tDrei - .1, '17. DEZEMBER 1903', .4, '#ffffff');
        if (t > tStark - .1) stampText(0, -4.15, -2.15, tStark, 'GEGENWIND!', .45, '#9ad0ff'); } },
    // F2 lift-off: 12 seconds, 37 meters
    { s: tFlieger - .05, e: bk.s, light: () => ({ gold: .05 }), cam: t => keys(t, [{ t: tFlieger, x: 0, y: -1.6, z: -10.6, hy: 250, roll: -2 }, { t: bk.s, x: .5, y: -2.0, z: -10.0, hy: 250, roll: 2 }]),
      draw: t => { bgPass({ dunes: true }); rail(-3, 1.5, -2.45); const u = ramp(t, tFlieger + .2, bk.s - tFlieger); const fx = lerp(-1.2, 1.9, u), fy = -.25 - ramp(t, tHebt - .1, .9) * 1.1 - Math.sin(T * 3) * .05 * ramp(t, tHebt, .5);
        flyer(fx, fy, -2.45, .9, { spin: true, pilot: 'derby' }); windLines(-2.3, 10, 14, -4, -.3, .6);
        person(bro1({ x: lerp(-1.6, .6, u), z: -2.62, face: 1, walk: T * 12, pose: 'cheer', expr: 'grin' }));
        if (t > tHebt) shutterFlash(tHebt + .1);
        if (t > tHebt - .1) label(0, -4.85, -2.2, tHebt, 'ER HEBT AB!', .44, '#ffffff');
        if (t > t12 - .1) stampText(-.6, -4.1, -2.15, t12, '12 SEK.', .4, '#ffe14d');
        if (t > t37 - .1) stampText(.8, -3.5, -2.15, t37, '37 METER', .4, '#9ae04a'); } },
    // K1 fourth flight: 59 seconds
    { s: bk.s, e: tDann - .05, light: () => ({ gold: .25 }), cam: C(bk.s, tDann, -10.8, -10.0, 2),
      draw: t => { bgPass({ dunes: true }); const fx = lerp(-1.8, 1.8, ramp(t, bk.s, tDann - bk.s + .3)); flyer(fx, -1.5 + Math.sin(T * 2.5) * .1, -2.45, .8, { spin: true, pilot: 'flatcap' });
        person(bro2({ x: -1.4, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' })); person(lifesaver({ x: -.6, z: -2.65, face: 1, pose: 'wave', expr: 'grin' }));
        label(0, -4.85, -2.2, tBeim - .1, 'VIERTER FLUG', .4, '#ffffff');
        if (t > t59 - .1) stampText(0, -4.2, -2.15, t59, '59 SEKUNDEN!', .45, '#ffe14d'); } },
    // K2 a gust wrecks the machine – never flies again
    { s: tDann - .05, e: bt.s, light: () => ({ gold: .35 }), cam: C(tDann, bt.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ dunes: true }); windLines(-2.3, 16, 18, -4, -.3, t > tBoe - .2 ? 1 : .4); const g = ramp(t, tBoe, .9);
        flyer(lerp(.2, .5, g), -.25 - Math.sin(g * PI) * 1.2, -2.45, .9, { rot: g * 2.6 });
        if (t > tBoe + .8) { puff(1.0, -2.4, tBoe + .8, .6); debris(1.0, -.5, -2.4, tBoe + .8, 10, 1.2); }
        person(bro1({ x: -1.5, z: -2.6, face: 1, pose: t > tBoe ? 'shock' : 'idle', expr: t > tBoe ? 'shock' : 'smile' })); person(bro2({ x: -.85, z: -2.62, face: 1, pose: t > tBoe ? 'shock' : 'idle', expr: t > tBoe ? 'shock' : 'smile' }));
        if (t > tBoe - .1) label(0, -4.85, -2.2, tBoe, 'EINE WINDBÖE!', .42, '#ffffff');
        if (t > tNie - .1) stampText(0, -4.15, -2.15, tNie, 'NIE WIEDER GEFLOGEN', .36, '#ff5a4a'); } },
    // T1 telegram to father
    { s: bt.s, e: tUnt - .05, light: () => ({ gold: .45, night: .15 }), cam: C(bt.s, tUnt, -10.2, -9.4, 2),
      draw: t => { bgPass({ wall: '#5a5a6a', wall2: '#52526a' }); desk(-.5, -2.5, 1.8); telegraphKey(-.5, -2.46, Math.sin(T * 14) > .3);
        telegram(.75, -3.0, -2.42, .7, eob((t - tErf + .3) / .4), ['ERFOLG · VIER FLÜGE', 'PRESSE INFORMIEREN', 'WEIHNACHTEN ZU HAUSE'], { reveal: (t - tErf + .2) * 16 });
        person(bro2({ x: -1.3, z: -2.6, face: 1, pose: 'push', expr: 'grin' }));
        label(0, -4.85, -2.2, tTel - .1, 'TELEGRAMM AN DEN VATER', .32, '#ffffff'); } },
    // T2 Orville -> Orevelle
    { s: tUnt - .05, e: tZeit - .05, light: () => ({ gold: .45, night: .2 }), cam: C(tUnt, tZeit, -10.2, -9.4, -2),
      draw: t => { bgPass({ wall: '#6a4a5a', wall2: '#5e4252' }); setLayer(-2.42, 0); telegram(.55, -3.1, -2.42, .75, 1, ['ERFOLG · VIER FLÜGE', 'PRESSE INFORMIEREN', 'WEIHNACHTEN ZU HAUSE', t > tOrev - .1 ? 'OREVELLE' : 'ORVILLE']);
        person(father({ x: -1.2, z: -2.6, face: 1, pose: 'hold', item: 'paper', expr: t > tOrev ? 'shock' : 'neutral' })); qmarks(-1.2, -2.2, -2.2, tOrev + .3, 3, .3);
        label(0, -4.85, -2.2, tUnt - .1, 'UNTERWEGS WIRD AUS ORVILLE…', .26, '#ffffff');
        if (t > tOrev - .1) stampText(.15, -1.6, -2.15, tOrev, 'OREVELLE!', .42, '#ffe14d'); } },
    // T3 hometown newspapers hardly care
    { s: tZeit - .05, e: bz.s, light: () => ({ gold: .4 }), cam: C(tZeit, bz.s, -10.0, -9.2, 2),
      draw: t => { bgPass({}); desk(.5, -2.5, 2.2); newspaper(.55, -2.9, -2.45, .85, 1, ['MARKT · WETTER', 'VEREINE'], { date: 'DEZEMBER 1903', fs: .22 }); tinyArticle(1.05, -2.2, -2.44, eob((t - tKaum + .1) / .3) * .5);
        person(editor({ x: -1.2, z: -2.6, face: 1, pose: 'idle', expr: 'neutral' }));
        label(0, -4.85, -2.2, tZeit - .1, 'DIE ZEITUNGEN DAHEIM?', .34, '#ffffff');
        if (t > tKaum - .1) stampText(0, -4.15, -2.15, tKaum, 'KAUM EINE ZEILE', .42, '#ffe14d'); } },
    // P1 the machine that never flew again?
    { s: bz.s, e: tStueck - .05, light: () => ({ gold: .3, night: .55 }), cam: C(bz.s, tStueck, -10.4, -9.6, -2),
      draw: t => { bgPass({ dunes: true }); flyer(.4, -.25, -2.48, .95, { rot: .08 }); qmarks(.4, -1.8, -2.2, bz.s + .4, 3, .3);
        person(bro1({ x: -1.4, z: -2.6, face: 1, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, bz.s + .1, 'UND DIE MASCHINE?', .42, '#ffffff'); } },
    // P2 a piece of its fabric flies to the Moon 1969
    { s: tStueck - .05, e: tAnd - .05, light: () => ({ night: .3 }), cam: C(tStueck, tAnd, -10.4, -9.6, 2),
      draw: t => { bgPass({ moon: true }); person(astro({ x: -.3, z: -2.6, face: 1, pose: 'hold', item: 'cloth', expr: 'smile' })); sparkle(-.05, -1.15, -2.3, tStueck + .3, .5, 6);
        label(0, -4.85, -2.2, tStueck - .1, 'EIN STÜCK STOFF…', .4, '#ffffff');
        if (t > t1969 - .1) stampText(0, -4.15, -2.15, t1969, '1969: ZUM MOND!', .46, '#ffe14d'); } },
    // P3 another piece on Ingenuity, first flight on Mars 2021
    { s: tAnd - .05, e: tStart - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tAnd, x: 0, y: -1.7, z: -9.8, hy: 250, roll: -2 }, { t: tStart, x: 0, y: -2.2, z: -9.4, hy: 250, roll: 2 }]),
      draw: t => { bgPass({ mars: true }); const up = ramp(t, tMars - .4, 1.2); heli(.2, -up * 1.6 + Math.sin(T * 4) * .03 * up, -2.45, 1.3, t > tIng ? 1 : 0, clamp((t - tAnd) / .5, 0, 1) * (.6 + .4 * Math.sin(T * 6)));
        if (up > 0) puff(.2, -2.44, tMars - .3, .4);
        arrowPath(-.9, -3.4, .1, -1.1 - up * 1.6, -2.3, ramp(t, tAnd + .2, .6), -.3);
        label(-.6, -3.6, -2.2, tAnd + .1, 'STOFF VOM FLYER', .22, '#ffe14d');
        label(0, -4.85, -2.2, tIng - .1, 'INGENUITY', .46, '#ffffff');
        if (t > tMars - .1) stampText(0, -4.2, -2.15, tMars, '2021: ERSTER FLUG AUF DEM MARS', .34, '#ffe14d'); } },
    // P4 its airfield: Wright Brothers Field
    { s: tStart - .05, e: tEine2 - .05, light: () => ({ gold: .2 }), cam: C(tStart, tEine2, -10.2, -9.4, -2),
      draw: t => { bgPass({ mars: true }); signBoard(-.25, -2.5, ['WRIGHT BROTHERS', 'FIELD · MARS'], eob((t - tStart) / .4)); heli(1.35, -1.4 + Math.sin(T * 4) * .05, -2.45, .9, 1, .5);
        if (t > tField - .1) sparkle(-.25, -2.0, -2.3, tField, .35, 7);
        label(0, -4.85, -2.2, tStart - .1, 'SEIN STARTPLATZ:', .4, '#ffffff'); } },
    // P5 one million years? It was 69 days.
    { s: tEine2 - .05, e: bz.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tEine2, x: 0, y: -1.6, z: -10.2, hy: 250, roll: -2 }, { t: t692 + .3, x: 0, y: -1.8, z: -9.2, hy: 250, roll: 2 }, { t: bz.e, x: 0, y: -1.8, z: -9.0, hy: 250, roll: 3 }]),
      draw: t => { bgPass({}); newspaper(.3, -2.9, -2.45, .9, 1, ['FLUGZEUG?', 'IN 1 MILLION', 'JAHREN!'], { fs: .3, cross: ramp(t, tEs, .5) });
        person(editor({ x: -1.35, z: -2.6, face: 1, pose: t > t692 ? 'shock' : 'idle', expr: t > t692 ? 'shock' : 'neutral' }));
        if (t > tMio2 - .1) label(0, -4.85, -2.2, tEine2, '1 MILLION JAHRE?', .4, '#ffffff');
        if (t > t692 - .1) { stampText(.15, -2.0, -2.15, t692, '69 TAGE!', .56, '#ffe14d'); sparkle(.3, -2.0, -2.1, t692, .4, 7); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
