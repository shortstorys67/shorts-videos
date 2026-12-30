// Der Countdown kommt aus einem Stummfilm. Nur generische Bohnenkopf-Figuren (keine Porträts realer Personen), keine Marken/Logos.
// ---------- hats / items ----------
const _hatCD = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'beret') { X.beginPath(); X.ellipse(-.05 * hw, top + .1 * HH, .58 * hw, .2 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#2a2a3a', 0, 0); X.fill(); X.stroke();
    rect(-.02 * hw, top - .14 * HH, .05 * hw, .1 * HH); X.fill(); X.restore(); return; }
  if (t === 'flat') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#6a5a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(-.38 * hw, top + .13 * HH, .3 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#5a4a3a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'grey') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a5e5a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .17 * HH, .32 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1a1e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'cloche') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .4 * HH, 0, PI * 1.0, PI * 2.0); X.closePath(); X.fillStyle = col('#8a3a5a', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .12 * HH, hw, .08 * HH); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'party2') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatCD(t, hy, HH, hw, f, lift);
};
const _itemCD = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'megaphone') { X.save(); X.translate(r[0], r[1] - .05); X.rotate(-.5); X.beginPath(); X.moveTo(0, -.05); X.lineTo(.42, -.16); X.lineTo(.42, .16); X.lineTo(0, .05); X.closePath();
    X.fillStyle = col('#e8e0c8', 0, 0); X.fill(); X.stroke(); ell(.42, 0, .04, .16); X.fillStyle = col('#c8b898', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'mic') { X.save(); X.translate(r[0], r[1]); rect(-.025, -.05, .05, .2); X.fillStyle = '#2a2830'; X.fill(); X.stroke(); rect(-.07, -.22, .14, .18); X.fillStyle = col('#c8ccd6', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { rect(-.07, -.19 + i * .05, .14, .012); X.fillStyle = '#6a6e7a'; X.fill(); } X.restore(); return; }
  if (t === 'reel') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .2; filmReel(cx, cy, null, .32, 1); return; }
  if (t === 'roll') { const cx = r[0] + .05, cy = r[1] - .15; rect(cx - .06, cy - .3, .12, .5); X.fillStyle = col('#7fa6d8', 0, 0); X.fill(); X.stroke(); return; }
  return _itemCD(t, hands, h, p);
};
// ---------- Figuren ----------
const regie = o => Object.assign({ c: '#2a2a36', hat: 'beret', belt: '#6a4a2a', shoe: '#1a1418', seed: 701, h: 1.8, expr: 'grin', item: 'megaphone' }, o);
const kamera = o => Object.assign({ c: '#7a5a3a', hat: 'flat', belt: '#3a2a1e', shoe: '#2a1e18', seed: 703, h: 1.72, expr: 'grin' }, o);
const diva = o => Object.assign({ c: '#c84a6a', hat: 'cloche', belt: null, shoe: '#2a1e28', seed: 705, h: 1.66, expr: 'grin' }, o);
const pionier = o => Object.assign({ c: '#e8e8ee', hat: 'hair', must: '#4a3a32', belt: null, shoe: '#2a1e18', seed: 707, h: 1.78, expr: 'grin' }, o);
const herr = o => Object.assign({ c: '#26222e', hat: 'tophat', belt: null, shoe: '#111', seed: 709, h: 1.8, expr: 'grin' }, o);
const amt = o => Object.assign({ c: '#5a5e5a', hat: 'grey', belt: '#1a1a1e', shoe: '#111', seed: 711, h: 1.84, expr: 'neutral' }, o);
const sprecher = o => Object.assign({ c: '#4a4652', hat: 'fedora', belt: null, shoe: '#111', seed: 713, h: 1.78, expr: 'grin', item: 'mic' }, o);
const gast1 = o => Object.assign({ c: '#3a7ab0', hat: 'party2', belt: null, shoe: '#2a2230', seed: 715, h: 1.76, expr: 'grin' }, o);
const gast2 = o => Object.assign({ c: '#c85a8a', hat: 'party', belt: null, shoe: '#2a2230', seed: 717, h: 1.66, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function filmReel(x, y, z, r, k = 1, spin = 1) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * 2 * spin);
  ell(0, 0, r, r); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .08; X.stroke();
  for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI; ell(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .2, r * .2); X.fillStyle = col('#151318', 0, 0); X.fill(); }
  ell(0, 0, r * .12, r * .12); X.fillStyle = '#c8ccd6'; X.fill(); X.restore(); }
function filmCam(x, z, s = 1, crank = 0) { setLayer(z, 0);
  for (const dx of [-.35, 0, .35]) { X.beginPath(); X.moveTo(x, -1.1 * s); X.lineTo(x + dx * s, 0); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .05 * s; X.stroke(); }
  rect(x - .35 * s, -1.6 * s, .7 * s, .5 * s); fillInk(col('#2e2a34', 0, 0), 2.6, PLUM);
  rect(x - .55 * s, -1.45 * s, .2 * s, .2 * s); fillInk(col('#4a4652', 0, 0), 2, PLUM); ell(x - .58 * s, -1.35 * s, .06 * s, .08 * s); X.fillStyle = '#7d8ab0'; X.fill();
  filmReel(x - .12 * s, -1.85 * s, z, .22 * s, 1, crank); filmReel(x + .22 * s, -1.85 * s, z, .22 * s, 1, crank);
  setLayer(z, 0); const a = T * 8 * crank; X.beginPath(); X.moveTo(x + .35 * s, -1.35 * s); X.lineTo(x + .35 * s + Math.cos(a) * .15 * s, -1.35 * s + Math.sin(a) * .15 * s); X.strokeStyle = PLUM; X.lineWidth = .03 * s; X.stroke(); }
function rocket(x, y, z, s, o = {}) { setLayer(z, o.fog ?? 0); X.save(); X.translate(x, y); X.scale(s, s);
  const body = o.c || '#c8ccd6', trim = o.trim || '#c8282e';
  if (o.fire > 0) { const fl = o.fire; for (let i = 0; i < 5; i++) { const w = (.7 - i * .1), hh = (2.2 - i * .3) * fl * (1 + .15 * Math.sin(T * 30 + i));
      X.beginPath(); X.moveTo(-w / 2, 0); X.quadraticCurveTo(-w * .4, hh * .5, Math.sin(T * 40 + i) * .05, hh); X.quadraticCurveTo(w * .4, hh * .5, w / 2, 0); X.closePath(); X.fillStyle = ['#d8422a', '#e8642a', '#f5a030', '#ffd060', '#fff6c0'][i]; X.fill(); } }
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * .45, -1.6); X.quadraticCurveTo(sg * 1.05, -.6, sg * 1.0, .15); X.lineTo(sg * .4, -.25); X.closePath(); X.fillStyle = col(trim, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); }
  X.beginPath(); X.moveTo(-.45, -.3); X.lineTo(-.5, -4.2); X.quadraticCurveTo(-.45, -6.2, 0, -7.2); X.quadraticCurveTo(.45, -6.2, .5, -4.2); X.lineTo(.45, -.3); X.closePath();
  const g = X.createLinearGradient(-.5, 0, .5, 0); g.addColorStop(0, col(body, 0, 0)); g.addColorStop(.5, col(body, 0, 0)); g.addColorStop(1, col(body, .55, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  rect(-.48, -3.4, .96, .22); X.fillStyle = col(trim, 0, 0); X.fill(); X.stroke(); rect(-.5, -.6, 1, .16); X.fill(); X.stroke();
  for (const yy of [-5.2, -4.4]) { ell(0, yy, .2, .2); X.fillStyle = col('#2a3a6a', 0, 0); X.fill(); X.stroke(); ell(-.06, yy - .06, .06, .06); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); }
  if (o.txt) { X.font = '800 .32px Poppins'; X.textAlign = 'center'; X.fillStyle = col(trim, 0, 0); X.save(); X.translate(0, -2.2); X.rotate(-PI / 2); X.fillText(o.txt, 0, .11); X.restore(); X.textAlign = 'left'; }
  rect(-.45, -.3, .9, .3); X.fillStyle = col('#4a4652', 0, 0); X.fill(); X.stroke(); X.restore(); }
function gantry(x, z, h) { setLayer(z, 0); for (const dx of [-.6, .6]) { rect(x + dx - .08, -h, .16, h); X.fillStyle = col('#8a3a2a'); X.fill(); ink(2, PLUM); }
  X.beginPath(); for (let y = 0; y > -h; y -= 1.2) { X.moveTo(x - .6, y); X.lineTo(x + .6, y - 1.2); X.moveTo(x + .6, y); X.lineTo(x - .6, y - 1.2); } X.strokeStyle = col('#8a3a2a'); lw(2.2); X.stroke();
  for (let y = 0; y > -h; y -= 1.2) { rect(x - .6, y - .05, 1.2, .1); X.fillStyle = col('#6a2a20'); X.fill(); } }
function smokeBank(x, z, t0, s = 1) { const d = T - t0; if (d < 0) return; setLayer(z, 0);
  for (let i = 0; i < 16; i++) { const sg = i % 2 ? 1 : -1, u = clamp(d / 2.5, 0, 1), px = x + sg * (.4 + rnd(i) * 3.5 * u + d * .6 * rnd(i * 3)) * s, py = -.3 * s - rnd(i * 5) * 1.2 * s * u, r = (.5 + rnd(i * 7) * .9 + d * .35) * s;
    ell(px, py, r, r * .8); X.fillStyle = col(i % 3 ? '#e8e4dc' : '#cfc8bc', 0, 0); X.fill(); ink(2, PLUM); } }
function intertitle(x, y, z, s, lines, k = 1, flick = true) { if (k <= 0) return; if (z !== null) setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-1.5, -.85, 3, 1.7); X.fillStyle = '#0d0b10'; X.fill(); X.strokeStyle = '#f2eee2'; X.lineWidth = .04; rect(-1.38, -.74, 2.76, 1.48); X.stroke(); rect(-1.3, -.66, 2.6, 1.32); X.lineWidth = .015; X.stroke();
  for (const [cx, cy] of [[-1.38, -.74], [1.38, -.74], [-1.38, .74], [1.38, .74]]) { X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx * .9, cy); X.moveTo(cx, cy); X.lineTo(cx, cy * .75); X.lineWidth = .06; X.stroke(); }
  X.textAlign = 'center'; X.textBaseline = 'middle'; const n = lines.length;
  lines.forEach((l, i) => { const sz = l[1] || .4; X.font = `800 ${fitSize(l[0], sz, 2.4)}px Poppins`; X.fillStyle = l[2] || '#f2eee2'; X.fillText(l[0], 0, (i - (n - 1) / 2) * .55); });
  X.textBaseline = 'alphabetic'; X.textAlign = 'left';
  if (flick) { X.fillStyle = `rgba(255,250,230,${.05 + .05 * rnd(Math.floor(T * 24))})`; rect(-1.5, -.85, 3, 1.7); X.fill();
    for (let i = 0; i < 3; i++) { const sx = (rnd(Math.floor(T * 24) + i * 9) - .5) * 2.8; X.beginPath(); X.moveTo(sx, -.85); X.lineTo(sx + .02, .85); X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = .01; X.stroke(); } }
  X.restore(); }
function bigNum(x, y, z, t0, txt, size = 1.2, c = '#ffe14d') { if (T < t0) return; const u = clamp((T - t0) / .25, 0, 1); setLayer(z, 0); X.save(); X.translate(x, y); const k = 1.6 - .6 * eob(u); X.scale(k, k); X.globalAlpha = u;
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = size * .14; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0);
  X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }
// zählt von a nach b zwischen t0 und t1 (eine Zahl pro Schritt)
function countSeq(x, y, z, t0, t1, a, b, size = 1.2, c = '#ffe14d', endTxt) { if (T < t0) return; const n = Math.abs(b - a) + 1, st = (t1 - t0) / n, i = Math.floor((T - t0) / st);
  if (i >= n) { if (endTxt) bigNum(x, y, z, t0 + n * st, endTxt, size * .8, '#ff5a4a'); else bigNum(x, y, z, t0 + (n - 1) * st, String(b), size, c); return; }
  bigNum(x, y, z, t0 + i * st, String(a + (b > a ? i : -i)), size, c); }
function tvSet(x, y, z, s, fn) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  for (const dx of [-.4, .4]) { X.beginPath(); X.moveTo(dx * .8, .5); X.lineTo(dx, 1.0); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); }
  rect(-.75, -.55, 1.5, 1.1); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(-.62, -.45, 1.0, .85); X.fillStyle = '#9ab0c0'; X.fill(); X.stroke();
  X.save(); X.beginPath(); X.rect(-.62, -.45, 1.0, .85); X.clip(); X.translate(-.12, -.02); fn(); X.restore();
  X.fillStyle = `rgba(255,255,255,${.06 + .05 * rnd(Math.floor(T * 30))})`; rect(-.62, -.45, 1.0, .85); X.fill();
  for (const yy of [-.25, .05]) { ell(.53, yy, .07, .07); X.fillStyle = col('#c8b898', 0, 0); X.fill(); X.stroke(); } X.restore(); }
function mini(fn) { const sl = setLayer; setLayer = () => { }; try { fn(); } finally { setLayer = sl; } }
function sofa(x, z, w = 2.4) { setLayer(z, 0); rect(x - w / 2, -.95, w, .5); fillInk(col('#3a8a8a', 0, 0), 2.6, PLUM); rect(x - w / 2 - .1, -.5, w + .2, .32); fillInk(col('#2f7676', 0, 0), 2.6, PLUM);
  for (const dx of [-w / 2 + .05, w / 2 - .15]) { rect(x + dx, -.18, .1, .18); X.fillStyle = col('#3a2a1e', 0, 0); X.fill(); } }
function standMic(x, z) { setLayer(z, 0); rect(x - .03, -1.45, .06, 1.45); X.fillStyle = col('#3a3640', 0, 0); X.fill(); ink(2, PLUM); ell(x, -.02, .28, .05); X.fill();
  rect(x - .1, -1.75, .2, .3); fillInk(col('#c8ccd6', 0, 0), 2.4, PLUM); for (let i = 0; i < 4; i++) { rect(x - .1, -1.7 + i * .06, .2, .015); X.fillStyle = '#6a6e7a'; X.fill(); } }
function radioWaves(x, y, z, t0, on = true) { if (T < t0 || !on) return; setLayer(z, 0); for (let i = 0; i < 3; i++) { const u = ((T - t0) * 1.2 + i / 3) % 1; X.beginPath(); X.arc(x, y, .2 + u * .7, -.7, .7); X.strokeStyle = `rgba(255,225,77,${1 - u})`; X.lineWidth = .05; X.stroke(); } }
function quiet(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 3; i++) { const u = clamp((T - t0 - i * .2) / .3, 0, 1); ell(x + i * .22, y, .05 * u, .05 * u); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); } }
function stampBig(x, y, z, t0, txt, size = .6) { stampText(x, y, z, t0, txt, size, '#ff5a4a'); }
function bulbs(x0, x1, y, z, ph = 0) { setLayer(z, 0); for (let x = x0; x <= x1; x += .45) { const on = Math.floor(T * 6 + x * 2 + ph) % 3 !== 0; ell(x, y, .1, .1); X.fillStyle = on ? '#ffe48a' : '#7a6a4a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); if (on) lightPool(x, y, z, .5, '255,220,120', .3); setLayer(z, 0); } }
function searchlights(z) { X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen';
  for (const [bx, ph] of [[.2, 0], [.8, 1.7]]) { const a = -PI / 2 + Math.sin(T * .7 + ph) * .45; X.beginPath(); X.moveTo(W * bx, H * .62); X.lineTo(W * bx + Math.cos(a - .05) * 2400, H * .62 + Math.sin(a - .05) * 2400); X.lineTo(W * bx + Math.cos(a + .05) * 2400, H * .62 + Math.sin(a + .05) * 2400); X.closePath();
    const g = X.createLinearGradient(W * bx, H * .62, W * bx, 0); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.fill(); }
  X.restore(); }
// ---------- Welten ----------
function studio(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a1620'); X.fillRect(0, 0, W, H);
  setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#2e2a3a'); X.fill();
  // gemalte Kulisse: Sternenhimmel + Mond
  rect(-6, -9, 12, 8); X.fillStyle = col('#16224a'); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 40; i++) { ell(-5.7 + rnd(i) * 11.4, -8.7 + rnd(i * 3) * 7.4, .05, .05); X.fillStyle = '#fff6d0'; X.fill(); }
  ell(3.2, -6.6, 1.2, 1.2); X.fillStyle = col('#f2ecd2'); X.fill(); ink(3, PLUM); for (const [cx, cy, r] of [[2.8, -6.9, .25], [3.6, -6.2, .18], [3.4, -7.2, .12]]) { ell(cx, cy, r, r); X.fillStyle = col('#d8d0b0'); X.fill(); }
  for (const dx of [-6.2, 6.2]) { rect(dx - .12, -9.2, .24, 9.2); X.fillStyle = col('#6a5a4a'); X.fill(); ink(2, PLUM); }
  if (o.rocket) rocket(o.rx ?? -2.6, 0, 6, o.rs ?? .85, { txt: 'MOND', c: '#c8ccd6', trim: '#2a4a8a' });
  // Scheinwerfer
  for (const [lx, a] of [[-3.5, .45], [3.5, -.45]]) { setLayer(2, 0); X.save(); X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(lx, -4.8); X.lineTo(lx + a * 8 - 1.5, 0); X.lineTo(lx + a * 8 + 1.5, 0); X.closePath();
    const g = X.createLinearGradient(lx, -4.8, lx, 0); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,.05)'); X.fillStyle = g; X.fill(); X.restore();
    setLayer(2, 0); rect(lx - .3, -5.1, .6, .45); fillInk(col('#3a3640', 0, 0), 2.4, PLUM); ell(lx, -4.7, .22, .08); X.fillStyle = '#fff2c0'; X.fill(); }
  lawn(8, '#3a3040', -40, 40, 0); setLayer(1, 0); for (let i = 0; i < 30; i++) { rect(-15 + i, -.01, .02, .02); }
  lightPool(0, -1.2, -1, 3.2, '255,230,170', .18);
}
function cinema(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1a0e14'); X.fillRect(0, 0, W, H);
  setLayer(7, 0); rect(-40, -18, 80, 18); X.fillStyle = col('#4a1a24'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -18); X.lineTo(x, 0); } X.strokeStyle = col('#3a121c'); lw(4); X.stroke();
  // Leinwand
  const sw = o.sw || 7, sh = o.sh || 4, sy = o.sy ?? -4.3; rect(-sw / 2 - .25, sy - sh / 2 - .25, sw + .5, sh + .5); X.fillStyle = col('#2a2228'); X.fill(); ink(3, PLUM);
  rect(-sw / 2, sy - sh / 2, sw, sh); X.fillStyle = `rgb(${200 + 30 * rnd(Math.floor(T * 24))},${196 + 30 * rnd(Math.floor(T * 24))},${186})`; X.fill();
  if (o.screen) { X.save(); X.beginPath(); X.rect(-sw / 2, sy - sh / 2, sw, sh); X.clip(); o.screen(0, sy, sw, sh); X.restore(); setLayer(7, 0); }
  // Vorhänge
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * (sw / 2 + 3.5), sy - sh / 2 - 2); X.lineTo(sg * (sw / 2 - .1), sy - sh / 2 - 2); X.quadraticCurveTo(sg * (sw / 2 + .5), sy, sg * (sw / 2 + .2), 0); X.lineTo(sg * (sw / 2 + 3.5), 0); X.closePath(); fillInk(col('#9a1a2a'), 3, PLUM);
    X.beginPath(); for (let k = 1; k < 4; k++) { X.moveTo(sg * (sw / 2 + k * .8), sy - sh / 2 - 2); X.lineTo(sg * (sw / 2 + k * .8 + .1), 0); } X.strokeStyle = col('#7a1220'); lw(3); X.stroke(); }
  rect(-sw / 2 - 3.6, sy - sh / 2 - 2.6, sw + 7.2, .8); fillInk(col('#b8902a'), 2.4, PLUM);
  lawn(6.5, '#2a1a20', -40, 40, 0);
  // Projektorstrahl
  setLayer(-3, 0); X.save(); X.globalCompositeOperation = 'screen'; X.beginPath(); X.moveTo(-.1, -6.5); X.lineTo(-sw * .32, sy * .6 - 1); X.lineTo(sw * .32, sy * .6 + 1.2); X.closePath(); X.fillStyle = 'rgba(255,245,210,.07)'; X.fill(); X.restore();
  // Publikum (Hinterköpfe) in den Reihen
  if (o.crowd !== false) for (const [z, n, sd] of [[4.2, 9, 3], [2.2, 8, 11]]) { setLayer(z, 0); for (let i = 0; i < n; i++) { const x = -4.6 + i * 9.2 / (n - 1) + rnd(sd + i) * .3, hy = Math.sin(T * 1.5 + i) * .02;
      rect(x - .45, -1.0, .9, 1.0); X.fillStyle = col('#5a1a28'); X.fill(); ink(1.6, PLUM); ell(x, -1.25 + hy, .26, .3); X.fillStyle = col(['#2a1e1a', '#3a2a22', '#1e1a20'][i % 3]); X.fill(); ink(1.6, PLUM);
      if (rnd(sd + i * 3) > .6) { ell(x, -1.52 + hy, .36, .09); X.fillStyle = col('#1e1a22'); X.fill(); ell(x, -1.62 + hy, .2, .14); X.fill(); } } }
}
// Mini-Startszene auf der Leinwand (schwarz-weiß)
function screenLaunch(cx, cy, sw, sh, t0) { X.fillStyle = '#d8d4c8'; X.fillRect(cx - sw / 2, cy - sh / 2, sw, sh); X.fillStyle = '#5a5850'; X.fillRect(cx - sw / 2, cy + sh * .3, sw, sh * .2);
  const up = T > t0 ? Math.pow(T - t0, 2) * 1.5 : 0; X.save(); X.translate(cx, cy + sh * .3 - up); X.scale(.32, .32); X.filter = 'grayscale(1)'; const sl = setLayer; setLayer = () => { };
  rocket(0, 0, 0, 1, { fire: T > t0 ? 1 : 0, c: '#e8e8e8', trim: '#555' }); setLayer = sl; X.filter = 'none'; X.restore(); }
function pad(o = {}) { sky(); ridge(2600, '#3a4a6a', -120, 120, .0016, 2.2, .4); lawn(900, o.ground || '#6a6a5a');
  setLayer(120); for (let i = 0; i < 6; i++) { const x = -60 + i * 24; rect(x - 4, -6, 8, 6); fillInk(col('#7a7a86'), 2, PLUM); }
  lawn(60, o.ground2 || '#7a7468', -200, 200);
  gantry(o.gx ?? 2.4, 4.1, 9); rocket(0, -(o.lift || 0), 4, 1.1, { fire: o.fire || 0, txt: o.txt, c: o.rc || '#c8ccd6', trim: o.rt || '#c8282e' });
  if (o.fire > 0) { lightPool(0, -1, 4, 9, '255,170,80', .55 * o.fire); }
  lawn(2.5, o.ground3 || '#8a8478', -40, 40, 0); }
function workshop(o = {}) { stoneRoom({ wall: '#8a7a64', wall2: '#74664f', sky: NIGHT > .3 ? '#1a2250' : '#bcd3ea', wx: 2.8 });
  setLayer(7.8, 0); rect(-3.6, -3.6, 2.6, 1.8); X.fillStyle = '#2f5ea8'; X.fill(); ink(2.4, PLUM);
  X.save(); X.translate(-2.3, -2.7); X.scale(.17, .17); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = .12; X.beginPath(); X.moveTo(-.5, 2.5); X.lineTo(-.5, -3); X.quadraticCurveTo(0, -5, .5, -3); X.lineTo(.5, 2.5); X.closePath(); X.stroke();
  X.beginPath(); X.moveTo(-.5, 1); X.lineTo(-1.4, 3); X.lineTo(-.5, 2.5); X.moveTo(.5, 1); X.lineTo(1.4, 3); X.lineTo(.5, 2.5); X.stroke(); for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(2, -2 + i); X.lineTo(5, -2 + i); X.stroke(); } X.restore();
  shelf(2.4, -2.4, 7.8, 2.4); }
function premiereFacade() { sky(); ridge(1800, '#3a4466', -40, 50, 0.0026, 5.3, .3); lawn(600, '#4a4a58');
  street(); searchlights(); setLayer(6, 0); rect(-4.2, -8, 8.4, 8); fillInk(col('#c8b898'), 3, PLUM);
  for (let i = 0; i < 4; i++) { rect(-3.6 + i * 1.95, -7.2, 1.2, 2.2); X.fillStyle = '#ffd27a'; X.fill(); ink(2, PLUM); }
  rect(-4.6, -4.6, 9.2, 1.2); fillInk(col('#2a2232'), 3, PLUM); bulbs(-4.4, 4.4, -4.75, 5.95); bulbs(-4.4, 4.4, -3.45, 5.95, 1);
  setLayer(5.95, 0); X.font = '800 .8px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('PREMIERE', 0, -3.72); X.textAlign = 'left';
  rect(-1.4, -3.2, 2.8, 3.2); X.fillStyle = '#ffd88a'; X.fill(); ink(2.4, PLUM);
  lightPool(0, -1.5, 5.5, 5, '255,220,140', .35); lawn(3, '#3a3a46', -40, 40, 0); }
function bigCity(o = {}) { sky(); ridge(1800, '#2a3058', -40, 50, 0.0026, 5.3, .3); lawn(600, '#2a2a38');
  const cols = ['#4a4a6a', '#5a4a6a', '#3a4a5a', '#5a5a72']; setLayer(40);
  for (let i = 0; i < 11; i++) { const x = -34 + i * 6.8, h = 16 + rnd(i) * 12; rect(x - 3.2, -h, 6.4, h); fillInk(col(cols[i % 4]), 2.4, PLUM);
    for (let r = 0; r < Math.floor(h / 2.2); r++) for (const wx of [-1.8, 0, 1.8]) { rect(x + wx - .5, -h + 1 + r * 2.2, 1, 1.2); X.fillStyle = rnd(i * 31 + r * 7 + wx) > .45 ? '#ffd27a' : '#2a2846'; X.fill(); } }
  // generische Leuchtreklamen (ohne Marken)
  const bc = ['#ff4a8a', '#3ac8ff', '#ffd23a', '#7aff8a', '#c87aff'];
  for (let i = 0; i < 7; i++) { const x = -22 + i * 7.3, y = -9 - rnd(i * 5) * 8, on = Math.floor(T * 3 + i) % 4 !== 0; setLayer(30, 0); rect(x - 2.2, y - 1.4, 4.4, 2.8); X.fillStyle = on ? bc[i % 5] : '#3a3456'; X.fill(); ink(2, PLUM);
    if (on) { rect(x - 1.6, y - .4, 3.2, .3); X.fillStyle = 'rgba(255,255,255,.75)'; X.fill(); rect(x - 1.2, y + .2, 2.4, .3); X.fill(); lightPool(x, y, 30, 5, '255,200,230', .2); } }
  // Mast mit Kugel
  setLayer(24, 0); rect(-.3, -26, .6, 26); X.fillStyle = col('#3a3a4a'); X.fill(); ink(2, PLUM); const by = -26 + (o.ball ?? 0) * 14; ell(0, by, 1.4, 1.4); X.fillStyle = '#e8f0ff'; X.fill(); ink(2.4, PLUM); lightPool(0, by, 24, 5, '200,220,255', .5);
  lawn(20, '#2a2836', -80, 80); if (o.crowd) bgCrowd(14, o.crowd, 77); lawn(6, '#34323e', -60, 60);
  for (const lx of [-3.4, 3.6]) lamp(lx, 3, true); }
function livingRoom() { modernRoom(); setLayer(7.5, 0); rect(1.4, -2.9, 1.2, .9); fillInk(col('#c8a878'), 2.4, PLUM); rect(1.5, -2.8, 1.0, .7); X.fillStyle = col('#6a8aa8'); X.fill();
  lightPool(-.4, -1.6, -1, 2.6, '170,200,255', .2); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'studio') { studio(o); return; }
  if (w === 'cinema') { cinema(o); return; }
  if (w === 'pad') { pad(o); return; }
  if (w === 'workshop') { workshop(o); return; }
  if (w === 'facade') { premiereFacade(o); return; }
  if (w === 'city') { bigCity(o); return; }
  if (w === 'living') { livingRoom(o); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bb = B('berlin'), bp = B('problem'), bw = B('why'), bc = B('cards'), bo = B('oberth'), bpr = B('premiere'), bs = B('space'), bn = B('nye'), bpo = B('payoff');
  const tNacht = w('Nacht'), tRueck = w('rückwärts'), tZehn = w('zehn'), tUnd = w('Und'), tFilm = w('Film'), tTon = w('Ton'),
    t1929 = w('1929'), tReg = w('Regisseur'), tFrau = w('„Frau', bb.s), tEine = w('Eine', bb.s), tRak = w('Rakete', bb.s), tMond = w('fliegen', bb.s),
    tNur = w('Nur'), tStumm = w('Stummfilm', bp.s), tKein = w('Kein', bp.s), tDroehn = w('Dröhnen'), tWie = w('Wie', bp.s), tSpann = w('spannend'),
    tWeisst = w('Weißt'), tRueck2 = w('rückwärts', bw.s), tLang = w('Lang', bw.s), tZ1 = w('Zählt', bw.s), tEins = w('eins', bw.s), tDrei = w('drei', bw.s), tKeiner = w('keiner'), tLos = w('losgeht'),
    tZ2 = w('Zählt', tLos), tRueck3 = w('rückwärts', tLos), tNull = w('Null'),
    tAlso = w('Also', bc.s), tTafeln = w('Texttafeln'), tNoch1 = w('Noch', bc.s), t10 = w('10'), tNoch2 = w('Noch', t10 + .3), t6 = w('6'), tDann = w('dann', bc.s), tJetzt = w('JETZT', bc.s),
    tBerater = w('Berater'), tPion = w('Raketenpionier'), tZur = w('Zur', bo.s), tEchte = w('echte'), tSie = w('Sie', bo.s), tNicht = w('nicht', bo.s), tFertig = w('fertig'),
    t15 = w('15'), tPrem = w('Premiere', bpr.s), tAb = w('Ab', bpr.s), t1933 = w('1933'), tVerb = w('verbieten'), tDie = w('Die', bpr.s + 3), tV2 = w('V2'), tAehn = w('ähnlich'),
    tDoch = w('Doch', bs.s), tBleibt = w('bleibt'), tRitual = w('Ritual', bs.s), t1961 = w('1961'), t45 = w('45'), tStart = w('Start', bs.s), tFern = w('Fernsehen'),
    tUndS = w('Und', bn.s), tSilv = w('Silvester', bn.s), t1957 = w('1957'), tRadio = w('Radiosprecher'), tRunter = w('runter'), tMenge = w('Menge', bn.s), tNichtM = w('nicht', bn.s), tErst = w('Erst', bn.s), t1979 = w('1979'), tAlle = w('alle'), tGem = w('gemeinsam'),
    tLaut = w('lauteste', bpo.s), tStumm2 = w('Stummfilm', bpo.s), tD3 = w('Drei', bpo.s), tD2 = w('zwei', bpo.s), tD1 = w('eins', bpo.s), tJetzt2 = w('JETZT', bpo.s);
  KICKS = [[tNacht, 10], [tRueck, 12], [tZehn, 14], [tFilm, 10], [tTon, 18], [t1929, 14], [tReg, 8], [tFrau, 12], [tRak, 12], [tMond, 10], [tStumm, 16], [tKein, 10], [tDroehn, 12], [tSpann, 14],
    [tWeisst, 10], [tRueck2, 14], [tEins, 8], [tDrei, 8], [tLos, 12], [tRueck3, 12], [tNull, 18], [tTafeln, 10], [t10, 14], [t6, 16], [tDann, 10], [tJetzt, 24],
    [tPion, 12], [tEchte, 14], [tFertig, 20], [t15, 12], [tPrem, 12], [t1933, 14], [tVerb, 18], [tV2, 12], [tBleibt, 12], [tRitual, 12], [t1961, 12], [t45, 14], [tFern, 10],
    [tSilv, 12], [t1957, 12], [tRunter, 10], [tNichtM, 16], [t1979, 14], [tGem, 16], [tLaut, 12], [tStumm2, 14], [tD3, 14], [tD2, 16], [tD1, 18], [tJetzt2, 26]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tTon - .05, b: tTon + .6, amp: 1.4 }, { a: tJetzt - .05, b: tJetzt + 2.4, amp: 3.2 }, { a: tFertig - .05, b: tFertig + .6, amp: 1.6 }, { a: tVerb - .05, b: tVerb + .7, amp: 1.8 },
    { a: tStart - .3, b: tFern + .8, amp: 1.2 }, { a: tNichtM - .05, b: tNichtM + .5, amp: 1.2 }, { a: tJetzt2 - .05, b: tJetzt2 + 1.6, amp: 2.6 }];
  DANGER = [tTon, tFertig, tVerb, tNichtM];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 }), CINE = () => ({ gold: .3, night: .45 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', skyC = '#7ad0ff', green = '#9aff6a';
  const launchUp = (t, t0) => t > t0 + .2 ? Math.pow(t - t0 - .2, 2) * 5 : 0;
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: DARK, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { fireworks(.2, 5, .28); },
      draw: t => { bgPass({ w: 'city', crowd: 30, ball: clamp(t / tUnd, 0, 1) }); P(gast1, { x: -1.0, face: 1, pose: t > tZehn ? 'cheer' : 'wave', item: 'sparkler', expr: 'grin', jump: t > tZehn ? hop(t) : 0 });
        P(gast2, { x: 1.0, face: -1, pose: t > tZehn ? 'cheer' : 'hold', item: t > tZehn ? null : 'glass', expr: t > tZehn ? 'grin' : 'smile', jump: t > tZehn ? hop(t + .3) : 0 });
        countSeq(0, -2.75, -2.3, tZehn, tUnd + .2, 10, 8, 1.0); L1(-1, 'HEUTE NACHT:', .62); L2(t, tRueck, 'RÜCKWÄRTS ZÄHLEN', .5, gold); } },
    { s: tUnd - .05, e: bb.s, light: CINE, cam: C(tUnd, bb.s, -10.1, -9.4, 2), fx: () => { if (T > tTon) flash(tTon, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => intertitle(cx, cy, null, 1.6, [['10 … 9 … 8 …', .5]], 1) });
        P(herr, { x: -1.1, face: 1, pose: t > tTon ? 'shock' : 'idle', expr: t > tTon ? 'shock' : 'smile', hatLift: t > tTon ? .12 : 0 }); P(diva, { x: 1.1, face: -1, pose: 'hold', expr: t > tTon ? 'shock' : 'grin' });
        if (t > tTon) quiet(-.25, -2.2, -2.3, tTon); L1(tUnd - .05, 'DANK EINEM FILM …', .5); L2(t, tTon, 'GANZ OHNE TON!', .6, red); } },
    // berlin
    { s: bb.s, e: tEine - .05, light: CINE, cam: C(bb.s, tEine, -10.4, -9.7, -2, -.1, .2), fx: () => { },
      draw: t => { bgPass({ w: 'studio' }); filmCam(.95, -2.55, 1, 1); bigCal(0, -2.85, -2.3, .5, '1929', 'BERLIN', gk(t1929 - .1), '#2a4a8a');
        P(regie, { x: -1.0, face: 1, pose: t > tReg ? 'point' : 'hold', expr: 'grin' }); P(kamera, { x: 1.4, face: -1, z: -2.65, pose: 'hold2', expr: 'grin' });
        L1(bb.s, 'BERLIN 1929', .66); L2(t, tFrau, '„FRAU IM MOND“', .56, gold); } },
    { s: tEine - .05, e: bp.s, light: CINE, cam: C(tEine, bp.s, -10.2, -9.5, 2), fx: () => { if (T > tMond) sparkle(-.6, -3.0, -2.3, tMond, .5, 8); },
      draw: t => { bgPass({ w: 'studio', rocket: true, rx: -.9, rs: .95 }); P(diva, { x: .45, face: -1, pose: t > tMond ? 'cheer' : 'idle', expr: 'grin', jump: t > tMond ? hop(t) : 0 }); P(regie, { x: 1.3, face: -1, z: -2.65, pose: 'hold', expr: 'grin' });
        L1(tEine - .05, 'EINE RAKETE', .64); L2(t, tMond, 'ZUM MOND!', .7, skyC); } },
    // problem
    { s: bp.s, e: tWie - .05, light: CINE, cam: C(bp.s, tWie, -10.4, -9.7, -2), fx: () => { if (T > tStumm) flash(tStumm, .25); if (T > tDroehn) quiet(-.1, -2.3, -2.3, tDroehn); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => screenLaunch(cx, cy, sw, sh, 1e9) });
        P(herr, { x: -1.1, face: 1, pose: 'idle', expr: t > tKein ? 'neutral' : 'smile' }); P(diva, { x: 1.1, face: -1, pose: 'idle', expr: t > tKein ? 'neutral' : 'grin' });
        L1(bp.s, 'NUR:', .7); L2(t, tStumm, 'EIN STUMMFILM', .58, red); } },
    { s: tWie - .05, e: bw.s, light: CINE, cam: C(tWie, bw.s, -10.1, -9.4, 2), fx: () => { qmarks(-.9, -2.95, -2.4, tWie + .2, 3, .3); },
      draw: t => { bgPass({ w: 'studio', rocket: true, rx: 1.0, rs: .9 }); P(regie, { x: -1.0, face: 1, pose: 'hold', expr: 'worried' }); P(kamera, { x: .2, face: -1, pose: 'idle', expr: 'worried' });
        L1(tWie - .05, 'WIE WIRD DER START …', .48); L2(t, tSpann, 'SPANNEND?', .7, gold); } },
    // why
    { s: bw.s, e: tZ1 - .05, light: CINE, cam: C(bw.s, tZ1, -10.4, -9.7, -2), fx: () => { qmarks(0, -2.95, -2.4, bw.s + .2, 3, .32); if (T > tLang) bubbleText(-.9, -2.35, -2.3, tLang, 'IDEE!', .7, '#ffe14d'); },
      draw: t => { bgPass({ w: 'studio' }); filmCam(1.2, -2.55, 1, 0); P(regie, { x: -1.05, face: 1, pose: t > tLang ? 'up' : 'hold', expr: t > tLang ? 'grin' : 'worried', jump: t > tLang ? hop(t) : 0 });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tRueck2, 'RÜCKWÄRTS?', .7, gold); } },
    { s: tZ1 - .05, e: tZ2 - .05, light: CINE, cam: C(tZ1, tZ2, -10.2, -9.5, 2), fx: () => { if (T > tKeiner) qmarks(0, -2.5, -2.4, tKeiner, 3, .3); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => { if (t > tEins) intertitle(cx, cy, null, 1.6, [[t > tDrei ? '1 … 2 … 3 … ?' : t > tEins + .3 ? '1 … 2 …' : '1 …', .5]], 1); } });
        P(herr, { x: -1.1, face: 1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'worried' : 'neutral' }); P(diva, { x: 1.1, face: -1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'worried' : 'neutral' });
        L1(tZ1 - .05, 'VORWÄRTS ZÄHLEN?', .52); L2(t, tLos, 'WANN GEHT ES LOS?', .5, red); } },
    { s: tZ2 - .05, e: bc.s, light: CINE, cam: C(tZ2, bc.s, -10.3, -9.4, -2), fx: () => { if (T > tNull) { flash(tNull, .3, '255,230,160'); sparkle(0, -2.8, -2.3, tNull, .7, 10); } },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => { if (t > tRueck3) intertitle(cx, cy, null, 1.6, [[t > tNull ? '3 … 2 … 1 … 0!' : '3 … 2 …', .5]], 1); } });
        P(herr, { x: -1.1, face: 1, pose: t > tNull ? 'cheer' : 'hold', lean: t > tRueck3 && t < tNull ? 8 : 0, expr: t > tNull ? 'grin' : 'shock', jump: t > tNull ? hop(t) : 0 }); P(diva, { x: 1.1, face: -1, lean: t > tRueck3 && t < tNull ? 8 : 0, pose: t > tNull ? 'cheer' : 'hold', expr: t > tNull ? 'grin' : 'shock', jump: t > tNull ? hop(t + .3) : 0 });
        L1(tZ2 - .05, 'RÜCKWÄRTS: ALLE WARTEN …', .44); L2(t, tNull, 'AUF DIE NULL!', .66, green); } },
    // cards
    { s: bc.s, e: tJetzt - .05, light: CINE, cam: t => keys(t, [{ t: bc.s, x: 0, y: -2.6, z: -11, hy: 250, roll: 0 }, { t: tJetzt, x: 0, y: -2.9, z: -10.2, hy: 250, roll: 1 }]), fx: () => { if (T > t10) flash(t10, .2); if (T > t6) flash(t6, .25); },
      draw: t => { bgPass({ w: 'cinema', sw: 7.4, sh: 4.3, sy: -4.4, screen: (cx, cy, sw, sh) => { const txt = t > tDann - .1 ? [['UND DANN …', .55]] : t > tNoch2 ? [['NOCH', .4], ['6 SEKUNDEN!', .6]] : t > tNoch1 ? [['NOCH', .4], ['10 SEKUNDEN!', .6]] : [['FRAU IM MOND', .5], ['1929', .32]]; intertitle(cx, cy, null, 2.2, txt, 1); } });
        P(herr, { x: -1.15, face: 1, pose: 'hold', expr: t > tNoch2 ? 'shock' : 'neutral', lean: t > tNoch1 ? 6 : 0 }); P(diva, { x: 1.15, face: -1, pose: t > tNoch2 ? 'shock' : 'hold', expr: t > tNoch1 ? 'shock' : 'neutral', lean: t > tNoch1 ? 6 : 0 });
        L1(bc.s, 'TEXTTAFELN', .62); } },
    { s: tJetzt - .05, e: tPion - .05, light: NITE, cam: t => keys(t, [{ t: tJetzt, x: 0, y: -1.6, z: -10.6, hy: 250, roll: -2 }, { t: tPion, x: 0, y: -3.4, z: -12.5, hy: 250, roll: 2 }]), fx: () => { flash(tJetzt, .8, '255,240,200'); },
      draw: t => { bgPass({ w: 'pad', fire: clamp((t - tJetzt) / .3, 0, 1), lift: launchUp(t, tJetzt - .4), txt: 'MOND', rc: '#c8ccd6', rt: '#2a4a8a' }); smokeBank(0, 3.9, tJetzt, .8);
        P(kamera, { x: -1.25, face: 1, pose: 'shock', expr: 'shock', hatLift: .1 }); P(regie, { x: 1.25, face: -1, pose: 'cheer', item: null, expr: 'grin', jump: hop(t) });
        L2(t, tJetzt, 'JETZT!', 1.0, red); } },
    // oberth
    { s: tPion - .05, e: tZur - .05, light: DAY, cam: C(tPion, tZur, -10.4, -9.7, -2), fx: () => { if (T > tPion) sparkle(.0, -2.6, -2.3, tPion, .5, 8); },
      draw: t => { bgPass({ w: 'workshop' }); deskT(.6, -2.45, 1.6); setLayer(-2.47, 0); X.save(); X.translate(.6, -.98); X.rotate(-PI / 2); X.scale(.12, .12); mini(() => rocket(0, 0, 0, 1, { c: '#c8ccd6' })); X.restore();
        P(pionier, { x: -.95, face: 1, pose: t > tPion ? 'point' : 'hold', item: 'roll', expr: 'grin' }); P(regie, { x: 1.35, face: -1, z: -2.7, pose: 'idle', item: null, expr: 'smile' });
        L1(tPion - .05, 'BERATER:', .66); L2(t, tPion, 'EIN RAKETENPIONIER', .48, gold); } },
    { s: tZur - .05, e: tSie - .05, light: WARM, cam: C(tZur, tSie, -10.2, -9.5, 2), fx: () => { if (T > tEchte) { sparkle(0, -2.9, -2.3, tEchte, .6, 10); } },
      draw: t => { bgPass({ w: 'workshop' }); setLayer(-2.4, 0); rocket(0, 0, -2.4, .42, { c: '#b8bcc6', trim: '#c8282e' });
        P(pionier, { x: -1.1, face: 1, pose: 'hold', item: 'hammer', expr: 'grin' }); P(kamera, { x: 1.15, face: -1, pose: t > tEchte ? 'cheer' : 'idle', expr: 'grin', jump: t > tEchte ? hop(t) : 0 });
        L1(tZur - .05, 'ZUR PREMIERE:', .58); L2(t, tEchte, 'EINE ECHTE RAKETE!', .5, green); } },
    { s: tSie - .05, e: bpr.s, light: DUSK, cam: C(tSie, bpr.s, -10.3, -9.6, -2), fx: () => { if (T > tFertig) flash(tFertig, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'workshop' }); setLayer(-2.4, 0); X.save(); X.beginPath(); X.rect(-3, -1.55, 6, 2); X.clip(); rocket(0, 0, -2.4, .42, { c: '#b8bcc6', trim: '#c8282e' }); X.restore();
        for (let i = 0; i < 5; i++) { setLayer(-2.42, 0); rect(-.6 + i * .3, -.12, .2, .12); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); ink(1.6, PLUM); }
        wallCal(1.15, -2.9, -2.3, .5, '15.10.', 'PREMIERE', 1); P(pionier, { x: -1.1, face: 1, pose: t > tFertig ? 'shock' : 'hold', item: t > tFertig ? null : 'hammer', expr: t > tFertig ? 'shock' : 'worried' }); if (t > tNicht) sweat(-1.0, -1.9, -2.65, tNicht);
        L1(tSie - .05, 'DIE RAKETE?', .62); L2(t, tFertig, 'NICHT FERTIG!', .62, red); } },
    // premiere
    { s: bpr.s, e: tAb - .05, light: NITE, cam: C(bpr.s, tAb, -10.4, -9.7, -2), fx: () => { if (T > tPrem) sparkle(0, -3.0, -2.3, tPrem, .6, 10); },
      draw: t => { bgPass({ w: 'facade' }); bigCal(0, -1.9, -2.3, .45, '15. OKT.', '1929', gk(t15 - .1), '#8a2a3a');
        P(herr, { x: -1.15, face: 1, pose: 'wave', expr: 'grin' }); P(diva, { x: 1.1, face: -1, pose: 'wave', expr: 'grin', c: '#e8c040' });
        L1(bpr.s, 'BERLIN', .66); L2(t, tPrem, 'PREMIERE!', .7, gold); } },
    { s: tAb - .05, e: bs.s, light: DUSK, cam: C(tAb, bs.s, -10.2, -9.4, 2), fx: () => { if (T > tVerb) flash(tVerb, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'studio' }); filmReel(0, -2.65, -2.3, .55, 1, t > tVerb ? 0 : 1); if (t > tVerb) cross(0, -2.65, -2.28, .6, clamp((t - tVerb) / .35, 0, 1));
        P(amt, { x: -1.15, face: 1, pose: t > tVerb ? 'point' : 'idle', expr: 'neutral' }); P(regie, { x: 1.15, face: -1, item: null, pose: t > tVerb ? 'shock' : 'idle', expr: t > tVerb ? 'shock' : 'worried' });
        if (t > tV2) stampText(0, -1.95, -2.25, tV2 - .1, 'ZU ÄHNLICH: V2', .3, red);
        L1(tAb - .05, 'AB 1933', .66); L2(t, tVerb, 'VERBOTEN!', .74, red); } },
    // space
    { s: bs.s, e: t1961 - .05, light: DUSK, cam: t => keys(t, [{ t: bs.s, x: 0, y: -1.6, z: -10.4, hy: 250, roll: -2 }, { t: t1961, x: 0, y: -2.2, z: -11, hy: 250, roll: 1 }]),
      fx: () => { },
      draw: t => { bgPass({ w: 'pad', fire: clamp((t - tRitual) / .3, 0, 1), lift: launchUp(t, tRitual - .4), rc: '#f2f2f2', rt: '#2a2a3a', ground: '#7a8a6a', ground2: '#8a8a7a' }); smokeBank(0, 3.9, tRitual + .1, .8); countSeq(0, -2.8, -2.3, tBleibt, tRitual, 3, 1, .9, '#ffe14d');
        P(pionier, { x: -1.2, face: 1, pose: t > tRitual ? 'cheer' : 'hold', item: t > tRitual ? null : 'clip', expr: 'grin', c: '#e8e8ee' }); P(kamera, { x: 1.2, face: -1, pose: t > tRitual ? 'cheer' : 'idle', expr: 'grin', hat: 'hard', c: '#3a6a9a' });
        L1(bs.s, 'DER COUNTDOWN BLEIBT', .48); L2(t, tRitual, 'RITUAL DER RAUMFAHRT', .44, gold); } },
    { s: t1961 - .05, e: bn.s, light: ROOM, cam: C(t1961, bn.s, -10.2, -9.5, 2), fx: () => { if (T > t45) sparkle(.9, -2.2, -2.3, t45, .5, 8); },
      draw: t => { bgPass({ w: 'living' }); sofa(-.5, -2.4, 2.4); tvSet(1.05, -1.55, -2.45, .62, () => { X.fillStyle = '#c8d4dc'; X.fillRect(-.6, -.5, 1.2, 1); X.fillStyle = '#6a7078'; X.fillRect(-.6, .25, 1.2, .3);
          X.save(); X.translate(0, .25 - (t > tStart ? Math.pow(t - tStart, 2) * .08 : 0)); X.scale(.08, .08); mini(() => rocket(0, 0, 0, 1, { fire: t > tStart ? 1 : 0, c: '#f2f2f2', trim: '#555' })); X.restore(); });
        bigCal(-.5, -2.95, -2.3, .45, '1961', 'LIVE IM TV', gk(t1961 - .1), '#2a4a8a');
        P(vater, { x: -1.15, face: 1, z: -2.55, pose: t > tStart ? 'cheer' : 'idle', expr: 'grin' }); P(kind, { x: -.35, face: 1, z: -2.5, pose: t > tStart ? 'cheer' : 'idle', expr: 'grin', jump: t > tStart ? hop(t) : 0 });
        L1(t1961 - .05, '45 MILLIONEN', .62); L2(t, tFern, 'SCHAUEN ZU', .6, gold); } },
    // nye
    { s: bn.s, e: tErst - .05, light: DARK, cam: C(bn.s, tErst, -10.4, -9.7, -2), fx: () => { radioWaves(-.55, -1.75, -2.3, tRadio, t => true); if (T > tNichtM) quiet(.6, -2.3, -2.3, tNichtM); },
      draw: t => { bgPass({ w: 'city', crowd: 26, ball: .2 }); bigCal(.0, -2.95, -2.3, .45, '1957', 'RADIO', gk(t1957 - .1), '#8a4ab0');
        P(sprecher, { x: -1.05, face: 1, pose: 'hold', expr: 'grin' }); P(gast1, { x: .75, face: -1, pose: t > tNichtM ? 'hold' : 'idle', item: null, expr: t > tMenge ? 'neutral' : 'smile' }); P(gast2, { x: 1.35, face: -1, z: -2.7, pose: 'hold', item: 'glass', expr: t > tMenge ? 'neutral' : 'smile' });
        L1(bn.s, 'UND SILVESTER?', .62); if (t > tRunter - .1 && t < tMenge) L2(t, tRunter, '10 … 9 … 8 …', .6, gold); L2(t, tNichtM, 'KEINER MACHT MIT', .5, red); } },
    { s: tErst - .05, e: bpo.s, light: DARK, cam: C(tErst, bpo.s, -10.2, -9.4, 2), fx: () => { if (T > tGem) { fireworks(tGem, 6, .28); confetti(tGem, 60); } },
      draw: t => { bgPass({ w: 'city', crowd: 46, ball: clamp((t - tErst) / (bpo.s - tErst), 0, 1) }); bigCal(0, -2.95, -2.3, .45, '1979', 'ERSTMALS', gk(t1979 - .1), '#c8282e');
        for (const [x, fn, s, f] of [[-1.25, gast1, 801, 1], [-.4, gast2, 803, 1], [.45, sprecher, 805, -1], [1.3, herr, 807, -1]]) P(fn, { x, face: f, seed: s, item: fn === sprecher ? 'mic' : null, pose: t > tAlle ? 'cheer' : 'idle', expr: 'grin', jump: t > tAlle ? hop(t + x) : 0 });
        L1(tErst - .05, 'ERST 1979', .62); L2(t, tGem, 'ALLE GEMEINSAM!', .56, green); } },
    // payoff
    { s: bpo.s, e: tD3 - .05, light: CINE, cam: C(bpo.s, tD3, -10.4, -9.7, -2), fx: () => { if (T > tStumm2) quiet(.0, -2.2, -2.3, tStumm2); },
      draw: t => { bgPass({ w: 'cinema', screen: (cx, cy, sw, sh) => intertitle(cx, cy, null, 1.6, [['FROHES', .45], ['NEUES JAHR!', .55]], 1) });
        P(gast1, { x: -1.1, face: 1, pose: 'hold', item: 'glass', expr: 'grin' }); P(diva, { x: 1.1, face: -1, pose: 'hold', expr: 'smile' });
        L1(bpo.s, 'DAS LAUTESTE RITUAL …', .5); L2(t, tStumm2, '… AUS EINEM STUMMFILM', .44, gold); } },
    { s: tD3 - .05, e: 9999, light: DARK, cam: C(tD3, tD3 + 6, -10.4, -9.6, -2), fx: () => { if (T > tJetzt2) { flash(tJetzt2, .6, '255,240,200'); fireworks(tJetzt2, 8, .3); confetti(tJetzt2 - .1, 90); } },
      draw: t => { bgPass({ w: 'city', crowd: 50, ball: clamp((t - tD3) / (tJetzt2 - tD3), 0, 1) });
        for (const [x, fn, s, f] of [[-1.25, gast1, 811, 1], [-.4, diva, 813, 1], [.45, gast2, 815, -1], [1.3, regie, 817, -1]]) P(fn, { x, face: f, seed: s, item: fn === gast1 ? 'sparkler' : null, pose: t > tJetzt2 ? 'cheer' : 'up', expr: 'grin', jump: t > tJetzt2 ? hop(t + x) : 0 });
        if (t < tJetzt2) countSeq(0, -2.8, -2.3, tD3, tJetzt2, 3, 1, 1.1); L2(t, tJetzt2, 'JETZT!', 1.0, red); if (t < tJetzt2) L1(tD3 - .05, 'FROHES NEUES!', .62); else label(0, -2.2, -2.2, tJetzt2 + .4, 'FROHES NEUES!', .5, '#ffffff'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
