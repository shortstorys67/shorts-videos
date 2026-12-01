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
// Stille Nacht – das Lied, dessen Erfinder niemand kannte
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'priest') { // short dark hair + white clerical collar hint
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'teacher') { // side-parted brown hair with sideburns
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { rect(s * .46 * hw - .04 * hw, top + .25 * HH, .08 * hw, .3 * HH); X.fill(); }
    X.restore(); return; }
  if (t === 'oldteacher') {
    X.beginPath(); X.ellipse(0, top + .22 * HH, .52 * hw, .3 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#e8e4e0', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .47 * hw, top + .42 * HH, .08 * hw, .16 * HH); X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'tyrol') { // green felt hat with feather
    rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#2f5a3a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.34 * hw, top + .11 * HH); X.quadraticCurveTo(-.3 * hw, top - .3 * HH, 0, top - .26 * HH); X.quadraticCurveTo(.3 * hw, top - .3 * HH, .34 * hw, top + .11 * HH); X.closePath(); X.fillStyle = col('#3a6a46', 0, 0); X.fill(); X.stroke();
    rect(-.34 * hw, top + .0 * HH, .68 * hw, .07 * HH); X.fillStyle = '#c8282e'; X.fill();
    X.beginPath(); X.moveTo(.25 * hw, top + .02 * HH); X.quadraticCurveTo(.55 * hw, top - .4 * HH, .45 * hw, top - .62 * HH); X.strokeStyle = col('#f2f2f2', 0, 0); X.lineWidth = .05 * hw; X.stroke();
    X.restore(); return; }
  if (t === 'tyrolw') { // woman: braid bun + headscarf
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .4 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'wig') { // white court wig with side curls
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#f4f2ee', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) for (const k of [0, 1]) { ell(s * .5 * hw, top + (.32 + k * .2) * HH, .09 * hw, .08 * HH); X.fill(); X.stroke(); }
    X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.4 / S;
  if (t === 'guitar') { const cx = (l[0] + r[0]) / 2 - .02, cy = Math.max(l[1], r[1]) + .02;
    X.save(); X.translate(cx, cy); X.rotate(-.55);
    rect(-.03, -.62, .06, .5); X.fillStyle = col('#4a2e1a', 0, 0); X.fill(); X.stroke(); rect(-.045, -.7, .09, .1); X.fill(); X.stroke();
    ell(0, -.05, .13, .12); X.fillStyle = col('#c98a3a', 0, 0); X.fill(); X.stroke(); ell(0, .13, .17, .15); X.fill(); X.stroke();
    ell(0, .0, .045, .045); X.fillStyle = '#2a1a10'; X.fill();
    X.beginPath(); X.moveTo(-.012, -.62); X.lineTo(-.012, .2); X.moveTo(.012, -.62); X.lineTo(.012, .2); X.strokeStyle = '#f2ead8'; X.lineWidth = .006; X.stroke(); X.restore(); return; }
  if (t === 'quill') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .2, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#f6f2ea'; X.fill(); X.stroke(); return; }
  if (t === 'letter') { X.save(); X.translate(r[0], r[1] - .12); X.rotate(.1); rect(-.16, -.2, .32, .24); X.fillStyle = col('#f4ecd6', 0, 0); X.fill(); X.stroke();
    ell(0, -.02, .04, .04); X.fillStyle = '#b02a2a'; X.fill(); X.restore(); return; }
  if (t === 'songbook') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .06; rect(cx - .17, cy - .12, .34, .22); X.fillStyle = col('#f4ecd6', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(cx, cy - .12); X.lineTo(cx, cy + .1); X.stroke(); return; }
  return _item(t, hands, h, p);
};
const mohr = (o) => Object.assign({ c: '#26222e', hat: 'priest', belt: null, shoe: '#1e1a20', seed: 51, h: 1.72, expr: 'smile' }, o);
const gruber = (o) => Object.assign({ c: '#5a4a7a', hat: 'teacher', belt: '#2a2234', shoe: '#2a1e16', seed: 52, h: 1.74, expr: 'smile' }, o);
const oldGruber = (o) => Object.assign({ c: '#4a4060', hat: 'oldteacher', belt: '#2a2234', shoe: '#2a1e16', seed: 53, h: 1.7, expr: 'smile' }, o);
const singer = (o) => Object.assign({ c: '#2a2a3a', hat: 'tyrol', belt: '#c8282e', shoe: '#2a1e16', seed: 54, h: 1.66, expr: 'grin' }, o);
const singerW = (o) => Object.assign({ c: '#2f5a3a', hat: 'tyrolw', belt: '#f2ead8', shoe: '#2a1e16', seed: 55, h: 1.58, expr: 'grin' }, o);
const courtier = (o) => Object.assign({ c: '#2a4a8a', hat: 'wig', belt: '#e0b030', shoe: '#1e1a20', seed: 56, h: 1.74, expr: 'neutral' }, o);
const villager = (o) => Object.assign({ c: '#8a6a3a', hat: 'wool', belt: '#2a2a3a', shoe: '#2a1e16', seed: 57 }, o);
const soldier = (o) => Object.assign({ c: '#6a6a4a', hat: 'helmet', belt: '#3a3222', shoe: '#2a2216', seed: 58, h: 1.7, expr: 'smile' }, o);

// ---------- props ----------
function note(x, y, z, s, t0, i = 0) { // floating eighth note
  if (T < t0) return; const u = (T - t0); const k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0);
  X.save(); X.translate(x + Math.sin(T * 2 + i) * .08, y - u * .15 % 1); X.scale(s * k, s * k); X.rotate(Math.sin(T * 1.6 + i) * .2);
  ell(0, 0, .16, .12, -.4); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.13, -.04); X.lineTo(.13, -.62); X.quadraticCurveTo(.3, -.5, .34, -.3); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke();
  X.restore(); }
function notes(x, y, z, t0, n = 5, spread = 1.6, s = .7) { for (let i = 0; i < n; i++) note(x + (rnd(i * 3 + 1) - .5) * spread, y - rnd(i * 5) * 1.2, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .12, i); }
function sheet(x, y, z, s, k = 1, title = 'STILLE NACHT', who = '', stamp = 0, rot = -.05) { // music sheet
  if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a22'; X.fillText(title, 0, -.5);
  for (let r = 0; r < 4; r++) { const yy = -.36 + r * .22; X.beginPath(); for (let l = 0; l < 5; l++) { X.moveTo(-.4, yy + l * .025); X.lineTo(.4, yy + l * .025); } X.strokeStyle = '#8a7a6a'; X.lineWidth = .006; X.stroke();
    for (let j = 0; j < 6; j++) { ell(-.32 + j * .13, yy + .02 + rnd(r * 9 + j) * .08, .022, .017); X.fillStyle = '#2a2020'; X.fill(); } }
  if (who) { X.font = '800 .085px Poppins'; X.fillStyle = '#7a2a2a'; X.fillText(who, 0, .56); }
  if (stamp > 0) { const q = eob(stamp); X.save(); X.rotate(-.3); X.scale(1 + (1 - q) * 1.4, 1 + (1 - q) * 1.4); X.globalAlpha = q;
    X.font = '800 .17px Poppins'; X.lineWidth = .022; X.strokeStyle = '#c8282e'; const tw = X.measureText('VERSCHOLLEN').width; X.strokeRect(-tw / 2 - .05, -.14, tw + .1, .2); X.fillStyle = '#c8282e'; X.fillText('VERSCHOLLEN', 0, .02); X.restore(); }
  X.restore(); X.textAlign = 'left'; }
function candle(x, y, z, s = 1) { setLayer(z, 0); rect(x - .04 * s, y - .3 * s, .08 * s, .3 * s); fillInk(col('#f4ecd6'), 2, PLUM);
  const fl = 1 + Math.sin(T * 13 + x * 7) * .1; X.beginPath(); X.ellipse(x, y - .37 * s, .035 * s, .07 * s * fl, 0, 0, 2 * PI); X.fillStyle = '#ffd060'; X.fill();
  lightPool(x, y - .37 * s, z, .55 * s, '255,200,120', .45); }
function archWin(x, y, z, w, h, sky) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2, y); X.lineTo(x - w / 2, y - h + w / 2); X.arc(x, y - h + w / 2, w / 2, PI, 0); X.lineTo(x + w / 2, y); X.closePath();
  X.fillStyle = col(sky); X.fill(); ink(3, PLUM); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - h); X.strokeStyle = col('#3a2a20'); lw(3); X.stroke(); }
function organ(x, z, s = 1, chewed = 0) { setLayer(z, 0); const n = 9;
  rect(x - 1.1 * s, -1.6 * s, 2.2 * s, 1.6 * s); fillInk(col('#6a3e24'), 3, PLUM);
  for (let i = 0; i < n; i++) { const px = x + (i - (n - 1) / 2) * .22 * s, ph = (1.2 + Math.abs(i - (n - 1) / 2) * -.15 + 1.0) * s; rect(px - .07 * s, -1.6 * s - ph, .14 * s, ph); fillInk(col('#c8c4cc'), 2.4, PLUM);
    ell(px, -1.6 * s - ph * .25, .04 * s, .025 * s); X.fillStyle = '#2a2a34'; X.fill(); }
  rect(x - .9 * s, -1.25 * s, 1.8 * s, .25 * s); fillInk(col('#f2ead8'), 2, PLUM);
  if (chewed > 0) { for (let i = 0; i < 6 * chewed; i++) { const hx_ = x - .8 * s + rnd(i * 3) * 1.6 * s, hy_ = -.5 * s - rnd(i * 5) * .5 * s; ell(hx_, hy_, .09 * s, .07 * s); X.fillStyle = '#1e140e'; X.fill(); ink(2, PLUM); } } }
function mouse(x, z, s = 1, t0 = 0, dir = 1) { if (T < t0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(dir * s, s);
  const hop = Math.abs(Math.sin(T * 10 + x * 4)) * .03;
  ell(0, -.1 - hop, .16, .1); X.fillStyle = col('#9a9aa8'); X.fill(); ink(2.4, PLUM);
  ell(.15, -.14 - hop, .07, .06); X.fill(); ink(2.4, PLUM); ell(.12, -.21 - hop, .045, .045); X.fillStyle = col('#e8b0b8'); X.fill(); ink(2, PLUM);
  ell(.18, -.15 - hop, .012, .012); X.fillStyle = PLUM; X.fill();
  X.beginPath(); X.moveTo(-.15, -.1 - hop); X.quadraticCurveTo(-.32, -.02, -.36, -.22 - hop); X.strokeStyle = PLUM; lw(2.4); X.stroke(); X.restore(); }
function churchExt(x, z, s = 1) { setLayer(z, 0); // small baroque church with onion tower
  rect(x - 2.2 * s, -3 * s, 4.4 * s, 3 * s); fillInk(col('#efe6d2'), 2.6, PLUM);
  X.beginPath(); X.moveTo(x - 2.5 * s, -3 * s); X.lineTo(x, -4.6 * s); X.lineTo(x + 2.5 * s, -3 * s); X.closePath(); fillInk(col('#7a4a3a'), 2.6, PLUM);
  X.beginPath(); X.moveTo(x - 2.5 * s, -3 * s); X.lineTo(x, -4.6 * s); X.lineTo(x + 2.5 * s, -3 * s); X.lineTo(x + 2.2 * s, -2.9 * s); X.lineTo(x, -4.3 * s); X.lineTo(x - 2.2 * s, -2.9 * s); X.closePath(); X.fillStyle = col('#f4f7fb'); X.fill();
  const tx = x - 2.6 * s; rect(tx - .7 * s, -6.5 * s, 1.4 * s, 6.5 * s); fillInk(col('#efe6d2'), 2.6, PLUM);
  X.beginPath(); X.ellipse(tx, -6.95 * s, .75 * s, .6 * s, 0, 0, 2 * PI); fillInk(col('#3a6a5a'), 2.6, PLUM);
  X.beginPath(); X.moveTo(tx, -7.5 * s); X.lineTo(tx, -8.4 * s); X.moveTo(tx - .2 * s, -8.1 * s); X.lineTo(tx + .2 * s, -8.1 * s); X.strokeStyle = col('#c9a24a'); lw(4); X.stroke();
  ell(tx, -5.4 * s, .3 * s, .3 * s); X.fillStyle = col('#f4ecd6'); X.fill(); ink(2, PLUM);
  for (const wx of [-1.2, 0, 1.2]) { X.beginPath(); X.moveTo(x + wx * s - .3 * s, -1.0 * s); X.lineTo(x + wx * s - .3 * s, -2.0 * s); X.arc(x + wx * s, -2.0 * s, .3 * s, PI, 0); X.lineTo(x + wx * s + .3 * s, -1.0 * s); X.closePath(); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#a8c0dc'); X.fill(); ink(2, PLUM); }
  rect(tx - .35 * s, -1.3 * s, .7 * s, 1.3 * s); fillInk(col('#5a3a22'), 2.2, PLUM); }
function globe(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = col('#3a7ac8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.save(); ell(0, 0, r, r); X.clip();
  for (let i = 0; i < 5; i++) { const a = T * .4 + i * 1.3; const cx = Math.sin(a) * r * .8; if (Math.cos(a) < -.2) continue; ell(cx, (rnd(i * 3) - .5) * r * 1.2, r * .32 * Math.max(.2, Math.cos(a)), r * .25); X.fillStyle = col('#5aa86a', 0, 0); X.fill(); }
  X.restore(); X.restore(); }
function ship(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y + Math.sin(T * 2) * .05); X.rotate(Math.sin(T * 1.5) * .04); X.scale(s, s);
  X.beginPath(); X.moveTo(-1, -.3); X.lineTo(1.1, -.3); X.lineTo(.8, .15); X.lineTo(-.85, .15); X.closePath(); X.fillStyle = col('#5a3a22'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const mx of [-.4, .4]) { X.beginPath(); X.moveTo(mx, -.3); X.lineTo(mx, -1.6); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(mx - .35, -1.45); X.quadraticCurveTo(mx + .05, -1.0, mx - .35, -.5); X.lineTo(mx + .35, -.5); X.quadraticCurveTo(mx + .55, -1.0, mx + .35, -1.45); X.closePath(); X.fillStyle = col('#f4efe2'); X.fill(); X.lineWidth = .03; X.stroke(); }
  X.restore(); }
function sea() { sky(); ridge(1800, '#6a7aa0', -20, 30, 0.0026, 5.3, .3);
  X.setTransform(1, 0, 0, 1, 0, 0); }
function waves(z) { setLayer(z, 0); rect(-40, -.25, 80, 20); X.fillStyle = col('#2a5a8a'); X.fill();
  X.beginPath(); for (let x = -8; x < 8; x += .3) { const y = -.25 + Math.sin(x * 3 + T * 3) * .05; X.moveTo(x, y); X.quadraticCurveTo(x + .15, y - .1, x + .3, y); } X.strokeStyle = col('#cfe4f4'); lw(3); X.stroke(); }
function frame(x, y, z, w, h, inner, fillc = '#3a3046') { setLayer(z, 0); rect(x - w / 2 - .08, y - h / 2 - .08, w + .16, h + .16); fillInk(col('#c9a24a'), 2.6, PLUM); rect(x - w / 2, y - h / 2, w, h); X.fillStyle = col(fillc); X.fill(); ink(2, PLUM); if (inner) inner(); }
function barbedTrench(z) { setLayer(z, 0); rect(-40, -.5, 80, .5); X.fillStyle = col('#5a4a3a'); X.fill(); ink(2.4, PLUM);
  for (let x = -6; x < 6; x += .9) { rect(x - .35, -.85, .7, .35); X.fillStyle = col('#b8a888'); X.fill(); ink(2, PLUM); }
  X.beginPath(); for (let x = -6; x < 6; x += .5) { X.moveTo(x, -1.4); X.lineTo(x, -.85); } X.strokeStyle = col('#4a3a2a'); lw(3); X.stroke();
  X.beginPath(); for (let x = -6; x < 6; x += .1) X.lineTo(x, -1.25 + Math.sin(x * 20) * .05); X.strokeStyle = col('#3a3a40'); lw(1.6); X.stroke(); }

// ---------- worlds ----------
function oberndorf() { sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#e3e9f0'); lhouse(-16, 44, 1.1, '#c9b48a'); lhouse(16, 50, 1.2, '#b9a07a');
  churchExt(3, 34, 1.2);
  for (const [x, s] of [[-20, 1.6], [-14, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  lawn(12, '#e9eef4', -60, 60); }
function churchIn() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#d9cfb8'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 2.4) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#c4b89e'); lw(6); X.stroke();
  for (const wx of [-4.2, 4.2]) archWin(wx, -2.6, 8, 1.3, 3.2, NIGHT > .3 ? '#2a3a78' : '#bcd3ea');
  setLayer(8, 0); rect(-1.2, -2.0, 2.4, 2.0); fillInk(col('#e9dcc0'), 3, PLUM); rect(-1.5, -2.2, 3.0, .25); fillInk(col('#c9a24a'), 3, PLUM);
  X.beginPath(); X.moveTo(0, -4.6); X.lineTo(0, -2.6); X.moveTo(-.5, -4.0); X.lineTo(.5, -4.0); X.strokeStyle = col('#c9a24a'); lw(9); X.stroke();
  for (const cx of [-1.3, 1.3]) candle(cx, -2.2, 8, 1.4);
  floorBoards('#7a6a5a', '#5e5044'); }
function tavern() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2026'); X.fillRect(0, 0, W, H);
  plankWall(8, '#7a5236', '#64422a'); windowAt(-3, -1.6, 8, 1.4, 1.6, NIGHT > .3 ? '#26336a' : '#bcd3ea');
  setLayer(8, 0); for (let i = 0; i < 5; i++) { const bx = 2.2 + i * .25; rect(bx, -3.0, .18, .26); fillInk(col('#c9a24a'), 2, PLUM); }
  rect(2.0, -2.72, 1.6, .08); fillInk(col('#5a3a22'), 2, PLUM);
  floorBoards('#5a3e2a', '#46301e'); }
function hall() { parlor({ wall: '#8a6a9a', wall2: '#7a5a8a' }); setLayer(8, 0); for (const px of [-4, 4]) { rect(px - .35, -16, .7, 16); fillInk(col('#e9dcc0'), 3, PLUM); } }
function farWorld(o = {}) { if (o.church) return churchIn(); if (o.tavern) return tavern(); if (o.parlor) return parlor(o); if (o.hall) return hall(); if (o.sea) return sea();
  if (o.cloud) { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, col('#1e2a5a')); g.addColorStop(1, col('#4a3a7a')); X.fillStyle = g; X.fillRect(0, 0, W, H); return; }
  if (o.trench) { sky(); ridge(1800, '#6a6a78', -40, 40, 0.0026, 5.3, .3); lawn(600, '#d8dde6'); lawn(30, '#e3e8ef'); return; }
  oberndorf(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bpo = B('poem'), bm = B('melody'), bpr = B('premiere'), bw = B('why'), bsp = B('spread'), bb = B('berlin'), bpf = B('proof'), bp = B('payoff');
  const tBer = w('berühmteste'), tWelt = w('Welt'), tProb = w('Problem'), tNiem = w('Niemand'), tGesch = w('geschrieben'),
    t1816 = w('1816'), tHilf = w('Hilfspfarrer'), tMohr = w('Mohr'), tGed = w('Gedicht'), tStille = w('Stille', bpo.s),
    tZwei = w('Zwei', bm.s), tOber = w('Oberndorf'), tLehr = w('Lehrer'), tGrub = w('Gruber'), tMel = w('Melodie'), tStim = w('Stimmen'), tGit1 = w('Gitarre', bm.s),
    tHeil = w('Heiligabend'), tChrist = w('Christmette'), tSing = w('singen'), tErst = w('ersten', bpr.s), tSpielt = w('spielt'),
    tWeiss = w('Weißt'), tWirt = w('Wirtshausinstrument'), tLeg = w('Legende'), tMaus = w('Mäuse'), tOrg = w('Orgel'), tZerf = w('zerfressen'), tBeleg = w('Belegt'), tNicht = w('nicht', bw.s),
    tDann = w('Dann', bsp.s), tOhne = w('ohne', bsp.s), tSaeng = w('Sängerfamilien'), tZill = w('Zillertal'), tEur = w('Europa'), t1839 = w('1839'), tNY = w('York'), tGedr = w('Gedruckt'), tNamen = w('Namen'),
    t1854 = w('1854'), tHof = w('Hofkapelle'), tBerl = w('Berlin'), tSalz = w('Salzburg', bb.s), tIst = w('Ist', bb.s), tHaydn = w('Haydn'), tBruder = w('Bruder'),
    tGreift = w('greift'), tFeder = w('Feder'), tWirk = w('wirklich'), tErlebt = w('erlebt'), tStarb = w('starb'), t1848 = w('1848'),
    tHeute = w('Heute'), t300 = w('300'), t1914 = w('1914'), tSchuetz = w('Schützengräben'), tUnd = w('Und', bp.s), tBew = w('Beweis'), tOrig = w('Original'), tVersch = w('verschollen');
  KICKS = [{ t: tBer, a: 8 }, { t: tNiem, a: 11 }, { t: tGed, a: 7 }, { t: tMel, a: 8 }, { t: tSing, a: 9 }, { t: tWirt, a: 8 }, { t: tMaus, a: 9 }, { t: tNicht, a: 10 }, { t: tNamen, a: 8 },
    { t: tHaydn, a: 10 }, { t: tFeder, a: 7 }, { t: tStarb, a: 7 }, { t: t300, a: 9 }, { t: tOrig, a: 8 }, { t: tVersch, a: 13 }];
  TREMORS = [{ a: tMaus - .1, b: tZerf + .5, amp: 2.4 }, { a: tIst, b: tBruder + .4, amp: 1.6 }, { a: tVersch - .1, b: tVersch + .8, amp: 3 }];
  DANGER = [tNiem, tVersch];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  SHOTS = [
    // 0a hook: night village, church glows, notes rise; sheet with ??? composer
    { s: 0, e: tNiem - .05, light: () => ({ night: .6 }), cam: C(0, tNiem, -12.5, -10.6, -2),
      draw: t => { bgPass({}); snowfall(70); warmGlow(.25, .5, .5);
        notes(0, -2.7, -2.3, tBer, 7, 2.6, .8);
        sheet(.75, -2.6, -2.25, 1.15, eob((t - tWelt + .2) / .4) || 0);
        if (t > tWelt - .1) label(0, -4.35, -2.2, tWelt, 'WELT-HIT NR. 1', .38, '#ffe14d');
        crowdPerson([villager({ x: -1.15, z: -2.6, face: 1, pose: 'idle', expr: 'smile' }), villager({ x: -.45, z: -2.75, face: 1, c: '#5a7a4a', hat: 'beanie', seed: 59, h: 1.55, pose: t > tProb ? 'shock' : 'idle', expr: t > tProb ? 'worried' : 'smile' })]); } },
    // 0b nobody knew who wrote it
    { s: tNiem - .05, e: bpo.s, light: () => ({ night: .6 }), cam: C(tNiem, bpo.s, -10.4, -9.4, 3),
      draw: t => { bgPass({}); snowfall(70);
        sheet(0, -2.9, -2.25, 1.25, 1, 'STILLE NACHT', 'TEXT: ???   MELODIE: ???', 0, .03); qmarks(0, -4.35, -2.2, tNiem, 3, .5);
        crowdPerson([villager({ x: -1.2, z: -2.6, face: 1, pose: 'up', expr: 'shock' }), villager({ x: 1.2, z: -2.6, face: -1, c: '#5a7a4a', hat: 'beanie', seed: 59, pose: 'shock', expr: 'worried' })]);
        if (t > tGesch - .1) label(0, -1.55, -2.15, tGesch, 'WER WAR DAS?', .34, '#ffffff'); } },
    // 1 poem 1816: young priest writes by candle
    { s: bpo.s, e: bm.s, light: () => ({ night: .45 }), cam: C(bpo.s, bm.s, -11.5, -10.0, 2),
      draw: t => { bgPass({ parlor: true, wall: '#5a4a5e', wall2: '#4c3e50' }); warmGlow(.35);
        table(.45, -2.3, 1.5); candle(1.0, -.82, -2.29, 1); sheet(.3, -.98, -2.28, .35, eob((t - tGed + .3) / .3) || 0, 'GEDICHT', '', 0, 1.45);
        if (t > t1816 - .1) label(0, -4.25, -2.2, t1816, '1816', .5, '#ffe14d');
        if (t > tHilf - .1) label(0, -3.8, -2.2, tHilf, 'JOSEPH MOHR, 24', .3, '#ffffff');
        if (t > tStille - .1) { bubbleText(.55, -2.9, -2.2, tStille, '„STILLE NACHT …“', .5, '#fff6c8'); sparkle(.55, -2.9, -2.15, tStille, .5, 6); }
        person(mohr({ x: -.6, z: -2.6, face: 1, pose: 'hold2', item: 'quill', expr: t > tGed ? 'grin' : 'smile' })); } },
    // 2a Oberndorf: Mohr asks teacher Gruber for a melody
    { s: bm.s, e: tStim - .05, light: () => ({ gold: .35 }), cam: C(bm.s, tStim, -12.5, -10.8, -2),
      draw: t => { bgPass({}); snowfall(40);
        if (t > tOber - .1) label(0, -3.8, -2.2, tOber, 'OBERNDORF', .36, '#ffffff');
        if (t > tZwei - .1) label(0, -4.3, -2.2, tZwei, '1818', .5, '#ffe14d');
        person(mohr({ x: -.75, z: -2.6, face: 1, pose: t > tMel ? 'point' : 'hold', item: t < tMel ? 'letter' : null, expr: 'smile' }));
        person(gruber({ x: .6, z: -2.6, face: -1, pose: t > tMel ? 'cheer' : 'idle', expr: t > tMel ? 'grin' : 'smile' }));
        if (t > tLehr - .1) label(.6, -2.4, -2.15, tLehr, 'LEHRER GRUBER', .26, '#ffffff');
        if (t > tMel - .1) { notes(0, -2.6, -2.2, tMel, 6, 1.8, .7); sparkle(0, -3.3, -2.15, tMel, .5, 6); } } },
    // 2b two voices and a guitar
    { s: tStim - .05, e: bpr.s, light: () => ({ gold: .4 }), cam: C(tStim, bpr.s, -10.8, -9.8, 2.5),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a4a', wall2: '#5a4a3c' }); warmGlow(.3);
        person(mohr({ x: -.7, z: -2.6, face: 1, pose: 'hold2', item: 'guitar', expr: 'grin' }));
        person(gruber({ x: .7, z: -2.6, face: -1, pose: 'hold', item: 'songbook', expr: 'grin' }));
        label(0, -4.1, -2.2, tStim, '2 STIMMEN', .4, '#ffffff');
        if (t > tGit1 - .1) { label(0, -3.6, -2.2, tGit1, '+ GITARRE', .4, '#ffe14d'); sparkle(-.6, -1.2, -2.15, tGit1, .4, 6); }
        notes(0, -2.8, -2.2, tStim + .2, 4, 1.6, .55); } },
    // 3a premiere: church exterior at night, Christmas Eve
    { s: bpr.s, e: tSing - .05, light: () => ({ night: .7 }), cam: t => keys(t, [{ t: bpr.s, x: 0, y: -2.6, z: -16, hy: 300, roll: -1.5 }, { t: tSing, x: .1, y: -2.4, z: -14.5, hy: 290, roll: -2.5 }]),
      draw: t => { bgPass({}); snowfall(90);
        churchExt(.6, -2.3, .45); warmGlow(.3, .55, .55);
        if (t > tHeil - .1) label(0, -5.1, -2.2, tHeil, '24.12.1818', .55, '#ffe14d');
        if (t > tChrist - .1) label(0, -4.5, -2.2, tChrist, 'ST. NIKOLA, OBERNDORF', .3, '#ffffff');
        crowdPerson([villager({ x: -1.6, z: -2.0, face: 1, h: 1.75, walk: t * 5, expr: 'smile' }), villager({ x: -2.1, z: -2.1, face: 1, c: '#7a3a5a', hat: 'scarf', seed: 61, h: 1.65, walk: t * 5 + 1, expr: 'smile' })]); } },
    // 3b first performance inside church: Mohr guitar, Gruber singing
    { s: tSing - .05, e: bw.s, light: () => ({ night: .4 }), cam: C(tSing, bw.s, -11.5, -10.2, 2),
      draw: t => { bgPass({ church: true }); warmGlow(.35);
        person(mohr({ x: -.6, z: -2.6, face: 1, pose: 'hold2', item: 'guitar', expr: 'grin' }));
        person(gruber({ x: .6, z: -2.6, face: -1, pose: 'hold', item: 'songbook', expr: 'grin' }));
        notes(0, -3.4, -2.2, tSing, 8, 2.6, .75);
        if (t > tErst - .1) label(0, -4.35, -2.2, tErst, 'URAUFFÜHRUNG!', .42, '#ffe14d');
        if (t > tSpielt - .1) label(0, -3.9, -2.15, tSpielt, 'MOHR AN DER GITARRE', .3, '#ffffff'); } },
    // 4a why guitar: tavern instrument
    { s: bw.s, e: tLeg - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tLeg, -11, -9.8, -2),
      draw: t => { bgPass({ tavern: true }); warmGlow(.3); if (t < tWirt - .1) qmarks(0, -4.0, -2.2, tWeiss, 3, .45);
        table(.9, -2.3, 1.2); for (const mx of [.6, 1.15]) { setLayer(-2.3, 0); rect(mx - .07, -1.08, .14, .26); fillInk(col('#c9a24a'), 2.4, PLUM); }
        person(villager({ x: -.4, z: -2.6, face: 1, c: '#7a3a2a', hat: 'cap', pose: 'hold2', item: 'guitar', expr: 'grin' }));
        if (t > tWirt - .1) { label(0, -3.6, -2.2, tWirt, 'WIRTSHAUS-', .4, '#ffe14d'); label(0, -3.1, -2.2, tWirt + .2, 'INSTRUMENT!', .4, '#ffe14d'); notes(.4, -2.6, -2.2, tWirt, 4, 1.4, .55); } } },
    // 4b legend: mice ate the organ
    { s: tLeg - .05, e: tBeleg - .05, light: () => ({ night: .45 }), cam: C(tLeg, tBeleg, -11, -9.4, 2.5),
      draw: t => { bgPass({ church: true });
        organ(0, -2.5, .75, ramp(t, tZerf - .4, .8));
        if (t > tLeg - .1) label(0, -4.3, -2.2, tLeg, 'DIE LEGENDE:', .36, '#ffffff');
        for (let i = 0; i < 3; i++) mouse(-1.4 + i * .55 + ramp(t, tMaus, 1.5) * .5, -2.3, 1.6, tMaus - .2 + i * .15, 1);
        if (t > tZerf - .1) label(0, -3.85, -2.2, tZerf, 'ORGEL ZERFRESSEN?', .32, '#ffe14d');
        person(gruber({ x: 1.35, z: -2.3, face: -1, pose: 'shock', expr: t > tMaus ? 'shock' : 'worried' })); } },
    // 4c not documented
    { s: tBeleg - .05, e: bsp.s, light: () => ({ night: .45 }), cam: C(tBeleg, bsp.s, -10.5, -9.8, -3),
      draw: t => { bgPass({ church: true });
        organ(0, -2.5, .75, .6); mouse(-.5, -2.3, 1.6, 0, 1);
        if (t > tNicht - .2) { const k = eob((t - tNicht + .2) / .3); setLayer(-2.2, 0); X.save(); X.translate(0, -3.0); X.scale(k, k); X.rotate(-.12);
          X.font = '800 .5px Poppins'; X.textAlign = 'center'; X.lineWidth = .06; const tw = X.measureText('NICHT BELEGT').width; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - .1, -.48, tw + .2, .62);
          X.lineWidth = .12; X.strokeStyle = PLUM; X.strokeText('NICHT BELEGT', 0, 0); X.fillStyle = '#ff5a4a'; X.fillText('NICHT BELEGT', 0, 0); X.restore(); X.textAlign = 'left'; }
        person(gruber({ x: 1.2, z: -2.4, face: -1, pose: 'idle', expr: 'neutral' })); } },
    // 5a song wanders off without its makers: Zillertal singers on the road
    { s: bsp.s, e: t1839 - .05, light: () => ({ gold: .45 }), cam: C(bsp.s, t1839, -12.5, -10.8, 2),
      draw: t => { bgPass({});
        if (t > tOhne - .1) { label(0, -4.3, -2.2, tOhne, 'OHNE SEINE ERFINDER', .32, '#ffffff'); }
        const px = lerp(-1.6, .3, ramp(t, tSaeng - .3, 2.5));
        if (t > tSaeng - .3) crowdPerson([singerW({ x: px - .55, z: -2.65, face: 1, walk: t * 6 + 1, pose: 'hold', item: 'songbook' }), singer({ x: px, z: -2.6, face: 1, walk: t * 6 }), singer({ x: px + .55, z: -2.7, face: 1, c: '#4a3a2a', seed: 62, h: 1.7, walk: t * 6 + 2 })]);
        else { sheet(0, -2.6, -2.25, 1.0, 1, 'STILLE NACHT', '', 0, Math.sin(T * 2) * .1); notes(0, -1.6, -2.2, tDann, 4, 1.6, .6); }
        if (t > tZill - .1) label(0, -3.8, -2.2, tZill, 'ZILLERTALER SÄNGER', .3, '#ffe14d');
        if (t > tEur - .1) { signpost(1.5, -2.45, 'EUROPA →'); notes(px, -2.7, -2.2, tEur, 4, 1.2, .5); }
        snowfall(30); } },
    // 5b 1839 New York by ship
    { s: t1839 - .05, e: tGedr - .05, light: () => ({ gold: .2 }), cam: C(t1839, tGedr, -11.5, -10.4, -2.5),
      draw: t => { bgPass({ sea: true }); waves(-2.2);
        ship(lerp(-.8, .6, ramp(t, t1839, 2.5)), -.25, -2.3, .95);
        { const sx = lerp(-.8, .6, ramp(t, t1839, 2.5)); person(singer({ x: sx - .25, y: -.53 + Math.sin(T * 2) * .05, z: -2.3, h: .85, pose: 'wave' })); person(singerW({ x: sx + .3, y: -.53 + Math.sin(T * 2) * .05, z: -2.3, h: .8, pose: 'hold', item: 'songbook' })); }
        label(0, -4.3, -2.2, t1839, '1839', .5, '#ffe14d');
        if (t > tNY - .2) { label(0, -3.6, -2.2, tNY - .2, 'NEW YORK!', .42, '#ffffff'); sparkle(0, -3.8, -2.15, tNY, .6, 6); }
        notes(lerp(-.8, .6, ramp(t, t1839, 2.5)), -2.4, -2.2, t1839 + .2, 4, 1.0, .5); } },
    // 5c printed without names
    { s: tGedr - .05, e: bb.s, light: () => ({ gold: .3 }), cam: C(tGedr, bb.s, -10.5, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#5a6a7a', wall2: '#4c5c6c' });
        person(villager({ x: -1.15, z: -2.6, face: 1, c: '#4a5a6a', hat: 'cap', pose: t > tNamen ? 'shock' : 'point', expr: t > tNamen ? 'shock' : 'smile' }));
        for (let i = 0; i < 3; i++) sheet(-.3 + i * .78, -2.7 - (i % 2) * .15, -2.25, .78, eob((t - tGedr - i * .2) / .3) || 0, 'STILLE NACHT', t > tNamen ? 'VON: ???' : '', 0, (i - 1) * .08);
        if (t > tNamen - .1) { label(0, -4.15, -2.2, tNamen, 'OHNE NAMEN!', .45, '#ffe14d'); qmarks(.5, -1.45, -2.2, tNamen, 3, .4); } } },
    // 6 Berlin court asks: by Michael Haydn?
    { s: bb.s, e: bpf.s, light: () => ({ gold: .25 }), cam: C(bb.s, bpf.s, -11.5, -9.8, -2),
      draw: t => { bgPass({ hall: true }); warmGlow(.25);
        label(0, -4.35, -2.2, t1854, '1854', .5, '#ffe14d');
        if (t > tBerl - .1) label(0, -3.85, -2.2, tBerl, 'HOFKAPELLE BERLIN', .3, '#ffffff');
        crown(-.65, -2.25, -2.25, .45, eob((t - tHof) / .3) || 0);
        person(courtier({ x: -.65, z: -2.6, face: 1, pose: t > tIst ? 'point' : 'hold', item: t < tIst ? 'letter' : null, expr: t > tIst ? 'worried' : 'neutral' }));
        if (t > tHaydn - .3) { frame(.85, -2.35, -2.3, .9, 1.1, () => { setLayer(-2.3, 0); X.font = '800 .7px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('?', .85, -2.1); X.textAlign = 'left'; });
          label(.85, -3.15, -2.2, tHaydn - .2, 'VON HAYDN?', .34, '#ffe14d'); }
        if (t > tBruder - .1) label(.85, -1.45, -2.15, tBruder, 'BRUDER VON JOSEPH', .2, '#ffffff');
        if (t > tIst - .1 && t < tHaydn - .3) qmarks(.6, -3.1, -2.2, tIst, 3, .4); } },
    // 7a Gruber writes the true story
    { s: bpf.s, e: tErlebt - .05, light: () => ({ night: .5 }), cam: C(bpf.s, tErlebt, -11, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#5a4a5e', wall2: '#4c3e50' }); warmGlow(.35);
        table(.5, -2.3, 1.5); candle(1.05, -.82, -2.29, 1);
        sheet(.35, -.98, -2.28, .35, 1, 'BERICHT', '', 0, 1.45);
        label(0, -4.3, -2.2, bpf.s + .2, '30.12.1854', .45, '#ffe14d');
        if (t > tWirk - .1) bubbleText(-.2, -3.1, -2.2, tWirk, 'ICH WAR’S!', .55, '#fff6c8');
        person(oldGruber({ x: -.55, z: -2.6, face: 1, pose: 'hold2', item: 'quill', expr: 'grin' }));
        if (t > tFeder) sparkle(.3, -1.1, -2.2, tFeder, .4, 6); } },
    // 7b Mohr already dead 1848
    { s: tErlebt - .05, e: bp.s, light: () => ({ night: .55 }), cam: C(tErlebt, bp.s, -10.6, -9.8, -2),
      draw: t => { bgPass({ parlor: true, wall: '#4a3e50', wall2: '#3e3444' });
        frame(0, -3.0, -2.3, 1.0, 1.25, () => { person(mohr({ x: 0, y: -2.45, z: -2.3, h: 1.0, pose: 'idle', expr: 'smile' })); }, '#d8c8a0');
        candle(-.85, -1.9, -2.3, 1.2); candle(.85, -1.9, -2.3, 1.2);
        setLayer(-2.3, 0); rect(-1.2, -1.9, 2.4, .1); fillInk(col('#5a3a22'), 2.4, PLUM);
        if (t > tStarb - .1) label(0, -4.1, -2.2, tStarb, 'JOSEPH MOHR † 1848', .34, '#ffffff');
        person(oldGruber({ x: 1.12, z: -2.6, face: -1, pose: 'idle', expr: 'worried' })); } },
    // 8a today: 300+ languages around the globe
    { s: bp.s, e: t1914 - .05, light: () => ({ night: .35 }), cam: C(bp.s, t1914, -11, -9.8, 2),
      draw: t => { bgPass({ cloud: true }); bigSnowLite();
        globe(0, -3.05, -2.25, .95, eob((t - bp.s) / .4));
        const L = ['Silent Night', 'Douce nuit', 'Noche de paz', 'Cicha noc', 'Astro del ciel', 'Stille Nacht'];
        for (let i = 0; i < L.length; i++) { const a = i / L.length * 2 * PI - PI / 2; if (t > tHeute + i * .25) label(Math.cos(a) * 1.25, -3.05 + Math.sin(a) * 1.35, -2.15, tHeute + i * .25, L[i], .22, i === 5 ? '#ffe14d' : '#ffffff'); }
        if (t > t300 - .1) label(0, -4.95, -2.2, t300, 'ÜBER 300 SPRACHEN', .36, '#ffe14d');
        crowdPerson([singer({ x: -1.2, z: -2.6, face: 1, h: 1.45, pose: 'hold', item: 'songbook' }), villager({ x: -.42, z: -2.7, face: 1, c: '#7a3a5a', hat: 'scarf', seed: 64, h: 1.4, pose: 'hold', item: 'songbook', expr: 'grin' }), villager({ x: .42, z: -2.7, face: -1, c: '#3a6a8a', hat: 'beanie', seed: 65, h: 1.35, pose: 'hold', item: 'songbook', expr: 'grin' }), singerW({ x: 1.2, z: -2.6, face: -1, h: 1.4, pose: 'hold', item: 'songbook' })]); } },
    // 8b 1914 trenches
    { s: t1914 - .05, e: tUnd - .05, light: () => ({ night: .6 }), cam: C(t1914, tUnd, -11.5, -10.5, -2),
      draw: t => { bgPass({ trench: true }); barbedTrench(-2.0); snowfall(60);
        label(0, -4.3, -2.2, t1914, 'WEIHNACHTEN 1914', .4, '#ffe14d');
        crowdPerson([soldier({ x: -1.1, z: -2.6, face: 1, pose: 'hold', expr: 'grin' }), soldier({ x: 1.1, z: -2.6, face: -1, c: '#7a6a4a', seed: 63, pose: 'hold', expr: 'grin' })]);
        notes(0, -2.7, -2.2, t1914 + .3, 7, 2.6, .65); } },
    // 8c payoff: original proof is lost
    { s: tUnd - .05, e: bp.e, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tUnd, x: 0, y: -1.5, z: -11, hy: 250, roll: 2 }, { t: tVersch, x: 0, y: -1.6, z: -9.6, hy: 245, roll: 3.5 }, { t: bp.e, x: 0, y: -1.6, z: -9.3, hy: 245, roll: 4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#5a6a7a', wall2: '#4c5c6c' });
        const fade = 1 - ramp(t, tOrig, 1.0) * .55;
        setLayer(-2.25, 0); X.save(); X.globalAlpha = fade; X.restore();
        sheet(.15, -2.8, -2.25, 1.35, 1, 'BERICHT 1854', 'F. X. GRUBER', ramp(t, tVersch - .05, .35), .04);
        if (t > tBew - .1 && t < tVersch) qmarks(.15, -4.2, -2.2, tBew, 3, .45);
        person(oldGruber({ x: -1.15, z: -2.6, face: 1, pose: t > tVersch ? 'up' : 'point', expr: t > tVersch ? 'shock' : 'smile' }));
        if (t > tVersch + .5) bubbleText(-.75, -2.35, -2.2, tVersch + .5, 'NA TOLL …', .4, '#fff6c8'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
function bigSnowLite() { X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 40; i++) { const x = (rnd(i * 3 + 1) * W + Math.sin(T * .6 + i) * 30) % W, y = (rnd(i * 7 + 2) * H + T * 40) % H; X.fillStyle = `rgba(255,240,200,${.3 + .4 * rnd(i)})`; X.beginPath(); X.arc(x, y, 2 + rnd(i * 5) * 3, 0, 2 * PI); X.fill(); } }
build();
window.render = render;
