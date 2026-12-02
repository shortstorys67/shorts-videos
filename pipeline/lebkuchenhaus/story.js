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
// Das Lebkuchenhaus – im Märchen war es gar nicht aus Lebkuchen
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'witch') { X.beginPath(); X.ellipse(0, top + .16 * HH, .85 * hw, .13 * HH, 0, 0, 2 * PI); X.fillStyle = col('#3a2448', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.42 * hw, top + .14 * HH); X.quadraticCurveTo(-.1 * hw, top - .5 * HH, .1 * hw, top - 1.05 * HH); X.quadraticCurveTo(.35 * hw, top - .95 * HH, .62 * hw, top - .85 * HH);
    X.quadraticCurveTo(.3 * hw, top - .5 * HH, .42 * hw, top + .14 * HH); X.closePath(); X.fillStyle = col('#4a2c5a', 0, 0); X.fill(); X.stroke();
    rect(-.42 * hw, top + .0 * HH, .84 * hw, .1 * HH); X.fillStyle = col('#7ac04a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.48 * hw, hy - .1 * HH); X.quadraticCurveTo(-.75 * hw, hy + .4 * HH, -.55 * hw, hy + .7 * HH); X.strokeStyle = col('#9a9aa6', 0, 0); X.lineWidth = .09 * hw; X.stroke(); X.restore(); return; }
  if (t === 'toque') { rect(-.38 * hw, top - .05 * HH, .76 * hw, .2 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    for (const [dx, r] of [[-.25, .22], [0, .26], [.25, .22]]) { ell(dx * hw, top - .25 * HH, r * hw, r * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); }
    rect(-.36 * hw, top - .08 * HH, .72 * hw, .16 * HH); X.fillStyle = '#ffffff'; X.fill(); X.restore(); return; }
  if (t === 'braids') { X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#e0a84a', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { ell(s * .5 * hw, hy + (.0 + i * .17) * HH, .09 * hw, .1 * HH); X.fillStyle = col('#e0a84a', 0, 0); X.fill(); X.stroke(); }
      ell(s * .5 * hw, hy + .52 * HH, .06 * hw, .05 * HH); X.fillStyle = '#d23a4a'; X.fill(); }
    X.restore(); return; }
  if (t === 'mop') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .36 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#7a4a26', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) { ell((-.3 + i * .2) * hw, top + .02 * HH, .12 * hw, .1 * HH); X.fillStyle = col('#7a4a26', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'curls') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .36 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#4a3428', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { ell(s * .52 * hw, hy - .1 * HH, .12 * hw, .2 * HH); X.fillStyle = col('#4a3428', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'cake') { const cx = r[0] + .05, cy = r[1] - .06; ell(cx, cy, .17, .1); X.fillStyle = col('#9a5a2a', 0, 0); X.fill(); X.stroke();
    for (const [dx, dy] of [[-.07, -.02], [.05, -.03], [0, .03]]) { ell(cx + dx, cy + dy, .025, .02); X.fillStyle = '#f2e6c8'; X.fill(); } return; }
  if (t === 'book') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; X.save(); X.translate(cx, cy); X.rotate(-.08);
    X.beginPath(); X.moveTo(0, .05); X.lineTo(-.24, 0); X.lineTo(-.24, -.26); X.lineTo(0, -.21); X.lineTo(.24, -.26); X.lineTo(.24, 0); X.closePath(); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(0, .05); X.lineTo(0, -.21); X.stroke(); for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(-.2, -.18 + i * .06); X.lineTo(-.04, -.15 + i * .06); X.moveTo(.04, -.15 + i * .06); X.lineTo(.2, -.18 + i * .06); X.lineWidth = .01; X.stroke(); } X.restore(); return; }
  if (t === 'quill') { X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .1, r[1] - .25, r[0] + .2, r[1] - .38); X.quadraticCurveTo(r[0] + .02, r[1] - .2, r[0], r[1] + .05); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); return; }
  if (t === 'wand') { X.beginPath(); X.moveTo(r[0], r[1] + .08); X.lineTo(r[0] + .18, r[1] - .45); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .04; X.stroke();
    const sx = r[0] + .18, sy = r[1] - .5; X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .035 : .09, a = j * PI / 5 - PI / 2 + T * 3; X.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#b8ff6a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); return; }
  if (t === 'gbit') { const cx = r[0] + .03, cy = r[1] - .05; gmanShape(cx, cy, .22); return; }
  return _item(t, hands, h, p);
};
const kidG = (o) => Object.assign({ kid: true, h: 1.25, c: '#d2506a', hat: 'braids', belt: null, shoe: '#4a2a1e', seed: 81, expr: 'smile' }, o);
const kidH = (o) => Object.assign({ kid: true, h: 1.3, c: '#3a7ac0', hat: 'mop', belt: '#2a2a3a', shoe: '#3a2a1e', seed: 82, expr: 'smile' }, o);
const baker = (o) => Object.assign({ c: '#f2ead8', hat: 'toque', belt: '#9a5a2a', shoe: '#3a2a1e', seed: 83, h: 1.72, expr: 'grin', must: '#6a4a2a' }, o);
const grimm = (o) => Object.assign({ c: '#2e3446', hat: 'curls', belt: null, shoe: '#1e1a20', seed: 84, h: 1.76, expr: 'smile' }, o);
const adel = (o) => Object.assign({ c: '#8a4a6a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 85, h: 1.62, expr: 'smile' }, o);
const composer = (o) => Object.assign({ c: '#2a2a3a', hat: 'hair', belt: '#7a2a2a', shoe: '#1e1a20', seed: 86, h: 1.76, expr: 'grin', must: '#3a2620' }, o);
const witch = (o) => Object.assign({ c: '#3a2a4a', hat: 'witch', skin: '#d6e6b8', belt: '#7ac04a', shoe: '#1e1a20', seed: 87, h: 1.7, expr: 'grin' }, o);
const fan = (o) => Object.assign({ c: '#7a3a4a', hat: 'wool', belt: null, shoe: '#2a1e16', seed: 88, h: 1.68, expr: 'grin' }, o);

// ---------- props ----------
function gmanShape(x, y, s, o = {}) { // gingerbread figure, centered, height ~ 2*s
  X.save(); X.translate(x, y); X.scale(s, s); const c = o.c || '#b06a32';
  const P = () => { X.beginPath(); X.arc(0, -.62, .28, 0, 2 * PI); X.moveTo(-.22, -.38); X.lineTo(-.6, -.22); X.lineTo(-.6, -.06); X.lineTo(-.24, -.14); X.lineTo(-.3, .5); X.lineTo(-.12, .55); X.lineTo(0, .18); X.lineTo(.12, .55); X.lineTo(.3, .5); X.lineTo(.24, -.14); X.lineTo(.6, -.06); X.lineTo(.6, -.22); X.lineTo(.22, -.38); X.closePath(); };
  P(); X.strokeStyle = PLUM; X.lineWidth = .2; X.lineJoin = 'round'; X.stroke(); X.fillStyle = col(c, 0, 0); X.fill(); X.lineWidth = .12; X.strokeStyle = col(c, 0, 0); X.stroke();
  for (const sx of [-1, 1]) { ell(sx * .1, -.66, .045, .05); X.fillStyle = '#ffffff'; X.fill(); }
  X.beginPath(); X.arc(0, -.6, .13, .2 * PI, .8 * PI); X.strokeStyle = '#ffffff'; X.lineWidth = .05; X.stroke();
  for (const sx of [-1, 1]) { X.beginPath(); for (let i = 0; i < 4; i++) X.lineTo(sx * (.38 + i * .06), -.24 + (i % 2) * .06); X.stroke(); }
  for (const [by, cc] of [[-.25, '#e04a3a'], [-.08, '#4ac07a'], [.08, '#f0c030']]) { ell(0, by, .055, .055); X.fillStyle = cc; X.fill(); }
  if (o.witch) { X.beginPath(); X.moveTo(-.34, -.82); X.lineTo(.14, -1.45); X.lineTo(.34, -.82); X.closePath(); X.fillStyle = '#4a2c5a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); rect(-.46, -.86, .92, .08); X.fillStyle = '#4a2c5a'; X.fill(); X.stroke(); }
  X.restore(); }
function gman(x, y, z, s, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(Math.sin(T * 2 + x * 5) * .06); gmanShape(0, 0, s, o); X.restore(); }
// gingerbread / bread house. mat: 'ginger' | 'bread'. bites: number of bites taken (0..n)
function ghouse(x, z, s, o = {}) { const k = o.k ?? 1; if (k <= 0) return; setLayer(z, 0); const oy = o.y || 0; X.save(); X.translate(x, oy); X.scale(s * k, s * k);
  const bites = o.bites || 0, BT = [[.75, -1.5, .38], [-.75, -1.2, .4], [.0, -2.1, .34], [.8, -.5, .38], [-.8, -.3, .36], [.2, -1.3, .3]];
  if (bites > 0) { X.beginPath(); X.rect(-3, -4, 6, 4.2); for (let i = 0; i < Math.min(BT.length, Math.ceil(bites)); i++) { const [bx, by, br] = BT[i], kk = clamp(bites - i, 0, 1) * br; X.moveTo(bx + kk, by); X.arc(bx, by, kk, 0, 2 * PI); } X.clip('evenodd'); }
  const biteRing = () => { if (bites <= 0) return; X.save(); X.beginPath(); X.rect(-.8, -1.25, 1.6, 1.25); X.moveTo(-1.02, -1.18); X.lineTo(0, -2.25); X.lineTo(1.02, -1.18); X.closePath(); X.rect(.45, -2.06, .25, .5); X.clip();
    for (let i = 0; i < Math.min(BT.length, Math.ceil(bites)); i++) { const [bx, by, br] = BT[i], kk = clamp(bites - i, 0, 1) * br; X.beginPath(); X.arc(bx, by, kk, 0, 2 * PI); X.strokeStyle = col('#e8b070', 0, 0); X.lineWidth = .14; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); } X.restore(); };
  const bread = o.mat === 'bread';
  // walls
  rect(-.8, -1.25, 1.6, 1.25); X.fillStyle = col(bread ? '#d9a35a' : '#a8642e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke();
  if (bread) { for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(-.8, -.3 - i * .3); X.quadraticCurveTo(0, -.22 - i * .3, .8, -.3 - i * .3); X.strokeStyle = col('#b07a36', 0, 0); X.lineWidth = .03; X.stroke(); }
    for (let i = 0; i < 14; i++) { ell(-.7 + rnd(i * 3) * 1.4, -.1 - rnd(i * 7) * 1.1, .02, .012); X.fillStyle = col('#f2e2b8', 0, 0); X.fill(); } }
  else { X.beginPath(); for (const sx of [-1, 1]) { for (let i = 0; i < 9; i++) X.lineTo(sx * .8 + (i % 2 ? sx * -.05 : 0), -1.2 + i * .14); X.moveTo(-.8, -1.2); } X.strokeStyle = '#ffffff'; X.lineWidth = .045; X.stroke(); }
  // windows
  for (const wx of [-.45, .45]) { rect(wx - .17, -1.0, .34, .34);
    X.fillStyle = bread ? 'rgba(200,235,255,.85)' : (NIGHT > .3 ? '#ffd27a' : '#ffe9a8'); X.fill(); X.strokeStyle = bread ? '#ffffff' : '#ffffff'; X.lineWidth = .05; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    if (bread) { X.beginPath(); X.moveTo(wx - .1, -.95); X.lineTo(wx - .02, -.8); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = .03; X.stroke(); }
    else { X.beginPath(); X.moveTo(wx, -1.0); X.lineTo(wx, -.66); X.moveTo(wx - .17, -.83); X.lineTo(wx + .17, -.83); X.strokeStyle = '#ffffff'; X.lineWidth = .03; X.stroke(); } }
  // door
  X.beginPath(); X.moveTo(-.18, 0); X.lineTo(-.18, -.5); X.arc(0, -.5, .18, PI, 2 * PI); X.lineTo(.18, 0); X.closePath(); X.fillStyle = col(bread ? '#8a5a2a' : '#5a3218', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  if (!bread) { X.strokeStyle = '#ffffff'; X.lineWidth = .035; X.stroke(); ell(.1, -.3, .03, .03); X.fillStyle = '#f0c030'; X.fill(); }
  // roof
  X.beginPath(); X.moveTo(-1.02, -1.18); X.lineTo(0, -2.25); X.lineTo(1.02, -1.18); X.closePath(); X.fillStyle = col(bread ? '#f0a6bc' : '#8a4e22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke();
  if (bread) { X.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12, xx = -1.02 + u * 2.04, yy = -1.18 - (1 - Math.abs(u - .5) * 2) * 1.07; X.lineTo(xx, yy + .05); } X.strokeStyle = '#fff6e8'; X.lineWidth = .1; X.stroke();
    for (let i = 0; i < 9; i++) { ell(-.55 + rnd(i * 5 + 2) * 1.1, -1.35 - rnd(i * 9) * .55, .04, .04); X.fillStyle = ['#e04a3a', '#ffffff', '#f0c030'][i % 3]; X.fill(); } }
  else { for (let r = 0; r < 4; r++) { X.beginPath(); const yy = -1.3 - r * .24, half = 1.0 * (1 - (r * .24 + .12) / 1.07); for (let i = 0; i <= 8; i++) { const xx = -half + i * half / 4; X.lineTo(xx, yy + (i % 2 ? .06 : 0)); } X.strokeStyle = '#ffffff'; X.lineWidth = .04; X.stroke(); }
    X.beginPath(); X.moveTo(-1.02, -1.18); X.lineTo(0, -2.25); X.lineTo(1.02, -1.18); X.strokeStyle = '#ffffff'; X.lineWidth = .08; X.stroke();
    for (let i = 0; i < 7; i++) { const u = (i + .5) / 7, xx = -1.02 + u * 2.04, yy = -1.18 - (1 - Math.abs(u - .5) * 2) * 1.07; ell(xx, yy + .02, .05, .05); X.fillStyle = ['#e04a3a', '#4ac07a', '#f0c030', '#4a8ae0'][i % 4]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); } }
  // chimney
  rect(.45, -2.0, .22, .4); X.fillStyle = col(bread ? '#d9a35a' : '#a8642e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); rect(.42, -2.06, .28, .08); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
  biteRing(); X.restore();
  if (bites > 0) { setLayer(z, 0); for (let i = 0; i < 10 * Math.min(bites, 4); i++) { ell(x + (rnd(i * 3) - .5) * 2 * s, oy - .03, .03 * s, .02 * s); X.fillStyle = col('#a8642e', 0, 0); X.fill(); } }
}
function book(x, y, z, s, k = 1, title = 'MÄRCHEN') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#8a2a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.42, -.58, .84, 1.16); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f0c030'; title.split('|').forEach((l, i) => X.fillText(l, 0, -.25 + i * .14));
  X.restore(); X.textAlign = 'left'; }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function note(x, y, z, s, t0, i = 0) { if (T < t0) return; const u = T - t0, k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0);
  X.save(); X.translate(x + Math.sin(T * 2 + i) * .08, y - (u * .15) % 1); X.scale(s * k, s * k); X.rotate(Math.sin(T * 1.6 + i) * .2);
  ell(0, 0, .16, .12, -.4); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.13, -.04); X.lineTo(.13, -.62); X.quadraticCurveTo(.3, -.5, .34, -.3); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.restore(); }
function notes(x, y, z, t0, n = 5, spread = 1.6, s = .7) { for (let i = 0; i < n; i++) note(x + (rnd(i * 3 + 1) - .5) * spread, y - rnd(i * 5) * 1.2, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .12, i); }
function bee(x, y, z, s, i = 0) { setLayer(z, 0); X.save(); X.translate(x + Math.sin(T * 3 + i * 2) * .3, y + Math.sin(T * 5 + i) * .12); X.scale(s, s);
  for (const sx of [-1, 1]) { ell(sx * .08, -.16, .1, .14, sx * .5); X.fillStyle = 'rgba(230,245,255,.85)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  ell(0, 0, .18, .12); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  for (const bx of [-.05, .06]) { rect(bx, -.11, .04, .22); X.fillStyle = '#2a1e16'; X.fill(); } ell(.14, -.02, .025, .025); X.fillStyle = PLUM; X.fill(); X.restore(); }
function honeyPot(x, z, s) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.35, -.7); X.quadraticCurveTo(-.55, -.3, -.35, 0); X.lineTo(.35, 0); X.quadraticCurveTo(.55, -.3, .35, -.7); X.closePath(); X.fillStyle = col('#c87a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.moveTo(-.38, -.68); X.quadraticCurveTo(-.2, -.5, -.1, -.62); X.quadraticCurveTo(0, -.42, .1, -.6); X.quadraticCurveTo(.25, -.48, .38, -.68); X.closePath(); X.fillStyle = '#f0b020'; X.fill(); X.stroke();
  rect(-.4, -.8, .8, .12); X.fillStyle = col('#a85a2a', 0, 0); X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff6d8'; X.fillText('HONIG', 0, -.25); X.textAlign = 'left'; X.restore(); }
function spiceSack(x, z, s, txt, c = '#c8a86a', fill = '#a83a2a') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.4, 0); X.quadraticCurveTo(-.5, -.5, -.32, -.8); X.lineTo(.32, -.8); X.quadraticCurveTo(.5, -.5, .4, 0); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, -.8, .3, .08); X.fillStyle = col(fill, 0, 0); X.fill(); X.stroke();
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a1a'; X.fillText(txt, 0, -.35); X.textAlign = 'left'; X.restore(); }
function cart(x, z, s, face = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * face, s);
  rect(-.9, -.95, 1.8, .45); X.fillStyle = col('#8a5a34', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  for (const wx of [-.5, .5]) { ell(wx, -.32, .3, .3); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.stroke(); for (let a = 0; a < 4; a++) { X.beginPath(); X.moveTo(wx + Math.cos(a * PI / 4 + T * 2) * .28, -.32 + Math.sin(a * PI / 4 + T * 2) * .28); X.lineTo(wx - Math.cos(a * PI / 4 + T * 2) * .28, -.32 - Math.sin(a * PI / 4 + T * 2) * .28); X.lineWidth = .025; X.stroke(); } }
  X.beginPath(); X.moveTo(.9, -.7); X.lineTo(1.5, -.55); X.lineWidth = .05; X.stroke(); X.restore(); }
function oven(x, z, s, open = 0, fire = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-1, 0); X.lineTo(-1, -1.3); X.quadraticCurveTo(0, -2.3, 1, -1.3); X.lineTo(1, 0); X.closePath(); X.fillStyle = col('#a85a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const bx = -1 + c * .4 + (r % 2 ? .2 : 0), by = -.22 - r * .22; if (bx > .85) continue; rect(bx, by, .4, .22); X.strokeStyle = col('#7a3a26', 0, 0); X.lineWidth = .015; X.stroke(); }
  X.beginPath(); X.moveTo(-.5, -.2); X.lineTo(-.5, -.8); X.quadraticCurveTo(0, -1.2, .5, -.8); X.lineTo(.5, -.2); X.closePath(); X.fillStyle = '#1a0a08'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  if (fire > 0) for (let i = 0; i < 6; i++) { const fx = -.35 + i * .14, fh = (.25 + .2 * Math.abs(Math.sin(T * 9 + i * 1.7))) * fire; X.beginPath(); X.moveTo(fx - .08, -.22); X.quadraticCurveTo(fx, -.22 - fh * 1.5, fx + .08, -.22); X.closePath(); X.fillStyle = i % 2 ? '#ffb030' : '#ff6a2a'; X.fill(); }
  // door swings
  X.save(); X.translate(.5, -.2); X.scale(1 - open * .85, 1); X.beginPath(); X.moveTo(-1, 0); X.lineTo(-1, -.6); X.quadraticCurveTo(-.5, -1.0, 0, -.6); X.lineTo(0, 0); X.closePath(); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore();
  X.restore(); }
function piano(x, z, s) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.8, -1.4, 1.6, 1.0); X.fillStyle = col('#2a1e22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.85, -.5, 1.7, .14); X.fillStyle = '#f6f2e8'; X.fill(); X.stroke(); for (let i = 0; i < 14; i++) { rect(-.8 + i * .12, -.5, .06, .08); X.fillStyle = '#1a1416'; X.fill(); }
  for (const lx of [-.7, .7]) { rect(lx - .05, -.4, .1, .4); X.fillStyle = col('#2a1e22', 0, 0); X.fill(); X.stroke(); }
  rect(-.3, -1.3, .6, .35); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.stroke(); X.restore(); }
function candle(x, y, z, s) { setLayer(z, 0); rect(x - .04 * s, y - .3 * s, .08 * s, .3 * s); X.fillStyle = '#f6efdc'; X.fill(); ink(2, PLUM);
  ell(x, y - .38 * s, .04 * s, .08 * s + Math.sin(T * 12) * .01); X.fillStyle = '#ffc040'; X.fill(); lightPool(x, y - .38 * s, z, .9 * s, '255,190,90', .35); }
function xtree(x, z, s, lit = 1) { pine(z, x, s); setLayer(z, 0); for (let i = 0; i < 10; i++) { const yy = -1.1 * s - rnd(i * 3) * 3.2 * s, ww = (1.3 - (-yy / s - 1) * .3) * s; ell(x + (rnd(i * 5) - .5) * ww, yy, .07 * s, .07 * s); X.fillStyle = ['#e04a3a', '#f0c030', '#4a8ae0'][i % 3]; X.fill(); ink(1.6, PLUM); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? .1 * s : .25 * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * r, -4.75 * s + Math.sin(a) * r); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM); }
// ---------- worlds ----------
function forest(o = {}) { sky(); ridge(2400, '#2e4a5a', -60, 90, 0.0024, 3.1, .3);
  for (let i = 0; i < 26; i++) tree2(900, -700 + i * 56 + rnd(i) * 20, 9 + rnd(i * 3) * 5, '#1e3a34');
  lawn(600, '#2a4a36');
  for (let i = 0; i < 16; i++) tree2(120, -90 + i * 12 + rnd(i * 5) * 6, 2.2 + rnd(i * 3) * 1.2, '#24503a');
  lawn(110, '#335a3a');
  for (const [x, s] of [[-14, 1.6], [-9, 1.3], [10, 1.5], [15, 1.9], [-20, 2.0], [21, 1.7]]) tree2(30, x, s * 2.2, '#2e6a46');
  lawn(25, '#3a6a3e', -80, 80);
  if (o.path) { setLayer(8, 0); X.beginPath(); X.moveTo(-1.5, 0); X.lineTo(1.5, 0); X.lineTo(4, 8); X.lineTo(-4, 8); X.closePath(); X.fillStyle = col('#7a6a4a'); X.fill(); }
  lawn(6, '#3e7040', -40, 40);
}
function tree2(z, x, s, c) { setLayer(z); rect(x - .12 * s, -1 * s, .24 * s, 1 * s); X.fillStyle = col('#3a2a1e'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.4 - k * .65) * s, yb = -.7 * s - k * 1.1 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 1.9 * s); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(c); X.fill(); ink(2, PLUM); } }
function stage() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a0f18'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2a3a5a'); X.fill();
  for (let i = 0; i < 40; i++) { ell(-8 + rnd(i * 3) * 16, -3 - rnd(i * 7) * 9, .05, .05); X.fillStyle = `rgba(255,250,220,${.4 + .5 * Math.abs(Math.sin(T * 2 + i))})`; X.fill(); }
  ell(4.2, -9, .8, .8); X.fillStyle = col('#f6f0d0'); X.fill();
  for (let i = 0; i < 8; i++) tree2(8.5, -9 + i * 2.6, 1.4 + rnd(i) * .5, '#1e3a3a');
  floorBoards('#7a4e2e', '#5a3820');
  for (const s of [-1, 1]) { setLayer(-.5, 0); X.beginPath(); const x0 = s * 6.5; X.moveTo(x0, -12); for (let i = 0; i <= 8; i++) X.lineTo(s * (2.5 + Math.sin(i * 1.3) * .2 + i * .02) , -12 + i * 1.5); X.lineTo(x0, 1); X.closePath(); X.fillStyle = col('#a8202e'); X.fill(); ink(4, PLUM);
    for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(s * (3 + i * .7), -11); X.lineTo(s * (3 + i * .7), .5); X.strokeStyle = col('#7a1424'); lw(5); X.stroke(); } }
  setLayer(-.5, 0); rect(-8, -12, 16, 1.8); X.fillStyle = col('#a8202e'); X.fill(); ink(4, PLUM); X.beginPath(); for (let i = 0; i <= 16; i++) X.lineTo(-8 + i, -10.2 + (i % 2) * .4); X.strokeStyle = '#f0c030'; lw(5); X.stroke();
}
function theaterHall() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a1420'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a1e2a'); X.fill();
  for (const px of [-4.6, 4.6]) { rect(px - .35, -16, .7, 16); fillInk(col('#c89a4a'), 3, PLUM); }
  for (let i = 0; i < 7; i++) { ell(-3.6 + i * 1.2, -7.5, .25, .25); X.fillStyle = '#ffd27a'; X.fill(); lightPool(-3.6 + i * 1.2, -7.5, 9, 1.4, '255,200,110', .3); }
  floorBoards('#6a2a34', '#4a1e26'); }
function farWorld(o = {}) { if (o.forest) return forest(o); if (o.stage) return stage(); if (o.hall) return theaterHall(); if (o.parlor) return parlor(o); if (o.street) return street(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bn = B('honey'), bg = B('grimm'), bw = B('why'), bo = B('opera'), bt = B('hit'), bp = B('payoff');
  const tLeb = w('Lebkuchenhaus'), tBaust = w('baust'), tMaer = w('Märchen'), tNur = w('Nur'), tGar = w('gar'), tLeb2 = w('Lebkuchen', bh.s + 2),
    t1296 = w('1296'), tUlm = w('Ulm'), tPfeff = w('Pfefferkuchen'), tHonK = w('Honigkuchen'), tGew = w('Gewürzen'), tNbg = w('Nürnberg'), tHoch = w('Lebkuchen-Hochburg'), tHon = w('Honig', bn.s + 4), tReich = w('Reichswald'), tGew2 = w('Gewürze', bn.s + 4), tHand = w('Handelsstraßen'),
    t1812 = w('1812'), tGrimm = w('Grimm'), tHG = w('Hänsel', bg.s), tKind = w('Kinder', bg.s), tWald = w('Wald'), tHaeus = w('Häuschen'), tWor = w('woraus'), tBrot = w('Brot'), tKuch = w('Kuchen', bg.s), tZuck = w('Zucker'), tVon = w('Von', bg.s), tWort = w('Wort'),
    tWeiss = w('Weißt'), tTrotz = w('trotzdem'), t1890 = w('1890'), tAdel = w('Adelheid'), tBruder = w('Bruder'), tHump = w('Humperdinck'), tLied = w('Lieder'), tKinder2 = w('Kinder', bw.s + 3), tOper = w('Oper', bw.s),
    tKurz = w('Kurz'), t1893 = w('1893'), tPrem = w('Premiere'), tWeim = w('Weimar'), tBuehne = w('Bühne'), tKnusp = w('Knusperhaus'), tLebO = w('Lebkuchen', bo.s + 3), tHexe = w('Hexe', bo.s), tVerw = w('verwandelt'), tLebO2 = w('Lebkuchen', w('verwandelt')),
    tHit = w('Hit'), tHeute = w('heute', bt.s), tWeihZ = w('Weihnachtszeit'), tMaer2 = w('Märchen', bt.s), tBer = w('berühmt'),
    tEnde = w('Ende', bp.s), tOfen = w('Ofen'), tSelbst = w('selbst'), tLebP = w('Lebkuchen', bp.s), tSie = w('Sie', bp.s), tBack = w('backen', bp.s), tHeute2 = w('Heute', bp.s), tNach = w('nach', bp.s), tUnd = w('Und', w('nach', bp.s)), tEssen = w('essen');
  KICKS = [{ t: tLeb, a: 7 }, { t: tMaer, a: 6 }, { t: tGar, a: 11 }, { t: t1296, a: 7 }, { t: tHoch, a: 8 }, { t: t1812, a: 7 }, { t: tBrot, a: 8 }, { t: tKuch, a: 6 }, { t: tZuck, a: 6 }, { t: tWort, a: 11 },
    { t: tTrotz, a: 7 }, { t: tOper, a: 10 }, { t: tPrem, a: 7 }, { t: tKnusp, a: 9 }, { t: tHexe, a: 10 }, { t: tLebO2, a: 12 }, { t: tHit, a: 9 }, { t: tBer, a: 7 }, { t: tOfen, a: 10 }, { t: tLebP, a: 12 }, { t: tEssen, a: 13 }];
  TREMORS = [{ a: tHexe - .1, b: tLebO2 + .8, amp: 2.4 }, { a: tOfen - .2, b: tLebP + .6, amp: 2.8 }];
  DANGER = [tGar, tHexe, tOfen];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const kitchen = () => { bgPass({ parlor: true, wall: '#8a5a4a', wall2: '#7a4c3e' }); warmGlow(.35); table(0, -2.4, 2.6, '#7a4e2e'); };
  SHOTS = [
    // 0a hook: kid builds a gingerbread house
    { s: 0, e: tNur - .05, light: () => ({ gold: .35 }), cam: C(0, tNur, -11.2, -9.8, -2),
      draw: t => { kitchen(); ghouse(.25, -2.39, .55, { y: -.82, k: eob(t / .5) });
        person(kidG({ x: -1.05, z: -2.6, face: 1, pose: t > tBaust ? 'hold2' : 'idle', item: t > tBaust ? 'gbit' : null, expr: 'grin' }));
        if (t > tLeb - .1) { label(0, -4.4, -2.2, tLeb, 'LEBKUCHENHAUS', .42, '#ffe14d'); sparkle(.25, -1.9, -2.15, tLeb, .5, 6); }
        if (t > tMaer - .2) { book(1.15, -3.0, -2.25, .8, eob((t - tMaer + .2) / .35), 'MÄRCHEN'); sparkle(1.15, -3.0, -2.15, tMaer, .4, 5); } } },
    // 0b hook: ...but it wasn't gingerbread
    { s: tNur - .05, e: bn.s, light: () => ({ gold: .3 }), cam: C(tNur, bn.s, -10.2, -9.3, 3),
      draw: t => { kitchen(); ghouse(.35, -2.39, .6, { y: -.82 });
        person(kidG({ x: -.95, z: -2.6, face: 1, pose: t > tGar ? 'shock' : 'idle', expr: t > tGar ? 'shock' : 'smile' }));
        if (t > tGar - .1) { stampText(0, -3.75, -2.2, tGar, 'KEIN LEBKUCHEN?!', .3); qmarks(-.95, -2.85, -2.2, tGar, 3, .4); } } },
    // 1a Ulm 1296: honey cakes with expensive spices
    { s: bn.s, e: tNbg - .05, light: () => ({ gold: .2 }), cam: C(bn.s, tNbg, -11.5, -10, -2),
      draw: t => { bgPass({ street: true }); snowfall(30);
        person(baker({ x: -.75, z: -2.6, face: 1, pose: t > tHonK ? 'hold' : 'idle', item: t > tPfeff - .2 ? 'cake' : null }));
        if (t > t1296 - .1) label(0, -4.4, -2.2, t1296, 'ULM 1296', .5, '#ffe14d');
        if (t > tPfeff - .1) label(.55, -3.8, -2.2, tPfeff, 'PFEFFERKUCHEN', .3, '#ffffff');
        if (t > tGew - .2) { spiceSack(.55, -2.5, .75, 'ZIMT'); spiceSack(1.25, -2.55, .7, 'NELKEN', '#b8986a', '#5a2a1a'); coinRain(tGew, -2.45, 18, .9, 1.2); label(.85, -3.3, -2.2, tGew, 'TEUER!', .32, '#ff9a5a'); } } },
    // 1b Nürnberg: honey + spice trade
    { s: tNbg - .05, e: bg.s, light: () => ({ gold: .15 }), cam: C(tNbg, bg.s, -11, -9.8, 2),
      draw: t => { bgPass({});
        if (t > tNbg - .1) label(0, -4.45, -2.2, tNbg, 'NÜRNBERG', .5, '#ffe14d');
        if (t > tHoch - .1) { label(0, -3.95, -2.2, tHoch, 'LEBKUCHEN-HOCHBURG', .3, '#ffffff'); sparkle(0, -4.2, -2.15, tHoch, .6, 6); }
        person(baker({ x: 0, z: -2.65, face: 1, pose: t > tHoch ? 'cheer' : 'idle', expr: 'grin' }));
        if (t > tHon - .2) { honeyPot(-1.05, -2.5, .75 * eob((t - tHon + .2) / .35)); for (let i = 0; i < 4; i++) bee(-1.05 + (i - 1.5) * .3, -1.4 - rnd(i) * .5, -2.45, .6, i); if (t > tReich - .1) label(-1.0, -3.3, -2.2, tReich, 'REICHSWALD', .22, '#ffffff'); }
        if (t > tGew2 - .2) { const cx = lerp(2.6, 1.05, ramp(t, tGew2 - .2, 1.0)); cart(cx, -2.5, .55, -1); spiceSack(cx - .2, -2.48, .45, 'GEWÜRZ'); if (t > tHand - .1) label(1.05, -3.3, -2.2, tHand, 'HANDELSSTRASSEN', .2, '#ffffff'); } } },
    // 2a 1812: Brothers Grimm write it down
    { s: bg.s, e: tKind - .05, light: () => ({ gold: .3, night: .2 }), cam: C(bg.s, tKind, -11.3, -10, -2),
      draw: t => { bgPass({ parlor: true, wall: '#5a4a5e', wall2: '#4c3e50' }); warmGlow(.3); table(0, -2.4, 2.2, '#6a4026'); candle(.75, -.82, -2.39, 1);
        crowdPerson([grimm({ x: -.9, z: -2.62, face: 1, pose: 'hold', item: 'quill' }), grimm({ x: 1.15, z: -2.6, face: -1, seed: 89, c: '#3a3a2e', hat: 'hair', pose: 'point' })]);
        if (t > t1812 - .1) label(0, -4.45, -2.2, t1812, '1812', .55, '#ffe14d');
        if (t > tGrimm - .1) label(0, -3.95, -2.2, tGrimm, 'BRÜDER GRIMM', .32, '#ffffff');
        if (t > tHG - .2) { book(.1, -2.85, -2.3, .75, eob((t - tHG + .2) / .35), 'HÄNSEL|UND|GRETEL'); sparkle(.1, -2.85, -2.2, tHG, .5, 6); } } },
    // 2b children find a cottage in the forest
    { s: tKind - .05, e: tBrot - .05, light: () => ({ night: .55 }), cam: C(tKind, tBrot, -11.5, -10.4, 2),
      draw: t => { bgPass({ forest: true, path: true }); const wk = clamp((t - tKind) / 2.2, 0, 1);
        crowdPerson([kidH({ x: lerp(-1.6, -.95, wk), z: -2.6, face: 1, walk: wk < 1 ? T * 7 : null, pose: t > tHaeus ? 'point' : 'idle', expr: t > tHaeus ? 'shock' : 'worried' }),
          kidG({ x: lerp(-2.0, -1.4, wk), z: -2.7, face: 1, walk: wk < 1 ? T * 7 + 1 : null, expr: t > tHaeus ? 'shock' : 'worried' })]);
        if (t > tHaeus - .2) { ghouse(.6, -2.5, .62, { mat: 'bread', k: eob((t - tHaeus + .2) / .45) }); lightPool(.6, -.6, -2.45, 1.4, '255,220,140', .35); }
        if (t > tWor - .1) qmarks(.6, -3.4, -2.2, tWor, 3, .45); } },
    // 2c bread walls, cake roof, sugar windows – no gingerbread
    { s: tBrot - .05, e: bw.s, light: () => ({ night: .4 }), cam: C(tBrot, bw.s, -10.6, -9.6, -2.5),
      draw: t => { bgPass({ forest: true }); ghouse(0, -2.5, .78, { mat: 'bread' });
        person(kidH({ x: -1.25, z: -2.62, face: 1, pose: 'point', expr: 'grin' }));
        if (t > tBrot - .1) label(-.7, -1.55, -2.2, tBrot, 'BROT', .34, '#ffe14d');
        if (t > tKuch - .1) label(.95, -2.3, -2.2, tKuch, 'KUCHEN', .3, '#ffb0c8');
        if (t > tZuck - .1) { label(.6, -1.35, -2.2, tZuck, 'ZUCKER', .28, '#bfe8ff'); sparkle(.35, -.65, -2.15, tZuck, .3, 5); }
        if (t > tWort - .1) stampText(0, -3.85, -2.2, tWort, 'LEBKUCHEN: 0×', .36); } },
    // 3a why: so why gingerbread after all?
    { s: bw.s, e: t1890 - .05, light: () => ({ gold: .3 }), cam: C(bw.s, t1890, -10.8, -9.8, 2),
      draw: t => { kitchen(); ghouse(.3, -2.39, .6, { y: -.82 });
        person(kidH({ x: -.95, z: -2.6, face: 1, pose: 'point', expr: 'worried' }));
        qmarks(.3, -3.75, -2.2, tWeiss, 3, .45);
        if (t > tTrotz - .1) label(0, -4.45, -2.2, tTrotz, 'WARUM LEBKUCHEN?', .34, '#ffe14d'); } },
    // 3b 1890: Adelheid asks her brother for songs
    { s: t1890 - .05, e: tOper - .05, light: () => ({ gold: .3 }), cam: C(t1890, tOper, -11.5, -10.2, 2),
      draw: t => { bgPass({ parlor: true, wall: '#6a7a5a', wall2: '#5a6a4c' }); warmGlow(.25);
        piano(.95, -2.5, .85);
        crowdPerson([adel({ x: -.85, z: -2.62, face: 1, pose: t > tLied ? 'point' : 'idle' }), kidG({ x: -1.45, z: -2.68, face: 1, seed: 90 }), kidH({ x: -1.9, z: -2.7, face: 1, seed: 91 }),
          composer({ x: .45, z: -2.6, face: -1, pose: t > tLied ? 'hold' : 'idle', item: t > tLied ? 'quill' : null })]);
        label(0, -4.45, -2.2, t1890, '1890', .5, '#ffe14d');
        if (t > tAdel - .1 && t < tHump - .1) label(-.85, -2.35, -2.15, tAdel, 'ADELHEID WETTE', .25, '#ffffff');
        if (t > tBruder - .1) label(0, -3.95, -2.2, tBruder, 'IHR BRUDER', .3, '#ffffff');
        if (t > tHump - .1) label(.4, -2.4, -2.15, tHump, 'ENGELBERT HUMPERDINCK', .22, '#ffffff');
        if (t > tLied - .1) notes(1.05, -2.55, -2.2, tLied, 3, .8, .45); } },
    // 3c ...a whole opera
    { s: tOper - .05, e: t1893 - .3, light: () => ({ gold: .35 }), cam: C(tOper, t1893, -10.2, -9.4, -2.5),
      draw: t => { bgPass({ parlor: true, wall: '#6a7a5a', wall2: '#5a6a4c' }); warmGlow(.4); piano(.6, -2.5, .85);
        person(composer({ x: -.55, z: -2.6, face: 1, pose: 'cheer' }));
        notes(0, -3.3, -2.2, tOper - .2, 9, 2.6, .7);
        label(0, -4.45, -2.2, tOper, 'EINE GANZE OPER!', .36, '#ffe14d'); sparkle(0, -4.5, -2.15, tOper, .7, 8); } },
    // 4a premiere Weimar 1893: gingerbread cottage on stage
    { s: t1893 - .3, e: tHexe - .05, light: () => ({}), cam: C(t1893 - .3, tHexe, -12, -10.5, -2),
      draw: t => { bgPass({ stage: true }); lightPool(0, -1.5, -2.5, 2.6, '255,230,160', .3);
        if (t > tBuehne - .1) ghouse(.55, -2.5, .62, { k: eob((t - tBuehne + .1) / .45) });
        crowdPerson([kidH({ x: -.85, z: -2.6, face: 1, pose: t > tKnusp ? 'point' : 'idle', expr: 'grin' }), kidG({ x: -1.35, z: -2.62, face: 1, pose: t > tKnusp ? 'cheer' : 'idle', expr: 'grin' })]);
        if (t > t1893 - .2) label(0, -4.45, -2.2, t1893 - .2, 'WEIMAR 1893', .46, '#ffe14d');
        if (t > tPrem - .1) label(0, -3.95, -2.2, tPrem, 'PREMIERE', .3, '#ffffff');
        if (t > tKnusp - .1) { label(.55, -2.0, -2.15, tKnusp, 'AUS LEBKUCHEN!', .26, '#ffe14d'); sparkle(.55, -1.0, -2.15, tKnusp, .6, 7); } } },
    // 4b the witch turns children into gingerbread
    { s: tHexe - .05, e: tHit - .05, light: () => ({ night: .55 }), cam: C(tHexe, tHit, -10.8, -9.6, 3),
      draw: t => { bgPass({ stage: true }); lightPool(.6, -1.6, -2.5, 2.2, '140,255,120', .3);
        person(witch({ x: .75, z: -2.6, face: -1, pose: t > tVerw ? 'point' : 'cheer', item: 'wand', expr: 'grin' }));
        const u = ramp(t, tLebO2 - .3, .5);
        for (const [kx, i] of [[-.75, 0], [-1.3, 1]]) { if (u < .5) person((i ? kidG : kidH)({ x: kx, z: -2.62 - i * .05, face: 1, pose: 'shock', expr: 'shock' }));
          else gman(kx, -.55, -2.6, .55, eob((u - .5) * 2)); puff(kx, -2.55, tLebO2 - .05, .25, -.4); }
        if (t > tVerw - .1) { setLayer(-2.4, 0); for (let i = 0; i < 8; i++) { const a = (T * 4 + i) % 1, px = lerp(.95, -1.0, a), py = -1.9 + Math.sin(a * PI) * -.6 + rnd(i) * .3; ell(px, py, .05, .05); X.fillStyle = '#b8ff6a'; X.fill(); } }
        if (t > tHexe - .1) label(0, -4.45, -2.2, tHexe, 'DIE HEXE!', .48, '#c8ff8a');
        if (t > tLebO2 - .1) label(0, -3.9, -2.2, tLebO2, 'KINDER → LEBKUCHEN', .3, '#ffe14d'); } },
    // 5a the opera becomes a hit, Christmas classic
    { s: tHit - .05, e: tMaer2 - .05, light: () => ({ gold: .2 }), cam: C(tHit, tMaer2, -11.6, -10.3, -2),
      draw: t => { bgPass({ hall: true });
        crowdPerson([fan({ x: -1.3, z: -2.7, pose: 'cheer', seed: 92 }), adel({ x: -.55, z: -2.62, pose: 'cheer', expr: 'grin', seed: 93 }), fan({ x: .4, z: -2.66, c: '#3a5a7a', hat: 'cap', pose: 'cheer', seed: 94 }), fan({ x: 1.2, z: -2.7, c: '#5a7a3a', hat: 'bun', pose: 'cheer', seed: 95, h: 1.6 })]);
        if (t > tHit - .1) { label(0, -4.45, -2.2, tHit, 'EIN HIT!', .55, '#ffe14d'); sparkle(0, -4.5, -2.15, tHit, .8, 8); }
        if (t > tWeihZ - .2) { xtree(0, -2.45, .5 * eob((t - tWeihZ + .2) / .4)); label(0, -3.9, -2.2, tWeihZ, 'JEDES JAHR ZU WEIHNACHTEN', .24, '#ffffff'); } } },
    // 5b fairy tale + opera make the witch's cottage famous
    { s: tMaer2 - .05, e: bp.s, light: () => ({ gold: .3 }), cam: C(tMaer2, bp.s, -11, -10.2, 2),
      draw: t => { bgPass({});
        crowdPerson([kidG({ x: -1.5, z: -2.75, face: 1, pose: t > tBer ? 'cheer' : 'idle', expr: 'grin', seed: 96 }), kidH({ x: 1.5, z: -2.75, face: -1, pose: t > tBer ? 'cheer' : 'idle', expr: 'grin', seed: 97 })]);
        book(-1.05, -2.9, -2.3, .7, 1, 'HÄNSEL|UND|GRETEL'); setLayer(-2.3, 0);
        notes(1.05, -2.9, -2.25, tMaer2 + .3, 4, .8, .55);
        for (let i = 0; i < 5; i++) { const t0 = tBer - .3 + i * .15; if (t > t0) ghouse(-1.4 + i * .7, -2.5 - (i % 2) * .1, .3 + (i % 2) * .05, { k: eob((t - t0) / .35) }); }
        if (t > tMaer2 - .1) label(-1.0, -3.85, -2.2, tMaer2, 'MÄRCHEN', .26, '#ffffff');
        if (t > tMaer2 + .3) label(1.0, -3.85, -2.2, tMaer2 + .3, '+ OPER', .26, '#ffffff');
        if (t > tBer - .1) { label(0, -4.45, -2.2, tBer, 'HEXENHÄUSCHEN!', .42, '#ffe14d'); sparkle(0, -1.2, -2.15, tBer, .9, 8); } } },
    // 6a the witch ends up in her own oven – and becomes gingerbread
    { s: bp.s, e: tHeute2 - .05, light: () => ({ night: .5 }), cam: C(bp.s, tHeute2, -11.2, -9.9, -2.5),
      draw: t => { bgPass({ stage: true }); const op = ramp(t, tOfen - .6, .4), into = ramp(t, tOfen - .3, .5), cl = ramp(t, tSelbst - .5, .3);
        oven(.55, -2.55, .95, op * (1 - cl), 1 + (t > tSelbst ? .5 : 0)); lightPool(.55, -.6, -2.5, 1.5, '255,140,60', .45);
        if (into < 1) person(witch({ x: lerp(-.6, .4, into), y: -into * .4, z: -2.6 + into * .1, face: 1, lean: into * 30, pose: 'shock', expr: 'shock' }));
        if (t < tOfen + 1) person(kidH({ x: -1.2, z: -2.62, face: 1, pose: 'push', expr: 'grin' }));
        if (t > tLebP - .3) { const k = eob((t - tLebP + .3) / .45); gman(-.55, -1.0, -2.45, .7, k, { witch: true }); puff(-.55, -2.45, tLebP - .3, .4, -.9); }
        if (t > tSie - .1) { gman(-.55, -1.0, -2.45, .7, 1, { witch: true }); }
        if (t > tOfen - .1) label(0, -4.45, -2.2, tOfen, 'AB IN DEN OFEN!', .4, '#ff9a5a');
        if (t > tLebP - .1) label(0, -3.95, -2.2, tLebP, 'SELBST LEBKUCHEN!', .36, '#ffe14d');
        if (t > tBack - .1) { qmarks(-.55, -2.65, -2.2, tBack, 3, .35); } } },
    // 6b today kids rebuild her house every year – and eat it
    { s: tHeute2 - .05, e: bp.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tHeute2, x: 0, y: -1.5, z: -11, hy: 250, roll: 2 }, { t: tEssen, x: 0, y: -1.6, z: -9.7, hy: 245, roll: 3 }, { t: bp.e, x: 0, y: -1.6, z: -9.4, hy: 245, roll: 3.5 }]),
      draw: t => { kitchen(); const bites = clamp((t - tEssen + .1) * 3.5, 0, 6);
        ghouse(0, -2.39, .6, { y: -.82, bites });
        crowdPerson([kidG({ x: -1.0, z: -2.6, face: 1, pose: t > tEssen ? 'hold2' : 'hold', item: 'gbit', expr: 'grin' }), kidH({ x: 1.0, z: -2.6, face: -1, pose: t > tEssen ? 'cheer' : 'idle', expr: 'grin' })]);
        if (t > tNach - .1 && t < tEssen) label(0, -4.4, -2.2, tNach, 'JEDES JAHR NACHGEBAUT', .28, '#ffffff');
        if (t > tEssen - .1) { label(0, -4.4, -2.2, tEssen, 'UND AUFGEGESSEN!', .34, '#ffe14d'); sparkle(0, -2.3, -2.15, tEssen, .7, 8); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
