// Die erste Christbaumkugel (Lauscha, Thüringer Wald) – story layer on top of engine.js
const BLOWC = '#6a5848';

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

// ---------- baubles / apples ----------
// o: {shape:'ball'|'apple'|'nut', glass:0..1, k:scale, str:string length, cap}
function bauble(x, y, z, r, c, o = {}) {
  const sh = o.shape || 'ball', g = o.glass ?? 1, k = o.k ?? 1; if (k <= 0) return; setLayer(z, 0);
  X.save(); X.translate(x, y); X.scale(k, k);
  if (o.str) { X.beginPath(); X.moveTo(0, -r); X.lineTo(0, -r - o.str); X.strokeStyle = col('#c9a24a', 0, 0); X.lineWidth = 2 / S; X.stroke(); }
  if (sh === 'apple') { X.beginPath(); X.moveTo(0, -r * .7); X.bezierCurveTo(r * .6, -r * 1.15, r * 1.15, -r * .6, r * .95, r * .15); X.bezierCurveTo(r * .8, r * .85, r * .25, r * 1.0, 0, r * .85);
    X.bezierCurveTo(-r * .25, r * 1.0, -r * .8, r * .85, -r * .95, r * .15); X.bezierCurveTo(-r * 1.15, -r * .6, -r * .6, -r * 1.15, 0, -r * .7); X.closePath(); }
  else if (sh === 'nut') ell(0, 0, r * .85, r); else ell(0, 0, r, r);
  const gr = X.createRadialGradient(-r * .35, -r * .4, r * .05, 0, 0, r * 1.15);
  gr.addColorStop(0, g > 0 ? col(lighter(c, 110 * g), 0, 0) : col(lighter(c, 25), 0, 0)); gr.addColorStop(.55, col(c, 0, 0)); gr.addColorStop(1, col(c, .65, 0));
  X.fillStyle = gr; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  if (sh === 'nut') { X.beginPath(); X.moveTo(0, -r); X.quadraticCurveTo(r * .3, 0, 0, r); X.strokeStyle = col(c, .8, 0); X.lineWidth = 2.4 / S; X.stroke(); }
  if (g > 0) { X.globalAlpha = .9 * g; ell(-r * .38, -r * .4, r * .22, r * .12, -.7); X.fillStyle = '#ffffff'; X.fill(); ell(r * .38, r * .36, r * .08, r * .05, -.7); X.fill(); X.globalAlpha = 1; }
  if (sh === 'apple') { X.beginPath(); X.moveTo(0, -r * .7); X.quadraticCurveTo(r * .05, -r * .95, r * .14, -r * 1.12); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = r * .1; X.stroke();
    ell(r * .32, -r * .98, r * .22, r * .1, -.4); X.fillStyle = col('#4c8a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
  if (o.cap !== false && sh === 'ball' && g > 0) { rect(-r * .22, -r * 1.1, r * .44, r * .18); X.fillStyle = col('#d8b04a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
  X.restore();
}
const BCOL = ['#c8282e', '#2f6fd0', '#d8a020', '#3d8a5a', '#8a3ab0', '#e0603a', '#c0c8d8'];

// ---------- tree ----------
const ORN = Array.from({ length: 16 }, (_, i) => { const y = -.8 - (i % 4) * .62 - rnd(i) * .3, half = 1.15 * ((y + 3.5) / 3.05); return [(rnd(i * 7 + 3) * 2 - 1) * half * .7, y]; });
function xtree(x, z, s, o = {}) {
  setLayer(z, 0); const oy = o.y || 0; X.translate(0, oy);
  rect(x - .14 * s, -.5 * s, .28 * s, .5 * s); X.fillStyle = col('#5a3a24', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  for (let k = 0; k < 3; k++) { const w = (2.5 - k * .65) * s, yb = -.45 * s - k * .85 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.quadraticCurveTo(x - w * .18, yb - .6 * s, x, yb - 1.45 * s);
    X.quadraticCurveTo(x + w * .18, yb - .6 * s, x + w / 2, yb); X.quadraticCurveTo(x, yb + .14 * s, x - w / 2, yb); X.closePath();
    X.fillStyle = col(['#2f6a3f', '#357547', '#3d8050'][k], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  if (o.star) { setLayer(z, 0); X.translate(0, oy); const ty = -3.62 * s; X.beginPath(); for (let j = 0; j < 10; j++) { const rr = (j % 2 ? .08 : .2) * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * rr, ty + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); }
  const n = o.n ?? ORN.length; if (o.orn) for (let i = 0; i < n; i++) { const [dx, y] = ORN[i]; o.orn(i, x + dx * s, y * s + oy, z); }
}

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
function flame(x, y, z, s = 1) {
  setLayer(z, 0); const fl = 1 + Math.sin(T * 23) * .08 + Math.sin(T * 37) * .05; X.save(); X.translate(x, y); X.scale(s, s * fl);
  X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(.17, -.13, 0, -.58); X.quadraticCurveTo(-.17, -.13, 0, 0); X.fillStyle = 'rgba(90,150,255,.9)'; X.fill();
  X.beginPath(); X.moveTo(0, -.02); X.quadraticCurveTo(.09, -.1, 0, -.36); X.quadraticCurveTo(-.09, -.1, 0, -.02); X.fillStyle = '#fff1b0'; X.fill(); X.restore();
  lightPool(x, y - .25 * s, z, 1.1 * s, '255,180,90', .4);
}
function burner(x, z, on = true) { // workbench lamp
  setLayer(z, 0); rect(x - .1, -1.05, .2, .23); fillInk(col('#7d808c'), 2.4, PLUM); rect(x - .04, -1.12, .08, .08); fillInk(col('#5d606c'), 2, PLUM);
  if (on) flame(x, -1.12, z, .75);
}
function blowpipe(p, len, r, c, shape = 'ball', glass = .8) { // pipe from mouth + glowing bubble
  const f = p.face || 1, q = (p.h || 1.75) / 1.75, mx = p.x + f * .1 * q, my = -1.37 * q, ex = mx + f * len, ey = my + .3 * q;
  setLayer(p.z, 0); X.beginPath(); X.moveTo(mx, my); X.lineTo(ex, ey); X.strokeStyle = PLUM; X.lineWidth = .05 + 2 / S; X.stroke(); X.strokeStyle = col('#a9b4c0', 0, 0); X.lineWidth = .035; X.stroke();
  if (r > 0) { bauble(ex + f * r * .95, ey, p.z, r, c, { shape, glass, cap: false }); lightPool(ex + f * r, ey, p.z, r * 2.2, '255,170,90', .3); }
  return [ex + f * r, ey];
}
function coin(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * Math.abs(Math.cos(T * 4 + x * 3)) * .7 + .3 * k, k);
  ell(0, 0, r, r); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); ell(0, 0, r * .68, r * .68); X.strokeStyle = col('#c8901a', 0, 0); X.lineWidth = r * .12; X.stroke(); X.restore(); }
function coinRain(t0, z, n = 26, x0 = 0, spread = 3) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.2; if (dd < 0) continue; const y = -4.5 + dd * dd * 4.5 + rnd(i) * .5; if (y > -.08) continue; coin(x0 + (rnd(i * 3) - .5) * spread, y, z, .1); }
  const pile = clamp(d / 2, 0, 1); for (let i = 0; i < 18 * pile; i++) coin(x0 + (rnd(i * 9 + 1) - .5) * spread * .6, -.08 - (i % 4) * .05, z + .1, .1); }
function crown(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath();
  X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  for (const [cx, cc] of [[-.25, '#c8282e'], [0, '#2f6fd0'], [.25, '#3d8a5a']]) { ell(cx, -.1, .06, .06); X.fillStyle = cc; X.fill(); } X.restore(); }
function pedestal(x, z, top = -1.0) { setLayer(z, 0); rect(x - .32, top, .64, -top); fillInk(col('#d9d2c2'), 3, PLUM); rect(x - .42, top - .06, .84, .1); fillInk(col('#cfc6b4'), 2.4, PLUM);
  rect(x - .45, -.1, .9, .1); fillInk(col('#cfc6b4'), 2.4, PLUM); X.beginPath(); X.roundRect(x - .36, top - .2, .72, .16, .06); fillInk(col('#a8203a'), 2.4, PLUM); }
function priceTag(x, y, z, t0, txt, fill = '#ffffff') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(Math.sin(T * 3 + x) * .08); X.scale(k, k);
  X.beginPath(); X.moveTo(-.35, -.18); X.lineTo(.25, -.18); X.lineTo(.4, 0); X.lineTo(.25, .18); X.lineTo(-.35, .18); X.closePath(); X.fillStyle = fill; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, -.04, .07); X.restore(); X.textAlign = 'left'; }
function fumes(x, y, z, t0, n = 7, c = '120,200,90') { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const u = ((d * .5 + i / n) % 1); const px = x + Math.sin(u * 6 + i) * .25, py = y - u * 1.6, r = .12 + u * .3;
    ell(px, py, r, r * .8); X.fillStyle = `rgba(${c},${.6 * (1 - u)})`; X.fill(); X.strokeStyle = `rgba(36,23,38,${.6 * (1 - u)})`; X.lineWidth = 2 / S; X.stroke(); } }
function sandPile(x, z, w = 1.6, h = .7) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w, 0); X.quadraticCurveTo(x - w * .3, -h * 1.3, x, -h); X.quadraticCurveTo(x + w * .3, -h * 1.3 + .1, x + w, 0); X.closePath(); fillInk(col('#e6cf96'), 3, PLUM);
  for (let i = 0; i < 18; i++) { ell(x + (rnd(i) - .5) * w * 1.2, -rnd(i * 3) * h * .8, .025, .025); X.fillStyle = col('#c9ae72', 0, 0); X.fill(); } }
function balance(x, z, tilt) { // scale with two pans
  setLayer(z, 0); rect(x - .5, -.9, 1.0, .08); fillInk(col('#7a5a3a'), 2.4, PLUM); rect(x - .05, -2.0, .1, 1.1); fillInk(col('#c9a24a'), 2.4, PLUM);
  const L = .95, px = x, py = -2.0, a = tilt; const lx = px - Math.cos(a) * L, ly = py - Math.sin(a) * L, rx = px + Math.cos(a) * L, ry = py + Math.sin(a) * L;
  X.beginPath(); X.moveTo(lx, ly); X.lineTo(rx, ry); X.strokeStyle = PLUM; X.lineWidth = .07 + 3 / S; X.stroke(); X.strokeStyle = col('#d8b04a', 0, 0); X.lineWidth = .07; X.stroke();
  ell(px, py, .07, .07); X.fillStyle = col('#d8b04a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
  const pans = []; for (const [hx_, hy_] of [[lx, ly], [rx, ry]]) { const py2 = hy_ + .55; X.beginPath(); X.moveTo(hx_, hy_); X.lineTo(hx_ - .3, py2); X.moveTo(hx_, hy_); X.lineTo(hx_ + .3, py2); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
    X.beginPath(); X.ellipse(hx_, py2, .38, .1, 0, 0, PI); X.closePath(); fillInk(col('#d8b04a'), 2.4, PLUM); pans.push([hx_, py2]); }
  return pans;
}
function appleBag(x, y, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .32, y); X.lineTo(x - .28, y - .5); X.lineTo(x + .28, y - .5); X.lineTo(x + .32, y); X.closePath(); fillInk(col('#c9a46a'), 2.4, PLUM);
  for (const [dx, dy] of [[-.15, -.52], [.12, -.55], [0, -.66]]) bauble(x + dx, y + dy, z, .13, '#c8282e', { shape: 'apple', glass: 0 });
  setLayer(z, 0); X.font = '800 .15px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('1 kg', x, y - .18); X.textAlign = 'left'; }
function ship(x, z, s = 1) { setLayer(z); X.save(); X.translate(x, Math.sin(T * 1.6) * .08); X.scale(s, s);
  X.beginPath(); X.moveTo(-4, -1.2); X.lineTo(4.2, -1.2); X.lineTo(3.2, .2); X.lineTo(-3.4, .2); X.closePath(); fillInk(col('#5a3a26'), 3, PLUM); rect(-4, -1.35, 8.2, .2); fillInk(col('#e9dfc4'), 2.4, PLUM);
  for (const [mx, mh] of [[-1.8, 6], [1.2, 7]]) { rect(mx - .08, -1.2 - mh, .16, mh); fillInk(col('#4a3020'), 2, PLUM);
    for (let k = 0; k < 2; k++) { const y0 = -1.2 - mh + .5 + k * 2.6; X.beginPath(); X.moveTo(mx - 1.4, y0); X.quadraticCurveTo(mx + .1 + Math.sin(T * 2) * .1, y0 + 1.2, mx - 1.4, y0 + 2.3); X.lineTo(mx + 1.4, y0 + 2.3); X.quadraticCurveTo(mx + 1.9, y0 + 1.2, mx + 1.4, y0); X.closePath(); fillInk(col('#f4efe2'), 2.4, PLUM); } }
  X.restore(); }
function crate(x, y, z, w = .9, h = .6, txt = '') { setLayer(z, 0); rect(x - w / 2, y - h, w, h); fillInk(col('#b08050'), 2.6, PLUM); X.beginPath(); X.moveTo(x - w / 2, y - h / 2); X.lineTo(x + w / 2, y - h / 2); X.strokeStyle = col('#8a5e36'); lw(2); X.stroke();
  if (txt) { X.font = `800 ${h * .3}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, x, y - h * .38); X.textAlign = 'left'; } }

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
const blower = (o) => Object.assign({ c: BLOWC, hat: 'wool', belt: '#3a2a1e', shoe: '#2a1e16', must: '#6a4a30', seed: 3 }, o);
const merchant = (o) => Object.assign({ c: '#2a2e44', hat: 'tophat', belt: '#1c1a22', shoe: '#1c1a22', must: '#4a3020', seed: 21 }, o);

// ---------- worlds ----------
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
function hut() { // glassblower's workshop
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a20'); X.fillRect(0, 0, W, H);
  plankWall(8, '#7a5a40', '#634832');
  windowAt(-2.6, -1.5, 8, 1.3, 1.4, NIGHT > .4 ? '#2a3a78' : '#d6e4f2');
  setLayer(8, 0); rect(-40, -20, 80, 16.1); X.fillStyle = col('#4a3426'); X.fill(); rect(-40, -4.05, 80, .3); X.fillStyle = col('#33241a'); X.fill(); ink(2, PLUM);
  floorBoards('#6a4a32', '#523a26');
  setLayer(8, 0); rect(1.0, -2.3, 3.0, .1); fillInk(col('#5a3c26'), 2, PLUM); rect(1.0, -3.2, 3.0, .1); fillInk(col('#5a3c26'), 2, PLUM);
  for (let i = 0; i < 6; i++) { rect(1.25 + i * .48, -2.6, .2, .3); X.fillStyle = col(['#8fb0c8', '#a0c0a0', '#c8b080'][i % 3]); X.fill(); ink(1.6, PLUM); }
}
function parlor(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#7d5f7a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#6c4f69'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(2.6, -1.4, 8, 1.4, 1.9, NIGHT > .4 ? '#2a3a78' : '#bcd3ea');
  floorBoards('#6a4630', '#523522');
}
function market() {
  sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
  lhouse(-7, 16, 1.0, '#c9b48a'); lhouse(7, 18, 1.1, '#b9a07a'); lawn(10, '#e6ecf2', -60, 60);
}
function stall(x, z) {
  setLayer(z, 0); for (const px of [-1.6, 1.6]) { rect(x + px - .06, -2.9, .12, 2.9); fillInk(col('#6b4a2c'), 2.4, PLUM); }
  for (let i = 0; i < 8; i++) { rect(x - 1.8 + i * .45, -3.2, .45, .42); X.fillStyle = col(i % 2 ? '#f2eee4' : '#c8343a'); X.fill(); } rect(x - 1.8, -3.2, 3.6, .42); ink(2.6, PLUM);
  rect(x - 1.6, -1.0, 3.2, 1.0); fillInk(col('#8a5a34'), 3, PLUM);
  for (let i = 0; i < 14; i++) { const r = i < 9 ? 0 : 1; bauble(x - 1.3 + (i % 9) * .32 + r * .15, -1.12 - r * .2, z - .05, .14, r ? '#8a5a30' : '#c8282e', { shape: r ? 'nut' : 'apple', glass: 0 }); }
}
function harbor() {
  sky(); ridge(1800, '#8aa0b8', -30, 30, 0.0026, 5.3, .35); lawn(900, '#3d6fa0'); lawn(60, '#4a7fb0', -3000, 3000);
  for (let i = 0; i < 30; i++) { setLayer(20 + (i % 5) * 8); const x = -40 + rnd(i) * 80 + Math.sin(T + i) * .3; X.beginPath(); X.moveTo(x, .1); X.quadraticCurveTo(x + .5, -.1, x + 1, .1); X.strokeStyle = col('#a9c8e8'); lw(3); X.stroke(); }
  ship(3, 16, 1);
  lawn(3, '#8a7a66', -60, 60, 0); setLayer(3, 0); rect(-60, 0, 120, .2); X.fillStyle = col('#6a5a46'); X.fill(); ink(2, PLUM);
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
function farWorld(o = {}) {
  if (o.hut) return hut(); if (o.parlor) return parlor(o); if (o.market) return market(); if (o.harbor) return harbor(); if (o.street) return street(); if (o.modern) return modernRoom();
  village();
}
function signpost(x, z, txt) { setLayer(z, 0); rect(x - .06, -1.9, .12, 1.9); fillInk(col('#5a3c22'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .9, -1.9); X.lineTo(x + .75, -1.9); X.lineTo(x + .95, -1.67); X.lineTo(x + .75, -1.44); X.lineTo(x - .9, -1.44); X.closePath(); fillInk(col('#e9dfc4'), 2.4, PLUM);
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2a22'); X.fillText(txt, x, -1.56); X.textAlign = 'left';
  rect(x - .9, -1.95, 1.75, .07); X.fillStyle = col('#f4f7fb'); X.fill(); }
function ledger(x, y, z, t, tW, t1848, tDutz) { // order book page
  setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04);
  rect(-1.15, -.85, 2.3, 1.7); fillInk(col('#6a3a26'), 3, PLUM); rect(-1.05, -.78, 1.02, 1.56); fillInk(col('#f1e6c8'), 2, PLUM); rect(.03, -.78, 1.02, 1.56); fillInk(col('#efe2c0'), 2, PLUM);
  X.beginPath(); for (let i = 0; i < 9; i++) { X.moveTo(-.98, -.6 + i * .16); X.lineTo(-.1, -.6 + i * .16); X.moveTo(.1, -.6 + i * .16); X.lineTo(.98, -.6 + i * .16); } X.strokeStyle = col('#c9b48a', 0, 0); X.lineWidth = 1.4 / S; X.stroke();
  X.fillStyle = col('#2a2440', 0, 0); X.font = '800 .17px Poppins'; X.textAlign = 'left';
  const write = (txt, px, py, t0, dur) => { const n = Math.floor(clamp((t - t0) / dur, 0, 1) * txt.length); if (n > 0) X.fillText(txt.slice(0, n), px, py); };
  write('1848', -.95, -.5, t1848 - .1, .5); write('6 Dutzend', .12, -.5, tDutz - .3, .6); write('Weihnachts-', .12, -.18, tDutz + .2, .5); write('kugeln', .12, .0, tDutz + .6, .4);
  X.font = '800 .11px Poppins'; write('Kugeln, versch.', -.95, -.2, t1848 + .5, .8); write('Größen', -.95, -.04, t1848 + 1.2, .5);
  X.restore();
  // quill
  const qx = x + .3 + Math.sin(t * 9) * .12, qy = y - .35 + Math.cos(t * 7) * .05; setLayer(z - .1, 0); X.beginPath(); X.moveTo(qx, qy); X.quadraticCurveTo(qx + .5, qy - .7, qx + .9, qy - 1.2); X.quadraticCurveTo(qx + .45, qy - .5, qx, qy); fillInk(col('#f4f0e8'), 2.4, PLUM);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n);
  const bh = B('hook'), bs = B('setting'), bpr = B('problem'), bi = B('idea'), bb = B('blow'), bw = B('why'), bo = B('order'), bsi = B('silver'), bwo = B('woolworth'), bwl = B('world'), bp = B('payoff');
  const w = (s, f) => wt(s, f || 0);
  const tApfel = w('Apfel'), tGlas = w('Glas'), tUnd = w('Und'), tArmut = w('Armut'),
    tDorf = w('Dorf'), tLauscha = w('Lauscha'), tGeblasen = w('geblasen'), t1597 = w('1597'),
    tBaum = w('Baum'), tDoch = w('Doch'), tTeuer = w('teuer'), tUnd2 = w('Und', tTeuer), tBitter = w('bitterarm'),
    tLeisten = w('leisten'), tAlso = w('Also'), tIdee = w('Idee'), tPuste = w('puste'),
    tBlaest = w('bläst'), tNuesse = w('Nüsse', bb.s), tFeder = w('Federleicht'), tGlaenz = w('glänzend'), tUmsonst = w('umsonst'), tDenn = w('Denn'), tSand = w('Sand'),
    tWeisst = w('Weißt'), tObst = w('Obst', bw.s), tLuxus = w('Luxus'), tAber = w('Aber'), tJeder = w('jeder'), tNot = w('Not'), tGesch = w('Geschäft'),
    t1848 = w('1848'), tBest = w('Bestellung'), tSechs = w('sechs'), tDutz = w('Dutzend'),
    tInnen = w('innen'), tZuerst = w('Zuerst'), tBlei = w('Blei'), tGiftig = w('giftig'), tSpaeter = w('Später'), tSilber = w('Silbernitrat'),
    t1880 = w('1880'), tKugeln = w('Kugeln', bwo.s), tEr = w('Er', bwo.s), tAmerika = w('Amerika'), tMacht = w('macht'), tVerm = w('Vermögen'),
    tHeute = w('Heute'), tWelt = w('Welt'),
    tIron = w('Ironische'), tKugel3 = w('Kugel', bp.s), tKostet = w('kostet'), tMehr = w('mehr', bp.s), tKilo = w('Kilo'), tNotl = w('Notlösung'), tLux2 = w('Luxus', bp.s);
  KICKS = [{ t: tGlas, a: 10 }, { t: tArmut, a: 14 }, { t: t1597, a: 7 }, { t: tTeuer, a: 10 }, { t: tIdee, a: 9 }, { t: tLuxus, a: 9 }, { t: tGesch, a: 8 }, { t: t1848, a: 9 }, { t: tGiftig, a: 12 }, { t: tVerm, a: 10 }, { t: tMehr, a: 12 }, { t: tLux2, a: 16 }];
  TREMORS = [{ a: tBitter - .1, b: tBitter + .8, amp: 3 }, { a: tGiftig - .2, b: tSpaeter, amp: 4 }, { a: tKilo - .3, b: tKilo + .6, amp: 3 }];
  DANGER = [tGiftig - .1];
  const glassOrn = (t0) => (i, px, py, z) => bauble(px, py + .12, z, .13, BCOL[i % BCOL.length], { glass: 1, str: .1, k: t0 ? eob(clamp((T - t0 - i * .04) / .3, 0, 1)) : 1 });
  const appleOrn = (i, px, py, z) => i % 3 === 2 ? bauble(px, py + .12, z, .1, '#8a5a30', { shape: 'nut', glass: 0, str: .08 }) : bauble(px, py + .14, z, .13, '#c8282e', { shape: 'apple', glass: 0, str: .08 });
  SHOTS = [
    // 0 hook: apple on the tree turns into glass; then the poor glassblower
    { s: 0, e: bs.s, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: 0, x: -.4, y: -2.1, z: -4.6, hy: 40, roll: -3 }, { t: tGlas, x: -.4, y: -2.1, z: -5.0, hy: 40, roll: -3.5 }, { t: tUnd - .1, x: .2, y: -1.7, z: -6.4, hy: 150, roll: 2 }, { t: bs.s, x: .3, y: -1.7, z: -6.8, hy: 150, roll: 2.5 }]),
      draw: t => { bgPass({ parlor: true }); warmGlow(.35);
        xtree(-.5, .2, 1, { star: true, orn: t < tGlas ? appleOrn : glassOrn(0) });
        if (t > tGlas) sparkle(-.3, -2.0, .1, tGlas, .6, 8);
        if (t > tUnd - .3) person(blower({ x: 1.35, z: -.2, face: -1, expr: t > tArmut - .1 ? 'worried' : 'neutral', pose: t > tArmut - .1 ? 'shock' : 'idle' }));
        if (t > tArmut) qmarks(1.35, -2.6, -.2, tArmut, 3, .38); } },
    // 1 setting: snowy Thuringian forest village, signpost Lauscha
    { s: bs.s, e: bpr.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: bs.s, x: 2, y: -4.2, z: -34, hy: 330, roll: -2 }, { t: tDorf, x: 1, y: -2.4, z: -16, hy: 260, roll: -2.4 }, { t: tGeblasen, x: .8, y: -1.7, z: -9.5, hy: 220, roll: 2 }, { t: bpr.s, x: .8, y: -1.7, z: -8.8, hy: 220, roll: 2.4 }]),
      draw: t => { bgPass({}); const m = ramp(t, tDorf - .4, 2.6);
        signpost(-1.9, .6, 'Lauscha');
        person(blower({ x: -3 + m * 3.6, z: -.6, face: 1, walk: m < .98 ? t * 7 : null, expr: 'smile', pose: 'idle' }));
        if (t > t1597) bubbleText(1.9, -2.6, -.6, t1597, 'seit 1597', .55, '#ffe14d');
        snowfall(110); } },
    // 2a problem: tree hung with apples & nuts
    { s: bpr.s, e: tDoch - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bpr.s, x: 0, y: -1.8, z: -7.2, hy: 160, roll: 2 }, { t: tDoch, x: 0, y: -1.8, z: -6.4, hy: 160, roll: 2.6 }]),
      draw: t => { bgPass({ parlor: true }); xtree(0, .3, 1, { orn: appleOrn, n: Math.min(16, Math.floor((t - bpr.s) / .12)) });
        person({ x: -1.15, z: -.3, face: 1, c: '#7a3a4a', hat: 'bun', seed: 31, expr: 'smile', pose: t > tBaum - .4 ? 'point' : 'idle' }); } },
    // 2b: market stall – apples are expensive
    { s: tDoch - .05, e: tUnd2 - .05, light: () => ({ gold: .1 }), cam: t => keys(t, [{ t: tDoch, x: 0, y: -1.7, z: -7.6, hy: 200, roll: -2 }, { t: tUnd2, x: 0, y: -1.7, z: -6.8, hy: 200, roll: -3 }]),
      draw: t => { bgPass({ market: true }); stall(0, .6);
        person(blower({ x: -1.0, z: -.4, face: 1, expr: t > tTeuer ? 'shock' : 'neutral', pose: t > tTeuer ? 'shock' : 'idle' }));
        person({ x: 1.1, z: .2, face: -1, c: '#4a5a3a', hat: 'fedora', seed: 32, expr: 'smile' });
        priceTag(.6, -2.2, .4, tTeuer - .15, 'teuer!', '#ffe14d'); snowfall(60); } },
    // 2c: glassblower turns out his empty pockets
    { s: tUnd2 - .05, e: bi.s, light: () => ({ gold: .25 }), cam: t => keys(t, [{ t: tUnd2, x: 0, y: -1.5, z: -5.6, hy: 260, roll: 2 }, { t: bi.s, x: 0, y: -1.5, z: -4.9, hy: 260, roll: 3 }]),
      draw: t => { bgPass({ hut: true });
        person(blower({ x: 0, z: 0, face: 1, expr: t > tBitter - .1 ? 'worried' : 'neutral', pose: t > tBitter - .1 ? 'hold' : 'idle', hatLift: 0 }));
        if (t > tBitter - .1) { setLayer(0, 0); for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .28, -.82, .1, .14, 0, 0, PI); X.closePath(); fillInk(col('#e9dfc4'), 2.4, PLUM); } }
        if (t > tBitter) { puff(0, 0, tBitter, .12, -.2); qmarks(0, -2.4, -.1, tBitter + .2, 1, .3); } } },
    // 3 idea: bare tree, question marks, then the lightbulb moment
    { s: bi.s, e: bb.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: bi.s, x: .3, y: -1.6, z: -8.2, hy: 200, roll: -2 }, { t: tIdee, x: .3, y: -1.6, z: -7.4, hy: 200, roll: -3 }, { t: bb.s, x: .2, y: -1.6, z: -6.8, hy: 200, roll: 3 }]),
      draw: t => { bgPass({ hut: true }); xtree(1.7, .4, .7, {});
        table(.4, .3, 1.4); burner(.4, .3, t > tPuste - .3);
        const idea = t > tIdee - .1;
        person(blower({ x: -.6, z: -.2, face: 1, expr: idea ? 'grin' : (t > tLeisten ? 'worried' : 'neutral'), pose: t > tPuste ? 'push' : (idea ? 'up' : 'idle') }));
        if (t > tLeisten && t < tAlso + .3) qmarks(-.6, -2.4, -.2, tLeisten, 3, .3);
        if (idea) sparkle(-.6, -2.3, -.2, tIdee - .1, .5, 7);
        if (t > tPuste) blowpipe({ x: -.6, z: -.2, face: 1 }, .7, .12 * ramp(t, tPuste, .8) + .02, '#e8c0a0');
      } },
    // 4a blow: an apple of glass grows at the pipe, then a nut
    { s: bb.s, e: tFeder - .05, capY: 1640, light: () => ({ night: .35 }), cam: t => keys(t, [{ t: bb.s, x: -.3, y: -1.4, z: -5.4, hy: 140, roll: 2 }, { t: tFeder, x: -.25, y: -1.4, z: -4.9, hy: 140, roll: 3 }]),
      draw: t => { bgPass({ hut: true }); table(-.1, .3, 2.0); burner(.35, .25); warmGlow(.25);
        const p = { x: -.85, z: 0, face: 1 }; person(blower(Object.assign({ expr: 'neutral', pose: 'push' }, p)));
        const g = ramp(t, tBlaest, 1.0); blowpipe(p, .62, .06 + .2 * g, '#d8383a', g > .5 ? 'apple' : 'ball', 1);
        if (t > tNuesse - .1) bauble(.6, -.98, .3, .14, '#a86a30', { shape: 'nut', glass: 1, k: eob(clamp((t - tNuesse + .1) / .3, 0, 1)) });
        if (t > tNuesse + .4) bauble(.82, -.98, .3, .14, '#d8383a', { shape: 'apple', glass: 1, k: eob(clamp((t - tNuesse - .4) / .3, 0, 1)) }); } },
    // 4b: shelf fills with shiny glass – light, glossy, almost free
    { s: tFeder - .05, e: tDenn - .05, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tFeder, x: 0, y: -1.8, z: -5.4, hy: 120, roll: -2 }, { t: tDenn, x: 0, y: -1.8, z: -4.8, hy: 120, roll: -3 }]),
      draw: t => { bgPass({ hut: true }); setLayer(.6, 0); for (const sy of [-2.4, -1.6]) { rect(-1.5, sy, 3, .09); fillInk(col('#5a3c26'), 2.4, PLUM); }
        for (let i = 0; i < 16; i++) { const row = i < 8 ? 0 : 1, sx = -1.3 + (i % 8) * .37, sy = row ? -1.6 : -2.4; const k = eob(clamp((t - tFeder - i * .08) / .25, 0, 1));
          bauble(sx, sy - .15, .6, .14, BCOL[i % BCOL.length], { shape: i % 5 === 3 ? 'apple' : (i % 5 === 1 ? 'nut' : 'ball'), glass: 1, k }); }
        person(blower({ x: -.1, z: -.4, face: 1, expr: 'grin', pose: t > tGlaenz ? 'cheer' : 'idle' }));
        if (t > tGlaenz) { sparkle(-.8, -2.6, .55, tGlaenz, .4, 6); sparkle(.9, -1.8, .55, tGlaenz + .2, .4, 6); }
        if (t > tUmsonst - .1) priceTag(.85, -1.1, -.6, tUmsonst - .1, 'fast gratis', '#bde8a8'); } },
    // 4c: plenty of sand
    { s: tDenn - .05, e: bw.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tDenn, x: .3, y: -1.5, z: -7.2, hy: 220, roll: 2 }, { t: bw.s, x: .3, y: -1.5, z: -6.6, hy: 220, roll: 3 }]),
      draw: t => { bgPass({}); sandPile(1.2, .4, 1.3, .9 + .1 * ramp(t, tSand, .6));
        person(blower({ x: -.5, z: -.2, face: 1, expr: 'grin', pose: 'point' }));
        if (t > tSand) bubbleText(1.2, -1.9, .3, tSand, 'Sand', .6, '#ffe14d'); snowfall(70); } },
    // 5a why: fruit = luxury (crown on an apple)
    { s: bw.s, e: tAber - .05, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.5, z: -5.4, hy: 160, roll: -2 }, { t: tAber, x: 0, y: -1.5, z: -4.4, hy: 160, roll: -3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a3a4a', wall2: '#5a2e3e' }); lightPool(0, -1.4, 0, 1.6, '255,220,150', .45);
        if (t < tObst) qmarks(0, -2.4, 0, tWeisst, 3, .35);
        if (t > tObst - .2) { pedestal(0, 0, -1.0); bauble(0, -1.38, 0, .2, '#c8282e', { shape: 'apple', glass: 0, k: eob(clamp((t - tObst + .2) / .3, 0, 1)) }); }
        if (t > tLuxus - .15) { const k = clamp((t - tLuxus + .15) / .25, 0, 1); crown(0, lerp(-2.6, -1.62, sst(k)), 0, .5); label(0, -2.35, 0, tLuxus, 'LUXUS', .32); sparkle(0, -1.7, 0, tLuxus, .4, 6); } } },
    // 5b: but glass blowing – almost everyone could do it; business!
    { s: tAber - .05, e: bo.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tAber, x: .2, y: -1.6, z: -12.5, hy: 260, roll: 2 }, { t: bo.s, x: .2, y: -1.6, z: -11.8, hy: 260, roll: 2.6 }]),
      draw: t => { bgPass({ hut: true }); table(0, .5, 5.6);
        for (let i = 0; i < 4; i++) { const k = ramp(t, tAber - .3 + i * .12, .3); if (k <= 0) continue; const px = -1.95 + i * 1.25;
          burner(px + .62, .5); const p = { x: px, z: .1 + (i % 2) * .05, face: 1, hat: ['wool', 'cap', 'scarf', 'flatcap'][i] === 'flatcap' ? 'cap' : ['wool', 'cap', 'scarf', 'wool'][i], c: ['#6a5848', '#5a6a5a', '#7a4a3a', '#4a5a6a'][i], seed: 40 + i, must: i % 2 ? undefined : '#6a4a30' };
          person(blower(Object.assign({ expr: t > tGesch ? 'grin' : 'neutral', pose: 'push', y: (1 - k) * 2.5 }, p)));
          if (k > .9) blowpipe(p, .45, .1 + .03 * Math.sin(t * 4 + i), BCOL[i]); }
        if (t > tGesch - .1) { coinRain(tGesch - .1, -.6, 24, 0, 4.6); label(0, -3.1, -.6, tGesch, 'GESCHÄFT!', .4); } } },
    // 6a order: the order book of 1848
    { s: bo.s, e: tSechs - .05, light: () => ({ gold: .4 }), cam: t => keys(t, [{ t: bo.s, x: 0, y: -1.6, z: -6.0, hy: 0, roll: -2 }, { t: tSechs, x: .1, y: -1.6, z: -5.4, hy: 0, roll: -3 }]),
      draw: t => { bgPass({ hut: true }); lightPool(0, -1.3, 0, 1.8, '255,220,150', .35); ledger(0, -1.35, 0, t, 0, t1848, tDutz);
        if (t > t1848) label(0, -2.45, 0, t1848, '1848', .45); } },
    // 6b: six dozen = 72 baubles pop onto a tray
    { s: tSechs - .05, e: bsi.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: tSechs, x: 0, y: -1.9, z: -6.8, hy: 60, roll: 2 }, { t: bsi.s, x: 0, y: -1.9, z: -6.2, hy: 60, roll: 3 }]),
      draw: t => { bgPass({ hut: true }); setLayer(.2, 0); rect(-1.45, -2.65, 2.9, 1.65); fillInk(col('#8a5e36'), 3, PLUM); rect(-1.35, -2.55, 2.7, 1.45); X.fillStyle = col('#3a2a24'); X.fill();
        let n = 0; for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) { const k = eob(clamp((t - tSechs - n * .018) / .2, 0, 1)); bauble(-1.2 + c * .218, -2.38 + r * .238, .2, .085, BCOL[(r + c) % BCOL.length], { glass: 1, k, cap: true }); n++; }
        if (t > tDutz + .2) label(0, -2.85, .2, tDutz + .2, '6 × 12 = 72', .26, '#ffffff'); } },
    // 7a silver: shine from the inside – clear glass ball
    { s: bsi.s, e: tZuerst - .05, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: bsi.s, x: -.4, y: -1.5, z: -5.8, hy: 120, roll: -2 }, { t: tZuerst, x: -.4, y: -1.5, z: -5.2, hy: 120, roll: -3 }]),
      draw: t => { bgPass({ hut: true }); table(0, .3, 2.4); burner(1.0, .25);
        person(blower({ x: -.9, z: -.1, face: 1, expr: 'neutral', pose: 'hold' }));
        bauble(-.15, -1.25, -.15, .3, '#c8dce8', { glass: .6 }); if (t > tInnen) { label(-.15, -1.75, -.15, tInnen, 'innen', .2, '#ffffff'); } } },
    // 7b: molten lead – toxic!
    { s: tZuerst - .05, e: tSpaeter - .05, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: tZuerst, x: -.4, y: -1.5, z: -5.6, hy: 120, roll: 2 }, { t: tSpaeter, x: -.4, y: -1.5, z: -5.0, hy: 120, roll: 3.5 }]),
      draw: t => { bgPass({ hut: true }); table(0, .3, 2.4); burner(1.0, .25);
        const tox = t > tGiftig - .1; person(blower({ x: -.9, z: -.1, face: 1, expr: tox ? 'shock' : 'neutral', pose: tox ? 'shock' : 'hold', lean: tox ? -8 : 0 }));
        const g = ramp(t, tBlei - .3, .6); bauble(-.15, -1.25, -.15, .3, g > .5 ? '#8a8e98' : '#c8dce8', { glass: .6 - .3 * g });
        if (t > tBlei - .3) label(-.15, -1.75, -.15, tBlei - .3, 'Blei', .2, '#d0d4dc');
        if (tox) { fumes(-.15, -1.5, -.2, tGiftig - .1, 7); label(.9, -2.4, -.2, tGiftig, 'GIFTIG!', .3, '#9ce07a'); } } },
    // 7c: silver nitrate – mirror shine
    { s: tSpaeter - .05, e: bwo.s, light: () => ({ night: .35 }), cam: t => keys(t, [{ t: tSpaeter, x: 0, y: -1.5, z: -4.4, hy: 40, roll: -2 }, { t: bwo.s, x: 0, y: -1.5, z: -3.9, hy: 40, roll: -3 }]),
      draw: t => { bgPass({ hut: true }); lightPool(0, -1.4, 0, 1.4, '220,230,255', .5);
        const k = ramp(t, tSilber - .2, .5); bauble(0, -1.4, 0, .45, k > .5 ? '#e2e6ee' : '#8a8e98', { glass: .5 + .5 * k });
        if (t > tSilber) { sparkle(0, -1.4, 0, tSilber, .6, 8); label(0, -2.2, 0, tSilber, 'Silbernitrat', .22, '#ffffff'); }
        if (t > tSilber) for (let i = 0; i < 3; i++) { setLayer(0, 0); X.save(); X.globalAlpha = .7; ell(-.16 + i * .02, -1.58, .07 - i * .015, .04, -.6); X.fillStyle = '#ffffff'; X.fill(); X.restore(); } } },
    // 8a woolworth: an American merchant discovers the baubles
    { s: bwo.s, e: tEr - .05, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bwo.s, x: .1, y: -1.6, z: -9.0, hy: 220, roll: 2 }, { t: tEr, x: .1, y: -1.6, z: -8.2, hy: 220, roll: 3 }]),
      draw: t => { bgPass({ hut: true }); setLayer(.6, 0); for (const sy of [-2.4, -1.6]) { rect(-.2, sy, 2.2, .09); fillInk(col('#5a3c26'), 2.4, PLUM); }
        for (let i = 0; i < 12; i++) bauble(-.02 + (i % 6) * .36, (i < 6 ? -2.4 : -1.6) - .15, .6, .14, BCOL[i % BCOL.length], { glass: 1 });
        person(blower({ x: 1.35, z: 0, face: -1, expr: 'smile' }));
        const m = ramp(t, bwo.s, 1.4); person(merchant({ x: -2.4 + m * 1.5, z: -.3, face: 1, walk: m < .98 ? t * 7 : null, expr: t > tKugeln - .2 ? 'grin' : 'neutral', pose: t > tKugeln - .2 ? 'point' : 'idle' }));
        if (t > t1880) bubbleText(-.6, -2.85, -.3, t1880, 'um 1880', .5, '#ffe14d');
        if (t > tKugeln - .2) sparkle(.9, -2.2, .5, tKugeln - .2, .5, 7); } },
    // 8b: crates shipped to America
    { s: tEr - .05, e: tMacht - .05, light: () => ({ gold: .45 }), cam: t => keys(t, [{ t: tEr, x: -.5, y: -2.2, z: -12, hy: 260, roll: -2 }, { t: tMacht, x: .5, y: -2.2, z: -11, hy: 260, roll: -3 }]),
      draw: t => { bgPass({ harbor: true });
        for (let i = 0; i < 4; i++) { const k = ramp(t, tEr + i * .25, .5); crate(-2.4 + (i % 2) * 1.0, -(i > 1 ? .62 : 0) - (1 - k) * 3, .6, .95, .6, 'Glas'); }
        person(merchant({ x: 1.2, z: .2, face: -1, expr: 'grin', pose: t > tAmerika - .2 ? 'wave' : 'idle' }));
        if (t > tAmerika - .1) bubbleText(1.9, -2.8, .2, tAmerika - .1, 'Amerika!', .55, '#ffe14d'); } },
    // 8c: a fortune
    { s: tMacht - .05, e: bwl.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tMacht, x: 0, y: -1.5, z: -5.6, hy: 200, roll: 2 }, { t: bwl.s, x: 0, y: -1.5, z: -4.8, hy: 200, roll: 3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#5a6a4a', wall2: '#4a5a3c' });
        person(merchant({ x: 0, z: 0, face: 1, expr: 'grin', pose: t > tVerm - .1 ? 'cheer' : 'idle', jump: t > tVerm ? -Math.abs(Math.sin(t * 7)) * .12 : 0 }));
        coinRain(tVerm - .3, -.3, 30, 0, 3.2); } },
    // 9 world: night street, a decorated tree in every window
    { s: bwl.s, e: bp.s, light: () => ({ night: .85 }), cam: t => keys(t, [{ t: bwl.s, x: -3, y: -6, z: -34, hy: 200, roll: 2 }, { t: bp.s, x: 2, y: -6, z: -30, hy: 200, roll: 3 }]),
      draw: t => { bgPass({ street: true });
        for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3; for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) {
          const on = t > tHeute + (i * 4 + (wx > 0 ? 1 : 0) + (wy > -h + 3 ? 2 : 0)) * .05; if (!on) continue; setLayer(40, 0); rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = '#ffcf78'; X.fill(); ink(2.4, PLUM);
          const s = .36, tx = x + wx, ty = wy + 1.55; xtree(tx, 40, s, { y: ty, orn: (k, px, py, z) => { if (k % 2) return; setLayer(z, 0); ell(px, py, .07, .07); X.fillStyle = BCOL[k % BCOL.length]; X.fill(); } }); } }
        snowfall(110); } },
    // 10a payoff: scale – one glass ball vs a kilo of apples
    { s: bp.s, e: tNotl - .25, light: () => ({ night: .4 }), cam: t => keys(t, [{ t: bp.s, x: .3, y: -1.7, z: -8.8, hy: 120, roll: 2 }, { t: tKostet, x: .3, y: -1.7, z: -8.0, hy: 120, roll: 2.6 }, { t: tNotl, x: .3, y: -1.7, z: -7.6, hy: 120, roll: 3.4 }]),
      draw: t => { bgPass({ modern: true }); table(0, .3, 2.6, '#c99a62');
        const tilt = t > tMehr - .1 ? lerp(0, .32, eob(clamp((t - tMehr + .1) / .5, 0, 1))) : .0;
        const pans = balance(0, .3, -tilt);
        const [lp, rp] = pans; bauble(lp[0], lp[1] - .21, .3, .2, '#c8282e', { glass: 1 }); appleBag(rp[0], rp[1], .3);
        priceTag(lp[0], lp[1] - .75, .25, tKostet - .1, '€€€', '#ffe14d'); priceTag(rp[0], rp[1] - 1.05, .25, tKilo, '€', '#ffffff');
        if (t < tKugel3) qmarks(0, -2.9, .3, tIron - .1, 3, .3);
        person({ x: 1.55, z: -.6, face: -1, c: '#3a6a9a', hat: 'beanie', seed: 70, expr: t > tMehr ? 'shock' : 'neutral', pose: t > tMehr ? 'shock' : 'idle' }); } },
    // 10b: the emergency fix became the luxury – crown moves onto the glass ball
    { s: tNotl - .25, e: bp.e, light: () => ({ gold: .3, night: .2 }), cam: t => keys(t, [{ t: tNotl, x: .1, y: -1.5, z: -6.4, hy: 170, roll: -2 }, { t: tLux2, x: .1, y: -1.6, z: -5.6, hy: 170, roll: -3 }, { t: bp.e, x: .1, y: -1.6, z: -5.3, hy: 170, roll: -3.4 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a3a4a', wall2: '#5a2e3e' }); lightPool(.6, -1.4, 0, 1.6, '255,220,150', .45);
        pedestal(.75, 0, -1.0); bauble(.75, -1.42, 0, .22, '#c8282e', { glass: 1 });
        const k = clamp((t - tLux2 + .2) / .25, 0, 1); crown(.75, lerp(-3.2, -1.7, sst(k)), 0, .5); if (t > tLux2) { sparkle(.75, -1.7, 0, tLux2, .45, 7); label(.75, -2.45, 0, tLux2, 'LUXUS', .32); }
        person(blower({ x: -.55, z: -.3, face: 1, expr: t > tLux2 + .3 ? 'neutral' : 'smile', pose: 'hold' }));
        bauble(-.17, -1.0, -.35, .13, '#c8282e', { shape: 'apple', glass: 0 }); } },
  ];
}
build();
window.render = render;
