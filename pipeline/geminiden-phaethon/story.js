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
// Geminiden – Sternschnuppen von einem Stein, der der Sonne zu nahe kommt (3200 Phaethon)
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'astro') {
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .72 * hw, .66 * HH, 0, 0, 2 * PI); X.strokeStyle = col('#f4f6fa', 0, 0); X.lineWidth = .14 * hw; X.stroke();
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .79 * hw, .73 * HH, 0, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .65 * hw, .59 * HH, 0, 0, 2 * PI); X.stroke();
    X.beginPath(); X.arc(-.3 * hw, hy - .25 * HH, .22 * hw, PI * 1.1, PI * 1.45); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = .05 * hw; X.stroke();
    rect(-.25 * hw, top - .18 * HH, .5 * hw, .1 * HH); X.fillStyle = col('#2f6fd0', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .25 * HH, .58 * hw, .45 * HH, 0, PI * .85, PI * 2.15); X.fillStyle = col('#7a4a8a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, hy + .2 * HH); X.lineTo(.1 * hw, hy + .5 * HH); X.lineTo(.5 * hw, hy + .2 * HH); X.strokeStyle = col('#7a4a8a', 0, 0); X.lineWidth = .05 * hw; X.stroke(); X.restore(); return; }
  if (t === 'nerd' || t === 'prof') {
    if (t === 'nerd') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#4a2e20', 0, 0); X.fill(); X.stroke();
      X.beginPath(); X.moveTo(-.1 * hw, top + .02 * HH); X.quadraticCurveTo(.1 * hw, top - .25 * HH, .3 * hw, top - .05 * HH); X.stroke(); }
    else { for (const s of [-1, 1]) { ell(s * .44 * hw, hy - .18 * HH, .14 * hw, .2 * HH); X.fillStyle = col('#f2f2f2', 0, 0); X.fill(); X.stroke(); } }
    for (const s2 of [-1, 1]) { ell(.08 * hw + s2 * .14 * hw, hy, .11 * hw, .1 * hw); X.strokeStyle = PLUM; X.lineWidth = .035 * hw; X.stroke(); X.fillStyle = 'rgba(200,230,255,.25)'; X.fill(); }
    X.beginPath(); X.moveTo(.02 * hw, hy); X.lineTo(.14 * hw, hy); X.stroke(); X.restore(); return; }
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .22 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a2416', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 9; i++) { const a = PI * (1.05 + i * .1); ell(Math.cos(a) * .5 * hw, top + .3 * HH + Math.sin(a) * .3 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5aa04a', 0, 0); X.fill(); X.lineWidth = 2 / S; X.stroke(); }
    X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'pointer') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .1, r[1] - .75); X.strokeStyle = col('#8a5a34', 0, 0); X.lineWidth = .035; X.stroke(); return; }
  if (t === 'reins') { X.beginPath(); X.moveTo(l[0], l[1]); X.quadraticCurveTo(l[0] + .6, l[1] + .1, l[0] + 1.3, l[1] - .1); X.moveTo(r[0], r[1]); X.quadraticCurveTo(r[0] + .5, r[1] + .15, r[0] + 1.2, r[1] - .05); X.strokeStyle = col('#6a3a1a', 0, 0); X.lineWidth = .025; X.stroke(); return; }
  return _item(t, hands, h, p);
};
const kid = o => Object.assign({ c: '#d0503a', hat: 'beanie', belt: null, shoe: '#2a2a34', seed: 81, h: 1.2, kid: true, expr: 'grin' }, o);
const mom = o => Object.assign({ c: '#3a7a9a', hat: 'scarf', belt: null, shoe: '#2a1e16', seed: 82, h: 1.66, expr: 'smile' }, o);
const vicM = o => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: '#7a2a2a', shoe: '#1e1a20', seed: 83, h: 1.76, expr: 'smile', must: '#5a3a22' }, o);
const vicW = o => Object.assign({ c: '#6a4a7a', hat: 'bonnet', belt: '#f2ead8', shoe: '#2a1e16', seed: 84, h: 1.6, expr: 'smile' }, o);
const prof = o => Object.assign({ c: '#8a7458', hat: 'prof', must: '#f2f2f2', belt: null, shoe: '#2a1e16', seed: 85, h: 1.72, expr: 'smile' }, o);
const student = o => Object.assign({ c: '#4a8a5a', hat: 'nerd', belt: null, shoe: '#2a2a34', seed: 86, h: 1.72, expr: 'smile' }, o);
const astro = o => Object.assign({ c: '#eef1f5', hat: 'astro', belt: '#3a6ac8', shoe: '#d8dce4', seed: 87, h: 1.72, expr: 'smile' }, o);
const greek = o => Object.assign({ c: '#f2ead8', hat: 'laurel', belt: '#d0a030', shoe: '#8a5a34', seed: 88, h: 1.7, expr: 'grin' }, o);

function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
// ---------- screen-space sky effects ----------
function meteors(t0, n, rx, ry, a = 1, life = .5) { // streaks radiating from a radiant (screen px)
  if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const p = 1.1 + rnd(i * 3 + 1) * 1.9, ph = ((T - t0) + rnd(i * 7 + 2) * p) % p; if (ph > life || T - t0 < ph) continue;
    const u = ph / life, ang = (.15 + rnd(i * 11) * .7) * PI, r0 = 140 + rnd(i * 13) * 520, L = 260 + rnd(i * 17) * 260;
    const hx_ = rx + Math.cos(ang) * (r0 + L * u), hy_ = ry + Math.sin(ang) * (r0 + L * u), tl = L * .55 * Math.min(1, u * 3);
    const tx = hx_ - Math.cos(ang) * tl, ty = hy_ - Math.sin(ang) * tl, al = a * Math.sin(u * PI);
    const g = X.createLinearGradient(tx, ty, hx_, hy_); g.addColorStop(0, 'rgba(255,240,180,0)'); g.addColorStop(1, `rgba(255,250,220,${al})`);
    X.strokeStyle = g; X.lineWidth = 5; X.beginPath(); X.moveTo(tx, ty); X.lineTo(hx_, hy_); X.stroke();
    X.fillStyle = `rgba(255,255,240,${al})`; X.beginPath(); X.arc(hx_, hy_, 5, 0, 2 * PI); X.fill(); }
  X.restore(); }
function bigMeteor(t0, x0, y0, x1, y1, d = .8, w = 10) { const u = (T - t0) / d; if (u < 0 || u > 1.3) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  const k = Math.min(1, u), hx_ = lerp(x0, x1, k), hy_ = lerp(y0, y1, k), tx = lerp(x0, x1, Math.max(0, k - .45)), ty = lerp(y0, y1, Math.max(0, k - .45)), al = u > 1 ? 1 - (u - 1) / .3 : 1;
  const g = X.createLinearGradient(tx, ty, hx_, hy_); g.addColorStop(0, 'rgba(255,200,120,0)'); g.addColorStop(1, `rgba(255,250,220,${al})`);
  X.strokeStyle = g; X.lineWidth = w; X.lineCap = 'round'; X.beginPath(); X.moveTo(tx, ty); X.lineTo(hx_, hy_); X.stroke();
  const gg = X.createRadialGradient(hx_, hy_, 0, hx_, hy_, w * 4); gg.addColorStop(0, `rgba(255,255,230,${al})`); gg.addColorStop(1, 'rgba(255,220,150,0)'); X.fillStyle = gg; X.fillRect(hx_ - w * 4, hy_ - w * 4, w * 8, w * 8); X.restore(); }
function starGlow(x, y, r, a = 1) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, `rgba(255,250,220,${a})`); g.addColorStop(.25, `rgba(255,235,170,${.5 * a})`); g.addColorStop(1, 'rgba(255,220,150,0)');
  X.fillStyle = g; X.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); X.restore(); }
function gemini(cx, cy, s, k) { if (k <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); // two stick-figure twins, heads = Castor & Pollux
  const P = [[-70, 0], [-80, 90], [-150, 60], [-10, 70], [-90, 200], [-140, 300], [-40, 300],
             [70, 20], [60, 110], [-5, 85], [140, 80], [55, 220], [10, 320], [110, 320]];
  const E = [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [4, 6], [7, 8], [8, 9], [8, 10], [8, 11], [11, 12], [11, 13]];
  X.save(); X.globalAlpha = k; X.strokeStyle = 'rgba(160,200,255,.75)'; X.lineWidth = 3; X.setLineDash([10, 8]); X.beginPath();
  for (const [a, b] of E) { X.moveTo(cx + P[a][0] * s, cy + P[a][1] * s); X.lineTo(cx + P[b][0] * s, cy + P[b][1] * s); } X.stroke(); X.setLineDash([]); X.restore();
  P.forEach(([x, y], i) => starGlow(cx + x * s, cy + y * s, (i === 0 || i === 7 ? 9 : 5) * s, k)); }
function spaceFill(seed = 1) { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04050e'); g.addColorStop(.6, '#0e1230'); g.addColorStop(1, '#1c1840'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 200; i++) { const x = rnd(i * 3 + seed) * W, y = rnd(i * 5 + 3 + seed) * H, r = .6 + rnd(i * 11) * 2; X.fillStyle = `rgba(255,255,255,${.3 + .6 * Math.abs(Math.sin(T * 1.3 + i))})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); }
  const ng = X.createRadialGradient(W * .3, H * .3, 0, W * .3, H * .3, 600); ng.addColorStop(0, 'rgba(120,60,160,.22)'); ng.addColorStop(1, 'rgba(120,60,160,0)'); X.fillStyle = ng; X.fillRect(0, 0, W, H); }

// ---------- world props (meters, layer z) ----------
function sunBall(x, y, z, r) { setLayer(z, 0); X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(x, y, r * .5, x, y, r * 3.2); g.addColorStop(0, 'rgba(255,200,90,.85)'); g.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = g; X.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4); X.restore();
  X.beginPath(); for (let i = 0; i < 24; i++) { const a = i * PI / 12 + T * .3, rr = i % 2 ? r * 1.12 : r * 1.32; X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffb02a'; X.fill(); ink(3, PLUM);
  ell(x, y, r, r); const sg = X.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); sg.addColorStop(0, '#fff6b0'); sg.addColorStop(1, '#ffc93a'); X.fillStyle = sg; X.fill(); ink(3.5, PLUM); }
const ROCKPTS = Array.from({ length: 16 }, (_, i) => .82 + rnd(i * 5 + 3) * .3);
function rock(x, y, z, r, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot || 0);
  const hot = o.hot || 0;
  if (hot > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(0, 0, r * .6, 0, 0, r * 2.2); g.addColorStop(0, `rgba(255,110,40,${.7 * hot})`); g.addColorStop(1, 'rgba(255,80,20,0)'); X.fillStyle = g; X.fillRect(-r * 2.2, -r * 2.2, r * 4.4, r * 4.4); X.restore(); }
  const path = () => { X.beginPath(); ROCKPTS.forEach((k, i) => { const a = i / ROCKPTS.length * 2 * PI; X.lineTo(Math.cos(a) * r * k * 1.15, Math.sin(a) * r * k * .92); }); X.closePath(); };
  path(); const g = X.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#9a8c80'); g.addColorStop(1, '#4e4440'); X.fillStyle = g; X.fill();
  X.save(); path(); X.clip(); for (let i = 0; i < 6; i++) { ell((rnd(i * 7) - .5) * r * 1.4, (rnd(i * 9) - .5) * r * 1.1, r * (.1 + rnd(i) * .12), r * (.08 + rnd(i) * .1)); X.fillStyle = 'rgba(40,30,30,.35)'; X.fill(); }
  if (hot > 0) { const hg = X.createLinearGradient(-r, 0, r, 0); hg.addColorStop(0, `rgba(255,120,40,${.85 * hot})`); hg.addColorStop(.6, 'rgba(255,90,30,0)'); X.fillStyle = hg; X.fillRect(-r * 2, -r * 2, r * 4, r * 4); }
  if (o.crack) { X.beginPath(); X.moveTo(-r * .1, -r); X.lineTo(r * .1, -r * .4); X.lineTo(-r * .15, 0); X.lineTo(r * .15, r * .5); X.lineTo(0, r); X.strokeStyle = '#ffb040'; X.lineWidth = r * .07 * o.crack; X.stroke(); }
  X.restore(); path(); ink(o.px || 4.5, PLUM);
  if (o.face) { const e = o.face, ey = -r * .1; X.rotate(-(o.rot || 0));
    for (const s of [-1, 1]) { if (e === 'shock') { ell(s * r * .25, ey, r * .14, r * .16); X.fillStyle = '#fff'; X.fill(); ink(2.5, PLUM); ell(s * r * .25, ey, r * .05, r * .06); X.fillStyle = PLUM; X.fill(); }
      else { ell(s * r * .25, ey, r * .06, r * .09); X.fillStyle = PLUM; X.fill(); } }
    X.beginPath(); if (e === 'shock') { ell(0, r * .3, r * .1, r * .13); X.fillStyle = '#4a1d2c'; X.fill(); } else if (e === 'hot') { X.moveTo(-r * .2, r * .32); X.quadraticCurveTo(0, r * .2, r * .2, r * .32); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke(); } else { X.arc(0, r * .18, r * .2, .2 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke(); } }
  X.restore(); }
function comet(x, y, z, s, ang) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(ang); // tail points to +x
  X.save(); X.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(0, -s * .25); X.quadraticCurveTo(s * 2, -s * (.5 + k * .2), s * (3.6 - k * .5), -s * (.2 + k * .4) + Math.sin(T * 2 + k) * s * .05); X.lineTo(s * (3.4 - k * .5), s * (.4 - k * .2)); X.quadraticCurveTo(s * 2, s * .4, 0, s * .25); X.closePath();
    const g = X.createLinearGradient(0, 0, s * 3.5, 0); g.addColorStop(0, `rgba(${k ? '160,200,255' : '230,240,255'},.75)`); g.addColorStop(1, 'rgba(120,160,255,0)'); X.fillStyle = g; X.fill(); } X.restore();
  ell(0, 0, s * .28, s * .25); X.fillStyle = '#e8f2ff'; X.fill(); ink(3, PLUM); X.restore(); }
function earthBall(x, y, z, r) { setLayer(z, 0); ell(x, y, r, r); const g = X.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#6ac0ff'); g.addColorStop(1, '#2a5ab0'); X.fillStyle = g; X.fill();
  X.save(); ell(x, y, r, r); X.clip(); X.fillStyle = '#4aa05a'; ell(x - r * .3, y - r * .1, r * .4, r * .3, .5); X.fill(); ell(x + r * .4, y + r * .3, r * .35, r * .25); X.fill(); X.restore(); ell(x, y, r, r); ink(3, PLUM); }
function orbit(cx, cy, rx, ry, rot, z, c = 'rgba(255,255,255,.55)', dash = true, w = 3) { setLayer(z, 0); X.save(); if (dash) X.setLineDash([12 / S, 10 / S]); ell(cx, cy, rx, ry, rot); X.strokeStyle = c; lw(w); X.stroke(); X.restore(); }
function ellPt(cx, cy, rx, ry, rot, a) { const x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; }
function dustRing(cx, cy, rx, ry, rot, z, n, k = 1, c = '255,220,160') { if (k <= 0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { if (i / n > k) break; const a = i / n * 2 * PI + rnd(i) * .05, [px, py] = ellPt(cx, cy, rx + (rnd(i * 3) - .5) * .12, ry + (rnd(i * 5) - .5) * .12, rot, a);
    ell(px, py, .025 + rnd(i * 7) * .02, .025 + rnd(i * 7) * .02); X.fillStyle = `rgba(${c},${.5 + .5 * rnd(i * 9)})`; X.fill(); } }
function satellite(x, y, z, s, rot = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  for (const sx of [-1, 1]) { rect(sx > 0 ? .35 : -1.35, -.25, 1, .5); X.fillStyle = '#2a4a9a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    X.beginPath(); for (let i = 1; i < 4; i++) { const xx = (sx > 0 ? .35 : -1.35) + i * .25; X.moveTo(xx, -.25); X.lineTo(xx, .25); } X.strokeStyle = 'rgba(160,200,255,.6)'; X.lineWidth = .02; X.stroke(); }
  rect(-.35, -.55, .7, 1.1); X.fillStyle = '#e8e2d0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(0, -.55, .35, .12); X.fillStyle = '#c8c0a8'; X.fill(); X.stroke();
  rect(-.35, .1, .7, .12); X.fillStyle = '#d0a030'; X.fill(); X.restore(); }
function telescope(x, z, s = 1, ang = -.7) { setLayer(z, 0); X.save(); X.translate(x, -1.0 * s);
  X.beginPath(); X.moveTo(0, 0); X.lineTo(-.35 * s, 1.0 * s); X.moveTo(0, 0); X.lineTo(.35 * s, 1.0 * s); X.moveTo(0, 0); X.lineTo(0, 1.0 * s); X.strokeStyle = col('#4a3424'); lw(5); X.stroke();
  X.rotate(ang); rect(-.5 * s, -.09 * s, 1.3 * s, .18 * s); fillInk(col('#b08a3a'), 3, PLUM); rect(.75 * s, -.12 * s, .12 * s, .24 * s); fillInk(col('#8a6a2a'), 3, PLUM); rect(-.62 * s, -.05 * s, .14 * s, .1 * s); fillInk(col('#3a3a44'), 2.5, PLUM); X.restore(); }
// observatory room with a big projection screen
function obsRoom() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1c1e34'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2c3054'); X.fill();
  X.beginPath(); for (let i = -8; i <= 8; i++) { X.moveTo(i * 2.2, -16); X.quadraticCurveTo(i * 1.4, -9, i * 1.1, -4); } X.strokeStyle = col('#3a3e66'); lw(4); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#24264a'); X.fill(); ink(2, PLUM);
  floorBoards('#3a3456', '#2e2a48'); }
let SCR = { x0: -2.05, x1: 2.05, y0: -6.35, y1: -2.3, z: -2.45 };
function screen(fn, seed = 5) { const s = SCR; setLayer(s.z, 0);
  rect(s.x0 - .08, s.y0 - .08, s.x1 - s.x0 + .16, s.y1 - s.y0 + .16); X.fillStyle = '#3a3450'; X.fill(); ink(5, PLUM);
  X.save(); rect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0); X.clip(); const g = X.createLinearGradient(0, s.y0, 0, s.y1); g.addColorStop(0, '#05061a'); g.addColorStop(1, '#141a3e'); X.fillStyle = g; X.fill();
  for (let i = 0; i < 70; i++) { ell(s.x0 + rnd(i * 3 + seed) * (s.x1 - s.x0), s.y0 + rnd(i * 7 + seed) * (s.y1 - s.y0), .012 + rnd(i) * .015, .012 + rnd(i) * .015); X.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(T + i))})`; X.fill(); }
  fn(); X.restore(); setLayer(s.z, 0); rect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0); ink(5, PLUM); }
function ctrlRoom() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#25303e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a5868'); X.fill(); for (let i = -6; i < 6; i++) { rect(i * 2.4, -9, 1.6, 4); X.fillStyle = col('#3a4656'); X.fill(); ink(2, PLUM); }
  floorBoards('#5a5e6a', '#4a4e58'); }
function crt(x, y, z, w, h, fn) { setLayer(z, 0); rect(x - w / 2 - .12, y - h - .12, w + .24, h + .24); fillInk(col('#c8c0a8'), 4, PLUM);
  X.save(); rect(x - w / 2, y - h, w, h); X.clip(); X.fillStyle = '#062010'; X.fill(); fn(x, y - h / 2); for (let yy = y - h; yy < y; yy += .05) { rect(x - w / 2, yy, w, .015); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); } X.restore();
  rect(x - w / 2, y - h, w, h); ink(3, PLUM); rect(x - .15, y + .12, .3, .3); fillInk(col('#a8a090'), 3, PLUM); }
function desk(x, z, w = 2.6) { setLayer(z, 0); rect(x - w / 2, -.82, w, .14); fillInk(col('#6a5a4a'), 3, PLUM); rect(x - w / 2 + .1, -.68, .12, .68); fillInk(col('#5a4a3a'), 2, PLUM); rect(x + w / 2 - .22, -.68, .12, .68); fillInk(col('#5a4a3a'), 2, PLUM); }
function balance(x, z, tilt, kL, kR) { setLayer(z, 0); rect(x - .06, -2.2, .12, 2.2); fillInk(col('#c8a040'), 3, PLUM); ell(x, 0, .5, .08); X.fillStyle = col('#a8862e'); X.fill(); ink(3, PLUM);
  const L = 1.05, ax = Math.cos(tilt) * L, ay = Math.sin(tilt) * L, p0 = [x - ax, -2.2 - ay], p1 = [x + ax, -2.2 + ay];
  X.beginPath(); X.moveTo(p0[0], p0[1]); X.lineTo(p1[0], p1[1]); X.strokeStyle = PLUM; lw(14); X.stroke(); X.strokeStyle = col('#e0b850'); lw(8); X.stroke();
  for (const [px, py, side] of [[...p0, 0], [...p1, 1]]) { X.beginPath(); X.moveTo(px, py); X.lineTo(px - .35, py + .7); X.moveTo(px, py); X.lineTo(px + .35, py + .7); X.strokeStyle = PLUM; lw(3); X.stroke();
    X.beginPath(); X.ellipse(px, py + .7, .45, .12, 0, 0, PI); X.closePath(); X.fillStyle = col('#c8a040'); X.fill(); ink(3, PLUM);
    if (side === 0) { // big dust heap
      X.beginPath(); X.moveTo(px - .42, py + .7); X.quadraticCurveTo(px - .3, py + .7 - .9 * kL, px, py + .7 - 1.0 * kL); X.quadraticCurveTo(px + .3, py + .7 - .9 * kL, px + .42, py + .7); X.closePath(); X.fillStyle = '#8a7e74'; X.fill(); ink(3, PLUM);
      for (let i = 0; i < 18; i++) { ell(px + (rnd(i * 3) - .5) * .6 * (1 - rnd(i * 5) * .4), py + .65 - rnd(i * 5) * .75 * kL, .025, .025); X.fillStyle = 'rgba(255,230,170,.8)'; X.fill(); } }
    else for (let i = 0; i < 3; i++) { ell(px - .08 + i * .08, py + .66, .03, .025); X.fillStyle = '#8a7e74'; X.fill(); ink(1.5, PLUM); } } }
function horse(x, y, z, s, run = 0, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * face, s);
  const g = Math.sin(run), c = o.c || '#f2efe8';
  for (const [lx, ph] of [[-.55, 0], [-.35, PI], [.4, PI / 2], [.6, PI * 1.5]]) { const a = Math.sin(run + ph) * .5; X.beginPath(); X.moveTo(lx, -.75); X.lineTo(lx + Math.sin(a) * .35, -.38); X.lineTo(lx + Math.sin(a) * .5, -.02); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); }
  ell(0, -.9 + g * .02, .8, .35); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.55, -1.05); X.quadraticCurveTo(.75, -1.6, .95, -1.75); X.lineTo(1.15, -1.5); X.quadraticCurveTo(.95, -1.2, .8, -.85); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  ell(1.15, -1.62, .3, .16, .4); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); ell(1.08, -1.72, .035, .045); X.fillStyle = PLUM; X.fill();
  X.beginPath(); X.moveTo(.92, -1.78); X.lineTo(.95, -1.98); X.lineTo(1.04, -1.8); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.95, -1.8); X.quadraticCurveTo(.6, -1.5, .55, -1.05); X.strokeStyle = col('#f0c030', 0, 0); X.lineWidth = .09; X.stroke();
  X.beginPath(); X.moveTo(-.78, -1.0); X.quadraticCurveTo(-1.1, -.9 + g * .1, -1.05, -.5); X.strokeStyle = col('#f0c030', 0, 0); X.lineWidth = .1; X.stroke();
  // wings
  X.beginPath(); X.moveTo(-.1, -1.1); X.quadraticCurveTo(-.4, -1.9 - g * .2, .2, -2.1 - g * .3); X.quadraticCurveTo(.2, -1.6, .25, -1.15); X.closePath(); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.restore(); }
function chariot(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.6, -.2); X.lineTo(-.7, -.95); X.quadraticCurveTo(-.1, -.8, .5, -.7); X.lineTo(.55, -.2); X.closePath(); X.fillStyle = col('#e0b030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  X.beginPath(); X.moveTo(.5, -.45); X.lineTo(1.4, -.5); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  ell(-.05, -.2, .32, .32); X.fillStyle = col('#c8901a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); for (let i = 0; i < 4; i++) { const a = T * 6 + i * PI / 4; X.moveTo(-.05 + Math.cos(a) * .3, -.2 + Math.sin(a) * .3); X.lineTo(-.05 - Math.cos(a) * .3, -.2 - Math.sin(a) * .3); } X.stroke(); X.restore(); }
function flames(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); for (let i = 0; i < 9; i++) { const fx = x + (rnd(i * 3) - .5) * s * 1.4, h = s * (.4 + rnd(i * 5) * .5) * (.8 + .3 * Math.sin(T * 14 + i)) * k;
  X.beginPath(); X.moveTo(fx - .12 * s, y); X.quadraticCurveTo(fx - .1 * s, y - h * .6, fx, y - h); X.quadraticCurveTo(fx + .1 * s, y - h * .6, fx + .12 * s, y); X.closePath(); X.fillStyle = i % 2 ? '#ffb02a' : '#ff5a2a'; X.fill(); ink(2, PLUM); } }
function mythSky() { sky(); for (let i = 0; i < 7; i++) { setLayer(-2, 0); const cx = -2.6 + i * .95 + Math.sin(T * .3 + i) * .1, cy = .35 + rnd(i) * .2;
  for (let j = 0; j < 4; j++) { ell(cx + (j - 1.5) * .3, cy - Math.sin(j * 1.3 + i) * .15, .34, .26); X.fillStyle = col('#fff2e0', 0, 0); X.fill(); } }
  for (let i = 0; i < 7; i++) { setLayer(-2, 0); const cx = -2.6 + i * .95 + Math.sin(T * .3 + i) * .1, cy = .35 + rnd(i) * .2; ell(cx, cy + .12, .7, .16); X.fillStyle = col('#f0d8c0', 0, 0); X.fill(); } }
function farWorld(o = {}) { if (o.space) return spaceFill(o.seed || 1); if (o.obs) return obsRoom(); if (o.ctrl) return ctrlRoom(); if (o.myth) return mythSky(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), b1 = B('first'), bc = B('comet'), bf = B('find'), bt = B('twist'), bw = B('why'), bm = B('mystery'), bp = B('payoff');
  const tSS = w('Sternschnuppen'), t150 = w('150'), tDoch = w('Doch'), tAbs = w('Absender'), tKeine = w('keine'),
    t1862 = w('1862'), tEng = w('England'), tAm = w('Amerika'), tSB = w('Sternbild'), tZw = w('Zwillinge'), tGem = w('Gemini'), tDamals = w('Damals'), tZehn = w('zehn'),
    tNorm = w('Normalerweise'), tKom = w('Kometen', bc.s), tStaub = w('Staub', bc.s), tErde = w('Erde'), tSpur = w('Spur'), tDoch2 = w('Doch', bc.s), tKeinen = w('keinen'),
    t1983 = w('1983'), tIR = w('Infrarot-Satellit'), tSchn = w('schnelles'), tObj = w('Objekt'), tAstr = w('Astronom'), tBahn = w('Bahn'), tGem2 = w('Geminiden', bf.s),
    tNur = w('Nur', bt.s), tKein = w('kein', bt.s), tEs2 = w('Es', bt.s + 1.2), tStein = w('Steinbrocken'), tFuenf = w('fünf'), tTauft = w('tauft'), tPh = w('Phaethon', bt.s),
    tWeiss = w('Weißt'), tPh2 = w('Phaethon', bw.s), tMerk = w('Merkur'), tSeit = w('Seit'), t2009 = w('2009'), tSchw = w('Schweif'), tNat = w('Natrium-Gas'), tNicht = w('nicht', bw.s),
    tSpur2 = w('Staubspur'), tMrd = w('Milliarde'), tViel = w('Viel'), tVor = w('Vor', bm.s), tGew = w('Gewaltiges'), tWas = w('Was', bm.s), tWeissN = w('niemand'),
    tName = w('Name'), tSage = w('Sage'), tPh3 = w('Phaethon', bp.s), tWagen = w('Sonnenwagen'), tNah = w('nah', bp.s), tStuerz = w('stürzt'), tWenn = w('Wenn', bp.s), tWuen = w('wünschst', bp.s), tKruem = w('Krümeln'), tKam = w('kam');
  KICKS = [{ t: tSS, a: 8 }, { t: t150, a: 9 }, { t: tKeine, a: 12 }, { t: t1862, a: 7 }, { t: tGem, a: 8 }, { t: tKom, a: 6 }, { t: tKeinen, a: 11 }, { t: t1983, a: 7 }, { t: tObj, a: 9 }, { t: tBahn, a: 8 },
    { t: tKein, a: 13 }, { t: tPh, a: 10 }, { t: tMerk, a: 8 }, { t: tNat, a: 8 }, { t: tNicht, a: 10 }, { t: tMrd, a: 11 }, { t: tGew, a: 14 }, { t: tStuerz, a: 12 }, { t: tKruem, a: 9 }];
  TREMORS = [{ a: tKeine - .1, b: tKeine + .7, amp: 2.4 }, { a: tKein - .1, b: tKein + .8, amp: 2.8 }, { a: tMerk - .5, b: tSeit, amp: 1.6 }, { a: tGew - .1, b: tGew + 1.1, amp: 3.2 }, { a: tStuerz - .1, b: tStuerz + .9, amp: 2.8 }];
  DANGER = [tKeine, tKein, tGew];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const RAD = [W * .5, 330]; // Gemini radiant on screen
  SHOTS = [
    // 0a hook: winter night, meteors rain
    { s: 0, e: tDoch - .05, light: () => ({ night: .92 }), cam: C(0, tDoch, -11.5, -10.2, -2),
      draw: t => { bgPass({}); meteors(0, 16, RAD[0], RAD[1], 1); bigMeteor(tSS - .2, 220, 260, 760, 700, .7, 12);
        crowdPerson([mom({ x: -.55, z: -2.6, face: 1, pose: 'point', expr: 'grin' }), kid({ x: .45, z: -2.55, face: -1, pose: 'cheer', expr: 'grin' })]);
        if (t > t150 - .1) { label(0, -4.6, -2.2, t150, 'BIS ZU 150', .5, '#ffe14d'); label(0, -4.05, -2.2, t150 + .5, 'PRO STUNDE!', .34, '#ffffff'); } } },
    // 0b hook: the sender is impossible
    { s: tDoch - .05, e: b1.s, light: () => ({ night: .92 }), cam: C(tDoch, b1.s, -10.0, -9.3, 2.5),
      draw: t => { bgPass({}); meteors(0, 14, RAD[0], RAD[1], 1);
        crowdPerson([mom({ x: -.65, z: -2.6, face: 1, pose: t > tKeine ? 'shock' : 'point', expr: t > tKeine ? 'shock' : 'smile' }), kid({ x: .5, z: -2.55, face: -1, pose: t > tKeine ? 'shock' : 'idle', expr: t > tKeine ? 'shock' : 'smile' })]);
        if (t > tAbs - .1) { label(0, -4.7, -2.2, tAbs, 'ABSENDER:', .36, '#ffffff'); qmarks(0, -4.05, -2.2, tAbs + .2, 3, .5); }
        if (t > tKeine - .1) stampText(0, -3.1, -2.2, tKeine, 'UNMÖGLICH?!', .42); } },
    // 1a 1862 observers
    { s: b1.s, e: tSB - .05, light: () => ({ night: .9 }), cam: C(b1.s, tSB, -11.5, -10.3, -2),
      draw: t => { bgPass({}); meteors(b1.s, 4, RAD[0], RAD[1], .8);
        telescope(.75, -2.5, 1.1, -.75);
        crowdPerson([vicM({ x: .1, z: -2.6, face: 1, pose: 'point', expr: 'grin' }), vicW({ x: -.85, z: -2.65, face: 1, pose: 'hold', expr: 'smile' })]);
        label(0, -4.7, -2.2, t1862 - .1, '1862', .7, '#ffe14d');
        if (t > tEng - .1) label(0, -4.05, -2.2, tEng, 'ENGLAND & AMERIKA', .3, '#ffffff');
        if (t > tAm + .3) label(0, -3.6, -2.2, tAm + .3, 'NEUER STROM!', .3, '#ffe14d'); } },
    // 1b Gemini constellation, 10-20 per hour
    { s: tSB - .05, e: bc.s, light: () => ({ night: .9 }), cam: C(tSB, bc.s, -10.4, -9.6, 2),
      draw: t => { bgPass({}); gemini(W * .5, 150, .9, ramp(t, tSB, .8)); meteors(tSB, 3, W * .5, 330, .9);
        crowdPerson([vicM({ x: .55, z: -2.6, face: -1, pose: 'up', expr: 'grin' }), vicW({ x: -.55, z: -2.6, face: 1, pose: 'point', expr: 'smile' })]);
        if (t > tZw - .1) label(0, -3.95, -2.2, tZw, 'ZWILLINGE', .4, '#ffffff');
        if (t > tGem - .1) { label(0, -3.4, -2.2, tGem, '= GEMINI', .34, '#ffe14d'); sparkle(0, -5.4, -2.15, tGem, .6, 6); }
        if (t > tZehn - .1) { bubbleText(0, -2.75, -2.2, tZehn, '10–20 / STUNDE', .38, '#fff6c8'); } } },
    // 2a comets leave dust, Earth crosses
    { s: bc.s, e: tDoch2 - .05, light: () => ({ night: .25 }), cam: C(bc.s, tDoch2, -11.5, -10.4, -2),
      draw: t => { bgPass({ obs: true });
        screen(() => { sunBall(-1.2, -4.3, -2.45, .38); orbit(-.2, -4.3, 1.75, .95, .1, -2.45);
          const a = -.5 + (t - bc.s) * .55, [cx, cy] = ellPt(-.2, -4.3, 1.75, .95, .1, a);
          dustRing(-.2, -4.3, 1.75, .95, .1, -2.45, 120, ramp(t, tStaub - .2, 1.2) * .8 + .05);
          comet(cx, cy, -2.45, .32, Math.atan2(cy + 4.3, cx + 1.2));
          if (t > tErde - .2) { const u = ramp(t, tErde - .2, 1.6); earthBall(lerp(1.85, .2, u), lerp(-2.7, -3.55, u), -2.45, .2); }
          if (t > tKom - .1) label(cx, cy - .5, -2.45, tKom, 'KOMET', .3, '#ffffff');
          if (t > tSpur - .1) label(.9, -5.8, -2.45, tSpur, 'STAUBSPUR', .3, '#ffe14d'); });
        person(prof({ x: -1.0, z: -2.6, face: 1, pose: 'point', item: 'pointer', expr: 'grin' })); person(student({ x: 1.05, z: -2.6, face: -1, pose: 'idle', expr: 'smile' })); } },
    // 2b no comet found for the Geminids
    { s: tDoch2 - .05, e: bf.s, light: () => ({ night: .25 }), cam: C(tDoch2, bf.s, -10.4, -9.7, 2.5),
      draw: t => { bgPass({ obs: true });
        screen(() => { const mx = Math.sin(T * 2.2) * 1.2, my = -4.4 + Math.cos(T * 1.7) * .9; setLayer(-2.45, 0); ell(mx, my, .5, .5); X.fillStyle = 'rgba(200,230,255,.18)'; X.fill(); X.strokeStyle = '#d8c070'; lw(7); X.stroke();
          X.beginPath(); X.moveTo(mx + .36, my + .36); X.lineTo(mx + .8, my + .8); X.strokeStyle = '#8a5a34'; lw(12); X.stroke(); label(0, -5.75, -2.45, tDoch2, 'GEMINIDEN-KOMET?', .3, '#ffffff'); });
        person(prof({ x: -1.0, z: -2.6, face: 1, pose: t > tKeinen ? 'shock' : 'point', item: t > tKeinen ? null : 'pointer', expr: t > tKeinen ? 'shock' : 'worried' }));
        person(student({ x: 1.05, z: -2.6, face: -1, pose: t > tKeinen ? 'shock' : 'idle', expr: t > tKeinen ? 'shock' : 'worried' }));
        if (t > tKeinen - .1) stampText(0, -3.1, -2.2, tKeinen, 'NICHTS!', .5); } },
    // 3a 1983 infrared satellite finds a fast object
    { s: bf.s, e: tAstr - .05, light: () => ({ night: .15 }), cam: C(bf.s, tAstr, -11.5, -10.2, -2),
      draw: t => { bgPass({ ctrl: true }); desk(.1, -2.4, 3.0);
        crt(-.6, -.95, -2.42, 1.25, .95, (cx, cy) => { satellite(cx - .15, cy - .05 + Math.sin(T) * .03, -2.42, .18, .3); if (t > tSchn - .2) { const bl = (T * 3 % 1) < .6; if (bl) { ell(cx + .4, cy - .2, .05, .05); X.fillStyle = '#7aff9a'; X.fill(); } } });
        crt(.75, -.95, -2.42, 1.0, .95, (cx, cy) => { X.font = '800 .1px Poppins'; X.fillStyle = '#7aff9a'; for (let i = 0; i < 7; i++) X.fillText(((rnd(i + Math.floor(T * 4)) * 1e6) | 0).toString(16).toUpperCase(), cx - .42, cy - .35 + i * .12); });
        person(student({ x: -.2, z: -2.65, face: 1, pose: t > tObj ? 'shock' : 'hold2', expr: t > tObj ? 'shock' : 'smile' }));
        label(0, -4.7, -2.2, t1983 - .1, '1983', .7, '#ffe14d');
        if (t > tIR - .1) label(0, -4.05, -2.2, tIR, 'INFRAROT-SATELLIT IRAS', .26, '#ffffff');
        if (t > tObj - .1) { stampText(0, -3.3, -2.2, tObj, 'SCHNELLES OBJEKT!', .32); sparkle(.2, -2.2, -2.15, tObj, .5, 6); } } },
    // 3b astronomer: orbit matches the Geminids
    { s: tAstr - .05, e: bt.s, light: () => ({ night: .25 }), cam: C(tAstr, bt.s, -10.8, -9.9, 2),
      draw: t => { bgPass({ obs: true });
        screen(() => { sunBall(-.2, -4.3, -2.45, .3); dustRing(.2, -4.3, 1.7, .85, -.25, -2.45, 140, 1, '255,220,160');
          const u = ramp(t, tBahn - .4, 1.0); setLayer(-2.45, 0); X.save(); X.beginPath(); X.ellipse(.2 + (1 - u) * .5, -4.3 - (1 - u) * .4, 1.7, .85, -.25 + (1 - u) * .5, 0, 2 * PI); X.strokeStyle = '#7aff9a'; lw(6); X.stroke(); X.restore();
          if (t > tBahn - .1) label(-1.0, -5.75, -2.45, tBahn, 'BAHN', .3, '#7aff9a');
          if (t > tGem2 - .1) { label(.9, -5.75, -2.45, tGem2, '= GEMINIDEN!', .3, '#ffe14d'); sparkle(.2, -4.3, -2.4, tGem2, .8, 8); } });
        person(prof({ x: -1.0, z: -2.6, face: 1, pose: t > tGem2 ? 'cheer' : 'point', item: t > tGem2 ? null : 'pointer', expr: 'grin' })); person(student({ x: 1.05, z: -2.6, face: -1, pose: t > tGem2 ? 'cheer' : 'idle', expr: 'grin' })); } },
    // 4a twist: not a comet!
    { s: bt.s, e: tEs2 - .05, light: () => ({}), cam: C(bt.s, tEs2, -10.6, -9.6, -3),
      draw: t => { bgPass({ space: true, seed: 3 }); const k = eob(ramp(t, bt.s, .7)); rock(.35, -3.7, -2.4, .95 * k + .01, { rot: T * .15, face: 'smile' });
        person(astro({ x: -1.0, z: -2.6, y: -.9 + Math.sin(T * 1.5) * .1, face: 1, lean: -8, pose: t > tKein ? 'shock' : 'point', expr: t > tKein ? 'shock' : 'smile' }));
        if (t > tKein - .1) stampText(.35, -5.1, -2.2, tKein, 'KEIN KOMET!', .45); } },
    // 4b 5 km rock, named Phaethon
    { s: tEs2 - .05, e: bw.s, light: () => ({}), cam: C(tEs2, bw.s, -11.2, -10.0, 2.5),
      draw: t => { bgPass({ space: true, seed: 3 }); rock(.4, -3.5, -2.4, 1.05, { rot: T * .15, face: t > tPh ? 'grin' : 'smile' });
        person(astro({ x: -1.15, z: -2.6, y: -.8 + Math.sin(T * 1.5) * .1, face: 1, lean: -8, pose: 'point', expr: 'grin' }));
        if (t > tStein - .1 && t < tPh - .1) label(.4, -5.4, -2.2, tStein, 'STEINBROCKEN', .36, '#ffffff');
        if (t > tFuenf - .1) { setLayer(-2.2, 0); X.beginPath(); X.moveTo(-.75, -2.25); X.lineTo(1.55, -2.25); X.moveTo(-.75, -2.4); X.lineTo(-.75, -2.1); X.moveTo(1.55, -2.4); X.lineTo(1.55, -2.1); X.strokeStyle = '#ffe14d'; lw(6); X.stroke(); label(.4, -1.75, -2.2, tFuenf, 'CA. 5 KM', .3, '#ffe14d'); }
        if (t > tPh - .1) { label(.15, -5.4, -2.2, tPh, 'PHAETHON', .48, '#ffe14d'); sparkle(.4, -3.5, -2.15, tPh, .55, 7); } } },
    // 5a why: closer to the Sun than Mercury
    { s: bw.s, e: tSeit - .05, light: () => ({ night: .25 }), cam: C(bw.s, tSeit, -11.2, -10.2, -2),
      draw: t => { bgPass({ obs: true });
        screen(() => { sunBall(-1.3, -4.25, -2.45, .32); orbit(-1.3, -4.25, .8, .8, 0, -2.45, 'rgba(170,200,255,.6)');
          const ma = T * 1.2; ell(-1.3 + Math.cos(ma) * .8, -4.25 + Math.sin(ma) * .8, .07, .07); X.fillStyle = '#c8b8a0'; X.fill(); ink(2, PLUM);
          orbit(.35, -4.25, 2.0, .9, 0, -2.45, 'rgba(255,200,150,.7)');
          const u = ramp(t, tPh2 - .3, tMerk - tPh2 + .5), a = lerp(.3, PI, u), [px, py] = ellPt(.35, -4.25, 2.0, .9, 0, a);
          rock(px, py, -2.45, .17, { rot: T, hot: ramp(t, tMerk - .6, .6), px: 3 });
          if (t > tMerk - .1) { label(-.6, -2.65, -2.45, tMerk, 'MERKUR', .2, '#aac8ff'); label(.4, -5.85, -2.45, tMerk + .2, 'NÄHER ALS MERKUR!', .28, '#ffe14d'); } });
        qmarks(0, -1.95, -2.2, tWeiss, 3, .35);
        person(prof({ x: -1.05, z: -2.6, face: 1, pose: 'point', item: 'pointer', expr: t > tMerk ? 'shock' : 'smile' })); person(student({ x: 1.05, z: -2.6, face: -1, pose: 'idle', expr: t > tMerk ? 'shock' : 'smile' })); } },
    // 5b 2009 tail – sodium gas, not dust
    { s: tSeit - .05, e: bm.s, light: () => ({}), cam: C(tSeit, bm.s, -11.0, -10.0, 2.5),
      draw: t => { bgPass({ space: true, seed: 9 }); sunBall(-2.9, -5.2, -2.4, 1.4);
        const tk = ramp(t, tSchw - .3, .8); if (tk > 0) { setLayer(-2.4, 0); X.save(); X.globalCompositeOperation = 'lighter'; X.translate(.6, -3.6); X.rotate(.45);
          const na = ramp(t, tNat - .2, .5); X.beginPath(); X.moveTo(0, -.35); X.quadraticCurveTo(1.4 * tk, -.6, 2.6 * tk, -.35 + Math.sin(T * 2) * .05); X.lineTo(2.6 * tk, .45); X.quadraticCurveTo(1.4 * tk, .5, 0, .35); X.closePath();
          const g = X.createLinearGradient(0, 0, 2.6, 0); g.addColorStop(0, na > .5 ? 'rgba(255,180,40,.85)' : 'rgba(220,230,255,.75)'); g.addColorStop(1, 'rgba(255,160,40,0)'); X.fillStyle = g; X.fill(); X.restore(); }
        rock(.6, -3.6, -2.4, .55, { rot: T * .3, hot: .8, face: 'hot' }); satellite(1.55, -5.4, -2.35, .25, -.3);
        person(astro({ x: -1.05, z: -2.6, y: -.7 + Math.sin(T * 1.5) * .1, face: 1, lean: -6, pose: t > tNicht ? 'shock' : 'point', expr: t > tNicht ? 'shock' : 'grin' }));
        label(.6, -6.0, -2.2, t2009 - .1, '2009: SONDEN', .26, '#ffffff');
        if (t > tSchw - .1) label(.8, -2.35, -2.2, tSchw, 'SCHWEIF!', .36, '#ffe14d');
        if (t > tNat - .1) label(.75, -1.85, -2.2, tNat, 'NATRIUM-GAS', .3, '#ffb02a');
        if (t > tNicht - .1) stampText(.3, -4.95, -2.2, tNicht, 'KEIN STAUB', .42); } },
    // 6a mystery: 1 billion tonnes – way too much
    { s: bm.s, e: tVor - .05, light: () => ({ night: .25 }), cam: C(bm.s, tVor, -11.2, -10.2, -2),
      draw: t => { bgPass({ obs: true }); const tilt = lerp(0, -.35, eob(ramp(t, tMrd - .3, .6)));
        balance(0, -2.4, tilt, eob(ramp(t, tSpur2 - .2, .6)), 1);
        if (t > tSpur2 - .1) label(-1.05, -4.3 + Math.sin(tilt) * 1.05, -2.2, tSpur2, 'STAUBSPUR', .28, '#ffffff');
        if (t > tMrd - .1) label(0, -5.3, -2.2, tMrd, '1 MILLIARDE TONNEN', .36, '#ffe14d');
        if (t > tViel - .1) stampText(.7, -3.7, -2.2, tViel, 'VIEL ZU VIEL!', .36);
        label(1.05, -2.25 - Math.sin(tilt) * 1.05 - .55, -2.2, bm.s + .6, 'HEUTE', .24, '#ffffff');
        person(prof({ x: -1.7, z: -2.7, face: 1, pose: t > tViel ? 'shock' : 'idle', expr: t > tViel ? 'shock' : 'worried' })); person(student({ x: 1.75, z: -2.7, face: -1, pose: 'point', expr: 'worried' })); } },
    // 6b something violent happened – a breakup
    { s: tVor - .05, e: bp.s, light: () => ({}), cam: C(tVor, bp.s, -11.0, -10.2, 2.5),
      draw: t => { bgPass({ space: true, seed: 5 }); const u = ramp(t, tGew, 1.4);
        rock(.45 - u * .3, -3.9 - u * .15, -2.4, .9, { rot: .2 - u * .3, crack: ramp(t, tGew - .5, .5), face: t > tGew ? 'shock' : 'smile' });
        if (t > tGew) { rock(1.25 + u * .7, -3.2 + u * .5, -2.38, .32, { rot: u * 3 }); setLayer(-2.35, 0);
          for (let i = 0; i < 26; i++) { const d = (t - tGew) * (1 + rnd(i) * 1.6), a = rnd(i * 3) * 2 * PI; ell(.9 + Math.cos(a) * d, -3.6 + Math.sin(a) * d * .8, .03 + rnd(i * 7) * .04, .03 + rnd(i * 7) * .04); X.fillStyle = i % 3 ? '#a89c90' : '#ffd080'; X.fill(); }
          const fl = 1 - ramp(t, tGew, .5); if (fl > 0) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,240,210,${fl * .7})`; X.fillRect(0, 0, W, H); } }
        label(.15, -5.6, -2.2, tVor - .1, 'VOR TAUSENDEN JAHREN', .25, '#ffffff');
        person(astro({ x: -1.15, z: -2.6, y: -.6 + Math.sin(T * 1.5) * .1, face: 1, lean: -6, pose: t > tWas ? 'up' : (t > tGew ? 'shock' : 'idle'), expr: t > tGew ? 'shock' : 'smile' }));
        if (t > tWas - .1) { qmarks(.45, -2.2, -2.2, tWas, 3, .5); label(.45, -1.55, -2.2, tWas + .2, 'WAS GENAU?', .34, '#ffe14d'); } } },
    // 7a myth: Phaethon drives the sun chariot, too close, crashes
    { s: bp.s, e: tWenn - .05, light: () => ({ gold: .9 }), cam: C(bp.s, tWenn, -11.2, -10.0, -2),
      draw: t => { bgPass({ myth: true }); const fall = ramp(t, tStuerz - .1, 1.0), hot = ramp(t, tNah - .5, .6);
        sunBall(1.4 + Math.sin(T) * .05, -5.3, -2.4, .55 + hot * .15);
        const bx = -.9 + (t - bp.s) * .08, by = -2.1 - (t - bp.s) * .12 + fall * fall * 1.1, rot = fall * .55;
                horse(bx + 1.15, by + .3, -2.5, .55, T * 10, 1); horse(bx + 1.5, by + .36, -2.5, .55, T * 10 + 1.5, 1, { c: '#ffe9c8' });
        person(greek({ x: bx - .2, y: by - .3, z: -2.5, h: 1.65, face: 1, lean: fall * -20, pose: t > tNah ? 'shock' : 'hold2', item: t > tNah ? null : 'reins', expr: t > tNah ? 'shock' : 'grin' }));
        chariot(bx - .15, by + .1, -2.5, 1.1); flames(bx - .15, by - .75, -2.5, .8, hot);
        if (t > tSage - .1) label(0, -6.0, -2.2, tSage, 'GRIECHISCHE SAGE', .3, '#ffffff');
        if (t > tPh3 - .1) label(0, -5.45, -2.2, tPh3, 'PHAETHON', .46, '#ffe14d');
        if (t > tNah - .1) stampText(-.3, -4.6, -2.2, tNah, 'ZU NAH!', .42); } },
    // 7b payoff: wishing on Phaethon's crumbs
    { s: tWenn - .05, e: bp.e, light: () => ({ night: .92 }), cam: t => keys(t, [{ t: tWenn, x: 0, y: -1.5, z: -11.0, hy: 250, roll: -2 }, { t: tKruem, x: 0, y: -1.6, z: -9.8, hy: 245, roll: -3 }, { t: bp.e, x: 0, y: -1.6, z: -9.5, hy: 245, roll: -3.5 }]),
      draw: t => { bgPass({}); meteors(tWenn - 2, 14, RAD[0], RAD[1], 1); bigMeteor(tWuen - .3, 300, 240, 700, 620, .9, 12);
        crowdPerson([mom({ x: -.6, z: -2.6, face: 1, pose: 'idle', expr: t > tKruem ? 'neutral' : 'smile' }), kid({ x: .45, z: -2.55, face: -1, pose: 'hold2', expr: t > tKam ? 'grin' : 'smile' })]);
        if (t > tWuen - .1) bubbleText(.5, -2.15, -2.2, tWuen, 'WÜNSCH DIR WAS!', .38, '#fff6c8');
        if (t > tKruem - .2) { const k = eob(ramp(t, tKruem - .2, .5)); rock(0, -4.0, -2.3, .35 * k + .01, { rot: T * .8, hot: .5, face: 'grin' }); label(0, -4.75, -2.2, tKruem, 'PHAETHON-KRÜMEL', .31, '#ffe14d'); }
        if (t > tKam + .25) label(0, -5.45, -2.2, tKam + .25, 'HÖHEPUNKT: NACHT ZUM 14.12.', .2, '#ffffff'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
