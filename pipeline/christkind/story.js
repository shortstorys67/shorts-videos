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
// Das Christkind – evangelische Idee, heute vor allem katholisch … und die Evangelischen bekamen den Nikolaus zurück, mit längerem Bart
// ---------- hats ----------
const _hat2 = hat;
let BEARD = 1;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'mitre') { // weißer Bart + Bischofsmütze
    X.beginPath(); X.moveTo(-.32 * hw, hy + .05 * HH); X.quadraticCurveTo(-.3 * hw, hy + .62 * HH, .08 * hw, hy + .72 * HH); X.quadraticCurveTo(.46 * hw, hy + .62 * HH, .44 * hw, hy + .05 * HH);
    X.quadraticCurveTo(.08 * hw, hy + .3 * HH, -.32 * hw, hy + .05 * HH); X.fillStyle = '#f6f4f0'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .16 * HH); X.lineTo(-.34 * hw, top - .5 * HH); X.quadraticCurveTo(0, top - .95 * HH, .34 * hw, top - .5 * HH); X.lineTo(.4 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.stroke();
    rect(-.04 * hw, top - .7 * HH, .08 * hw, .86 * HH); X.fillStyle = col('#d4a020', 0, 0); X.fill();
    rect(-.4 * hw, top + .04 * HH, .8 * hw, .1 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'santa') { const bl = BEARD;
    X.beginPath(); X.moveTo(-.48 * hw, top + .12 * HH); X.quadraticCurveTo(-.2 * hw, top - .9 * HH, .55 * hw, top - .55 * HH); X.quadraticCurveTo(.2 * hw, top - .4 * HH, .48 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#d8282e', 0, 0); X.fill(); X.stroke();
    ell(.6 * hw, top - .55 * HH, .12 * hw, .12 * hw); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    rect(-.52 * hw, top + .02 * HH, 1.04 * hw, .16 * HH); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    const by = hy + .95 * HH * bl;
    X.beginPath(); X.moveTo(-.46 * hw, hy - .05 * HH); X.quadraticCurveTo(-.5 * hw - (bl - 1) * .05 * hw, hy + .75 * HH * bl, .07 * hw, by); X.quadraticCurveTo(.6 * hw + (bl - 1) * .05 * hw, hy + .75 * HH * bl, .5 * hw, hy - .05 * HH);
    X.quadraticCurveTo(.3 * hw, hy + .45 * HH, .07 * hw, hy + .42 * HH); X.quadraticCurveTo(-.2 * hw, hy + .45 * HH, -.46 * hw, hy - .05 * HH); X.closePath(); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    if (bl > 1.3) { X.beginPath(); for (let i = 1; i < 4; i++) { X.moveTo(-.1 * hw + i * .06 * hw, hy + .6 * HH); X.quadraticCurveTo(.0 + i * .04 * hw, hy + (.6 + .3 * bl) * HH, .05 * hw + i * .02 * hw, by - .2 * HH); } X.strokeStyle = col('#c8c4cc', 0, 0); X.lineWidth = 2 / S; X.stroke(); X.strokeStyle = PLUM; }
    X.beginPath(); X.ellipse(.07 * hw, hy + .2 * HH, .2 * hw, .07 * HH, 0, 0, 2 * PI); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'angel' || t === 'blonde' || t === 'crownck') { // blonde Locken (+ Heiligenschein / Krone)
    X.beginPath(); X.ellipse(0, top + .2 * HH, .54 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#f0c850', 0, 0); X.fill(); X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .5 * hw, hy + .05 * HH, .13 * hw, .32 * HH, 0, 0, 2 * PI); X.fillStyle = col('#f0c850', 0, 0); X.fill(); X.stroke(); }
    if (t === 'angel') { const fy = top - .32 * HH + Math.sin(T * 3 + hw * 40) * .04 * HH;
      X.beginPath(); X.ellipse(0, fy, .36 * hw, .09 * HH, 0, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = .1 * hw; X.stroke(); X.strokeStyle = '#ffd84a'; X.lineWidth = .055 * hw; X.stroke(); }
    if (t === 'crownck') { X.beginPath(); X.moveTo(-.36 * hw, top + .02 * HH); X.lineTo(-.36 * hw, top - .4 * HH); X.lineTo(-.18 * hw, top - .18 * HH); X.lineTo(0, top - .5 * HH); X.lineTo(.18 * hw, top - .18 * HH); X.lineTo(.36 * hw, top - .4 * HH); X.lineTo(.36 * hw, top + .02 * HH); X.closePath();
      X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke(); for (const cx of [-.18, 0, .18]) { ell(cx * hw, top - .08 * HH, .05 * hw, .05 * hw); X.fillStyle = cx ? '#c8282e' : '#2f6fd0'; X.fill(); } }
    X.restore(); return; }
  if (t === 'barett') { // Gelehrten-Barett (generisch)
    X.beginPath(); X.ellipse(0, top + .2 * HH, .5 * hw, .28 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#4a3020', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .02 * HH, .58 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a161e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top - .1 * HH, .42 * hw, .18 * HH, 0, PI, 2 * PI); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'hood2') { X.beginPath(); X.ellipse(0, top + .22 * HH, .54 * hw, .42 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _person = person;
person = function (p) { BEARD = p.beard || 1; if (p.wings) wingsBack(p.x, p.z, p.h || 1.5); _person(p); BEARD = 1; };
function wingsBack(x, z, h = 1.5) { setLayer(z + .01, 0); const y = -h * .62; for (const s of [-1, 1]) { X.beginPath(); X.moveTo(x + s * .1, y); X.quadraticCurveTo(x + s * .7, y - .55 + Math.sin(T * 4) * .05, x + s * .55, y + .25); X.quadraticCurveTo(x + s * .35, y + .1, x + s * .1, y + .15); X.closePath(); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); } }
// ---------- items ----------
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'gift') { X.save(); X.translate(r[0] + .04, r[1] + .02); rect(-.16, -.26, .32, .26); X.fillStyle = col(p.gc || '#d23a3a', 0, 0); X.fill(); X.stroke(); rect(-.03, -.26, .06, .26); X.fillStyle = '#f0c030'; X.fill();
    ell(-.06, -.29, .07, .04, .4); X.fill(); X.stroke(); ell(.06, -.29, .07, .04, -.4); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'staff') { X.beginPath(); X.moveTo(r[0], r[1] + .55); X.lineTo(r[0], r[1] - .75); X.arc(r[0] + .12, r[1] - .75, .12, PI, 2 * PI * .9); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#d4a020', 0, 0); X.lineWidth = .04; X.stroke(); return; }
  if (t === 'book') { X.save(); X.translate(r[0] + .06, r[1] - .1); X.rotate(-.2); rect(-.2, -.14, .4, .28); X.fillStyle = col('#6a2a2a', 0, 0); X.fill(); X.stroke(); rect(-.17, -.11, .34, .22); X.fillStyle = '#f2e6c4'; X.fill(); X.beginPath(); X.moveTo(0, -.11); X.lineTo(0, .11); X.stroke(); X.restore(); return; }
  if (t === 'sack') { X.save(); X.translate(r[0] + .1, r[1] - .2); ell(0, 0, .3, .36); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.1, -.34); X.lineTo(.1, -.34); X.stroke(); X.restore(); return; }
  if (t === 'star') { X.save(); X.translate(r[0], r[1] - .3); X.rotate(Math.sin(T * 2) * .1); starShape(0, 0, .2); X.fillStyle = '#ffe14d'; X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'clip') { X.save(); X.translate(r[0] + .06, r[1] - .14); rect(-.15, -.2, .3, .4); X.fillStyle = col('#a8784a', 0, 0); X.fill(); X.stroke(); rect(-.11, -.14, .22, .3); X.fillStyle = '#f6f2e6'; X.fill();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.07, -.08 + i * .07); X.lineTo(.08, -.08 + i * .07); } X.lineWidth = .012; X.stroke(); X.restore(); return; }
  if (t === 'ballot') { X.save(); X.translate(r[0] + .05, r[1] - .14); X.rotate(.2); rect(-.12, -.16, .24, .32); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.06, 0); X.lineTo(-.01, .06); X.lineTo(.08, -.08); X.strokeStyle = '#c8282e'; X.lineWidth = .03; X.stroke(); X.restore(); return; }
  return _item(t, hands, h, p);
};
const nikolaus = (o) => Object.assign({ c: '#b8282e', hat: 'mitre', belt: '#d4a020', shoe: '#3a2a1e', seed: 41, h: 1.8, expr: 'smile' }, o);
const santa = (o) => Object.assign({ c: '#c8282e', hat: 'santa', belt: '#1e1a1a', shoe: '#1e1410', seed: 51, h: 1.82, expr: 'grin' }, o);
const luther = (o) => Object.assign({ c: '#24202a', hat: 'barett', belt: null, shoe: '#1e1a20', seed: 31, h: 1.76, expr: 'neutral' }, o);
const ck = (o) => Object.assign({ c: '#f8f6f0', hat: 'angel', belt: '#f0c030', shoe: '#f0e8d8', seed: 61, h: 1.5, expr: 'smile', wings: true }, o);
const ckGold = (o) => Object.assign({ c: '#e8b830', hat: 'crownck', belt: '#fff2c0', shoe: '#c8962a', seed: 62, h: 1.62, expr: 'grin', wings: false }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.2, c: '#2f8a5a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const kid2 = (o) => Object.assign({ kid: true, h: 1.15, c: '#e0803a', hat: 'hair', belt: null, shoe: '#4a2a1e', seed: 28, expr: 'grin' }, o);
const lady = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#f2ead8', shoe: '#2a1e16', seed: 25, h: 1.62, expr: 'smile' }, o);
const dad = (o) => Object.assign({ c: '#4a6a8a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 26, h: 1.76, expr: 'smile' }, o);

// ---------- text helpers ----------
function fitSize(txt, size, maxW) { X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
label = function (x, y, z, t0, txt, size = .3, fill = '#ffe14d') {
  if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(k, k);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = fill; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
};
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); size = fitSize(txt, size, 2.9); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; let tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.lineJoin = 'round'; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
let OX = 0, OY = 0, SC = 1; function setL(z) { setLayer(z, 0); X.translate(OX, OY); X.scale(SC, SC); }
function arrowPath(x0, y0, x1, y1, z, k, bend = .3, c = '#ffe14d') { if (k <= 0) return; setL(z); X.beginPath(); const n = Math.max(2, Math.round(30 * k));
  for (let i = 0; i <= n; i++) { const u = i / 30; X.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * PI) * bend); }
  X.setLineDash([.14, .1]); X.strokeStyle = PLUM; X.lineWidth = .08; X.stroke(); X.strokeStyle = c; X.lineWidth = .045; X.stroke(); X.setLineDash([]);
  const u = n / 30, ex = lerp(x0, x1, u), ey = lerp(y0, y1, u) - Math.sin(u * PI) * bend; ell(ex, ey, .09, .09); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }

// ---------- props ----------
function starShape(x, y, r) { X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } X.closePath(); }
function candle(x, z, h = .5, y = 0) { setLayer(z, 0); rect(x - .05, y - h, .1, h); fillInk(col('#f2ead2'), 2, PLUM); const fl = 1 + Math.sin(T * 13 + x * 7) * .15;
  X.beginPath(); X.ellipse(x, y - h - .08 * fl, .04, .09 * fl, 0, 0, 2 * PI); X.fillStyle = '#ffd24a'; X.fill();
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y - h - .1, .02, x, y - h - .1, .7); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,200,110,0)'); X.fillStyle = g; X.fillRect(x - .8, y - h - .9, 1.6, 1.6); X.restore(); }
function giftBox(x, y, z, s, k = 1, c = '#d23a3a', rib = '#f0c030') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.8, 1, .8); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-.56, -.98, 1.12, .2); X.fillStyle = col(c, .2, 0); X.fill(); X.stroke(); rect(-.08, -.98, .16, .98); X.fillStyle = rib; X.fill(); X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * .2, -1.08, .2, .1, sd * .4, 0, 2 * PI); X.fillStyle = rib; X.fill(); X.stroke(); }
  X.restore(); }
function xtree(x, z, s = 1) { setLayer(z, 0); rect(x - .12 * s, -.5 * s, .24 * s, .5 * s); X.fillStyle = col('#4a3020'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.0 - k * .55) * s, yb = -.4 * s - k * .8 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 1.4 * s); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(['#1f5a3a', '#256a44', '#2c7a4c'][k]); X.fill(); ink(2.2, PLUM); }
  for (let i = 0; i < 9; i++) { const yy = -.6 * s - rnd(i * 3) * 2.2 * s, ww = (1 - (-yy / s - .4) / 2.6) * .8 * s; const xx = x + (rnd(i * 7) - .5) * 2 * ww; ell(xx, yy, .07 * s, .07 * s); X.fillStyle = ['#d23a3a', '#f0c030', '#e8e8f0'][i % 3]; X.fill(); ink(1.4, PLUM); }
  for (let i = 0; i < 5; i++) { const yy = -.9 * s - i * .45 * s, xx = x + (i % 2 ? .3 : -.35) * s * (1 - i * .15); candle(xx, z - .01, .14 * s, yy); }
  setLayer(z, 0); starShape(x, -2.85 * s, .2 * s); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM); lightPool(x, -1.6 * s, z, 2.2 * s, '255,200,120', .25); }
function crucifix(x, y, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.06, -.7, .12, 1.2); fillInk(col('#6a4428'), 2, PLUM); rect(-.36, -.45, .72, .12); fillInk(col('#6a4428'), 2, PLUM); X.restore(); }
function picFrame(x, y, z, w, h, c) { setLayer(z, 0); rect(x - w / 2, y - h / 2, w, h); fillInk(col('#c8962a'), 2.4, PLUM); rect(x - w / 2 + .08, y - h / 2 + .08, w - .16, h - .16); X.fillStyle = col(c); X.fill(); }
function calPage(x, y, z, s, big, small, crossed = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-.6, -.75, 1.2, 1.5); X.fillStyle = '#fbf6ea'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); rect(-.6, -.75, 1.2, .38); X.fillStyle = '#c8282e'; X.fill(); X.stroke();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(small, 0, -.5); X.font = '800 .6px Poppins'; X.fillStyle = PLUM; X.fillText(big, 0, .42);
  if (crossed > 0) { X.beginPath(); X.moveTo(-.55, -.6); X.lineTo(-.55 + 1.1 * Math.min(1, crossed * 2), -.6 + 1.3 * Math.min(1, crossed * 2)); if (crossed > .5) { X.moveTo(.55, -.6); X.lineTo(.55 - 1.1 * (crossed - .5) * 2, -.6 + 1.3 * (crossed - .5) * 2); }
    X.strokeStyle = '#e02a2a'; X.lineWidth = .12; X.lineCap = 'round'; X.stroke(); }
  X.restore(); X.textAlign = 'left'; }
function manger(x, z, s = 1, glow = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  if (glow > 0) lightPool(x, -.7 * s, z, 1.6 * s, '255,220,140', .55 * glow); setLayer(z, 0); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.6, -.2); X.lineTo(-.4, -.75); X.moveTo(.6, -.2); X.lineTo(.4, -.75); X.moveTo(-.6, 0); X.lineTo(-.3, -.5); X.moveTo(.6, 0); X.lineTo(.3, -.5); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = col('#8a5a32', 0, 0); X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.55, -.75); X.lineTo(.55, -.75); X.lineTo(.4, -.4); X.lineTo(-.4, -.4); X.closePath(); X.fillStyle = col('#a8743e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 9; i++) { X.beginPath(); X.moveTo(-.5 + i * .12, -.75); X.lineTo(-.45 + i * .12 + Math.sin(i) * .05, -.86); X.strokeStyle = '#e8c860'; X.lineWidth = .025; X.stroke(); }
  ell(0, -.86, .3, .13); X.fillStyle = '#f6f2ea'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); ell(-.22, -.9, .12, .12); X.fillStyle = '#fbe2cc'; X.fill(); X.stroke();
  ell(-.25, -.92, .02, .015); X.fillStyle = PLUM; X.fill(); X.restore(); }
function ckIcon(x, y, k, s = .28) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(s * k, s * k); // kleines Christkind-Symbol
  X.beginPath(); X.ellipse(0, -.85, .55, .12, 0, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = .18; X.stroke(); X.strokeStyle = '#ffd84a'; X.lineWidth = .1; X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .3, .2); X.quadraticCurveTo(sd * 1.2, -.3, sd * .9, .7); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); }
  X.beginPath(); X.moveTo(-.45, 1); X.lineTo(-.2, .2); X.lineTo(.2, .2); X.lineTo(.45, 1); X.closePath(); X.fillStyle = '#f8f6f0'; X.fill(); X.stroke();
  ell(0, -.15, .42, .42); X.fillStyle = '#f0c850'; X.fill(); X.stroke(); ell(0, -.05, .3, .32); X.fillStyle = '#fdf0e3'; X.fill(); X.restore(); }
function santaIcon(x, y, k, s = .28) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.45, -.3); X.quadraticCurveTo(-.1, -1.3, .6, -.9); X.quadraticCurveTo(.2, -.8, .45, -.3); X.closePath(); X.fillStyle = '#d8282e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke();
  ell(.62, -.9, .13, .13); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(0, 0, .42, .4); X.fillStyle = '#fdf0e3'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-.45, 0); X.quadraticCurveTo(-.45, .9, 0, 1.0); X.quadraticCurveTo(.45, .9, .45, 0); X.quadraticCurveTo(0, .35, -.45, 0); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
  rect(-.5, -.38, 1, .16); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.restore(); }
// Deutschland-Umriss (lon/lat, grob vereinfacht)
const DE = [[8.6, 53.9], [8.7, 54.9], [9.9, 54.8], [11.0, 54.4], [12.5, 54.5], [14.2, 53.9], [14.4, 53.3], [14.6, 52.6], [14.7, 51.6], [15.0, 51.0], [14.3, 50.9], [12.5, 50.4], [12.1, 50.3], [12.6, 49.6], [13.8, 48.8], [13.0, 48.3], [13.0, 47.6], [12.2, 47.7], [10.5, 47.5], [9.6, 47.6], [7.6, 47.6], [8.2, 49.0], [6.4, 49.2], [6.4, 50.3], [6.0, 50.8], [6.1, 51.8], [7.0, 52.2], [7.1, 53.3], [8.0, 53.6]];
const MK = .46, MX = (lon) => (lon - 10.4) * .62 * MK, MY = (lat) => -(lat - 51.2) * MK;
function deMap(z, cy, o = {}) { setLayer(z, 0); X.save(); X.translate(0, cy);
  const path = () => { X.beginPath(); DE.forEach(([a, b], i) => i ? X.lineTo(MX(a), MY(b)) : X.moveTo(MX(a), MY(b))); X.closePath(); };
  path(); X.fillStyle = '#6a8a5a'; X.fill(); X.save(); path(); X.clip();
  const blob = (lon, lat, rx, ry, c, a) => { if (a <= 0) return; X.save(); X.globalAlpha = a; ell(MX(lon), MY(lat), rx * .62 * MK, ry * MK); X.fillStyle = c; X.fill(); X.restore(); };
  if (o.gold) blob(12.6, 51.9, 13 * o.gold, 9 * o.gold, '#f0c040', .9);
  if (o.south) { blob(11.4, 48.9, 2.6, 1.7, '#f0c040', o.south); blob(6.9, 50.5, 1.3, 1.3, '#f0c040', o.south); }
  if (o.north) blob(11.0, 53.6, 6, 1.6, '#d8383a', o.north * .85);
  X.restore(); path(); X.strokeStyle = PLUM; X.lineWidth = .05; X.lineJoin = 'round'; X.stroke(); X.restore(); }
function stall(x, z, c1, c2) { setLayer(z, 0); rect(x - 1.1, -1.1, 2.2, 1.1); fillInk(col('#8a5a32'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - 1.35, -1.1); X.lineTo(x, -2.0); X.lineTo(x + 1.35, -1.1); X.closePath(); X.fillStyle = col(c1); X.fill(); ink(2.4, PLUM);
  for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(x - 1.35 + i * .45, -1.1); X.lineTo(x - 1.35 + (i + .5) * .45, -1.1); X.lineTo(x, -2.0); X.closePath(); X.fillStyle = col(c2); X.fill(); }
  rect(x - 1.0, -1.05, 2.0, .5); X.fillStyle = '#ffd27a'; X.fill(); lightPool(x, -.9, z, 1.6, '255,200,110', .45);
  for (let i = 0; i < 6; i++) { ell(x - .9 + i * .36, -1.12, .05, .05); X.fillStyle = '#ffe9a0'; X.fill(); } }
function ballotBox(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); rect(-.55, -1.1, 1.1, 1.1); fillInk(col('#3a5a9a'), 2.6, PLUM); rect(-.3, -1.12, .6, .06); X.fillStyle = PLUM; X.fill();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('WAHL', 0, -.5); X.restore(); X.textAlign = 'left'; }
function papersFly(t0, z, x0, n = 10) { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const dd = (d - i * .25); if (dd < 0) continue; const u = (dd % 1.2) / 1.2; const x = lerp(x0 + (rnd(i) - .5) * 2.4, x0, u), y = lerp(-3.4 - rnd(i * 3), -1.1, u * u);
    X.save(); X.translate(x, y); X.rotate(T * 3 + i); X.scale(1, Math.cos(T * 4 + i)); rect(-.1, -.13, .2, .26); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke(); X.restore(); } }
function snowfallL(z, n = 50) { setLayer(z, 0); for (let i = 0; i < n; i++) { const x = -3 + rnd(i) * 6 + Math.sin(T + i) * .1, y = -6 + ((T * (.35 + rnd(i * 3) * .3) + rnd(i * 5) * 6) % 6.2); ell(x, y, .025, .025); X.fillStyle = 'rgba(255,255,255,.85)'; X.fill(); } }
function curtains(k) { setLayer(-2.0, 0); for (const sd of [-1, 1]) { X.beginPath(); const x0 = sd * 3.2, x1 = sd * lerp(.3, 2.2, k); X.moveTo(x0, -7); X.lineTo(x1, -7); X.quadraticCurveTo(x1 - sd * .2, -3, x1 + sd * .2, .2); X.lineTo(x0, .2); X.closePath();
    X.fillStyle = col('#9a1e2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.beginPath(); for (let i = 1; i < 4; i++) { const xx = lerp(x1, x0, i / 4); X.moveTo(xx, -7); X.lineTo(xx + sd * .05, .2); } X.strokeStyle = col('#7a1420', 0, 0); X.lineWidth = .04; X.stroke(); } }
function audience(z) { setLayer(z, 0); for (let i = 0; i < 9; i++) { const x = -2.6 + i * .65, y = .05 + (i % 2) * .08; ell(x, y - .35, .26, .3); X.fillStyle = col('#2a2030', 0, 0); X.fill(); ell(x, y, .42, .3); X.fill(); } }

// ---------- worlds ----------
function room(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#7a4e4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#6c4240'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#4a3020'); X.fill(); ink(2, PLUM);
  windowAt(o.winX ?? 3.4, -1.6, 8, 1.4, 1.9, NIGHT > .4 ? '#1e2a60' : '#bcd3ea');
  if (o.cross) crucifix(-2.6, -3.0, 7.9, 1.3); if (o.pic) picFrame(-2.6, -3.0, 7.9, 1.2, .9, '#7a9aba');
  floorBoards('#6a4630', '#523522');
  if (o.tree) xtree(o.treeX ?? -3.0, 3, 1.15);
  if (o.gifts) { giftBox(-2.3, 0, 2.5, .45, 1, '#2f6fd0'); giftBox(-1.6, 0, 2.5, .35, 1, '#d23a3a'); }
  if (o.table) { table(0, 1.5, 3.2, '#6a4428'); for (const cx of [-.8, 0, .8]) candle(cx, 1.45, .35, -.82); } }
function study() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2420'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a7a62'); X.fill();
  for (let r = 0; r < 12; r++) for (let i = -10; i < 10; i++) { rect(i * 1.6 + (r % 2) * .8, -r * .8 - .8, 1.55, .75); X.fillStyle = col(['#8a7a62', '#7e6e58', '#94846a'][(r + i + 40) % 3]); X.fill(); ink(1.4, PLUM); }
  setLayer(7.8, 0); rect(1.6, -4.4, 2.6, 4.4); fillInk(col('#5a3a22'), 2.6, PLUM);
  for (let s = 0; s < 4; s++) { rect(1.6, -4.4 + s * 1.1 + 1.0, 2.6, .1); X.fillStyle = col('#3a2416'); X.fill(); for (let b = 0; b < 9; b++) { rect(1.75 + b * .27, -4.4 + s * 1.1 + .25 + rnd(b + s * 9) * .15, .22, .75 - rnd(b + s * 9) * .15); X.fillStyle = col(['#8a2a2a', '#2a4a6a', '#5a6a2a', '#7a5a2a'][(b + s) % 4]); X.fill(); ink(1.2, PLUM); } }
  archWin(-2.8, -1.6, 7.8, 1.2, 2.2, NIGHT > .3 ? '#1e2a60' : '#bcd3ea');
  floorBoards('#5a4030', '#45301f'); table(0, 1.2, 3.0, '#5a3a22'); candle(.9, 1.15, .4, -.82); book(-.6, -.98, 1.15, .32, 1, 'BIBEL'); }
function archWin(x, y, z, w, h, c) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2, y); X.lineTo(x - w / 2, y - h + w / 2); X.arc(x, y - h + w / 2, w / 2, PI, 0); X.lineTo(x + w / 2, y); X.closePath(); X.fillStyle = col(c); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - h); X.strokeStyle = col('#3a2a20'); lw(4); X.stroke(); }
function snowVillage() { village(); }
function market() { sky(); ridge(1800, '#2a3058', -40, 50, 0.0026, 5.3, .3); lawn(600, '#cfd8e6');
  setLayer(40); const cols = ['#b06a52', '#c49a74', '#8a6a7a', '#9a7a52', '#7a8a9a'];
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 9 + rnd(i) * 3; rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 3.3, -h); X.lineTo(x, -h - 3.2); X.lineTo(x + 3.3, -h); X.closePath(); fillInk(col('#4a4058'), 2.4, PLUM);
    for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) { rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = '#ffd27a'; X.fill(); ink(2.4, PLUM); } }
  lawn(30, '#dfe6ef'); stall(-4.2, 9, '#c8282e', '#f2ead8'); stall(4.2, 9, '#2f6a3a', '#f2ead8'); stall(0, 14, '#c8282e', '#f2ead8');
  setLayer(8, 0); X.beginPath(); for (let x = -6; x <= 6; x += .1) X.lineTo(x, -3.8 + Math.cos(x * 1.2) * .25); X.strokeStyle = '#2a2230'; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 24; i++) { const x = -6 + i * .5; ell(x, -3.75 + Math.cos(x * 1.2) * .25, .06, .06); X.fillStyle = ['#ffd24a', '#ff8a5a', '#fff2c0'][i % 3]; X.fill(); } }
function hall2() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3e5a7a'); X.fill(); for (let x = -40; x < 40; x += 1.3) { rect(x, -16, .5, 14.6); X.fillStyle = col('#36506e'); X.fill(); }
  rect(-40, -1.4, 80, 1.4); X.fillStyle = col('#4a3226'); X.fill(); ink(2, PLUM);
  setLayer(7.9, 0); for (let i = 0; i < 12; i++) { const x = -5.5 + i, y = -5.2 + Math.sin(i * 1.3) * .2; X.beginPath(); X.moveTo(x, y); X.lineTo(x + .5, y + .7); X.lineTo(x + 1, y); X.closePath(); X.fillStyle = ['#e0453a', '#f0c030', '#2f8a4a', '#f4f2ec'][i % 4]; X.fill(); ink(1.6, PLUM); }
  floorBoards('#6a4630', '#523522'); }
function stageBg() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1018'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2a3a5a'); X.fill();
  for (let i = 0; i < 40; i++) { ell(-8 + rnd(i * 3) * 16, -3 - rnd(i * 7) * 9, .05, .05); X.fillStyle = `rgba(255,250,220,${.4 + .5 * Math.abs(Math.sin(T * 2 + i))})`; X.fill(); }
  setLayer(7.9, 0); X.beginPath(); X.moveTo(-3.5, 0); X.lineTo(-3.5, -2.4); X.lineTo(0, -4.0); X.lineTo(3.5, -2.4); X.lineTo(3.5, 0); X.closePath(); X.fillStyle = col('#6a4a2e'); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(-2.9, 0); X.lineTo(-2.9, -2.1); X.lineTo(0, -3.4); X.lineTo(2.9, -2.1); X.lineTo(2.9, 0); X.closePath(); X.fillStyle = col('#3a2818'); X.fill();
  setLayer(7.8, 0); starShape(0, -5.2, .45); X.fillStyle = '#ffe14d'; X.fill(); ink(2.4, PLUM); lightPool(0, -5.2, 7.8, 2.5, '255,220,140', .4);
  lawn(2, '#7a5a3a', -40, 40, 0); }
function blackboard() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e2e3a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#24384a'); X.fill(); for (let i = 0; i < 40; i++) { ell(-20 + rnd(i) * 40, -14 + rnd(i * 3) * 13, .04, .04); X.fillStyle = 'rgba(255,255,255,.25)'; X.fill(); }
  lawn(2, '#2a3a46', -40, 40, 0); }
function farWorld(o = {}) {
  if (o.room) return room(o); if (o.study) return study(); if (o.market) return market(); if (o.hall) return hall2(); if (o.stage) return stageBg(); if (o.board) return blackboard();
  if (o.street) return street();
  return snowVillage();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bn = B('niko'), bl = B('luther'), bha = B('haus'), bw = B('why'), bsp = B('spread'), br = B('rival'), bsw = B('swap'), bnb = B('nbg'), bp = B('payoff');
  const tEvang = w('evangelische'), tHeute = w('Heute'), tKath = w('Katholiken'),
    tNicht = w('nicht', bn.s), tHeilig = w('Heiligabend'), tSondern = w('Sondern'), t6 = w('6', bn.s), tVom = w('Vom'), tNiko = w('Nikolaus', bn.s),
    tLuther = w('Luther', bl.s), tVer = w('Verehrung'), tAb = w('ab', bl.s), tEin = w('Ein', bl.s), tGesch = w('Geschenkebringer'), tPasste = w('Passte'),
    t1531 = w('1531'), tHC = w('Heilige', bha.s), tAlso = w('Also'), tJesus = w('Jesuskind'), tUnd1 = w('Und', bha.s), tWeih = w('Weihnachten', bha.s),
    tWeiss = w('Weißt'), tEngel = w('Engel'), tBei = w('Bei', bw.s), tKrippe = w('Krippenspielen'), tMaed = w('Mädchen'), tWeissK = w('weißen'), tSo = w('So', bw.s), tBaby = w('Baby'), tBlonde = w('blonde'), tSchein = w('Heiligenschein'),
    tErob = w('eroberte'), tEv2 = w('evangelische', bsp.s), tDE = w('Deutschland'),
    tNie = w('nie'), tIm = w('Im', br.s), t19 = w('19'), tKonk = w('Konkurrent'), tWM = w('Weihnachtsmann', br.s),
    tTausch = w('tauschen'), tSeiten = w('Seiten'), tDas = w('Das', bsw.s), tBayern = w('Bayern'), tRhein = w('Rheinland'), t1932 = w('1932'), tUmfr = w('Umfrage'), tKath2 = w('katholischen'),
    tNbg = w('Nürnberg'), t1948 = w('1948'), tFleisch = w('Fleisch'), t1969 = w('1969'), tZwei = w('zwei'), tGew = w('gewählt'),
    tAbgew = w('abgewöhnen'), tAm = w('Am', bp.s), tKath3 = w('Katholiken', bp.s), tUeber = w('übernommen'), tUndE = w('Und', bp.s), tEvg = w('Evangelischen'), tZur = w('zurück'), tNur = w('Nur', bp.s), tBart = w('Bart');
  KICKS = [{ t: tEvang, a: 9 }, { t: tKath, a: 10 }, { t: tNicht, a: 6 }, { t: t6, a: 9 }, { t: tNiko, a: 7 }, { t: tLuther, a: 8 }, { t: tAb, a: 10 }, { t: tPasste, a: 10 },
    { t: t1531, a: 7 }, { t: tHC, a: 8 }, { t: tJesus, a: 7 }, { t: tWeih, a: 9 }, { t: tWeiss, a: 6 }, { t: tEngel, a: 8 }, { t: tMaed, a: 7 }, { t: tBlonde, a: 7 }, { t: tSchein, a: 8 },
    { t: tEv2, a: 9 }, { t: tNie, a: 8 }, { t: tWM, a: 12 }, { t: tSeiten, a: 10 }, { t: tBayern, a: 7 }, { t: tRhein, a: 7 }, { t: t1932, a: 7 }, { t: tKath2, a: 9 },
    { t: tNbg, a: 7 }, { t: t1948, a: 8 }, { t: tGew, a: 10 }, { t: tAbgew, a: 8 }, { t: tUeber, a: 10 }, { t: tZur, a: 10 }, { t: tBart, a: 14 }];
  TREMORS = [{ a: tAb - .1, b: tAb + .7, amp: 1.6 }, { a: tWM - .1, b: tWM + .8, amp: 2.4 }, { a: tSeiten - .05, b: tSeiten + .6, amp: 1.6 }, { a: tBart - .05, b: tBart + .9, amp: 2.2 }];
  DANGER = [tPasste + .1, tWM + .1];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  SHOTS = [
    // H1 Das Christkind – evangelische Idee?!
    { s: 0, e: tHeute - .05, light: () => ({ night: .5, gold: .3 }), cam: C(0, tHeute, -10.4, -9.4, -2),
      draw: t => { bgPass({ room: true, tree: true, gifts: true, pic: true }); warmGlow(.5);
        person(ck({ x: .2, z: -2.6, face: -1, pose: 'hold', item: 'gift', expr: 'grin', jump: -Math.abs(Math.sin(T * 3)) * .05 }));
        person(kid({ x: 1.65, z: -2.65, face: -1, pose: t > tEvang ? 'shock' : 'cheer', expr: t > tEvang ? 'shock' : 'grin' }));
        label(0, -4.85, -2.2, 0, 'DAS CHRISTKIND', .5, '#ffffff');
        if (t > tEvang - .1) stampText(0, -4.15, -2.15, tEvang, 'EINE EVANGELISCHE IDEE?!', .36, '#ffe14d'); } },
    // H2 heute vor allem bei Katholiken
    { s: tHeute - .05, e: bn.s, light: () => ({ night: .5, gold: .35 }), cam: C(tHeute, bn.s, -10.2, -9.4, 2),
      draw: t => { bgPass({ room: true, cross: true, tree: true, treeX: 3.0, wall: '#4e6a5a', wall2: '#45604f', winX: -3.6 }); warmGlow(.5);
        person(lady({ x: -1.45, z: -2.62, face: 1, pose: 'cheer', expr: 'grin' })); person(kid2({ x: -.6, z: -2.6, face: 1, pose: 'hold', item: 'gift', expr: 'grin' }));
        person(ck({ x: 1.2, z: -2.65, face: -1, pose: 'wave', expr: 'grin' }));
        label(0, -4.85, -2.2, tHeute - .1, 'HEUTE:', .5, '#ffffff');
        if (t > tKath - .1) stampText(0, -4.15, -2.15, tKath, 'VOR ALLEM BEI KATHOLIKEN', .36, '#ffe14d'); } },
    // N1 früher: nicht an Heiligabend
    { s: bn.s, e: tSondern - .05, light: () => ({ gold: .2 }), cam: C(bn.s, tSondern, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: true, wall: '#6a5a7a', wall2: '#5c4e6c' }); calPage(.15, -2.7, -2.4, 1.2, '24', 'DEZEMBER', ramp(t, tHeilig + .1, .5));
        person(kid({ x: -1.5, z: -2.6, face: 1, pose: 'point', expr: t > tHeilig ? 'shock' : 'smile' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: t > tHeilig ? 'shock' : 'idle', expr: t > tHeilig ? 'worried' : 'smile' }));
        label(0, -4.85, -2.2, bn.s, 'FRÜHER: GESCHENKE…', .4, '#ffffff');
        if (t > tNicht - .1) stampText(0, -4.15, -2.15, tNicht, 'NICHT AN HEILIGABEND', .4, '#ff8a6a'); } },
    // N2 am 6. Dezember vom heiligen Nikolaus
    { s: tSondern - .05, e: bl.s, light: () => ({ night: .6, gold: .2 }), cam: C(tSondern, bl.s, -10.6, -9.6, 2), fx: () => snowfall(90),
      draw: t => { bgPass({}); calPage(-1.55, -3.0, -2.4, .8, '6', 'DEZEMBER', 0);
        person(nikolaus({ x: .1 + (t - tSondern) * .1, z: -2.6, face: 1, pose: 'hold', item: 'staff', expr: 'smile', walk: t < tVom ? T * 6 : null }));
        giftBox(1.0, 0, -2.55, .32, gk(tVom), '#2f6fd0'); person(kid({ x: 1.7, z: -2.65, face: -1, pose: t > tVom ? 'cheer' : 'idle', expr: 'grin', jump: t > tVom ? -Math.abs(Math.sin(T * 7)) * .1 : 0 }));
        if (t > t6 - .1) stampText(0, -4.75, -2.15, t6, 'AM 6. DEZEMBER', .46, '#ffe14d');
        if (t > tVom - .1) label(0, -4.0, -2.2, tVom, 'VOM HEILIGEN NIKOLAUS', .32, '#ffffff'); } },
    // L1 Luther lehnt Heiligenverehrung ab
    { s: bl.s, e: tEin - .05, light: () => ({ gold: .35, night: .2 }), cam: C(bl.s, tEin, -10.4, -9.6, -2),
      draw: t => { bgPass({ study: true });
        person(luther({ x: -.9, z: -2.6, face: 1, pose: t > tAb ? 'point' : 'hold', item: t > tAb ? null : 'book', expr: t > tAb - .2 ? 'neutral' : 'smile' }));
        if (t > tVer - .1) { ckIcon(.9, -2.6, 0, .3); setLayer(-2.4, 0); X.save(); X.translate(1.0, -2.4); X.scale(gk(tVer), gk(tVer)); ell(0, 0, .42, .42); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
          X.font = '800 .26px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('HL.', 0, .09); X.restore(); X.textAlign = 'left';
          if (t > tAb) { setLayer(-2.38, 0); X.beginPath(); X.moveTo(.6, -2.0); X.lineTo(1.4, -2.8); X.strokeStyle = '#e02a2a'; X.lineWidth = .1; X.stroke(); } }
        label(0, -4.85, -2.2, tLuther - .1, 'MARTIN LUTHER', .5, '#ffffff');
        if (t > tAb - .1) stampText(0, -4.15, -2.15, tAb, 'KEINE HEILIGEN-VEREHRUNG', .34, '#ff8a6a'); } },
    // L2 Heiliger als Geschenkebringer? passte nicht mehr
    { s: tEin - .05, e: bha.s, light: () => ({ gold: .3, night: .25 }), cam: C(tEin, bha.s, -10.4, -9.4, 2),
      draw: t => { bgPass({ study: true }); const go = ramp(t, tPasste + .2, 1.2);
        person(nikolaus({ x: -1.3 - go * 1.4, z: -2.6, face: go > 0 ? -1 : 1, pose: t > tPasste ? 'shock' : 'hold', item: t > tPasste ? 'sack' : 'staff', expr: t > tPasste ? 'shock' : 'smile', walk: go > 0 ? T * 8 : null }));
        person(luther({ x: 1.35, z: -2.62, face: -1, pose: t > tPasste ? 'point' : 'idle', expr: t > tGesch ? 'worried' : 'neutral' })); qmarks(1.35, -2.75, -2.3, tGesch, 3, .28);
        label(0, -4.85, -2.2, tEin - .1, 'HEILIGER GESCHENKEBRINGER?', .34, '#ffffff');
        if (t > tPasste - .1) stampText(0, -4.15, -2.15, tPasste, 'PASST NICHT MEHR!', .46, '#ff8a6a'); } },
    // Ha1 ab 1531: der Heilige Christ
    { s: bha.s, e: tAlso - .05, light: () => ({ night: .45, gold: .4 }), cam: C(bha.s, tAlso, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: true, table: true, wall: '#7a5a3a', wall2: '#6c4e32' }); warmGlow(.4);
        person(luther({ x: -1.65, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); person(lady({ x: 1.7, z: -2.66, face: -1, pose: 'cheer', expr: 'smile', hat: 'scarf', c: '#5a4a6a' }));
        person(kid({ x: -.5, z: -2.55, face: 1, pose: t > tHC ? 'cheer' : 'idle', expr: 'grin', hat: 'hair', c: '#8a3a3a' })); person(kid2({ x: .6, z: -2.56, face: -1, pose: t > tHC ? 'cheer' : 'idle', expr: 'grin' }));
        giftBox(.05, 0, -2.5, .32, gk(tHC), '#2f8a4a'); sparkle(.05, -.5, -2.45, tHC, .5, 6);
        label(0, -4.85, -2.2, t1531 - .1, 'AB 1531', .6, '#ffffff');
        if (t > tHC - .1) stampText(0, -4.15, -2.15, tHC, 'DER „HEILIGE CHRIST“', .42, '#ffe14d'); } },
    // Ha2 = das Jesuskind – zu Weihnachten
    { s: tAlso - .05, e: bw.s, light: () => ({ night: .6, gold: .3 }), cam: t => keys(t, [{ t: tAlso, x: 0, y: -1.5, z: -10.2, hy: 250, roll: -1 }, { t: bw.s, x: 0, y: -1.6, z: -9.2, hy: 250, roll: 2 }]),
      draw: t => { bgPass({ stage: true }); manger(0, -2.5, 1.15, 1); sparkle(0, -1.2, -2.4, tJesus, .5, 6);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'hold2', expr: 'grin', hat: 'hair', c: '#8a3a3a' })); person(luther({ x: 1.6, z: -2.64, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tJesus - .1, '= DAS JESUSKIND', .46, '#ffffff');
        if (t > tWeih - .1) stampText(0, -4.15, -2.15, tWeih, 'ZU WEIHNACHTEN!', .46, '#ffe14d'); } },
    // W1 warum sieht es aus wie ein Engel?
    { s: bw.s, e: tBei - .05, light: () => ({ night: .4, gold: .3 }), cam: C(bw.s, tBei, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: true, tree: true, treeX: 3.2, wall: '#5a5a7a', wall2: '#4e4e6c' }); qmarks(0, -3.2, -2.2, tWeiss + .2, 3, .32);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'idle', expr: 'worried' })); person(ck({ x: .2, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); person(kid2({ x: 1.65, z: -2.64, face: -1, pose: 'idle', expr: 'worried' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM SIEHT ES AUS…', .4, '#ffffff');
        if (t > tEngel - .1) stampText(0, -4.15, -2.15, tEngel, 'WIE EIN ENGEL?', .48, '#ffe14d'); } },
    // W2 Krippenspiel: Mädchen in Weiß
    { s: tBei - .05, e: tSo - .05, light: () => ({ night: .5, gold: .2 }), cam: C(tBei, tSo, -10.4, -9.6, 2),
      draw: t => { bgPass({ stage: true }); manger(-1.0, -2.5, .8, .6); lightPool(.6, -1.2, -2.5, 1.8, '255,240,200', .35);
        person(ck({ x: .6, z: -2.6, face: -1, pose: 'up', item: 'star', expr: 'grin', hat: 'blonde', wings: false, h: 1.45 })); person(kid({ x: 1.7, z: -2.62, face: -1, pose: 'idle', expr: 'smile', hat: 'hood2', c: '#7a5a3a' }));
        curtains(ramp(t, tBei, .8)); audience(-2.95);
        label(0, -4.85, -2.2, tKrippe - .1, 'KRIPPENSPIEL', .5, '#ffffff');
        if (t > tMaed - .1) stampText(0, -4.15, -2.15, tMaed, 'MÄDCHEN IN WEISS', .46, '#ffffff'); } },
    // W3 aus dem Baby wird eine blonde Gestalt mit Heiligenschein
    { s: tSo - .05, e: bsp.s, light: () => ({ gold: .3 }), cam: C(tSo, bsp.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ board: true }); manger(-1.3, -2.5, .8, .5); arrowPath(-.75, -1.3, .35, -1.3, -2.45, ramp(t, tBaby, .5), .3);
        if (t > tBlonde - .15) { puff(1.1, -2.55, tBlonde - .1, .4); person(ck({ x: 1.1, z: -2.6, face: -1, pose: 'wave', expr: 'grin', hat: t > tSchein - .05 ? 'angel' : 'blonde', wings: t > tSchein - .05 })); }
        sparkle(1.1, -1.8, -2.4, tSchein, .5, 7);
        label(0, -4.85, -2.2, tSo - .1, 'AUS DEM BABY WIRD…', .4, '#ffffff');
        if (t > tBlonde - .1) stampText(0, -4.15, -2.15, tBlonde, 'BLOND + HEILIGENSCHEIN', .38, '#ffe14d'); } },
    // SP1 eroberte zuerst das evangelische Deutschland
    { s: bsp.s, e: br.s, light: () => ({ gold: .3 }), cam: C(bsp.s, br.s, -10.2, -9.6, 2),
      draw: t => { bgPass({ board: true }); const g = ramp(t, tErob - .3, .9); deMap(-2.45, -2.25, { gold: g }); setLayer(-2.42, 0);
        for (const [lo, la, i] of [[12.6, 51.9, 0], [10.0, 52.6, 1], [9.4, 51.2, 2], [13.4, 52.5, 3], [11.0, 50.9, 4]]) ckIcon(MX(lo), -2.25 + MY(la), eob((t - tErob - i * .2) / .3), .22);
        label(0, -4.95, -2.2, bsp.s, 'DAS CHRISTKIND EROBERT…', .38, '#ffffff');
        if (t > tEv2 - .1) stampText(0, -4.35, -2.15, tEv2, 'EVANGELISCHES DEUTSCHLAND', .34, '#ffe14d'); } },
    // R1 der Nikolaus verschwand nie ganz
    { s: br.s, e: tIm - .05, light: () => ({ night: .55, gold: .2 }), cam: C(br.s, tIm, -10.4, -9.6, -2), fx: () => snowfall(70),
      draw: t => { bgPass({}); const peek = ramp(t, br.s + .2, .6);
        person(ck({ x: -1.3, z: -2.6, face: 1, pose: 'hold', item: 'gift', expr: 'grin' }));
        person(nikolaus({ x: 1.95 - peek * .7, z: -2.66, face: -1, pose: 'wave', expr: 'grin', lean: -8 * peek })); pine(-2.55, 2.75, .7);
        label(0, -4.85, -2.2, br.s, 'DOCH DER NIKOLAUS…', .42, '#ffffff');
        if (t > tNie - .1) stampText(0, -4.15, -2.15, tNie, 'VERSCHWAND NIE GANZ', .42, '#ffe14d'); } },
    // R2 19. Jh.: der Weihnachtsmann
    { s: tIm - .05, e: bsw.s, light: () => ({ night: .55, gold: .25 }), cam: t => keys(t, [{ t: tIm, x: 0, y: -1.5, z: -10.4, hy: 250, roll: -1 }, { t: tWM, x: 0, y: -1.6, z: -9.6, hy: 250, roll: 2 }, { t: bsw.s, x: 0, y: -1.6, z: -9.4, hy: 250, roll: 3 }]), fx: () => snowfall(70),
      draw: t => { bgPass({}); const sw = t > tWM - .05;
        person(ck({ x: -1.45, z: -2.6, face: 1, pose: t > tKonk ? 'shock' : 'idle', expr: t > tKonk ? 'shock' : 'smile' }));
        puff(.8, -2.55, tWM - .12, .5);
        person((sw ? santa : nikolaus)({ x: .8, z: -2.62, face: -1, pose: sw ? 'cheer' : 'idle', item: sw ? 'sack' : 'staff', expr: 'grin' }));
        label(0, -4.85, -2.2, tIm - .1, '19. JAHRHUNDERT', .46, '#ffffff');
        if (t > tKonk - .1) label(0, -4.2, -2.2, tKonk, 'EIN KONKURRENT:', .32, '#ff8a6a');
        if (t > tWM - .1) stampText(0, -3.45, -2.15, tWM, 'DER WEIHNACHTSMANN', .42, '#ffe14d'); } },
    // S1 sie tauschen die Seiten
    { s: bsw.s, e: tDas - .05, light: () => ({ gold: .45 }), cam: C(bsw.s, tDas, -10.6, -9.8, -2),
      draw: t => { bgPass({ street: true }); const u = ramp(t, bsw.s + .2, tSeiten - bsw.s + .1);
        person(ck({ x: lerp(-1.7, 1.5, u), z: -2.6, face: 1, pose: 'idle', expr: 'grin', walk: u > 0 && u < 1 ? T * 8 : null }));
        person(santa({ x: lerp(1.7, -1.5, u), z: -2.7, face: -1, pose: 'hold', item: 'sack', expr: 'grin', walk: u > 0 && u < 1 ? T * 8 + 1 : null }));
        label(0, -4.85, -2.2, bsw.s, 'DANN TAUSCHEN SIE…', .42, '#ffffff');
        if (t > tSeiten - .1) stampText(0, -4.15, -2.15, tSeiten, 'DIE SEITEN!', .5, '#ffe14d'); } },
    // S2 Christkind zieht nach Bayern + Rheinland
    { s: tDas - .05, e: t1932 - .05, light: () => ({ gold: .3 }), cam: C(tDas, t1932, -10.2, -9.6, 2),
      draw: t => { bgPass({ board: true }); const so = ramp(t, tBayern - .3, .6), no = ramp(t, tDas + .3, .8), m = ramp(t, tDas + .1, 1.0);
        deMap(-2.45, -2.25, { gold: .9 * (1 - ramp(t, tDas, .6)), south: Math.max(so, ramp(t, tRhein - .3, .6)) * .95, north: no * .8 }); setLayer(-2.42, 0);
        ckIcon(lerp(MX(11.5), MX(11.6), m), -2.25 + lerp(MY(52), MY(48.7), m), 1, .24); ckIcon(lerp(MX(9.4), MX(6.9), m), -2.25 + lerp(MY(51.4), MY(50.6), m), 1, .2);
        santaIcon(MX(10.5), -2.25 + MY(53.2), eob((t - tDas - .4) / .4), .24);
        if (t > tBayern - .1) label(MX(11.4) + .1, -2.25 + MY(48.4) + .5, -2.3, tBayern, 'BAYERN', .22, '#ffe14d');
        if (t > tRhein - .1) label(MX(6.9) + .55, -2.25 + MY(51.7), -2.3, tRhein, 'RHEINLAND', .2, '#ffe14d');
        person(ck({ x: -1.5, z: -2.4, face: 1, pose: 'point', expr: 'grin', h: 1.15 })); person(santa({ x: 1.55, z: -2.4, face: -1, pose: 'wave', expr: 'grin', h: 1.3 }));
        label(0, -4.85, -2.2, tDas, 'DAS CHRISTKIND ZIEHT…', .4, '#ffffff'); } },
    // S3 1932 Umfrage: katholische Wohnzimmer
    { s: t1932 - .05, e: bnb.s, light: () => ({ night: .45, gold: .35 }), cam: C(t1932, bnb.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: true, cross: true, tree: true, treeX: 3.0, wall: '#4e6a5a', wall2: '#45604f', winX: -3.6 }); warmGlow(.4);
        person(dad({ x: -1.65, z: -2.62, face: 1, pose: 'hold', item: 'clip', expr: 'smile', hat: 'fedora', c: '#6a5a4a' }));
        person(ck({ x: .05, z: -2.6, face: 1, pose: 'hold', item: 'gift', gc: '#2f6fd0', expr: 'grin' })); person(kid2({ x: 1.3, z: -2.6, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, t1932 - .1, '1932: EINE UMFRAGE', .44, '#ffffff');
        if (t > tKath2 - .1) stampText(0, -4.15, -2.15, tKath2, 'KATHOLISCHE WOHNZIMMER', .38, '#ffe14d'); } },
    // NB1 Nürnberg: Christkind aus Fleisch und Blut seit 1948
    { s: bnb.s, e: t1969 - .05, light: () => ({ night: .7, gold: .25 }), cam: C(bnb.s, t1969, -10.6, -9.8, 2), fx: () => snowfall(60),
      draw: t => { bgPass({ market: true }); warmGlow(.35);
        person(ckGold({ x: .1, z: -2.6, face: 1, pose: t > tFleisch ? 'cheer' : 'wave', expr: 'grin' })); lightPool(.1, -1.2, -2.55, 1.6, '255,220,150', .35);
        person(lady({ x: -1.7, z: -2.7, face: 1, pose: 'cheer', expr: 'grin', hat: 'beanie', c: '#3a6a9a' })); person(kid({ x: 1.6, z: -2.66, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tNbg - .1, 'NÜRNBERG', .56, '#ffffff');
        if (t > t1948 - .1) label(0, -4.25, -2.2, t1948, 'SEIT 1948', .36, '#ffe14d');
        if (t > tFleisch - .1) stampText(0, -3.6, -2.15, tFleisch, 'AUS FLEISCH UND BLUT', .36, '#ff8a6a'); } },
    // NB2 seit 1969 gewählt – alle zwei Jahre
    { s: t1969 - .05, e: bp.s, light: () => ({ gold: .3 }), cam: C(t1969, bp.s, -10.4, -9.6, -2),
      draw: t => { bgPass({ hall: true }); ballotBox(.1, -2.5, 1); papersFly(t1969 + .2, -2.48, .1, 10);
        person(lady({ x: -1.6, z: -2.62, face: 1, pose: 'hold', item: 'ballot', expr: 'grin', hat: 'bun' }));
        person(ckGold({ x: 1.5, z: -2.6, face: -1, pose: t > tGew ? 'cheer' : 'idle', expr: 'grin', jump: t > tGew ? -Math.abs(Math.sin(T * 7)) * .1 : 0 })); sparkle(1.5, -1.9, -2.4, tGew, .5, 6);
        label(0, -4.85, -2.2, t1969 - .1, 'SEIT 1969', .5, '#ffffff');
        if (t > tZwei - .1) label(0, -4.25, -2.2, tZwei, 'ALLE ZWEI JAHRE', .34, '#ffe14d');
        if (t > tGew - .1) stampText(0, -3.55, -2.15, tGew, 'GEWÄHLT!', .5, '#ffe14d'); } },
    // P1 Luther wollte den Katholiken einen Heiligen abgewöhnen
    { s: bp.s, e: tAm - .05, light: () => ({ gold: .35, night: .2 }), cam: C(bp.s, tAm, -10.4, -9.6, 2),
      draw: t => { bgPass({ study: true });
        person(luther({ x: -1.2, z: -2.6, face: 1, pose: t > tAbgew ? 'point' : 'hold', item: t > tAbgew ? null : 'book', expr: 'neutral' }));
        person(nikolaus({ x: 1.4, z: -2.62, face: -1, pose: t > tAbgew ? 'shock' : 'idle', item: 'staff', expr: t > tAbgew ? 'worried' : 'smile' }));
        label(0, -4.85, -2.2, bp.s, 'LUTHERS PLAN:', .46, '#ffffff');
        if (t > tAbgew - .1) stampText(0, -4.15, -2.15, tAbgew, 'WEG MIT DEM HEILIGEN!', .4, '#ff8a6a'); } },
    // P2 am Ende haben die Katholiken sein Christkind übernommen
    { s: tAm - .05, e: tUndE - .05, light: () => ({ night: .45, gold: .4 }), cam: C(tAm, tUndE, -10.4, -9.6, -2),
      draw: t => { bgPass({ room: true, cross: true, tree: true, treeX: 3.0, wall: '#4e6a5a', wall2: '#45604f', winX: -3.6 }); warmGlow(.45);
        person(dad({ x: -1.7, z: -2.64, face: 1, pose: 'cheer', expr: 'grin', hat: 'fedora', c: '#6a5a4a' })); person(kid({ x: -.75, z: -2.6, face: 1, pose: 'cheer', expr: 'grin' }));
        person(ck({ x: .6, z: -2.6, face: -1, pose: 'hold', item: 'gift', expr: 'grin' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, tKath3 - .1, 'DIE KATHOLIKEN?', .44, '#ffffff');
        if (t > tUeber - .1) stampText(0, -4.15, -2.15, tUeber, 'CHRISTKIND ÜBERNOMMEN!', .4, '#ffe14d'); } },
    // P3 die Evangelischen? haben den Nikolaus zurück
    { s: tUndE - .05, e: tNur - .05, light: () => ({ night: .45, gold: .4 }), cam: C(tUndE, tNur, -10.4, -9.6, 2),
      draw: t => { bgPass({ room: true, tree: true, gifts: true, pic: true }); warmGlow(.4); qmarks(-1.2, -2.9, -2.2, tEvg, 3, .25);
        person(lady({ x: -1.5, z: -2.64, face: 1, pose: t > tZur ? 'cheer' : 'idle', expr: 'grin', c: '#3a5a7a' })); person(kid({ x: -.6, z: -2.6, face: 1, pose: t > tZur ? 'cheer' : 'idle', expr: t > tZur ? 'grin' : 'worried', hat: 'hair', c: '#8a3a3a' }));
        if (t > tZur - .2) { puff(1.0, -2.6, tZur - .2, .5); person(santa({ x: 1.0, z: -2.62, face: -1, pose: 'hold', item: 'sack', expr: 'grin' })); }
        label(0, -4.85, -2.2, tUndE - .1, 'UND DIE EVANGELISCHEN?', .4, '#ffffff');
        if (t > tZur - .1) stampText(0, -4.15, -2.15, tZur, 'DER NIKOLAUS IST ZURÜCK', .38, '#ffe14d'); } },
    // P4 nur mit längerem Bart
    { s: tNur - .05, e: bp.e, light: () => ({ night: .45, gold: .45 }), cam: t => keys(t, [{ t: tNur, x: 0, y: -1.5, z: -10.0, hy: 250, roll: -1 }, { t: tBart + .3, x: 0, y: -1.6, z: -9.2, hy: 250, roll: 2 }, { t: bp.e, x: 0, y: -1.6, z: -9.0, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ room: true, tree: true, gifts: true, pic: true }); warmGlow(.4);
        const bg = 1 + 1.1 * eob(clamp((t - tBart + .15) / .5, 0, 1));
        person(santa({ x: .1, z: -2.6, face: 1, pose: t > tBart ? 'cheer' : 'hold', item: t > tBart ? null : 'sack', expr: 'grin', beard: bg }));
        person(kid({ x: -1.55, z: -2.62, face: 1, pose: t > tBart ? 'shock' : 'idle', expr: t > tBart ? 'shock' : 'grin', hat: 'hair', c: '#8a3a3a' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: t > tBart ? 'cheer' : 'idle', expr: 'grin' }));
        sparkle(.1, -.9, -2.4, tBart, .5, 6);
        label(0, -4.85, -2.2, tNur - .1, 'NUR MIT…', .5, '#ffffff');
        if (t > tBart - .1) stampText(0, -4.15, -2.15, tBart, 'LÄNGEREM BART!', .52, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
