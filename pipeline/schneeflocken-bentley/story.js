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
// Snowflake Bentley – der Bauernjunge, der 5000 Schneeflocken fotografierte
// ---------- hats: farmer cap with earflaps, old-man hat, lab hair ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  if (t === 'flap') { X.save(); X.lineWidth = 3.4 / S; X.strokeStyle = PLUM;
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .44 * hw, top + .42 * HH, .11 * hw, .2 * HH, 0, 0, 2 * PI); X.fillStyle = col('#6a4a2e', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .18 * HH, .5 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#7a5636', 0, 0); X.fill(); X.stroke();
    rect(-.52 * hw, top + .1 * HH, 1.04 * hw, .12 * HH); X.fillStyle = col('#c8b89a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .2 * HH, .22 * hw, .05 * HH, 0, 0, 2 * PI); X.fillStyle = col('#6a4a2e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'labhair') { X.save(); X.lineWidth = 3 / S; X.strokeStyle = PLUM;
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    ell(-.1 * hw, top - .08 * HH, .2 * hw, .16 * HH); X.fill(); X.stroke();
    // glasses
    for (const s of [-1, 1]) { ell(.08 * hw + s * .13 * hw, hy, .1 * hw, .08 * hw); X.lineWidth = 2.4 / S; X.stroke(); } X.restore(); return; }
  return _hat2(t, hy, HH, hw, f, lift);
};
const wilson = (o) => Object.assign({ c: '#4a6a8a', hat: 'flap', belt: '#3a2a22', shoe: '#3a2418', seed: 41, h: 1.6, expr: 'smile' }, o);
const oldWilson = (o) => Object.assign({ c: '#5a5a6a', hat: 'flap', belt: '#3a2a22', shoe: '#3a2418', seed: 42, h: 1.72, expr: 'smile', must: '#d8d4d0' }, o);
const mother = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#e9dcc0', shoe: '#2a1e16', seed: 43, h: 1.68 }, o);
const villager = (o) => Object.assign({ c: '#8a6a3a', hat: 'wool', belt: '#2a2a3a', shoe: '#2a1e16', seed: 44 }, o);
const scientist = (o) => Object.assign({ c: '#f2f4f8', hat: 'labhair', belt: null, shoe: '#2a2a3a', seed: 45, h: 1.68 }, o);

// ---------- snowflake (six-fold, seeded) ----------
function flakeArms(seed) { const br = []; const n = 2 + Math.floor(rnd(seed) * 3);
  for (let j = 0; j < n; j++) br.push({ f: .25 + .6 * (j + rnd(seed * 3 + j)) / n, l: .18 + rnd(seed * 7 + j) * .32, a: .75 + rnd(seed * 11 + j) * .5, plate: rnd(seed * 13 + j) > .7 });
  return { br, tip: rnd(seed * 17) > .5, hex: .12 + rnd(seed * 19) * .14 }; }
const FL = {};
function bigFlake(x, y, z, r, seed, rot = 0, k = 1, alpha = 1) {
  if (k <= 0 || r <= 0) return; const A = FL[seed] || (FL[seed] = flakeArms(seed)); setLayer(z, 0);
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(r, r); X.globalAlpha = alpha; X.lineCap = 'round'; X.lineJoin = 'round';
  const path = () => { X.beginPath();
    for (let i = 0; i < 6; i++) { const a = i * PI / 3, ca = Math.cos(a), sa = Math.sin(a), L = clamp(k, 0, 1);
      X.moveTo(0, 0); X.lineTo(ca * L, sa * L);
      for (const b of A.br) { if (k < b.f) continue; const bl = b.l * clamp((k - b.f) / .3, 0, 1), px = ca * b.f, py = sa * b.f;
        for (const s of [-1, 1]) { X.moveTo(px, py); X.lineTo(px + Math.cos(a + s * b.a) * bl, py + Math.sin(a + s * b.a) * bl); } }
      if (A.tip && k > .9) { X.moveTo(ca * .92, sa * .92); X.lineTo(ca * .92 + Math.cos(a + 1) * .1, sa * .92 + Math.sin(a + 1) * .1); X.moveTo(ca * .92, sa * .92); X.lineTo(ca * .92 + Math.cos(a - 1) * .1, sa * .92 + Math.sin(a - 1) * .1); } } };
  path(); X.strokeStyle = PLUM; X.lineWidth = .16; X.stroke();
  path(); X.strokeStyle = '#eaf6ff'; X.lineWidth = .09; X.stroke();
  X.beginPath(); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; X.lineTo(Math.cos(a) * A.hex * Math.min(1, k * 2), Math.sin(a) * A.hex * Math.min(1, k * 2)); } X.closePath();
  X.fillStyle = '#bfe4ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.restore(); }
function bigSnow(n = 26, sp = 1) { // large stylised flakes drifting in screen space
  X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const x = (rnd(i * 3 + 1) * W + Math.sin(T * .6 + i) * 40) % W, y = (rnd(i * 7 + 2) * H + T * (60 + rnd(i) * 60) * sp) % H, r = 10 + rnd(i * 9) * 12;
    X.save(); X.translate(x, y); X.rotate(T * .5 + i); X.beginPath(); for (let a = 0; a < 6; a++) { X.moveTo(0, 0); X.lineTo(Math.cos(a * PI / 3) * r, Math.sin(a * PI / 3) * r); }
    X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 3; X.lineCap = 'round'; X.stroke(); X.restore(); } }
// ---------- props ----------
function thermo(x, y, z, lvl, k = 1, txt = '', hot = false) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  rect(-.1, -1.3, .2, 1.2); X.fillStyle = col('#f4f6fa', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  ell(0, 0, .17, .17); X.fillStyle = hot ? '#e0453a' : '#3a8ae0'; X.fill(); X.stroke();
  rect(-.05, -.12 - lvl * 1.05, .1, lvl * 1.05 + .05); X.fillStyle = hot ? '#e0453a' : '#3a8ae0'; X.fill();
  if (txt) { X.font = '800 .3px Poppins'; X.textAlign = 'left'; X.lineWidth = .07; X.strokeStyle = PLUM; X.strokeText(txt, .22, -.6); X.fillStyle = '#ffffff'; X.fillText(txt, .22, -.6); }
  X.restore(); }
function microscope(x, y, z, s = 1, cam = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-.28, -.08, .56, .08); fillInk(col('#3a3a46'), 3, PLUM);                                     // base
  X.beginPath(); X.moveTo(.12, -.08); X.quadraticCurveTo(.3, -.45, .08, -.78); X.lineWidth = .09; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .055; X.strokeStyle = col('#4a4a58'); X.stroke(); // arm
  rect(-.2, -.36, .4, .04); fillInk(col('#2a2a34'), 2.4, PLUM);                                     // stage
  X.save(); X.translate(-.02, -.62); X.rotate(-.12); rect(-.055, -.32, .11, .5); fillInk(col('#c9a24a'), 2.6, PLUM); rect(-.075, .16, .15, .06); fillInk(col('#a0802a'), 2, PLUM);
  if (cam > 0) { const k = eob(cam); X.scale(k, k); // bellows + box camera on top
    X.beginPath(); for (let i = 0; i < 7; i++) { const yy = -.32 - i * .07; X.moveTo(-.1 - (i % 2) * .03, yy); X.lineTo(.1 + (i % 2) * .03, yy); } X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    X.beginPath(); X.moveTo(-.09, -.32); X.lineTo(-.15, -.8); X.lineTo(.15, -.8); X.lineTo(.09, -.32); X.closePath(); X.fillStyle = col('#3a2a24', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    X.beginPath(); for (let i = 1; i < 7; i++) { const yy = -.32 - i * .07, w = .09 + i * .009; X.moveTo(-w, yy); X.lineTo(w, yy); } X.strokeStyle = col('#5a4434', 0, 0); X.lineWidth = .012; X.stroke();
    rect(-.22, -1.06, .44, .28); X.fillStyle = col('#6a4428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    rect(-.18, -1.02, .36, .04); X.fillStyle = col('#c9a24a', 0, 0); X.fill(); }
  X.restore(); X.restore(); }
function board(x, y, z, w = .7, flakes = 0) { setLayer(z, 0); rect(x - w / 2, y - .05, w, .05); X.fillStyle = col('#141018', 0, 0); X.fill(); ink(2.6, PLUM);
  for (let i = 0; i < flakes; i++) { const fx = x + (rnd(i * 5) - .5) * w * .85; ell(fx, y - .065, .025, .018); X.fillStyle = '#ffffff'; X.fill(); } }
function photoPlate(x, y, z, s, seed, dev = 1, frame = '#f2ead8') { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-.5, -.5, 1, 1); X.fillStyle = col(frame, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.42, -.42, .84, .84); X.fillStyle = `rgb(${lerp(200, 14, dev)},${lerp(200, 12, dev)},${lerp(200, 22, dev)})`; X.fill(); X.restore();
  if (dev > .05) bigFlake(x, y, z, .36 * s, seed, 0, 1, dev); }
function paper(x, y, z, s, k) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-.06);
  rect(-.4, -.5, .8, 1); X.fillStyle = col('#f6f1e4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); for (let i = 0; i < 6 * k; i++) { const a = i * PI / 3; X.moveTo(0, -.05); X.lineTo(Math.cos(a) * .22, -.05 + Math.sin(a) * .22); } X.strokeStyle = '#5a6a8a'; X.lineWidth = .025; X.stroke(); X.restore(); }
function drop(x, y, z, r) { setLayer(z, 0); X.beginPath(); X.moveTo(x, y - r * 1.6); X.quadraticCurveTo(x + r, y - r * .2, x, y + r * .6); X.quadraticCurveTo(x - r, y - r * .2, x, y - r * 1.6); X.closePath(); X.fillStyle = '#7ac0f0'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke(); }
function book(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.65, 1, 1.3); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); rect(-.5, -.65, .1, 1.3); X.fillStyle = col('#1e3a62', 0, 0); X.fill();
  X.restore(); bigFlake(x + .05 * s * k, y - .1 * s * k, z, .3 * s * k, 7); }
function bulbFlash(t0, a = 1) { const u = (T - t0) / .5; if (u < 0 || u > 1) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,255,240,${a * (1 - u) * .85})`; X.fillRect(0, 0, W, H); }
function shed() { // wooden shed interior at night
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2026'); X.fillRect(0, 0, W, H);
  plankWall(8, '#6a4a34', '#553a28'); windowAt(-2.4, -1.5, 8, 1.3, 1.6, NIGHT > .3 ? '#26336a' : '#bcd3ea'); floorBoards('#5a3e2a', '#46301e'); }
function cloudWorld() { // abstract cloud interior: colour bands = temperature/humidity layers
  X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, col('#2a3a78')); g.addColorStop(.5, col('#4a5a9a')); g.addColorStop(1, col('#6a7ab0')); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const y = H * (i + .5) / 9, cx = (rnd(i) * 1.4 - .2) * W + Math.sin(T * .3 + i) * 40; X.fillStyle = `rgba(220,230,255,${.08 + rnd(i * 3) * .08})`;
    for (let j = 0; j < 5; j++) { X.beginPath(); X.ellipse(cx + j * 120 - 240, y + Math.sin(j + i) * 30, 160, 70, 0, 0, 2 * PI); X.fill(); } } }
function lab() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8aa8b8'); X.fill(); rect(-40, -3.6, 80, .1); X.fillStyle = col('#6a8898'); X.fill();
  windowAt(2.6, -1.5, 8, 1.6, 1.8, '#bcd3ea'); floorBoards('#7a8a9a', '#6a7888'); }
function farWorld(o = {}) { if (o.parlor) return parlor(o); if (o.shed) return shed(); if (o.cloud) return cloudWorld(); if (o.lab) return lab(); if (o.street) return street(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bm = B('mom'), bme = B('melt'), bc = B('camera'), bmt = B('method'), bw = B('why'), bb = B('book'), bp = B('payoff');
  const tBauer = w('Bauernjunge'), tSchnee = w('Schneeflocken'), t5000 = w('5000'), tKeine = w('keine'), tAnd = w('anderen'),
    tVer = w('Vermont'), tWil = w('Wilson'), tFuen = w('fünfzehn'), tMut = w('Mutter'), tMik = w('Mikroskop'), tRicht = w('richtet'), tSchnee2 = w('Schnee', bm.s),
    tZeich = w('abzuzeichnen'), tDoch = w('Doch', bme.s), tSchm = w('schmelzen'), tFertig = w('fertig'),
    tBalg = w('Balgenkamera'), tDann = w('Dann', bc.s), t15 = w('15'), t1885 = w('1885'), tGel = w('gelingt'), tFoto = w('Foto', bc.s), tWelt = w('Welt'), tNeun = w('neunzehn'),
    tBrett = w('Brett'), tKaelte = w('Kälte'), tHauch = w('anhauchen'), t46 = w('46'), tLeute = w('Leute'), tSnow = w('Snowflake'),
    tWeisst = w('Weißt'), tJede = w('Jede', bw.s), tSechs = w('sechs'), tAuf = w('Auf', bw.s), tTemp = w('Temperatur'), tFeu = w('Feuchtigkeit'), tDarum = w('Darum'), tArme = w('Arme'),
    t1931 = w('1931'), tBuch = w('Buch'), t2000 = w('2000'), tWenige = w('Wenige'), tLunge = w('Lungenentzündung'), tSturm = w('Schneesturm'),
    t1988 = w('1988'), tForsch = w('Forscherin'), tVerw = w('Verwechseln'), tFast = w('Fast', bp.s), tNicht = w('nicht', bp.s), tRecht = w('recht');
  KICKS = [{ t: t5000, a: 9 }, { t: tKeine, a: 8 }, { t: tMik, a: 8 }, { t: tSchm, a: 11 }, { t: tGel, a: 12 }, { t: tHauch, a: 7 }, { t: tSnow, a: 8 }, { t: tSechs, a: 7 }, { t: tDarum, a: 8 }, { t: t2000, a: 7 }, { t: tSturm, a: 10 }, { t: tFast, a: 11 }, { t: tRecht, a: 12 }];
  TREMORS = [{ a: tSchm - .1, b: tFertig + .3, amp: 2.2 }, { a: tWenige, b: bp.s, amp: 3 }];
  DANGER = [tSchm, tLunge];
  SHOTS = [
    // 0 hook: night, boy with microscope, wall of unique flakes
    { s: 0, e: bm.s, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: 0, x: 0, y: -1.4, z: -9.0, hy: 210, roll: -3 }, { t: t5000, x: .1, y: -1.5, z: -8.0, hy: 205, roll: -4 }, { t: bm.s, x: .1, y: -1.5, z: -7.6, hy: 205, roll: -4.5 }]),
      draw: t => { bgPass({}); snowfall(60);
        table(.95, -2.3, 1.2); microscope(.95, -.82, -2.3, 1.1, 1);
        const n = Math.floor(clamp((t - t5000 + .2) / 1.2, 0, 1) * 9);
        for (let i = 0; i < 9; i++) { const cx = -.8 + (i % 3) * .8, cy = -3.95 + Math.floor(i / 3) * .72; if (i < n || t < t5000 - .2 && i < 2 && t > tSchnee) photoPlate(cx, cy, -2.2, .62, 100 + i * 7, 1); }
        if (t > t5000 - .1) label(0, -2.05, -2.15, t5000, 'ÜBER 5000', .42, '#ffe14d');
        if (t > tKeine - .1) { label(0, -1.65, -2.15, tKeine, 'KEINE GLEICH!', .32, '#ffffff'); }
        person(wilson({ x: -.55, z: -2.6, face: 1, pose: t > tKeine ? 'cheer' : 'hold', expr: t > tKeine ? 'grin' : 'smile' })); bigSnow(10, .6); } },
    // 1a mom gives microscope
    { s: bm.s, e: tRicht - .05, light: () => ({ gold: .5 }), cam: t => keys(t, [{ t: bm.s, x: 0, y: -1.4, z: -12.5, hy: 260, roll: 2 }, { t: tMut, x: .1, y: -1.4, z: -11.0, hy: 255, roll: 3 }, { t: tRicht, x: .1, y: -1.4, z: -10.6, hy: 255, roll: 3.4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a4a', wall2: '#5a4a3c' }); warmGlow(.4);
        if (t > tVer - .1) label(0, -3.7, -2.2, tVer, 'VERMONT, USA', .4, '#ffffff');
        if (t > tFuen - .1) label(0, -3.25, -2.2, tFuen, '15 JAHRE ALT', .3, '#ffe14d');
        table(0, -2.3, 1.0); const k = eob((t - tMik + .1) / .35);
        if (t > tMik - .1) { setLayer(-2.3, 0); X.save(); X.translate(0, -.82); X.scale(k, k); X.translate(0, .82); microscope(0, -.82, -2.3, 1.0, 0); X.restore(); sparkle(0, -1.3, -2.2, tMik, .4, 6); }
        else { rect(-.25, -1.22, .5, .4); setLayer(-2.3, 0); rect(-.25, -1.22, .5, .4); fillInk(col('#c8282e'), 3, PLUM); rect(-.04, -1.22, .08, .4); X.fillStyle = '#ffe14d'; X.fill(); }
        person(mother({ x: -1.05, z: -2.6, face: 1, pose: t > tMut ? 'point' : 'idle', expr: 'smile' }));
        person(wilson({ x: 1.05, z: -2.6, face: -1, h: 1.5, pose: t > tMik ? 'shock' : 'idle', expr: t > tMik ? 'grin' : 'smile' })); } },
    // 1b points it at the snow (outside, flake magnified in bubble)
    { s: tRicht - .05, e: bme.s, light: () => ({ gold: .15 }), cam: t => keys(t, [{ t: tRicht, x: 0, y: -1.5, z: -10.5, hy: 250, roll: -2 }, { t: bme.s, x: .1, y: -1.6, z: -9.4, hy: 245, roll: -3.5 }]),
      draw: t => { bgPass({}); table(.2, -2.3, 1.2); microscope(.2, -.82, -2.3, 1.0, 0); board(.2, -1.2, -2.29, .35, 3);
        person(wilson({ x: -.75, z: -2.6, face: 1, h: 1.5, pose: 'hold2', lean: 12, expr: 'smile' }));
        if (t > tSchnee2 - .3) { const k = eob((t - tSchnee2 + .3) / .4); setLayer(-2.2, 0); ell(.9, -3.25, 1.0 * k, 1.0 * k); X.fillStyle = col('#141826', 0, 0); X.fill(); X.strokeStyle = PLUM; lw(5); X.stroke();
          bigFlake(.9, -3.25, -2.2, .8 * k, 3, T * .1, 1); sparkle(.9, -3.25, -2.15, tSchnee2, .6, 6); }
        snowfall(70); } },
    // 2 melt: tries to draw, flake melts
    { s: bme.s, e: bc.s, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: bme.s, x: 0, y: -1.5, z: -10.0, hy: 250, roll: 2 }, { t: tSchm, x: .1, y: -1.6, z: -8.8, hy: 245, roll: 3.5 }, { t: bc.s, x: .1, y: -1.6, z: -8.5, hy: 245, roll: 4 }]),
      draw: t => { bgPass({}); table(.35, -2.3, 1.5); paper(.05, -1.2, -2.29, .55, ramp(t, tZeich, 1.6));
        const m = ramp(t, tSchm - .2, .9); bigFlake(.45, -3.0, -2.2, .75 * (1 - m * .85), 11, -T * .05, 1, 1 - m * .6);
        if (m > .3) drop(.45, -2.6 + m * .3, -2.2, .18 * m);
        if (t > tSchm) label(.2, -3.95, -2.15, tSchm, 'GESCHMOLZEN!', .36, '#7ac0f0');
        person(wilson({ x: -.95, z: -2.6, face: 1, h: 1.5, pose: t > tSchm ? 'shock' : 'hold2', expr: t > tSchm ? 'shock' : (t > tDoch ? 'worried' : 'smile') })); snowfall(60); } },
    // 3a builds bellows camera (shed, night)
    { s: bc.s, e: tDann - .05, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: bc.s, x: 0, y: -1.5, z: -11.0, hy: 250, roll: -2 }, { t: tDann, x: .2, y: -1.6, z: -9.6, hy: 245, roll: -3.5 }]),
      draw: t => { bgPass({ shed: true }); lamp(-1.6, -2.45, true); lightPool(-1.6, -3.5, -2.4, 2.4, '255,210,140', .5);
        table(.4, -2.3, 1.4); microscope(.4, -.82, -2.3, 1.1, ramp(t, tBalg - .2, .5));
        if (t > tBalg - .1) { label(.4, -3.7, -2.2, tBalg, 'BALGENKAMERA', .36, '#ffe14d'); sparkle(.4, -2.3, -2.2, tBalg, .45, 6); }
        person(wilson({ x: -.7, z: -2.6, face: 1, pose: 'hold2', item: 'hammer', expr: 'smile' })); } },
    // 3b first photo ever: flash, plate develops
    { s: tDann - .05, e: bmt.s, light: () => ({ night: .4 }), cam: t => keys(t, [{ t: tDann, x: 0, y: -1.6, z: -10.5, hy: 250, roll: 2 }, { t: tFoto, x: .1, y: -1.7, z: -9.4, hy: 245, roll: 3 }, { t: bmt.s, x: .1, y: -1.7, z: -9.0, hy: 245, roll: 3.5 }]),
      draw: t => { bgPass({ shed: true }); lamp(-1.7, -2.45, true); lightPool(-1.7, -3.5, -2.4, 2.4, '255,210,140', .4);
        table(-.5, -2.3, 1.2); microscope(-.5, -.82, -2.3, 1.0, 1);
        if (t > t15 - .1) label(0, -4.15, -2.2, t15, '15. JANUAR 1885', .36, '#ffffff');
        if (t > tGel - .2) { const k = eob((t - tGel + .2) / .4); photoPlate(.85, -3.0, -2.2, 1.1 * k, 23, ramp(t, tGel, 1.4)); }
        if (t > tWelt - .1) label(.85, -1.95, -2.15, tWelt, 'ERSTES FOTO!', .3, '#ffe14d');
        if (t > tNeun - .1) bubbleText(-1.1, -2.65, -2.2, tNeun, 'MIT 19!', .45, '#fff6c8');
        person(wilson({ x: -1.15, z: -2.6, face: 1, pose: t > tGel ? 'cheer' : 'hold', expr: t > tGel ? 'grin' : 'worried' }));
        if (t > tGel) sparkle(.85, -3.0, -2.15, tGel + .3, .7, 8); bulbFlash(tGel); } },
    // 4a method: black board outside, cold, don't breathe
    { s: bmt.s, e: tLeute - .05, light: () => ({ gold: .05 }), cam: t => keys(t, [{ t: bmt.s, x: 0, y: -1.5, z: -11.0, hy: 255, roll: -2 }, { t: tHauch, x: .1, y: -1.6, z: -9.6, hy: 250, roll: -3.5 }, { t: tLeute, x: .1, y: -1.6, z: -9.3, hy: 250, roll: -4 }]),
      draw: t => { bgPass({});
        person(wilson({ x: -.2, z: -2.6, face: 1, h: 1.7, pose: 'hold2', expr: t > tHauch - .2 ? 'neutral' : 'smile' })); board(.35, -1.05, -2.5, .8, Math.floor(clamp((t - tBrett) * 4, 0, 9)));
        if (t > tBrett - .1) label(0, -3.9, -2.2, tBrett, '① SCHWARZES BRETT', .24, '#ffffff');
        if (t > tKaelte - .1) { label(0, -3.55, -2.2, tKaelte, '② EISKALT', .24, '#bfe8ff'); thermo(1.05, -.4, -2.2, .12, eob((t - tKaelte + .1) / .3), '−15°'); }
        if (t > tHauch - .1) { label(0, -3.2, -2.2, tHauch, '③ NICHT ANHAUCHEN!', .24, '#ffe14d'); bubbleText(.6, -2.55, -2.2, tHauch, 'PSST!', .4, '#ffffff'); }
        if (t > t46 - .1) label(0, -4.35, -2.2, t46, '46 JAHRE LANG', .4, '#ffe14d');
        snowfall(90); } },
    // 4b nickname
    { s: tLeute - .05, e: bw.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tLeute, x: 0, y: -1.4, z: -12.5, hy: 260, roll: 2 }, { t: bw.s, x: .1, y: -1.4, z: -11.2, hy: 260, roll: 3.4 }]),
      draw: t => { bgPass({}); snowfall(50);
        crowdPerson([villager({ x: -1.4, z: -2.7, face: 1, pose: 'point', expr: 'grin' }), villager({ x: 1.45, z: -2.7, face: -1, c: '#5a7a4a', hat: 'beanie', seed: 46, pose: 'point', expr: 'grin' })]);
        person(oldWilson({ x: 0, z: -2.5, face: 1, h: 1.7, must: null, pose: 'wave', expr: 'grin' }));
        if (t > tSnow - .1) { bubbleText(0, -3.0, -2.2, tSnow, 'SNOWFLAKE BENTLEY', .46, '#ffffff'); sparkle(0, -3.0, -2.15, tSnow, .7, 7); } bigSnow(8, .5); } },
    // 5a why: crystal with six corners
    { s: bw.s, e: tAuf - .05, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.6, z: -9.5, hy: 220, roll: 2 }, { t: tAuf, x: 0, y: -1.6, z: -8.6, hy: 220, roll: 3.3 }]),
      draw: t => { bgPass({ cloud: true }); qmarks(0, -3.9, -2.2, tWeisst, 3, .45);
        const k = t > tJede - .2 ? .14 + ramp(t, tSechs - .3, 1.4) * .5 : 0;
        if (t > tJede - .2) { bigFlake(0, -2.4, -2.2, 1.1, 5, T * .2, k * 1.0); sparkle(0, -2.4, -2.15, tSechs, .5, 6); }
        if (t > tSechs - .1) label(0, -1.05, -2.15, tSechs, '6 ECKEN', .38, '#ffe14d');
        if (t > tJede - .1) label(0, -.7, -2.15, tJede, 'WINZIGER EISKRISTALL', .22, '#ffffff'); bigSnow(10, .4); } },
    // 5b why: falling path through layers, arms grow differently
    { s: tAuf - .05, e: bb.s, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: tAuf, x: 0, y: -1.6, z: -9.5, hy: 220, roll: -2 }, { t: tDarum, x: 0, y: -1.6, z: -8.8, hy: 220, roll: -3 }, { t: bb.s, x: 0, y: -1.6, z: -8.5, hy: 220, roll: -3.4 }]),
      draw: t => { bgPass({ cloud: true });
        const pre = t < tDarum - .1;
        if (pre) { const u = ramp(t, tAuf, tDarum - tAuf); for (const [px, sd, ph] of [[-.85, 31, 0], [.85, 32, 1.3]]) {
            const x = px + Math.sin(u * 9 + ph) * .22, y = -4.2 + u * 2.6; bigFlake(x, y, -2.2, .55, sd, T * .4 + ph, .15 + u * .85); }
          thermo(1.35, -.5, -2.2, .2 + .35 * (.5 + .5 * Math.sin(T * 3)), 1, t > tTemp ? 'TEMP.' : '');
          if (t > tFeu - .1) label(-1.25, -.5, -2.15, tFeu, 'FEUCHTE', .24, '#bfe8ff'); }
        else { bigFlake(-.72, -3.0, -2.2, .7, 31, T * .1, 1); bigFlake(.72, -3.0, -2.2, .7, 32, -T * .1, 1); label(0, -2.85, -2.15, tDarum, '≠', .9, '#ffe14d');
          if (t > tArme - .1) label(0, -1.85, -2.15, tArme, 'JEDE FLOCKE EINZIGARTIG', .24, '#ffffff'); sparkle(0, -3.0, -2.1, tDarum, .7, 7); } } },
    // 6a book 1931
    { s: bb.s, e: tWenige - .05, light: () => ({ gold: .5 }), cam: t => keys(t, [{ t: bb.s, x: 0, y: -1.4, z: -11.5, hy: 255, roll: 2 }, { t: t2000, x: .1, y: -1.5, z: -10.3, hy: 250, roll: 3 }, { t: tWenige, x: .1, y: -1.5, z: -10.0, hy: 250, roll: 3.4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#5a5a6e', wall2: '#4c4c60' }); warmGlow(.35);
        const n = Math.floor(clamp((t - t2000 + .3) / 1.0, 0, 1) * 8);
        for (let i = 0; i < 8; i++) if (i < n) photoPlate(-1.35 + (i % 4) * .9, -3.95 + Math.floor(i / 5) * .85, -2.25, .7, 200 + i * 3, 1);
        if (t > t1931 - .1) label(1.0, -2.55, -2.15, t1931, '1931', .45, '#ffe14d');
        book(.95, -1.65, -2.2, .7, eob((t - tBuch + .2) / .35) || 0);
        if (t > t2000 - .1) label(0, -2.25, -2.15, t2000, 'ÜBER 2000 FOTOS', .3, '#ffffff');
        person(oldWilson({ x: -.5, z: -2.6, face: 1, pose: t > tBuch ? 'cheer' : 'hold', expr: 'grin' })); } },
    // 6b blizzard
    { s: tWenige - .05, e: bp.s, light: () => ({ night: .78 }), cam: t => keys(t, [{ t: tWenige, x: 0, y: -1.4, z: -12.0, hy: 255, roll: -2 }, { t: bp.s, x: .1, y: -1.5, z: -10.2, hy: 250, roll: -4 }]),
      draw: t => { bgPass({});
        const px = lerp(1.4, -.3, ramp(t, tWenige, bp.s - tWenige));
        person(oldWilson({ x: px, z: -2.6, face: -1, lean: 14, walk: t * 6, expr: 'worried' }));
        if (t > tLunge - .1) label(0, -3.7, -2.2, tLunge, 'DEZEMBER 1931', .38, '#ffffff');
        snowfall(220); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = 'rgba(220,230,250,.12)'; X.fillRect(0, 0, W, H); bigSnow(30, 2.2); } },
    // 7a 1988: researcher compares two nearly identical crystals
    { s: bp.s, e: tFast - .05, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.5, z: -11.0, hy: 250, roll: 2 }, { t: tVerw, x: .1, y: -1.6, z: -9.6, hy: 245, roll: 3.4 }, { t: tFast, x: .1, y: -1.6, z: -9.4, hy: 245, roll: 3.6 }]),
      draw: t => { bgPass({ lab: true });
        if (t > t1988 - .1) label(0, -4.3, -2.2, t1988, '1988', .5, '#ffe14d');
        if (t > tForsch - .3) { const k = eob((t - tForsch + .3) / .4); photoPlate(-.62, -3.1, -2.2, 1.05 * k, 77, 1, '#e8eef4'); photoPlate(.62, -3.1, -2.2, 1.05 * k, 77, 1, '#e8eef4'); }
        if (t > tVerw - .1) { label(0, -2.95, -2.15, tVerw, '=?', .55, '#ffffff'); qmarks(0, -3.85, -2.2, tVerw, 3, .35); }
        table(.3, -2.3, 1.4); microscope(.3, -.82, -2.3, .9, 0);
        person(scientist({ x: -1.0, z: -2.6, face: 1, pose: t > tVerw ? 'shock' : 'point', expr: t > tVerw ? 'shock' : 'smile' })); } },
    // 7b "Fast" – nearly identical is not identical; Bentley was right
    { s: tFast - .05, e: bp.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tFast, x: 0, y: -1.5, z: -11.0, hy: 250, roll: -2 }, { t: tRecht, x: 0, y: -1.5, z: -9.8, hy: 250, roll: -3.5 }, { t: bp.e, x: 0, y: -1.5, z: -9.5, hy: 250, roll: -4 }]),
      draw: t => { bgPass({ lab: true });
        photoPlate(-.62, -3.1, -2.2, 1.05, 77, 1, '#e8eef4'); photoPlate(.62, -3.1, -2.2, 1.05, 78, 1, '#e8eef4');
        label(0, -2.95, -2.15, tFast, '≈', .6, '#ffe14d'); label(0, -4.0, -2.2, tFast, 'FAST!', .42, '#ffffff');
        if (t > tNicht - .1) label(0, -2.3, -2.15, tNicht, 'FAST GLEICH ≠ GLEICH', .26, '#ffe14d');
        if (t > tRecht - .2) { person(oldWilson({ x: 1.0, z: -2.6, face: -1, pose: 'cheer', expr: 'grin', y: (1 - eob((t - tRecht + .2) / .35)) * 2.5 })); bubbleText(.35, -1.95, -2.2, tRecht, 'HAB ICH DOCH GESAGT!', .3, '#fff6c8'); sparkle(1.0, -1.6, -2.15, tRecht, .6, 7); }
        person(scientist({ x: -1.05, z: -2.6, face: 1, pose: t > tRecht ? 'wave' : 'idle', expr: t > tRecht ? 'grin' : 'neutral' })); bigSnow(8, .4); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
