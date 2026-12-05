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
// Wien wollte den Krampus rauswerfen (Flugblatt 1953) – heute ist er Kult bis Amerika
// ---------- hats / items ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'krampus') { // shaggy fur mane, curved horns, glowing eyes, long tongue
    const fur = col('#3a2418', 0, 0), fur2 = col('#5a3a26', 0, 0);
    // mane tufts around the head outline (top + sides)
    for (let i = 0; i < 15; i++) { const a = PI * (.78 + i * (1.44 / 14)), rx = .56 * hw, ry = .56 * HH;
      const x = Math.cos(a) * rx, y = hy + Math.sin(a) * ry; X.beginPath(); X.moveTo(x - .1 * hw, y); X.lineTo(x + Math.cos(a) * .22 * hw, y + Math.sin(a) * .2 * HH); X.lineTo(x + .1 * hw, y); X.closePath();
      X.fillStyle = i % 2 ? fur : fur2; X.fill(); X.stroke(); }
    X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .2 * HH, 0, PI, 2 * PI); X.fillStyle = fur; X.fill(); X.stroke();
    // horns (tapered segments along a curve)
    for (const s of [-1, 1]) {
      const P = u => { const a = 1 - u; return [a * a * s * .26 * hw + 2 * a * u * s * .78 * hw + u * u * s * .5 * hw, a * a * (top + .08 * HH) + 2 * a * u * (top - .05 * HH) + u * u * (top - .78 * HH)]; };
      for (const pass of [0, 1]) { for (let k = 0; k < 8; k++) { const [x0, y0] = P(k / 8), [x1, y1] = P((k + 1) / 8); X.beginPath(); X.moveTo(x0, y0); X.lineTo(x1, y1);
        const wdt = (.16 - k * .017) * hw; X.lineCap = 'round'; X.lineWidth = pass ? wdt : wdt + 5 / S; X.strokeStyle = pass ? col(k % 2 ? '#e8dcc0' : '#d6c6a2', 0, 0) : PLUM; X.stroke(); } }
    }
    // glowing eyes over the drawn ones
    for (const s2 of [-1, 1]) { const cx = .08 * hw + s2 * .13 * hw; ell(cx, hy, .07 * hw, .075 * hw); X.fillStyle = '#ffd23a'; X.fill(); X.lineWidth = 2.4 / S; X.strokeStyle = PLUM; X.stroke(); ell(cx + .015 * hw, hy, .025 * hw, .045 * hw); X.fillStyle = '#c8202a'; X.fill(); }
    // angry brows
    for (const s2 of [-1, 1]) { const cx = .08 * hw + s2 * .13 * hw; X.beginPath(); X.moveTo(cx - s2 * .1 * hw, hy - .2 * HH); X.lineTo(cx + s2 * .1 * hw, hy - .11 * HH); X.lineWidth = .06 * hw; X.strokeStyle = PLUM; X.stroke(); }
    // long tongue
    const mx = .072 * hw, my = hy + .24 * HH, wg = Math.sin(T * 5) * .05 * hw;
    X.beginPath(); X.moveTo(mx - .06 * hw, my); X.quadraticCurveTo(mx - .1 * hw + wg, my + .4 * HH, mx + .02 * hw + wg, my + .62 * HH); X.quadraticCurveTo(mx + .12 * hw + wg, my + .38 * HH, mx + .07 * hw, my); X.closePath();
    X.fillStyle = col('#e0384a', 0, 0); X.fill(); X.lineWidth = 2.6 / S; X.strokeStyle = PLUM; X.stroke();
    X.restore(); return; }
  if (t === 'mitre') { // bishop mitre + white beard
    X.beginPath(); X.moveTo(-.42 * hw, top + .12 * HH); X.lineTo(-.36 * hw, top - .5 * HH); X.quadraticCurveTo(-.15 * hw, top - .82 * HH, 0, top - .95 * HH); X.quadraticCurveTo(.15 * hw, top - .82 * HH, .36 * hw, top - .5 * HH); X.lineTo(.42 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#d8282e', 0, 0); X.fill(); X.stroke();
    rect(-.42 * hw, top + .0 * HH, .84 * hw, .12 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke();
    rect(-.04 * hw, top - .7 * HH, .08 * hw, .6 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill(); rect(-.16 * hw, top - .5 * HH, .32 * hw, .08 * HH); X.fill();
    // beard
    X.beginPath(); X.moveTo(-.46 * hw, hy - .05 * HH); X.quadraticCurveTo(-.5 * hw, hy + .75 * HH, .07 * hw, hy + .95 * HH); X.quadraticCurveTo(.6 * hw, hy + .75 * HH, .5 * hw, hy - .05 * HH);
    X.quadraticCurveTo(.3 * hw, hy + .45 * HH, .07 * hw, hy + .42 * HH); X.quadraticCurveTo(-.2 * hw, hy + .45 * HH, -.46 * hw, hy - .05 * HH); X.closePath(); X.fillStyle = col('#f6f4f0', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.07 * hw, hy + .2 * HH, .2 * hw, .07 * HH, 0, 0, 2 * PI); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'chef') { // 1950s official: side-parted dark hair + round glasses
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#2e2a2a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.2 * hw, top + .02 * HH); X.quadraticCurveTo(.1 * hw, top - .08 * HH, .45 * hw, top + .12 * HH); X.strokeStyle = col('#5a5050', 0, 0); X.lineWidth = .03 * hw; X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.arc(.08 * hw + s * .13 * hw, hy, .1 * hw, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.beginPath(); X.moveTo(.03 * hw, hy); X.lineTo(.13 * hw, hy); X.stroke();
    X.restore(); return; }
  if (t === 'party') { const cc = ['#ff5a8a', '#3ac0ff', '#ffd23a', '#7ae05a'][Math.abs(Math.round(hw * 1000)) % 4];
    X.beginPath(); X.moveTo(-.3 * hw, top + .1 * HH); X.lineTo(.05 * hw, top - .75 * HH); X.lineTo(.36 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col(cc, 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .78 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'rute') { // birch bundle (right) + chain with bell (left)
    for (let i = 0; i < 7; i++) { const a = -.35 + i * .1 + Math.sin(T * 6) * .04; X.beginPath(); X.moveTo(r[0], r[1] + .06); X.quadraticCurveTo(r[0] + Math.sin(a) * .3, r[1] - .3, r[0] + Math.sin(a) * .55, r[1] - .62 - (i % 3) * .05);
      X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke(); X.strokeStyle = col(i % 2 ? '#8a6a4a' : '#b89a6a', 0, 0); X.lineWidth = .022; X.stroke(); }
    rect(r[0] - .05, r[1] - .06, .1, .12); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.lineWidth = 2.4 / S; X.strokeStyle = PLUM; X.stroke();
    const sw = Math.sin(T * 4) * .08; for (let i = 0; i < 9; i++) { const u = i / 8, cx = l[0] + sw * u * u + .05 * Math.sin(u * PI), cy = l[1] + u * .7;
      ell(cx, cy, .035, .05, i % 2 ? 0 : PI / 2); X.strokeStyle = PLUM; X.lineWidth = .028; X.stroke(); X.strokeStyle = col('#9aa0ad', 0, 0); X.lineWidth = .014; X.stroke(); }
    const bx = l[0] + sw, by = l[1] + .82; X.beginPath(); X.moveTo(bx - .06, by - .1); X.quadraticCurveTo(bx - .08, by + .04, bx - .13, by + .1); X.lineTo(bx + .13, by + .1); X.quadraticCurveTo(bx + .08, by + .04, bx + .06, by - .1); X.closePath();
    X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.lineWidth = 2.4 / S; X.strokeStyle = PLUM; X.stroke(); return; }
  if (t === 'crozier') { X.beginPath(); X.moveTo(r[0], r[1] + .9); X.lineTo(r[0], r[1] - 1.0); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#f0c030', 0, 0); X.lineWidth = .04; X.stroke();
    X.beginPath(); X.arc(r[0] - .12, r[1] - 1.0, .12, 0, PI * 1.6, true); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#f0c030', 0, 0); X.lineWidth = .04; X.stroke(); return; }
  if (t === 'flyer') { X.save(); X.translate(r[0] + .05, r[1] - .2); X.rotate(.08); rect(-.16, -.22, .32, .42); X.fillStyle = col('#f6f2e2', 0, 0); X.fill(); X.lineWidth = 2.4 / S; X.strokeStyle = PLUM; X.stroke();
    for (let i = 0; i < 5; i++) { rect(-.11, -.15 + i * .07, i === 0 ? .22 : .17, .025); X.fillStyle = i === 0 ? '#c8282e' : '#6a6060'; X.fill(); } X.restore(); return; }
  if (t === 'gift') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .12; rect(cx - .2, cy - .18, .4, .34); X.fillStyle = col('#3a8ad0', 0, 0); X.fill(); X.lineWidth = 2.6 / S; X.strokeStyle = PLUM; X.stroke();
    rect(cx - .03, cy - .18, .06, .34); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); ell(cx - .07, cy - .22, .07, .045); ell(cx + .07, cy - .22, .07, .045); X.fill(); X.stroke(); return; }
  if (t === 'torch') { X.beginPath(); X.moveTo(r[0] - .05, r[1] + .35); X.lineTo(r[0] + .12, r[1] - .75); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .045; X.stroke();
    const fl = 1 + Math.sin(T * 17 + r[0] * 9) * .12; X.beginPath(); X.ellipse(r[0] + .13, r[1] - .9, .1, .2 * fl, 0, 0, 2 * PI); X.fillStyle = '#ff8a2a'; X.fill(); X.beginPath(); X.ellipse(r[0] + .13, r[1] - .86, .05, .11 * fl, 0, 0, 2 * PI); X.fillStyle = '#ffe14d'; X.fill(); return; }
  if (t === 'card') { X.save(); X.translate(r[0] + .1, r[1] - .15); X.rotate(-.12); rect(-.2, -.14, .4, .28); X.fillStyle = col('#f2e2b8', 0, 0); X.fill(); X.lineWidth = 2.4 / S; X.strokeStyle = PLUM; X.stroke();
    rect(-.16, -.1, .32, .2); X.fillStyle = col('#c8382e', 0, 0); X.fill(); ell(0, 0, .05, .06); X.fillStyle = '#2a1a14'; X.fill(); X.restore(); return; }
  if (t === 'sign') { const cx = (l[0] + r[0]) / 2; X.beginPath(); X.moveTo(cx, l[1] + .1); X.lineTo(cx, l[1] - 1.0); X.strokeStyle = col('#6a4a2a', 0, 0); X.lineWidth = .06; X.stroke();
    X.save(); X.translate(cx, l[1] - 1.25); X.scale(p.face || 1, 1); rect(-.48, -.3, .96, .55); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.lineWidth = 3 / S; X.strokeStyle = PLUM; X.stroke();
    X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(p.signTxt || 'BOYKOTT', 0, .05); X.textAlign = 'left'; X.restore(); return; }
  return _item(t, hands, h, p);
};
const krampus = (o) => Object.assign({ c: '#4a2e1e', hat: 'krampus', skin: '#9a4a3a', belt: '#2a1a12', shoe: '#1e1410', seed: 66, h: 1.86, expr: 'grin', item: 'rute', pose: 'hold' }, o);
const nikolaus = (o) => Object.assign({ c: '#c8282e', hat: 'mitre', belt: '#f0c030', shoe: '#2a1e16', seed: 67, h: 1.82, expr: 'smile', item: 'crozier', pose: 'hold', must: false }, o);
const chef = (o) => Object.assign({ c: '#4a505e', hat: 'chef', belt: null, shoe: '#1e1a20', seed: 68, h: 1.76, expr: 'neutral' }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.2, c: '#c8382e', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'smile' }, o);
const kid2 = (o) => kid(Object.assign({ c: '#3a7ac8', hat: 'hair', seed: 31 }, o));
const villager = (o) => Object.assign({ c: '#6a5a3a', hat: 'wool', belt: '#2a2a3a', shoe: '#2a1e16', seed: 57, h: 1.7, expr: 'grin' }, o);
const yank = (o) => Object.assign({ c: '#3a6a4a', hat: 'cap', belt: null, shoe: '#2a2a32', seed: 70, h: 1.76, expr: 'grin' }, o);
const partyP = (o) => Object.assign({ c: '#7a3ad0', hat: 'party', belt: null, shoe: '#2a2a32', seed: 72, h: 1.7, expr: 'grin' }, o);

// ---------- props ----------
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.1); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function parchment(x, y, z, w, h, k = 1, rot = -.03, c = '#f6efdc') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-w / 2, -h / 2, w, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-w / 2 + .08, -h / 2 + .08, w - .16, h - .16); X.strokeStyle = 'rgba(140,100,60,.5)'; X.lineWidth = .02; X.stroke(); X.restore(); }
function txt(x, y, z, s, t, c = '#3a2a22', a = 'center') { setLayer(z, 0); X.font = `800 ${s}px Poppins`; X.textAlign = a; X.fillStyle = c; X.fillText(t, x, y); X.textAlign = 'left'; }
function arrow(x0, y0, x1, y1, z, k = 1) { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0);
  X.beginPath(); X.moveTo(x0, y0); X.lineTo(xe, ye); X.moveTo(xe - Math.cos(a - .5) * .16, ye - Math.sin(a - .5) * .16); X.lineTo(xe, ye); X.lineTo(xe - Math.cos(a + .5) * .16, ye - Math.sin(a + .5) * .16);
  X.strokeStyle = PLUM; X.lineWidth = .09; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .045; X.stroke(); }
function torchPost(x, z, s = 1) { setLayer(z, 0); rect(x - .05 * s, -2.2 * s, .1 * s, 2.2 * s); fillInk(col('#4a3222'), 2.4, PLUM);
  const fl = 1 + Math.sin(T * 15 + x * 5) * .12; X.beginPath(); X.ellipse(x, -2.42 * s, .16 * s, .3 * s * fl, 0, 0, 2 * PI); X.fillStyle = '#ff7a2a'; X.fill(); X.beginPath(); X.ellipse(x, -2.36 * s, .08 * s, .16 * s * fl, 0, 0, 2 * PI); X.fillStyle = '#ffe14d'; X.fill();
  lightPool(x, -2.3 * s, z, 2.2 * s, '255,150,60', .55); }
const _setLayer = setLayer;
setLayer = function (z, fog) { if (CARDM) { X.setTransform(CARDM); FOG = 0; return; } return _setLayer(z, fog); };
let CARDM = null;
function postcard2(x, y, z, s, k = 1, rot = 0, v = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k);
  rect(-1, -.66, 2, 1.32); X.fillStyle = col('#f2e2b8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  rect(-.9, -.56, 1.8, 1.12); X.fillStyle = col(['#c8382e', '#2a5a3a', '#3a3a6a', '#7a4a2a'][v % 4], 0, 0); X.fill(); X.strokeStyle = '#f0c030'; X.lineWidth = .03; X.stroke();
  // snow dots
  for (let i = 0; i < 14; i++) { ell(-.85 + rnd(i * 3 + v) * 1.7, -.5 + rnd(i * 7 + v) * 1.0, .02, .02); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); }
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText('GRUSS VOM KRAMPUS!', 0, -.4); X.fillStyle = '#ffe14d'; X.fillText('GRUSS VOM KRAMPUS!', 0, -.4); X.textAlign = 'left';
  const M = X.getTransform(); X.restore();
  CARDM = M; const keepS = S; S = S * s * k; X.save();
  person(krampus({ x: v % 2 ? .38 : -.3, y: .52, z: 0, face: v % 2 ? -1 : 1, h: .6, pose: 'up', item: null }));
  if (v % 2 === 0) person(kid({ x: .45, y: .52, z: 0, face: -1, h: .46, pose: 'shock', expr: 'shock' }));
  X.restore(); S = keepS; CARDM = null; }
function newspaper(x, y, z, s, k, rot, lines) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k);
  rect(-1, -1.3, 2, 2.6); X.fillStyle = col('#eeeadf', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2424'; X.fillText('DIE ZEITUNG · 1953', 0, -1.05); rect(-.9, -.98, 1.8, .025); X.fill();
  lines.forEach((l, i) => { X.font = `800 ${.3}px Poppins`; X.fillStyle = '#b82028'; X.fillText(l, 0, -.6 + i * .38); });
  for (let i = 0; i < 9; i++) { rect(-.88, .35 + i * .1, i % 3 === 2 ? 1.2 : 1.76, .035); X.fillStyle = 'rgba(60,50,50,.5)'; X.fill(); }
  X.restore(); X.textAlign = 'left'; }
function claw(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, .2, .42, .36); X.fillStyle = col('#4a2e1e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  for (let i = 0; i < 4; i++) { const bx = -.3 + i * .2; X.beginPath(); X.moveTo(bx - .07, -.02); X.quadraticCurveTo(bx - .05, -.5, bx + .12, -.72 - (i === 1 || i === 2 ? .12 : 0)); X.quadraticCurveTo(bx + .02, -.4, bx + .07, -.02); X.closePath();
    X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.stroke(); }
  X.restore(); }
function gift(x, z, s = 1) { setLayer(z, 0); rect(x - .25 * s, -.46 * s, .5 * s, .46 * s); fillInk(col('#3a8ad0', 0, 0), 2.6, PLUM); rect(x - .04 * s, -.46 * s, .08 * s, .46 * s); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); }
function lightsString(z, y0, x0, x1) { setLayer(z, 0); X.beginPath(); for (let x = x0; x <= x1; x += .1) X.lineTo(x, y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .15); X.strokeStyle = '#2a2230'; X.lineWidth = .025; X.stroke();
  for (let i = 0; x0 + i * .45 <= x1; i++) { const x = x0 + i * .45, yy = y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .15 + .06, on = .6 + .4 * Math.sin(T * 5 + i);
    ell(x, yy, .055, .055); X.fillStyle = ['#ffd24a', '#ff5a7a', '#5ad0ff', '#8aff7a'][i % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1; lightPool(x, yy, z, .3, '255,210,140', .3 * on); setLayer(z, 0); } }
function marquee(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-1.1, -.42, 2.2, .84); X.fillStyle = col('#2a1a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  for (let i = 0; i < 22; i++) { const a = i / 22; const px = a < .5 ? -1.0 + a * 4 : 1.0 - (a - .5) * 4; ell(px, i % 2 ? -.34 : .34, .04, .04); X.fillStyle = (Math.floor(T * 6) + i) % 2 ? '#ffe14d' : '#ff8a3a'; X.fill(); }
  X.font = '800 .34px Poppins'; X.textAlign = 'center'; X.lineWidth = .08; X.strokeStyle = PLUM; X.strokeText('KINO', 0, .12); X.fillStyle = '#ff5a8a'; X.fillText('KINO', 0, .12); X.restore(); X.textAlign = 'left'; }
function cardRain(t0, z, n = 14) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.2; if (dd < 0) continue; const y = -5.4 + dd * 2.2 + rnd(i) * .6; if (y > -.3) continue;
    postcard2((rnd(i * 3) - .5) * 3.4 + Math.sin(dd * 2 + i) * .3, y, z - rnd(i * 7) * .2, .32, 1, Math.sin(dd * 3 + i) * .5, i); } }
function bigFlyer(x, y, z, s, k, rot = -.03) { if (k <= 0) return; parchment(x, y, z, 2.6 * s, 3.2 * s, k, rot, '#f8f4e6');
  setLayer(z - .01, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k * s, k * s);
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2424'; X.fillText('KRAMPUS', 0, -1.0); X.fillText('IST EIN', 0, -.6); X.fillStyle = '#c8282e'; X.font = '800 .38px Poppins'; X.fillText('BÖSER MANN', 0, -.12);
  for (let i = 0; i < 6; i++) { rect(-1.0, .2 + i * .14, i % 3 === 2 ? .8 : 2.0, .045); X.fillStyle = 'rgba(60,50,50,.45)'; X.fill(); }
  X.restore(); X.textAlign = 'left'; }

// ---------- worlds ----------
function room(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a5a4a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#7a4c3e'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? -2.8, -1.4, 8, 1.4, 1.9, NIGHT > .3 ? '#24306a' : '#bcd3ea');
  if (NIGHT > .3) { setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? -2.8) - .6 + rnd(i * 3) * 1.2, -3.3 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); } }
  if (o.frames) { setLayer(8, 0); for (const fx of [1.6, 3.4]) { rect(fx - .4, -3.4, .8, 1.0); fillInk(col('#c9a24a'), 2.6, PLUM); rect(fx - .3, -3.3, .6, .8); X.fillStyle = col('#6a7a5a'); X.fill(); } }
  floorBoards(o.floor || '#7a5034', o.floor2 || '#5a3a24');
}
function office() { room({ wall: '#7a8a7a', wall2: '#6a7a6a', wx: 2.8, floor: '#6a4a30', floor2: '#4e3420' });
  setLayer(8, 0); for (let i = 0; i < 3; i++) { rect(-4.6, -3.8 + i * .9, 2.6, .08); fillInk(col('#6a4a2a'), 2, PLUM); for (let j = 0; j < 10; j++) { rect(-4.5 + j * .25, -3.8 + i * .9 - .6 + rnd(i * 9 + j) * .15, .18, .6 - rnd(i * 9 + j) * .15); X.fillStyle = col(['#8a3a3a', '#3a5a8a', '#4a7a4a', '#a08040'][j % 4]); X.fill(); ink(1.6, PLUM); } }
  setLayer(8, 0); rect(-.6, -3.9, 1.2, .8); fillInk(col('#e8e0c8'), 2.4, PLUM); X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2a22'); X.fillText('KINDERGÄRTEN', 0, -3.55); X.fillText('WIEN', 0, -3.32); X.textAlign = 'left'; }
function attic() { room({ wall: '#6a5a4a', wall2: '#5a4a3c', wx: 3.0, floor: '#7a5a3a', floor2: '#5a4028' });
  setLayer(8, 0); X.beginPath(); X.moveTo(-40, -6); X.lineTo(0, -16); X.lineTo(40, -6); X.strokeStyle = col('#4a3424'); lw(10); X.stroke(); }
function stageW() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e1420'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#3a2430'); X.fill();
  // stage boards
  setLayer(4, 0); rect(-6, -.0, 12, 1); X.fillStyle = col('#7a5234'); X.fill();
  floorBoards('#6a4630', '#523522');
  // curtains
  setLayer(-1.0, 0); for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * 3.6, -6); X.lineTo(s * 1.9, -6); X.quadraticCurveTo(s * 2.0, -3, s * 2.35, -.0); X.lineTo(s * 3.6, 0); X.closePath(); X.fillStyle = col('#a82030'); X.fill(); ink(3, PLUM);
    for (let i = 1; i < 4; i++) { X.beginPath(); X.moveTo(s * (1.95 + i * .4), -6); X.quadraticCurveTo(s * (2.05 + i * .38), -3, s * (2.4 + i * .32), 0); X.strokeStyle = col('#7a1424'); lw(4); X.stroke(); } }
  rect(-3.6, -6, 7.2, .9); X.fillStyle = col('#b82838'); X.fill(); ink(3, PLUM);
}
function alpine(o = {}) { village(); }
function usaStreet() { sky(); ridge(1800, '#3a3a6a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#3a3a4e');
  const cols = ['#8a4a6a', '#4a6a8a', '#6a4a8a', '#8a6a4a', '#3a7a7a'];
  setLayer(40);
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 12 + rnd(i) * 6;
    rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    for (let r = 0; r < 4; r++) for (const wx of [-1.5, 1.5]) { rect(x + wx - .8, -h + 1.4 + r * 2.6, 1.6, 1.4); X.fillStyle = rnd(i * 13 + r * 3 + wx) > .4 ? '#ffd27a' : col('#2a2a46'); X.fill(); ink(2, PLUM); } }
  lawn(30, '#44445a');
}
function farWorld(o = {}) { if (o.village) return village(); if (o.parlor) return parlor(); if (o.street) return street(); if (o.office) return office(); if (o.attic) return attic(); if (o.stage) return stageW(); if (o.usa) return usaStreet(); return room(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bwho = B('who'), bw = B('why'), bc = B('cards'), bt = B('thirties'), bf = B('flyer'), bu = B('usa'), bp = B('payoff');
  const tWien = w('Wien'), tRaus = w('rauswerfen'), tMit = w('Mit'), tFlug = w('Flugblatt'), tTeufel = w('Teufel'), tEs = w('Es'), tSchief = w('schief'),
    tAm = w('Am'), tDez = w('Dezember'), tKnacht = w('Krampusnacht'), tDer = w('Der', bwho.s), tFinst = w('finstere'), tBegl = w('Begleiter'), tNik = w('Nikolaus', bwho.s),
    tHorn = w('Hörnern'), tKett = w('Ketten'), tGlock = w('Glocken'), tRute = w('Rute'), tBrave = w('Brave'), tGesch = w('Geschenke'), tFreche = w('Freche'), tKr2 = w('Krampus', tFreche),
    tWeiss = w('Weißt'), tWahr = w('Wahrscheinlich'), tKrampen = w('Krampen'), tDas = w('Das', bw.s), tKralle = w('Kralle'), tSchon = w('Schon'), tJahrh = w('Jahrhunderten'), tNspiel = w('Nikolausspielen'), tTeuf2 = w('Teufel', bw.s),
    tEnde = w('Ende'), tNeunz = w('neunzehnten'), tStar = w('Postkarten-Star'), tHund = w('Hunderte'), tKarten = w('Krampuskarten', bc.s), tGedr = w('gedruckt'),
    tDann = w('Dann'), tErnst = w('ernst'), tIn = w('In', bt.s), tDreis = w('Dreißigerjahren'), tOest = w('Österreich'), tVerd = w('verdächtig'), tKath = w('Katholische'), tBoy = w('Boykott'), tIn2 = w('In', tBoy), tLienz = w('Lienz'), tTaenze = w('Krampustänze'), tVerb = w('verboten'),
    tUnd = w('Und', bf.s), t1953 = w('1953'), tLegt = w('legt'), tChef = w('Chef'), tKiga = w('Kindergärten'), tVert = w('verteilt'), tFlug2 = w('Flugblatt', bf.s), tKr3 = w('Krampus', tFlug2), tBoese = w('böser'), tSeine = w('Seine'), tWarn = w('Warnung'), tSchreck = w('Schreck'), tLeben = w('Leben'), tPraeg = w('prägen'),
    tEine = w('Eine', bf.s), tZeit = w('Zeitung'), tJubelt = w('jubelt'), tWerft = w('Werft'), tRaus2 = w('raus', bf.s),
    tRausg = w('Rausgeworfen'), tNie = w('nie'), tIm = w('Im'), t2000 = w('2000'), tEntd = w('entdeckt'), tAmer = w('Amerikaner'), tKarten2 = w('Krampuskarten', bu.s), tVeroeff = w('veröffentlicht'), tBald = w('Bald'), tParty = w('Krampus-Partys'), tLaeufe = w('Krampusläufe'), tSogar = w('sogar', bu.s), tKino = w('Kinofilm'),
    tWien2 = w('Wien', bp.s), tSchuetz = w('schützen'), tHeute = w('Heute'), tMassen = w('Menschenmassen'), tFrei = w('freiwillig'), tStr = w('Straßenrand'), tNur = w('Nur'), tErschr = w('erschrecken');
  KICKS = [{ t: tWien, a: 6 }, { t: tRaus, a: 12 }, { t: tFlug, a: 7 }, { t: tTeufel, a: 9 }, { t: tSchief, a: 13 }, { t: tDez, a: 6 }, { t: tKnacht, a: 11 }, { t: tNik, a: 6 },
    { t: tHorn, a: 6 }, { t: tKett, a: 6 }, { t: tGlock, a: 6 }, { t: tRute, a: 8 }, { t: tGesch, a: 6 }, { t: tKr2, a: 14 }, { t: tKrampen, a: 9 }, { t: tKralle, a: 10 }, { t: tJahrh, a: 7 }, { t: tTeuf2, a: 8 },
    { t: tStar, a: 9 }, { t: tHund, a: 9 }, { t: tErnst, a: 12 }, { t: tDreis, a: 7 }, { t: tVerd, a: 9 }, { t: tBoy, a: 10 }, { t: tLienz, a: 6 }, { t: tVerb, a: 13 },
    { t: t1953, a: 10 }, { t: tChef, a: 6 }, { t: tFlug2, a: 7 }, { t: tBoese, a: 11 }, { t: tSchreck, a: 9 }, { t: tPraeg, a: 8 }, { t: tZeit, a: 7 }, { t: tWerft, a: 10 }, { t: tRaus2, a: 13 },
    { t: tNie, a: 12 }, { t: t2000, a: 9 }, { t: tKarten2, a: 7 }, { t: tVeroeff, a: 8 }, { t: tParty, a: 8 }, { t: tLaeufe, a: 8 }, { t: tKino, a: 10 }, { t: tSchuetz, a: 7 }, { t: tMassen, a: 10 }, { t: tFrei, a: 9 }, { t: tErschr, a: 14 }];
  TREMORS = [{ a: tSchief - .1, b: tSchief + .7, amp: 2.4 }, { a: tKr2 - .1, b: tKr2 + .8, amp: 2.6 }, { a: tErnst - .2, b: tErnst + .7, amp: 2 }, { a: tVerb - .1, b: tVerb + .6, amp: 2.2 }, { a: tRaus2 - .1, b: tRaus2 + .6, amp: 2.2 }, { a: tErschr - .1, b: tErschr + .9, amp: 2.8 }];
  DANGER = [tKr2, tErnst, tVerb, tBoese, tErschr];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const lauf = (t) => { bgPass({ street: true }); snowfall(60); torchPost(-2.3, -1.2, 1); torchPost(2.3, -1.2, 1); };
  SHOTS = [
    // 0a hook: Vienna throws Krampus out
    { s: 0, e: tMit - .05, light: () => ({ night: .35 }), cam: C(0, tMit, -11.0, -10.0, -2),
      draw: t => { bgPass({ street: true }); snowfall(70);
        const k = ramp(t, tRaus + .1, .9); const y = -Math.sin(k * PI) * 1.2;
        person(chef({ x: -1.25, z: -2.6, face: 1, pose: t > tRaus ? 'push' : 'point', expr: 'worried' }));
        person(krampus({ x: lerp(.35, 2.9, k), y, z: -2.62, face: -1, pose: k > 0 ? 'shock' : 'hold', item: k > 0 ? null : 'rute', expr: k > 0 ? 'shock' : 'grin', lean: -k * 160 }));
        if (t > tWien - .1) label(0, -4.6, -2.2, tWien, 'WIEN', .5, '#ffffff');
        if (t > tRaus - .1) stampText(0, -3.85, -2.15, tRaus, 'RAUS MIT DEM KRAMPUS!', .3, '#ffe14d'); } },
    // 0b flyer against a devil
    { s: tMit - .05, e: tEs - .05, light: () => ({ gold: .3 }), cam: C(tMit, tEs, -10.6, -9.8, 2),
      draw: t => { bgPass({ office: true });
        person(chef({ x: -1.2, z: -2.6, face: 1, pose: 'point', item: 'flyer', expr: 'neutral' }));
        bigFlyer(.75, -2.45, -2.4, .62, eob((t - tFlug) / .4), .05);
        if (t > tFlug - .1) label(0, -4.6, -2.2, tFlug, 'EIN FLUGBLATT …', .36, '#ffffff');
        if (t > tTeufel - .1) stampText(0, -3.95, -2.15, tTeufel, 'GEGEN EINEN TEUFEL', .3, '#ff8a7a'); } },
    // 0c it went wrong: Krampus run with crowd
    { s: tEs - .05, e: bwho.s, light: () => ({ night: .7 }), cam: C(tEs, bwho.s, -10.8, -10.0, -3),
      draw: t => { lauf(t); barrier(-2.0, -3, 3);
        person(krampus({ x: -.4, z: -2.6, face: 1, pose: 'up', expr: 'grin' })); person(krampus({ x: .85, z: -2.75, face: -1, pose: 'hold', c: '#3a2a22', skin: '#7a3a30', seed: 81, h: 1.92 }));
        if (t > tSchief - .1) stampText(0, -4.3, -2.15, tSchief, 'GING SCHIEF!', .5, '#ffe14d'); } },
    // 1a Dec 5 = Krampusnacht
    { s: bwho.s, e: tDer - .05, light: () => ({ night: .75 }), cam: C(bwho.s, tDer, -11.2, -10.2, 2),
      draw: t => { bgPass({ village: true }); snowfall(90);
        const k = ramp(t, bwho.s, 2.2); person(krampus({ x: lerp(2.6, .7, k), z: -2.6, face: -1, walk: k < 1 ? t * 8 : null, pose: k < 1 ? 'hold' : 'up' }));
        person(kid({ x: -1.2, z: -2.55, face: 1, pose: t > tKnacht ? 'shock' : 'idle', expr: t > tKnacht ? 'shock' : 'smile' }));
        if (t > tDez - .2) stampText(0, -4.6, -2.15, tDez - .1, '5. DEZEMBER', .44, '#ffffff');
        if (t > tKnacht - .1) stampText(0, -3.85, -2.12, tKnacht, 'KRAMPUSNACHT', .48, '#ff5a4a'); } },
    // 1b Nikolaus + dark companion
    { s: tDer - .05, e: tHorn - .1, light: () => ({ night: .5 }), cam: C(tDer, tHorn, -10.8, -10.0, -2),
      draw: t => { bgPass({ village: true }); snowfall(60);
        person(nikolaus({ x: -.85, z: -2.6, face: 1, expr: 'smile' })); person(krampus({ x: .9, z: -2.62, face: -1 }));
        if (t > tBegl - .1) stampText(0, -4.75, -2.15, tBegl, 'FINSTERER BEGLEITER', .23, '#ff8a7a');
        if (t > tNik - .1) { label(-.85, -3.05, -2.2, tNik, 'NIKOLAUS', .26, '#ffffff'); label(.9, -3.05, -2.2, tNik + .2, 'KRAMPUS', .26, '#ffe14d'); } } },
    // 1c horns, chains, bells, rod – close-up
    { s: tHorn - .1, e: tBrave - .05, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: tHorn, x: .05, y: -1.45, z: -8.6, hy: 250, roll: 2 }, { t: tBrave, x: .1, y: -1.5, z: -8.1, hy: 245, roll: -1 }]),
      draw: t => { bgPass({ village: true }); snowfall(50); person(krampus({ x: 0, z: -2.6, face: 1, pose: 'hold', h: 1.9 }));
        if (t > tHorn - .1) { label(-1.15, -3.35, -2.2, tHorn, 'HÖRNER', .22, '#ffffff'); arrow(-1.0, -3.3, -.45, -3.25, -2.2, ramp(t, tHorn, .3)); }
        if (t > tKett - .1) { label(-1.15, -1.7, -2.2, tKett, 'KETTEN', .22, '#ffffff'); arrow(-1.05, -1.65, -.55, -1.25, -2.2, ramp(t, tKett, .3)); }
        if (t > tGlock - .1) { label(-1.1, -.5, -2.2, tGlock, 'GLOCKE', .22, '#ffe14d'); arrow(-.95, -.55, -.5, -.6, -2.2, ramp(t, tGlock, .3)); }
        if (t > tRute - .1) { label(1.15, -3.6, -2.2, tRute, 'RUTE', .26, '#ff8a7a'); arrow(1.1, -3.5, .75, -3.0, -2.2, ramp(t, tRute, .3)); } } },
    // 1d good kids get presents
    { s: tBrave - .05, e: tFreche - .05, light: () => ({ night: .2 }), cam: C(tBrave, tFreche, -10.8, -10.0, 2),
      draw: t => { bgPass({ parlor: true }); warmGlow(.5);
        person(nikolaus({ x: -.8, z: -2.6, face: 1, pose: 'hold', item: 'gift' })); person(kid({ x: .65, z: -2.55, face: -1, pose: t > tGesch ? 'cheer' : 'idle', expr: 'grin' }));
        if (t > tBrave - .1) label(0, -4.6, -2.2, tBrave, 'BRAVE KINDER', .4, '#8aff9a');
        if (t > tGesch - .1) { stampText(0, -3.95, -2.15, tGesch, 'GESCHENKE!', .42, '#ffe14d'); sparkle(.65, -1.6, -2.3, tGesch, .4, 6); } } },
    // 1e cheeky kids get Krampus
    { s: tFreche - .05, e: bw.s, light: () => ({ night: .3 }), cam: C(tFreche, bw.s, -10.4, -9.4, -3),
      draw: t => { bgPass({ parlor: true }); const in_ = ramp(t, tKr2 - .5, .5);
        person(kid2({ x: -.9, z: -2.55, face: 1, pose: t > tKr2 ? 'shock' : 'point', expr: t > tKr2 ? 'shock' : 'grin' }));
        person(krampus({ x: lerp(3.2, .7, in_), z: -2.6, face: -1, pose: 'up', jump: -Math.sin(in_ * PI) * .5 }));
        if (t > tFreche - .1) label(0, -4.6, -2.2, tFreche, 'FRECHE KINDER', .4, '#ffffff');
        if (t > tKr2 - .1) stampText(0, -3.95, -2.15, tKr2, 'KRAMPUS!', .56, '#ff5a4a'); } },
    // 2a why called Krampus?
    { s: bw.s, e: tWahr - .05, light: () => ({ night: .4 }), cam: C(bw.s, tWahr, -11, -10, 2),
      draw: t => { bgPass({ village: true }); snowfall(40);
        person(kid({ x: -.7, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(krampus({ x: .9, z: -2.62, face: -1 })); qmarks(-.7, -2.0, -2.2, tWeiss, 3, .35);
        if (t > w('warum', bw.s) - .1) stampText(0, -4.5, -2.15, w('warum', bw.s), 'WARUM „KRAMPUS“?', .34, '#ffe14d'); } },
    // 2b Krampen = claw
    { s: tWahr - .05, e: tSchon - .05, light: () => ({ gold: .3 }), cam: C(tWahr, tSchon, -10.6, -9.8, -2),
      draw: t => { bgPass({ attic: true }); parchment(0, -3.0, -2.4, 3.2, 2.2, eob((t - tWahr) / .35), -.02);
        if (t > tWahr) label(0, -3.65, -2.38, tWahr + .05, 'ALTES WORT:', .24, '#7a5a3a');
        if (t > tKrampen - .1) stampText(0, -3.0, -2.2, tKrampen, 'KRAMPEN', .5, '#ffffff');
        if (t > tDas - .1) { label(0, -2.3, -2.2, tDas, '= KRALLE', .38, '#ffe14d'); }
        claw(1.25, -1.1, -2.25, .7, eob((t - tKralle) / .3));
        person(krampus({ x: -1.25, z: -2.6, face: 1, pose: t > tKralle ? 'up' : 'hold', item: t > tKralle ? null : 'rute' })); } },
    // 2c folk plays: the devil
    { s: tSchon - .05, e: bc.s, light: () => ({ gold: .45 }), cam: C(tSchon, bc.s, -11, -10.2, 2),
      draw: t => { bgPass({ stage: true }); lightPool(0, -2.5, -2.6, 3.2, '255,220,160', .45);
        person(nikolaus({ x: -.8, z: -2.6, face: 1 })); person(krampus({ x: .8, z: -2.6, face: -1, pose: t > tTeuf2 ? 'up' : 'hold' }));
        person(kid({ x: -1.2, y: 0, z: -3.6, face: -1, h: 1.1, pose: 'cheer', c: '#4a6a8a', seed: 90 })); person(kid2({ x: 0, z: -3.65, face: -1, h: 1.1, seed: 91 })); person(villager({ x: 1.2, z: -3.7, face: -1, seed: 92, h: 1.5 }));
        if (t > tJahrh - .1) label(0, -4.75, -2.2, tJahrh, 'VOR JAHRHUNDERTEN', .3, '#ffffff');
        if (t > tNspiel - .1) stampText(0, -4.15, -2.15, tNspiel, 'NIKOLAUSSPIEL', .36, '#ffe14d');
        if (t > tTeuf2 - .1) label(.8, -2.75, -2.2, tTeuf2, 'DER TEUFEL', .26, '#ff8a7a'); } },
    // 3a postcard star
    { s: bc.s, e: tHund - .05, light: () => ({ gold: .35 }), cam: C(bc.s, tHund, -10.6, -9.8, -2),
      draw: t => { bgPass({ attic: true });
        postcard2(0, -2.5, -2.4, 1.25, eob((t - bc.s - .1) / .45), -.06, 0);
        if (t > tEnde - .1) label(0, -4.6, -2.2, tEnde, 'ENDE 19. JAHRHUNDERT', .28, '#ffffff');
        if (t > tStar - .1) { stampText(0, -4.0, -2.15, tStar, 'POSTKARTEN-STAR', .38, '#ffe14d'); sparkle(0, -2.5, -2.3, tStar, .5, 8); } } },
    // 3b hundreds of cards
    { s: tHund - .05, e: bt.s, light: () => ({ gold: .3 }), cam: C(tHund, bt.s, -11, -10.2, 2),
      draw: t => { bgPass({ attic: true }); cardRain(tHund - .2, -2.35, 16);
        person(villager({ x: 0, z: -2.6, face: 1, pose: 'up', expr: 'shock', c: '#3a4a7a', hat: 'fedora', seed: 93 }));
        if (t > tHund - .1) stampText(0, -4.6, -2.1, tHund, 'HUNDERTE MOTIVE!', .4, '#ffe14d'); } },
    // 4a it gets serious
    { s: bt.s, e: tIn - .05, light: () => ({ night: .85 }), cam: C(bt.s, tIn, -10.2, -9.4, -3),
      draw: t => { bgPass({ street: true }); person(krampus({ x: 0, z: -2.6, face: 1, expr: t > tErnst ? 'worried' : 'grin' }));
        if (t > tErnst - .1) stampText(0, -4.4, -2.15, tErnst, 'JETZT WIRD ES ERNST', .32, '#ff5a4a'); } },
    // 4b 1930s: suspicious
    { s: tIn - .05, e: tKath - .05, light: () => ({ night: .6 }), cam: C(tIn, tKath, -10.8, -10, 2),
      draw: t => { bgPass({ street: true }); lightPool(.75, -2.2, -2.62, 1.6, '255,240,190', .5);
        person(chef({ x: -1.2, z: -2.6, face: 1, pose: 'point', hat: 'fedora', c: '#3a3e4a', seed: 94, expr: 'worried' })); person(krampus({ x: .75, z: -2.62, face: -1, expr: t > tVerd ? 'shock' : 'grin' }));
        if (t > tDreis - .1) label(0, -4.6, -2.2, tDreis, '1930er', .5, '#ffffff');
        if (t > tOest - .1) label(0, -4.0, -2.2, tOest, 'ÖSTERREICH', .3, '#ffe14d');
        if (t > tVerd - .1) stampText(0, -3.35, -2.12, tVerd, 'VERDÄCHTIG!', .44, '#ff5a4a'); } },
    // 4c boycott
    { s: tKath - .05, e: tIn2 - .05, light: () => ({ gold: .2 }), cam: C(tKath, tIn2, -11, -10.2, -2),
      draw: t => { bgPass({ village: true });
        person(villager({ x: -1.1, z: -2.6, face: 1, pose: 'hold', item: 'sign', signTxt: 'BOYKOTT!', expr: 'neutral' })); person(villager({ x: .2, z: -2.62, face: 1, pose: 'point', c: '#5a3a5a', hat: 'bun', seed: 95, h: 1.64, expr: 'worried' }));
        person(krampus({ x: 1.45, z: -2.66, face: -1, expr: 'worried' }));
        if (t > tKath - .1) label(0, -4.6, -2.2, tKath, 'KATHOLISCHE KREISE', .3, '#ffffff');
        if (t > tBoy - .1) stampText(0, -3.95, -2.15, tBoy, 'BOYKOTT!', .5, '#ff5a4a'); } },
    // 4d Lienz bans Krampus dances
    { s: tIn2 - .05, e: bf.s, light: () => ({ night: .6 }), cam: C(tIn2, bf.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ village: true }); snowfall(50); signpost2(-1.5, -2.4, 'LIENZ');
        const stop = t > tVerb; person(krampus({ x: .3, z: -2.6, face: 1, pose: stop ? 'shock' : (Math.floor(t * 3) % 2 ? 'up' : 'cheer'), jump: stop ? 0 : -Math.abs(Math.sin(t * 6)) * .2, expr: stop ? 'shock' : 'grin', item: null, lean: stop ? 0 : Math.sin(t * 6) * 12 }));
        if (t > tTaenze - .1) label(.3, -4.5, -2.2, tTaenze, 'KRAMPUSTÄNZE', .36, '#ffffff');
        if (stop) { crossMark(.3, -1.5, -2.1, tVerb, 1.1); stampText(.2, -3.8, -2.05, tVerb, 'VERBOTEN!', .5, '#ff5a4a'); } } },
    // 5a 1953 Vienna strikes again
    { s: bf.s, e: tChef - .05, light: () => ({ night: .2 }), cam: C(bf.s, tChef, -11, -10.2, -2),
      draw: t => { bgPass({ street: true }); snowfall(60);
        person(krampus({ x: .9, z: -2.62, face: -1, expr: 'worried' })); person(chef({ x: -1.0, z: -2.6, face: 1, pose: 'point', item: 'flyer', expr: 'neutral' }));
        if (t > t1953 - .1) stampText(0, -4.55, -2.15, t1953, '1953', .7, '#ffe14d');
        if (t > tLegt - .1) label(0, -3.65, -2.2, tLegt, 'WIEN LEGT NACH', .34, '#ffffff'); } },
    // 5b head of Vienna kindergartens hands out flyers
    { s: tChef - .05, e: tKr3 - .05, light: () => ({ gold: .25 }), cam: C(tChef, tKr3, -10.8, -10.0, 2),
      draw: t => { bgPass({ office: true });
        person(chef({ x: -.6, z: -2.6, face: 1, pose: t > tVert ? 'push' : 'hold', item: 'flyer', expr: 'neutral' }));
        for (let i = 0; i < 5; i++) { const d = t - tVert - i * .15; if (d < 0) continue; const u = clamp(d / .8, 0, 1); parchment(lerp(-.2, .9 + i * .3, u), lerp(-2.3, -1.0 - i * .25 - Math.sin(u * PI) * .6, u), -2.4, .45, .58, 1, u * 3 + i, '#f8f4e6'); }
        if (t > tChef - .1) label(0, -4.65, -2.2, tChef, 'CHEF DER WIENER', .3, '#ffffff');
        if (t > tKiga - .1) label(0, -4.2, -2.2, tKiga, 'KINDERGÄRTEN', .34, '#ffe14d');
        if (t > tFlug2 - .1) stampText(.4, -3.55, -2.15, tFlug2, 'FLUGBLATT', .36, '#ff8a7a'); } },
    // 5c the flyer itself
    { s: tKr3 - .05, e: tSeine - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: tKr3, x: 0, y: -2.3, z: -7.0, hy: 150, roll: -2 }, { t: tSeine, x: 0, y: -2.3, z: -6.4, hy: 150, roll: 1 }]),
      draw: t => { bgPass({ office: true }); bigFlyer(0, -2.7, -2.4, 1.0, eob((t - tKr3 + .05) / .35), -.03);
        if (t > tBoese - .1) { stampText(0, -1.0, -2.2, tBoese, 'BÖSER MANN?!', .32, '#ff5a4a'); } } },
    // 5d warning: lifelong fright
    { s: tSeine - .05, e: tEine - .05, light: () => ({ night: .3 }), cam: C(tSeine, tEine, -8.8, -8.2, -2),
      draw: t => { bgPass({ parlor: true });
        const sh = t > tSchreck; person(kid({ x: -.6, z: -2.55, face: 1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'smile' }));
        // Krampus shadow on the wall
        setLayer(-1.0, 0); X.globalAlpha = .55 * ramp(t, tSchreck - .3, .4); X.save(); X.translate(1.1, 0); X.scale(1.6, 1.6); X.fillStyle = '#100a18';
        X.beginPath(); X.ellipse(0, -2.0, .35, .4, 0, 0, 2 * PI); X.fill(); for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .2, -2.3); X.quadraticCurveTo(s * .6, -2.4, s * .4, -2.9); X.lineTo(s * .1, -2.3); X.fill(); }
        X.fillRect(-.35, -1.65, .7, 1.65); X.restore(); X.globalAlpha = 1;
        if (t > tWarn - .1) label(0, -4.6, -2.2, tWarn, 'SEINE WARNUNG:', .3, '#ffffff');
        if (t > tLeben - .1) stampText(0, -3.95, -2.15, tLeben, 'SCHRECK FÜRS LEBEN', .25, '#ff8a7a'); } },
    // 5e newspaper: throw him out!
    { s: tEine - .05, e: bu.s, light: () => ({ gold: .2 }), cam: C(tEine, bu.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ street: true }); const k = eob((t - tEine) / .6);
        newspaper(0, -2.7, -2.4, .95, k, (1 - clamp((t - tEine) / .6, 0, 1)) * 6, t > tWerft - .1 ? ['WERFT DEN', 'KRAMPUS', 'RAUS!'] : ['', '', '']);
        if (t > tZeit - .1) label(0, -4.75, -2.2, tZeit, 'EINE ZEITUNG JUBELT', .28, '#ffffff');
        if (t > tRaus2 - .1) stampText(0, -.75, -2.15, tRaus2, 'RAUS!', .56, '#ff5a4a'); } },
    // 6a never thrown out
    { s: bu.s, e: tIm - .05, light: () => ({ night: .55 }), cam: C(bu.s, tIm, -11, -10.2, -2),
      draw: t => { bgPass({ village: true }); snowfall(60); person(krampus({ x: 0, z: -2.6, face: 1, pose: t > tNie ? 'cheer' : 'hold', expr: 'grin', item: t > tNie ? null : 'rute' }));
        if (t > tRausg - .1) label(0, -4.6, -2.2, tRausg, 'RAUSGEWORFEN?', .36, '#ffffff');
        if (t > tNie - .1) { stampText(0, -3.95, -2.15, tNie, 'NIE!', .6, '#ffe14d'); sparkle(0, -1.6, -2.3, tNie, .6, 7); } } },
    // 6b 2000: an American finds old cards
    { s: tIm - .05, e: tBald - .05, light: () => ({ gold: .35 }), cam: C(tIm, tBald, -10.8, -10.0, 2),
      draw: t => { bgPass({ attic: true }); setLayer(-2.5, 0); rect(.3, -.7, 1.4, .7); fillInk(col('#8a6238', 0, 0), 3, PLUM); rect(.25, -.76, 1.5, .12); fillInk(col('#6a4628', 0, 0), 2.4, PLUM);
        if (t > tKarten2 - .3) for (let i = 0; i < 3; i++) postcard2(.6 + i * .3, -.95 - i * .08, -2.52, .28, 1, -.2 + i * .2, i + 1);
        person(yank({ x: -.9, z: -2.6, face: 1, pose: t > tEntd ? 'hold' : 'point', item: t > tEntd ? 'card' : null, expr: t > tEntd ? 'shock' : 'smile' }));
        if (t > t2000 - .1) stampText(0, -4.6, -2.15, t2000, 'JAHR 2000', .46, '#ffe14d');
        if (t > tAmer - .1) label(0, -3.9, -2.2, tAmer, 'EIN AMERIKANER', .3, '#ffffff');
        if (t > tVeroeff - .1) { postcard2(.9, -2.9, -2.3, .55, eob((t - tVeroeff) / .35), .08, 2); stampText(-.1, -2.05, -2.1, tVeroeff, 'VERÖFFENTLICHT!', .3, '#8aff9a'); } } },
    // 6c USA: parties, runs, cinema
    { s: tBald - .05, e: bp.s, light: () => ({ night: .7 }), cam: C(tBald, bp.s, -11, -10.2, -2),
      draw: t => { bgPass({ usa: true }); lightsString(-1.5, -4.1, -3.2, 3.2);
        person(partyP({ x: -1.35, z: -2.62, face: 1, pose: 'cheer' })); person(krampus({ x: 0, z: -2.6, face: 1, pose: 'cheer', item: null, hat: 'krampus' })); person(partyP({ x: 1.3, z: -2.64, face: -1, c: '#e05a2a', seed: 74, h: 1.62, pose: 'up' }));
        if (t > tParty - .1) stampText(-.5, -4.75, -2.15, tParty, 'KRAMPUS-PARTYS', .3, '#ff8aff');
        if (t > tLaeufe - .1) stampText(.5, -4.2, -2.15, tLaeufe, 'KRAMPUSLÄUFE', .3, '#8ae8ff');
        if (t > tKino - .2) marquee(0, -3.45, -2.15, .6, eob((t - tKino + .1) / .35)); } },
    // 7a Vienna wanted to protect the kids
    { s: bp.s, e: tHeute - .05, light: () => ({ gold: .35 }), cam: C(bp.s, tHeute, -10.8, -10, 2),
      draw: t => { bgPass({ street: true }); snowfall(40);
        person(chef({ x: -.3, z: -2.6, face: 1, pose: 'push', item: 'flyer', expr: 'worried' })); person(kid({ x: -1.2, z: -2.55, face: 1, pose: 'idle' })); person(kid2({ x: -1.65, z: -2.5, face: 1, pose: 'idle' }));
        person(krampus({ x: 1.35, z: -2.62, face: -1, expr: 'grin' }));
        if (t > tSchuetz - .1) stampText(0, -4.5, -2.15, tSchuetz, 'KINDER SCHÜTZEN', .36, '#8aff9a'); } },
    // 7b today: crowds line the street voluntarily
    { s: tHeute - .05, e: tNur - .05, light: () => ({ night: .75 }), cam: C(tHeute, tNur, -11.2, -10.2, -2),
      draw: t => { lauf(t);
        crowdPerson([{ x: -1.6, z: -3.1, face: 1, h: 1.7, c: '#7a3a5a', hat: 'bun', seed: 101, pose: 'cheer', expr: 'grin' }, { x: -.8, z: -3.15, face: 1, kid: true, h: 1.2, c: '#3a8ad0', hat: 'beanie', seed: 102, pose: 'wave', expr: 'grin' },
          { x: 0, z: -3.12, face: 1, h: 1.78, c: '#4a6a4a', hat: 'wool', seed: 103, pose: 'up', expr: 'grin' }, { x: .8, z: -3.2, face: -1, h: 1.66, c: '#a86a2a', hat: 'scarf', seed: 104, pose: 'cheer', expr: 'grin' }, { x: 1.6, z: -3.1, face: -1, h: 1.74, c: '#3a3e6a', hat: 'cap', seed: 105, pose: 'wave', expr: 'smile' }]);
        barrier(-3.3, -3, 3);
        person(krampus({ x: lerp(-2.6, 2.6, ramp(t, tHeute, tNur - tHeute)), z: -2.4, face: 1, walk: t * 7, pose: 'hold' }));
        if (t > tHeute - .1) label(0, -4.75, -2.2, tHeute, 'HEUTE', .44, '#ffffff');
        if (t > tMassen - .1) stampText(0, -4.15, -2.15, tMassen, 'MENSCHENMASSEN', .36, '#ffe14d');
        if (t > tFrei - .1) stampText(0, -3.55, -2.1, tFrei, 'FREIWILLIG!', .4, '#8aff9a'); } },
    // 7c ... just to get scared – the old flyer flies away
    { s: tNur - .05, e: bp.e, light: () => ({ night: .8 }), cam: t => keys(t, [{ t: tNur, x: 0, y: -1.5, z: -9.6, hy: 250, roll: 2 }, { t: tErschr + .3, x: 0, y: -1.55, z: -8.4, hy: 245, roll: -2 }, { t: bp.e, x: 0, y: -1.6, z: -8.0, hy: 245, roll: -3 }]),
      draw: t => { lauf(t); const sc = t > tErschr, laugh = t > tErschr + 1.0;
        crowdPerson([{ x: -1.5, z: -3.1, face: 1, h: 1.7, c: '#7a3a5a', hat: 'bun', seed: 101, pose: sc && !laugh ? 'shock' : 'cheer', expr: sc && !laugh ? 'shock' : 'grin' },
          { x: -.6, z: -3.15, face: 1, kid: true, h: 1.2, c: '#3a8ad0', hat: 'beanie', seed: 102, pose: sc && !laugh ? 'shock' : 'cheer', expr: sc && !laugh ? 'shock' : 'grin' },
          { x: .45, z: -3.12, face: -1, h: 1.76, c: '#4a505e', hat: 'chef', seed: 68, pose: sc ? 'shock' : 'idle', expr: sc ? 'shock' : 'neutral', item: sc ? null : 'flyer' },
          { x: 1.45, z: -3.1, face: -1, h: 1.74, c: '#3a3e6a', hat: 'cap', seed: 105, pose: sc && !laugh ? 'shock' : 'wave', expr: sc && !laugh ? 'shock' : 'grin' }]);
        barrier(-3.3, -3, 3);
        const j = ramp(t, tErschr - .35, .35); person(krampus({ x: -.1, z: -2.3, face: 1, pose: j > 0 ? 'up' : 'hold', item: j > 0 ? null : 'rute', jump: -Math.sin(clamp(j, 0, 1) * PI) * .25, h: 1.95 }));
        if (sc) { const d = t - tErschr; parchment(.65 + d * .9, -2.0 - d * 1.4 + d * d * .3, -3.0, .4, .52, 1, d * 4, '#f8f4e6'); }
        if (t > tErschr - .1) stampText(0, -4.6, -2.1, tErschr, 'BUUUH!', .6, '#ffe14d');
        if (laugh) label(0, -3.95, -2.2, tErschr + 1.0, 'UND ALLE JUBELN', .28, '#ffffff'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
function signpost2(x, z, t, c = '#e9dfc4') { setLayer(z, 0); rect(x - .06, -1.9, .12, 1.9); fillInk(col('#5a3c22'), 2.4, PLUM);
  X.font = '800 .3px Poppins'; const w = X.measureText(t).width + .4; rect(x - w / 2, -2.4, w, .56); fillInk(col(c, 0, 0), 2.6, PLUM); X.textAlign = 'center'; X.fillStyle = '#3a2a22'; X.fillText(t, x, -1.99); X.textAlign = 'left'; }
build();
window.render = render;
