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

// ---------- characters ----------
const kidG = (o) => Object.assign({ kid: true, h: 1.2, c: '#3a6a9a', hat: 'cap', belt: '#2a3446', shoe: '#2a1e16', seed: 5 }, o);
const mom = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#4a2236', shoe: '#2a1e16', seed: 31 }, o);
const pub = (o) => Object.assign({ c: '#2a2e44', hat: 'fedora', belt: '#1c1a22', shoe: '#1c1a22', must: '#4a3020', seed: 21 }, o);
const worker = (o) => Object.assign({ c: '#5a6a5a', hat: 'cap', belt: '#2a2a22', shoe: '#2a1e16', seed: 44 }, o);

// ---------- props ----------
function cookieShape(r) {
  ell(0, 0, r * 1.25, r * .8); const g = X.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r * 1.3); g.addColorStop(0, col('#f6dca0', 0, 0)); g.addColorStop(1, col('#c8904a', 0, 0));
  X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
  X.beginPath(); X.moveTo(-r * .35, -r * .25); X.lineTo(r * .35, r * .25); X.moveTo(r * .35, -r * .25); X.lineTo(-r * .35, r * .25); X.strokeStyle = col('#b02a2a', 0, 0); X.lineWidth = 1.6 / S; X.stroke();
}
function cookie(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); cookieShape(r); X.restore(); }
// cardboard with 24 cookies; n = how many sewn on (0..24), gone = how many eaten (from day 1)
function card(x, y, z, s, n = 24, gone = 0, tPop = null) {
  if (s <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.03);
  X.beginPath(); X.roundRect(-1.05, -.8, 2.1, 1.6, .05); fillInk(col('#c9a06a'), 3, PLUM);
  X.beginPath(); X.roundRect(-.96, -.71, 1.92, 1.42, .03); X.strokeStyle = col('#a87a44', 0, 0); X.lineWidth = .025; X.setLineDash([.06, .05]); X.stroke(); X.setLineDash([]);
  for (let i = 0; i < 24; i++) { const cx = -.78 + (i % 6) * .312, cy = -.5 + Math.floor(i / 6) * .33;
    if (i < gone) { X.beginPath(); X.moveTo(cx - .05, cy - .04); X.lineTo(cx + .05, cy + .04); X.moveTo(cx + .05, cy - .04); X.lineTo(cx - .05, cy + .04); X.strokeStyle = col('#b02a2a', 0, 0); X.lineWidth = 1.4 / S; X.stroke(); continue; }
    if (i >= n) continue; const k = tPop !== null ? eob(clamp((T - tPop - i * .05) / .22, 0, 1)) : 1; if (k <= 0) continue;
    X.save(); X.translate(cx, cy); X.scale(k, k); cookieShape(.09); X.restore();
  }
  X.restore();
}
function door(x, z, marks = 24, wiped = 0, wipeK = 0) { // wooden door with chalk tally marks
  setLayer(z, 0); rect(x - .62, -2.25, 1.24, 2.25); fillInk(col('#7a4a2c'), 3, PLUM);
  for (const [px, py, pw, ph] of [[-.48, -2.1, .42, .85], [.06, -2.1, .42, .85], [-.48, -1.1, .42, .95], [.06, -1.1, .42, .95]]) { rect(x + px, py, pw, ph); X.strokeStyle = col('#5a3420', 0, 0); lw(3); X.stroke(); }
  ell(x + .45, -1.15, .05, .05); X.fillStyle = col('#d8b04a', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(2); X.stroke();
  rect(x - .72, -2.35, 1.44, .12); fillInk(col('#5a3420'), 2.4, PLUM);
  // chalk marks on the frame / door panel
  for (let i = 0; i < marks; i++) { const col_ = i % 12, row = Math.floor(i / 12); const mx = x - .5 + col_ * .088, my = -2.0 + row * .38;
    let a = 1; if (i < wiped) a = 0; else if (i === wiped && wipeK > 0) a = 1 - wipeK; if (a <= 0) continue;
    X.globalAlpha = a; X.beginPath(); X.moveTo(mx, my); X.lineTo(mx + .015, my + .28); X.strokeStyle = '#f4f2ea'; X.lineWidth = .028; X.lineCap = 'round'; X.stroke(); X.globalAlpha = 1; }
  if (wipeK > 0 && wipeK < 1) { const mx = x - .5 + wiped * .088; ell(mx, -1.86, .08 * (1 + wipeK), .16); X.fillStyle = 'rgba(240,238,230,.25)'; X.fill(); }
}
function clock(x, y, z, r = .32) {
  setLayer(z, 0); ell(x, y, r, r); fillInk(col('#f2ead8'), 3, PLUM); ell(x, y, r * .08, r * .08); X.fillStyle = PLUM; X.fill();
  const a1 = T * 3, a2 = T * .4; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.sin(a1) * r * .8, y - Math.cos(a1) * r * .8); X.moveTo(x, y); X.lineTo(x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
}
function needle(x, y, z, t) { setLayer(z, 0); const yy = y + Math.sin(t * 14) * .08; X.beginPath(); X.moveTo(x, yy); X.lineTo(x + .25, yy - .35); X.strokeStyle = col('#c8ccd6', 0, 0); X.lineWidth = .025; X.stroke();
  X.beginPath(); X.moveTo(x + .25, yy - .35); X.quadraticCurveTo(x + .5, yy - .5, x + .4, yy - .1); X.strokeStyle = col('#b02a2a', 0, 0); X.lineWidth = 1.6 / S; X.stroke(); }
const CALC = ['#c8282e', '#2f6fd0', '#d8a020', '#3d8a5a', '#8a3ab0', '#e0603a'];
// printed calendar: picture + 24 numbered windows; open(i) -> 0..1 how far door i is open
function calendar(x, y, z, s, o = {}) {
  setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const W2 = 1.1, H2 = 1.5;
  rect(-W2, -H2, 2 * W2, 2 * H2); const g = X.createLinearGradient(0, -H2, 0, H2); g.addColorStop(0, col(NIGHT > .5 ? '#1e2a5a' : '#2c3f86', 0, 0)); g.addColorStop(1, col('#6a7ec0', 0, 0)); X.fillStyle = g; X.fill();
  // snowy village picture
  X.beginPath(); X.moveTo(-W2, H2 * .55); X.quadraticCurveTo(0, H2 * .3, W2, H2 * .55); X.lineTo(W2, H2); X.lineTo(-W2, H2); X.closePath(); X.fillStyle = col('#f2f5fa', 0, 0); X.fill();
  for (const [hx_, hw_, hc] of [[-.6, .45, '#c97a5a'], [.05, .5, '#d8b47a'], [.65, .4, '#a86a8a']]) { rect(hx_ - hw_ / 2, H2 * .3, hw_, .32); X.fillStyle = col(hc, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
    X.beginPath(); X.moveTo(hx_ - hw_ / 2 - .05, H2 * .3); X.lineTo(hx_, H2 * .3 - .25); X.lineTo(hx_ + hw_ / 2 + .05, H2 * .3); X.closePath(); X.fillStyle = col('#f2f5fa', 0, 0); X.fill(); X.stroke(); }
  for (let i = 0; i < 12; i++) { ell(-W2 + rnd(i + 3) * 2 * W2, -H2 + rnd(i * 5) * H2 * 1.1, .025, .025); X.fillStyle = '#ffe9a0'; X.fill(); }
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.strokeStyle = PLUM; X.lineWidth = .04; X.strokeText(o.title || 'Advent', 0, -H2 + .25); X.fillText(o.title || 'Advent', 0, -H2 + .25);
  for (let i = 0; i < 24; i++) { const cx = -.78 + (i % 6) * .312, cy = -1.0 + Math.floor(i / 6) * .36, w = .22, h = .26;
    const op = o.open ? o.open(i) : 0;
    if (o.doors !== false) {
      rect(cx - w / 2, cy - h / 2, w, h); X.fillStyle = col('#1a1424', 0, 0); X.fill();
      if (op > 0 && o.choc) { rect(cx - w * .35, cy - h * .3, w * .7, h * .6); X.fillStyle = col('#6a3a20', 0, 0); X.fill(); X.strokeStyle = col('#4a2412', 0, 0); X.lineWidth = 1.4 / S; X.stroke(); }
      else if (op > 0) { ell(cx, cy, w * .3, w * .3); X.fillStyle = col(CALC[i % 6], 0, 0); X.fill(); }
      const ww = w * Math.cos(op * PI * .45); rect(cx - w / 2, cy - h / 2, ww, h); X.fillStyle = col(CALC[i % 6], .1, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
      if (op < .5) { X.font = '800 .12px Poppins'; X.fillStyle = '#ffffff'; X.fillText(String(i + 1), cx - w / 2 + ww / 2, cy + .045); }
    } else { ell(cx, cy, .09, .09); X.fillStyle = col(CALC[i % 6], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke();
      X.font = '800 .1px Poppins'; X.fillStyle = '#ffffff'; X.fillText(String(i + 1), cx, cy + .035); }
  }
  X.textAlign = 'left';
  rect(-W2, -H2, 2 * W2, 2 * H2); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke();
  X.restore();
}
function press(x, z, phase, on = true) { // printing press
  setLayer(z, 0);
  rect(x - 1.2, -1.0, 2.4, 1.0); fillInk(col('#3a3e4a'), 3, PLUM);
  rect(x - 1.0, -2.6, .18, 1.6); fillInk(col('#4a4e5a'), 2.4, PLUM); rect(x + .82, -2.6, .18, 1.6); fillInk(col('#4a4e5a'), 2.4, PLUM);
  rect(x - 1.1, -2.8, 2.2, .25); fillInk(col('#5a5e6a'), 2.4, PLUM);
  const py = -2.3 + (on ? Math.abs(Math.sin(phase)) * .9 : .9); rect(x - .8, py, 1.6, .2); fillInk(col('#8a8e98'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x, -2.8); X.lineTo(x, py); X.strokeStyle = col('#c9a24a', 0, 0); lw(6); X.stroke();
  ell(x - 1.35, -1.6, .45, .45); fillInk(col('#7a5a3a'), 3, PLUM);
  for (let i = 0; i < 6; i++) { const a = phase + i * PI / 3; X.beginPath(); X.moveTo(x - 1.35, -1.6); X.lineTo(x - 1.35 + Math.cos(a) * .42, -1.6 + Math.sin(a) * .42); X.strokeStyle = PLUM; lw(3); X.stroke(); }
}
function stamp(x, y, z, t0, txt) { if (T < t0) return; const u = clamp((T - t0) / .18, 0, 1), k = 1 + (1 - u) * 1.6; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.18); X.scale(k, k); X.globalAlpha = u;
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; const w = X.measureText(txt).width;
  X.beginPath(); X.roundRect(-w / 2 - .12, -.32, w + .24, .42, .05); X.strokeStyle = '#d42a2a'; X.lineWidth = .07; X.stroke(); X.fillStyle = '#d42a2a'; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; X.globalAlpha = 1; }
function church(x, z, s) { setLayer(z); rect(x - 1.6 * s, -3 * s, 3.2 * s, 3 * s); fillInk(col('#e6dcc8'), 2.6, PLUM);
  X.beginPath(); X.moveTo(x - 1.9 * s, -3 * s); X.lineTo(x, -4.6 * s); X.lineTo(x + 1.9 * s, -3 * s); X.closePath(); fillInk(col('#8a4a3a'), 2.6, PLUM);
  rect(x + 1.0 * s, -6.5 * s, 1.1 * s, 3.5 * s); fillInk(col('#e6dcc8'), 2.6, PLUM); X.beginPath(); X.moveTo(x + .9 * s, -6.5 * s); X.lineTo(x + 1.55 * s, -8.6 * s); X.lineTo(x + 2.2 * s, -6.5 * s); X.closePath(); fillInk(col('#5a6a7a'), 2.6, PLUM);
  ell(x + 1.55 * s, -5.6 * s, .3 * s, .3 * s); fillInk(col('#f2ead8'), 2, PLUM);
  rect(x - .35 * s, -1.5 * s, .7 * s, 1.5 * s); fillInk(col('#5a3a22'), 2.2, PLUM);
  for (const wx of [-1.0, .6]) { rect(x + wx * s - .2 * s, -2.4 * s, .4 * s, .7 * s); X.fillStyle = GOLD > .25 || NIGHT > .3 ? '#ffd27a' : col('#9ab8d8'); X.fill(); ink(2, PLUM); } }
function pfarrdorf() {
  sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
  lawn(140, '#e3e9f0'); lhouse(-14, 40, 1.1, '#c9b48a'); lhouse(16, 46, 1.2, '#b9a07a');
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [21, 1.4], [26, 1.8]]) pine(30, x, s);
  church(3.2, 22, 1.0); lhouse(-4.5, 18, .9, '#d8c49a');
  lawn(12, '#e9eef4', -60, 60);
}
function nightStreet() { street(); }
function farWorld(o = {}) { if (o.parlor) return parlor(o); if (o.street) return street(); if (o.modern) return modernRoom(); pfarrdorf(); }
function pathToTree(x0, x1, y, z, t0, dayK) { // 24 dots to a Christmas tree
  for (let i = 0; i < 24; i++) { const k = eob(clamp((T - t0 - i * .03) / .2, 0, 1)); if (k <= 0) continue; setLayer(z, 0); const px = lerp(x0, x1, i / 23), py = y - Math.sin(i / 23 * PI) * .25;
    ell(px, py, .07 * k, .07 * k); X.fillStyle = i < dayK ? col('#ffe14d', 0, 0) : col('#f2f5fa', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
}
function mini_tree(x, y, z, s) { setLayer(z, 0); for (let k = 0; k < 3; k++) { const w = (1 - k * .25) * s, yb = y - k * .35 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - .6 * s); X.lineTo(x + w / 2, yb); X.closePath(); fillInk(col(['#2f6a3f', '#357547', '#3d8050'][k]), 2.4, PLUM); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const rr = (j % 2 ? .05 : .12) * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * rr, y - 1.25 * s + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
function crumbs(x, y, z, t0) { const d = T - t0; if (d < 0 || d > 1.2) return; setLayer(z, 0); for (let i = 0; i < 9; i++) { const px = x + (rnd(i) - .5) * .5 * (1 + d * 2), py = y + d * d * 3 * (.5 + rnd(i * 3)) - .1; ell(px, py, .025, .02); X.fillStyle = col('#d8a860', 0, 0); X.fill(); } }
function chocMouth(p, a) { } // placeholder

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('setting'), bc = B('chalk'), bi = B('idea'), be = B('eat'), bw = B('why'), bpr = B('print'), bd = B('doors'), bwa = B('war'), bwo = B('world'), bp = B('payoff');
  const tPappe = w('Pappe'), tVier = w('vierundzwanzig'), tKeks = w('Keksen'), tUnd = w('Und'), tUngedu = w('ungeduldiges'), tKind = w('Kind'),
    tPfarr = w('Pfarrhaus'), tHier = w('Hier'), tGerhard = w('Gerhard', bs.s), tFragt = w('fragt'), tWann = w('Wann'), tWeih = w('Weihnachten', bs.s),
    tKreide = w('Kreidestrichen'), tTuer = w('Tür'), tStrich = w('Strich'), tWeg = w('weggewischt'), tLang = w('langweilig'),
    tMutter = w('Mutter'), tIdee = w('Idee'), tKarton = w('Karton'), tNaeht = w('näht'), tGeb = w('Gebäckstücke'),
    tEins = w('eins'), tAuf = w('aufessen'), tPloetz = w('plötzlich'), tSchlimm = w('schlimm'),
    tWeisst = w('Weißt'), tSicht = w('sichtbar'), tBelohn = w('Belohnung'), tNah = w('nah'), tWeih2 = w('Weihnachten', bw.s),
    tVergisst = w('vergisst'), tVerleger = w('Verleger'), tMuen = w('München'), t1908 = w('1908'), tDruckt = w('druckt'), tBunt = w('bunten', bpr.s),
    tTuerchen = w('Türchen'), tAufkl = w('Aufklappen'), tZwanz = w('Zwanzigerjahren'), tSchoko = w('Schokolade', bd.s),
    tWelt = w('Weltkrieg'), tNazis = w('Nazis'), tVerb = w('verbieten'), tKal = w('Kalender', bwa.s),
    tKrieg = w('Krieg', bwo.s), tZur = w('zurück'), tErobert = w('erobert'), tWelt2 = w('Welt', bwo.s),
    tIron = w('Ironische'), tJunge = w('Junge'), tNicht = w('nicht', bp.s), tBeige = w('beigebracht'), tNur = w('Nur', bp.s), tSchoko2 = w('Schokolade', bp.s);
  KICKS = [{ t: tPappe, a: 8 }, { t: tKind, a: 14 }, { t: tWeih, a: 10 }, { t: tLang, a: 7 }, { t: tIdee, a: 9 }, { t: tAuf, a: 8 }, { t: tSicht, a: 8 }, { t: t1908, a: 10 }, { t: tSchoko, a: 9 }, { t: tWelt, a: 14 }, { t: tVerb, a: 16 }, { t: tWelt2, a: 10 }, { t: tBeige, a: 10 }, { t: tSchoko2, a: 16 }];
  TREMORS = [{ a: tUngedu - .1, b: tKind + .5, amp: 3 }, { a: tWelt - .2, b: tKal + .5, amp: 5 }];
  DANGER = [tWelt - .1, tVerb - .1];
  const parlorO = { parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' };
  SHOTS = [
    // 0a hook: cardboard with 24 cookies on a table
    { s: 0, e: tUnd - .05, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: 0, x: 0, y: -1.35, z: -5.0, hy: 40, roll: -3 }, { t: tKeks, x: 0, y: -1.35, z: -4.4, hy: 40, roll: -2 }, { t: tUnd, x: 0, y: -1.35, z: -4.2, hy: 40, roll: -1.5 }]),
      draw: t => { bgPass(parlorO); warmGlow(.3); table(0, .2, 2.6, '#7a4e2e');
        card(0, -1.45, .1, .75, t > tVier - .1 ? 24 : 0, 0, tVier - .1);
        if (t > tPappe - .1) label(0, -2.35, .1, tPappe - .1, 'PAPPE', .26, '#ffffff');
        if (t > tKeks) label(0, -.62, .1, tKeks, '24 Kekse', .2); } },
    // 0b: impatient kid tapping, question marks
    { s: tUnd - .05, e: bs.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tUnd, x: 0, y: -1.0, z: -4.8, hy: 200, roll: 2 }, { t: tKind, x: 0, y: -1.0, z: -4.0, hy: 200, roll: 3.5 }, { t: bs.s, x: 0, y: -1.0, z: -3.8, hy: 200, roll: 4 }]),
      draw: t => { bgPass(parlorO); clock(-.9, -2.4, .3, .3);
        const imp = t > tUngedu - .1; person(kidG({ x: .1, z: 0, face: -1, expr: imp ? 'worried' : 'neutral', pose: imp ? 'cheer' : 'idle', jump: imp ? -Math.abs(Math.sin(t * 9)) * .1 : 0 }));
        if (imp) qmarks(.1, -1.95, 0, tUngedu, 3, .28); if (t > tKind) label(.1, -.25, 0, tKind, 'UNGEDULDIG', .2, '#ffe14d'); } },
    // 1a setting: snowy village with Pfarrhaus/church, kid walking
    { s: bs.s, e: w('Und', bs.s) - .05, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: bs.s, x: 2, y: -4.0, z: -32, hy: 330, roll: -2 }, { t: tHier, x: 1, y: -2.2, z: -14, hy: 260, roll: -2.4 }, { t: tGerhard, x: 0, y: -1.3, z: -7.5, hy: 220, roll: 2 }, { t: w('Und', bs.s), x: 0, y: -1.2, z: -6.8, hy: 220, roll: 2.4 }]),
      draw: t => { bgPass({}); const m = ramp(t, tHier - .6, 2.2); signpost(-2.1, .6, 'Pfarrhaus');
        person(kidG({ x: -2.4 + m * 2.4, z: -.4, face: 1, walk: m < .98 ? t * 8 : null, expr: 'smile', pose: 'idle' }));
        if (t > tGerhard) bubbleText(.2, -2.0, -.4, tGerhard, 'Gerhard', .45, '#ffe14d');
        if (t > tPfarr) label(1.6, -2.9, .5, tPfarr, 'um 1890', .3, '#ffffff'); snowfall(110); } },
    // 1b: kid tugs at mother: "Wann ist endlich Weihnachten?"
    { s: w('Und', bs.s) - .05, e: bc.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: w('Und', bs.s), x: .1, y: -1.5, z: -6.2, hy: 180, roll: -2 }, { t: tWeih, x: .1, y: -1.5, z: -5.2, hy: 180, roll: -3.5 }, { t: bc.s, x: .1, y: -1.5, z: -5.0, hy: 180, roll: -3.8 }]),
      draw: t => { bgPass(parlorO); warmGlow(.25); clock(1.6, -2.6, .4, .28);
        person(mom({ x: .75, z: 0, face: -1, expr: t > tWeih ? 'neutral' : 'smile', pose: 'idle' }));
        const ask = t > tWann - .1; person(kidG({ x: -.45, z: -.1, face: 1, expr: ask ? 'grin' : 'worried', pose: ask ? 'up' : 'point', jump: ask ? -Math.abs(Math.sin(t * 8)) * .08 : 0 }));
        if (t > tFragt && t < tWann) qmarks(-.45, -1.85, -.1, tFragt, 3, .25);
        if (ask) bubbleText(.15, -2.45, -.1, tWann - .1, 'Wann ist endlich Weihnachten?', .19, '#ffffff'); } },
    // 2 chalk: tally marks on the door, wiping one off, boredom
    { s: bc.s, e: bi.s, light: () => ({ night: .3, gold: .2 }), cam: t => keys(t, [{ t: bc.s, x: 0, y: -1.4, z: -6.8, hy: 120, roll: 2 }, { t: tKreide, x: -.35, y: -1.5, z: -5.6, hy: 120, roll: 2.6 }, { t: tLang, x: 0, y: -1.4, z: -6.4, hy: 120, roll: 3 }, { t: bi.s, x: 0, y: -1.4, z: -6.2, hy: 120, roll: 3.2 }]),
      draw: t => { bgPass(parlorO); const nM = Math.floor(clamp((t - tKreide + .3) / 1.0, 0, 1) * 24); const wk = clamp((t - tWeg + .1) / .5, 0, 1);
        door(-.6, .2, nM, 0, wk);
        person(mom({ x: .35, z: -.2, face: -1, expr: 'neutral', pose: t > tStrich - .2 && t < tLang ? 'point' : 'idle' }));
        person(kidG({ x: .95, z: -.3, face: -1, expr: t > tLang - .1 ? 'neutral' : 'smile', pose: 'idle', lean: t > tLang ? 6 : 0 }));
        if (t > tKreide) label(-.6, -2.6, .2, tKreide, 'Kreide', .24, '#ffffff');
        if (t > tLang) { label(.95, -1.75, -.3, tLang, 'gääähn', .18, '#ffffff'); } } },
    // 3 idea: mother has the idea, sews cookies onto cardboard
    { s: bi.s, e: be.s, light: () => ({ gold: .4 }), cam: t => keys(t, [{ t: bi.s, x: 0, y: -1.5, z: -6.4, hy: 120, roll: -2 }, { t: tIdee, x: 0, y: -1.5, z: -5.8, hy: 120, roll: -3 }, { t: tNaeht, x: .05, y: -1.4, z: -5.4, hy: 100, roll: -2 }, { t: be.s, x: .05, y: -1.4, z: -5.2, hy: 100, roll: -1.5 }]),
      draw: t => { bgPass(parlorO); warmGlow(.3); table(.45, .3, 2.0);
        const idea = t > tIdee - .1; person(mom({ x: -.65, z: 0, face: 1, expr: idea ? 'grin' : 'neutral', pose: t > tKarton ? 'hold' : (idea ? 'up' : 'idle') }));
        if (idea) sparkle(-.65, -2.25, 0, tIdee - .1, .45, 7);
        if (t > tKarton - .2) { const n = Math.floor(clamp((t - tNaeht) / 2.0, 0, 1) * 24); card(.45, -1.25, .25, .55 * eob(clamp((t - tKarton + .2) / .3, 0, 1)), n, 0, null);
          if (t > tNaeht && n < 24) { const i = n; needle(.45 + (-.78 + (i % 6) * .312) * .55, -1.25 + (-.5 + Math.floor(i / 6) * .33) * .55, .2, t); } }
        if (t > tGeb) label(.45, -2.0, .25, tGeb, '24 Stück', .2); } },
    // 4 eat: kid takes off a cookie and eats it
    { s: be.s, e: bw.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: be.s, x: 0, y: -1.3, z: -4.6, hy: 140, roll: 2 }, { t: tAuf, x: 0, y: -1.3, z: -4.0, hy: 140, roll: 3 }, { t: tSchlimm, x: 0, y: -1.4, z: -4.8, hy: 140, roll: -2 }, { t: bw.s, x: 0, y: -1.4, z: -4.9, hy: 140, roll: -2.5 }]),
      draw: t => { bgPass(parlorO); warmGlow(.3); setLayer(.4, 0); rect(-.95, -2.25, 1.6, .06); X.fillStyle = col('#5a3c26'); X.fill();
        card(-.15, -1.7, .35, .45, 24, t > tEins ? 1 : 0);
        const happy = t > tPloetz; person(kidG({ x: .55, z: 0, face: -1, expr: t > tAuf ? 'grin' : 'smile', pose: t > tEins && t < tAuf + .5 ? 'point' : (t > tSchlimm ? 'cheer' : 'idle'), jump: t > tSchlimm ? -Math.abs(Math.sin(t * 7)) * .1 : 0 }));
        if (t > tEins && t < tAuf + .2) { const k = clamp((t - tEins) / (tAuf - tEins), 0, 1); cookie(lerp(-.15 - .78 * .45, .45, k), lerp(-1.7 - .5 * .45, -1.02, k), -.05, .07); }
        crumbs(.42, -.95, -.05, tAuf); if (t > tAuf) label(.55, -1.75, 0, tAuf, 'mmh!', .2, '#ffffff');
        if (happy) sparkle(.55, -1.2, 0, tSchlimm - .1, .45, 7); } },
    // 5a why: question marks, visible progress
    { s: bw.s, e: tNah - .3, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.5, z: -5.6, hy: 140, roll: -2 }, { t: tSicht, x: 0, y: -1.5, z: -4.6, hy: 140, roll: -3 }, { t: tNah, x: 0, y: -1.5, z: -4.4, hy: 140, roll: -3.2 }]),
      draw: t => { bgPass({ parlor: true, wall: '#4a3a5a', wall2: '#3e304e' }); lightPool(0, -1.4, 0, 1.8, '255,220,150', .45);
        person(kidG({ x: .66, z: -.3, face: -1, expr: t > tBelohn ? 'grin' : (t > tSicht ? 'smile' : 'worried'), pose: t > tBelohn ? 'cheer' : 'idle' }));
        if (t < tSicht) qmarks(-.2, -2.3, 0, tWeisst, 3, .32);
        if (t > tSicht - .2) { const gone = Math.floor(clamp((t - tSicht) / 2.2, 0, 1) * 10); card(-.3, -1.45, 0, .58 * eob(clamp((t - tSicht + .2) / .3, 0, 1)), 24, gone); label(-.3, -2.2, 0, tSicht, 'SICHTBAR', .26); }
        if (t > tBelohn) { cookie(.1, -.72, -.1, .14 * eob(clamp((t - tBelohn) / .3, 0, 1))); sparkle(.1, -.72, -.1, tBelohn, .35, 6); label(.1, -.42, -.1, tBelohn, 'Belohnung', .2, '#ffffff'); } } },
    // 5b: 24 dots to the tree
    { s: tNah - .3, e: bpr.s, light: () => ({ gold: .35, night: .2 }), cam: t => keys(t, [{ t: tNah - .3, x: 0, y: -1.2, z: -5.6, hy: 60, roll: 2 }, { t: bpr.s, x: .1, y: -1.2, z: -5.2, hy: 60, roll: 3 }]),
      draw: t => { bgPass(parlorO); warmGlow(.3);
        const day = clamp((t - tNah) / 1.4, 0, 1) * 18; pathToTree(-.95, .45, -1.75, 0, tNah - .4, day); mini_tree(.8, -.05, 0, .7);
        person(kidG({ x: lerp(-.95, .45, Math.min(day, 23) / 23), z: -.2, face: 1, h: 1.1, expr: 'grin', pose: 'idle', walk: t * 8 })); } },
    // 6a print: grown-up Gerhard remembers (thought bubble with the card)
    { s: bpr.s, e: tVerleger - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bpr.s, x: 0, y: -1.7, z: -6.2, hy: 100, roll: -2 }, { t: tVerleger, x: 0, y: -1.7, z: -5.8, hy: 100, roll: -3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#5a6a4a', wall2: '#4a5a3c' });
        person(pub({ x: -.65, z: 0, face: 1, expr: 'smile', pose: 'hold' }));
        const k = eob(clamp((t - tVergisst + .2) / .4, 0, 1)); if (k > 0) { setLayer(0, 0); for (const [cx, cy, r] of [[-.2, -2.15, .06], [0, -2.35, .09]]) { ell(cx, cy, r * k, r * k); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
          ell(.5, -2.75, .7 * k, .48 * k); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); card(.5, -2.75, -.01, .42 * k, 24, 0); } } },
    // 6b: Munich street, publisher walks to his press; 1908
    { s: tVerleger - .05, e: tDruckt - .05, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tVerleger, x: 0, y: -2.6, z: -14, hy: 260, roll: 2 }, { t: tDruckt, x: .3, y: -1.8, z: -8.5, hy: 220, roll: 2.6 }]),
      draw: t => { bgPass({ street: true }); signpost(-2.0, .4, 'München'); const m = ramp(t, tVerleger, 1.6);
        person(pub({ x: -1.8 + m * 2.2, z: -.3, face: 1, walk: m < .98 ? t * 7 : null, expr: 'smile', pose: 'idle' }));
        if (t > t1908) bubbleText(1.2, -2.6, -.3, t1908, '1908', .7, '#ffe14d'); snowfall(70); } },
    // 6c: printing press spits out colourful calendars
    { s: tDruckt - .05, e: bd.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tDruckt, x: 0, y: -1.7, z: -9.0, hy: 120, roll: -2 }, { t: bd.s, x: 0, y: -1.7, z: -8.4, hy: 120, roll: -3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a48', wall2: '#5a4a3a' }); press(-.35, .4, t * 6);
        for (let i = 0; i < 4; i++) { const k = eob(clamp((t - tDruckt - .3 - i * .35) / .3, 0, 1)); if (k <= 0) continue; calendar(.75 + (i % 2) * .1, -1.75 - i * .06, .2 - i * .02, .32 * k, { doors: false, title: 'Advent' }); }
        person(pub({ x: 1.45, z: -.2, face: -1, expr: 'grin', pose: t > tBunt ? 'cheer' : 'point' }));
        if (t > tBunt) sparkle(.8, -2.2, .1, tBunt, .4, 7); } },
    // 7 doors: calendar with doors opening, chocolate inside
    { s: bd.s, e: bwa.s, light: () => ({ gold: .3, night: .2 }), cam: t => keys(t, [{ t: bd.s, x: 0, y: -1.6, z: -6.2, hy: 60, roll: 2 }, { t: tSchoko, x: 0, y: -1.6, z: -5.6, hy: 60, roll: 3 }, { t: bwa.s, x: 0, y: -1.6, z: -5.5, hy: 60, roll: 3.2 }]),
      draw: t => { bgPass(parlorO); warmGlow(.3); const choc = t > tSchoko - .2;
        calendar(-.35, -1.65, .1, .6, { choc, title: 'Advent', open: i => { const t0 = (choc ? tSchoko - .2 : tTuerchen) + i * .06; return choc ? sst(clamp((t - t0) / .3, 0, 1)) : (i < 3 ? sst(clamp((t - tTuerchen - i * .3) / .35, 0, 1)) : 0); } });
        person(kidG({ x: .85, z: -.2, face: -1, expr: choc ? 'grin' : 'smile', pose: choc ? 'cheer' : 'point' }));
        if (t > tZwanz) label(-.35, -.55, .1, tZwanz, '1920er', .22, '#ffffff');
        if (choc) { sparkle(-.35, -1.65, .05, tSchoko, .6, 8); label(-.35, -2.7, .1, tSchoko, 'SCHOKOLADE!', .26); } } },
    // 8 war: night, press stops, VERBOTEN stamp
    { s: bwa.s, e: bwo.s, light: () => ({ night: .65 }), cam: t => keys(t, [{ t: bwa.s, x: 0, y: -1.6, z: -6.6, hy: 80, roll: -2 }, { t: tVerb, x: 0, y: -1.6, z: -5.9, hy: 80, roll: -4 }, { t: bwo.s, x: 0, y: -1.6, z: -5.7, hy: 80, roll: -4.5 }]),
      draw: t => { bgPass({ parlor: true, wall: '#3a3040', wall2: '#2e2634' }); lightPool(0, -2.0, 0, 2.2, '255,80,60', .18 + .1 * Math.sin(t * 6));
        calendar(.45, -1.6, .2, .5, { doors: true, title: 'Advent' });
        person(pub({ x: -.75, z: -.1, face: 1, expr: t > tVerb - .1 ? 'shock' : 'worried', pose: t > tVerb - .1 ? 'shock' : 'idle' }));
        stamp(.3, -1.6, .1, tVerb - .05, 'VERBOTEN'); if (t > tWelt - .1) label(0, -2.75, .3, tWelt - .1, '1939–1945', .28, '#ff6a5a'); } },
    // 9 world: night street, a calendar in every window, globe
    { s: bwo.s, e: bp.s, light: () => ({ night: .85 }), cam: t => keys(t, [{ t: bwo.s, x: -3, y: -6, z: -34, hy: 200, roll: 2 }, { t: tErobert, x: 0, y: -3.4, z: -16, hy: 200, roll: 3 }, { t: bp.s, x: .5, y: -3.0, z: -13, hy: 200, roll: 3.4 }]),
      draw: t => { bgPass({ street: true });
        for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3; for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) {
          const on = t > tKrieg + (i * 4 + (wx > 0 ? 1 : 0) + (wy > -h + 3 ? 2 : 0)) * .04; if (!on) continue; setLayer(40, 0); rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = '#ffcf78'; X.fill(); ink(2.4, PLUM);
          calendar(x + wx, wy + .8, 40, .45, { doors: false, title: '' }); } }
        person(kidG({ x: -1.2, z: -2, face: 1, expr: 'grin', pose: t > tErobert ? 'cheer' : 'idle', c: '#c8282e', hat: 'beanie', seed: 61 }));
        person(mom({ x: .2, z: -2, face: -1, expr: 'smile', pose: 'wave', c: '#3a6a5a', hat: 'scarf', seed: 62 }));
        person(pub({ x: 1.6, z: -2, face: -1, expr: 'grin', pose: t > tErobert ? 'cheer' : 'idle', c: '#4a4a6a', hat: 'wool', seed: 63 }));
        if (t > tWelt2 - .1) label(0, -3.6, -2, tWelt2 - .1, 'WELTWEIT', .45); snowfall(110); } },
    // 10a payoff: impatient boy -> taught the world to wait
    { s: bp.s, e: tNur - .1, light: () => ({ gold: .3, night: .3 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.3, z: -4.8, hy: 160, roll: 2 }, { t: tJunge, x: 0, y: -1.2, z: -4.2, hy: 160, roll: 2.6 }, { t: tBeige, x: 0, y: -1.5, z: -6.6, hy: 160, roll: 3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a3a4a', wall2: '#5a2e3e' }); warmGlow(.25); clock(1.3, -2.6, .4, .3);
        if (t < tJunge) qmarks(0, -2.2, 0, tIron - .1, 3, .3);
        const wide = t > tBeige - .4;
        person(kidG({ x: wide ? -1.1 : 0, z: 0, face: 1, expr: t > tNicht ? 'worried' : 'neutral', pose: t > tNicht && !wide ? 'cheer' : 'idle', jump: t > tNicht && !wide ? -Math.abs(Math.sin(t * 9)) * .1 : 0 }));
        if (wide) { for (let i = 0; i < 3; i++) person({ x: -.1 + i * .75, z: .2, face: -1, c: ['#3a6a9a', '#7a4a3a', '#4a7a4a'][i], hat: ['beanie', 'fedora', 'bun'][i], seed: 80 + i, expr: 'neutral', pose: 'idle' });
          label(.65, -2.55, .2, tBeige - .4, 'WARTEN', .36, '#ffffff'); } } },
    // 10b: ...but now with chocolate
    { s: tNur - .1, e: bp.e, light: () => ({ gold: .35, night: .2 }), cam: t => keys(t, [{ t: tNur, x: 0, y: -1.5, z: -5.8, hy: 40, roll: -2 }, { t: tSchoko2, x: 0, y: -1.5, z: -5.2, hy: 40, roll: -3 }, { t: bp.e, x: 0, y: -1.5, z: -5.0, hy: 40, roll: -3.4 }]),
      draw: t => { bgPass({ modern: true }); table(.1, .3, 2.0, '#c99a62');
        calendar(-.45, -1.55, .25, .48, { choc: true, title: 'Advent', open: i => i < 24 && t > tSchoko2 - .1 ? sst(clamp((t - tSchoko2 + .1 - i * .03) / .25, 0, 1)) : (i === 0 ? 1 : 0) });
        person(kidG({ x: .75, z: 0, face: -1, c: '#3a6a9a', hat: 'beanie', seed: 70, expr: 'grin', pose: t > tSchoko2 ? 'cheer' : 'point' }));
        if (t > tSchoko2) { sparkle(-.45, -1.55, .2, tSchoko2, .55, 8); label(0, -2.45, .2, tSchoko2, 'MIT SCHOKOLADE', .24); } } },
  ];
}
build();
window.render = render;
