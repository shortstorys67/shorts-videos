// Der erste Adventskranz (Hamburg 1839) – story layer on top of engine.js
const COAT = '#2f2b3a';
const KIDC = ['#7a5c45', '#5d6b7a', '#8a6a50', '#6b7a5a', '#7d5a6a', '#5a6f86'];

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
function snowfall(n = 140) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sp = 40 + rnd(i) * 70, x = (rnd(i * 3) * W + Math.sin(T * .8 + i) * 30 + T * 12) % W, y = (rnd(i * 7) * H + T * sp) % H, r = 2 + rnd(i * 9) * 4;
    X.fillStyle = `rgba(255,255,255,${.5 + .5 * rnd(i * 5)})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); }
}
function warmGlow(a) { // full-screen warm candle light
  if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  const g = X.createRadialGradient(W / 2, H * .38, 50, W / 2, H * .45, H * .8); g.addColorStop(0, `rgba(255,190,100,${.5 * a})`); g.addColorStop(1, 'rgba(255,170,80,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
}

// ---------- the wheel / wreath ----------
// o: {x,y,z,r,n,lit,inN,green,ch,ropes,rim,k,popT}
function candle(px, py, ch, cw, lit, i, sc = 1) {
  X.save(); X.translate(px, py); X.scale(sc, sc);
  rect(-cw / 2, -ch, cw, ch); X.fillStyle = col('#f2e8d2', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.2 / S; X.stroke();
  X.beginPath(); X.moveTo(0, -ch); X.lineTo(0, -ch - .03 * ch / .2); X.strokeStyle = '#2a2020'; X.lineWidth = 1.6 / S; X.stroke();
  if (lit) { const fl = 1 + Math.sin(T * 17 + i * 3) * .15, fh = ch * .32 * fl;
    ell(0, -ch - fh * .75, cw * .42, fh * .6); X.fillStyle = '#ffb53a'; X.fill(); ell(0, -ch - fh * .65, cw * .22, fh * .35); X.fillStyle = '#fff3b0'; X.fill(); }
  X.restore();
}
function wheel(o) {
  const x = o.x || 0, y = o.y || 0, z = o.z || 0, r = o.r || .8, n = o.n || 24, k = o.k || .3, ry = r * k;
  const ch = o.ch || .2, cw = o.cw || .07, lit = o.lit || 0, inN = o.inN ?? n, green = o.green || 0;
  setLayer(z, 0);
  const pos = []; for (let i = 0; i < n; i++) { const a = PI / 2 + i / n * 2 * PI; pos.push([x + Math.cos(a) * r, y + Math.sin(a) * ry, Math.sin(a), i]); }
  // ropes
  if (o.ropes) { X.beginPath(); for (const a of [PI * .25, PI * .75, PI * 1.25, PI * 1.75]) { X.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * ry); X.lineTo(x, y - (o.ropes)); } X.strokeStyle = col('#5a4632', 0, 0); X.lineWidth = 3.2 / S; X.stroke(); }
  const drawC = (p) => { const [px, py, , i] = p; if (i >= inN) return; const sc = o.popT ? eob(clamp((T - o.popT - i * (o.popD || .1)) / .25, 0, 1)) : 1; if (sc <= 0) return; candle(px, py, ch, cw, i < lit, i, sc); };
  const back = pos.filter(p => p[2] < 0).sort((a, b) => a[2] - b[2]), front = pos.filter(p => p[2] >= 0).sort((a, b) => a[2] - b[2]);
  back.forEach(drawC);
  // rim + spokes
  if (o.rim !== false) {
    for (let s = 0; s < 8; s++) { const a = s / 8 * 2 * PI; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * ry); X.strokeStyle = col('#6b4a2c', 0, 0); X.lineWidth = r * .07; X.stroke(); }
    ell(x, y, r * .12, ry * .12); X.fillStyle = col('#5a3c22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    ell(x, y, r, ry); X.strokeStyle = PLUM; X.lineWidth = r * .13 + 5 / S; X.stroke(); X.strokeStyle = col('#8a5e36', 0, 0); X.lineWidth = r * .13; X.stroke();
    ell(x, y + r * .03, r, ry); X.strokeStyle = col('#6b4626', 0, 0); X.lineWidth = r * .04; X.stroke();
  }
  // fir garland
  if (green > 0) {
    const M = Math.floor(70 * green);
    for (let j = 0; j < M; j++) { const a = PI / 2 + j / 70 * 2 * PI, gx = x + Math.cos(a) * r, gy = y + Math.sin(a) * ry;
      for (let q = 0; q < 3; q++) { const rr = r * (.07 + rnd(j * 3 + q) * .05);
        ell(gx + (rnd(j + q * 9) - .5) * r * .12, gy + (rnd(j * 5 + q) - .6) * r * .08, rr, rr * .6, rnd(j + q) * 3); X.fillStyle = col(['#2f5a37', '#3a6a40', '#24492c'][q], 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.4 / S; X.stroke(); } }
    if (o.bows) for (const a of [PI / 2, PI * 1.5, PI, 0]) { const bx = x + Math.cos(a) * r, by = y + Math.sin(a) * ry; ell(bx - r * .06, by, r * .06, r * .04); X.fillStyle = col('#c8343a', 0, 0); X.fill(); ell(bx + r * .06, by, r * .06, r * .04); X.fill(); }
  }
  front.forEach(drawC);
  // glow
  if (lit > 0 && !o.noGlow) {
    for (const [px, py, , i] of pos) if (i < Math.min(lit, inN)) lightPool(px, py - ch * 1.25, z, .25 * r / .8 + .1, '255,200,110', .35);
    lightPool(x, y, z, r * 2 * clamp(Math.min(lit, inN) / n, .3, 1) + .4, '255,190,100', .16 * clamp(Math.min(lit, inN) / 6, 0, 1));
  }
}

// ---------- hats ----------
const _hat = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'tophat') { rect(-.62 * hw, top + .08 * HH, 1.24 * hw, .08 * HH); X.fillStyle = col('#1f1c26', 0, 0); X.fill(); X.stroke();
    rect(-.36 * hw, top - .55 * HH, .72 * hw, .65 * HH); X.fillStyle = col('#26222e', 0, 0); X.fill(); X.stroke(); rect(-.36 * hw, top - .02 * HH, .72 * hw, .08 * HH); X.fillStyle = col('#5a4a3a', 0, 0); X.fill(); }
  else if (t === 'beanie') { X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .36 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#d23a3a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .12 * HH); X.fillStyle = col('#f2f2f2', 0, 0); X.fill(); X.stroke(); ell(0, top - .24 * HH, .12 * hw, .12 * hw); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); }
  else if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .42 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#d9cdb4', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .3 * HH); X.lineTo(-.3 * hw, top + .75 * HH); X.strokeStyle = col('#b8282e', 0, 0); X.lineWidth = .04 * hw; X.stroke(); }
  else if (t === 'flatcap') { X.beginPath(); X.ellipse(0, top + .1 * HH, .5 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5048', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.24 * hw, top + .12 * HH, .34 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#3e3630', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'bun') { ell(0, top + .1 * HH, .44 * hw, .22 * HH); X.fillStyle = col('#6a3e26', 0, 0); X.fill(); ell(0, top - .1 * HH, .17 * hw, .14 * HH); X.fill(); X.stroke(); }
  else { X.restore(); return _hat(t, hy, HH, hw, f, lift); }
  X.restore();
};
const wich = (o) => Object.assign({ c: COAT, hat: 'tophat', belt: '#1c1a22', shoe: '#1c1a22', seed: 1 }, o);
const kid = (i, o) => Object.assign({ kid: true, h: 1.18, c: KIDC[i % KIDC.length], hat: i % 3 === 1 ? 'bonnet' : (i % 3 === 2 ? 'hair' : 'flatcap'), shoe: '#3a2a1a', seed: 10 + i }, o);

// ---------- worlds ----------
function plankWall(z, c1, c2, top = -16) {
  setLayer(z, 0); rect(-40, top, 80, -top); X.fillStyle = col(c1); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .55) { X.moveTo(x, top); X.lineTo(x, 0); } X.strokeStyle = col(c2); lw(2); X.stroke();
}
function windowAt(x, y, z, w, h, sky, arch) {
  setLayer(z, 0); X.beginPath();
  if (arch) { X.moveTo(x - w / 2, y); X.lineTo(x - w / 2, y - h + w / 2); X.quadraticCurveTo(x - w / 2, y - h - w * .2, x, y - h - w * .45); X.quadraticCurveTo(x + w / 2, y - h - w * .2, x + w / 2, y - h + w / 2); X.lineTo(x + w / 2, y); X.closePath(); }
  else X.rect(x - w / 2, y - h, w, h);
  X.fillStyle = col(sky); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - h - (arch ? w * .4 : 0)); X.moveTo(x - w / 2, y - h * .5); X.lineTo(x + w / 2, y - h * .5); X.strokeStyle = col('#3a2a20'); lw(4); X.stroke();
  if (!arch) { rect(x - w / 2 - .1, y, w + .2, .14); X.fillStyle = col('#f2f5fa'); X.fill(); ink(2, PLUM); }
}
function floorBoards(c, cl) {
  lawn(8, c, -40, 40, 0);
  for (const z of [7, 5.5, 4, 2.5, 1, -.5, -2, -3.5, -5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col(cl); lw(2.5); X.stroke(); }
}
function hall(o) { // Betsaal of the Rauhes Haus
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#4a3324'); X.fillRect(0, 0, W, H);
  plankWall(8, '#8a6142', '#6d4a31');
  const skyc = NIGHT > .5 ? '#2a3a78' : '#bcd3ea';
  for (const x of [-7, -3, 3, 7]) windowAt(x, -1.4, 8, 1.6, 2.2, skyc);
  setLayer(8, 0); rect(-40, -20, 80, 15.4); X.fillStyle = col('#4a3324'); X.fill(); rect(-40, -4.75, 80, .3); X.fillStyle = col('#3a2618'); X.fill(); ink(2, PLUM);
  floorBoards('#7a5638', '#5e412a');
  setLayer(5, 0); for (const bx of [-6, 3]) { rect(bx, -.5, 3.2, .14); X.fillStyle = col('#5a3c26'); X.fill(); ink(2, PLUM); rect(bx + .2, -.5, .12, .5); X.fill(); rect(bx + 2.9, -.5, .12, .5); X.fill(); }
  setLayer(2.5, 0); for (const bx of [-12, -1.5, 9]) { rect(bx - .15, -14, .3, 9.8); X.fillStyle = col('#3a2618'); X.fill(); }
  rect(-40, -4.5, 80, .35); X.fillStyle = col('#3a2618'); X.fill();
}
function pine(z, x, s) {
  setLayer(z); rect(x - .15 * s, -1 * s, .3 * s, 1 * s); X.fillStyle = col('#4a3424'); X.fill();
  for (let k = 0; k < 3; k++) { const w = (2.6 - k * .7) * s, yb = -.8 * s - k * 1.3 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - 2.1 * s); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(['#2f5a3f', '#356647', '#3c704f'][k]); X.fill(); ink(2.2, PLUM);
    X.beginPath(); X.moveTo(x - w * .3, yb - .5 * s); X.lineTo(x, yb - 2.1 * s); X.lineTo(x + w * .3, yb - .5 * s); X.quadraticCurveTo(x, yb - 1.1 * s, x - w * .3, yb - .5 * s); X.fillStyle = col('#f1f4f8'); X.fill(); }
}
function house(x, z) {
  setLayer(z);
  rect(x - 6, -3.2, 12, 3.2); fillInk(col('#a4573f'), 3, PLUM);
  X.beginPath(); for (const xx of [-6, -3, 0, 3, 6]) { X.moveTo(x + xx, -3.2); X.lineTo(x + xx, 0); } X.moveTo(x - 6, -1.6); X.lineTo(x + 6, -1.6); X.strokeStyle = col('#3a2a22'); lw(6); X.stroke();
  for (const wx of [-4.5, -1.5, 1.5, 4.5]) { if (wx === 1.5) continue; rect(x + wx - .55, -2.6, 1.1, .9); X.fillStyle = GOLD > .3 || NIGHT > .3 ? '#ffd27a' : col('#c9dcef'); X.fill(); ink(2.4, PLUM); }
  rect(x + 1.05, -2, .9, 2); fillInk(col('#5a3a22'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - 7, -3.1); X.lineTo(x - 4.2, -7.6); X.lineTo(x + 4.2, -7.6); X.lineTo(x + 7, -3.1); X.closePath(); fillInk(col('#8d7448'), 3, PLUM);
  X.beginPath(); for (let i = 0; i < 14; i++) { const xx = x - 6.5 + i; X.moveTo(xx, -3.2); X.lineTo(xx + .6 * (i < 7 ? 1 : -1) * .0 + (x - xx) * .35, -7.4); } X.strokeStyle = col('#73603a'); lw(1.6); X.stroke();
  X.beginPath(); X.moveTo(x - 4.6, -7); X.lineTo(x - 4.2, -7.7); X.lineTo(x + 4.2, -7.7); X.lineTo(x + 4.6, -7); X.quadraticCurveTo(x, -6.5, x - 4.6, -7); fillInk(col('#f3f6fa'), 2.4, PLUM);
  rect(x + 2.4, -8.8, .7, 1.6); fillInk(col('#8a4a36'), 2.4, PLUM);
  // sign
  rect(x - 2.6, -3.15, 3.2, .62); fillInk(col('#e9dfc4'), 2.4, PLUM); X.font = '800 .36px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2a22'); X.fillText('Rauhes Haus', x - 1, -2.72); X.textAlign = 'left';
}
function outside() {
  sky();
  ridge(4200, '#8090b2', -160, 150, 0.0012, 2.1, .5);
  ridge(1800, '#b2bdd0', -40, 50, 0.0026, 5.3, .35);
  lawn(600, '#dfe6ee');
  for (let i = 0; i < 12; i++) pine(300, -160 + i * 28 + rnd(i) * 10, 2.4 + rnd(i * 3));
  lawn(200, '#e3e9f0');
  for (const [x, s] of [[-22, 1.4], [-15, 1.1], [16, 1.3], [24, 1.6]]) pine(30, x, s);
  house(2, 14);
  lawn(12, '#e9eef4', -60, 60);
  setLayer(4); X.beginPath(); X.moveTo(-40, .2); X.lineTo(40, .2); X.strokeStyle = col('#c9d3df'); lw(3); X.stroke();
}
function parlor() { // bourgeois living room ~1900
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(6, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#7d5f7a'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#6c4f69'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  rect(-40, -3.6, 80, -12.4); X.fillStyle = col('#5e4558'); X.fill(); ink(2, PLUM); // low ceiling
  windowAt(-2.6, -1.2, 6, 1.4, 1.9, NIGHT > .4 ? '#2a3a78' : '#bcd3ea');
  rect(1.6, -2.9, 1.4, 1.1); fillInk(col('#c9a24a'), 3, PLUM); rect(1.75, -2.75, 1.1, .8); X.fillStyle = col('#7a9a6a'); X.fill();
  floorBoards('#6a4630', '#523522');
}
function church() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#5e5a62'); X.fillRect(0, 0, W, H);
  setLayer(10, 0); rect(-40, -30, 80, 30); X.fillStyle = col('#b9b2a6'); X.fill();
  X.beginPath(); for (let y = -30; y < 0; y += .6) { X.moveTo(-40, y); X.lineTo(40, y); } X.strokeStyle = col('#a59e92'); lw(2); X.stroke();
  const glass = ['#3d5fa8', '#b8382e', '#e0b040', '#3d8a5a'];
  for (const [i, x] of [-6, -2, 2, 6].entries()) { windowAt(x, -2.5, 10, 1.4, 4.5, glass[i], true); }
  floorBoards('#8a8274', '#6f685c');
  setLayer(4, 0); for (const px of [-5.2, 5.2]) { rect(px - .45, -16, .9, 16); fillInk(col('#a8a094'), 3, PLUM); }
  X.beginPath(); X.moveTo(-5.2, -9); X.quadraticCurveTo(0, -14.5, 5.2, -9); X.lineTo(5.2, -16); X.lineTo(-5.2, -16); X.closePath(); X.fillStyle = col('#8f887c'); X.fill(); ink(3, PLUM);
  setLayer(2, 0); for (const bx of [-4.5, .8]) { rect(bx, -.7, 3.7, .7); fillInk(col('#6b4a2c'), 2.4, PLUM); }
}
function street() { // night houses with wreaths in the windows
  sky(); ridge(1800, '#56658a', -40, 50, 0.0026, 5.3, .3); lawn(600, '#cfd8e6');
  const cols = ['#b06a52', '#c49a74', '#8a6a7a', '#9a7a52', '#7a8a9a'];
  setLayer(40);
  for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3;
    rect(x - 3, -h, 6, h); fillInk(col(cols[i % 5]), 2.4, PLUM);
    X.beginPath(); X.moveTo(x - 3.3, -h); X.lineTo(x, -h - 2.6); X.lineTo(x + 3.3, -h); X.closePath(); fillInk(col('#4a4058'), 2.4, PLUM);
    for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) { rect(x + wx - .9, wy, 1.8, 1.6); X.fillStyle = '#ffcf78'; X.fill(); ink(2.4, PLUM); }
  }
  lawn(30, '#dfe6ef');
}
function modernRoom() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(6, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5f7f9a'); X.fill();
  rect(-40, -4.2, 80, -12); X.fillStyle = col('#4d6a84'); X.fill();
  windowAt(2.2, -1.1, 6, 2.0, 2.2, '#26336a');
  // shelf + plant
  rect(-4.2, -2.4, 2.4, .12); fillInk(col('#c99a62'), 2, PLUM); rect(-3.9, -2.85, .5, .45); fillInk(col('#d9604a'), 2, PLUM); rect(-3.2, -2.75, .7, .35); fillInk(col('#e0c060'), 2, PLUM);
  floorBoards('#9a7450', '#7a5a3c');
}
function farWorld(o = {}) {
  if (o.hall) return hall(o); if (o.parlor) return parlor(); if (o.church) return church(); if (o.street) return street(); if (o.modern) return modernRoom();
  outside();
}
function table(x, z, w = 2.2) { setLayer(z, 0); rect(x - w / 2, -.82, w, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - w / 2 + .1, -.7, .1, .7); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.7, .1, .7); X.fill(); ink(2, PLUM);
  ell(x, -.84, w * .32, .05); X.fillStyle = col('#efe6d4'); X.fill(); }
function sofa(x, z, w = 3) { setLayer(z, 0); X.beginPath(); X.roundRect(x - w / 2, -1.25, w, .8, .15); fillInk(col('#3f7a74'), 3, PLUM); X.beginPath(); X.roundRect(x - w / 2 - .15, -.85, w + .3, .55, .12); fillInk(col('#4a8a83'), 3, PLUM);
  rect(x - w / 2, -.3, .12, .3); X.fillStyle = PLUM; X.fill(); rect(x + w / 2 - .12, -.3, .12, .3); X.fill(); }
function slate(x, y, z, n, sc = 1) { // chalk tally board
  setLayer(z, 0); X.translate(x, y); X.scale(sc, sc); X.translate(-x, -y); rect(x - .9, y - .65, 1.8, 1.3); fillInk(col('#7a5232'), 3, PLUM); rect(x - .8, y - .55, 1.6, 1.1); X.fillStyle = col('#2f3a36'); X.fill();
  X.font = '800 .5px Poppins'; X.textAlign = 'center'; X.fillStyle = '#eef2ea'; X.fillText(n, x, y + .17); X.textAlign = 'left';
}

// ---------- shots ----------
function build() {
  const B = n => beat(n);
  const bh = B('hook'), bs = B('setting'), bq = B('question'), bi = B('idea'), bc = B('candles'), bl = B('lighting'), bw = B('why'), bg = B('green'), bsp = B('spread'), bch = B('church'), bp = B('payoff');
  const w = (s, f) => wt(s, f || 0);
  const tVier = w('vier'), tSond = w('Sondern'), tZw = w('zwanzig'), tUng = w('ungeduldige'), tKind = w('Kinder'),
    tHam = w('Hamburg'), tWich = w('Wichern'), tRauhe = w('Rauhe'), tHier = w('Hier'), tKind2 = w('Kinder', bs.s), tArm = w('ärmsten'),
    tFrag = w('fragen', bq.s), tWeih = w('Weihnachten', bq.s), tIdee = w('Idee'), tRad = w('Wagenrad', bi.s), tHolz = w('Holz'), tHaengt = w('hängt', bi.s), tDecke = w('Decke'),
    tKerzen = w('Kerzen', bc.s), tHeilig = w('Heiligabend'), tAnz = w('angezündet'), tHell = w('heller'),
    tWeisst = w('Weißt'), tFragen2 = w('fragen', bw.s), tZaehl = w('zählen', bw.s), tJede = w('Jede', bw.s), tWeniger = w('weniger'), tNeben = w('nebenbei'), tZaehlen2 = w('Zählen', bw.s),
    tTann = w('Tannengrün'), tKranz = w('Kranz', bg.s), tJeder = w('jeder', bsp.s), tAber = w('Aber', bsp.s), tGross = w('groß', bsp.s), tAlso = w('Also', bsp.s), tVier2 = w('vier', bsp.s), tSonnt = w('Adventssonntag'),
    tKoeln = w('Köln'), tAK = w('Adventskranz', bch.s), tHeute = w('Heute'), tTrotz = w('trotzdem'), tWann3 = w('Wann', bp.s), tUebr = w('Übrigens'), tErste = w('erste', bp.s), tKerze3 = w('Kerze', bp.s);
  const wanns = TL.words.filter(x => strip(x.w) === 'Wann' && x.s > bq.s && x.s < bq.e).map(x => x.s);
  KICKS = [{ t: tZw, a: 12 }, ...wanns.slice(1).map((t, i) => ({ t, a: 6 + i * 4 })), { t: tGross, a: 16 }, { t: tVier2, a: 8 }, { t: tWann3, a: 6 }];
  TREMORS = [{ a: wanns[1] - .1, b: bq.e, amp: 3 }, { a: tGross - .2, b: tGross + .7, amp: 5 }];
  DANGER = [];
  const kids = (n, x0, dx, z, f) => { const a = []; for (let i = 0; i < n; i++) a.push(kid(i, Object.assign({ x: x0 + i * dx, z: z + (i % 2) * .4 }, f ? f(i) : {}))); return a; };
  const litRamp = (t, t0, t1, n) => clamp(Math.floor(1 + (n - 1) * Math.pow(clamp((t - t0) / (t1 - t0), 0, 1), 1.4)), 1, n);
  SHOTS = [
    // 0 hook: night Betsaal, wheel with 4 lit -> 24 pop; kids below
    { s: 0, e: bh.e, light: () => ({ night: .85 }), cam: t => keys(t, [{ t: 0, x: 0, y: -2.9, z: -4.2, hy: 120, roll: -3 }, { t: tSond, x: 0, y: -2.8, z: -5, hy: 160, roll: -3.5 }, { t: tUng - .4, x: 0, y: -1.6, z: -6.2, hy: 100, roll: 2 }, { t: bh.e, x: .2, y: -1.6, z: -6.6, hy: 100, roll: 2.6 }]),
      draw: t => { bgPass({ hall: true });
        const lit = t < tZw ? 4 : 4 + Math.floor(clamp((t - tZw) / 1.1, 0, 1) * 20);
        if (t > tUng - .5) crowdPerson(kids(5, -2.2, 1.1, .6, i => ({ face: i < 2 ? 1 : -1, expr: t > tZw ? 'grin' : 'shock', pose: t > tKind - .1 ? (i % 2 ? 'cheer' : 'up') : 'idle', jump: t > tKind - .1 ? -Math.abs(Math.sin(t * 7 + i)) * .18 : 0 })));
        wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, lit, ropes: 1.4 });
        warmGlow(lit / 24 * .7); if (t > tZw) sparkle(0, -3.4, 0, tZw, .5, 7); } },
    // 1 setting: winter exterior, the Rauhes Haus, Wichern + kids walking in
    { s: bs.s, e: bq.s, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: bs.s, x: 2, y: -3.2, z: -26, hy: 330, roll: -2 }, { t: tWich - .2, x: 0, y: -1.7, z: -12, hy: 260, roll: -2.4 }, { t: tHier, x: 0, y: -1.7, z: -11, hy: 260, roll: 2 }, { t: bq.s, x: .5, y: -1.6, z: -10, hy: 260, roll: 2.4 }]),
      draw: t => { bgPass({}); const m = ramp(t, tWich - .6, 2.4);
        person(wich({ x: -3.5 + m * 2.6, z: -1, face: 1, walk: m < .98 ? t * 7 : null, expr: 'smile', pose: t > tHier ? 'wave' : 'idle' }));
        if (t > tHier - .3) { const k = ramp(t, tHier - .3, 2); crowdPerson(kids(4, -5.6 + k * 4.2, .95, -.6, i => ({ face: 1, walk: k < .98 ? t * 8 + i : null, expr: i % 2 ? 'smile' : 'neutral' }))); }
        snowfall(120); } },
    // 2 question: kids swarm Wichern, Wann? Wann? WANN?
    { s: bq.s, e: bi.s, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bq.s, x: 0, y: -1.3, z: -9, hy: 260, roll: 2 }, { t: wanns[1] || tWeih, x: 0, y: -1.4, z: -7.5, hy: 260, roll: -2 }, { t: bi.s, x: .1, y: -1.75, z: -4.6, hy: 200, roll: -5 }]),
      draw: t => { bgPass({ hall: true }); const hyp = t > tWeih;
        crowdPerson(kids(6, -2.7, 1.08, -.8, i => ({ x: (i < 3 ? -2.6 + i * .7 : 1.2 + (i - 3) * .7) + (hyp ? Math.sin(t * 9 + i) * .08 : 0), face: i < 3 ? 1 : -1, expr: hyp ? 'grin' : 'smile', pose: t > tFrag ? (i % 2 ? 'up' : 'cheer') : 'idle', jump: t > tFrag ? -Math.abs(Math.sin(t * 8 + i * 1.3)) * .2 : 0 })));
        person(wich({ x: 0, z: -.2, face: 1, expr: t > (wanns[1] || 99) ? 'worried' : 'neutral', pose: t > (wanns[2] || 99) ? 'shock' : 'idle', hatLift: t > (wanns[3] || 99) ? Math.abs(Math.sin((t - wanns[3]) * 6)) * .15 : 0 }));
        qmarks(0, -2.6, -.2, tWeih - .2, 3, .45);
        wanns.slice(1).forEach((tw, i) => (i === 2 || t < wanns[i + 2] - .05) && bubbleText([-.6, .6, 0][i], [-2.4, -2.6, -3.2][i], -.9, tw - .05, 'Wann?', .3 + i * .07, i === 2 ? '#ffe14d' : '#ffffff')); } },
    // 3a idea: lightbulb sparkle + wheel rolls in
    { s: bi.s, e: tHaengt - .1, light: () => ({ gold: .25 }), cam: t => keys(t, [{ t: bi.s, x: 0, y: -1.5, z: -7, hy: 240, roll: 3 }, { t: tHaengt, x: .5, y: -1.4, z: -8.2, hy: 260, roll: 2 }]),
      draw: t => { bgPass({ hall: true });
        person(wich({ x: -1, z: -.5, face: 1, expr: t > tIdee - .1 ? 'grin' : 'neutral', pose: t > tIdee - .1 ? (t > tRad ? 'point' : 'up') : 'idle' }));
        if (t > tIdee - .1) sparkle(-1, -2.6, -.5, tIdee - .1, .5, 6);
        const k = ramp(t, tRad - .4, 1.2), wx = 5 - k * 3.4, wr = .85; setLayer(-.4, 0); X.save(); X.translate(wx, -wr); X.rotate(-wx / wr);
        ell(0, 0, wr, wr); X.strokeStyle = PLUM; X.lineWidth = .14 + 5 / S; X.stroke(); X.strokeStyle = col('#8a5e36', 0, 0); X.lineWidth = .14; X.stroke();
        for (let s = 0; s < 8; s++) { const a = s / 8 * 2 * PI; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a) * wr, Math.sin(a) * wr); X.strokeStyle = col('#6b4a2c', 0, 0); X.lineWidth = .06; X.stroke(); }
        ell(0, 0, .12, .12); X.fillStyle = col('#5a3c22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore();
        if (t > tHolz) bubbleText(1.6, -2.6, -.4, tHolz, 'Holz!', .8); } },
    // 3b: wheel rises to the ceiling
    { s: tHaengt - .1, e: bc.s, light: () => ({ gold: .2, night: .2 }), cam: t => keys(t, [{ t: tHaengt, x: 0, y: -1.6, z: -6.6, hy: 100, roll: -2 }, { t: bc.s, x: 0, y: -1.7, z: -6.0, hy: 90, roll: -2.6 }]),
      draw: t => { bgPass({ hall: true }); const k = ramp(t, tHaengt, 1.1);
        person(wich({ x: -1.6, z: .4, face: 1, expr: 'smile', pose: 'point' })); crowdPerson(kids(3, .6, 1.1, .7, i => ({ face: -1, expr: 'shock', pose: 'idle' })));
        wheel({ x: 0, y: lerp(-1.2, -3.1, k), z: 0, r: .85, n: 24, inN: 0, ropes: lerp(.3, 1.4, k) });
        if (t > tDecke) puff(0, 0, tDecke, .25, -4.3); } },
    // 4 candles: candles pop onto the rim
    { s: bc.s, e: bl.s, light: () => ({ night: .45 }), cam: t => keys(t, [{ t: bc.s, x: 0, y: -3.0, z: -3.6, hy: 180, roll: 3 }, { t: bl.s, x: 0, y: -3.0, z: -3.1, hy: 180, roll: 4 }]),
      draw: t => { bgPass({ hall: true }); wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, ropes: 1.4, popT: tKerzen - .1, popD: .08 });
        if (t > tHeilig) { const k = eob((t - tHeilig) / .35); setLayer(-.2, 0); X.save(); X.translate(0, -2.45); X.scale(k, k); X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.lineWidth = .035; X.strokeStyle = PLUM; X.strokeText('24. Dezember', 0, 0); X.fillStyle = '#ffe14d'; X.fillText('24. Dezember', 0, 0); X.restore(); X.textAlign = 'left'; } } },
    // 5 lighting: one more each day, hall gets brighter
    { s: bl.s, e: bw.s, light: t => ({ night: lerp(.9, .55, clamp((t - bl.s) / (bw.s - bl.s), 0, 1)) }), cam: t => keys(t, [{ t: bl.s, x: 0, y: -1.6, z: -6.8, hy: 100, roll: -2 }, { t: bw.s, x: 0, y: -1.6, z: -6.0, hy: 100, roll: -3 }]),
      draw: t => { bgPass({ hall: true }); const lit = litRamp(t, tAnz - .6, bw.s - .2, 24);
        crowdPerson(kids(5, -2.3, 1.15, .7, i => ({ face: i < 2 ? 1 : -1, expr: 'smile', pose: 'idle' })));
        wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, lit, ropes: 1.4 }); warmGlow(lit / 24);
        slate(-3.4, -2.2, 1.5, `Tag ${lit}`); } },
    // 6a why: kids count instead of asking
    { s: bw.s, e: tJede - .05, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: bw.s, x: 0, y: -1.6, z: -6.4, hy: 100, roll: 3 }, { t: tJede, x: 0, y: -1.6, z: -5.8, hy: 100, roll: 3.5 }]),
      draw: t => { bgPass({ hall: true });
        crowdPerson(kids(5, -2.3, 1.15, .7, i => ({ face: i < 2 ? 1 : -1, expr: t > tZaehl - .2 ? 'grin' : 'neutral', pose: t > tZaehl - .2 ? 'point' : 'idle' })));
        wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, lit: 9, ropes: 1.4 }); warmGlow(.45);
        if (t < tFragen2 + .6) qmarks(0, -1.9, .6, tWeisst, 3, .35);
        if (t > tZaehl - .2) { setLayer(0, 0); X.font = '800 .26px Poppins'; X.textAlign = 'center';
          for (let i = 0; i < 9; i++) { const a = PI / 2 + i / 24 * 2 * PI, px = Math.cos(a) * .85, py = -3.1 + Math.sin(a) * .25 - .55; const u = clamp((t - tZaehl + .2 - i * .12) / .25, 0, 1); if (u <= 0) continue;
            X.save(); X.translate(px, py - .2 * u); X.scale(eob(u), eob(u)); X.lineWidth = .06; X.strokeStyle = PLUM; X.strokeText(String(i + 1), 0, 0); X.fillStyle = '#ffffff'; X.fillText(String(i + 1), 0, 0); X.restore(); }
          X.textAlign = 'left'; } } },
    // 6b: one candle = one day less (slate counts down)
    { s: tJede - .05, e: tNeben - .2, light: () => ({ night: .6 }), capY: 1660, cam: t => keys(t, [{ t: tJede, x: .9, y: -2.3, z: -4.4, hy: 160, roll: -3 }, { t: tNeben, x: .9, y: -2.3, z: -4.0, hy: 160, roll: -3.5 }]),
      draw: t => { bgPass({ hall: true }); const lit = t > tWeniger ? 10 : 9;
        wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, lit, ropes: 1.4 }); warmGlow(.5);
        if (t > tWeniger) sparkle(Math.cos(PI / 2 + 9 / 24 * 2 * PI) * .85, -3.1 + Math.sin(PI / 2 + 9 / 24 * 2 * PI) * .25 - .3, 0, tWeniger, .25, 5);
        slate(1.5, -1.6, 2.5, t > tWeniger ? 'noch 14' : 'noch 15', .75); } },
    // 6c: learning to count at the slate
    { s: tNeben - .2, e: bg.s, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: tNeben, x: 0, y: -1.5, z: -6.6, hy: 260, roll: 2 }, { t: bg.s, x: 0, y: -1.5, z: -6, hy: 260, roll: 2.6 }]),
      draw: t => { bgPass({ hall: true }); slate(0, -1.9, .3, ''); setLayer(.3, 0); X.font = '800 .42px Poppins'; X.fillStyle = '#eef2ea'; X.textAlign = 'center';
        const n = Math.min(4, Math.floor((t - tNeben) / .35) + 1); X.fillText(['1', '1 2', '1 2 3', '1 2 3 4'][n - 1], 0, -1.75); X.textAlign = 'left';
        person(kid(1, { x: -.95, z: -.3, face: 1, expr: 'grin', pose: 'point' })); person(kid(3, { x: 1.1, z: -.4, face: -1, expr: 'smile', pose: 'cheer' }));
        person(wich({ x: 2.4, z: .2, face: -1, expr: 'smile', pose: 'idle' })); if (t > tZaehlen2) sparkle(0, -1.9, .3, tZaehlen2, .6, 6); } },
    // 7 green: fir garland grows around the wheel
    { s: bg.s, e: bsp.s, light: () => ({ gold: .35, night: .3 }), cam: t => keys(t, [{ t: bg.s, x: 0, y: -3.0, z: -4.8, hy: 160, roll: -3 }, { t: bsp.s, x: 0, y: -3.0, z: -3.8, hy: 160, roll: -4 }]),
      draw: t => { bgPass({ hall: true }); const g = ramp(t, tTann - .2, 1.6);
        wheel({ x: 0, y: -3.1, z: 0, r: .85, n: 24, lit: 24, green: g, ropes: 1.4, bows: t > tKranz });
        warmGlow(.6); if (t > tKranz) sparkle(0, -3.2, 0, tKranz, .7, 8);
        setLayer(0, 0); X.font = '800 .22px Poppins'; X.textAlign = 'center'; const a = clamp((t - tTann + .3) / .3, 0, 1); X.globalAlpha = a;
        X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText('um 1860', 0, -2.45); X.fillStyle = '#ffffff'; X.fillText('um 1860', 0, -2.45); X.globalAlpha = 1; X.textAlign = 'left'; } },
    // 8a spread: everyone wants one
    { s: bsp.s, e: tAber - .05, light: () => ({ night: .75 }), cam: t => keys(t, [{ t: bsp.s, x: 0, y: -1.6, z: -12, hy: 300, roll: 2 }, { t: tAber, x: 0, y: -1.6, z: -10.5, hy: 300, roll: 2.6 }]),
      draw: t => { bgPass({ street: true });
        const ppl = [{ x: -3, c: '#5a4a6a', hat: 'fedora', seed: 40 }, { x: -1.5, c: '#8a4a3a', hat: 'bun', seed: 41 }, { x: 0, c: '#4a6a5a', hat: 'flatcap', seed: 42, kid: true, h: 1.2 }, { x: 1.5, c: '#3a4a6a', hat: 'tophat', seed: 43 }, { x: 3, c: '#7a6a3a', hat: 'bonnet', seed: 44 }];
        crowdPerson(ppl.map((p, i) => Object.assign({ z: -2 + (i % 2) * .5, face: i < 2 ? 1 : -1, expr: t > tJeder - .2 ? 'grin' : 'smile', pose: t > tJeder - .2 ? (i % 2 ? 'up' : 'cheer') : 'point', jump: t > tJeder ? -Math.abs(Math.sin(t * 7 + i)) * .15 : 0 }, p)));
        for (let i = 0; i < 5; i++) if (t > tJeder - .3 + i * .1) bubbleText(-2 + i * 1.0, -2.6 - (i % 2) * .5, -2.3, tJeder - .3 + i * .1, i % 2 ? 'Auch!' : 'Ich!', .55);
        snowfall(90); } },
    // 8b: giant wheel jammed into a living room
    { s: tAber - .05, e: tAlso - .1, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tAber, x: 0, y: -2.0, z: -11, hy: 160, roll: -3 }, { t: tAlso, x: 0, y: -2.0, z: -10, hy: 160, roll: -4 }]),
      draw: t => { bgPass({ parlor: true }); const k = eob(clamp((t - tAber) / .6, 0, 1));
        person({ x: -1.5, z: -.6, face: 1, c: '#3a4a6a', hat: 'fedora', must: '#5a3a22', expr: t > tGross - .1 ? 'shock' : 'neutral', pose: t > tGross - .1 ? 'shock' : 'idle', seed: 50 });
        person({ x: 1.5, z: -.6, face: -1, c: '#8a4a5a', hat: 'bun', expr: t > tGross - .1 ? 'shock' : 'worried', pose: t > tGross - .1 ? 'shock' : 'idle', seed: 51 });
        table(0, .2, 2.0); wheel({ x: 0, y: lerp(-5.5, -2.9, k), z: 0, r: 2.3, n: 26, lit: t > tGross ? 26 : 0, green: 1, k: .28, ch: .3, cw: .1 });
        if (t > tGross) { debris(-2.4, -3.4, -.2, tGross, 6, 1.5); debris(2.4, -3.4, -.2, tGross + .05, 6, 1.5); } } },
    // 8c: only four remain
    { s: tAlso - .1, e: bch.s, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tAlso, x: 0, y: -1.5, z: -5.6, hy: 260, roll: 3 }, { t: bch.s, x: 0, y: -1.4, z: -4.6, hy: 260, roll: 3.6 }]),
      draw: t => { bgPass({ parlor: true });
        person({ x: -1.6, z: .4, face: 1, c: '#3a4a6a', hat: 'fedora', must: '#5a3a22', expr: 'smile', seed: 50 }); person({ x: 1.6, z: .4, face: -1, c: '#8a4a5a', hat: 'bun', expr: 'grin', seed: 51, pose: t > tSonnt ? 'cheer' : 'idle' });
        table(0, .2, 2.0); const k = eob(clamp((t - tAlso) / .5, 0, 1)); wheel({ x: 0, y: -.88, z: .2, r: .45 * k + .01, n: 4, lit: t > tSonnt ? 4 : 0, green: 1, k: .35, ch: .3, cw: .09, popT: tVier2 - .15, popD: .12, bows: true });
        if (t > tVier2) { setLayer(.2, 0); X.font = '800 .2px Poppins'; X.textAlign = 'center';
          for (let i = 0; i < 4; i++) { const a = PI / 2 + i / 4 * 2 * PI, u = clamp((t - tSonnt + .4 - i * .15) / .25, 0, 1); if (u <= 0) continue; const px = Math.cos(a) * .45, py = -.88 + Math.sin(a) * .16 - .62;
            X.save(); X.translate(px, py); X.scale(eob(u), eob(u)); X.lineWidth = .05; X.strokeStyle = PLUM; X.strokeText(String(i + 1), 0, 0); X.fillStyle = '#ffe14d'; X.fillText(String(i + 1), 0, 0); X.restore(); }
          X.textAlign = 'left'; } } },
    // 9a church: Cologne ~1925
    { s: bch.s, e: tHeute - .05, light: () => ({ gold: .3 }), cam: t => keys(t, [{ t: bch.s, x: 0, y: -2.6, z: -11, hy: 140, roll: -2 }, { t: tKoeln, x: 0, y: -2.6, z: -8.6, hy: 140, roll: -2.6 }, { t: tHeute, x: 0, y: -2.6, z: -8.2, hy: 140, roll: -3 }]),
      draw: t => { bgPass({ church: true }); wheel({ x: 0, y: -3.4, z: 0, r: .7, n: 4, lit: t > tAK - .2 ? 4 : 1, green: 1, ch: .36, cw: .1, ropes: 3, bows: true });
        crowdPerson([{ x: -2.2, z: .8, c: '#4a4a5a', hat: 'fedora', face: 1, seed: 60, expr: 'smile' }, { x: -1.2, z: 1.1, c: '#7a4a4a', hat: 'bun', face: 1, seed: 61, expr: 'smile' }, { x: 1.4, z: .9, c: '#4a5a4a', hat: 'flatcap', face: -1, seed: 62, expr: 'smile', kid: true, h: 1.2 }, { x: 2.3, z: 1.2, c: '#5a4a3a', hat: 'hair', face: -1, seed: 63, expr: 'smile' }]);
        if (t > tKoeln) bubbleText(1.1, -2.5, .5, tKoeln, 'Köln', .7, '#ffe14d'); } },
    // 9b today: night street, every window glows
    { s: tHeute - .05, e: bp.s, light: () => ({ night: .85 }), cam: t => keys(t, [{ t: tHeute, x: -3, y: -6, z: -34, hy: 200, roll: 2 }, { t: bp.s, x: 2, y: -6, z: -30, hy: 200, roll: 3 }]),
      draw: t => { bgPass({ street: true }); setLayer(40, 0);
        for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3; for (const [wx, wy] of [[-1.5, -h + 1.6], [1.5, -h + 1.6], [-1.5, -h + 4.6], [1.5, -h + 4.6]]) {
          const on = t > tHeute + (i * 4 + (wx > 0 ? 1 : 0) + (wy > -h + 3 ? 2 : 0)) * .04; wheel({ x: x + wx, y: wy + 1.35, z: 40, r: .55, n: 4, lit: on ? 4 : 0, green: 1, k: .3, ch: .3, cw: .1, noGlow: !on }); } }
        snowfall(110); } },
    // 10 payoff: modern living room, kid still asks; first candle lit
    { s: bp.s, e: bp.e, capY: 1680, light: () => ({ night: .55 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.4, z: -7.0, hy: 60, roll: 2 }, { t: tUebr, x: .1, y: -1.4, z: -6.4, hy: 60, roll: 2.6 }, { t: tErste, x: -.05, y: -1.3, z: -4.6, hy: 0, roll: 3 }, { t: bp.e, x: -.05, y: -1.3, z: -4.3, hy: 0, roll: 3.2 }]),
      draw: t => { bgPass({ modern: true }); sofa(0, 1.2, 3.4);
        person({ x: .65, z: 1.0, face: -1, c: '#4a6a9a', hat: 'hair', expr: t > tWann3 ? 'neutral' : 'smile', seed: 70 });
        person(kid(4, { x: -.8, z: .9, face: 1, c: '#e0a030', hat: 'beanie', expr: t > tTrotz ? 'grin' : 'smile', pose: t > tWann3 - .1 && t < tUebr ? 'up' : 'idle', jump: t > tWann3 - .1 && t < tUebr ? -Math.abs(Math.sin(t * 8)) * .15 : 0 }));
        qmarks(-.8, -1.95, .9, tWann3 - .1, 3, .35);
        table(0, -.3, 1.6); const lit = t > tKerze3 - .2 ? 1 : 0;
        wheel({ x: 0, y: -.88, z: -.3, r: .38, n: 4, lit, green: 1, k: .35, ch: .26, cw: .08, bows: true });
        if (lit) { sparkle(0, -1.3, -.3, tKerze3 - .2, .3, 6); warmGlow(.35 * clamp((t - tKerze3) / .5, 0, 1)); } } },
  ];
}
build();
window.render = render;
