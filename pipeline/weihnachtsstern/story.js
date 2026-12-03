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
// Der Weihnachtsstern ist krank – und genau deshalb so buschig
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'straw') { ell(0, top + .18 * HH, .82 * hw, .1 * HH); X.fillStyle = col('#e2c27a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .14 * HH, .4 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#e8cc88', 0, 0); X.fill(); X.stroke();
    rect(-.4 * hw, top + .04 * HH, .8 * hw, .08 * HH); X.fillStyle = col('#3a7a4a', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'labhair') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#5a3a26', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(.08 * hw + s * .13 * hw, hy, .1 * hw, .1 * hw); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.beginPath(); X.moveTo(.03 * hw, hy); X.lineTo(.13 * hw, hy); X.stroke(); X.restore(); return; }
  if (t === 'sailor') { ell(0, top + .14 * HH, .46 * hw, .2 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); rect(-.46 * hw, top + .1 * HH, .92 * hw, .1 * HH); X.fillStyle = col('#2a3a6a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'knife') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .08, r[1] - .28); X.strokeStyle = '#d8dce6'; X.lineWidth = .04; X.stroke(); rect(r[0] - .03, r[1] - .02, .06, .12); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); return; }
  if (t === 'pot') { poinsettia(r[0] + .05, r[1] + .02, .45, { bush: 1, red: 1, wob: 0 }); return; }
  if (t === 'card') { rect(r[0] - .16, r[1] - .32, .32, .3); X.fillStyle = '#fff4d8'; X.fill(); X.stroke(); X.font = '800 .07px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText('GUTE', r[0], r[1] - .2); X.fillText('BESSERUNG', r[0], r[1] - .11); X.textAlign = 'left'; return; }
  return _item(t, hands, h, p);
};
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.62, expr: 'smile' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.25, c: '#2f8a5a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const botanist = (o) => Object.assign({ c: '#8a7a52', hat: 'fedora', belt: '#5a3a22', shoe: '#3a2a1e', seed: 31, h: 1.76, expr: 'smile', must: '#4a3020' }, o);
const sailor = (o) => Object.assign({ c: '#2a4a7a', hat: 'sailor', belt: null, shoe: '#1e1a20', seed: 32, h: 1.74, expr: 'grin' }, o);
const gardener = (o) => Object.assign({ c: '#3a6a8a', hat: 'straw', belt: '#7a5a3a', shoe: '#3a2a1e', seed: 33, h: 1.74, expr: 'smile' }, o);
const gardener2 = (o) => Object.assign({ c: '#a8603a', hat: 'cap', belt: null, shoe: '#3a2a1e', seed: 34, h: 1.66, expr: 'grin' }, o);
const scientist = (o) => Object.assign({ c: '#eef2f6', hat: 'labhair', belt: null, shoe: '#2a2a32', seed: 35, h: 1.72, expr: 'smile' }, o);

// ---------- the plant ----------
const GRN = hx('#3e8a4a'), RED = hx('#d8243a'), DGRN = hx('#2a6a3a');
function bractStar(cx, cy, r, red, rot = 0, n = 7) {
  X.lineWidth = 2.4 / S; X.strokeStyle = PLUM;
  for (let pass = 0; pass < 2; pass++) { const rr = pass ? r : r * 1.25, cc = pass ? mix3(GRN, RED, red) : DGRN, a0 = rot + (pass ? 0 : PI / n);
    if (!pass && red < .05) continue;
    for (let i = 0; i < n; i++) { const a = a0 + i * 2 * PI / n, tx = cx + Math.cos(a) * rr, ty = cy + Math.sin(a) * rr * .8, nx = -Math.sin(a) * rr * .3, ny = Math.cos(a) * rr * .3 * .8;
      X.beginPath(); X.moveTo(cx, cy); X.quadraticCurveTo((cx + tx) / 2 + nx, (cy + ty) / 2 + ny, tx, ty); X.quadraticCurveTo((cx + tx) / 2 - nx, (cy + ty) / 2 - ny, cx, cy);
      X.fillStyle = col(cc, 0, 0); X.fill(); X.stroke(); } }
  if (red > .5) for (let i = 0; i < 5; i++) { ell(cx + Math.cos(i * 1.3) * r * .13, cy + Math.sin(i * 1.3) * r * .1, r * .07, r * .07); X.fillStyle = '#ffd23a'; X.fill(); X.stroke(); }
}
function potShape(x, y, s, c = '#c8282e') { rect(x - .17 * s, y - .28 * s, .34 * s, .06 * s); X.beginPath(); X.moveTo(x - .19 * s, y - .3 * s); X.lineTo(x + .19 * s, y - .3 * s); X.lineTo(x + .14 * s, y); X.lineTo(x - .14 * s, y); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); rect(x - .2 * s, y - .33 * s, .4 * s, .07 * s); X.fillStyle = col(c, .25, 0); X.fill(); X.stroke(); }
// o.bush 0..1 (0 = leggy single stem), o.red 0..1, o.grow (branch count override), o.sick (thermometer), o.bandage
function poinsettia(x, y, s, o = {}) {
  const bush = o.bush ?? 1, red = o.red ?? 1, wob = o.wob ?? .03; X.save(); X.translate(x, y); X.rotate(Math.sin(T * 1.6 + x * 5) * wob); X.translate(-x, -y);
  const by = y - .28 * s;
  if (bush < .5) { // leggy: tall thin stem, few leaves, one star on top
    const hh = (o.tall || 1.1) * s; X.beginPath(); X.moveTo(x, by); X.quadraticCurveTo(x + .08 * s, by - hh * .5, x - .02 * s, by - hh); X.strokeStyle = col('#4a6a32', 0, 0); X.lineWidth = .035 * s; X.stroke();
    for (const [k, sd] of [[.3, 1], [.55, -1], [.75, 1]]) { const lx = x + .03 * s, ly = by - hh * k; X.beginPath(); X.ellipse(lx + sd * .1 * s, ly, .11 * s, .045 * s, sd * -.4, 0, 2 * PI); X.fillStyle = col(GRN, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
    bractStar(x - .02 * s, by - hh, .2 * s, red, .3);
  } else {
    const n = o.n ?? Math.round(3 + bush * 6), g = o.grow ?? 1;
    const tips = [];
    for (let i = 0; i < n; i++) { const u = n === 1 ? .5 : i / (n - 1), a = -PI / 2 + (u - .5) * 2.0 + (rnd(i * 7 + 3) - .5) * .3, L = (.32 + .18 * rnd(i * 5 + 1)) * s * (i % 2 ? .8 : 1);
      const k = clamp(g * n - i, 0, 1); if (k <= 0) continue; tips.push([x + Math.cos(a) * L * k, by + Math.sin(a) * L * k * .85 - .08 * s, k, i]); }
    X.strokeStyle = col('#4a6a32', 0, 0); X.lineWidth = .03 * s; for (const [tx, ty] of tips) { X.beginPath(); X.moveTo(x, by); X.quadraticCurveTo(x, (by + ty) / 2, tx, ty); X.stroke(); }
    tips.sort((a, b) => b[1] - a[1]); // back to front (lowest first)
    for (const [tx, ty, k, i] of tips) bractStar(tx, ty, .19 * s * eob(k), red, i * .7);
  }
  if (o.pot !== false) potShape(x, y, s, o.potc || '#c8282e');
  if (o.sick) { const k = eob(o.sick); X.save(); X.translate(x + .22 * s, by - .35 * s); X.rotate(.5); X.scale(k, k); rect(-.025 * s, -.3 * s, .05 * s, .3 * s); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
    rect(-.012 * s, -.2 * s, .024 * s, .2 * s); X.fillStyle = '#e02a2a'; X.fill(); ell(0, 0, .04 * s, .04 * s); X.fill(); X.stroke(); X.restore(); }
  if (o.bandage) { X.save(); X.translate(x - .05 * s, by - .05 * s); X.rotate(-.3); rect(-.12 * s, -.03 * s, .24 * s, .06 * s); X.fillStyle = '#f4d8b0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); }
  X.restore();
}
function plant(x, z, s, o = {}, y = 0) { setLayer(z, 0); if (y === 0) { ell(x, 0, .2 * s, .04); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill(); } poinsettia(x, y, s, o); }
function wildShrub(x, z, s) { setLayer(z, 0); // several tall thin stems, few red tops
  for (let i = 0; i < 5; i++) { const dx = (i - 2) * .22 * s, hh = (2.2 + rnd(i * 3) * .8) * s; X.beginPath(); X.moveTo(x + dx * .3, 0); X.quadraticCurveTo(x + dx * 1.4, -hh * .5, x + dx * 2.2, -hh); X.strokeStyle = col('#6a5a3a', 0, 0); X.lineWidth = .06 * s; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
    for (const k of [.4, .65]) { const lx = x + dx * (.3 + 1.9 * k), ly = -hh * k; X.beginPath(); X.ellipse(lx + .14 * s, ly, .16 * s, .06 * s, -.4, 0, 2 * PI); X.fillStyle = col(GRN, 0, 0); X.fill(); X.stroke(); }
    bractStar(x + dx * 2.2, -hh, .3 * s, 1, i); }
}
function arrowUp(x, y0, y1, z, k = 1, c = '#ffe14d') { if (k <= 0) return; setLayer(z, 0); const yy = lerp(y0, y1, k); X.beginPath(); X.moveTo(x, y0); X.lineTo(x, yy); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = c; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(x - .12, yy + .14); X.lineTo(x, yy); X.lineTo(x + .12, yy + .14); X.strokeStyle = PLUM; X.lineWidth = .09; X.stroke(); X.strokeStyle = c; X.lineWidth = .05; X.stroke(); }
function pointer(x0, y0, x1, y1, z, k = 1) { if (k <= 0) return; setLayer(z, 0); const xx = lerp(x0, x1, k), yy = lerp(y0, y1, k); X.beginPath(); X.moveTo(x0, y0); X.lineTo(xx, yy); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = .035; X.stroke(); ell(xx, yy, .05, .05); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
function ship(x, z, s) { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 1.4) * .08 * s); X.rotate(Math.sin(T * 1.1) * .02);
  X.beginPath(); X.moveTo(-3 * s, -1.2 * s); X.lineTo(3.4 * s, -1.2 * s); X.lineTo(2.6 * s, .2 * s); X.lineTo(-2.4 * s, .2 * s); X.closePath(); fillInk(col('#6a3e26'), 3, PLUM);
  rect(-2.8 * s, -1.2 * s, 6 * s, .25 * s); fillInk(col('#c8a040'), 2.4, PLUM);
  for (const mx of [-1.2, 1.2]) { rect(mx * s - .06 * s, -6 * s, .12 * s, 4.8 * s); fillInk(col('#4a3020'), 2.4, PLUM);
    X.beginPath(); X.moveTo(mx * s + .1 * s, -5.6 * s); X.quadraticCurveTo(mx * s + 1.6 * s, -4.2 * s, mx * s + .1 * s, -2.0 * s); X.closePath(); fillInk(col('#f2ead8'), 2.4, PLUM); }
  X.beginPath(); X.moveTo(-1.1 * s, -6 * s); X.lineTo(-1.1 * s, -6.6 * s); X.lineTo(-.4 * s, -6.35 * s); X.lineTo(-1.1 * s, -6.1 * s); fillInk(col('#c8282e'), 2, PLUM);
  X.restore(); }
function waves(z, c = '#3a78b0') { setLayer(z, 0); for (let r = 0; r < 3; r++) { X.beginPath(); for (let x = -30; x <= 30; x += .4) X.lineTo(x, -.1 + r * .5 + Math.sin(x * 1.5 + T * 2 + r) * .08); X.strokeStyle = col('#bfe0f4'); lw(3); X.stroke(); } }
function crateP(x, z, s, txt, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k);
  rect(-.5, -.6, 1, .6); X.fillStyle = col('#c8a06a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  for (let i = 0; i < 3; i++) poinsettia(-.3 + i * .3, -.6, .45, { bush: 0, red: 1, tall: .9, pot: false });
  X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#7a2a1a'; X.fillText(txt, 0, -.25); X.textAlign = 'left'; X.restore(); }
function moonClock(x, y, z, n, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, .42, .42); X.fillStyle = '#1e2a5a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.arc(0, 0, .42, -PI / 2, -PI / 2 + 2 * PI * (n % 1)); X.lineTo(0, 0); X.closePath(); X.fillStyle = 'rgba(255,225,77,.35)'; X.fill();
  ell(-.06, -.04, .2, .2); X.fillStyle = '#f6f0d8'; X.fill(); ell(.03, -.1, .17, .17); X.fillStyle = '#1e2a5a'; X.fill();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText('NACHT ' + Math.floor(n), 0, .7); X.fillStyle = '#ffe14d'; X.fillText('NACHT ' + Math.floor(n), 0, .7); X.textAlign = 'left'; X.restore(); }
function microscope(x, z, s, y = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s;
  rect(-.3, -.1, .6, .1); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.15, -.1); X.quadraticCurveTo(.3, -.5, .05, -.75); X.lineWidth = .08; X.strokeStyle = col('#2a2a3a', 0, 0); X.stroke(); X.lineWidth = 3 / S / s; X.strokeStyle = PLUM;
  rect(-.25, -.42, .4, .05); X.fillStyle = col('#8a8a9a', 0, 0); X.fill(); X.stroke();
  X.save(); X.translate(-.02, -.75); X.rotate(-.4); rect(-.06, -.05, .12, .5); X.fillStyle = col('#e8e8f0', 0, 0); X.fill(); X.stroke(); rect(-.04, -.15, .08, .12); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke(); X.restore();
  X.restore(); }
function bacteriaView(x, y, z, r, k, t0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = '#e8f6e0'; X.fill(); X.save(); X.clip();
  for (let i = 0; i < 9; i++) { const bx = (rnd(i * 3) - .5) * r * 1.4 + Math.sin(T * 1.3 + i) * .06, byy = (rnd(i * 5) - .5) * r * 1.4 + Math.cos(T * 1.1 + i) * .06, br = r * (.12 + rnd(i * 7) * .08);
    X.beginPath(); for (let j = 0; j <= 16; j++) { const a = j / 16 * 2 * PI, rr = br * (1 + .18 * Math.sin(a * 3 + T * 4 + i)); X.lineTo(bx + Math.cos(a) * rr, byy + Math.sin(a) * rr * .85); } X.closePath();
    X.fillStyle = ['#b06ad0', '#9a5ac8', '#c87ae0'][i % 3]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    ell(bx - br * .25, byy - br * .2, br * .14, br * .14); X.fillStyle = '#ffffff'; X.fill(); ell(bx + br * .2, byy - br * .2, br * .14, br * .14); X.fill();
    ell(bx - br * .22, byy - br * .18, br * .06, br * .06); X.fillStyle = PLUM; X.fill(); ell(bx + br * .23, byy - br * .18, br * .06, br * .06); X.fill();
    X.beginPath(); X.arc(bx, byy + br * .1, br * .25, .2 * PI, .8 * PI); X.lineWidth = .025; X.stroke(); }
  X.restore(); ell(0, 0, r, r); X.strokeStyle = PLUM; X.lineWidth = .12; X.stroke(); X.strokeStyle = '#c8ccd8'; X.lineWidth = .06; X.stroke(); X.restore(); }
function shelf() { setLayer(-2.36, 0); rect(-1.9, -.75, 3.8, .1); fillInk(col('#8a6a4a', 0, 0), 2, PLUM); for (const lx of [-1.8, 0, 1.75]) { rect(lx - .04, -.65, .08, .65); fillInk(col('#6a4a32', 0, 0), 2, PLUM); } }
function shelfPlants(z, y, n, x0, dx, o = {}) { for (let i = 0; i < n; i++) plant(x0 + i * dx, z, o.s || .55, Object.assign({ bush: 1, red: 1, wob: .02, sick: o.sick ? clamp((T - o.sick - i * .08) / .3, 0, 1) : 0 }, o.p || {}), y); }

function zzz(x, y, z, t0, s = 1) { if (T < t0) return; setLayer(z, 0); X.font = `800 ${.32 * s}px Poppins`; X.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const u = ((T - t0) * .6 + i / 3) % 1; X.globalAlpha = Math.sin(u * PI); X.lineWidth = .06 * s; X.strokeStyle = PLUM; X.strokeText('z', x + u * .5 * s, y - u * .8 * s); X.fillStyle = '#bfe8ff'; X.fillText('z', x + u * .5 * s, y - u * .8 * s); }
  X.globalAlpha = 1; X.textAlign = 'left'; }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function xtree(x, z, s) { pine(z, x, s); setLayer(z, 0); for (let i = 0; i < 10; i++) { const yy = -1.1 * s - rnd(i * 3) * 3.2 * s, ww = (1.3 - (-yy / s - 1) * .3) * s; ell(x + (rnd(i * 5) - .5) * ww, yy, .07 * s, .07 * s); X.fillStyle = ['#e04a3a', '#f0c030', '#4a8ae0'][i % 3]; X.fill(); ink(1.6, PLUM); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? .1 * s : .25 * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * r, -4.75 * s + Math.sin(a) * r); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM); }
// ---------- worlds ----------
function home(o = {}) { parlor({ wall: o.wall || '#7d5f7a', wall2: o.wall2 || '#6c4f69' }); }
function mexico() { sky(); ridge(4200, '#b08a6a', -260, 220, 0.0012, 2.1, .5); ridge(1800, '#c89a6a', -70, 70, 0.0026, 5.3, .3); lawn(600, '#d8b07a');
  for (let i = 0; i < 16; i++) { const x = -260 + i * 34 + rnd(i) * 12, s = 5 + rnd(i * 3) * 4; setLayer(300); rect(x - .3 * s, -3 * s, .6 * s, 3 * s); X.fillStyle = col('#5a8a4a'); X.fill(); ink(2, PLUM);
    rect(x - 1.1 * s, -1.9 * s, .4 * s, 1 * s); X.fill(); ink(2, PLUM); rect(x + .7 * s, -2.3 * s, .4 * s, 1 * s); X.fill(); ink(2, PLUM); }
  lawn(40, '#d8b884'); for (let i = 0; i < 6; i++) wildShrub(-26 + i * 10 + rnd(i) * 3, 30, 1.6);
  lawn(10, '#e0c08e', -60, 60); }
function harbor() { sky(); ridge(4200, '#7a8aa8', -150, 120, 0.0012, 2.1, .5); lawn(600, '#3a78b0'); waves(60); ship(-5, 22, 1.1); lawn(14, '#8a6a4a', -60, 60);
  setLayer(13, 0); for (let x = -40; x < 40; x += .9) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, .4); X.strokeStyle = col('#6a4a32'); lw(3); X.stroke(); } }
function greenhouse(o = {}) { sky(); ridge(1800, o.de ? '#8aa0b8' : '#a8b870', -60, 60, 0.0026, 5.3, .3); lawn(600, o.de ? '#9aaa8a' : '#b8c880');
  setLayer(9, 0); for (let x = -40; x <= 40; x += 2.2) { rect(x - .05, -9, .1, 9); X.fillStyle = col('#e8eef2'); X.fill(); ink(2, PLUM); }
  for (const y of [-3, -6, -9]) { rect(-40, y - .05, 80, .1); X.fillStyle = col('#e8eef2'); X.fill(); ink(2, PLUM); }
  rect(-40, -9, 80, 9); X.fillStyle = 'rgba(220,240,255,.18)'; X.fill();
  for (const z of [8, 6.5, 5]) { setLayer(z, 0); rect(-40, -.75, 80, .12); fillInk(col('#8a6a4a'), 2, PLUM); for (let i = 0; i < 40; i++) poinsettia(-16 + i * .8, -.75, .5, { bush: 1, red: o.green ? 0 : 1, wob: .01 }); }
  lawn(4, o.de ? '#7a6a5a' : '#9a7a5a', -40, 40); }
function lab() { parlor({ wall: '#5a7a8a', wall2: '#4c6a7a' }); setLayer(7.9, 0);
  for (const y of [-2.6, -3.6]) { rect(-4, y, 8, .1); fillInk(col('#8a6a4a'), 2, PLUM); for (let i = 0; i < 8; i++) { rect(-3.6 + i * .95, y - .4, .22, .4); X.fillStyle = col(['#8ad0a0', '#d08aa0', '#a0b0e0'][i % 3]); X.fill(); ink(2, PLUM); } } }
function farWorld(o = {}) { if (o.mexico) return mexico(); if (o.harbor) return harbor(); if (o.gh) return greenhouse(o); if (o.lab) return lab(); return home(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwi = B('wild'), bw = B('why'), be = B('ecke'), br = B('reveal'), bs = B('science'), bz = B('payoff');
  const tWS = w('Weihnachtsstern'), tFen = w('Fensterbank'), tKrank = w('krank'), tUnd = w('Und'), tDesh = w('deshalb'), tSchoen = w('schön'),
    tMex = w('Mexiko'), tDuerr = w('dürrer'), tMeter = w('Meter'), tVor = w('Vor'), t200 = w('zweihundert'), tPoin = w('Poinsett'), tHause = w('Hause'), tDaher = w('Daher'), tPoin2 = w('Poinsettia'),
    tWeiss = w('Weißt'), tAdv = w('Advent'), tZaehlt = w('zählt'), tNaechte = w('Nächte'), tErst = w('Erst'), t12 = w('zwölf'), tDunkel = w('dunkel'), tFaerb = w('färben'), tDenn = w('Denn'), tBlueten = w('Blüten'), tEcht = w('echten'), tKnub = w('Knubbel'),
    tKal = w('Kalifornien'), tEcke = w('Ecke'), tStar = w('Weihnachts-Star'), tIhre = w('Ihre'), tBusch = w('buschig'), tDuerr2 = w('dürr', be.s), tWie = w('Wie'), tNiem = w('niemandem'), tZeit = w('Zeitweise'), t90 = w('neunzig'), tAmer = w('Amerika'),
    tDann = w('Dann'), tForsch = w('Forscher'), tPfr = w('pfropft'), tPloetz = w('plötzlich'), tIrg = w('Irgendetwas'), tSpringt = w('springt'),
    t1997 = w('1997'), tBakt = w('Bakterien'), tZell = w('Zellwand'), tPhyto = w('Phytoplasmen'), tSie = w('Sie', bs.s), tHorm = w('Hormone'), tVerzw = w('verzweigt'), tVerr = w('verrückt'),
    tAllein = w('Allein'), tDeu = w('Deutschland'), t18 = w('achtzehn'), tMio = w('Millionen'), tBusch2 = w('buschigen'), tInf = w('Infektion'), tDein = w('Dein'), tPat = w('Patient'), tGute = w('Gute'), tLieber = w('Lieber'), tNicht = w('nicht', tLieber);
  KICKS = [{ t: tWS, a: 6 }, { t: tKrank, a: 12 }, { t: tSchoen, a: 7 }, { t: tMex, a: 6 }, { t: tMeter, a: 7 }, { t: tPoin2, a: 8 }, { t: tZaehlt, a: 7 }, { t: tDunkel, a: 7 }, { t: tBlueten, a: 9 }, { t: tKnub, a: 7 },
    { t: tEcke, a: 7 }, { t: tBusch, a: 7 }, { t: tNiem, a: 10 }, { t: t90, a: 10 }, { t: tPfr, a: 8 }, { t: tPloetz, a: 9 }, { t: tSpringt, a: 11 }, { t: t1997, a: 7 }, { t: tPhyto, a: 10 }, { t: tVerr, a: 11 },
    { t: tMio, a: 9 }, { t: tInf, a: 11 }, { t: tPat, a: 13 }, { t: tNicht, a: 12 }];
  TREMORS = [{ a: tKrank - .2, b: tKrank + .8, amp: 2 }, { a: tIrg - .2, b: tSpringt + .8, amp: 1.8 }, { a: tVerzw - .3, b: tVerr + .9, amp: 2.4 }];
  DANGER = [tKrank, tSpringt, tInf];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const living = (n = 0) => { bgPass({ wall: '#7d5f7a', wall2: '#6c4f69' }); warmGlow(.35); };
  SHOTS = [
    // 0a hook – plant on the windowsill is sick
    { s: 0, e: tUnd - .05, light: () => ({ night: .45 }), cam: C(0, tUnd, -11.2, -9.9, -2),
      draw: t => { living(); table(.35, -2.45, 1.6, '#6a4630'); plant(.35, -2.44, .9, { bush: 1, red: 1, sick: t > tKrank ? (t - tKrank) / .3 : 0 }, -.82);
        person(lady({ x: -1.0, z: -2.62, face: 1, pose: t > tKrank ? 'shock' : 'point', expr: t > tKrank ? 'shock' : 'smile' }));
        if (t > tWS - .1) label(0, -4.45, -2.2, tWS, 'DER WEIHNACHTSSTERN', .27, '#ffe14d');
        if (t > tKrank - .1) { stampText(0, -3.8, -2.15, tKrank, 'IST KRANK!', .44); qmarks(-1.0, -2.2, -2.2, tKrank + .2, 3, .3); } } },
    // 0b … and that's why it looks so good
    { s: tUnd - .05, e: bwi.s, light: () => ({ gold: .35 }), cam: C(tUnd, bwi.s, -10.6, -9.6, 2.5),
      draw: t => { living(); table(.35, -2.45, 1.6, '#6a4630'); plant(.35, -2.44, .9, { bush: 1, red: 1, sick: 1 }, -.82);
        person(kid({ x: -.95, z: -2.6, face: 1, pose: t > tSchoen ? 'cheer' : 'point', expr: 'grin' }));
        if (t > tDesh - .1) label(0, -4.45, -2.2, tDesh, 'UND DESHALB', .38, '#ffffff');
        if (t > tSchoen - .1) { label(0, -3.9, -2.2, tSchoen, 'SO SCHÖN?!', .5, '#ffe14d'); sparkle(.35, -1.6, -2.15, tSchoen, .8, 8); } } },
    // 1a Mexico – wild, leggy, meters tall
    { s: bwi.s, e: tVor - .05, light: () => ({ gold: .15 }), cam: C(bwi.s, tVor, -11.6, -10.4, -2),
      draw: t => { bgPass({ mexico: true });
        wildShrub(.55, -2.5, .95); person(botanist({ x: -1.0, z: -2.62, face: 1, pose: t > tMeter ? 'shock' : 'point', expr: t > tMeter ? 'shock' : 'smile' }));
        if (t > tMex - .1) label(0, -4.45, -2.2, tMex, 'MEXIKO', .56, '#ffe14d');
        if (t > tDuerr - .1) label(-.4, -3.85, -2.2, tDuerr, 'WILD: DÜRR & LANG', .3, '#ffffff');
        if (t > tMeter - .3) { arrowUp(1.55, 0, -3.0, -2.3, ramp(t, tMeter - .3, .5)); label(1.55, -3.3, -2.2, tMeter, 'METERHOCH', .24, '#ffe14d'); } } },
    // 1b ~200 years ago – envoy ships plants home
    { s: tVor - .05, e: tDaher - .05, light: () => ({ gold: .45 }), cam: C(tVor, tDaher, -11.2, -10, 2),
      draw: t => { bgPass({ harbor: true });
        const c = ramp(t, tPoin, .9); crateP(lerp(-.2, .7, c), -2.5, .9, 'MEXIKO → USA');
        person(sailor({ x: -.95, z: -2.62, face: 1, pose: 'push', walk: t * 7 }));
        if (t > t200 - .2) label(0, -4.45, -2.2, t200 - .2, 'VOR FAST 200 JAHREN', .34, '#ffe14d');
        if (t > tPoin - .1) label(0, -3.95, -2.2, tPoin, 'US-GESANDTER POINSETT', .26, '#ffffff');
        if (t > tHause - .1) label(.7, -2.05, -2.2, tHause, 'AB NACH HAUSE!', .2, '#bfe8ff'); } },
    // 1c hence the name Poinsettia
    { s: tDaher - .05, e: bw.s, light: () => ({ gold: .4 }), cam: C(tDaher, bw.s, -10.6, -9.7, -2),
      draw: t => { bgPass({ harbor: true }); plant(.55, -2.5, 1.0, { bush: 0, red: 1, tall: 1.3 });
        person(sailor({ x: -.9, z: -2.62, face: 1, pose: t > tPoin2 ? 'cheer' : 'point', expr: 'grin' }));
        if (t > tDaher - .1) label(0, -4.45, -2.2, tDaher, 'ENGLISCHER NAME:', .3, '#ffffff');
        if (t > tPoin2 - .1) { stampText(0, -3.8, -2.15, tPoin2, 'POINSETTIA', .48, '#ffe14d'); sparkle(.55, -1.7, -2.15, tPoin2, .8, 8); } } },
    // 2a why red for advent?
    { s: bw.s, e: tZaehlt - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tZaehlt, -10.8, -9.8, 2),
      draw: t => { living(); table(.4, -2.45, 1.4, '#6a4630'); plant(.4, -2.44, .8, { bush: 1, red: .15 }, -.82);
        person(kid({ x: -.9, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); qmarks(.4, -2.3, -2.2, tWeiss, 3, .35);
        if (t > tWeiss - .1) label(0, -4.45, -2.2, tWeiss, 'WARUM ROT', .4, '#ffe14d');
        if (t > tAdv - .1) label(0, -3.95, -2.2, tAdv, 'PÜNKTLICH ZUM ADVENT?', .24, '#ffffff'); } },
    // 2b it counts the nights – >12 h dark → bracts turn red
    { s: tZaehlt - .05, e: tDenn - .05, light: t => { const n = (t - tZaehlt) * 1.2; return { night: .35 + .45 * (.5 + .5 * Math.sin(n * 2 * PI)) }; }, cam: C(tZaehlt, tDenn, -11, -9.8, -2),
      draw: t => { bgPass({ wall: '#4a4a6a', wall2: '#3e3e5c' }); const n = Math.max(1, 1 + (t - tZaehlt) * 1.2), rd = ramp(t, tFaerb - .6, 1.4);
        table(.45, -2.45, 1.4, '#5a3e2a'); plant(.45, -2.44, .85, { bush: 1, red: rd }, -.82);
        person(kid({ x: -.95, z: -2.6, face: 1, pose: t > tFaerb ? 'cheer' : 'idle', expr: t > tFaerb ? 'grin' : 'neutral' }));
        if (t < tFaerb) zzz(-.8, -1.6, -2.2, tZaehlt + .3, .8);
        moonClock(-.75, -3.15, -2.2, n, eob((t - tZaehlt + .1) / .3));
        if (t > tNaechte - .1) label(0, -4.45, -2.2, tNaechte, 'ER ZÄHLT DIE NÄCHTE', .3, '#ffe14d');
        if (t > t12 - .1) label(.7, -3.55, -2.2, t12, '> 12 STUNDEN', .3, '#bfe8ff');
        if (t > tDunkel - .1) label(.7, -3.15, -2.2, tDunkel, 'DUNKEL', .3, '#bfe8ff');
        if (t > tFaerb - .1) sparkle(.45, -1.6, -2.15, tFaerb, .7, 7); } },
    // 2c red parts are leaves – real flowers are the yellow buds
    { s: tDenn - .05, e: be.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tDenn, x: .2, y: -1.4, z: -10.2, hy: 250, roll: 1 }, { t: be.s, x: .3, y: -1.5, z: -9.3, hy: 245, roll: 2 }]),
      draw: t => { living(); table(.45, -2.45, 1.4, '#6a4630'); plant(.45, -2.44, 1.6, { bush: 0.6, red: 1, n: 3 }, -.82);
        person(kid({ x: -1.0, z: -2.6, face: 1, pose: 'point', expr: t > tEcht ? 'shock' : 'grin' }));
        if (t > tBlueten - .1) { stampText(.1, -4.2, -2.15, tBlueten, 'KEINE BLÜTEN!', .3); label(.1, -3.75, -2.2, tBlueten + .2, 'SONDERN BLÄTTER', .24, '#ffffff'); pointer(-.3, -3.55, .2, -2.05, -2.2, ramp(t, tBlueten + .2, .4)); }
        if (t > tEcht - .1) { label(1.3, -3.1, -2.2, tEcht, 'ECHTE BLÜTEN', .26, '#ffe14d'); pointer(1.3, -2.95, .52, -1.9, -2.2, ramp(t, tKnub - .2, .4)); } } },
    // 3a California – the Ecke family
    { s: be.s, e: tIhre - .05, light: () => ({ gold: .3 }), cam: C(be.s, tIhre, -11.4, -10.2, -2),
      draw: t => { bgPass({ gh: true });
        crowdPerson([gardener({ x: -1.0, z: -2.62, face: 1, pose: 'cheer', expr: 'grin' }), gardener2({ x: 1.0, z: -2.62, face: -1, pose: 'hold', item: 'pot' })]);
        plant(0, -2.5, .9, { bush: 1, red: 1 });
        if (t > tKal - .1) label(0, -4.45, -2.2, tKal, 'KALIFORNIEN', .48, '#ffe14d');
        if (t > tEcke - .1) label(0, -3.95, -2.2, tEcke, 'GÄRTNERFAMILIE ECKE', .3, '#ffffff');
        if (t > tStar - .1) { label(0, -3.45, -2.2, tStar, '★ WEIHNACHTS-STAR ★', .26, '#ffe14d'); sparkle(0, -1.3, -2.15, tStar, .8, 8); } } },
    // 3b small & bushy instead of long & leggy
    { s: tIhre - .05, e: tWie - .05, light: () => ({ gold: .25 }), cam: C(tIhre, tWie, -10.9, -9.9, 2),
      draw: t => { bgPass({ gh: true });
        plant(-.75, -2.5, 1.0, { bush: 1, red: 1 }); plant(.85, -2.5, .9, { bush: 0, red: 1, tall: 1.6 });
        person(gardener({ x: -1.6, z: -2.66, face: 1, pose: 'point', expr: 'grin' }));
        if (t > tBusch - .1) { label(-.75, -2.35, -2.2, tBusch, 'BUSCHIG ✔', .26, '#8aff9a'); }
        if (t > tDuerr2 - .1) label(.85, -2.6, -2.2, tDuerr2, 'DÜRR ✘', .26, '#ff9a9a');
        if (t > tIhre - .1) label(0, -4.45, -2.2, tIhre, 'IHR VORTEIL:', .4, '#ffe14d'); } },
    // 3c secret
    { s: tWie - .05, e: tZeit - .05, light: () => ({ gold: .15, night: .2 }), cam: C(tWie, tZeit, -10.8, -9.7, -2.5),
      draw: t => { bgPass({ gh: true }); plant(.2, -2.5, .9, { bush: 1, red: 1 });
        person(gardener({ x: -.9, z: -2.62, face: 1, pose: 'push', expr: 'grin' })); person(gardener2({ x: 1.1, z: -2.62, face: -1, pose: 'idle', expr: 'grin' }));
        if (t > tWie - .1) qmarks(0, -3.95, -2.2, tWie, 3, .45);
        if (t > tNiem - .2) { stampText(0, -4.45, -2.15, tNiem, 'STRENG GEHEIM!', .3); padlock(.2, -2.0, -2.2, .35 * eob((t - tNiem) / .3)); bubbleText(-.8, -2.6, -2.15, tNiem + .3, 'PSST!', .7); } } },
    // 3d ~90 % of US potted poinsettias
    { s: tZeit - .05, e: br.s, light: () => ({ gold: .35 }), cam: C(tZeit, br.s, -11.4, -10.2, 2),
      draw: t => { bgPass({ gh: true }); const k = ramp(t, t90 - .5, 1.2);
        for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { if (i / 9 > k + .05) continue; plant(-1.6 + i * .4, -2.4 - r * .25, .5, { bush: 1, red: 1 }); }
        person(gardener2({ x: 1.55, z: -2.66, face: -1, pose: 'cheer', expr: 'grin' }));
        if (t > tZeit - .1) label(0, -4.45, -2.2, tZeit, 'ZEITWEISE', .36, '#ffffff');
        if (t > t90 - .1) { label(0, -3.75, -2.2, t90, 'RUND 90 %', .7, '#8aff9a'); sparkle(0, -3.9, -2.15, t90, .9, 8); }
        if (t > tAmer - .1) label(0, -3.2, -2.2, tAmer, 'ALLER TOPF-WEIHNACHTSSTERNE IN DEN USA', .17, '#ffffff'); } },
    // 4a a young researcher grafts a leggy plant onto a bushy one
    { s: br.s, e: tPloetz - .05, light: () => ({ gold: .2 }), cam: C(br.s, tPloetz, -11, -9.9, -2),
      draw: t => { bgPass({ lab: true }); table(.45, -2.45, 1.6, '#6a5a4a');
        const g = ramp(t, tPfr - .2, .9); plant(.45, -2.44, 1.0, { bush: 1, red: 1 }, -.82);
        setLayer(-2.43, 0); if (t > tPfr - .4) poinsettia(lerp(1.35, .45, g), lerp(-1.5, -1.12, g), .75, { bush: 0, red: 1, pot: false, tall: .8 });
        person(scientist({ x: -.95, z: -2.62, face: 1, pose: t > tPfr ? 'hold' : 'idle', item: t > tPfr ? 'knife' : null, expr: 'smile' }));
        if (t > tForsch - .1) label(0, -4.45, -2.2, tForsch, 'EIN JUNGER FORSCHER', .32, '#ffe14d');
        if (t > tPfr - .1) label(0, -3.95, -2.2, tPfr, 'PFROPFT: DÜRR AUF BUSCHIG', .24, '#ffffff'); } },
    // 4b suddenly the leggy one becomes bushy – something jumps over
    { s: tPloetz - .05, e: bs.s, light: () => ({ gold: .1, night: .2 }), cam: C(tPloetz, bs.s, -10.6, -9.7, 2.5),
      draw: t => { bgPass({ lab: true }); table(.45, -2.45, 1.6, '#6a5a4a'); const g = ramp(t, tPloetz, 1.0);
        plant(.45, -2.44, 1.0, { bush: 1, red: 1 }, -.82); setLayer(-2.43, 0);
        if (g < .5) poinsettia(.45, -1.12, .75, { bush: 0, red: 1, pot: false, tall: .8 }); else poinsettia(.45, -1.4, .8, { bush: 1, red: 1, pot: false, grow: (g - .5) * 2 });
        if (t > tIrg - .2) { setLayer(-2.3, 0); for (let i = 0; i < 8; i++) { const u = ((T * .9 + i / 8) % 1); ell(.45 + Math.sin(i * 2.3 + T * 3) * .25, -1.0 - u * .7, .04, .04); X.fillStyle = `rgba(200,120,240,${1 - u})`; X.fill(); } }
        person(scientist({ x: -.95, z: -2.62, face: 1, pose: 'shock', expr: 'shock' }));
        if (t > tPloetz - .1) label(0, -4.45, -2.2, tPloetz, 'PLÖTZLICH BUSCHIG!', .29, '#8aff9a');
        if (t > tSpringt - .1) { stampText(0, -3.8, -2.15, tSpringt, 'ETWAS SPRINGT ÜBER', .3); qmarks(-.95, -2.2, -2.2, tSpringt, 3, .3); } } },
    // 5a 1997: phytoplasma – bacteria without cell wall
    { s: bs.s, e: tSie - .05, light: () => ({ night: .25 }), cam: C(bs.s, tSie, -11.2, -10, -2),
      draw: t => { bgPass({ lab: true }); table(.2, -2.45, 1.4, '#6a5a4a'); setLayer(-2.44, 0); X.save(); X.translate(0, -.82); X.restore(); microscope(.25, -2.44, 1.0, -.82);
        person(scientist({ x: -.85, z: -2.62, face: 1, pose: 'hold', expr: t > tBakt ? 'grin' : 'smile' }));
        bacteriaView(.75, -2.85, -2.2, .7, eob((t - tBakt + .2) / .4));
        if (t > t1997 - .2) label(0, -4.45, -2.2, t1997 - .2, '1997', .56, '#ffe14d');
        if (t > tZell - .1) label(.75, -2.0, -2.15, tZell, 'OHNE ZELLWAND', .2, '#ffffff');
        if (t > tPhyto - .1) stampText(0, -3.95, -2.15, tPhyto, 'PHYTOPLASMEN', .36, '#d8a0ff'); } },
    // 5b hormone chaos – branches like crazy
    { s: tSie - .05, e: bz.s, light: () => ({ gold: .2 }), cam: C(tSie, bz.s, -10.8, -9.6, 2.5),
      draw: t => { bgPass({ lab: true }); const g = ramp(t, tVerzw - .4, 1.2);
        plant(.4, -2.5, 1.25, { bush: 1, red: 1, n: 3 + Math.round(g * 9), grow: 1, wob: .06 });
        if (t > tHorm - .2) { setLayer(-2.3, 0); for (let i = 0; i < 10; i++) { const a = T * 3 + i * .63, rr = .7 + .2 * Math.sin(T * 5 + i); ell(.4 + Math.cos(a) * rr, -1.0 + Math.sin(a) * rr * .6, .05, .05); X.fillStyle = ['#ffe14d', '#8ae0ff', '#ff8ac0'][i % 3]; X.fill(); ink(1.6, PLUM); } }
        person(scientist({ x: -1.05, z: -2.62, face: 1, pose: t > tVerr ? 'up' : 'point', expr: t > tVerzw ? 'shock' : 'grin' }));
        if (t > tHorm - .1) label(0, -4.45, -2.2, tHorm, 'HORMON-CHAOS', .34, '#ff9a9a');
        if (t > tVerr - .1) stampText(0, -3.85, -2.15, tVerr, 'VERZWEIGT SICH WIE VERRÜCKT', .17); } },
    // 6a Germany – 18 million a year
    { s: bz.s, e: tBusch2 - .05, light: () => ({ gold: .2 }), cam: C(bz.s, tBusch2, -11.4, -10.2, -2),
      draw: t => { bgPass({ gh: true, de: true }); shelf(); shelfPlants(-2.35, -.75, 9, -1.6, .4, { s: .5 });
        person(gardener2({ x: -1.4, z: -2.6, face: 1, c: '#3a7a5a', hat: 'cap', pose: 'cheer', expr: 'grin' }));
        if (t > tDeu - .1) label(0, -4.45, -2.2, tDeu, 'DEUTSCHLAND', .46, '#ffe14d');
        if (t > t18 - .1) { label(0, -3.85, -2.2, t18, 'RUND 18 MIO. / JAHR', .36, '#ffffff'); sparkle(0, -1.3, -2.15, t18, .9, 8); } } },
    // 6b bushy ones almost all carry the infection
    { s: tBusch2 - .05, e: tDein - .05, light: () => ({ gold: .1, night: .3 }), cam: C(tBusch2, tDein, -11, -9.9, 2),
      draw: t => { bgPass({ gh: true, de: true }); shelf(); shelfPlants(-2.35, -.75, 9, -1.6, .4, { s: .5, sick: tInf - .3 });
        person(scientist({ x: 1.45, z: -2.6, face: -1, pose: 'point', expr: t > tInf ? 'shock' : 'smile' }));
        if (t > tBusch2 - .1) label(0, -4.45, -2.2, tBusch2, 'DIE BUSCHIGEN?', .4, '#ffffff');
        if (t > tInf - .1) { stampText(0, -3.8, -2.15, tInf, 'FAST ALLE INFIZIERT', .3); bacteriaView(-1.1, -2.35, -2.2, .32, eob((t - tInf) / .4)); } } },
    // 6c your Christmas decoration is a patient – get well? Better not.
    { s: tDein - .05, e: bz.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tDein, x: 0, y: -1.5, z: -11, hy: 250, roll: 2 }, { t: tLieber, x: 0, y: -1.6, z: -9.9, hy: 245, roll: 3 }, { t: bz.e, x: 0, y: -1.6, z: -9.6, hy: 245, roll: 3.5 }]),
      draw: t => { living(); xtree(1.6, -2.3, .5); table(.2, -2.45, 1.4, '#6a4630'); plant(.2, -2.44, .95, { bush: 1, red: 1, sick: 1, bandage: true }, -.82);
        person(kid({ x: -.95, z: -2.6, face: 1, pose: t > tGute && t < tLieber ? 'hold' : (t > tNicht ? 'cheer' : 'idle'), item: t > tGute && t < tLieber ? 'card' : null, expr: t > tLieber ? 'grin' : 'smile' }));
        person(lady({ x: 1.15, z: -2.66, face: -1, pose: t > tLieber ? 'wave' : 'idle', expr: 'grin' }));
        if (t > tPat - .1 && t < tGute) stampText(0, -4.0, -2.15, tPat, 'PATIENT!', .52);
        if (t > tGute - .1 && t < tLieber) bubbleText(-.2, -2.85, -2.15, tGute, 'GUTE BESSERUNG?', .55);
        if (t > tLieber - .1) { stampText(0, -4.0, -2.15, tLieber, 'LIEBER NICHT!', .48, '#8aff9a'); sparkle(.2, -1.7, -2.15, tNicht, .9, 8); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
