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

// Lametta: Silber -> Blei -> Plastik. „Früher war mehr Lametta“ – und mehr Blei.
// ---------- extra hats ----------
const _hat3 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'opa') { // Glatze mit grauem Haarkranz + Brille
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .44 * hw, hy - .12 * HH, .14 * hw, .26 * HH, 0, 0, 2 * PI); X.fillStyle = col('#d8d6dc', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.3 * hw, hy + .02 * HH); X.lineTo(.42 * hw, hy + .02 * HH); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    for (const cx of [-.12, .26]) { ell(cx * hw * (f || 1), hy + .02 * HH, .12 * hw, .1 * HH); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.restore(); return; }
  if (t === 'goggles') { // Forscher: Zylinder
    X.restore(); return _hat3('tophat', hy, HH, hw, f, lift); }
  X.restore(); return _hat3(t, hy, HH, hw, f, lift);
};
// ---------- colors ----------
function hexLerp(a, b, u) { const A = hx(a), B = hx(b); const c = A.map((v, i) => Math.round(v + (B[i] - v) * u)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); }
function hsl2hex(h, s, l) { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); }
function strandCol(mode, i, dark) {
  if (mode === 'plastic') return hsl2hex((i * 47 + T * 70) % 360, 70, 72);
  if (mode === 'lead') return i % 3 ? '#c9ced8' : '#e6e9f0';
  const base = i % 3 ? '#e9eef8' : '#ffffff'; return dark > 0 ? hexLerp(base, i % 2 ? '#3e3830' : '#5a5040', dark) : base;
}
// ---------- items ----------
const _item3 = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'tinsel') { const m = p.tm || 'silver'; for (let i = 0; i < 9; i++) { const sw = m === 'lead' ? 0 : Math.sin(T * 3 + i) * .04; X.beginPath(); X.moveTo(r[0] - .08 + i * .02, r[1]); X.quadraticCurveTo(r[0] - .08 + i * .02 + sw, r[1] + .25, r[0] - .1 + i * .025 + sw * 2, r[1] + (m === 'lead' ? .62 : .5));
      X.strokeStyle = col(strandCol(m, i, p.dk || 0), 0, 0); X.lineWidth = .014; X.stroke(); }
    ell(r[0], r[1], .05, .04); X.fillStyle = col('#fdf0e3', 0, 0); X.fill(); return; }
  if (t === 'loupe') { X.save(); X.translate(r[0] + .1, r[1] - .12); X.beginPath(); X.moveTo(-.1, .12); X.lineTo(0, 0); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .05; X.stroke();
    ell(.07, -.08, .12, .12); X.fillStyle = 'rgba(200,230,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'crate') { X.save(); X.translate((l[0] + r[0]) / 2, (l[1] + r[1]) / 2 - .05); rect(-.32, -.36, .64, .4); X.fillStyle = col('#9a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    for (let i = 0; i < 4; i++) { ell(-.2 + i * .13, -.38, .07, .05); X.fillStyle = col('#d0783a', 0, 0); X.fill(); X.stroke(); }
    X.scale(p.face || 1, 1); X.font = '800 .11px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f6e6c8'; X.fillText('KUPFER', 0, -.12); X.restore(); X.textAlign = 'left'; return; }
  if (t === 'lbox') { X.save(); X.translate(r[0] + .05, r[1] - .12); rect(-.17, -.12, .34, .24); X.fillStyle = col(p.bc || '#2f5aa0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    X.scale(p.face || 1, 1); X.font = '800 .07px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('LAMETTA', 0, .025); X.restore(); X.textAlign = 'left'; return; }
  return _item3(t, hands, h, p);
};
const opa = (o) => Object.assign({ c: '#6a5a4a', hat: 'opa', belt: null, shoe: '#2a1e16', seed: 71, h: 1.7, expr: 'neutral' }, o);
const prof = (o) => Object.assign({ c: '#2a2630', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 72, h: 1.78, expr: 'neutral' }, o);
const worker = (o) => Object.assign({ c: '#4a6a8a', hat: 'cap', belt: '#3a2a1e', shoe: '#2a1e16', seed: 73, h: 1.74, expr: 'smile' }, o);
const vlady = (o) => lady(Object.assign({ c: '#6a2a4a' }, o));

// ---------- props ----------
function ltree(x, z, s = 1, o = {}) {
  const mode = o.mode || 'silver', amt = o.amt ?? 1, dark = o.dark || 0;
  setLayer(z, 0); rect(x - .12 * s, -.5 * s, .24 * s, .5 * s); X.fillStyle = col('#4a3020'); X.fill();
  const tiers = [];
  for (let k = 0; k < 3; k++) { const w = (2.0 - k * .55) * s, yb = -.4 * s - k * .8 * s, yt = yb - 1.4 * s; tiers.push([w, yb, yt]);
    X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yt); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(['#1f5a3a', '#256a44', '#2c7a4c'][k]); X.fill(); ink(2.2, PLUM); }
  for (let i = 0; i < 7; i++) { const yy = -.7 * s - rnd(i * 3 + 1) * 2.0 * s, ww = (1 - (-yy / s - .4) / 2.6) * .7 * s; const xx = x + (rnd(i * 7 + 2) - .5) * 2 * ww; ell(xx, yy, .08 * s, .08 * s); X.fillStyle = ['#d23a3a', '#f0c030', '#3a6ad0'][i % 3]; X.fill(); ink(1.4, PLUM); }
  if (o.candles) for (let i = 0; i < 6; i++) { const yy = -.8 * s - i * .38 * s, xx = x + (i % 2 ? .32 : -.36) * s * (1 - i * .14); candle(xx, z - .01, .14 * s, yy); }
  // Lametta-Fäden
  const n = Math.round(70 * amt); setLayer(z - .02, 0);
  for (let i = 0; i < n; i++) { const k = i % 3, [w, yb, yt] = tiers[k]; const v = .25 + rnd(i * 5 + 3) * .75; const yy = lerp(yt, yb, v) + .02 * s; const half = w / 2 * v * .92; const xx = x + (rnd(i * 11 + 7) * 2 - 1) * half;
    const L = (mode === 'lead' ? .55 : .38 + rnd(i) * .12) * s * (o.len || 1); const sw = mode === 'lead' ? 0 : Math.sin(T * (mode === 'plastic' ? 3.5 : 2) + i) * (mode === 'plastic' ? .07 : .035) * s;
    X.beginPath(); X.moveTo(xx, yy); X.quadraticCurveTo(xx + sw * .5, yy + L * .5, xx + sw, yy + L); X.strokeStyle = col(strandCol(mode, i, dark), 0, 0); X.lineWidth = .016 * s; X.stroke(); }
  if (mode !== 'lead' && dark < .5 || mode === 'plastic') for (let i = 0; i < 14; i++) { const a = Math.max(0, Math.sin(T * 4 + i * 2.1)); if (a < .5) continue; const k = i % 3, [w, yb, yt] = tiers[k], v = .4 + rnd(i * 9) * .5; const yy = lerp(yt, yb, v) + .2 * s, xx = x + (rnd(i * 13) * 2 - 1) * w / 2 * v * .85;
    X.save(); X.translate(xx, yy); X.rotate(T + i); X.scale(a * .9, a * .9); starShape(0, 0, .07 * s); X.fillStyle = '#ffffff'; X.fill(); X.restore(); }
  setLayer(z, 0); starShape(x, -2.85 * s, .2 * s); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM);
  if (o.candles) lightPool(x, -1.6 * s, z, 2.4 * s, '255,200,120', .3);
}
function elemTile(x, y, z, s, sym, name, num, c, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.55, 1, 1.1); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.textAlign = 'center'; X.fillStyle = PLUM; X.font = '800 .16px Poppins'; X.fillText(num, -.3, -.34); X.font = '800 .52px Poppins'; X.fillText(sym, 0, .14); X.font = '800 .15px Poppins'; X.fillText(name, 0, .42);
  X.restore(); X.textAlign = 'left'; }
function barChart(z, k) { setLayer(z, 0); const y0 = -1.0; // Kupfer vs Silber
  rect(-1.1, y0 - 2.4 * k, .9, 2.4 * k); X.fillStyle = '#d0783a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(.4, y0 - .06 * k, .9, .06 * k + .001); X.fillStyle = '#e8eef8'; X.fill(); X.stroke();
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('KUPFER', -.65, y0 + .35); X.fillText('SILBER', .85, y0 + .35);
  if (k > .6) { X.fillStyle = '#ffe14d'; X.font = '800 .34px Poppins'; X.fillText('≈ 99 %', -.65, y0 - 2.4 * k - .15); X.fillText('≈ 1 %', .85, y0 - .3); } X.textAlign = 'left'; }
function warnSign(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(Math.sin(T * 6) * .05);
  X.beginPath(); X.moveTo(0, -.6); X.lineTo(.62, .45); X.lineTo(-.62, .45); X.closePath(); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .07; X.lineJoin = 'round'; X.stroke();
  ell(0, .02, .17, .15); X.fillStyle = PLUM; X.fill(); rect(-.1, .12, .2, .12); X.fill(); ell(-.06, .0, .045, .05); X.fillStyle = '#ffd23a'; X.fill(); ell(.06, .0, .045, .05); X.fill();
  X.restore(); }
function boxStack(x, z, n, s = 1) { setLayer(z, 0); let i = 0; for (let r = 0; i < n; r++) for (let c = 0; c < 6 - r && i < n; c++, i++) {
  const bx = x + (c - (5 - r) / 2) * .36 * s, by = -r * .26 * s; rect(bx - .17 * s, by - .26 * s, .34 * s, .26 * s); X.fillStyle = col(['#2f5aa0', '#c8282e', '#2f8a4a'][i % 3]); X.fill(); ink(1.8, PLUM);
  rect(bx - .12 * s, by - .17 * s, .24 * s, .07 * s); X.fillStyle = col('#e8eef8'); X.fill(); } }
function factory(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2a30'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#6a6a72'); X.fill();
  for (let r = 0; r < 12; r++) for (let i = -10; i < 10; i++) { rect(i * 1.4 + (r % 2) * .7, -r * .6 - .6, 1.36, .56); X.fillStyle = col(['#7a4a3a', '#6e4234', '#84503e'][(r + i + 40) % 3]); X.fill(); }
  for (const wx of [-2.6, 0, 2.6]) { const lit = o.off ? 0 : 1; setLayer(7.9, 0); rect(wx - .8, -4.6, 1.6, 1.8); X.fillStyle = col(lit ? '#c9dcef' : '#20263a'); X.fill(); ink(2.6, PLUM);
    X.beginPath(); for (let i = 1; i < 4; i++) { X.moveTo(wx - .8 + i * .4, -4.6); X.lineTo(wx - .8 + i * .4, -2.8); } X.moveTo(wx - .8, -3.7); X.lineTo(wx + .8, -3.7); X.strokeStyle = col('#3a3a44'); lw(3); X.stroke(); }
  floorBoards('#5a5a5e', '#48484c');
  if (o.machine !== false) { setLayer(1.5, 0); rect(-1.2, -1.3, 2.4, 1.3); fillInk(col('#4a6a7a'), 2.6, PLUM);
    for (const cx of [-.6, .6]) { const a = o.off ? 0 : T * 4; X.save(); X.translate(cx, -1.3); X.rotate(a); ell(0, 0, .35, .35); X.fillStyle = col('#a8b0bc'); X.fill(); ink(2.4, PLUM); rect(-.05, -.35, .1, .7); X.fillStyle = col('#5a6470'); X.fill(); X.restore(); }
    setLayer(1.45, 0); for (let i = 0; i < 12; i++) { const xx = -1 + i * .18, sw = o.off ? 0 : Math.sin(T * 3 + i) * .02; X.beginPath(); X.moveTo(xx, -1.0); X.lineTo(xx + sw, -.2); X.strokeStyle = col(i % 2 ? '#c9ced8' : '#eef0f4'); lw(2); X.stroke(); } }
}
function trashBin(x, z, s, k = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.5, -1.3); X.lineTo(.5, -1.3); X.lineTo(.42, 0); X.lineTo(-.42, 0); X.closePath(); X.fillStyle = col('#c8282e'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.save(); X.translate(-.55, -1.32); X.rotate(-.5 * k); rect(0, -.1, 1.1, .1); X.fillStyle = col('#9a1e24'); X.fill(); X.stroke(); X.restore();
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('SONDER-', 0, -.75); X.fillText('MÜLL', 0, -.52); X.restore(); X.textAlign = 'left'; }
function deDot(k) { // Roth bei Nürnberg auf der Karte
  if (k <= 0) return; setLayer(-2.42, 0); const x = MX(11.1), y = -2.25 + MY(49.25); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, .12, .12); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }

// ---------- worlds ----------
function oldParlor(o = {}) { room(Object.assign({ wall: '#6a4a5a', wall2: '#5c3e4e', winX: 3.4 }, o)); }
function farWorld(o = {}) {
  if (o.room) return room(o); if (o.study) return study(); if (o.board) return blackboard(); if (o.factory) return factory(o); if (o.street) return street(); if (o.modern) return modernRoom();
  return snowVillage();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bk = B('kerzen'), bs = B('silber'), bm = B('mythos'), bd = B('dunkel'), bw = B('why'), bg = B('gift'), br = B('roth'), bhe = B('heute'), bp = B('payoff');
  const tLam = w('Lametta'), tStimmt = w('Stimmt'), tAber = w('Aber'), tBlei = w('Blei', bh.s),
    t19 = w('19', bk.s), tKerzen = w('Kerzen'), tFaeden = w('Fäden', bk.s), tLicht = w('Licht'),
    t1879 = w('1879'), tKupfer = w('Kupfer', bs.s), tVers = w('versilbert'), tFast = w('Fast'), tSilber1 = w('Silber', bs.s + 5),
    tUebr = w('Übrigens'), t1610 = w('1610'), tNbg = w('Nürnberg'), tBelegt = w('Belegt'),
    tProb = w('Problem'), tLaeuft = w('läuft', bd.s), tFleckig = w('fleckig'), tUndD = w('Und', bd.s), tWK = w('Weltkrieg'), tKrieg = w('Krieg', bd.s + 2),
    tWeiss = w('Weißt'), tSchnur = w('schnurgerade'), tWegen = w('Wegen'), tStann = w('Stanniol'), tZinn = w('Zinn'), tBlei2 = w('Blei', bw.s + 6), tEs = w('Es', bw.s), tGewicht = w('Gewicht'), tGlatt = w('glatt'),
    tNur = w('Nur', bg.s), tGiftig = w('giftig'), tKinder = w('Kinder'), tMund = w('Mund'), tUSA = w('USA'), t1972 = w('1972'), tFrei = w('freiwillig'),
    tDE = w('Deutschland', br.s), tNie = w('nie', br.s), tAberR = w('Aber', br.s), tMode = w('Mode'), tDie = w('Die', br.s), tRoth = w('Roth'), t50 = w('50'), tAm = w('Am', br.s), tHundert = w('hundert'), tIm = w('Im', br.s + 5), t2015 = w('2015'), tSchluss = w('Schluss'),
    tPlastik = w('Plastik'), tAlu = w('Alu-Schicht'), tUndH = w('Und', bhe.s), tSonder = w('Sondermüll'),
    tWirk = w('wirklich'), tOpa = w('Opa', bp.s), tRecht = w('recht'), tEr = w('Er', bp.s), tVermisst = w('vermisst'), tBleiP = w('Blei', bp.s);
  KICKS = [{ t: tLam, a: 8 }, { t: tStimmt, a: 9 }, { t: tBlei, a: 12 }, { t: tKerzen, a: 7 }, { t: tKupfer, a: 8 }, { t: tFast, a: 7 }, { t: t1610, a: 8 }, { t: tBelegt, a: 10 },
    { t: tLaeuft, a: 7 }, { t: tWK, a: 10 }, { t: tWegen, a: 12 }, { t: tZinn, a: 7 }, { t: tGewicht, a: 8 }, { t: tGiftig, a: 11 }, { t: t1972, a: 8 }, { t: tNie, a: 9 }, { t: tMode, a: 7 },
    { t: t50, a: 9 }, { t: tHundert, a: 8 }, { t: tSchluss, a: 12 }, { t: tPlastik, a: 8 }, { t: tSonder, a: 9 }, { t: tRecht, a: 10 }, { t: tBleiP, a: 14 }];
  TREMORS = [{ a: tBlei - .05, b: tBlei + .7, amp: 2.2 }, { a: tWK - .1, b: tWK + .8, amp: 2.4 }, { a: tWegen - .05, b: tWegen + .7, amp: 2.6 }, { a: tGiftig - .05, b: tGiftig + .6, amp: 1.8 }, { a: tSchluss - .05, b: tSchluss + .8, amp: 2.4 }, { a: tBleiP - .05, b: tBleiP + .9, amp: 2.6 }];
  DANGER = [tGiftig + .05, tSchluss + .05];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const TZ = -1.1; // Baum-Tiefe
  SHOTS = [
    // HOOK 1: Opa – früher war mehr Lametta
    { s: 0, e: tAber - .05, light: () => ({ night: .5, gold: .35 }), cam: C(0, tAber, -10.4, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { amt: .12 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: t > tStimmt ? 'cheer' : 'idle', expr: 'grin' }));
        label(0, -4.95, -2.2, 0, 'FRÜHER WAR', .48, '#ffffff'); label(0, -4.35, -2.2, .3, 'MEHR LAMETTA', .48, '#ffffff');
        if (t > tStimmt - .1) stampText(0, -3.7, -2.15, tStimmt, 'STIMMT!', .46, '#ffe14d'); } },
    // HOOK 2: … und mehr Blei
    { s: tAber - .05, e: bk.s, light: () => ({ night: .5, gold: .3 }), cam: C(tAber, bk.s, -10.0, -9.2, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: t > tBlei ? 'shock' : 'cheer', expr: t > tBlei ? 'shock' : 'grin' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: t > tBlei ? 'shock' : 'idle', expr: t > tBlei ? 'shock' : 'smile' }));
        elemTile(0, -3.3, -2.3, .75, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tBlei));
        label(0, -4.85, -2.2, tAber - .1, 'ABER FRÜHER WAR AUCH…', .36, '#ffffff');
        if (t > tBlei - .1) stampText(0, -4.15, -2.15, tBlei, 'MEHR BLEI DRIN!', .46, '#ff8a6a'); } },
    // KERZEN: 19. Jh., echte Kerzen, glitzernde Fäden
    { s: bk.s, e: bs.s, light: () => ({ night: .75, gold: .35 }), cam: C(bk.s, bs.s, -10.4, -9.4, -2),
      draw: t => { oldParlor({}); bgPass({ room: true, wall: '#6a4a5a', wall2: '#5c3e4e' }); warmGlow(.6); ltree(0, TZ, 1.15, { amt: ramp(t, tFaeden - .2, .8) * 1.0 + .01, candles: true });
        person(prof({ x: -1.65, z: -2.62, face: 1, pose: 'idle', expr: 'smile' })); person(vlady({ x: 1.65, z: -2.64, face: -1, pose: t > tFaeden ? 'cheer' : 'hold', item: t > tFaeden ? null : 'tinsel', expr: 'grin' }));
        person(kid({ x: -.75, z: -2.5, face: 1, pose: t > tLicht ? 'cheer' : 'idle', expr: 'grin', h: 1.1 }));
        label(0, -4.85, -2.2, t19 - .1, '19. JAHRHUNDERT', .46, '#ffffff');
        if (t > tKerzen - .1 && t < tFaeden - .1) stampText(0, -4.15, -2.15, tKerzen, 'ECHTE KERZEN!', .44, '#ffe14d');
        if (t > tFaeden - .1) stampText(0, -4.15, -2.15, tFaeden, 'GLITZER-FÄDEN', .44, '#ffffff'); } },
    // SILBER 1: Analyse 1879
    { s: bs.s, e: tFast - .05, light: () => ({ gold: .35, night: .2 }), cam: C(bs.s, tFast, -10.4, -9.6, 2),
      draw: t => { bgPass({ study: true });
        person(prof({ x: -1.1, z: -2.6, face: 1, pose: 'hold', item: 'loupe', expr: t > tKupfer ? 'grin' : 'neutral' }));
        person(vlady({ x: 1.5, z: -2.62, face: -1, pose: 'hold', item: 'tinsel', expr: 'smile' }));
        label(0, -4.85, -2.2, t1879 - .2, 'ANALYSE 1879', .5, '#ffffff');
        if (t > tKupfer - .1) stampText(0, -4.15, -2.15, tKupfer, 'KUPFER…', .46, '#ff9a5a');
        if (t > tVers - .1) label(0, -3.5, -2.2, tVers, 'HAUCHDÜNN VERSILBERT', .32, '#e8eef8'); } },
    // SILBER 2: 99 % Kupfer, 1 % Silber
    { s: tFast - .05, e: bm.s, light: () => ({ gold: .3 }), cam: C(tFast, bm.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ board: true }); setLayer(-2.45, 0); barChart(-2.45, eob((t - tFast) / .8));
        person(prof({ x: -1.6, z: -2.3, face: 1, pose: 'point', expr: 'grin', h: 1.4 }));
        label(0, -4.85, -2.2, tFast - .1, 'FAST NUR KUPFER', .46, '#ffffff');
        if (t > tSilber1 - .1) stampText(0, -4.15, -2.15, tSilber1, 'BISSCHEN SILBER', .42, '#e8eef8'); } },
    // MYTHOS: 1610 Nürnberg? nicht belegt
    { s: bm.s, e: bd.s, light: () => ({ gold: .3 }), cam: C(bm.s, bd.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ board: true }); calPage(0, -2.7, -2.4, 1.15, '1610', 'NÜRNBERG?', ramp(t, tBelegt, .5)); qmarks(0, -3.9, -2.3, t1610 + .2, 3, .3);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'point', expr: 'smile' })); person(prof({ x: 1.6, z: -2.64, face: -1, pose: t > tBelegt ? 'shock' : 'idle', expr: t > tBelegt ? 'worried' : 'neutral' }));
        label(0, -4.85, -2.2, tUebr - .1, 'STEHT ÜBERALL:', .46, '#ffffff');
        if (t > tBelegt - .1) stampText(0, -1.0, -2.15, tBelegt, 'NICHT BELEGT', .46, '#ff6a5a'); } },
    // DUNKEL 1: Silber läuft an
    { s: bd.s, e: tUndD - .05, light: () => ({ night: .6, gold: .3 }), cam: C(bd.s, tUndD, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, wall: '#6a4a5a', wall2: '#5c3e4e' }); warmGlow(.4); const dk = ramp(t, tLaeuft, tFleckig - tLaeuft + .3); ltree(0, TZ, 1.15, { amt: 1, dark: dk, candles: true });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: dk > .4 ? 'shock' : 'idle', expr: dk > .4 ? 'shock' : 'smile' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: dk > .4 ? 'shock' : 'idle', expr: dk > .4 ? 'worried' : 'grin' }));
        label(0, -4.85, -2.2, tProb - .1, 'DAS PROBLEM:', .46, '#ffffff');
        if (t > tLaeuft - .1) stampText(0, -4.15, -2.15, tLaeuft, 'SILBER LÄUFT AN', .42, '#ffe14d'); } },
    // DUNKEL 2: Erster Weltkrieg – Kupfer wird gebraucht
    { s: tUndD - .05, e: bw.s, light: () => ({ gold: .1 }), cam: C(tUndD, bw.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ street: true }); const u = ramp(t, tWK, 1.6);
        person(worker({ x: lerp(-.6, 2.9, u), z: -2.6, face: 1, pose: 'carry', item: 'crate', hat: 'helmet', c: '#5a6a4a', expr: 'neutral', walk: u > 0 && u < 1 ? T * 8 : null }));
        person(vlady({ x: -1.6, z: -2.66, face: 1, pose: t > tKrieg ? 'shock' : 'idle', expr: t > tKrieg ? 'worried' : 'smile', hat: 'scarf' }));
        label(0, -4.85, -2.2, tWK - .2, 'ERSTER WELTKRIEG', .46, '#ffffff');
        if (t > tKrieg - .1) stampText(0, -4.15, -2.15, tKrieg, 'KUPFER FÜR DEN KRIEG', .38, '#ff8a6a'); } },
    // WHY 1: warum so schwer und schnurgerade?
    { s: bw.s, e: tWegen - .05, light: () => ({ night: .5, gold: .35 }), cam: C(bw.s, tWegen, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 }); qmarks(0, -3.75, -2.3, tWeiss + .2, 3, .3);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'point', expr: 'worried' })); person(opa({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM HING ES…', .46, '#ffffff');
        if (t > tSchnur - .1) stampText(0, -4.15, -2.15, tSchnur, 'SO SCHNURGERADE?', .42, '#ffe14d'); } },
    // WHY 2: wegen Blei – Stanniol = Zinn + Blei
    { s: tWegen - .05, e: tEs - .05, light: () => ({ gold: .3 }), cam: C(tWegen, tEs, -10.0, -9.4, 2),
      draw: t => { bgPass({ board: true });
        elemTile(0, -2.7, -2.4, 1.3, 'Pb', 'BLEI', '82', '#b8c0cc', t < tStann - .1 ? gk(tWegen) : 0);
        if (t > tStann - .15) { elemTile(-.85, -2.6, -2.4, .95, 'Sn', 'ZINN', '50', '#d8dce4', gk(tStann)); label(0, -2.5, -2.38, tZinn + .2, '+', .6, '#ffffff'); elemTile(.85, -2.6, -2.4, .95, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tStann + .25)); }
        person(opa({ x: -1.55, z: -2.3, face: 1, pose: 'point', expr: 'grin', h: 1.3 }));
        if (t < tStann - .1) stampText(0, -4.4, -2.15, tWegen, 'WEGEN BLEI!', .55, '#ff8a6a');
        else { label(0, -4.85, -2.2, tStann - .1, 'STANNIOL =', .5, '#ffffff'); if (t > tZinn - .1) label(0, -4.2, -2.2, tZinn, 'ZINN + BLEI', .4, '#ffe14d'); } } },
    // WHY 3: läuft nicht an, Gewicht zieht glatt
    { s: tEs - .05, e: bg.s, light: () => ({ night: .45, gold: .35 }), cam: C(tEs, bg.s, -9.6, -9.0, -2),
      draw: t => { bgPass({ room: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.5, len: 1 + .25 * ramp(t, tGewicht, .5) });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: 'grin' })); person(opa({ x: 1.6, z: -2.62, face: -1, pose: t > tGlatt ? 'cheer' : 'idle', expr: 'grin' }));
        label(0, -4.85, -2.2, tEs - .1, 'LÄUFT NICHT AN', .46, '#ffffff');
        if (t > tGewicht - .1) stampText(0, -4.15, -2.15, tGewicht, 'GEWICHT ZIEHT GLATT', .38, '#ffe14d'); } },
    // GIFT 1: Blei ist giftig – Kinder, Mund
    { s: bg.s, e: tUSA - .4, light: () => ({ night: .45, gold: .3 }), cam: C(bg.s, tUSA - .4, -10.2, -9.4, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.3); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 });
        warnSign(0, -3.4, -2.3, .7, gk(tGiftig));
        person(kid({ x: -1.4, z: -2.6, face: 1, pose: t > tMund ? 'up' : 'hold', item: 'tinsel', tm: 'lead', expr: 'grin' })); person(vlady({ x: 1.6, z: -2.62, face: -1, pose: t > tMund ? 'shock' : 'idle', expr: t > tGiftig ? 'shock' : 'smile' }));
        label(0, -4.85, -2.2, tNur - .1, 'NUR:', .5, '#ffffff');
        if (t > tGiftig - .1) stampText(0, -4.15, -2.15, tGiftig, 'BLEI IST GIFTIG!', .44, '#ff6a5a'); } },
    // GIFT 2: USA 1972 – freiwillig gestoppt
    { s: tUSA - .4, e: br.s, light: () => ({ gold: .2 }), cam: C(tUSA - .4, br.s, -10.4, -9.6, -2),
      draw: t => { const off = t > tFrei; bgPass({ factory: true, off }); const done = ramp(t, tFrei, .5);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: off ? 'point' : 'idle', expr: off ? 'grin' : 'neutral' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: off ? 'cheer' : 'idle', hat: 'fedora', c: '#6a5a4a', seed: 74, expr: 'smile' }));
        if (done > 0) { setLayer(-2.3, 0); X.save(); X.translate(0, -2.0); X.scale(done, done); ell(0, 0, .6, .6); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText('STOP', 0, .1); X.restore(); X.textAlign = 'left'; }
        label(0, -4.85, -2.2, tUSA - .2, 'USA 1972', .56, '#ffffff');
        if (t > tFrei - .1) stampText(0, -4.15, -2.15, tFrei, 'FREIWILLIG GESTOPPT', .4, '#ffe14d'); } },
    // ROTH 1: Deutschland – nie verboten
    { s: br.s, e: tAberR - .05, light: () => ({ gold: .3 }), cam: C(br.s, tAberR, -10.2, -9.6, 2),
      draw: t => { bgPass({ board: true }); deMap(-2.45, -2.25, {});
        person(opa({ x: -1.6, z: -2.4, face: 1, pose: 'cheer', expr: 'grin', h: 1.25 })); person(kid({ x: 1.6, z: -2.4, face: -1, pose: 'idle', expr: 'smile', h: 1.0 }));
        label(0, -4.95, -2.2, br.s, 'IN DEUTSCHLAND:', .44, '#ffffff');
        if (t > tNie - .1) stampText(0, -4.3, -2.15, tNie, 'NIE VERBOTEN', .46, '#ffe14d'); } },
    // ROTH 2: aus der Mode
    { s: tAberR - .05, e: tDie - .05, light: () => ({ gold: .3 }), cam: C(tAberR, tDie, -10.0, -9.4, -2),
      draw: t => { bgPass({ modern: true }); const off = ramp(t, tMode - .2, 1.0); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 * (1 - off) + .02 });
        person(vlady({ x: -1.5, z: -2.62, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: 'neutral', c: '#3a6a8a', hat: 'hair' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tAberR - .1, 'ABER:', .5, '#ffffff');
        if (t > tMode - .1) stampText(0, -4.15, -2.15, tMode, 'AUS DER MODE', .46, '#ff8a6a'); } },
    // ROTH 3: letzte Fabrik in Roth, bis zu 50 Tonnen
    { s: tDie - .05, e: tAm - .05, light: () => ({ gold: .25 }), cam: C(tDie, tAm, -10.4, -9.6, 2),
      draw: t => { bgPass({ factory: true, machine: false }); boxStack(0, -2.45, Math.round(21 * ramp(t, t50 - .4, .8)), 1.0);
        person(worker({ x: -1.45, z: -2.6, face: 1, pose: t > t50 ? 'cheer' : 'idle', expr: 'grin' })); person(worker({ x: 1.55, z: -2.62, face: -1, pose: 'hold', item: 'lbox', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'grin' }));
        label(0, -4.85, -2.2, tRoth - .1, 'LETZTE FABRIK: ROTH', .4, '#ffffff');
        if (t > t50 - .1) stampText(0, -4.15, -2.15, t50, 'BIS 50 TONNEN/JAHR', .4, '#ffe14d'); } },
    // ROTH 4: am Ende ein paar hundert Kilo
    { s: tAm - .05, e: tIm - .05, light: () => ({ gold: .15, night: .25 }), cam: C(tAm, tIm, -10.0, -9.4, -2),
      draw: t => { bgPass({ factory: true, machine: false }); boxStack(0, -2.45, Math.max(1, Math.round(21 * (1 - ramp(t, tAm, tHundert - tAm + .2)))), 1.0);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: 'idle', expr: t > tHundert ? 'worried' : 'neutral' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: 'idle', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'worried' }));
        label(0, -4.85, -2.2, tAm - .1, 'AM ENDE:', .5, '#ffffff');
        if (t > tHundert - .1) stampText(0, -4.15, -2.15, tHundert, 'PAAR HUNDERT KILO', .42, '#ff8a6a'); } },
    // ROTH 5: Dezember 2015 – Schluss
    { s: tIm - .05, e: bhe.s, light: () => ({ night: .7 }), cam: C(tIm, bhe.s, -10.2, -9.2, 2), fx: () => snowfall(60),
      draw: t => { const off = t > tSchluss - .05; bgPass({ factory: true, off }); calPage(0, -2.7, -2.4, .9, '2015', 'DEZEMBER', off ? ramp(t, tSchluss, .5) : 0);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: off ? 'shock' : 'idle', expr: off ? 'shock' : 'worried', hat: 'beanie' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: off ? 'shock' : 'idle', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'worried' }));
        label(0, -4.85, -2.2, tIm - .1, 'DEZEMBER 2015', .5, '#ffffff');
        if (t > tSchluss - .1) stampText(0, -4.15, -2.15, tSchluss, 'SCHLUSS!', .55, '#ff6a5a'); } },
    // HEUTE 1: Plastik mit Alu
    { s: bhe.s, e: tUndH - .05, light: () => ({ night: .35, gold: .25 }), cam: C(bhe.s, tUndH, -10.2, -9.4, -2),
      draw: t => { bgPass({ modern: true }); ltree(0, TZ, 1.15, { mode: 'plastic', amt: 1.3 });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: 'cheer', expr: 'grin', c: '#3a6a8a', hat: 'hair' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, bhe.s, 'HEUTE:', .5, '#ffffff');
        if (t > tPlastik - .1) stampText(0, -4.15, -2.15, tPlastik, 'PLASTIK + ALU', .46, '#7fe0ff'); } },
    // HEUTE 2: altes Bleilametta in den Sondermüll
    { s: tUndH - .05, e: bp.s, light: () => ({ gold: .2 }), cam: C(tUndH, bp.s, -10.2, -9.6, 2),
      draw: t => { bgPass({ street: true }); trashBin(.5, -2.5, 1.0, ramp(t, tSonder - .4, .4));
        const th = ramp(t, tSonder - .3, .5); person(opa({ x: -1.5, z: -2.62, face: 1, pose: th > .5 ? 'point' : 'hold', item: th > .5 ? null : 'lbox', bc: '#6a6a72', expr: 'worried' }));
        if (th > 0 && th < 1) { setLayer(-2.45, 0); const bx = lerp(-1.1, .5, th), by = -1.1 - Math.sin(th * PI) * .9; rect(bx - .17, by - .12, .34, .24); X.fillStyle = col('#6a6a72'); X.fill(); ink(2, PLUM); }
        label(0, -4.85, -2.2, tUndH - .1, 'ALTES BLEILAMETTA?', .42, '#ffffff');
        if (t > tSonder - .1) stampText(0, -4.15, -2.15, tSonder, 'SONDERMÜLL!', .5, '#ffe14d'); } },
    // PAYOFF 1: früher war wirklich mehr Lametta
    { s: bp.s, e: tOpa - .05, light: () => ({ night: .5, gold: .35 }), cam: C(bp.s, tOpa, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, bp.s, 'FRÜHER WAR WIRKLICH…', .42, '#ffffff');
        if (t > tWirk) stampText(0, -4.15, -2.15, tWirk + .3, 'MEHR LAMETTA', .48, '#ffe14d'); } },
    // PAYOFF 2: Opa hatte recht
    { s: tOpa - .05, e: tEr - .05, light: () => ({ night: .5, gold: .4 }), cam: C(tOpa, tEr, -9.8, -9.2, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.45); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -.9, z: -2.6, face: 1, pose: t > tRecht ? 'cheer' : 'idle', expr: 'grin', jump: t > tRecht ? -Math.abs(Math.sin(T * 7)) * .08 : 0 })); person(kid({ x: 1.4, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        sparkle(-.9, -1.9, -2.4, tRecht, .5, 6);
        if (t > tRecht - .1) stampText(0, -4.5, -2.15, tRecht, 'OPA HATTE RECHT!', .46, '#ffe14d'); } },
    // PAYOFF 3: er vermisst eigentlich Blei
    { s: tEr - .05, e: bp.e, light: () => ({ night: .5, gold: .4 }), cam: t => keys(t, [{ t: tEr, x: 0, y: -1.5, z: -9.8, hy: 250, roll: -1 }, { t: tBleiP + .3, x: 0, y: -1.6, z: -9.0, hy: 250, roll: 2 }, { t: bp.e, x: 0, y: -1.6, z: -8.8, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.45); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: t > tBleiP ? 'shock' : 'smile' })); person(kid({ x: 1.4, z: -2.62, face: -1, pose: t > tBleiP ? 'shock' : 'idle', expr: t > tBleiP ? 'shock' : 'smile' }));
        elemTile(.25, -3.2, -2.3, .7, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tBleiP));
        label(0, -4.85, -2.2, tEr - .1, 'ER VERMISST…', .5, '#ffffff');
        if (t > tBleiP - .1) stampText(0, -4.15, -2.15, tBleiP, 'BLEI!', .62, '#ff8a6a'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 2.5; return c; }; }
}
build();
window.render = render;
