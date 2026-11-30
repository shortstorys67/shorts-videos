// Der erste Adventskalender (Gerhard Lang) – story layer on top of engine.js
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
// Der Weihnachtsmann war schon rot – lange vor Coca-Cola
// ---------- santa hats + beards ----------
const _hat2 = hat;
const SANTA = { santa: ['#c8282e', '#f4f4f4'], santaB: ['#8a6a3e', '#d9c8a0'], santaG: ['#3d7a4a', '#e8e2c8'], santaD: ['#2a2238', '#6a6070'] };
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  if (SANTA[t]) {
    const [c1, c2] = SANTA[t]; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
    // beard
    X.beginPath(); X.moveTo(-.42 * hw, hy + .02 * HH); X.quadraticCurveTo(-.5 * hw, hy + .55 * HH, 0, hy + .78 * HH); X.quadraticCurveTo(.5 * hw, hy + .55 * HH, .42 * hw, hy + .02 * HH);
    X.quadraticCurveTo(.2 * hw, hy + .3 * HH, .05 * hw, hy + .22 * HH); X.quadraticCurveTo(-.15 * hw, hy + .3 * HH, -.42 * hw, hy + .02 * HH); X.closePath();
    X.fillStyle = col(t === 'santaD' ? '#8a8494' : '#f6f6f2', 0, 0); X.fill(); X.stroke();
    // cap
    X.beginPath(); X.moveTo(-.48 * hw, top + .14 * HH); X.quadraticCurveTo(-.2 * hw, top - .55 * HH, .55 * hw, top - .35 * HH); X.lineTo(.42 * hw, top + .14 * HH); X.closePath();
    X.fillStyle = col(c1, 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .06 * HH, 1.04 * hw, .16 * HH); X.fillStyle = col(c2, 0, 0); X.fill(); X.stroke();
    ell(.58 * hw, top - .33 * HH, .1 * hw, .1 * hw); X.fillStyle = col(c2, 0, 0); X.fill(); X.stroke();
    X.restore(); return;
  }
  if (t === 'beret') { X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM; X.beginPath(); X.ellipse(-.05 * hw, top + .08 * HH, .52 * hw, .2 * HH, -.12, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  return _hat2(t, hy, HH, hw, f, lift);
};
const santa = (o) => Object.assign({ c: '#c8282e', hat: 'santa', belt: '#1e1b22', shoe: '#1e1b22', seed: 7, expr: 'grin' }, o);
const nastBoy = (o) => Object.assign({ kid: true, h: 1.15, c: '#3a5a8a', hat: 'cap', belt: '#2a2a3a', shoe: '#2a1e16', seed: 12 }, o);
const nast = (o) => Object.assign({ c: '#34344a', hat: null, belt: '#1c1a22', shoe: '#1c1a22', must: '#5a3a22', seed: 14, skin: '#fbf3ea' }, o);
const sund = (o) => Object.assign({ c: '#4a6a8a', hat: 'beret', belt: '#2a2a3a', shoe: '#1c1a22', seed: 16 }, o);

// ---------- props ----------
function frame(x, y, z, w, h, k = 1, bg = '#f2ead6') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-w / 2 - .08, -h - .08, w + .16, h + .16); fillInk(col('#7a4e2e'), 3, PLUM); rect(-w / 2, -h, w, h); X.fillStyle = col(bg); X.fill(); X.restore(); }
function easel(x, z, h = 1.9) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .45, 0); X.lineTo(x, -h); X.lineTo(x + .45, 0); X.moveTo(x, -h); X.lineTo(x + .1, 0); X.strokeStyle = col('#6a4428'); lw(7); X.stroke(); X.strokeStyle = PLUM; lw(1.5); X.stroke(); }
function miniSanta(x, y, s, c1, c2) { // flat icon: body, head, beard, cap
  X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 2.2 / S / s; X.strokeStyle = PLUM;
  X.beginPath(); X.moveTo(-.3, 0); X.lineTo(-.22, -.5); X.lineTo(.22, -.5); X.lineTo(.3, 0); X.closePath(); X.fillStyle = col(c1, 0, 0); X.fill(); X.stroke();
  rect(-.3, -.2, .6, .07); X.fillStyle = '#1e1b22'; X.fill();
  ell(0, -.68, .17, .17); X.fillStyle = '#fbf3ea'; X.fill(); X.stroke();
  X.beginPath(); X.ellipse(0, -.58, .16, .17, 0, 0, PI); X.fillStyle = col(c2, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.18, -.76); X.quadraticCurveTo(0, -1.05, .25, -.95); X.lineTo(.17, -.76); X.closePath(); X.fillStyle = col(c1, 0, 0); X.fill(); X.stroke();
  X.restore(); }
function postcard(x, y, z, rot, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-.42, -.3, .84, .6); X.fillStyle = col('#f3ead2', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  rect(-.36, -.24, .4, .48); X.fillStyle = col('#2f5a7a', 0, 0); X.fill(); miniSanta(-.16, .2, .4, '#c8282e', '#f4f4f4');
  for (let i = 0; i < 3; i++) { rect(.1, -.15 + i * .12, .24, .025); X.fillStyle = col('#8a8070', 0, 0); X.fill(); } X.restore(); }
function bottle(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.18, 0); X.lineTo(-.18, -.55); X.quadraticCurveTo(-.18, -.75, -.07, -.85); X.lineTo(-.07, -1.05); X.lineTo(.07, -1.05); X.lineTo(.07, -.85); X.quadraticCurveTo(.18, -.75, .18, -.55); X.lineTo(.18, 0); X.closePath();
  X.fillStyle = col('#3f8a6a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  rect(-.18, -.48, .36, .3); X.fillStyle = col('#f3ead2', 0, 0); X.fill(); X.stroke(); miniSanta(0, -.2, .22, '#c8282e', '#f4f4f4');
  rect(-.08, -1.1, .16, .06); X.fillStyle = col('#c9a24a', 0, 0); X.fill(); X.restore(); }
function magazine(x, y, z, rot, k = 1, cover = '#e8c84a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-.3, -.42, .6, .84); X.fillStyle = col(cover, 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke(); rect(-.26, -.38, .52, .12); X.fillStyle = col('#1e1b22', 0, 0); X.fill();
  miniSanta(0, .34, .5, '#c8282e', '#f4f4f4'); X.restore(); }
function scroll(x, y, z, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-.4, -.55, .8, 1.1); X.fillStyle = col('#efe2bf', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  for (const yy of [-.55, .55]) { ell(0, yy, .46, .07); X.fillStyle = col('#c9a46a', 0, 0); X.fill(); X.stroke(); }
  for (let i = 0; i < 6; i++) { rect(-.28, -.4 + i * .15, .56 - (i % 3) * .1, .03); X.fillStyle = col('#6a5a48', 0, 0); X.fill(); } X.restore(); }
function bigX(x, y, z, t0, s = 1) { if (T < t0) return; const k = eob((T - t0) / .25); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s); X.rotate(-.1);
  X.beginPath(); X.moveTo(-.9, -.9); X.lineTo(.9, .9); X.moveTo(.9, -.9); X.lineTo(-.9, .9); X.lineCap = 'round'; X.strokeStyle = PLUM; X.lineWidth = .42; X.stroke(); X.strokeStyle = '#e02a2a'; X.lineWidth = .3; X.stroke(); X.restore(); }
function palette(x, y, z, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, .55, .38); X.fillStyle = col('#c9a46a', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  for (const [px, py, c] of [[-.25, -.12, '#c8282e'], [0, -.2, '#f4f4f4'], [.25, -.1, '#c8282e'], [.3, .12, '#f4f4f4']]) { ell(px, py, .09, .07); X.fillStyle = c; X.fill(); X.stroke(); }
  ell(-.25, .12, .08, .06); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.restore(); }
function harbor() {
  sky(); ridge(1800, '#6a7a98', -30, 40, 0.0026, 5.3, .3);
  setLayer(300); rect(-2000, -2, 4000, 400); X.fillStyle = col('#3f6a9a'); X.fill();
  for (let i = 0; i < 30; i++) { const x = -300 + i * 21 + Math.sin(T + i) * 2; X.beginPath(); X.moveTo(x, 4 + (i % 4) * 6); X.quadraticCurveTo(x + 3, 2 + (i % 4) * 6, x + 6, 4 + (i % 4) * 6); X.strokeStyle = col('#9ec0e0'); lw(2); X.stroke(); }
  // ship
  setLayer(120); X.save(); X.translate(8 + Math.sin(T * .6) * .3, -1 + Math.sin(T * 1.2) * .2);
  X.beginPath(); X.moveTo(-14, -2); X.lineTo(14, -2); X.lineTo(11, 2); X.lineTo(-11, 2); X.closePath(); fillInk(col('#3a2a22'), 3, PLUM);
  rect(-10, -4, 16, 2); fillInk(col('#e9e2cf'), 3, PLUM);
  for (const mx of [-6, 3]) { X.beginPath(); X.moveTo(mx, -4); X.lineTo(mx, -16); ink(4, PLUM); X.beginPath(); X.moveTo(mx, -15); X.quadraticCurveTo(mx + 4.5, -11, mx, -6); X.closePath(); fillInk(col('#f2ecdc'), 2.4, PLUM); }
  rect(8, -8, 2.2, 4); fillInk(col('#b8282e'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { const u = (T * .3 + i / 4) % 1; ell(9 + u * 4, -9 - u * 6, 1 + u * 2, .8 + u * 1.5); X.fillStyle = `rgba(230,230,235,${.6 * (1 - u)})`; X.fill(); }
  X.restore();
  // pier
  lawn(40, '#7a6048'); setLayer(40); for (let x = -40; x < 40; x += 1.2) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, 2); X.strokeStyle = col('#5a4030'); lw(2); X.stroke(); }
}
function farWorld(o = {}) { if (o.parlor) return parlor(o); if (o.street) return street(); if (o.harbor) return harbor(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bb = B('before'), bboy = B('boy'), bd = B('draw'), br = B('red'), bo = B('others'), bc = B('coke'), bw = B('why'), bp = B('payoff');
  const tFalsch = w('Falsch'), tSelbst = w('selbst'), tGross = w('groß'), tElf = w('Elf'), tGrus = w('gruselig'), tJunge = w('Junge'), tLandau = w('Landau'), tNast = w('Nast', bboy.s),
    tSechs = w('sechs'), tNY = w('New'), tKein = w('kein'), tEngl = w('Englisch'), tZeich = w('Zeichner'), t1862 = w('1862'), tZeit = w('Zeitschrift'), tWM = w('Weihnachtsmann', bd.s), tPelz = w('Pelz'),
    tFarbe = w('Farbe'), tRot = w('Rot', br.s), tWeiss = w('Weiß'), tPost = w('Postkarten'), t1923 = w('1923'), tLimo = w('Limonade'), tNicht = w('nicht', bo.s), tCola = w('Coca-Cola', bo.s + 6),
    t1931 = w('1931'), tMaler = w('Maler'), tGed = w('Gedicht'), t1822 = w('1822'), tRund = w('rund'), tBacken = w('Backen'), tWeisst = w('Weißt'), tJahr = w('Jahr', bw.s), tZeitS = w('Zeitschriften'), tBild = w('Bild'),
    tVerr = w('Verrückte'), t33a = w('dreiunddreißig'), tSund2 = w('Sundblom', bp.s), t33b = w('dreiunddreißig', bp.s + 3), tGemalt = w('gemalt');
  KICKS = [{ t: tFalsch, a: 14 }, { t: tGrus, a: 10 }, { t: t1862, a: 7 }, { t: tRot, a: 9 }, { t: t1923, a: 8 }, { t: tNicht, a: 9 }, { t: t1931, a: 8 }, { t: t33a, a: 8 }, { t: t33b, a: 12 }];
  TREMORS = [{ a: tGrus - .2, b: bboy.s, amp: 3 }];
  DANGER = [tGrus];
  const parlorO = { parlor: true, wall: '#6a4e3e', wall2: '#5a4032' };
  SHOTS = [
    // 0 hook: Santa in snowy village, big red X at "Falsch"
    { s: 0, e: bh.e, light: () => ({ gold: .25 }), cam: t => keys(t, [{ t: 0, x: 0, y: -1.3, z: -12.5, hy: 260, roll: -3 }, { t: tFalsch, x: 0, y: -1.3, z: -11.1, hy: 250, roll: -4 }, { t: bh.e, x: 0, y: -1.3, z: -10.7, hy: 250, roll: -4.6 }]),
      draw: t => { bgPass({}); person(santa({ x: 0, z: -2.2, face: 1, expr: t > tFalsch && t < tSelbst ? 'shock' : 'grin', pose: t > tSelbst ? 'cheer' : (t > tFalsch ? 'shock' : 'wave'), seed: 7 }));
        bigX(0, -1.3, -2.6, tFalsch, .75); snowfall(90); } },
    // 1 before: three old versions pop in (tall, elf, scary)
    { s: bb.s, e: tGrus - .05, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: bb.s, x: 0, y: -1.4, z: -14.0, hy: 260, roll: 2.5 }, { t: tGrus, x: .2, y: -1.4, z: -13.0, hy: 260, roll: 3.2 }]),
      draw: t => { bgPass({}); label(0, -3.1, -2.5, bb.s + .15, 'VOR 150 JAHREN', .42, '#ffffff');
        if (t > tGross - .05) person(santa({ x: -1.3, z: -2.4, h: 2.3, hat: 'santaG', c: '#3d7a4a', expr: 'neutral', seed: 31, y: (1 - eob((t - tGross + .05) / .3)) * 3 }));
        if (t > tElf - .05) person(santa({ x: 1.2, z: -2.4, h: .8, kid: true, hat: 'santaB', c: '#8a6a3e', expr: 'grin', seed: 32, y: (1 - eob((t - tElf + .05) / .3)) * 3 })); snowfall(70); } },
    { s: tGrus - .05, e: bboy.s, light: () => ({ night: .9 }), xf: false, cam: t => keys(t, [{ t: tGrus, x: 0, y: -1.5, z: -10.0, hy: 220, roll: -6 }, { t: bboy.s, x: 0, y: -1.5, z: -9.3, hy: 220, roll: -7 }]),
      draw: t => { bgPass({}); person(santa({ x: 0, z: -2.3, h: 1.9, hat: 'santaD', c: '#2a2238', belt: '#0e0c14', expr: 'shock', seed: 33, pose: 'shock' })); lightPool(0, -1.6, -2.3, 1.6, '120,200,255', .35); } },
    // 2 boy: harbor, emigrating at six, no English
    { s: bboy.s, e: bd.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: bboy.s, x: 0, y: -1.1, z: -12.0, hy: 300, roll: 2 }, { t: tNY, x: .2, y: -1.1, z: -10.7, hy: 300, roll: 2.8 }, { t: bd.s, x: .2, y: -1.1, z: -10.3, hy: 300, roll: 3.2 }]),
      draw: t => { bgPass({ harbor: true }); label(0, -2.6, -2.5, tLandau, 'LANDAU (PFALZ)', .32, '#ffffff'); label(0, -2.15, -2.5, tNY, '→ NEW YORK', .32, '#ffe14d');
        person(nastBoy({ x: -.2, z: -2.6, face: 1, pose: 'hold', expr: t > tKein ? 'worried' : 'smile' }));
        setLayer(-2.6, 0); rect(.35, -.42, .45, .36); fillInk(col('#7a4a2a'), 3, PLUM); rect(.5, -.5, .15, .08); X.strokeStyle = PLUM; lw(3); X.stroke();
        if (t > tKein - .1) { bubbleText(1.15, -2.0, -2.5, tKein - .1, 'Hello?', .45); qmarks(-.25, -2.05, -2.6, tEngl - .1, 3, .3); } } },
    // 3 draw: Nast at easel, brown-fur elf Santa appears
    { s: bd.s, e: br.s, light: () => ({ gold: .45 }), cam: t => keys(t, [{ t: bd.s, x: 0, y: -1.4, z: -12.5, hy: 260, roll: -2 }, { t: tWM, x: .3, y: -1.4, z: -11.0, hy: 260, roll: -3 }, { t: br.s, x: .35, y: -1.4, z: -10.7, hy: 260, roll: -3.4 }]),
      draw: t => { bgPass(parlorO); warmGlow(.35); label(0, -2.9, -2.4, t1862, '1862', .55, '#ffe14d');
        easel(.9, -2.2, 2.0); frame(.9, -.85, -2.25, 1.2, 1.15, eob((t - tWM + .3) / .3) || 0, '#e9dcbc');
        if (t > tWM) person(santa({ x: .9, y: -.93, z: -2.28, h: .62, kid: true, hat: 'santaB', c: '#8a6a3e', expr: 'grin', seed: 41 }));
        person(nast({ x: -.75, z: -2.6, face: 1, arms: [-.2, 1.2 + Math.sin(t * 9) * .15], expr: 'smile' })); } },
    // 4 red: palette, the drawing turns red and white
    { s: br.s, e: bo.s, light: () => ({ gold: .5 }), cam: t => keys(t, [{ t: br.s, x: 0, y: -1.3, z: -9.6, hy: 200, roll: 3 }, { t: bo.s, x: .05, y: -1.3, z: -9.0, hy: 200, roll: 3.6 }]),
      draw: t => { bgPass(parlorO); warmGlow(.35); easel(.9, -2.2, 2.0); frame(.9, -.85, -2.25, 1.2, 1.15, 1, '#e9dcbc');
        const k = ramp(t, tRot - .1, .5); const cc = mix3(hx('#8a6a3e'), hx('#c8282e'), k);
        person(santa({ x: .9, y: -.93, z: -2.28, h: .62, kid: true, hat: k > .5 ? 'santa' : 'santaB', c: `#${cc.map(v => (v | 0).toString(16).padStart(2, '0')).join('')}`, expr: 'grin', seed: 41 }));
        palette(-.25, -1.05, -2.6, eob((t - tFarbe) / .3)); if (t > tRot) sparkle(.9, -1.5, -2.3, tRot, .35, 6);
        person(nast({ x: -.9, z: -2.7, face: 1, arms: [-.2, 1.3], expr: t > tRot ? 'grin' : 'neutral' })); } },
    // 5 others: postcards rain, 1923 lemonade, "not Coca-Cola"
    { s: bo.s, e: bc.s, light: () => ({ gold: .15 }), cam: t => keys(t, [{ t: bo.s, x: 0, y: -1.4, z: -11.5, hy: 240, roll: -2 }, { t: t1923, x: 0, y: -1.4, z: -10.5, hy: 240, roll: -3 }, { t: bc.s, x: 0, y: -1.4, z: -10.1, hy: 240, roll: -3.4 }]),
      draw: t => { bgPass({ street: true });
        for (let i = 0; i < 9; i++) { const d = t - tPost - i * .12; if (d < 0 || t > t1923 + .4) continue; postcard(-1.6 + (i % 5) * .8, -3.4 + Math.min(d, 1.4) * 2.1 + (i > 4 ? .7 : 0), -2.2, Math.sin(i * 2 + t) * .3, eob(d / .2)); }
        if (t > t1923 - .1) { label(0, -2.9, -2.4, t1923, '1923', .55, '#ffe14d'); bottle(0, -.1, -2.3, 2.2, eob((t - tLimo + .2) / .3) || 0); }
        if (t > tNicht) { bigX(0, -1.2, -2.5, tNicht, .55); }
        person(santa({ x: -1.35, z: -2.6, face: 1, pose: t > tNicht ? 'shock' : 'wave', expr: t > tNicht ? 'shock' : 'grin', seed: 51 })); snowfall(60); } },
    // 6 coke: 1931, painter at canvas, poem 1822, round jolly Santa
    { s: bc.s, e: bw.s, light: () => ({ gold: .55 }), cam: t => keys(t, [{ t: bc.s, x: 0, y: -1.4, z: -13.0, hy: 250, roll: 2 }, { t: tGed, x: .3, y: -1.4, z: -11.5, hy: 250, roll: 3 }, { t: bw.s, x: .5, y: -1.4, z: -10.9, hy: 250, roll: 3.4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#4a5a6a', wall2: '#3e4c5a' }); warmGlow(.4); label(0, -3.0, -2.4, t1931, '1931', .55, '#ffe14d');
        easel(1.0, -2.1, 2.2); frame(1.0, -.9, -2.15, 1.5, 1.45, 1, '#f2e6c8');
        const pr = ramp(t, tRund - .3, .8);
        if (t > tMaler) person(santa({ x: 1.0, y: -.98, z: -2.18, h: 1.05 * (.7 + .3 * pr), expr: 'grin', pose: 'cheer', seed: 61 }));
        if (t > tGed - .1) { scroll(-1.55, -2.0, -2.4, eob((t - tGed + .1) / .3)); label(-1.55, -2.75, -2.4, t1822, '1822', .32, '#ffffff'); }
        person(sund({ x: -.5, z: -2.6, face: 1, arms: [-.2, 1.25 + Math.sin(t * 8) * .18], expr: 'smile' })); } },
    // 7 why: magazines everywhere, crowd reading
    { s: bw.s, e: bp.s, light: () => ({ gold: .6 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.4, z: -13.0, hy: 260, roll: -2 }, { t: tBild, x: 0, y: -1.4, z: -11.5, hy: 260, roll: -3 }, { t: bp.s, x: 0, y: -1.4, z: -11.1, hy: 260, roll: -3.4 }]),
      draw: t => { bgPass({ street: true }); qmarks(0, -3.1, -2.4, tWeisst, 3, .45);
        const covers = ['#e8c84a', '#4a8ac8', '#c84a6a', '#5aa86a', '#e88a3a'];
        for (let i = 0; i < 14; i++) { const d = t - tJahr - i * .14; if (d < 0) continue; const y = -3.6 + Math.min(d, 1.1) * 2.6; magazine(-2 + (i * .61) % 4, y, -2.0, Math.sin(i * 3) * .4, eob(d / .2) * .7, covers[i % 5]); }
        crowdPerson([{ x: -1.3, z: -2.6, face: 1, c: '#7a3a5a', hat: 'bun', seed: 71, arms: [.9, 1.0], expr: 'smile' }, { x: 0, z: -2.9, face: -1, c: '#3a5a7a', hat: 'fedora', seed: 72, arms: [.9, 1.0], expr: 'neutral' }, { x: 1.3, z: -2.6, face: -1, c: '#5a6a3a', hat: 'cap', seed: 73, arms: [.9, 1.0], expr: 'grin' }]);
        if (t > tBild - .1) { const k = eob((t - tBild + .1) / .3); setLayer(-2.3, 0); X.save(); X.translate(0, -2.25); X.scale(k, k); ell(0, 0, .55, .55); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; lw(4); X.stroke(); X.restore(); if (k > .3) { setLayer(-2.3, 0); miniSanta(0, -1.88, .55 * k, '#c8282e', '#f4f4f4'); } }
        snowfall(50); } },
    // 8 payoff: 33 drawings vs 33 years
    { s: bp.s, e: bp.e, light: () => ({ gold: .5 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.4, z: -13.5, hy: 270, roll: 2 }, { t: t33b, x: 0, y: -1.4, z: -12.1, hy: 270, roll: 3 }, { t: bp.e, x: 0, y: -1.4, z: -11.7, hy: 270, roll: 3.4 }]),
      draw: t => { bgPass(parlorO); warmGlow(.4);
        const n1 = Math.round(clamp((t - t33a + .1) / 1.0, 0, 1) * 33);
        for (let i = 0; i < Math.min(n1, 12); i++) frame(-1.45 + (i % 3) * .06, -.05 - i * .07, -2.3, .7, .05, 1, '#e9dcbc');
        if (t > t33a - .1) label(-1.25, -2.85, -2.4, t33a, `${n1}×`, .5, '#ffe14d');
        person(nast({ x: -1.25, z: -2.7, face: 1, pose: 'hold', expr: 'grin' }));
        if (t > tSund2 - .1) { const n2 = 1931 + Math.round(clamp((t - t33b + .1) / 1.0, 0, 1) * 33); label(1.25, -2.85, -2.4, tSund2, `${n2}`, .5, '#ffffff'); if (t > tGemalt) label(1.25, -2.4, -2.4, tGemalt, '33 JAHRE', .34, '#ffe14d');
          person(sund({ x: 1.25, z: -2.7, face: -1, pose: 'hold', expr: 'grin' })); }
        if (t > tGemalt + .3) person(santa({ x: 0, z: -2.2, h: 1.2, expr: 'grin', pose: 'cheer', seed: 81, y: (1 - eob((t - tGemalt - .3) / .3)) * 2 })); } },
  ];
}
build();
window.render = render;
