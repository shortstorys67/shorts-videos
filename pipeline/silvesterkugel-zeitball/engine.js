// Pisa short – 2.5D multiplane cartoon renderer (Canvas2D)
const W = 1080, H = 1920, FPS = 30, PI = Math.PI;
const CV = document.getElementById('c'); CV.width = W; CV.height = H;
const main = CV.getContext('2d');
const BG = document.createElement('canvas'); BG.width = W; BG.height = H;
const bgx = BG.getContext('2d');
let X = main;
let cam = { x: 0, y: -2, z: -100, hy: 0, roll: 0, f: 2460, sx: 0, sy: 0 };
let S = 1, T = 0, GOLD = 0, NIGHT = 0, NF = 1;
const PREV = document.createElement('canvas'); PREV.width = W; PREV.height = H; const pvx = PREV.getContext('2d');
const INK = '#0b0a0c', PLUM = '#241726', VIS = 1.3;

// ---------- utils ----------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sst = x => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
const eob = x => { x = clamp(x, 0, 1); const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function rnd(i) { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
const _hc = new Map();
function hx(h) { let v = _hc.get(h); if (!v) { const s = h.slice(1); v = [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); _hc.set(h, v); } return v; }
let FOG = 0, HOR = [184, 208, 236];
function mix3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function col(h, sh = 0, fog = FOG) {
  let c = typeof h === 'string' ? hx(h) : h;
  if (sh) c = mix3(c, [c[0] * .42 + 18, c[1] * .42 + 16, c[2] * .5 + 52], sh);
  if (GOLD) c = mix3(c, [c[0] * 1.0 + 10, c[1] * .86, c[2] * .70], GOLD * (1 - sh * .5));
  if (NIGHT) c = mix3(c, [c[0] * .30 + 6, c[1] * .36 + 10, c[2] * .62 + 40], NIGHT * NF);
  if (fog) c = mix3(c, HOR, fog);
  return `rgb(${clamp(c[0], 0, 255) | 0},${clamp(c[1], 0, 255) | 0},${clamp(c[2], 0, 255) | 0})`;
}
function setLayer(z, fog) {
  const d = Math.max(0.5, z - cam.z); S = cam.f / d;
  FOG = fog !== undefined ? fog : clamp((d - 70) / 1400, 0, 0.7);
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.translate(W / 2 + cam.sx, H / 2 + cam.sy); X.rotate(cam.roll * PI / 180);
  X.translate(0, cam.hy); X.scale(S, S); X.translate(-cam.x, -cam.y);
}
const lw = px => { X.lineWidth = px / S; };
function ink(px = 4.2, c = INK) { X.strokeStyle = c; lw(px); X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
function fillInk(f, px = 4.2, c = INK) { X.fillStyle = f; X.fill(); ink(px, c); }
function rect(x, y, w, h) { X.beginPath(); X.rect(x, y, w, h); }
function ell(x, y, rx, ry, rot = 0) { X.beginPath(); X.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, 2 * PI); }

// ---------- timeline ----------
const TL = window.TL;
const strip = w => w.replace(/[.,:?!…–]/g, '').trim();
function wt(word, from = 0) { for (const w of TL.words) if (w.s >= from - 0.01 && strip(w.w) === word) return w.s; console.log('MISSING', word); return from; }
function beat(scene) { const bs = TL.beats.filter(b => b.scene === scene); return { s: bs[0].s, e: bs[bs.length - 1].e }; }

// blink schedule
const BL = {};
function blinking(seed) {
  if (!BL[seed]) { const a = []; let t = 0.3 + rnd(seed) * 1.2; for (let i = 0; t < 90; i++) { a.push(t); t += 0.5 + 1.8 * rnd(seed * 7 + i); } BL[seed] = a; }
  for (const b of BL[seed]) if (T >= b && T < b + 4 / FPS) return true; return false;
}

// ---------- kicks ----------
let KICKS = [];
let TREMORS = [], DANGER = [];
function applyKicks() {
  let sx = 0, sy = 0, r = 0;
  for (const q of TREMORS) if (T >= q.a && T < q.b) { const env = Math.sin(PI * (T - q.a) / (q.b - q.a)); sx += Math.sin(T * 61) * q.amp * env; sy += Math.sin(T * 47 + 1) * q.amp * env; }
  for (const k of KICKS) {
    const n = Math.round((T - k.t) * FPS);
    if (n >= 0 && n < 7) { const a = k.a * (1 - n / 7) * (n % 2 ? -1 : 1); sx += a * 0.6; sy += a; r += a * 0.04; }
  }
  cam.sx += sx; cam.sy += sy; cam.roll += r;
}

// ---------- sky & far world ----------
const CLOUDS = Array.from({ length: 14 }, (_, i) => ({ x: (rnd(i + 1) - 0.5) * 3600, y: -260 - rnd(i + 30) * 520, s: 40 + rnd(i + 60) * 55 }));
function sky() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.translate(W / 2, H / 2); X.rotate(cam.roll * PI / 180); X.translate(-W / 2, -H / 2 + cam.hy);
  let top = mix3(hx('#2f6fd0'), hx('#5d5798'), GOLD), hor = mix3(hx('#a9c6ea'), hx('#ffbf78'), GOLD);
  top = mix3(top, hx('#0a1238'), NIGHT); hor = mix3(hor, hx('#34468c'), NIGHT);
  HOR = hor;
  const g = X.createLinearGradient(0, H / 2 - 1500, 0, H / 2);
  const NS = NIGHT; NIGHT = 0; g.addColorStop(0, col(top, 0, 0)); g.addColorStop(0.75, col(mix3(top, hor, .55), 0, 0)); g.addColorStop(1, col(hor, 0, 0)); NIGHT = NS;
  X.fillStyle = g; X.fillRect(-600, H / 2 - 4000, W + 1200, 4000 + 2600);
  if (GOLD > 0.05) { // sun
    X.globalAlpha = GOLD; const sg = X.createRadialGradient(W * .78, H / 2 - 120, 10, W * .78, H / 2 - 120, 340);
    sg.addColorStop(0, 'rgba(255,240,210,1)'); sg.addColorStop(.18, 'rgba(255,214,160,.9)'); sg.addColorStop(1, 'rgba(255,190,120,0)');
    X.fillStyle = sg; X.fillRect(W * .78 - 340, H / 2 - 460, 680, 680); X.globalAlpha = 1;
  }
  if (NIGHT > 0.2) { // stars + moon
    for (let i = 0; i < 90; i++) { const sx = rnd(i * 3) * (W + 400) - 200, sy = H / 2 - 120 - rnd(i * 5 + 1) * 1700, tw = .6 + .4 * Math.sin(T * 3 + i);
      X.fillStyle = `rgba(255,250,220,${NIGHT * tw * (.4 + .6 * rnd(i + 7))})`; X.beginPath(); X.arc(sx, sy, 1.5 + 2 * rnd(i + 11), 0, 2 * PI); X.fill(); }
    const mg = X.createRadialGradient(W * .74, H / 2 - 900, 40, W * .74, H / 2 - 900, 260); mg.addColorStop(0, `rgba(220,230,255,${.45 * NIGHT})`); mg.addColorStop(1, 'rgba(220,230,255,0)');
    X.fillStyle = mg; X.fillRect(W * .74 - 260, H / 2 - 1160, 520, 520);
    X.fillStyle = `rgba(250,246,226,${NIGHT})`; X.beginPath(); X.arc(W * .74, H / 2 - 900, 62, 0, 2 * PI); X.fill();
    X.fillStyle = `rgba(215,212,195,${NIGHT})`; X.beginPath(); X.arc(W * .74 + 18, H / 2 - 910, 14, 0, 2 * PI); X.arc(W * .74 - 20, H / 2 - 880, 9, 0, 2 * PI); X.fill();
  }
  X.setTransform(1, 0, 0, 1, 0, 0);
  // clouds
  for (const c of CLOUDS) {
    setLayer(1400, 0.12);
    const x = c.x + T * 2.2 + (cam.cloudFast || 0) * T * 60;
    const xx = ((x + 1800) % 3600 + 3600) % 3600 - 1800;
    X.save(); X.translate(xx, c.y); X.scale(c.s / 50, c.s / 50);
    ell(0, 8, 70, 18); X.fillStyle = col('#d7d6ef', 0, .15); X.fill();
    for (let j = 0; j < 5; j++) { ell(-48 + j * 24, -6 - Math.sin(j * 1.3) * 12, 28 + (j % 2) * 8, 24 + (j % 3) * 6); X.fillStyle = col('#ffffff', 0, .08); X.fill(); }
    ell(0, 10, 66, 10); X.fillStyle = col('#c9cbe8', 0, .1); X.fill();
    X.restore();
  }
}
function ridge(z, color, base, amp, freq, seed, fog) {
  setLayer(z, fog); X.beginPath(); X.moveTo(-6000, 800);
  for (let x = -6000; x <= 6000; x += 60) X.lineTo(x, base - amp * (0.55 + 0.45 * Math.sin(x * freq + seed) * Math.sin(x * freq * 0.37 + seed * 2)));
  X.lineTo(6000, 800); X.closePath(); X.fillStyle = col(color); X.fill();
}
function lawn(z, color = '#79bd52', x0 = -3000, x1 = 3000, fog) { setLayer(z, fog); rect(x0, 0, x1 - x0, 900); X.fillStyle = col(color); X.fill(); }
function cityWall() {
  setLayer(330);
  // houses behind the wall
  for (let i = 0; i < 40; i++) {
    const x = -700 + i * 36 + rnd(i) * 10, w = 26 + rnd(i + 3) * 14, h = 12 + rnd(i + 5) * 9;
    rect(x, -h - 6, w, h + 6); fillInk(col(['#e2b98a', '#d9a27b', '#ead6ac', '#c98d62'][i % 4]), 2.6);
    X.beginPath(); X.moveTo(x - 2, -h - 6); X.lineTo(x + w / 2, -h - 13); X.lineTo(x + w + 2, -h - 6); X.closePath(); fillInk(col('#b8614a'), 2.6);
    for (let k = 0; k < 3; k++) { const lit = NIGHT > .15 && rnd(i * 5 + k) > .35; rect(x + 3 + k * (w - 6) / 3, -h + 2, 3.2, 4.2); X.fillStyle = lit ? `rgba(255,205,110,${.4 + .6 * NIGHT})` : col('#5b5272'); X.fill(); }
  }
  rect(-800, -11, 1600, 11); fillInk(col('#d7b07c'), 3);
  for (let y = -9; y < 0; y += 2) for (let x = -800 + (y % 4 ? 0 : 1.6); x < 800; x += 3.2) { rect(x, y, 3.2, 2); X.strokeStyle = col('#b8915e'); lw(.9); X.stroke(); }
  for (let x = -800; x < 800; x += 4) { rect(x, -13.5, 2.2, 2.6); X.fillStyle = col('#d7b07c'); X.fill(); }
}
function trees(z, xs) {
  setLayer(z);
  for (const [x, s] of xs) {
    rect(x - 0.6 * s, -4 * s, 1.2 * s, 4 * s); fillInk(col('#7a5a3c'), 3);
    ell(x, -6.5 * s, 4.2 * s, 3.4 * s); fillInk(col('#4f9440'), 3.2);
    ell(x + 1.2 * s, -5.6 * s, 2.6 * s, 2 * s); X.fillStyle = col('#4f9440', .55); X.fill();
  }
}
function duomo(x0, z) {
  setLayer(z); X.save(); X.translate(x0, 0);
  const m = '#efe6d4';
  // lower nave
  rect(-48, -26, 96, 26); fillInk(col(m), 3.6);
  for (let y = -24; y < 0; y += 1.7) { rect(-48, y, 96, 0.35); X.fillStyle = col('#b9b2aa'); X.fill(); }
  for (let x = -44; x < 44; x += 5) { X.beginPath(); X.moveTo(x, -6); X.lineTo(x, -16); X.arc(x + 2.2, -16, 2.2, PI, 0); X.lineTo(x + 4.4, -6); ink(2.2); }
  rect(-49.5, -27.5, 99, 1.6); fillInk(col(m), 3);
  // clerestory
  rect(-36, -38, 72, 11); fillInk(col(m, .15), 3.4);
  for (let x = -33; x < 33; x += 4) { rect(x, -35.5, 1.6, 4); X.fillStyle = col('#58517a'); X.fill(); }
  X.beginPath(); X.moveTo(-38, -38); X.lineTo(0, -45); X.lineTo(38, -38); X.closePath(); fillInk(col('#a19fad'), 3.4);
  // drum + dome
  rect(-9, -53, 18, 9); fillInk(col(m), 3.4);
  for (let x = -7.5; x < 7.5; x += 2.5) { rect(x, -51.5, 1, 5); X.fillStyle = col('#58517a'); X.fill(); }
  X.beginPath(); X.ellipse(0, -53, 10, 10, 0, PI, 2 * PI); X.closePath();
  const g = X.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, col('#c0bdcb')); g.addColorStop(.35, col('#d6d3df')); g.addColorStop(1, col('#8c88a0'));
  fillInk(g, 3.4);
  for (let a = -0.7; a <= 0.7; a += 0.35) { X.beginPath(); X.moveTo(Math.sin(a) * 10, -53); X.quadraticCurveTo(Math.sin(a) * 7, -60, 0, -63); ink(1.8); }
  rect(-1, -66, 2, 3.4); fillInk(col('#d6c27a'), 2);
  X.restore();
}
function baptistery(x0, z) {
  setLayer(z); X.save(); X.translate(x0, 0);
  rect(-17, -24, 34, 24); fillInk(col('#efe6d4'), 3);
  for (let x = -15; x < 15; x += 3.4) { rect(x, -18, 1.2, 10); X.fillStyle = col('#58517a'); X.fill(); }
  X.beginPath(); X.moveTo(-18, -24); X.quadraticCurveTo(-14, -42, 0, -46); X.quadraticCurveTo(14, -42, 18, -24); X.closePath(); fillInk(col('#c9654e'), 3);
  X.beginPath(); X.moveTo(-6, -43); X.quadraticCurveTo(0, -50, 6, -43); X.lineTo(4, -38); X.lineTo(-4, -38); X.closePath(); fillInk(col('#a7a3b5'), 2.6);
  X.restore();
}
function groundDetail(z, x0, x1, seed, n = 140) {
  if (cam.y > -0.3) return; setLayer(z);
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd(seed + i) * (x1 - x0), y = 0.3 + Math.pow(rnd(seed + i * 3), 1.6) * 40, s = .25 + rnd(seed + i * 7) * .35;
    if (rnd(seed + i * 11) < .12) { ell(x, y - s * .3, s * .22, s * .18); X.fillStyle = col(rnd(i) < .5 ? '#fff6d8' : '#ffd84a'); X.fill(); continue; }
    if (rnd(seed + i * 13) < .1) { ell(x, y, s * .6, s * .3); X.fillStyle = col('#a49c92'); X.fill(); ink(1.6); continue; }
    X.beginPath(); X.moveTo(x - s * .5, y - s); X.lineTo(x - s * .15, y); X.lineTo(x, y - s * 1.3); X.lineTo(x + s * .15, y); X.lineTo(x + s * .55, y - s * .9);
    X.strokeStyle = col('#3f8a2e'); lw(2.6); X.stroke();
  }
}
function birds(z, n) {
  if (NIGHT > .5) return; setLayer(z, .05);
  for (let i = 0; i < n; i++) {
    const x = ((rnd(i * 9) * 900 + T * (14 + rnd(i) * 8)) % 900) - 450, y = -120 - rnd(i * 4) * 160 + Math.sin(T * 1.5 + i) * 4, f = Math.sin(T * 14 + i * 2) * 3.2;
    X.beginPath(); X.moveTo(x - 4, y - f); X.quadraticCurveTo(x - 2, y - 1, x, y); X.quadraticCurveTo(x + 2, y - 1, x + 4, y - f); X.strokeStyle = col('#2a2640', 0, 0); lw(3); X.stroke();
  }
}
function bgCrowd(z, n, seed) {
  setLayer(z); const cs = ['#e0453a', '#3b6fb5', '#f0b23a', '#6b8f3a', '#9a4fb0', '#ffffff'];
  for (let i = 0; i < n; i++) { const x = -140 + rnd(seed + i) * 240 + Math.sin(T * .6 + i) * (i % 3 ? 0 : 3), hgt = 1.75;
    rect(x - .25, -1.35, .5, .8); X.fillStyle = col(cs[i % cs.length]); X.fill(); ink(1.4);
    X.beginPath(); X.moveTo(x - .1, -.55); X.lineTo(x - .12, 0); X.moveTo(x + .1, -.55); X.lineTo(x + .12, 0); ink(1.6);
    ell(x, -1.62, .27, .26); X.fillStyle = col('#fdf8f3'); X.fill(); ink(1.4); }
}
function farWorld(o = {}) {
  sky();
  ridge(5200, '#7b8fb8', -230, 210, 0.0011, 1.3, .55);
  ridge(2400, '#86a978', -60, 70, 0.0024, 4.1, .38);
  lawn(600, '#7cb85a');
  cityWall();
  trees(260, [[-160, 1.6], [-120, 1.4], [120, 1.5], [170, 1.7], [220, 1.3], [-230, 1.5]]);
  lawn(230, '#7cbb55');
  if (!o.noBapt) baptistery(-250, 200);
  if (!o.noDuomo) duomo(o.duomoX ?? -95, 120);
  if (o.crowd) bgCrowd(140, 26, 5);
  lawn(70, '#7bbd52');
  // marble path with slab joints
  setLayer(70); rect(-300, 0, 600, 0.8); X.fillStyle = col('#e9e2d2'); X.fill();
  for (let x = -300; x < 300; x += 2.2) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x - .3, .8); X.strokeStyle = col('#c7bda9'); lw(1.2); X.stroke(); }
  groundDetail(70, -150, 150, 3, 120); groundDetail(-25, -60, 60, 41, 160);
  birds(500, 7);
}

// ---------- tower ----------
const ST = [{ h: 11, r: 7.7, t: 'b' }];
for (let i = 0; i < 6; i++) ST.push({ h: 6.4, r: 7.7, t: 'l' });
ST.push({ h: 7.4, r: 5.0, t: 'c' });
function marble(r, sh0 = 0) {
  const g = X.createLinearGradient(-r, 0, r, 0);
  g.addColorStop(0, col('#dcd2c1', sh0)); g.addColorStop(.26, col('#f6eedf', sh0)); g.addColorStop(.58, col('#e4dac8', .2 + sh0));
  g.addColorStop(.82, col('#e9dfcc', .62)); g.addColorStop(1, col('#e9dfcc', .8)); return g;
}
function recess(r) {
  const g = X.createLinearGradient(-r, 0, r, 0);
  g.addColorStop(0, col('#7a7398')); g.addColorStop(.4, col('#6a6390')); g.addColorStop(1, col('#3d375a')); return g;
}
function gallery(r, h, n, archH, bell) {
  const top = -h + 0.75, spring = -h + 1.95, floor = -0.4;
  rect(-r * 0.95, top, r * 1.9, floor - top); X.fillStyle = recess(r); X.fill();
  if (bell) { ell(0, spring + 1.2, 1.1, 1.2); fillInk(col('#a07a3e'), 2.4); }
  rect(-r, top, 2 * r, spring - top); X.fillStyle = marble(r); X.fill();
  const ths = []; for (let j = 0; j < n; j++) ths.push(lerp(-84, 84, j / (n - 1)) * PI / 180);
  const xs = ths.map(t => r * Math.sin(t)), cws = ths.map(t => 0.5 * Math.cos(t) + 0.08);
  for (let j = 0; j < n - 1; j++) {
    const a = xs[j] + cws[j] / 2, b = xs[j + 1] - cws[j + 1] / 2; if (b - a < 0.05) continue;
    const rx = (b - a) / 2; X.beginPath(); X.moveTo(a, spring + 0.01); X.ellipse((a + b) / 2, spring, rx, Math.min(archH, rx * 1.15), 0, PI, 2 * PI); X.closePath();
    X.fillStyle = recess(r); X.fill(); ink(1.6);
  }
  for (let j = 0; j < n; j++) {
    const t = ths[j], cw = cws[j], sh = clamp(0.15 + Math.sin(t) * 0.55 + (t > 0.9 ? .3 : 0), 0, .85);
    rect(xs[j] - cw / 2, spring, cw, floor - spring); X.fillStyle = col('#f3ebdb', sh); X.fill(); ink(1.5);
    rect(xs[j] - cw * 0.8, spring - 0.05, cw * 1.6, 0.3); X.fillStyle = col('#f3ebdb', sh); X.fill(); ink(1.2);
  }
  rect(-r, floor, 2 * r, 0.4); X.fillStyle = marble(r); X.fill(); ink(1.6);
  rect(-r - 0.35, -h, 2 * r + 0.7, 0.75); X.fillStyle = marble(r + .35); X.fill(); ink(2.4);
  X.beginPath(); X.moveTo(-r, 0); X.lineTo(-r, -h); X.moveTo(r, 0); X.lineTo(r, -h); ink(4.4);
}
function storey(st, i, o) {
  const r = st.r, h = st.h;
  if (st.t === 'b') {
    rect(-r, -h, 2 * r, h); X.fillStyle = marble(r); X.fill();
    const ths = [-75, -50, -25, 0, 25, 50, 75].map(d => d * PI / 180);
    for (let j = 0; j < ths.length - 1; j++) {
      const a = r * Math.sin(ths[j]) + .3, b = r * Math.sin(ths[j + 1]) - .3, rx = (b - a) / 2;
      X.beginPath(); X.moveTo(a, -1); X.lineTo(a, -h + 3.4); X.ellipse((a + b) / 2, -h + 3.4, rx, Math.min(1.6, rx), 0, PI, 2 * PI); X.lineTo(b, -1);
      X.fillStyle = col('#e7ddcb', .22 + Math.sin(ths[j]) * .3); X.fill(); ink(1.6);
    }
    for (let y = -.9; y > -h + 1; y -= .85) { X.beginPath(); X.moveTo(-r, y); X.lineTo(r, y); X.strokeStyle = col('#cfc3ae', .2); lw(.9); X.stroke(); }
    for (const sx of [-4.5, 2.2, 5.6]) { const g = X.createLinearGradient(0, -h + .8, 0, -h + 5); g.addColorStop(0, 'rgba(90,80,70,.18)'); g.addColorStop(1, 'rgba(90,80,70,0)'); X.fillStyle = g; X.fillRect(sx, -h + .8, 1.1, 4.2); }
    X.beginPath(); X.moveTo(-1.3, 0); X.lineTo(-1.3, -3.6); X.arc(0, -3.6, 1.3, PI, 0); X.lineTo(1.3, 0); X.closePath(); fillInk(col('#3a3352'), 2.4);
    rect(-r - 0.35, -h, 2 * r + 0.7, 0.75); X.fillStyle = marble(r); X.fill(); ink(2.4);
    rect(-r - 0.2, -0.6, 2 * r + .4, .6); X.fillStyle = marble(r); X.fill(); ink(2);
    X.beginPath(); X.moveTo(-r, 0); X.lineTo(-r, -h); X.moveTo(r, 0); X.lineTo(r, -h); ink(4.4);
  } else if (st.t === 'l') gallery(r, h, 9, 1.05, false);
  else {
    gallery(r, h, 6, 1.6, true);
    rect(-r - 0.4, -h - 0.9, 2 * r + 0.8, 0.9); X.fillStyle = marble(r); X.fill(); ink(2.6);
  }
}
function tower(o) {
  setLayer(o.z ?? 0, o.fog);
  if (!o.noShadow) { ell((o.x || 0) + 16, 0.6, 18, 1.1); X.fillStyle = `rgba(30,70,40,${0.25 * (1 - GOLD * .3)})`; X.fill(); }
  X.save(); X.translate(o.x || 0, o.sink || 0); X.rotate((o.tilt || 0) * VIS * PI / 180);
  if (o.cut) { // foundation (cut view)
    rect(-9.8, 0, 19.6, 3); fillInk(col('#a69f95'), 3.4);
    for (let y = 1; y < 3; y += 1) { X.beginPath(); X.moveTo(-9.8, y); X.lineTo(9.8, y); ink(1.6); }
    for (let x = -8; x < 9.8; x += 2.4) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, 1); X.moveTo(x + 1.2, 1); X.lineTo(x + 1.2, 2); X.moveTo(x, 2); X.lineTo(x, 3); ink(1.4); }
  }
  let built = 0;
  for (let i = 0; i < 8; i++) {
    const k = clamp((o.n ?? 8) - i, 0, 1); if (k <= 0) break;
    const g = i < (o.instant ?? 0) ? 1 : eob(k), st = ST[i];
    X.save(); X.scale(1, Math.max(0.001, g)); storey(st, i, o);
    if (o.crack && i < 2) for (let c = 0; c < 3; c++) { const len = o.crack * (6 + c * 2); let x = [4.5, -3, 6.2][c] + i, y = -.5; X.beginPath(); X.moveTo(x, y);
      for (let k = 1; k <= 8 && k / 8 <= o.crack * 1.2; k++) { x += (rnd(c * 20 + k + i * 7) - .5) * 1.4; y -= len / 8; X.lineTo(x, y); } ink(3.2); }
    X.restore();
    if (o.grass && i === Math.floor(o.n - 0.001)) grassTop(st.h * g, st.r, o.grass);
    X.translate(0, -st.h * g); built += st.h * g;
    if (i >= 2) X.rotate(-(o.bend || 0) * PI / 180);
  }
  X.restore();
  if (o.scaf) scaffold(o, built);
}
function grassTop(h, r, g) {
  for (let j = 0; j < 9; j++) {
    const x = -r + 1 + j * (2 * r - 2) / 8, s = g * (0.8 + rnd(j) * 0.9);
    X.beginPath(); X.moveTo(x - .5, -h); X.quadraticCurveTo(x - .9, -h - 1.4 * s, x - 1.2, -h - 1.8 * s); X.moveTo(x, -h); X.lineTo(x + .1, -h - 2.1 * s); X.moveTo(x + .5, -h); X.quadraticCurveTo(x + .9, -h - 1.2 * s, x + 1.3, -h - 1.6 * s);
    X.strokeStyle = col('#4f9a3a'); lw(5); X.stroke();
  }
}
function scaffold(o, hgt) {
  setLayer((o.z ?? 0) - 1.5);
  X.save(); X.translate(o.x || 0, 0); X.rotate((o.tilt || 0) * VIS * PI / 180);
  const top = -hgt - 2;
  for (const x of [-10.5, -9.5, 9.5, 10.5]) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, top); X.strokeStyle = col('#9a6a3c'); lw(9); X.stroke(); }
  for (let y = -3; y > top; y -= 3.2) for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * 11, y); X.lineTo(s * 9, y); X.moveTo(s * 10.5, y); X.lineTo(s * 9.5, y - 3.2); X.strokeStyle = col('#8a5c32'); lw(6); X.stroke(); }
  X.restore();
}

// ---------- soil (cut view) ----------
function soil(o) {
  setLayer(0);
  const L = [[0, 1.4, '#8b6a47'], [1.4, 5, '#b8935f'], [5, 30, '#8f7f70'], [30, 60, '#a8906b']];
  for (const [a, b, c] of L) { rect(-200, a, 400, b - a); X.fillStyle = col(c); X.fill(); }
  // mud wobble lines
  const firm = o.firm || 0;
  for (let k = 0; k < 9; k++) {
    const y0 = 7 + k * 2.6 * (1 - firm * .25);
    X.beginPath();
    for (let x = -120; x <= 120; x += 2) {
      const press = Math.exp(-Math.pow((x - (o.press || 0)) / 14, 2)) * (o.squish || 0) * (1 - k / 10);
      const y = y0 + Math.sin(x * 0.22 + k + T * 3 * (1 - firm)) * 0.35 * (1 - firm) + press;
      x === -120 ? X.moveTo(x, y) : X.lineTo(x, y);
    }
    X.strokeStyle = col('#6f6157'); lw(3); X.stroke();
  }
  if (o.particles) { // settling grains
    for (let i = 0; i < 260; i++) {
      const gx = -100 + (i % 26) * 8 + rnd(i) * 3, gy0 = 6 + Math.floor(i / 26) * 2.4 + rnd(i + 9) * 1.2;
      const gy = 5.5 + (gy0 - 5.5) * (1 - 0.22 * firm) + Math.sin(T * 5 + i) * 0.25 * (1 - firm);
      ell(gx, gy, 0.45, 0.38); X.fillStyle = col(firm > .5 ? '#6b5a48' : '#7a6b5e'); X.fill();
    }
  }
  for (let i = 0; i < 160; i++) { const x = -120 + rnd(i * 3 + 1) * 240, y = .6 + rnd(i * 5 + 2) * 36, r = .2 + rnd(i * 7) * .45;
    ell(x, y, r * 1.3, r); X.fillStyle = col(['#9d9183', '#7d6a58', '#b7a58c'][i % 3]); X.fill(); ink(1.3); }
  for (let i = 0; i < 14; i++) { const x = -110 + rnd(i * 13) * 220; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + 1, 1.2, x + .3 + rnd(i) * 1.5, 2.6 + rnd(i * 2) * 1.4); X.strokeStyle = col('#5a4030'); lw(2); X.stroke(); }
  X.beginPath(); X.moveTo(-200, 0); X.lineTo(200, 0); ink(5);
  rect(-200, -0.5, 400, 0.6); X.fillStyle = col('#6fb34a'); X.fill();
}

// ---------- characters ----------
function bean(cx, cy, w, h) {
  X.beginPath(); X.moveTo(cx, cy - h / 2);
  X.bezierCurveTo(cx + w * .64, cy - h / 2, cx + w * .56, cy + h * .44, cx, cy + h / 2);
  X.bezierCurveTo(cx - w * .56, cy + h * .44, cx - w * .64, cy - h / 2, cx, cy - h / 2); X.closePath();
}
function limb(x0, y0, a, len, bend, pw) {
  const ex = x0 + Math.sin(a) * len / 2, ey = y0 + Math.cos(a) * len / 2;
  const hx_ = ex + Math.sin(a + bend) * len / 2, hy_ = ey + Math.cos(a + bend) * len / 2;
  X.beginPath(); X.moveTo(x0, y0); X.lineTo(ex, ey); X.lineTo(hx_, hy_); X.strokeStyle = PLUM; X.lineWidth = pw; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
  return [hx_, hy_];
}
const POSES = { idle: [-.22, .22], up: [-2.75, 2.75], shock: [-2.3, 2.3], point: [-.25, 2.0], push: [1.35, 1.5], wave: [-.2, 2.6], hold: [-.25, .55], cheer: [-2.6, 2.6], carry: [-2.9, 2.9], spoon: [.9, 1.1], hold2: [.55, .75] };
function person(p) {
  setLayer(p.z, p.fog ?? 0); NF = 0.62;
  const h = p.h || 1.75, HH = h / (p.kid ? 3.0 : 3.5), hw = HH / 0.94, sc = 1;
  const f0 = p.face || 1, f = 1, walk = p.walk ?? null;
  X.save(); X.translate(p.x, p.y || 0);
  // contact shadow
  ell(0.12 * f0, 0, 0.45 * h / 1.75, 0.07); X.fillStyle = 'rgba(25,20,45,.35)'; X.fill();
  X.scale(f0, 1); X.rotate((p.lean || 0) * PI / 180);
  const bob = walk !== null ? -Math.abs(Math.cos(walk)) * 0.035 * h : 0;
  X.translate(0, bob + (p.jump || 0));
  const pw = 0.06 * hw * 1.0 + 0.6 / S * 0; // stick limb width in m
  const hipY = -1.4 * HH, neckY = p.kid ? -2.0 * HH : -2.5 * HH, headY = neckY - HH * 0.5 + 0.02;
  // legs
  const sw = walk !== null ? Math.sin(walk) * 0.22 * h / 1.75 : 0;
  for (const s of [-1, 1]) {
    const fx = s * 0.09 * h / 1.75 + s * sw * f;
    X.beginPath(); X.moveTo(s * 0.08 * h / 1.75, hipY); X.lineTo((s * 0.08 * h / 1.75 + fx) / 2 + 0.02 * f, hipY / 2); X.lineTo(fx, -0.04);
    X.strokeStyle = PLUM; X.lineWidth = pw * 1.15; X.lineCap = 'round'; X.stroke();
    ell(fx + 0.05 * f, -0.03, 0.09 * h / 1.75, 0.05 * h / 1.75); X.fillStyle = col(p.shoe || '#4a3428', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  }
  // torso
  const tw = 0.21 * h / 1.75 * (p.kid ? 1.1 : 1);
  X.beginPath(); X.moveTo(-tw * .78, neckY); X.lineTo(tw * .78, neckY);
  X.quadraticCurveTo(tw * 1.15, (neckY + hipY) / 2, tw * 1.08, hipY + 0.06); X.lineTo(-tw * 1.08, hipY + 0.06);
  X.quadraticCurveTo(-tw * 1.15, (neckY + hipY) / 2, -tw * .78, neckY); X.closePath();
  const tg = X.createLinearGradient(-tw, 0, tw, 0); tg.addColorStop(0, col(p.c || '#3b6fb5', 0, 0)); tg.addColorStop(.55, col(p.c || '#3b6fb5', 0, 0)); tg.addColorStop(1, col(p.c || '#3b6fb5', .55, 0));
  X.fillStyle = tg; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke();
  if (p.belt) { rect(-tw * 1.08, hipY - 0.06, tw * 2.16, 0.07); X.fillStyle = col(p.belt, 0, 0); X.fill(); }
  // arms
  const pose = p.arms || POSES[p.pose || 'idle'];
  const shY = neckY + 0.07, al = 0.62 * h / 1.75 * (p.kid ? .85 : 1);
  const hands = [];
  for (let s = 0; s < 2; s++) {
    const a = pose[s] * (s === 0 ? 1 : 1);
    const sx = (s === 0 ? -1 : 1) * tw * 0.85;
    let aa = a; if (walk !== null && (p.pose || 'idle') === 'idle') aa += Math.sin(walk + s * PI) * 0.35;
    const hnd = limb(sx, shY, aa, al, (s === 0 ? -1 : 1) * 0.25 * (Math.abs(a) > 2 ? -1 : 1), pw);
    ell(hnd[0], hnd[1], 0.045 * h / 1.75, 0.045 * h / 1.75); X.fillStyle = PLUM; X.fill();
    hands.push(hnd);
  }
  if (p.item) item(p.item, hands, h, p);
  const M = X.getTransform(); p._hands = hands.map(([a, b]) => [M.a * a + M.c * b + M.e, M.b * a + M.d * b + M.f]);
  // head
  // head: tapered plum outline (thicker bottom-right), white/cream fill, lavender shade side
  const skin = p.skin || '#fdf8f3';
  bean(0.032 * hw, headY + 0.03 * HH, hw * 1.03, HH * 1.05); X.fillStyle = PLUM; X.fill();
  bean(0, headY, hw, HH * 1.02);
  const hg = X.createLinearGradient(-hw * .5, 0, hw * .5, 0); hg.addColorStop(0, col(skin, 0, 0)); hg.addColorStop(.55, col(skin, 0, 0));
  const sc3 = hx(skin); hg.addColorStop(1, col([sc3[0] * .9, sc3[1] * .87, sc3[2] * .95], 0, 0));
  X.fillStyle = hg; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  const ex = 0.13 * hw, eo = 0.08 * hw, ey = headY - 0.0 * HH;
  const e = p.expr || 'smile', bl = blinking(p.seed || 1);
  X.lineCap = 'round';
  for (const s2 of [-1, 1]) {
    const cx = eo + s2 * ex;
    if (e === 'shock') {
      ell(eo + s2 * 0.115 * hw, ey, .11 * hw, .12 * hw); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
      ell(eo + s2 * 0.115 * hw + .02 * hw, ey + .01 * hw, .032 * hw, .036 * hw); X.fillStyle = PLUM; X.fill();
    } else if (bl) { X.beginPath(); X.moveTo(cx - .045 * hw, ey); X.lineTo(cx + .045 * hw, ey); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
    else if (e === 'neutral') { // lidded deadpan eye
      X.beginPath(); X.moveTo(cx - .09 * hw, ey - .01 * hw); X.lineTo(cx + .09 * hw, ey - .01 * hw); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
      X.beginPath(); X.ellipse(cx, ey - .01 * hw, .085 * hw, .06 * hw, 0, 0, PI); X.fillStyle = PLUM; X.fill();
    } else { ell(cx, ey, .045 * hw, .065 * hw); X.fillStyle = PLUM; X.fill(); }
    // tapered brows at -0.20 HH
    const by = ey - .2 * HH + (e === 'shock' ? -.07 * HH : 0) + (e === 'worried' ? s2 * .03 * HH : 0) + (e === 'neutral' && s2 > 0 ? -.04 * HH : 0);
    X.beginPath(); X.moveTo(cx - .09 * hw, by + .012 * HH); X.quadraticCurveTo(cx, by - .03 * HH, cx + .09 * hw, by); X.strokeStyle = PLUM; X.lineWidth = .05 * hw; X.stroke();
  }
  const my = headY + 0.22 * HH, mx = eo * 0.9;
  X.beginPath();
  if (e === 'smile') { X.arc(mx, my - 0.06 * HH, 0.1 * hw, 0.2 * PI, 0.8 * PI); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  else if (e === 'grin') { X.moveTo(mx - .15 * hw, my - .04 * HH); X.quadraticCurveTo(mx, my + .2 * HH, mx + .15 * hw, my - .04 * HH); X.closePath(); X.fillStyle = '#5b2335'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    rect(mx - .1 * hw, my - .035 * HH, .2 * hw, .045 * HH); X.fillStyle = '#ffffff'; X.fill(); }
  else if (e === 'shock') { ell(mx, my + .05 * HH, .06 * hw, .09 * HH); X.fillStyle = '#4a1d2c'; X.fill(); }
  else if (e === 'worried') { X.moveTo(mx - .08 * hw, my); X.quadraticCurveTo(mx - .03 * hw, my - .04 * HH, mx, my); X.quadraticCurveTo(mx + .03 * hw, my + .04 * HH, mx + .08 * hw, my); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  else { X.moveTo(mx - .06 * hw, my); X.lineTo(mx + .07 * hw, my - .01 * HH); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  if (p.must) { X.beginPath(); X.moveTo(mx - .2 * hw, my - .02 * HH); X.quadraticCurveTo(mx - .1 * hw, my - .14 * HH, mx, my - .06 * HH); X.quadraticCurveTo(mx + .1 * hw, my - .14 * HH, mx + .2 * hw, my - .02 * HH); X.quadraticCurveTo(mx, my - .02 * HH, mx - .2 * hw, my - .02 * HH); X.fillStyle = p.must; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); }
  hat(p.hat, headY, HH, hw, 1, p.hatLift || 0);
  X.restore(); NF = 1;
}
function hat(t, hy, HH, hw, f, lift) {
  if (!t) return; const top = hy - HH * 0.5 - lift;
  X.save(); X.translate(0, -lift * 0); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'cap') { X.beginPath(); X.ellipse(0, top + .08 * HH, .5 * hw, .2 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); }
  if (t === 'helmet') { X.beginPath(); X.ellipse(0, top + .14 * HH, .46 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#9aa0ad', 0, 0); X.fill(); X.stroke(); rect(-.62 * hw, top + .1 * HH, 1.24 * hw, .07 * HH); X.fillStyle = col('#7d8392', 0, 0); X.fill(); X.stroke(); }
  if (t === 'fedora') { rect(-.6 * hw, top + .12 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#3d3a44', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.36 * hw, top + .13 * HH); X.lineTo(-.3 * hw, top - .22 * HH); X.quadraticCurveTo(0, top - .12 * HH, .3 * hw, top - .22 * HH); X.lineTo(.36 * hw, top + .13 * HH); X.closePath(); X.fillStyle = col('#4a4652', 0, 0); X.fill(); X.stroke(); rect(-.35 * hw, top + .02 * HH, .7 * hw, .07 * HH); X.fillStyle = '#1e1b22'; X.fill(); }
  if (t === 'hard') { X.beginPath(); X.ellipse(0, top + .14 * HH, .45 * hw, .32 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f2c230', 0, 0); X.fill(); X.stroke(); rect(-.56 * hw, top + .1 * HH, 1.12 * hw, .07 * HH); X.fillStyle = col('#e0ac1e', 0, 0); X.fill(); X.stroke(); }
  if (t === 'tour') { X.beginPath(); X.ellipse(0, top + .12 * HH, .44 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#e0453a', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.ellipse(f * .42 * hw, top + .12 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#c2352c', 0, 0); X.fill(); X.stroke(); }
  if (t === 'hair') { X.beginPath(); X.ellipse(0, top + .16 * HH, .42 * hw, .2 * HH, 0, PI, 2 * PI); X.fillStyle = '#3a2620'; X.fill(); X.beginPath(); X.moveTo(-.05 * hw, top); X.quadraticCurveTo(.05 * hw, top - .2 * HH, .15 * hw, top - .1 * HH); X.stroke(); }
  X.restore();
}
function item(t, hands, h, p) {
  const [l, r] = hands; const q = h / 1.75; X.strokeStyle = PLUM; X.lineWidth = 3.6 / S;
  if (t === 'stone') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .16; rect(cx - .32, cy - .2, .64, .32); X.fillStyle = col('#ece3d0', 0, 0); X.fill(); X.stroke(); }
  if (t === 'spear') { X.beginPath(); X.moveTo(r[0], r[1] + .9); X.lineTo(r[0], r[1] - 1.8); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(r[0] - .06, r[1] - 1.8); X.lineTo(r[0], r[1] - 2.05); X.lineTo(r[0] + .06, r[1] - 1.8); X.closePath(); X.fillStyle = '#b8bcc6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    if (p.flag) { const fx = r[0], fy = r[1] - 1.75, fl = p.face || 1; X.beginPath(); X.moveTo(fx, fy);
      for (let i = 0; i <= 8; i++) X.lineTo(fx - fl * i * .1, fy + Math.sin(T * 9 + i * .8 + p.seed) * .04 * i / 8);
      for (let i = 8; i >= 0; i--) X.lineTo(fx - fl * i * .1, fy + .55 + Math.sin(T * 9 + i * .8 + p.seed) * .04 * i / 8); X.closePath(); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
      X.beginPath(); X.moveTo(fx - fl * .4, fy + .1); X.lineTo(fx - fl * .4, fy + .45); X.moveTo(fx - fl * .24, fy + .27); X.lineTo(fx - fl * .56, fy + .27); X.strokeStyle = '#fff'; X.lineWidth = .06; X.stroke(); } }
  if (t === 'hammer') { X.beginPath(); X.moveTo(r[0], r[1] + .12); X.lineTo(r[0] + .05, r[1] - .45); X.strokeStyle = col('#7a5232', 0, 0); X.lineWidth = .05; X.stroke(); rect(r[0] - .1, r[1] - .55, .3, .13); X.fillStyle = '#8c8f99'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  if (t === 'plan') { rect(l[0] - .05, l[1] - .32, .14, .6); X.fillStyle = col('#7fa6d8', 0, 0); X.fill(); X.stroke(); }
  if (t === 'spoon') { X.beginPath(); X.moveTo(r[0] - .3, r[1] + .2); X.lineTo(r[0] + .9, r[1] + .75); X.strokeStyle = col('#c9ccd6', 0, 0); X.lineWidth = .07; X.stroke(); ell(r[0] + 1.1, r[1] + .85, .32, .17, .4); X.fillStyle = col('#c9ccd6', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); if (p.dirt) { ell(r[0] + 1.1, r[1] + .76, .26, .13, .4); X.fillStyle = col('#8b6a47', 0, 0); X.fill(); } }
  if (t === 'bag') { ell(r[0] + .05 * q, r[1] + .2 * q, .17 * q, .16 * q); X.fillStyle = col('#8b5e3c', 0, 0); X.fill(); X.stroke(); }
  if (t === 'camera') { const cx = (l[0] + r[0]) / 2, cy = (l[1] + r[1]) / 2; rect(cx - .14, cy - .1, .28, .18); X.fillStyle = '#2b2830'; X.fill(); X.stroke(); ell(cx, cy - .01, .05, .05); X.fillStyle = '#7d8ab0'; X.fill(); }
}
function crowdPerson(arr) { for (const p of arr) person(p); }

// ---------- props / effect cards ----------
function banana(x, y, z, s, rot) {
  setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(-1, -2.2); X.quadraticCurveTo(1.6, 0, -0.6, 2.4); X.quadraticCurveTo(0.6, 0, -1.4, -2.0); X.closePath();
  const g = X.createLinearGradient(-1, 0, 1, 0); g.addColorStop(0, col('#ffe15a', 0, 0)); g.addColorStop(1, col('#e9b524', 0, 0));
  X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 5 / S; X.stroke();
  rect(-1.35, -2.45, .4, .35); X.fillStyle = '#6b4a2a'; X.fill(); X.stroke();
  ell(-0.6, 2.4, .12, .1); X.fillStyle = '#4a3020'; X.fill();
  X.restore();
}
function mattress(x, z, sag, sx) {
  setLayer(z, 0); X.save(); X.translate(x, 0);
  const w = 1.1, hgt = 0.32;
  X.beginPath(); X.moveTo(-w, 0); X.lineTo(-w, -hgt);
  for (let i = 0; i <= 20; i++) { const xx = -w + i * 2 * w / 20; const d = Math.exp(-Math.pow((xx - sx) / 0.35, 2)) * sag; X.lineTo(xx, -hgt + d); }
  X.lineTo(w, 0); X.closePath();
  X.fillStyle = col('#f3f1ea', 0, 0); X.fill(); X.save(); X.clip();
  for (let xx = -w; xx < w; xx += 0.16) { rect(xx, -0.6, 0.06, 0.7); X.fillStyle = col('#8fb0dc', 0, 0); X.fill(); }
  X.restore();
  X.beginPath(); X.moveTo(-w, 0); X.lineTo(-w, -hgt);
  for (let i = 0; i <= 20; i++) { const xx = -w + i * 2 * w / 20; const d = Math.exp(-Math.pow((xx - sx) / 0.35, 2)) * sag; X.lineTo(xx, -hgt + d); }
  X.lineTo(w, 0); X.closePath(); X.strokeStyle = PLUM; X.lineWidth = 4.5 / S; X.stroke();
  X.restore();
}
function barrier(z, x0, x1) {
  setLayer(z, 0);
  for (let x = x0; x <= x1; x += 4) { rect(x - .08, -1.1, .16, 1.1); X.fillStyle = col('#8c8f99', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
  rect(x0, -1.0, x1 - x0, .22); X.fillStyle = '#ffffff'; X.fill(); X.save(); X.clip();
  for (let x = x0; x < x1; x += .6) { X.beginPath(); X.moveTo(x, -.78); X.lineTo(x + .3, -1.0); X.lineTo(x + .6, -1.0); X.lineTo(x + .3, -.78); X.closePath(); X.fillStyle = col('#d8352e', 0, 0); X.fill(); }
  X.restore(); rect(x0, -1.0, x1 - x0, .22); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
}
function padlock(x, y, z, s) {
  setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.arc(0, -.5, .35, PI, 0); X.strokeStyle = '#8c8f99'; X.lineWidth = .14; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = 3 / S;
  rect(-.5, -.5, 1, .8); X.fillStyle = col('#e8b23a', 0, 0); X.fill(); X.stroke(); ell(0, -.15, .09, .12); X.fillStyle = PLUM; X.fill(); X.restore();
}
function leadWeights(x, z, n) {
  setLayer(z);
  for (let i = 0; i < n; i++) { rect(x - 2.6 + (i % 2) * .2, -0.55 * (i + 1), 5.2, 0.5); fillInk(col('#55545e', .1 * (i % 2)), 2.4); }
}
function mixer(x, z, rot) {
  setLayer(z, 0); X.save(); X.translate(x, 0);
  for (const wx of [-1, 1]) { ell(wx, -.4, .4, .4); X.fillStyle = '#2b2830'; X.fill(); }
  rect(-1.5, -1.0, 3, .5); X.fillStyle = col('#5d7c5a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3.5 / S; X.stroke();
  X.save(); X.translate(0, -2.1); X.rotate(-.4);
  X.beginPath(); X.moveTo(-1.2, -1); X.lineTo(1.0, -.6); X.lineTo(1.0, .6); X.lineTo(-1.2, 1); X.closePath(); X.fillStyle = col('#d0783e', 0, 0); X.fill(); X.stroke();
  for (let k = 0; k < 3; k++) { const xx = -1 + ((k * .7 + rot) % 2.1); X.beginPath(); X.moveTo(xx, -.9); X.lineTo(xx + .3, .9); X.stroke(); }
  X.restore(); X.restore();
}
function auger(x0, y0, x1, y1, z, k, phase) {
  setLayer(z);
  const x = lerp(x0, x1, k), y = lerp(y0, y1, k);
  X.beginPath(); X.moveTo(x0 - (x1 - x0) * .15, y0 - (y1 - y0) * .15); X.lineTo(x, y); X.strokeStyle = col('#8e94a3'); lw(26); X.stroke();
  X.strokeStyle = INK; lw(3); X.stroke();
  const n = 10; for (let i = 0; i < n; i++) { const u = ((i / n + phase) % 1); const px = lerp(x0, x, u), py = lerp(y0, y, u); X.beginPath(); X.moveTo(px - .3, py - .5); X.lineTo(px + .3, py + .5); X.strokeStyle = col('#5d6270'); lw(3); X.stroke(); }
}
function ghostLine(x, z, tilt, len) {
  setLayer(z); X.save(); X.translate(x, 0); X.rotate(tilt * VIS * PI / 180);
  X.setLineDash([1.2, 1.0]); X.beginPath(); X.moveTo(-7.7, 0); X.lineTo(-7.7, -len); X.lineTo(7.7, -len); X.lineTo(7.7, 0); X.strokeStyle = 'rgba(255,255,255,.85)'; lw(5); X.stroke(); X.setLineDash([]); X.restore();
}
function cementFlow(k, z) {
  setLayer(z);
  for (let i = 0; i < 30; i++) { const u = (i / 30 + T * 0.8) % 1; const x = lerp(-16, -9, u), y = lerp(-1.2, 1.6, u) + Math.sin(i) * .2; ell(x, y, .55, .4); X.fillStyle = col('#9b9a9f'); X.fill(); }
  // cement in ground under foundation
  ell(0, 4.4, 12 * k + .1, 1.6 * k + .05); X.fillStyle = col('#a7a6ab'); X.fill(); ink(2.4);
}

// ---------- captions ----------
const CHUNKS = (() => {
  const out = []; let cur = [];
  TL.words.forEach((w, i) => {
    cur.push(i);
    const len = cur.map(j => TL.words[j].w).join(' ').length;
    const end = /[.,:?!…]$/.test(w.w) || cur.length >= 3 || len > 12;
    const nb = TL.words[i + 1] && TL.words[i + 1].beat !== w.beat;
    if (end || nb) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur); return out;
})();
let CAPY = 1260;
function captions() {
  X.setTransform(1, 0, 0, 1, 0, 0);
  let wi = -1; for (let i = 0; i < TL.words.length; i++) if (T >= TL.words[i].s - 0.02) wi = i;
  if (wi < 0) return; const w = TL.words[wi]; const nxt = TL.words[wi + 1];
  if (T > (nxt ? nxt.s : 1e9) || T > w.e + 0.35) return;
  const txt = w.w.replace(/[–…]/g, '').trim(); if (!txt) return;
  X.font = '800 104px Poppins'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  const wd = X.measureText(txt).width, fit = Math.min(1, 960 / wd);
  X.save(); X.translate(W / 2, CAPY); X.scale(fit, fit);
  X.lineWidth = 13; X.strokeStyle = '#0d0a10'; X.strokeText(txt, 0, 0); X.fillStyle = '#ffffff'; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left';
}

// ---------- effects (flat 2D sprites in the 3D scene) ----------
function debris(x0, y0, z, t0, n = 10, spread = 6) {
  const dt = T - t0; if (dt < 0 || dt > 2.2) return; setLayer(z);
  for (let i = 0; i < n; i++) { const d = dt - rnd(i * 3) * .5; if (d < 0) continue;
    const x = x0 + (rnd(i * 7) - .5) * spread + (rnd(i * 11) - .5) * 6 * d, y = y0 + 9.8 * d * d * 1.4; if (y > 0) continue;
    X.save(); X.translate(x, y); X.rotate(d * 6 + i); rect(-.35, -.25, .7, .5); X.fillStyle = col('#e4dac8', .3); X.fill(); ink(1.8); X.restore(); }
}
function puff(x, z, t0, s = 1, y = 0) {
  const u = (T - t0) / 0.6; if (u < 0 || u > 1) return; setLayer(z);
  for (let i = 0; i < 7; i++) { const a = PI + (i / 6) * PI, r = s * (1 + 2.6 * Math.sqrt(u));
    ell(x + Math.cos(a) * r * 1.6, y - .3 * s + Math.sin(a) * r * .45 - u * s * .8, s * (.9 - .5 * u) * (1 + rnd(i) * .5), s * (.7 - .4 * u));
    X.globalAlpha = 1 - u * u; X.fillStyle = col('#eadfc8'); X.fill(); ink(2.4, PLUM); X.globalAlpha = 1; }
}
function sparkle(x, y, z, t0, s = 1, n = 5) {
  const u = (T - t0) / 0.7; if (u < 0 || u > 1) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + .4, r = s * (1.2 + 1.8 * u), k = Math.sin(u * PI) * s * .55;
    X.save(); X.translate(x + Math.cos(a) * r, y + Math.sin(a) * r); X.rotate(u * 2 + i);
    X.beginPath(); for (let j = 0; j < 8; j++) { const rr = j % 2 ? k * .35 : k; X.lineTo(Math.cos(j * PI / 4) * rr, Math.sin(j * PI / 4) * rr); } X.closePath();
    X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore(); }
}
function lightPool(x, y, z, r, rgb, a) {
  setLayer(z, 0); X.save(); X.globalCompositeOperation = 'screen';
  const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
}
function lamp(x, z, on) {
  setLayer(z, 0); rect(x - .05, -3.2, .1, 3.2); X.fillStyle = col('#2b2a35'); X.fill(); ink(2.4, PLUM);
  rect(x - .22, -3.55, .44, .4); X.fillStyle = on ? '#ffd98a' : col('#cfc7b0'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); X.moveTo(x - .32, -3.55); X.lineTo(x, -3.8); X.lineTo(x + .32, -3.55); X.closePath(); X.fillStyle = col('#2b2a35'); X.fill(); ink(2.4, PLUM);
}

// ---------- shots ----------
function keys(t, ks) {
  if (t <= ks[0].t) return Object.assign({}, ks[0]);
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (t <= b.t) { const u = sst((t - a.t) / (b.t - a.t)), o = {}; for (const k in a) o[k] = a[k] + ((b[k] ?? a[k]) - a[k]) * u; return o; }
  }
  return Object.assign({}, ks[ks.length - 1]);
}
const ramp = (t, a, d) => sst((t - a) / d);
function walkers(list) { crowdPerson(list); }

let SHOTS = [];
function matTop(x, sx, sag) { return -0.32 + Math.exp(-Math.pow((x - sx) / 0.45, 2)) * sag; }
function mattress2(z, sx, sag) {
  setLayer(z, 0); const w = 1.25;
  const path = () => { X.beginPath(); X.moveTo(-w, 0); for (let i = 0; i <= 30; i++) { const xx = -w + i * 2 * w / 30; X.lineTo(xx, matTop(xx, sx, sag)); } X.lineTo(w, 0); X.closePath(); };
  path(); X.fillStyle = col('#f3f1ea', 0, 0); X.fill(); X.save(); X.clip();
  for (let xx = -w; xx < w; xx += 0.17) { rect(xx, -0.7, 0.07, 0.8); X.fillStyle = col('#8fb0dc', 0, 0); X.fill(); }
  rect(-w, -0.06, 2 * w, .06); X.fillStyle = col('#8fb0dc', .5, 0); X.fill(); X.restore();
  path(); X.strokeStyle = PLUM; X.lineWidth = 4.5 / S; X.stroke();
}
function pipe(pts, z, phase) {
  setLayer(z); X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]));
  X.strokeStyle = INK; lw(30); X.stroke(); X.strokeStyle = col('#9097a6'); lw(22); X.stroke();
  // blobs travelling
  let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  for (let k = 0; k < 14; k++) { let u = ((k / 14 + phase) % 1) * L, i = 0; while (i < seg.length - 1 && u > seg[i]) { u -= seg[i]; i++; }
    const a = pts[i], b = pts[i + 1], t = clamp(u / seg[i], 0, 1); ell(lerp(a[0], b[0], t), lerp(a[1], b[1], t), .28, .28); X.fillStyle = col('#c5c4ca'); X.fill(); }
}
function auger2(z, k, phase, tGrab) {
  const x0 = -22, y0 = -0.2, x1 = -7, y1 = 5.6, x = lerp(x0, x1, k), y = lerp(y0, y1, k);
  setLayer(z);
  X.beginPath(); X.moveTo(x0 - 4, y0 - 1.2); X.lineTo(x, y); X.strokeStyle = INK; lw(34); X.stroke(); X.strokeStyle = col('#a3a9b8'); lw(26); X.stroke();
  for (let i = 0; i < 16; i++) { const u = ((i / 16 + phase) % 1); const px = lerp(x0 - 4, x, u), py = lerp(y0 - 1.2, y, u); X.beginPath(); X.moveTo(px - .25, py - .45); X.lineTo(px + .25, py + .45); X.strokeStyle = col('#5d6270'); lw(3.4); X.stroke(); }
  // dirt chunks going up & out
  if (k > 0.3) for (let i = 0; i < 10; i++) { const u = 1 - ((i / 10 + T * .7) % 1); const px = lerp(x0 - 4, x, u), py = lerp(y0 - 1.2, y, u); ell(px, py - .1, .32, .26); X.fillStyle = col('#7b5b3d'); X.fill(); }
  // drill rig
  rect(x0 - 6.5, -3.2, 4, 3.2); fillInk(col('#e46a2a'), 3.4); rect(x0 - 6, -2.6, 1.4, 1.1); fillInk(col('#8fc0e8'), 2.4);
  ell(x0 - 5.8, -.1, .7, .7); fillInk('#2b2830', 2); ell(x0 - 3.2, -.1, .7, .7); fillInk('#2b2830', 2);
}
function build() {
  const bh = beat('hook'), bb = beat('build'), btl = beat('tilt'), bs = beat('soil'), bw = beat('war'), bse = beat('settle'),
    bd = beat('deadpan'), bba = beat('banana'), bc = beat('cement'), bm = beat('mattress'), bbl = beat('bells'), bdr = beat('drill'), br = beat('rise'), bt = beat('tourists');
  const tE = wt('Erstes'), tZ = wt('Zweites'), tD = wt('Drittes'), tK = wt('kippt'), tLeider = wt('Leider'), tBM = wt('Baumeister'),
    tBan = wt('Banane'), tFast = wt('Fast', bc.s), tErg = wt('Ergebnis'), tSch = wt('schiefer', tErg), tSchwer = wt('schwerer'),
    tGes = wt('geschlossen'), tRett = wt('Rettung'), tGrab = wt('graben'), tLoe = wt('Löffel'), tZent = wt('Zentimeter'), tGanz = wt('Ganz'),
    tBl = wt('Bloß'), tSeh = wt('sehen'), tKrieg = wt('Krieg'), tGlock = wt('Glockenturm'), tDom = wt('Dom'), tUm = wt('umgefallen'), tHae = wt('hätte'), tLaeut = wt('Läuten'), tEin = wt('einstürzen'), tZu = wt('Zuerst'), tHilft = wt('Hilft');
  KICKS = [{ t: tKrieg, a: 10 }, { t: tE + .05, a: 9 }, { t: tZ + .05, a: 9 }, { t: tD + .05, a: 11 }, { t: tK + .1, a: 14 }, { t: tBM, a: 9 },
    { t: tBan, a: 10 }, { t: tSch, a: 16 }, { t: tGes, a: 8 }, { t: tGrab, a: 8 }, { t: tBl, a: 10 }];
  const storeyAt = t => (t < tE - .05 ? 0.16 : 0) + clamp((t - (tE - .08)) / .3, 0, 1) + clamp((t - (tZ - .08)) / .3, 0, 1) + clamp((t - (tD - .08)) / .3, 0, 1);
  const builders = t => [
    { x: -5.5 + (t - bb.s) * 0.8, z: -76, walk: (t - bb.s) * 7, pose: 'carry', item: 'stone', hat: 'cap', c: '#b05a3c', seed: 3, face: 1 },
    { x: 6 - (t - bb.s) * 0.8, z: -74, walk: (t - bb.s) * 6.5, hat: 'cap', c: '#4f7fb8', seed: 5, face: -1, item: 'hammer', pose: 'hold' },
    { x: -1.6, z: -78, pose: (t > tE ? 'point' : 'idle'), hat: 'cap', c: '#6b8f3a', seed: 8, expr: t > tD ? 'grin' : 'smile', item: 'plan' }];
  const engineers = (k, lift, z) => [
    { x: -7.0, z: z, hat: 'fedora', c: '#4a4652', seed: 41, face: 1, pose: k > .05 ? 'shock' : 'point', expr: k > .05 ? 'shock' : 'smile', hatLift: lift, lean: -5 * k },
    { x: -6.1, z: z + .6, hat: 'fedora', c: '#5a5560', seed: 42, face: 1, item: 'plan', expr: k > .05 ? 'shock' : 'neutral', pose: k > .05 ? 'shock' : 'hold', hatLift: lift * 1.2 },
    { x: -5.2, z: z - .3, hat: 'fedora', c: '#3d3a44', seed: 43, face: -1, expr: k > .05 ? 'shock' : 'smile', pose: k > .05 ? 'shock' : 'idle', hatLift: lift * .9 }];
  SHOTS = [
    { s: 0, e: bh.e, cam: t => keys(t, [{ t: 0, x: 5, y: -2, z: -138, gy: 1580, roll: -4 }, { t: bh.e, x: 2, y: -2, z: -112, gy: 1560, roll: -4.6 }]),
      draw: t => { bgPass({ crowd: true });
        const tip = ramp(t, tUm - .05, .55) * (1 - ramp(t, tHae - .05, .35)); const wob = t > tHae ? Math.sin((t - tHae) * 13) * Math.exp(-(t - tHae) * 3.5) * 1.2 : Math.sin(t * 9) * .25 * tip;
        tower({ x: 0, z: 0, tilt: 4 + 7 * tip + wob, bend: .9, n: 8, crack: tip });
        const fl = t > tUm ? (t - tUm) : 0, sc = t > tUm;
        crowdPerson([{ x: -3 - fl * 5, z: -100, c: '#e0453a', hat: 'tour', seed: 2, pose: sc ? 'shock' : 'up', expr: sc ? 'shock' : 'smile', face: sc ? -1 : 1, walk: sc ? t * 16 : null },
          { x: -4.4 - fl * 4.4, z: -101, c: '#3b6fb5', seed: 4, item: sc ? null : 'camera', pose: sc ? 'shock' : 'hold2', expr: sc ? 'shock' : 'smile', face: -1, walk: sc ? t * 15 : null },
          { x: 7 - t * .8 + fl * 5, z: -98, c: '#f0b23a', seed: 6, walk: t * (sc ? 16 : 6), face: sc ? 1 : -1, pose: sc ? 'shock' : 'idle', expr: sc ? 'shock' : 'smile' }]); } },
    { s: bb.s, e: bb.e, cam: t => keys(t, [{ t: bb.s, x: -66, y: -2.5, z: -150, gy: 1450, roll: -3 }, { t: tDom + .2, x: -60, y: -2.5, z: -142, gy: 1450, roll: -3 }, { t: tGlock + .6, x: 0, y: -2.5, z: -96, gy: 1500, roll: -3.5 }, { t: bb.e, x: 1, y: -2.5, z: -88, gy: 1520, roll: -4 }]),
      draw: t => { bgPass({}); tower({ x: 0, z: 0, n: storeyAt(t), tilt: 0, scaf: true }); crowdPerson(builders(t)); } },
    { s: btl.s, e: btl.e, cam: t => keys(t, [{ t: btl.s, x: -4, y: -1.8, z: -58, gy: 1480, roll: 4.4 }, { t: btl.e, x: -4, y: -1.8, z: -54, gy: 1480, roll: 4.8 }]),
      draw: t => { bgPass({}); const k = ramp(t, tK - .05, .55); const pre = t < tK ? Math.sin(t * 23) * .12 * ramp(t, btl.s, tK - btl.s) : 0; tower({ x: 0, z: 0, n: 3, instant: 3, tilt: 2.0 * k + pre, scaf: true, crack: ramp(t, tK, .8) }); debris(3, -22, 0, tK + .05, 12, 14);
        crowdPerson([{ x: -5.3, z: -47, face: 1, hat: 'cap', c: '#b05a3c', seed: 3, expr: k > .1 ? 'shock' : 'smile', pose: k > .1 ? 'shock' : 'idle', lean: -6 * k },
          { x: -4.5, z: -46.5, face: 1, hat: 'cap', c: '#6b8f3a', seed: 8, expr: k > .1 ? 'shock' : 'smile', item: 'plan', pose: k > .2 ? 'point' : 'idle', jump: -0.25 * Math.sin(clamp((t - tK) / .3, 0, 1) * PI) }]); } },
    { s: bs.s, e: bs.e, cam: t => keys(t, [{ t: bs.s, x: 2, y: 0, z: -82, gy: 1500, roll: 0 }, { t: bs.s + 1.0, x: 2, y: 0, z: -78, gy: 640, roll: 0 }, { t: bs.e, x: 3, y: 0, z: -72, gy: 600, roll: 1.2 }]),
      draw: t => { bgPass({}); const k = ramp(t, bs.s + .6, 2.4); soil({ squish: 1.6 * k, press: 8 }); tower({ x: 0, z: 0, n: 3, instant: 3, tilt: 2 + .6 * k, sink: .5 * k, cut: true, noShadow: true }); } },
    { s: bw.s, e: bw.e, gold: t => .5 - .5 * Math.cos(clamp((t - bw.s) / (bw.e - bw.s), 0, 1) * 2 * PI * 1.5), cloudFast: 1,
      cam: t => keys(t, [{ t: bw.s, x: -4, y: -2, z: -84, gy: 1430, roll: -3 }, { t: bw.e, x: 3, y: -2, z: -76, gy: 1430, roll: -3.8 }]),
      draw: t => { bgPass({}); const u = clamp((t - bw.s) / (bw.e - bw.s), 0, 1);
        tower({ x: 0, z: 0, n: 3, instant: 3, tilt: 2.6, sink: .5, scaf: true, grass: .2 + u * 1.2 });
        const sol = []; for (let i = 0; i < 6; i++) sol.push({ x: -5 + (t - bw.s) * 3.0 - i * 1.6, z: -67 + (i % 2) * .8, walk: (t - bw.s) * 8, hat: 'helmet', c: i % 2 ? '#c8282e' : '#e9e1cf', belt: '#5a3a24', item: 'spear', flag: i % 3 === 0, pose: 'hold', seed: 20 + i, face: 1, expr: 'neutral' });
        crowdPerson(sol); } },
    { s: bse.s, e: bse.e, cam: t => keys(t, [{ t: bse.s, x: -10, y: 0, z: -66, gy: 520, roll: -1 }, { t: bse.e, x: -6, y: 0, z: -58, gy: 600, roll: -1.8 }]),
      draw: t => { bgPass({}); const k = ramp(t, bse.s + .8, 2.2); soil({ particles: true, firm: k, squish: 1.6 * (1 - k * .4), press: 8 }); tower({ x: 0, z: 0, n: 3, instant: 3, tilt: 2.6, sink: .5, cut: true, noShadow: true, grass: 1.4 }); } },
    { s: bd.s, e: tLeider - .02, dof: 10, cam: t => keys(t, [{ t: bd.s, x: 3, y: -1.4, z: -18, hy: 420, roll: 3 }, { t: tLeider, x: 4, y: -1.4, z: -16.5, hy: 420, roll: 3.4 }]),
      draw: t => { bgPass({ tower: { x: -30, z: 40, n: 3, instant: 3, tilt: 2.6, sink: .5, grass: 1.4 } });
        const sol = []; for (let i = 0; i < 4; i++) sol.push({ x: 1 + (t - bd.s) * 2.4 + i * 1.7, z: -8 - (i % 2) * 1.2, walk: (t - bd.s) * 7.5 + i, hat: 'helmet', c: i % 2 ? '#c8282e' : '#e9e1cf', belt: '#5a3a24', item: 'spear', flag: i === 0, pose: i === 2 ? 'wave' : 'hold', seed: 30 + i, face: 1, expr: 'smile' });
        crowdPerson(sol); } },
    { s: tLeider - .02, e: bd.e, dof: 13, cam: t => keys(t, [{ t: tLeider, x: 0, y: -1.5, z: -12, hy: 260, roll: -4 }, { t: bd.e, x: 0, y: -1.5, z: -10.5, hy: 260, roll: -4.6 }]),
      draw: t => { bgPass({ tower: { x: 10, z: 30, n: 3, instant: 3, tilt: 2.6, sink: .5, grass: 1.4 } }); const k = eob((t - tLeider - .05) / .3);
        person({ x: 0, z: -6, y: (1 - k) * 2.2, hat: 'cap', c: '#b05a3c', seed: 3, expr: 'grin', item: 'hammer', pose: 'cheer', face: 1 }); } },
    { s: bba.s, e: bba.e, cam: t => keys(t, [{ t: bba.s, x: 0, y: -2, z: -100, gy: 1750, roll: 3.5 }, { t: tBan - .3, x: 4, y: -2, z: -150, gy: 1620, roll: 4.2 }, { t: bba.e, x: 6, y: -2, z: -140, gy: 1640, roll: 4.4 }]),
      draw: t => { bgPass({}); const n = 3 + clamp((t - bba.s - .2) / (tBan - .6 - bba.s - .2), 0, 1) * 5;
        tower({ x: 0, z: 0, n, instant: 3, tilt: 2.6, sink: .5, bend: 1.0 * clamp(n - 3, 0, 1), scaf: true });
        if (t > tBan - .05) { const k = eob((t - tBan + .05) / .3); banana(16, -26, -40, 2.4 * k, -.25); } } },
    { s: bc.s, e: tFast - .02, cam: t => keys(t, [{ t: bc.s, x: -6, y: -1.2, z: -122, gy: 1570, roll: -4 }, { t: tFast, x: -5.5, y: -1.2, z: -116, gy: 1570, roll: -4.4 }]),
      draw: t => { bgPass({}); tower({ x: 0, z: 0, tilt: 4.6, bend: 1.0, n: 8, sink: .6 }); crowdPerson(engineers(0, 0, -110)); } },
    { s: tFast - .02, e: tErg - .02, cam: t => keys(t, [{ t: tFast, x: -13, y: 0, z: -54, gy: 820, roll: 0 }, { t: tErg, x: -11, y: 0, z: -49, gy: 790, roll: .8 }]),
      draw: t => { bgPass({}); soil({ squish: 1.0, press: 8 }); const k = ramp(t, tFast, tErg - tFast);
        setLayer(0); ell(1, 4.3, 13 * k + .1, 1.4 * k + .05); X.fillStyle = col('#b4b3b8'); X.fill(); ink(2.6);
        tower({ x: 0, z: 0, tilt: 4.6, bend: 1.0, n: 8, sink: .6, cut: true, noShadow: true });
        pipe([[-17, -1.6], [-13, -1.6], [-11, 2], [-6, 4.2]], -.5, T * .9); mixer(-19, -1, T * 1.3);
        person({ x: -13.6, z: -36, hat: 'fedora', c: '#4a4652', seed: 41, face: 1, pose: 'point', expr: 'smile' }); } },
    { s: tErg - .02, e: bc.e, cam: t => keys(t, [{ t: tErg, x: -5.5, y: -1.2, z: -128, gy: 1580, roll: -4 }, { t: bc.e, x: -5, y: -1.2, z: -120, gy: 1580, roll: -4.6 }]),
      draw: t => { bgPass({}); const k = ramp(t, tSch - .05, .4); tower({ x: 0, z: 0, tilt: 4.6 + .9 * k, bend: 1.0, n: 8, sink: .6 + .3 * k, crack: ramp(t, tSch, .7) }); debris(7, -52, 0, tSch, 14, 10);
        const lift = k > 0 ? Math.sin(clamp((t - tSch) / .6, 0, 1) * PI) * .5 : 0; crowdPerson(engineers(k, lift, -116)); } },
    { s: bbl.s, e: bbl.e, cam: t => keys(t, [{ t: bbl.s, x: .3, y: -55.6, z: -14.5, hy: 260, roll: -3 }, { t: tLaeut, x: .2, y: -55.6, z: -13.6, hy: 260, roll: -4 }, { t: bbl.e, x: .1, y: -55.6, z: -13, hy: 260, roll: -5 }]),
      draw: t => { bgPass({});
        const FY = -54.3, sw = t > tLaeut ? Math.sin((t - tLaeut) * 5) * .12 * Math.exp(-(t - tLaeut) * 1.2) * (t < tEin + 1.2 ? 1 : 0) : 0;
        // bell chamber arch frame (marble) with opening
        setLayer(-2.5); X.beginPath(); X.rect(-30, -80, 60, 40); X.moveTo(-1.3, FY); X.lineTo(-1.3, -58.2); X.arc(0, -58.2, 1.3, PI, 0, false); X.lineTo(1.3, FY); X.closePath();
        X.fillStyle = col('#e9dfcc', .35); X.fill('evenodd'); X.beginPath(); X.moveTo(-1.3, FY); X.lineTo(-1.3, -58.2); X.arc(0, -58.2, 1.3, PI, 0, false); X.lineTo(1.3, FY); ink(5);
        for (let y = FY - 1; y > -64; y -= .7) { X.beginPath(); X.moveTo(-30, y); X.lineTo(-1.4, y); X.moveTo(1.4, y); X.lineTo(30, y); X.strokeStyle = col('#c9bca5', .4); lw(1.2); X.stroke(); }
        rect(-30, FY, 60, 6); X.fillStyle = col('#cbbfa8', .4); X.fill(); X.beginPath(); X.moveTo(-30, FY); X.lineTo(30, FY); ink(4);
        // beam + bell
        setLayer(-4.2); rect(-3, -59.2, 6, .35); fillInk(col('#6b4a2e'), 3.5);
        X.save(); X.translate(0, -58.85); X.rotate(sw);
        X.beginPath(); X.moveTo(-.45, 0); X.quadraticCurveTo(-.55, .9, -.85, 1.5); X.lineTo(.85, 1.5); X.quadraticCurveTo(.55, .9, .45, 0); X.closePath();
        const bg = X.createLinearGradient(-.85, 0, .85, 0); bg.addColorStop(0, col('#c8913f')); bg.addColorStop(.35, col('#e6b25a')); bg.addColorStop(1, col('#7a5228')); X.fillStyle = bg; X.fill(); ink(4);
        rect(-.9, 1.45, 1.8, .16); fillInk(col('#a8762f'), 3); ell(0, 1.72, .14, .14); fillInk(col('#5a3a1e'), 2.4);
        X.beginPath(); X.moveTo(-.9, 1.62); X.lineTo(.9, 1.85); X.moveTo(.9, 1.62); X.lineTo(-.9, 1.85); X.strokeStyle = col('#c9b48a'); lw(7); X.stroke(); // ropes tying the clapper
        X.restore();
        person({ x: 1.25, y: FY, z: -6.2, h: 1.75, hat: 'cap', c: '#4a5a7a', seed: 81, face: -1, arms: [-.2, 2.75], expr: t > tEin - .1 ? 'shock' : 'worried' });
        if (t > tLaeut - .1) sparkle(0, -57.4, -4.2, tLaeut, .35, 4);
      } },
    { s: bm.s, e: bm.e, dof: 12, cam: t => keys(t, [{ t: bm.s, x: 0, y: -1.0, z: -9.5, hy: 330, roll: 3 }, { t: bm.e, x: .1, y: -1.0, z: -8.6, hy: 330, roll: 3.5 }]),
      draw: t => { bgPass({ tower: { x: -22, z: 60, tilt: 5.2, bend: 1, n: 8 } }); const k = ramp(t, tSchwer - .1, .6);
        const sx = .25 * k, sag = .06 + .2 * k; mattress2(-4, sx, sag);
        person({ x: 0, y: matTop(0, sx, sag) + .03, z: -4, h: 1.2, kid: true, hat: 'hair', c: '#f0b23a', seed: 51, item: 'bag', pose: 'hold', lean: 12 * k, face: 1, expr: k > .3 ? 'worried' : 'smile' }); } },
    { s: bdr.s, e: tRett - .02, cam: t => keys(t, [{ t: bdr.s, x: 2, y: -2, z: -118, gy: 1560, roll: -3.5 }, { t: tZu + .3, x: -8, y: -2, z: -70, gy: 1500, roll: -2.5 }, { t: tRett, x: -7, y: -2, z: -64, gy: 1500, roll: -3 }]),
      draw: t => { bgPass({}); leadWeights(-13, 1, Math.round(clamp((t - tZu) / (tHilft - tZu), 0, 1) * 7)); tower({ x: 0, z: 0, tilt: 5.5 - .15 * ramp(t, tHilft - .4, .5), bend: 1, n: 8, sink: .9 }); barrier(-70, -12, 14);
        if (t > tGes - .05) padlock(1, -10, -60, 2.6 * eob((t - tGes + .05) / .3)); } },
    { s: tRett - .02, e: tLoe - .25, cam: t => keys(t, [{ t: tRett, x: -8, y: 0, z: -64, gy: 760, roll: 0 }, { t: tGrab + .5, x: -11, y: 0, z: -58, gy: 720, roll: -1 }, { t: tLoe, x: -11.5, y: 0, z: -55, gy: 700, roll: -1.6 }]),
      draw: t => { bgPass({}); soil({ squish: 0.6, press: 8, firm: .6 }); const k = ramp(t, tGrab - .1, 1.0);
        leadWeights(-13, 1, 7);
        tower({ x: 0, z: 0, tilt: 5.5, bend: 1, n: 8, sink: .9, cut: true, noShadow: true });
        if (k > 0) auger2(-.5, k, T * .9, tGrab);
        setLayer(-.5); ell(-27, 0, 2.2, .9 * clamp((t - tGrab) / 2, 0, 1) + .03); X.fillStyle = col('#7b5b3d'); X.fill(); ink(2.4); } },
    { s: tLoe - .25, e: bdr.e, dof: 9, cam: t => keys(t, [{ t: tLoe - .25, x: .1, y: -1.2, z: -11.5, hy: 60, roll: 3.6 }, { t: bdr.e, x: .2, y: -1.2, z: -10.6, hy: 60, roll: 4.2 }]),
      draw: t => { bgPass({ tower: { x: 30, z: 60, tilt: 5.5, bend: 1, n: 8, sink: .9 } });
        setLayer(-6.4); X.save(); X.translate(-1.4, 0); X.rotate(-.5); rect(-2.5, -.35, 2.5, .7); fillInk(col('#a3a9b8', 0, 0), 4, PLUM); X.restore();
        const ph = (t - tLoe) * 2.2, cyc = ((ph % 1) + 1) % 1, dip = Math.sin(cyc * PI);
        setLayer(-6.2); ell(-1.25, 0, .6, .32); X.fillStyle = col('#7b5b3d', 0, 0); X.fill(); ink(3.5, PLUM);
        rect(1.05, -.55, .55, .55); fillInk(col('#8c8f99', 0, 0), 3.5, PLUM); ell(1.32, -.52, .26, .06); X.fillStyle = col('#7b5b3d', 0, 0); X.fill();
        if (cyc > .45) { const u = (cyc - .45) / .55; ell(lerp(-0.9, 1.32, u), -.9 - Math.sin(u * PI) * 1.3 + u * .3, .12, .1); X.fillStyle = col('#7b5b3d', 0, 0); X.fill(); ink(2.5, PLUM); }
        person({ x: 0.1, z: -6, face: -1, arms: [-.2, cyc < .45 ? 1.05 : 1.05 + (cyc - .45) * 3.2], item: 'spoon', dirt: cyc < .5, hat: 'hard', c: '#e46a2a', seed: 62, expr: 'smile' }); } },
    { s: br.s, e: br.e, cam: t => keys(t, [{ t: br.s, x: 3, y: -2, z: -150, gy: 1640, roll: 3 }, { t: br.e, x: 5, y: -2, z: -118, gy: 1820, roll: 3.6 }]),
      draw: t => { bgPass({}); const k = ramp(t, br.s + .25, tZent - br.s); ghostLine(0, -.5, 5.5, 56); tower({ x: 0, z: 0, tilt: 5.5 - 1.5 * k, bend: 1, n: 8, sink: .9 }); } },
    { s: bt.s, e: bt.e, gold: t => .65 * ramp(t, bt.s + 2.5, 4), cam: t => keys(t, [{ t: bt.s, x: 20, y: -.6, z: -168, hy: 640, roll: -1.2 }, { t: tSeh - 1, x: 20, y: -.6, z: -165, hy: 640, roll: -1.6 }, { t: bt.e, x: 20, y: -.6, z: -172, hy: 640, roll: -2 }]),
      draw: t => { bgPass({ crowd: true });
        const push = ramp(t, tGanz, .5) * (1 - ramp(t, tBl, .25)); const wob = t > tBl ? Math.sin((t - tBl) * 18) * Math.exp(-(t - tBl) * 4) * .4 : 0;
        const tilt = 4 - .9 * push + wob; tower({ x: 0, z: 0, tilt, bend: 1, n: 8, sink: .9 });
        const pz = cam.z + 9.5, St = cam.f / (0 - cam.z), a = tilt * VIS * PI / 180, yank = ramp(t, tBl, .25);
        const probe = (x) => { const keep = X; X = bgx; const p = { x, z: pz, face: -1, pose: 'push', lean: 8 * (1 - yank) }; person(p); X = keep; return p._hands[0][0] < p._hands[1][0] ? p._hands[0] : p._hands[1]; };
        const h0 = probe(5), h1 = probe(6); const dxdx = h1[0] - h0[0];
        const wy = (h0[1] - H / 2 - cam.hy) / St + cam.y, hm = (0.9 + 7.7 * Math.sin(a) - wy) / Math.cos(a);
        const edgeX = W / 2 + St * (7.7 * Math.cos(a) + hm * Math.sin(a) - cam.x);
        const px = 5 + (edgeX - h0[0]) / dxdx; 
        crowdPerson([
          { x: px - 1.45 * yank, z: pz - .4 * yank, face: yank > .5 ? 1 : -1, pose: t > tBl + .5 ? 'cheer' : 'push', hat: 'tour', c: '#3b6fb5', seed: 71, expr: t > tBl + .5 ? 'smile' : (t > tBl ? 'shock' : 'grin'), lean: 8 * (1 - yank), jump: yank > 0 && yank < 1 ? -.3 * Math.sin(yank * PI) : 0 },
          { x: px + 1.6, z: pz + .9, face: -1, pose: t > tBl + .4 ? 'up' : 'shock', hat: 'tour', c: '#e0453a', seed: 72, expr: t > tBl + .4 ? 'smile' : 'shock' },
          { x: px + .8, z: pz + .6, face: -1, pose: t > tBl + .4 ? 'wave' : 'point', c: '#f0b23a', seed: 73, item: t > tBl + .4 ? 'camera' : null, expr: 'smile' }]); } },
  ];
  const day = () => ({}), night = n => () => ({ night: n });
  const LIGHT = [day, day, day, day, null, night(.55), () => ({ gold: .75 }), day, day, day, day, day, () => ({ gold: .6, night: .45 }), night(.8), () => ({ gold: .55, night: .35 }), night(.75), night(.8), () => ({ gold: .7 }), null];
  SHOTS.forEach((sh, i) => { if (LIGHT[i]) sh.light = LIGHT[i]; });
  SHOTS[4].gold = null; SHOTS[4].light = t => { const u = clamp((t - bw.s) / (bw.e - bw.s), 0, 1); return { gold: .8 * Math.sin(u * PI * 3) ** 2, night: .85 * Math.exp(-Math.pow((u - .55) / .14, 2)) }; };
  SHOTS[13].capY = 700;
  TREMORS = [{ a: tUm - .2, b: tHae + .3, amp: 7 }, { a: tK - 1.0, b: tK + .7, amp: 4 }, { a: tSch - .6, b: tSch + .6, amp: 6 }, { a: tGes - .4, b: tGes + .6, amp: 2.5 }, { a: br.s + .2, b: tZent, amp: 2 }];
  DANGER = [tUm, tK, tSch, tEin];
  TREMORS.push({ a: tEin - .3, b: tEin + .8, amp: 6 });
  KICKS.push({ t: tUm + .1, a: 12 });
  SHOTS[1].xf = false; SHOTS[7].xf = false;
  SHOTS[1].fx = t => { for (const tt of [tE, tZ, tD]) puff(0, -1, tt + .05, 2.2); };
  SHOTS[2].fx = t => { puff(-3, -1, tK + .1, 2.4); };
  SHOTS[7].fx = t => { sparkle(0, -2.4, -6, tBM, .28, 6); };
  SHOTS[8].fx = t => { sparkle(16, -26, -40, tBan, 2.2, 6); };
  SHOTS[11].fx = t => { puff(-6, -1, tSch + .15, 3.2); puff(8, -1, tSch + .15, 3.2); };
  SHOTS[13].fx = t => { lamp(-1.25, -4.3, true); lightPool(-1.25, -3.5, -4.3, 2.6, '255,205,120', .75); lightPool(-.5, -.6, -4.1, 2.2, '255,190,110', .55); };
  SHOTS[15].fx = t => { lightPool(-22, -2, -.5, 16, '255,215,140', .55); lightPool(-7, 3, -.5, 10, '255,215,140', .3); };
  SHOTS[16].fx = t => { lightPool(-.4, -1.4, -6, 3.4, '255,215,140', .6); };
  SHOTS[17].fx = t => { sparkle(4, -54, -.5, tZent + .3, 3, 6); };
  SHOTS[18].fx = t => { };

}

let BGT = null;
function bgPass(o) { BGT = o; }
let fr0 = 0, GRADE = 'brightness(.9) contrast(1.28) saturate(1.15)';
function drawShot(sh) {
  const c = sh.cam(T); cam = Object.assign({ f: 2460, sx: 0, sy: 0, cloudFast: sh.cloudFast || 0 }, c);
  if (c.gy !== undefined) cam.hy = c.gy - H / 2 + (cam.f / (0 - cam.z)) * cam.y;
  applyKicks();
  const L = sh.light ? sh.light(T) : {}; GOLD = sh.gold ? sh.gold(T) : (L.gold || 0); NIGHT = L.night || 0;
  X = bgx; X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const origBg = bgPass;
  bgPass = (o) => { farWorld(o); if (o.tower) tower(o.tower); X = main; X.setTransform(1, 0, 0, 1, 0, 0); main.clearRect(0, 0, W, H);
    main.filter = sh.dof ? `blur(${sh.dof * 0.6}px)` : 'none'; main.drawImage(BG, 0, 0); main.filter = 'none'; };
  sh.draw(T); bgPass = origBg; X = main;
  if (sh.fx) sh.fx(T);
}
function render(fr) {
  T = fr / FPS; fr0 = fr;
  const i = SHOTS.findIndex(s => T >= s.s && T < s.e); const si = i < 0 ? SHOTS.length - 1 : i, sh = SHOTS[si];
  const XF = 7 / FPS, prev = SHOTS[si - 1];
  if (prev && sh.xf !== false && T < sh.s + XF) {
    drawShot(prev); pvx.setTransform(1, 0, 0, 1, 0, 0); pvx.clearRect(0, 0, W, H); pvx.drawImage(CV, 0, 0);
    drawShot(sh); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = 1 - sst((T - sh.s) / XF); main.drawImage(PREV, 0, 0); main.globalAlpha = 1;
  } else drawShot(sh);
  X = main;
  // flash after hook
  const fT = TL.beats[1].s; if (T >= fT && T < fT + 8 / FPS) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,255,255,${1 - (T - fT) * FPS / 8})`; X.fillRect(0, 0, W, H); }
  // grade + vignette
  X.setTransform(1, 0, 0, 1, 0, 0); pvx.setTransform(1, 0, 0, 1, 0, 0); pvx.clearRect(0, 0, W, H); pvx.drawImage(CV, 0, 0);
  main.filter = GRADE; main.drawImage(PREV, 0, 0); main.filter = 'none';
  const vg = X.createRadialGradient(W / 2, H / 2, H * .32, W / 2, H / 2, H * .78);
  vg.addColorStop(0, 'rgba(15,8,35,0)'); vg.addColorStop(1, 'rgba(15,8,35,.38)'); X.fillStyle = vg; X.fillRect(0, 0, W, H);
  let dg = 0; for (const d of DANGER) { const u = (T - d) / .9; if (u >= 0 && u < 1) dg = Math.max(dg, Math.sin(u * PI)); }
  if (dg > 0) { const rg = X.createRadialGradient(W / 2, H / 2, H * .28, W / 2, H / 2, H * .72); rg.addColorStop(0, 'rgba(200,20,30,0)'); rg.addColorStop(1, `rgba(200,20,30,${.42 * dg})`); X.fillStyle = rg; X.fillRect(0, 0, W, H); }
  CAPY = sh.capY || 1260; if (!window.NOCAP) captions();
}
window.render = render;
window.SHOTS_INFO = () => SHOTS.map(s => [s.s, s.e]);
