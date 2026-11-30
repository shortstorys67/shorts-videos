// ---------- Die erste elektrische Lichterkette (1882) ----------
const johnson = (o) => Object.assign({ c: '#2a2e44', hat: 'fedora', belt: '#1c1a22', shoe: '#1c1a22', must: '#4a3020', seed: 21 }, o);
const mom = (o) => Object.assign({ c: '#7a3a5a', hat: 'bun', belt: '#4a2236', shoe: '#2a1e16', seed: 31 }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.2, c: '#3a6a9a', hat: 'cap', belt: '#2a3446', shoe: '#2a1e16', seed: 5 }, o);
const rich = (o) => Object.assign({ c: '#3a2a4a', hat: 'tophat', belt: '#1c1a22', shoe: '#1c1a22', must: '#2a2a2a', seed: 41 }, o);
const elec = (o) => Object.assign({ c: '#5a6a5a', hat: 'cap', belt: '#2a2a22', shoe: '#2a1e16', seed: 44 }, o);
const modern = (o) => Object.assign({ c: '#c8282e', hat: 'beanie', belt: '#2a3446', shoe: '#2a2a2a', seed: 70 }, o);
const BC = ['#e8343a', '#f6f6f2', '#3a6ae0'];
function flame(x, y, s, ph = 0) { const f = 1 + .15 * Math.sin(T * 23 + ph) + .1 * Math.sin(T * 37 + ph * 2);
  X.beginPath(); X.moveTo(x, y - s * 1.6 * f); X.quadraticCurveTo(x + s * .7, y - s * .4, x, y); X.quadraticCurveTo(x - s * .7, y - s * .4, x, y - s * 1.6 * f); X.fillStyle = '#ffb02a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke();
  X.beginPath(); X.moveTo(x, y - s * .9 * f); X.quadraticCurveTo(x + s * .35, y - s * .25, x, y - s * .05); X.quadraticCurveTo(x - s * .35, y - s * .25, x, y - s * .9 * f); X.fillStyle = '#fff3a0'; X.fill(); }
function blaze(x, y, z, w, h, k) { if (k <= 0) return; setLayer(z, 0); for (let i = 0; i < 9; i++) { const fx = x + (rnd(i * 3) - .5) * w, fy = y + (rnd(i * 7) - .5) * h * .4; flame(fx, fy, h * .35 * k * (.6 + rnd(i) * .6), i * 1.7); }
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y - h * .3, 0, x, y - h * .3, w * 1.4); g.addColorStop(0, `rgba(255,150,40,${.5 * k})`); g.addColorStop(1, 'rgba(255,120,30,0)'); X.fillStyle = g; X.fillRect(x - w * 1.5, y - h * 1.6, w * 3, h * 2.4); X.restore(); }
function smoke(x, y, z, s, k = 1) { setLayer(z, 0); for (let i = 0; i < 6; i++) { const u = ((T * .35 + i / 6) % 1), sx = x + Math.sin(u * 5 + i) * .4 * s, sy = y - u * 4 * s, r = (.3 + u * .8) * s; ell(sx, sy, r, r * .8); X.fillStyle = `rgba(60,55,70,${.55 * (1 - u) * k})`; X.fill(); } }
// tree at x on layer z; o: candles(bool), lit(0..1 fraction of bulbs on), nB (number bulbs visible), spin (rad), fire (0..1)
function xtree(x, z, s, o = {}) {
  setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.12, -.35, .24, .35); X.fillStyle = col('#5a3a22'); X.fill(); ink(2.4, PLUM); rect(-.35, -.18, .7, .18); X.fillStyle = col('#8a3a3a'); X.fill(); ink(2.4, PLUM);
  for (let k = 0; k < 4; k++) { const w = 1.5 - k * .32, yb = -.3 - k * .48; X.beginPath(); X.moveTo(-w / 2, yb); X.lineTo(0, yb - .78); X.lineTo(w / 2, yb); X.closePath(); X.fillStyle = col(['#1f4a32', '#245438', '#2a5e40', '#30684a'][k]); X.fill(); ink(2.6, PLUM); }
  // star
  X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .06 : .14, a = j * PI / 5 - PI / 2; X.lineTo(Math.cos(a) * rr, -2.25 + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
  const P = []; for (let k = 0; k < 4; k++) { const w = 1.5 - k * .32, yb = -.38 - k * .48; const m = 5 - k; for (let i = 0; i < m; i++) { const u = (i + .5) / m; P.push([(u - .5) * w * .9, yb - .05 * Math.sin(u * PI), u * PI]); } }
  if (o.candles) for (const [px, py] of P) { rect(px - .025, py - .14, .05, .14); X.fillStyle = '#f6f0e0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.4 / S; X.stroke(); if (!o.out) flame(px, py - .14, .05, px * 30); }
  if (o.lit !== undefined) { const nB = o.nB ?? P.length; X.beginPath(); P.forEach(([px, py], i) => { if (i < nB) (i ? X.lineTo(px, py) : X.moveTo(px, py)); }); X.strokeStyle = '#2a2a22'; X.lineWidth = 1.4 / S; X.stroke();
    P.forEach(([px, py, ph], i) => { if (i >= nB) return; let xx = px; if (o.spin !== undefined) { const a = ph + o.spin; xx = Math.cos(a) * Math.abs(px) * 1.0 + 0; }
      const on = (i / P.length) < o.lit; const c = BC[i % 3];
      if (on) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(xx, py + .05, 0, xx, py + .05, .22); g.addColorStop(0, c === '#f6f6f2' ? 'rgba(255,250,220,.7)' : (c === '#e8343a' ? 'rgba(255,80,80,.7)' : 'rgba(90,140,255,.7)')); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(xx - .25, py - .2, .5, .5); X.restore(); }
      ell(xx, py + .05, .045, .06); X.fillStyle = on ? c : col(c, .5, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.4 / S; X.stroke(); }); }
  X.restore();
  if (o.fire > 0) blaze(x + .15 * s, -1.0 * s, z - .01, 1.1 * s, 1.6 * s, o.fire);
}
function bulbIcon(x, y, z, s, on = true, c = '#ffe680') { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  if (on) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(0, -.1, 0, 0, -.1, .8); g.addColorStop(0, 'rgba(255,240,150,.8)'); g.addColorStop(1, 'rgba(255,240,150,0)'); X.fillStyle = g; X.fillRect(-.8, -.9, 1.6, 1.6); X.restore(); }
  X.beginPath(); X.arc(0, -.15, .28, PI * .8, PI * .2, false); X.lineTo(.1, .18); X.lineTo(-.1, .18); X.closePath(); X.fillStyle = on ? c : '#e8eef4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  rect(-.11, .18, .22, .14); X.fillStyle = '#9aa0ad'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.06, .05); X.lineTo(-.03, -.12); X.lineTo(.03, -.05); X.lineTo(.06, -.15); X.strokeStyle = PLUM; X.lineWidth = 1.6 / S; X.stroke(); X.restore(); }
function walnut(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, .3, .26); X.fillStyle = col('#a8743a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.beginPath(); X.moveTo(0, -.26); X.quadraticCurveTo(.05, 0, 0, .26); for (let i = 0; i < 5; i++) { X.moveTo(-.22 + i * .1, -.15); X.quadraticCurveTo(-.18 + i * .1, 0, -.22 + i * .1, .15); } X.strokeStyle = col('#7a4a22', 0, 0); X.lineWidth = 1.8 / S; X.stroke(); X.restore(); }
function wireRow(x0, x1, y, z, n, k, lit = 1) { setLayer(z, 0); const m = Math.floor(n * k); X.beginPath(); for (let i = 0; i <= 40; i++) { const xx = lerp(x0, x1, i / 40); const yy = y + Math.sin(i / 40 * PI * 6) * .06; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.strokeStyle = '#2a2a22'; X.lineWidth = 1.6 / S; X.stroke();
  for (let i = 0; i < m; i++) { const u = (i + .5) / n, xx = lerp(x0, x1, u), yy = y + Math.sin(u * PI * 6) * .06; ell(xx, yy + .06, .03, .045); X.fillStyle = lit ? BC[i % 3] : '#dde'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1 / S; X.stroke(); } }
function knot(x, y, z, s, t) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < 9; i++) { X.beginPath(); for (let j = 0; j <= 30; j++) { const a = j / 30 * PI * 2 + i, r = .45 + .2 * Math.sin(j * .9 + i * 2 + t * .5); const px = Math.cos(a) * r, py = Math.sin(a * 1.3 + i) * r * .75; j ? X.lineTo(px, py) : X.moveTo(px, py); } X.strokeStyle = '#2a3a2a'; X.lineWidth = 2.2 / S; X.stroke(); }
  for (let i = 0; i < 28; i++) { const a = rnd(i) * PI * 2, r = .2 + rnd(i * 3) * .45; ell(Math.cos(a) * r, Math.sin(a) * r * .75, .035, .05); X.fillStyle = BC[i % 3]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1 / S; X.stroke(); }
  X.restore(); }
function clockFace(x, y, z, r = .3, sp = 1) { setLayer(z, 0); ell(x, y, r, r); fillInk(col('#f2ead8'), 3, PLUM); const a1 = T * 3 * sp, a2 = T * .4 * sp; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.sin(a1) * r * .8, y - Math.cos(a1) * r * .8); X.moveTo(x, y); X.lineTo(x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); }
function check(x, y, z, r, t0) { if (T < t0) return; const k = clamp((T - t0) / .25, 0, 1); setLayer(z, 0); X.beginPath(); X.moveTo(x - r, y); X.lineTo(x - r * .3, y + r * .7 * Math.min(1, k * 2)); if (k > .5) X.lineTo(x - r * .3 + r * 1.3 * (k - .5) * 2, y + r * .7 - r * 1.6 * (k - .5) * 2); X.strokeStyle = '#3ac25a'; X.lineWidth = r * .3; X.lineCap = 'round'; X.stroke(); }
function crossOut(x, y, z, r, t0) { if (T < t0) return; const k = clamp((T - t0) / .25, 0, 1); setLayer(z, 0); X.save(); X.translate(x, y);
  ell(0, 0, r, r); X.strokeStyle = '#d42a2a'; X.lineWidth = r * .16; X.globalAlpha = k; X.stroke(); X.beginPath(); X.moveTo(-r * .7, -r * .7); X.lineTo(-r * .7 + r * 1.4 * k, -r * .7 + r * 1.4 * k); X.stroke(); X.restore(); }
function candle(x, y, z, s, lit = true) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.12, -.7, .24, .7); X.fillStyle = '#f6f0e0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  const d = (T * .4) % 1; ell(.1, -.62 + d * .4, .04, .07); X.fillStyle = '#f6f0e0'; X.fill(); X.stroke(); if (lit) flame(0, -.7, .12, 1); X.restore(); }
function plugBox(x, z, s, k) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); rect(-.5, -.5, 1, .5); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  rect(-.5, -.6, 1, .12); X.fillStyle = col('#2a5a3a', 0, 0); X.fill(); X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('LICHTERKETTE', 0, -.22); X.textAlign = 'left'; X.restore(); }
function socket(x, y, z) { setLayer(z, 0); rect(x - .12, y - .16, .24, .32); X.fillStyle = col('#f2f0ea'); X.fill(); ink(2.2, PLUM); ell(x - .04, y, .02, .03); X.fillStyle = PLUM; X.fill(); ell(x + .04, y, .02, .03); X.fill(); }
function nightTown(burn) { // village at night; burning house
  sky(); ridge(4200, '#2f3a58', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#3e4a6a', -60, 60, 0.0026, 5.3, .3); lawn(600, '#5a6a88'); lawn(140, '#6a7a98');
  lhouse(-14, 40, 1.1, '#9a8a6a', false); lhouse(16, 46, 1.2, '#8a7a5a', false);
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [21, 1.4], [26, 1.8]]) pine(30, x, s);
  lhouse(-3.5, 18, 1.0, '#a89a78', false); lhouse(4.5, 14, 1.0, '#b8a07a', false);
  if (burn > 0) { blaze(4.5, -1.6, 13.9, 4.0, 6.5, burn); smoke(4.6, -7, 13.8, 2.4, burn); }
  lawn(12, '#7a88a4', -60, 60);
}
function nyStreet(lights) { street(); if (lights) { setLayer(39.9, 0); for (let i = 0; i < 9; i++) { const x = -26 + i * 6.5, h = 8 + rnd(i) * 3; X.beginPath(); for (let j = 0; j <= 16; j++) { const xx = x - 3.2 + j * .4, yy = -h + 1.0 + Math.abs(Math.sin(j * .8)) * .5; j ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.strokeStyle = '#2a2a22'; lw(2); X.stroke();
      for (let j = 0; j <= 16; j++) { const xx = x - 3.2 + j * .4, yy = -h + 1.0 + Math.abs(Math.sin(j * .8)) * .5; const on = Math.sin(T * 6 + j + i) > -.6; ell(xx, yy + .12, .1, .14); X.fillStyle = on ? ['#ff5a5a', '#ffe680', '#5a9aff', '#5aff8a'][(i + j) % 4] : '#555'; X.fill(); } } } }
function farWorld(o = {}) { if (o.parlor) return parlor(o); if (o.town !== undefined) return nightTown(o.town); if (o.street) return nyStreet(o.lights); if (o.modern) return modernRoom(); return parlor(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('setting'), bf = B('fire'), bj = B('johnson'), bw = B('wire'), bsp = B('spin'), bwh = B('why'), bc = B('cost'), bk = B('kits'), bt = B('today'), bp = B('payoff');
  const tGebr = w('gebrannt'), tUnd = w('Und'), tWirk = w('wirklich'),
    tJahrh = w('Jahrhunderts'), tKerz = w('Kerzen'), tWund = w('wunderschön'), tGef = w('gefährlich'),
    tFeuer = w('Feuer', bf.s), tUnd2 = w('Und', bf.s), tHaus = w('Haus'), tAb = w('ab', bf.s),
    tNY = w('New'), tIdee = w('Idee'), tEdward = w('Edward'), tEdison = w('Edison'), tGlueh = w('Glühbirne'),
    t1882 = w('1882'), tVerdr = w('verdrahtet'), t80 = w('80'), tHand = w('Hand'), tRot = w('Rot'), tWeiss = w('weiß'), tBlau = w('blau'), tWal = w('Walnuss'),
    tSchalt = w('schaltet'), tStrom = w('Strom'), tLeucht = w('leuchtet'), tDreht = w('dreht'), tKreis = w('Kreis'),
    tWeisst = w('Weißt'), tGenial = w('genial'), tFlamme = w('Flamme'), tWachs = w('Wachs'), tZweig = w('Zweig'), tFeuer2 = w('Feuer', bwh.s),
    tTeuer = w('teuer'), tElektr = w('Elektriker'), tReich = w('reiche'),
    t1903 = w('1903'), tFertig = w('fertige'), tEinst = w('Einstecken'), tVerdraeng = w('verdrängen'), tKerz2 = w('Kerzen', bk.s),
    tUSA = w('USA'), t150 = w('150'), tMio = w('Millionen'), tVerk = w('verkauft'),
    tIron = w('Ironische'), tEinzeln = w('einzeln'), tUndWir = w('Und', tEinzeln), tEwig = w('Ewigkeit'), tEntw = w('entwirren');
  KICKS = [{ t: tGebr, a: 12 }, { t: tWirk, a: 14 }, { t: tGef, a: 10 }, { t: tFeuer, a: 12 }, { t: tHaus, a: 14 }, { t: tIdee, a: 9 }, { t: t1882, a: 10 }, { t: tWal, a: 8 },
    { t: tLeucht, a: 12 }, { t: tDreht, a: 10 }, { t: tGenial, a: 8 }, { t: tTeuer, a: 10 }, { t: t1903, a: 10 }, { t: tMio, a: 14 }, { t: tEwig, a: 10 }, { t: tEntw, a: 16 }];
  TREMORS = [{ a: tGebr - .2, b: tWirk + .6, amp: 4 }, { a: tFeuer - .2, b: tAb + .6, amp: 5 }];
  DANGER = [tGebr - .1, tGef - .1, tFeuer - .1, tHaus - .1];
  const K = (t, ks) => keys(t, ks);
  const parl = { parlor: true, wall: '#7d5f7a', wall2: '#6c4f69' }, parlN = { parlor: true, wall: '#4a3a5a', wall2: '#3e304e' };
  SHOTS = [
    // hook a: candle tree flares up
    { s: 0, e: tUnd - .05, light: () => ({ night: .5, gold: .2 }), cam: t => K(t, [{ t: 0, x: 0, y: -1.3, z: -6.2, hy: 60, roll: -2 }, { t: tGebr, x: 0, y: -1.3, z: -5.4, hy: 60, roll: -3 }, { t: tUnd, x: 0, y: -1.3, z: -5.2, hy: 60, roll: -3 }]),
      draw: t => { bgPass(parlN); warmGlow(.25 + .25 * ramp(t, tGebr - .3, .6)); xtree(0, .3, 1.05, { candles: true, fire: ramp(t, tGebr - .4, .7) });
        if (t > tGebr) label(0, -2.85, .3, tGebr, 'FEUER!', .36, '#ffe14d'); } },
    // hook b: family shocked
    { s: tUnd - .05, e: bs.s, light: () => ({ night: .5, gold: .3 }), cam: t => K(t, [{ t: tUnd, x: 0, y: -1.4, z: -7.6, hy: 100, roll: 2 }, { t: bs.s, x: 0, y: -1.4, z: -6.8, hy: 100, roll: 3.5 }]),
      draw: t => { bgPass(parlN); warmGlow(.5); xtree(.15, .5, 1.0, { candles: true, fire: 1 });
        person(mom({ x: -1.05, z: 0, face: 1, expr: 'shock', pose: 'shock' })); person(kid({ x: 1.1, z: -.1, face: -1, expr: 'shock', pose: 'shock', jump: -Math.abs(Math.sin(t * 9)) * .08 }));
        if (t > tWirk - .1) label(0, -2.9, 0, tWirk - .1, 'WIRKLICH!', .34, '#ffffff'); } },
    // setting: beautiful but dangerous candle tree
    { s: bs.s, e: bf.s, light: t => ({ gold: .45 * (1 - ramp(t, tGef - .3, .5)), night: .2 + .35 * ramp(t, tGef - .3, .5) }), cam: t => K(t, [{ t: bs.s, x: 0, y: -1.4, z: -8.0, hy: 120, roll: -2 }, { t: tWund, x: 0, y: -1.4, z: -7.2, hy: 120, roll: -2.5 }, { t: tGef, x: .1, y: -1.6, z: -6.4, hy: 80, roll: 3 }, { t: bf.s, x: .1, y: -1.6, z: -6.2, hy: 80, roll: 3.5 }]),
      draw: t => { bgPass(parl); warmGlow(.4); xtree(.1, .4, 1.05, { candles: true });
        const dang = t > tGef - .1; person(mom({ x: -1.15, z: 0, face: 1, expr: dang ? 'worried' : 'smile', pose: t > tWund && !dang ? 'hold' : 'idle' })); person(kid({ x: 1.2, z: -.1, face: -1, expr: dang ? 'worried' : 'grin', pose: t > tWund && !dang ? 'cheer' : 'idle' }));
        if (t > tJahrh - .1 && t < tKerz) label(0, -3.0, .4, tJahrh - .1, 'um 1880', .34, '#ffffff');
        if (t > tKerz - .1 && t < tGef) label(0, -3.0, .4, tKerz - .1, 'echte Kerzen', .3, '#ffe14d');
        if (t > tWund && t < tGef) sparkle(.1, -1.5, .3, tWund, .5, 8);
        if (dang) { lightPool(.1, -1.6, .3, 1.4, '255,60,40', .25); label(.1, -2.55, .3, tGef, 'GEFAHR', .3, '#ff6a5a'); } } },
    // fire a: tree burns
    { s: bf.s, e: tUnd2 - .05, light: () => ({ night: .55, gold: .2 }), cam: t => K(t, [{ t: bf.s, x: 0, y: -1.4, z: -7.4, hy: 100, roll: 2 }, { t: tFeuer, x: 0, y: -1.5, z: -6.4, hy: 100, roll: 4 }, { t: tUnd2, x: 0, y: -1.5, z: -6.2, hy: 100, roll: 4.5 }]),
      draw: t => { bgPass(parlN); warmGlow(.3 + .4 * ramp(t, tFeuer - .5, .6)); xtree(.1, .5, 1.05, { candles: true, fire: ramp(t, tFeuer - .6, .8) });
        person(mom({ x: -1.15, z: 0, face: 1, expr: t > tFeuer - .4 ? 'shock' : 'neutral', pose: t > tFeuer - .4 ? 'shock' : 'idle' }));
        person(kid({ x: 1.25, z: -.1, face: -1, expr: t > tFeuer - .4 ? 'shock' : 'neutral', pose: t > tFeuer - .4 ? 'shock' : 'idle' })); if (t > tFeuer) smoke(.2, -2.4, .45, .5); } },
    // fire b: house burns
    { s: tUnd2 - .05, e: bj.s, light: () => ({ night: .85 }), cam: t => K(t, [{ t: tUnd2, x: 1.8, y: -3.2, z: -18, hy: 260, roll: -2 }, { t: tHaus, x: 2.6, y: -3.6, z: -21, hy: 280, roll: -3 }, { t: bj.s, x: 2.6, y: -3.6, z: -22, hy: 280, roll: -3 }]),
      draw: t => { bgPass({ town: ramp(t, tHaus - .6, .8) }); person(mom({ x: 1.1, z: -2, face: 1, expr: 'shock', pose: 'shock' })); person(kid({ x: 2.2, z: -2.1, face: 1, expr: 'shock', pose: 'shock' }));
        if (t > tHaus) label(2.6, -6.2, 2, tHaus, 'DAS GANZE HAUS', .7, '#ff6a5a'); snowfall(60); } },
    // johnson: New York, idea
    { s: bj.s, e: t1882 - .5, light: () => ({ night: .7 }), cam: t => K(t, [{ t: bj.s, x: 0, y: -3.4, z: -20, hy: 260, roll: 2 }, { t: tIdee, x: 0, y: -1.5, z: -7.6, hy: 180, roll: 2.5 }, { t: tGlueh, x: 0, y: -1.5, z: -7.0, hy: 180, roll: 3 }]),
      draw: t => { bgPass({ street: true }); signpost(-1.7, .4, 'New York'); const m = ramp(t, bj.s, 1.6); const idea = t > tIdee - .1;
        person(johnson({ x: -1.6 + m * 1.6, z: 0, face: 1, walk: m < .98 ? t * 7 : null, expr: idea ? 'grin' : 'smile', pose: idea ? 'up' : 'idle' }));
        if (idea) { bulbIcon(0, -2.55, 0, .7 * eob(clamp((t - tIdee + .1) / .3, 0, 1)), true); sparkle(0, -2.6, 0, tIdee - .1, .35, 7); }
        if (t > tEdward - .1) label(0, -.3, 0, tEdward - .1, 'Edward Johnson', .22, '#ffffff');
        if (t > tEdison) label(0, -3.35, 0, tEdison, 'Team Edison', .26, '#ffe14d'); snowfall(70); } },
    // wire: 80 bulbs hand-wired
    { s: t1882 - .5, e: tWal - .1, light: () => ({ gold: .35, night: .2 }), cam: t => K(t, [{ t: t1882 - .5, x: 0, y: -1.4, z: -7.4, hy: 80, roll: -2 }, { t: tRot, x: 0, y: -1.3, z: -6.6, hy: 80, roll: -3 }, { t: tWal, x: 0, y: -1.3, z: -6.4, hy: 80, roll: -3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a48', wall2: '#5a4a3a' }); table(.25, .3, 2.0, '#6a4a2e');
        const k = clamp((t - tVerdr + .2) / (tRot - tVerdr), 0, 1); wireRow(-.7, 1.2, -.9, .28, 18, k, t > tRot - .1);
        person(johnson({ x: -.95, z: 0, face: 1, expr: 'smile', pose: Math.sin(t * 10) > 0 ? 'hold' : 'hold2' }));
        if (t > t1882 - .1) bubbleText(.3, -2.5, 0, t1882 - .1, 'Dezember 1882', .4, '#ffe14d');
        if (t > t80 - .1) { setLayer(.2, 0); label(.3, -1.5, .2, t80 - .1, String(Math.min(80, Math.round(1 + 79 * clamp((t - t80 + .1) / 1.5, 0, 1)))) + ' Birnen', .3, '#ffffff'); }
        [[tRot, 'rot', BC[0]], [tWeiss, 'weiß', BC[1]], [tBlau, 'blau', BC[2]]].forEach(([ti, n, c], i) => { if (t > ti - .1) label(-.2 + i * .55, -1.95, .2, ti - .1, n, .22, c); }); } },
    // walnut comparison
    { s: tWal - .1, e: bsp.s + .7, light: () => ({ gold: .35 }), cam: t => K(t, [{ t: tWal, x: 0, y: -1.2, z: -3.6, hy: 0, roll: 2 }, { t: bsp.s, x: 0, y: -1.2, z: -3.3, hy: 0, roll: 3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a48', wall2: '#5a4a3a' }); table(0, .3, 2.4, '#6a4a2e'); bulbIcon(-.35, -1.15, .2, .55, true, '#e8343a'); walnut(.35, -1.05, .2, .8); label(0, -1.75, .2, tWal, '=', .4, '#ffffff'); label(.35, -.6, .2, tWal + .1, 'Walnuss', .14, '#ffffff'); } },
    // spin: switch on, tree lights up and rotates
    { s: bsp.s + .7, e: bwh.s, light: t => ({ night: .75 - .25 * ramp(t, tLeucht - .2, .4) }), cam: t => K(t, [{ t: bsp.s, x: 0, y: -1.4, z: -7.2, hy: 100, roll: -2 }, { t: tLeucht, x: 0, y: -1.5, z: -6.2, hy: 100, roll: -3 }, { t: tKreis, x: 0, y: -1.5, z: -6.6, hy: 100, roll: 2 }, { t: bwh.s, x: 0, y: -1.5, z: -6.6, hy: 100, roll: 2 }]),
      draw: t => { bgPass(parlN); const on = t > tLeucht - .2; if (on) warmGlow(.35); setLayer(.3, 0);
        const spin = t > tDreht - .2 ? (t - tDreht + .2) * 2.5 : undefined; xtree(.3, .4, 1.05, { lit: on ? clamp((t - tLeucht + .2) / .4, 0, 1) : 0, spin });
        if (spin !== undefined) { setLayer(.4, 0); X.beginPath(); X.ellipse(.3, -.1, .6, .12, 0, 0, PI * 2); X.strokeStyle = '#ffe14d'; X.lineWidth = 3 / S; X.setLineDash([.08, .06]); X.lineDashOffset = -t; X.stroke(); X.setLineDash([]); }
        socket(-1.35, -1.2, .2); person(johnson({ x: -.85, z: 0, face: 1, expr: on ? 'grin' : 'neutral', pose: t < tStrom ? 'point' : (on ? 'cheer' : 'push') }));
        if (on) sparkle(.3, -1.5, .3, tLeucht - .1, .5, 8); if (t > tDreht) label(.3, -2.85, .3, tDreht, 'Er dreht sich!', .3, '#ffe14d'); } },
    // why: candle vs bulb
    { s: bwh.s, e: bc.s, light: () => ({ night: .45 }), cam: t => K(t, [{ t: bwh.s, x: 0, y: -1.4, z: -5.8, hy: 100, roll: 2 }, { t: tWachs, x: 0, y: -1.4, z: -5.2, hy: 100, roll: 3 }, { t: bc.s, x: 0, y: -1.4, z: -5.0, hy: 100, roll: 3 }]),
      draw: t => { bgPass(parlN); lightPool(0, -1.4, 0, 1.8, '255,220,150', .35);
        person(kid({ x: .85, z: -.2, face: -1, expr: t > tGenial ? 'grin' : 'worried', pose: t > tZweig ? 'cheer' : 'idle' })); if (t < tGenial) qmarks(0, -2.4, 0, tWeisst, 3, .32);
        if (t > tGenial - .2) { candle(-.55, -.95, 0, 1); bulbIcon(.25, -1.35, 0, .55, true); label(-.55, -.65, 0, tGenial, 'Kerze', .16, '#ffffff'); label(.25, -.65, 0, tGenial, 'Birne', .16, '#ffffff'); }
        crossOut(-.55, -1.75, -.05, .3, tFlamme); if (t > tWachs) label(-.55, -2.3, 0, tWachs, 'Wachs', .18, '#ff6a5a'); check(.25, -2.1, -.05, .2, tFlamme + .3); if (t > tFeuer2) label(.25, -2.45, 0, tFeuer2, 'kein Feuer', .18, '#3ac25a'); } },
    // cost: rich man pays electrician
    { s: bc.s, e: bk.s, light: () => ({ gold: .35 }), cam: t => K(t, [{ t: bc.s, x: 0, y: -1.5, z: -7.0, hy: 100, roll: -2 }, { t: tElektr, x: 0, y: -1.5, z: -6.4, hy: 100, roll: -3 }, { t: bk.s, x: 0, y: -1.5, z: -6.2, hy: 100, roll: -3 }]),
      draw: t => { bgPass(parl); warmGlow(.3); xtree(.1, .6, 1.0, { lit: 1, nB: 14 });
        person(rich({ x: -1.15, z: 0, face: 1, expr: t > tTeuer ? 'shock' : 'smile', pose: t > tReich ? 'point' : (t > tTeuer ? 'shock' : 'idle') }));
        if (t > tElektr - .2) person(elec({ x: 1.15, z: -.1, face: -1, expr: 'grin', pose: 'hold', item: 'hammer' }));
        if (t > tTeuer) label(0, -2.9, .2, tTeuer, 'TEUER!', .36, '#ffe14d'); if (t > tElektr) label(1.15, -.25, -.1, tElektr, 'Elektriker', .18, '#ffffff');
        coinRain(tReich - .3, .1, 22, 0, 1.4); } },
    // kits: 1903 plug-in sets, candles disappear
    { s: bk.s, e: tVerdraeng - .1, light: () => ({ gold: .3, night: .25 }), cam: t => K(t, [{ t: bk.s, x: 0, y: -1.4, z: -6.8, hy: 100, roll: 2 }, { t: tEinst, x: 0, y: -1.4, z: -6.2, hy: 100, roll: 3 }, { t: tVerdraeng, x: 0, y: -1.4, z: -6.0, hy: 100, roll: 3 }]),
      draw: t => { bgPass(parl); warmGlow(.25); plugBox(-.35, .2, 1.0); socket(.9, -1.0, .3);
        const pl = clamp((t - tEinst + .3) / .4, 0, 1); setLayer(.2, 0); X.beginPath(); X.moveTo(-.1, -.55); X.bezierCurveTo(.2, -1.4, .5, -1.0, lerp(.3, .82, pl), -1.0); X.strokeStyle = '#2a5a2a'; X.lineWidth = 3 / S; X.stroke();
        if (t > tEinst) { wireRow(-1.4, 1.4, -2.3, .2, 16, 1, 1); sparkle(.9, -1.0, .2, tEinst, .3, 7); }
        person(kid({ x: -1.05, z: -.1, face: 1, expr: t > tEinst ? 'grin' : 'smile', pose: t > tEinst ? 'cheer' : 'point' })); if (t > t1903 - .1) bubbleText(.3, -2.75, 0, t1903 - .1, '1903', .55, '#ffe14d'); } },
    { s: tVerdraeng - .1, e: bt.s, light: () => ({ night: .55 }), cam: t => K(t, [{ t: tVerdraeng, x: 0, y: -1.5, z: -8.4, hy: 100, roll: -2 }, { t: bt.s, x: 0, y: -1.5, z: -8.0, hy: 100, roll: -2.5 }]),
      draw: t => { bgPass(parlN); warmGlow(.3); for (let i = 0; i < 3; i++) { const sw = t > tVerdraeng + .3 + i * .45; xtree(-1.5 + i * 1.5, .4, .8, sw ? { lit: 1 } : { candles: true }); if (sw) sparkle(-1.5 + i * 1.5, -1.0, .35, tVerdraeng + .3 + i * .45, .3, 6); }
        if (t > tKerz2) label(0, -2.75, .3, tKerz2, 'Tschüss, Kerzen!', .3, '#ffe14d'); } },
    // today: USA, 150 million
    { s: bt.s, e: bp.s, light: () => ({ night: .9 }), cam: t => K(t, [{ t: bt.s, x: -3, y: -6, z: -34, hy: 200, roll: 2 }, { t: tMio, x: 0, y: -3.4, z: -16, hy: 200, roll: 3 }, { t: bp.s, x: .5, y: -3.0, z: -14, hy: 200, roll: 3.4 }]),
      draw: t => { bgPass({ street: true, lights: true }); person(modern({ x: -1.2, z: -2, face: 1, expr: 'grin', pose: 'cheer' })); person(mom({ x: .2, z: -2, face: -1, c: '#3a6a5a', hat: 'scarf', expr: 'smile', pose: 'wave' })); person(kid({ x: 1.4, z: -2, face: -1, hat: 'beanie', expr: 'grin', pose: 'cheer' }));
        if (t > tUSA - .1) label(0, -5.8, -2, tUSA - .1, 'USA', .6, '#ffffff'); if (t > t150 - .1) label(0, -4.6, -2, t150 - .1, '150 Mio. pro Jahr', .5, '#ffe14d'); snowfall(100); } },
    // payoff a: Johnson wiring by hand
    { s: bp.s, e: tUndWir - .1, light: () => ({ gold: .35 }), cam: t => K(t, [{ t: bp.s, x: 0, y: -1.4, z: -6.0, hy: 100, roll: 2 }, { t: tEinzeln, x: 0, y: -1.4, z: -5.4, hy: 100, roll: 3 }, { t: tUndWir, x: 0, y: -1.4, z: -5.3, hy: 100, roll: 3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a48', wall2: '#5a4a3a' }); table(.3, .3, 1.8, '#6a4a2e'); wireRow(-.5, 1.1, -.9, .28, 14, 1, 1);
        if (t < tEinzeln) qmarks(0, -2.5, 0, tIron - .1, 3, .3); person(johnson({ x: -1.05, z: 0, face: 1, expr: 'smile', pose: Math.sin(t * 10) > 0 ? 'hold' : 'hold2' }));
        if (t > tEinzeln) label(.3, -2.0, .2, tEinzeln, 'einzeln. von Hand.', .22, '#ffffff'); } },
    // payoff b: we untangle forever
    { s: tUndWir - .1, e: bp.e, light: () => ({ night: .4, gold: .2 }), cam: t => K(t, [{ t: tUndWir, x: 0, y: -1.3, z: -5.6, hy: 80, roll: -2 }, { t: tEntw, x: 0, y: -1.3, z: -4.8, hy: 80, roll: -4 }, { t: bp.e, x: 0, y: -1.3, z: -4.7, hy: 80, roll: -4 }]),
      draw: t => { bgPass({ modern: true }); clockFace(.85, -2.6, .4, .3, t > tEwig - .3 ? 12 : 1); knot(.35, -.6, 0, .9, t * 4);
        person(modern({ x: -.75, z: 0, face: 1, expr: t > tEntw ? 'shock' : 'worried', pose: Math.sin(t * 7) > 0 ? 'push' : 'hold2', jump: t > tEntw ? -Math.abs(Math.sin(t * 9)) * .06 : 0 }));
        if (t > tEwig) label(.3, -2.55, .2, tEwig, 'EWIGKEIT', .3, '#ffe14d'); if (t > tEntw) qmarks(-.75, -2.0, 0, tEntw, 3, .25); } },
  ];
}
build();
window.render = render;
