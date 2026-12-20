// Sektsteuer & Kaiserflotte: 1902 Schaumweinsteuer für den Flottenbau, nur winziger Bruchteil, Flotte im Krieg meist im Hafen, Scapa Flow,
// Selbstversenkung 21.06.1919 (52 Schiffe), Steuer bleibt: 1933 abgeschafft, 1939 Kriegszuschlag, 1952 neues Gesetz, heute 1,02 €/Flasche,
// >300 Mio. €/Jahr, 2026: geplante Erhöhung um 20 % im Bundestag gestrichen. Pointe: Schiffe am Meeresgrund – Steuer schwimmt oben.

// ---------- Hüte / Items ----------
const _hatS = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'admiral') { // Zweispitz, dunkelblau mit Goldkante
    X.beginPath(); X.moveTo(-.85 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .75 * HH, .85 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .05 * HH, -.85 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#1e2438', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.78 * hw, top + .08 * HH); X.quadraticCurveTo(0, top - .05 * HH, .78 * hw, top + .08 * HH);
    X.strokeStyle = '#e8b830'; X.lineWidth = .025; X.stroke(); ell(.1 * hw, top - .22 * HH, .09 * hw, .09 * hw); X.fillStyle = '#e8b830'; X.fill(); X.restore(); return; }
  if (t === 'sailor') { // Matrosenmütze mit Band
    X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1e2a48', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .06 * HH, hw, .1 * HH); X.fillStyle = col('#141a2a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.45 * hw, top + .14 * HH); X.quadraticCurveTo(-.7 * hw, top + .4 * HH + Math.sin(T * 5) * .03, -.62 * hw, top + .6 * HH); X.strokeStyle = col('#141a2a', 0, 0); X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'kepi') { // Beamtenmütze 1902
    X.beginPath(); X.ellipse(0, top + .12 * HH, .47 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a3a2e', 0, 0); X.fill(); X.stroke();
    rect(-.47 * hw, top + .04 * HH, .94 * hw, .12 * HH); X.fillStyle = col('#a8282e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.32 * hw, top + .16 * HH, .32 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#141414', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'feather') { // Damenhut mit Feder
    X.beginPath(); X.ellipse(0, top + .12 * HH, .75 * hw, .12 * HH, 0, 0, 2 * PI); X.fillStyle = col('#6a2a4a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .06 * HH, .38 * hw, .26 * HH, 0, PI, 2 * PI); X.closePath(); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.25 * hw, top - .05 * HH); X.quadraticCurveTo(.75 * hw, top - .7 * HH, .3 * hw, top - .85 * HH); X.quadraticCurveTo(.45 * hw, top - .4 * HH, .2 * hw, top - .05 * HH); X.fillStyle = col('#f2ead8', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'diver') { // Taucherhelm aus Messing
    X.restore(); X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
    ell(0, hy + .05 * HH, .78 * hw, .7 * HH); X.fillStyle = 'rgba(170,220,255,.22)'; X.fill(); X.strokeStyle = col('#c8902a', 0, 0); X.lineWidth = .07; X.stroke();
    X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; ell(0, hy + .05 * HH, .82 * hw, .74 * HH); X.stroke();
    for (const a of [0, PI / 2, PI, PI * 1.5]) { ell(Math.cos(a) * .8 * hw, hy + .05 * HH + Math.sin(a) * .72 * HH, .05 * hw, .05 * hw); X.fillStyle = '#e0b040'; X.fill(); }
    rect(-.5 * hw, hy + .62 * HH, hw, .2 * HH); X.fillStyle = col('#c8902a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatS(t, hy, HH, hw, f, lift);
};
const _itemS = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'stamp') { X.save(); X.translate(r[0], r[1]); rect(-.04, -.22, .08, .18); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke(); ell(0, -.25, .07, .05); X.fill(); X.stroke();
    rect(-.12, -.05, .24, .08); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'bottleI') { X.save(); X.translate(r[0] + .03, r[1] - .1); X.rotate(-.25); sektShape(.55, true); X.restore(); return; }
  if (t === 'wheel') { X.save(); X.translate((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .05); X.rotate(T * 2.2); ell(0, 0, .2, .2); X.strokeStyle = col('#b8282e', 0, 0); X.lineWidth = .045; X.stroke();
    for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(i * PI / 2) * .2, Math.sin(i * PI / 2) * .2); X.stroke(); } X.restore(); return; }
  return _itemS(t, hands, h, p);
};
// ---------- Figuren (generisch) ----------
const admiral = (o) => Object.assign({ c: '#1e2a48', hat: 'admiral', must: '#e8e4ea', belt: '#e8b830', shoe: '#141418', seed: 61, h: 1.82, expr: 'grin' }, o);
const beamt = (o) => Object.assign({ c: '#2e4a36', hat: 'kepi', must: '#4a3226', belt: '#1e1b22', shoe: '#141418', seed: 63, h: 1.76, expr: 'neutral' }, o);
const herr = (o) => Object.assign({ c: '#26222e', hat: 'tophat', must: '#3a2620', belt: null, shoe: '#141418', seed: 67, h: 1.8, expr: 'grin' }, o);
const dameR = (o) => Object.assign({ c: '#8a3a6a', hat: 'feather', belt: null, shoe: '#2a1e18', seed: 69, h: 1.66, expr: 'grin' }, o);
const matrose = (o) => Object.assign({ c: '#24345a', hat: 'sailor', belt: null, shoe: '#141418', seed: 71, h: 1.74, expr: 'grin' }, o);
const taucher = (o) => Object.assign({ c: '#8a7a5a', hat: 'diver', belt: '#4a3226', shoe: '#3a3a44', seed: 73, h: 1.78, expr: 'grin' }, o);
const er = (o) => Object.assign({ c: '#2a6aa8', hat: 'party', belt: null, shoe: '#2a1e18', seed: 75, h: 1.8, expr: 'grin', must: '#3a2620' }, o);
const sie = (o) => Object.assign({ c: '#c8323a', hat: 'party', belt: null, shoe: '#3a2228', seed: 77, h: 1.68, expr: 'grin' }, o);
const politiker = (o) => Object.assign({ c: '#3a3e4a', hat: 'hair', belt: null, shoe: '#141418', seed: 79, h: 1.8, expr: 'grin' }, o);

// ---------- Requisiten ----------
function sektShape(s, band = true, k = 1) { X.save(); X.scale(s * k, s * k); X.lineWidth = .03; X.strokeStyle = PLUM;
  X.beginPath(); X.moveTo(-.16, .5); X.lineTo(-.16, -.05); X.quadraticCurveTo(-.16, -.22, -.06, -.3); X.lineTo(-.06, -.5); X.lineTo(.06, -.5); X.lineTo(.06, -.3); X.quadraticCurveTo(.16, -.22, .16, -.05); X.lineTo(.16, .5); X.closePath();
  X.fillStyle = col('#2a5a3a', 0, 0); X.fill(); X.stroke();
  rect(-.075, -.56, .15, .14); X.fillStyle = '#e8c040'; X.fill(); X.stroke(); // Folie
  rect(-.13, .02, .26, .26); X.fillStyle = '#f4ecd4'; X.fill(); X.stroke(); X.font = '800 .07px Poppins'; X.textAlign = 'center'; X.fillStyle = '#8a2a2a'; X.fillText('SEKT', 0, .17);
  if (band) { rect(-.075, -.42, .15, .1); X.fillStyle = '#d8322e'; X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, -.32); X.lineTo(-.05, -.2); X.lineTo(.05, -.2); X.closePath(); X.fillStyle = '#d8322e'; X.fill(); X.stroke(); }
  X.restore(); X.textAlign = 'left'; }
function bigBottle(x, y, z, s, k = 1, band = true, rot = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); sektShape(s, band, k); X.restore(); }
function bigGlass(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.lineWidth = .03; X.strokeStyle = PLUM;
  X.beginPath(); X.moveTo(-.18, -.6); X.lineTo(.18, -.6); X.quadraticCurveTo(.2, -.05, .02, .05); X.lineTo(-.02, .05); X.quadraticCurveTo(-.2, -.05, -.18, -.6); X.closePath(); X.fillStyle = 'rgba(255,226,130,.95)'; X.fill(); X.stroke();
  rect(-.015, .05, .03, .45); X.fillStyle = '#e8eef8'; X.fill(); X.stroke(); ell(0, .52, .16, .04); X.fill(); X.stroke();
  for (let i = 0; i < 7; i++) { const u = (T * .8 + i / 7) % 1; ell(-.1 + rnd(i * 3) * .2, -.05 - u * .5, .015, .015); X.fillStyle = `rgba(255,255,255,${1 - u})`; X.fill(); } X.restore(); }
function banderole(x, y, z, s, k = 1, txt = 'STEUER') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.08); X.scale(s * (1 + (1 - k) * 1.2), s * (1 + (1 - k) * 1.2)); X.globalAlpha = clamp(k, 0, 1);
  rect(-.6, -.18, 1.2, .36); X.fillStyle = '#d8322e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); rect(-.54, -.13, 1.08, .26); X.strokeStyle = '#ffe14d'; X.lineWidth = .015; X.stroke();
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(txt, 0, .06); X.restore(); X.textAlign = 'left'; }
function warship(x, z, s, o = {}) { setLayer(z); X.save(); X.translate(x, (o.sink || 0) * 9 * s + Math.sin(T * 1.2 + x) * .05 * s); X.rotate((o.tilt || 0) * (o.flip || 1)); X.scale(s * (o.flip || 1), s);
  const wr = !!o.wreck, hc = wr ? '#3e5a54' : '#6a7280', dc = wr ? '#4a6a5a' : '#8a929e';
  X.beginPath(); X.moveTo(-10.2, -1.7); X.lineTo(10.4, -1.9); X.quadraticCurveTo(10.2, -.6, 9.4, .2); X.lineTo(-9.4, .2); X.quadraticCurveTo(-10, -.6, -10.2, -1.7); X.closePath(); fillInk(col(hc), 2.6, PLUM);
  if (!wr) { rect(-9.5, -.25, 18.9, .45); X.fillStyle = col('#8a3a3a'); X.fill(); }
  for (let i = 0; i < 14; i++) { ell(-8 + i * 1.2, -1.05, .14, .14); X.fillStyle = col(wr ? '#2a3a36' : '#2a2e3a'); X.fill(); }
  rect(-3.2, -3.3, 6.2, 1.6); fillInk(col(dc), 2.2, PLUM); rect(1.6, -4.7, 2.0, 1.4); fillInk(col(dc), 2.2, PLUM); rect(1.9, -4.5, 1.4, .4); X.fillStyle = col('#2a2e3a'); X.fill();
  for (const fx of [-1.8, .4]) { rect(fx, -5.9, .95, 2.6); fillInk(col(wr ? '#2e423e' : '#4a4e5a'), 2.2, PLUM); rect(fx, -5.9, .95, .4); X.fillStyle = col('#1e1e24'); X.fill(); }
  X.beginPath(); X.moveTo(2.6, -4.7); X.lineTo(2.6, wr ? -6.6 : -8.6); X.moveTo(-6.2, -1.8); X.lineTo(-6.2, wr ? -4.2 : -7.2); X.moveTo(1.8, -7.6); X.lineTo(3.4, -7.6); X.strokeStyle = col('#3a3e48'); lw(4); X.stroke();
  for (const [tx, d] of [[-7.6, -1], [-4.9, -1], [5.4, 1], [7.9, 1]]) { X.beginPath(); X.ellipse(tx, -1.8, .95, .7, 0, PI, 2 * PI); X.closePath(); fillInk(col(dc), 2.2, PLUM);
    X.beginPath(); X.moveTo(tx, -2.05); X.lineTo(tx + d * 2.1, -2.25); X.strokeStyle = col('#3a3e48'); lw(5); X.stroke(); }
  if (o.flag && !wr) { X.beginPath(); X.moveTo(-6.2, -7.2); for (let i = 0; i <= 6; i++) X.lineTo(-6.2 - i * .25, -7.2 + Math.sin(T * 6 + i) * .08); for (let i = 6; i >= 0; i--) X.lineTo(-6.2 - i * .25, -6.5 + Math.sin(T * 6 + i) * .08); X.closePath(); fillInk(col('#e8e4dc'), 2, PLUM); }
  if (wr) { X.beginPath(); for (let i = 0; i < 9; i++) { const sx = -8 + i * 2, sh = 1.2 + rnd(i) * 1.6; X.moveTo(sx, -1.7); X.quadraticCurveTo(sx + Math.sin(T * 1.5 + i) * .4, -1.7 - sh * .5, sx + Math.sin(T * 1.2 + i) * .5, -1.7 - sh); } X.strokeStyle = col('#3a7a4a'); lw(5); X.stroke(); }
  X.restore();
  if (!wr && !o.nosmoke && !(o.sink > 0)) for (const fx of [-1.35, .85]) for (let i = 0; i < 4; i++) { const u = (T * .3 + i / 4 + x * .1) % 1; ell(x + (fx + u * 3) * s * (o.flip || 1), -6.2 * s - u * 4 * s, (.5 + u * 1.2) * s, (.4 + u) * s); X.fillStyle = `rgba(90,90,100,${.55 * (1 - u)})`; X.fill(); }
  if (o.cover) { rect(x - 13 * s, 0, 26 * s, 40); X.fillStyle = col(o.cover); X.fill(); } }
function waves(z, c = '#8ab0d0', n = 16, sp = 14) { setLayer(z, 0); X.beginPath(); for (let i = 0; i < n; i++) { const x0 = -sp / 2 + ((i * 1.37 + T * .4) % sp), y0 = .12 + (i % 4) * .22; X.moveTo(x0, y0); X.quadraticCurveTo(x0 + .2, y0 - .06, x0 + .4, y0); } X.strokeStyle = col(c); X.lineWidth = .025; X.stroke(); }
function quay(z) { setLayer(z, 0); rect(-30, -.02, 60, 3); X.fillStyle = col('#8a8478'); X.fill(); rect(-30, -.06, 60, .08); X.fillStyle = col('#6a6458'); X.fill();
  for (const bx of [-2.3, 2.4]) { rect(bx - .12, -.4, .24, .4); fillInk(col('#3a3a44'), 2.2, PLUM); ell(bx, -.42, .17, .07); X.fillStyle = col('#3a3a44'); X.fill(); ink(2, PLUM); } }
function pie(x, y, z, s, k, slice) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, 0, .6, .6); X.fillStyle = '#5a6a8a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, .6, -PI / 2, -PI / 2 + 2 * PI * slice); X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('FLOTTE', 0, .2); X.restore(); X.textAlign = 'left'; }
function arrowTo(x0, y0, x1, y1, z, k) { if (k <= 0) return; setLayer(z, 0); const xe = x0 + (x1 - x0) * k, ye = y0 + (y1 - y0) * k; X.beginPath(); X.moveTo(x0, y0); X.lineTo(xe, ye); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .06; X.stroke();
  const a = Math.atan2(ye - y0, xe - x0); X.beginPath(); X.moveTo(xe + Math.cos(a) * .15, ye + Math.sin(a) * .15); X.lineTo(xe + Math.cos(a + 2.4) * .2, ye + Math.sin(a + 2.4) * .2); X.lineTo(xe + Math.cos(a - 2.4) * .2, ye + Math.sin(a - 2.4) * .2); X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
function bubbles(x, y0, z, n = 10, spread = .8, sp = 1) { setLayer(z, 0); for (let i = 0; i < n; i++) { const u = (T * .45 * sp + rnd(i * 3)) % 1; ell(x + (rnd(i) - .5) * spread + Math.sin(T * 3 + i) * .05, y0 - u * 3.5, .04 + rnd(i * 5) * .05, .04 + rnd(i * 5) * .05);
  X.strokeStyle = `rgba(220,240,255,${.9 * (1 - u)})`; X.lineWidth = .015; X.stroke(); } }
function fish(x, y, z, s, c, dir = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * dir, s); X.beginPath(); X.ellipse(0, 0, .5, .22, 0, 0, 2 * PI); X.fillStyle = col(c); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(-.45, 0); X.lineTo(-.8, -.2 + Math.sin(T * 9) * .05); X.lineTo(-.8, .2 + Math.sin(T * 9) * .05); X.closePath(); X.fill(); X.stroke(); ell(.28, -.05, .05, .05); X.fillStyle = PLUM; X.fill(); X.restore(); }
function chandelier(x, y, z, s) { setLayer(z, 0); X.beginPath(); X.moveTo(x, y - 2 * s); X.lineTo(x, y); X.strokeStyle = PLUM; lw(2); X.stroke(); X.beginPath(); X.ellipse(x, y, .9 * s, .25 * s, 0, 0, PI); fillInk(col('#e8b830'), 2, PLUM);
  for (let i = 0; i < 5; i++) { const cx = x - .8 * s + i * .4 * s; rect(cx - .04 * s, y - .3 * s, .08 * s, .3 * s); X.fillStyle = '#f4ead0'; X.fill(); ell(cx, y - .36 * s, .05 * s, .09 * s); X.fillStyle = '#ffc84a'; X.fill(); } lightPool(x, y, z, 2.5 * s, '255,200,120', .45); }
function winFireworks(x, y, z, w, h) { setLayer(z, 0); X.save(); X.beginPath(); X.rect(x - w / 2, y - h, w, h); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const per = 1.7, tt = T + i * .57, cyc = Math.floor(tt / per), u = (tt % per) / per, cx = x - w * .35 + rnd(cyc * 7 + i) * w * .7, cy = y - h * .55 - rnd(cyc * 3 + i) * h * .3, r = .05 + u * .5;
    const hue = ['255,110,110', '255,220,90', '120,200,255'][(i + cyc) % 3]; for (let j = 0; j < 12; j++) { const a = j / 12 * 2 * PI; ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * u * .2, .03, .03); X.fillStyle = `rgba(${hue},${1 - u})`; X.fill(); } }
  X.restore(); }
function garland(z) { setLayer(z, 0); X.beginPath(); for (let i = 0; i <= 40; i++) { const x = -6 + i * .3; X.lineTo(x, -3.8 + Math.abs(Math.sin(i * .5)) * .35); } X.strokeStyle = col('#3a3a4a'); lw(2); X.stroke();
  for (let i = 0; i < 40; i++) { const x = -6 + i * .3; ell(x, -3.75 + Math.abs(Math.sin(i * .5)) * .35, .06, .06); X.fillStyle = ['#ffd27a', '#ff6a8a', '#8ad0ff', '#a8f08a'][(i + (T * 3 | 0)) % 4]; X.fill(); } }
function seats(z0) { for (let r = 0; r < 5; r++) { const z = z0 + r * 2.2; setLayer(z, 0); for (let i = 0; i < 26; i++) { const x = -13 + i * 1.04 + (r % 2) * .5; rect(x - .4, -.7 - r * .45, .8, .7); X.fillStyle = col('#3a5aa8'); X.fill(); ink(1.6, PLUM); } } }
function lectern(x, z) { setLayer(z, 0); X.beginPath(); X.moveTo(x - .45, 0); X.lineTo(x - .35, -1.15); X.lineTo(x + .35, -1.15); X.lineTo(x + .45, 0); X.closePath(); fillInk(col('#c8b088'), 2.4, PLUM); rect(x - .5, -1.25, 1, .12); fillInk(col('#a88a62'), 2, PLUM); }
function chartUp(x, y, z, s, k, crossed) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); rect(-.6, -.6, 1.2, 1.2); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  for (let i = 0; i < 3; i++) { rect(-.4 + i * .3, .45 - (.3 + i * .22), .2, .3 + i * .22); X.fillStyle = ['#7a8ab0', '#7a8ab0', '#d8322e'][i]; X.fill(); X.stroke(); }
  X.font = '800 .26px Poppins'; X.textAlign = 'center'; X.fillStyle = '#d8322e'; X.fillText('+20 %', 0, -.3); X.restore(); X.textAlign = 'left'; }

// ---------- Welten ----------
function seabed(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d6a8a'); g.addColorStop(.55, '#0e3a5a'); g.addColorStop(1, '#08223a'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.save(); X.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x0 = W * (.1 + i * .17) + Math.sin(T * .5 + i) * 30; X.beginPath(); X.moveTo(x0, 0); X.lineTo(x0 + 90, 0); X.lineTo(x0 - 120, H * .8); X.lineTo(x0 - 260, H * .8); X.closePath(); X.fillStyle = 'rgba(140,220,255,.07)'; X.fill(); } X.restore();
  HOR = [20, 80, 110];
  ridge(900, '#123a50', -20, 60, 0.004, 2.1, 0); lawn(400, '#2a5a5a', -3000, 3000, 0);
  warship(-2, 46, 1.25, { wreck: 1, tilt: -.1 }); lawn(26, '#5a7a62', -60, 60, 0);
  setLayer(20, 0); for (let i = 0; i < 12; i++) { const x = -12 + i * 2.1, hh = 1 + rnd(i) * 1.6; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + Math.sin(T * 1.5 + i) * .4, -hh * .5, x + Math.sin(T + i) * .5, -hh); X.strokeStyle = col('#3a8a5a'); lw(6); X.stroke(); }
  lawn(10, '#8a8a6a', -60, 60, 0);
  fish(-3.5 + ((T * .6) % 9), -3.2, 14, .9, '#e8a030', 1); fish(4 - ((T * .45) % 9), -5, 18, 1.0, '#d8603a', -1); fish(-1 + ((T * .5 + 4) % 9), -2.2, 9, .5, '#f0d040', 1);
  bubbles(0, -.5, 30, 10, 6, .8);
}
function party(o = {}) { modernRoom(); setLayer(8, 0); windowAt(-2.6, -1.1, 8, 2.0, 2.2, '#1a2250'); winFireworks(-2.6, -1.1, 7.99, 2.0, 2.2); garland(7.9);
  setLayer(7.9, 0); for (let i = 0; i < 5; i++) { ell(2.2 + i * .45, -2.6 + Math.sin(T * 1.5 + i) * .08, .2, .26); X.fillStyle = ['#e84a8a', '#ffe14d', '#3a8ad0', '#a8f08a', '#ff8a3a'][i]; X.fill(); ink(2, PLUM); }
  table(.0, -1.2, 1.6, '#7a4e2e'); bigBottle(-.3, -1.25, -1.2, .7, 1, true); }
function harbor(o = {}) { sky(); if (o.grey) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = 'rgba(120,128,140,.5)'; X.fillRect(0, 0, W, H); }
  ridge(1800, o.grey ? '#5a6a62' : '#6a8a9a', -40, 70, 0.0026, 5.3, .3);
  if (!o.grey) { setLayer(500); for (let i = 0; i < 16; i++) { const x = -260 + i * 30, h = 14 + rnd(i) * 12; rect(x, -h, 20, h); fillInk(col(['#c8a884', '#b89474', '#a88a6a'][i % 3]), 2, PLUM); X.beginPath(); X.moveTo(x - 1, -h); X.lineTo(x + 10, -h - 8); X.lineTo(x + 21, -h); X.closePath(); fillInk(col('#8a4a3a'), 2, PLUM); } }
  lawn(480, o.grey ? '#4a5e6a' : '#3f6f8f');
  const sk = o.sink || 0, ships = o.grey ? [[-60, 240, 2.4], [40, 260, 2.6], [-15, 180, 2.0], [70, 160, 2.2], [-50, 120, 1.7], [18, 95, 1.5]] : [[-34, 160, 2.2], [32, 120, 1.8], [-4, 70, 1.25]];
  ships.forEach(([x, z, s], i) => { const kk = clamp(sk * 1.6 - i * .12, 0, 1); warship(x, z, s, { flag: !o.grey, tilt: kk * (i % 2 ? .3 : -.25), sink: kk * .55, cover: o.grey ? '#4a5e6a' : '#3f6f8f', flip: i % 2 ? -1 : 1, nosmoke: o.grey }); if (kk > 0 && kk < 1) bubbles(x, 0, z - 1, 12, 20 * s / 2, 1.5); });
  if (o.big !== undefined) { const kb = clamp(o.big, 0, 1); warship(0, 30, 1.5, { tilt: kb * .32, sink: kb * .75, cover: '#4a5e6a', nosmoke: 1 }); if (kb > 0 && kb < .95) bubbles(0, 0, 29, 30, 24, 1.8); }
  waves(60, o.grey ? '#8a9aa8' : '#8ab8d8', 18, 40); waves(20, o.grey ? '#8a9aa8' : '#8ab8d8', 14, 20); quay(4); }
function office(o = {}) { parlor({ wall: o.wall || '#6a7a5a', wall2: o.wall2 || '#5a6a4a' }); shelf(-2.6, -2.2, 8, 2.4);
  for (let i = 0; i < 7; i++) { setLayer(7.98, 0); rect(-3.6 + i * .3, -2.75, .24, .55); X.fillStyle = col(['#8a2a3a', '#2a4a7a', '#3a6a3a', '#7a5a2a'][i % 4]); X.fill(); ink(2, PLUM); }
  deskT(.2, -1.0, 2.2); for (let i = 0; i < 4; i++) bigBottle(-.4 + i * .3, -1.07, -1.0, .45, 1, !!o.band); }
function salon() { parlor({ wall: '#8a3a3a', wall2: '#7a2e30' }); setLayer(8, 0); rect(-40, -4.6, 80, .2); X.fillStyle = col('#e8b830'); X.fill(); chandelier(0, -3.6, 1.5, 1); table(0, 1.5, 2.4, '#5a3a2a'); bigBottle(-.4, -.95, 1.5, .55); bigBottle(.4, -.95, 1.5, .55); }
function bundestag() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#c8ccd4'); X.fillRect(0, 0, W, H); setLayer(16, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#dfe2e8'); X.fill();
  for (let i = 0; i < 14; i++) { rect(-14 + i * 2.2, -16, .8, 16); X.fillStyle = col('#c4c8d2'); X.fill(); } lawn(16, '#7a8aa0', -60, 60, 0); seats(7); lawn(2, '#4a5a7a', -60, 60, 0); lectern(1.6, -1.2); }
function surface(o = {}) { sky(); ridge(1800, '#3a4a6a', -20, 40, 0.0026, 5.3, .3); lawn(600, '#2a5a7a'); waves(120, '#8ab0d0', 18, 60); waves(30, '#9ac0e0', 16, 24); waves(8, '#aad0f0', 14, 10);
  setLayer(-2.4, 0); rect(-3.2, -.05, 2.9, .16); fillInk(col('#7a5a3a'), 2.4, PLUM); for (const px of [-2.9, -1.6, -.45]) { rect(px - .07, .1, .14, 1.2); X.fillStyle = col('#5a3a22'); X.fill(); } }

function farWorld(o = {}) {
  const w = o.w || 'party';
  if (w === 'party') return party(o); if (w === 'sea') return seabed(o); if (w === 'harbor') return harbor(o); if (w === 'office') return office(o);
  if (w === 'salon') return salon(); if (w === 'bundestag') return bundestag(); if (w === 'surface') return surface(o);
  party(o);
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bt = B('tax'), bf = B('fleet'), bk = B('war'), bs = B('sink'), bst = B('stays'), btd = B('today'), bn = B('now'), bp = B('payoff');
  const tSekt = w('Sekt'), tSilv = w('Silvester'), tKriegs = w('Kriegsschiffe'), tMeer = w('Meeresgrund'),
    tWeisst = w('Weißt'), tDeutsch = w('Deutschland'), t1902 = w('1902'), tKaiser = w('Kaiser'), tRiesig = w('riesige'), tUndW = w('Schlachtschiffe', bw.s), tSchlacht = w('Schlachtschiffe'), tUnsum = w('Unsummen'),
    tAlso = w('Also'), tFindet = w('findet'), tSektglas = w('Sektglas'), tSektT = w('Sekt', bt.s), tReichen = w('Reichen'), tAb = w('Ab'), tFlasche = w('Flasche', bt.s), tSteuerT = w('Steuer', bt.s),
    tFlotteF = w('Flotte', bf.s), tMitbez = w('mitbezahlen'), tDochF = w('Doch', bf.s), tWinzig = w('winzigen'),
    t1914 = w('1914'), tWelt = w('Weltkrieg'), tDieK = w('Die', bk.s), tHafen = w('Hafen'), tNach = w('Nach', bk.s), tSchott = w('Schottland'), tScapa = w('Scapa'),
    tAm = w('Am'), t1919 = w('1919'), tMatrosen = w('Matrosen'), tVentile = w('Ventile'), t52 = w('52'), tVersink = w('versinken'),
    tWeg = w('weg'), tDieS = w('Die', bst.s + 1), tBleibt = w('bleibt'), t1933 = w('1933'), tAbge = w('abgeschafft'), tDochS = w('Doch', bst.s), t1939 = w('1939'), tKriegsz = w('Kriegszuschlag'),
    tKrieg = w('Krieg', btd.s), tBleibtT = w('Bleibt'), t1952 = w('1952'), tGesetz = w('Gesetz'), tHeute = w('Heute'), tEuro = w('Euro', btd.s), tCent = w('Cent'), tDasT = w('Zusammen'), t300 = w('300'), tJahr = w('Jahr', btd.s),
    tRegierung = w('Regierung'), t20 = w('20'), tErh = w('erhöhen'), tDerB = w('Der', bn.s), tBundestag = w('Bundestag'), tGestr = w('gestrichen'),
    tMeerP = w('Meeresgrund', bp.s), tIhre = w('Ihre'), tSchwimmt = w('schwimmt'), tOben = w('oben'), tProst = w('Prost'), tNeujahr = w('Neujahr');
  KICKS = [{ t: tSekt, a: 7 }, { t: tKriegs, a: 13 }, { t: tMeer, a: 9 }, { t: t1902, a: 8 }, { t: tRiesig, a: 9 }, { t: tUnsum, a: 10 }, { t: tSektglas, a: 10 }, { t: tReichen, a: 7 }, { t: tSteuerT, a: 11 },
    { t: tMitbez, a: 7 }, { t: tWinzig, a: 10 }, { t: t1914, a: 10 }, { t: tHafen, a: 8 }, { t: tScapa, a: 9 }, { t: t1919, a: 8 }, { t: tVentile, a: 10 }, { t: t52, a: 12 }, { t: tVersink, a: 14 },
    { t: tWeg, a: 9 }, { t: tBleibt, a: 12 }, { t: tAbge, a: 9 }, { t: t1939, a: 10 }, { t: tKriegsz, a: 10 }, { t: tBleibtT, a: 9 }, { t: t1952, a: 8 }, { t: tCent, a: 9 }, { t: t300, a: 11 },
    { t: t20, a: 10 }, { t: tGestr, a: 13 }, { t: tMeerP, a: 8 }, { t: tOben, a: 12 }, { t: tProst, a: 10 }];
  TREMORS = [{ a: tKriegs - .1, b: tKriegs + .8, amp: 1.6 }, { a: tUnsum - .1, b: tUnsum + .6, amp: 1.2 }, { a: t1914 - .1, b: t1914 + .7, amp: 1.6 }, { a: tVentile - .1, b: tVersink + 1.2, amp: 2.8 }, { a: t1939 - .1, b: t1939 + .7, amp: 1.4 }, { a: tGestr - .1, b: tGestr + .5, amp: 1.2 }];
  DANGER = [tKriegs, tVersink];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const NIGHTL = () => ({ gold: .2, night: .55 }), DAY = () => ({ gold: .12 }), GREY = () => ({ gold: 0, night: .25 }), ROOM = () => ({ gold: .45, night: .2 }), SEA = () => ({ gold: 0, night: .15 }), HALL = () => ({ gold: .05 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.6 }, o)); person(p); return p; };
  const couple = (o = {}) => { P(er, { x: -1.05, face: 1, pose: o.p1 || 'hold', item: o.i1 === undefined ? 'glass' : o.i1, expr: o.e1 || 'grin' }); P(sie, { x: 1.05, face: -1, pose: o.p2 || 'hold', item: o.i2 === undefined ? 'glass' : o.i2, expr: o.e2 || 'grin' }); };
  const diver = (t, o = {}) => P(taucher, Object.assign({ x: -1.1, face: 1, pose: 'point', expr: 'grin', jump: -.05 - Math.sin(t * 1.6) * .04 }, o));
  SHOTS = [
    // H1 Sekt an Silvester
    { s: 0, e: tKriegs - .05, light: NIGHTL, cam: C(0, tKriegs, -10.3, -9.6, -2), fx: () => { sparkle(0, -2.2, -2.3, tSekt, .5, 7); },
      draw: t => { bgPass({ w: 'party' }); couple({ p1: t > tSekt ? 'cheer' : 'hold', i1: t > tSekt ? null : 'glass' }); bigGlass(.05, -2.75, -2.3, 1.0, gk(tSekt - .1)); L1(.05, 'SEKT AN SILVESTER?', .5); } },
    // H2 bezahlt Kriegsschiffe am Meeresgrund
    { s: tKriegs - .05, e: bw.s, light: SEA, cam: C(tKriegs, bw.s, -9.9, -9.4, 2), fx: () => { flash(tKriegs, .5, '255,255,255'); bubbles(-1.05, -1.9, -2.5, 6, .3, 1.2); },
      draw: t => { bgPass({ w: 'sea' }); diver(t, { pose: t > tMeer ? 'shock' : 'point', expr: t > tMeer ? 'shock' : 'grin' }); bigBottle(1.0, -1.0 + Math.sin(t * 1.4) * .05, -2.5, 1.1, gk(tKriegs - .1), true, .35);
        L1(tKriegs - .05, 'STEUER FÜR KRIEGSSCHIFFE', .42); L2(t, tMeer - .1, 'AUF DEM MEERESGRUND!', .46, '#8ad8ff'); } },
    // W1 Weißt du warum?
    { s: bw.s, e: tDeutsch - .05, light: NIGHTL, cam: C(bw.s, tDeutsch, -10.0, -9.5, -2), fx: () => { qmarks(0, -2.85, -2.4, tWeisst + .1, 3, .42); },
      draw: t => { bgPass({ w: 'party' }); couple({ p1: 'shock', p2: 'shock', i1: null, i2: null, e1: 'shock', e2: 'shock' }); L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Deutschland 1902: riesige Flotte
    { s: tDeutsch - .05, e: tUndW - .05, light: DAY, cam: C(tDeutsch, tUndW, -10.3, -9.6, 2), fx: () => { sparkle(.6, -2.8, -2.3, tRiesig, .5, 7); },
      draw: t => { bgPass({ w: 'harbor' }); bigCal(.6, -2.85, -2.3, .8, '1902', 'DEUTSCHLAND', gk(t1902 - .1)); P(admiral, { x: -.95, face: 1, pose: t > tRiesig ? 'cheer' : 'hold', item: t > tRiesig ? null : 'plan' });
        L1(tDeutsch - .05, 'DER KAISER WILL', .52); L2(t, tRiesig - .1, 'EINE RIESIGE FLOTTE', .48, '#ffe14d'); } },
    // W3 Schlachtschiffe kosten Unsummen
    { s: tUndW - .05, e: bt.s, light: DAY, cam: C(tUndW, bt.s, -10.0, -9.5, -2), fx: () => { if (T > tUnsum - .1) { for (let i = 0; i < 9; i++) { const u = ((T - tUnsum) * .9 + i / 9) % 1; coin(.4 + Math.sin(i * 2.1) * (.3 + u * 1.2), -2.2 - u * 2.2, -2.3, .12, 1 - u * .3); } } },
      draw: t => { bgPass({ w: 'harbor' }); P(admiral, { x: -1.0, face: 1, pose: t > tUnsum ? 'shock' : 'point', expr: t > tUnsum ? 'shock' : 'grin' }); P(matrose, { x: 1.05, face: -1, pose: 'idle', expr: t > tUnsum ? 'worried' : 'grin' });
        if (t > tUnsum) sweat(-.85, -1.8, -2.65, tUnsum); L1(tUndW - .05, 'SCHLACHTSCHIFFE', .54); L2(t, tUnsum - .1, 'KOSTEN UNSUMMEN!', .52, '#ff9a4a'); } },
    // T1 Das Reich sucht Geld
    { s: bt.s, e: tFindet - .05, light: ROOM, cam: C(bt.s, tFindet, -10.1, -9.5, 2), fx: () => { qmarks(.3, -2.9, -2.4, tAlso + .3, 3, .38); },
      draw: t => { bgPass({ w: 'office' }); P(beamt, { x: -.9, face: 1, pose: 'shock', expr: 'worried' }); P(beamt, { x: 1.0, face: -1, pose: 'idle', expr: 'worried', seed: 64, must: null, c: '#3a4a3e' });
        L1(bt.s, 'DAS REICH SUCHT', .54); L2(t, w('Geld', bt.s) - .1, 'NEUES GELD', .6, '#ffe14d'); } },
    // T2 im Sektglas
    { s: tFindet - .05, e: tSektT - .05, light: ROOM, cam: C(tFindet, tSektT, -10.0, -9.5, -2), fx: () => { sparkle(.45, -2.7, -2.3, tSektglas, .6, 8); },
      draw: t => { bgPass({ w: 'office' }); bigGlass(.45, -2.65, -2.3, 1.15, gk(tSektglas - .25)); P(beamt, { x: -1.0, face: 1, pose: t > tSektglas ? 'point' : 'idle', expr: 'grin' });
        L1(tFindet - .05, 'UND FINDET ES…', .54); L2(t, tSektglas - .1, 'IM SEKTGLAS!', .64, '#ffe14d'); } },
    // T3 Sekt trinken die Reichen
    { s: tSektT - .05, e: tAb - .05, light: () => ({ gold: .55, night: .15 }), cam: C(tSektT, tAb, -10.1, -9.5, 2), fx: () => { sparkle(0, -2.3, -2.3, tReichen, .45, 7); },
      draw: t => { bgPass({ w: 'salon' }); P(herr, { x: -1.0, face: 1, pose: t > tReichen ? 'cheer' : 'hold', item: t > tReichen ? null : 'glass' }); P(dameR, { x: 1.0, face: -1, pose: 'hold', item: 'glass' });
        L1(tSektT - .05, 'SEKT TRINKEN DAMALS', .48); L2(t, tReichen - .1, 'VOR ALLEM DIE REICHEN', .46, '#ffe14d'); } },
    // T4 Ab 1902: Steuer auf jede Flasche
    { s: tAb - .05, e: bf.s, light: ROOM, cam: C(tAb, bf.s, -10.0, -9.5, -2), fx: () => { if (T > tSteuerT - .1 && T < tSteuerT + .25) flash(tSteuerT - .1, .3, '255,80,80'); },
      draw: t => { bgPass({ w: 'office', band: t > tSteuerT }); bigBottle(.55, -2.55, -2.3, 1.7, gk(tAb - .1), false); banderole(.55, -2.95, -2.25, .8, clamp((t - tSteuerT + .1) / .3, 0, 1));
        P(beamt, { x: -1.0, face: 1, pose: t > tSteuerT ? 'point' : 'hold', item: 'stamp', expr: 'grin' }); L1(tAb - .05, 'AB 1902:', .6); L2(t, tSteuerT - .1, 'STEUER AUF JEDE FLASCHE', .4, '#ff9a4a'); } },
    // F1 Geld für die Flotte
    { s: bf.s, e: tDochF - .05, light: DAY, cam: C(bf.s, tDochF, -10.2, -9.6, 2), fx: () => { arrowTo(-.4, -2.7, .9, -2.7, -2.3, clamp((T - tFlotteF) / .6, 0, 1)); },
      draw: t => { bgPass({ w: 'harbor' }); bigBottle(-.8, -2.7, -2.3, 1.0, gk(bf.s), true); coinRain(tMitbez - .3, -2.3, 18, .9, 1.4); P(admiral, { x: -1.1, face: 1, pose: t > tMitbez ? 'cheer' : 'idle', expr: 'grin' });
        P(matrose, { x: 1.15, face: -1, pose: t > tMitbez ? 'cheer' : 'idle', expr: 'grin' }); L1(bf.s, 'SEKTGELD', .62); L2(t, tFlotteF - .1, 'FÜR DIE FLOTTE', .58, '#ffe14d'); } },
    // F2 winziger Bruchteil
    { s: tDochF - .05, e: bk.s, light: DAY, cam: C(tDochF, bk.s, -10.0, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'harbor' }); pie(.55, -2.8, -2.3, .95, gk(tDochF), t > tWinzig ? .012 : .25 - .238 * clamp((t - tDochF) / (tWinzig - tDochF), 0, 1)); P(admiral, { x: -1.0, face: 1, pose: t > tWinzig ? 'shock' : 'point', expr: t > tWinzig ? 'shock' : 'grin' });
        L1(tDochF - .05, 'ES REICHT NUR FÜR', .5); L2(t, tWinzig - .1, 'EINEN WINZIGEN BRUCHTEIL', .4, '#ff9a4a'); } },
    // K1 1914 Weltkrieg
    { s: bk.s, e: tDieK - .05, light: GREY, cam: C(bk.s, tDieK, -10.2, -9.5, 2), fx: () => { flash(t1914, .35, '255,200,150'); },
      draw: t => { bgPass({ w: 'harbor', grey: 0 }); bigCal(.55, -2.85, -2.3, .8, '1914', 'KRIEG', gk(t1914 - .1), '#5a5a6a'); P(matrose, { x: -1.0, face: 1, pose: t > t1914 ? 'shock' : 'idle', expr: t > t1914 ? 'shock' : 'grin' });
        L1(bk.s, '1914 BEGINNT DER', .52); L2(t, tWelt - .2, 'ERSTE WELTKRIEG', .54, '#ff5a4a'); } },
    // K2 Flotte meist im Hafen
    { s: tDieK - .05, e: tNach - .05, light: GREY, cam: C(tDieK, tNach, -10.0, -9.5, -2), fx: () => { if (T > tHafen) { setLayer(-2.3, 0); X.font = '800 .32px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.strokeStyle = PLUM; X.lineWidth = .05; for (let i = 0; i < 3; i++) { const u = ((T - tHafen) * .6 + i / 3) % 1; X.globalAlpha = 1 - u; X.strokeText('z', 1.3 + u * .5 + i * .1, -2.1 - u * .9); X.fillText('z', 1.3 + u * .5 + i * .1, -2.1 - u * .9); } X.globalAlpha = 1; X.textAlign = 'left'; } },
      draw: t => { bgPass({ w: 'harbor' }); P(matrose, { x: -1.0, face: 1, pose: 'idle', expr: 'neutral' }); P(matrose, { x: 1.05, face: -1, pose: 'idle', expr: 'neutral', seed: 72, c: '#2a3a62' });
        L1(tDieK - .05, 'DIE GROSSE FLOTTE', .52); L2(t, tHafen - .25, 'MEIST IM HAFEN', .58, '#ffe14d'); } },
    // K3 Scapa Flow
    { s: tNach - .05, e: bs.s, light: GREY, cam: C(tNach, bs.s, -10.2, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'harbor', grey: 1 }); P(matrose, { x: -1.0, face: 1, pose: 'idle', expr: 'worried' }); P(matrose, { x: 1.05, face: -1, pose: 'idle', expr: 'worried', seed: 72, c: '#2a3a62' });
        L1(tNach - .05, 'NACH DER NIEDERLAGE', .48); L2(t, tSchott - .1, 'FESTGEHALTEN: SCAPA FLOW', .4, '#8ad8ff'); } },
    // S1 21. Juni 1919 – Ventile auf
    { s: bs.s, e: t52 - .05, light: GREY, cam: C(bs.s, t52, -10.0, -9.5, -2), fx: () => {},
      draw: t => { bgPass({ w: 'harbor', grey: 1, sink: clamp((t - tVentile) / 6, 0, .15) }); bigCal(.55, -2.85, -2.3, .8, '1919', '21. JUNI', gk(tAm - .1), '#3a4a6a'); P(matrose, { x: -1.0, face: 1, pose: t > tVentile - .3 ? 'hold2' : 'idle', item: t > tVentile - .3 ? 'wheel' : null, expr: 'grin' });
        L1(bs.s, '21. JUNI 1919', .56); L2(t, tVentile - .1, 'VENTILE AUF!', .64, '#ff5a4a'); } },
    // S2 52 Schiffe versinken
    { s: t52 - .05, e: bst.s, light: () => ({ gold: .0, night: .35 }), cam: C(t52, bst.s, -10.3, -9.6, 2), fx: () => { flash(tVersink, .3, '200,220,255'); },
      draw: t => { bgPass({ w: 'harbor', grey: 1, sink: .15 + clamp((t - t52 + .3) / 2.6, 0, .85), big: (t - t52 + .2) / 3.0 }); P(matrose, { x: -1.05, face: 1, pose: 'shock', expr: 'shock' }); P(matrose, { x: 1.05, face: -1, pose: 'shock', expr: 'shock', seed: 72, c: '#2a3a62' });
        L1(t52 - .05, '52 SCHIFFE', .62); L2(t, tVersink - .1, 'VERSINKEN!', .7, '#8ad8ff'); } },
    // St1 Die Flotte ist weg
    { s: bst.s, e: tDieS - .05, light: SEA, cam: C(bst.s, tDieS, -10.0, -9.5, -2), fx: () => { bubbles(-1.1, -1.9, -2.5, 6, .3, 1.2); },
      draw: t => { bgPass({ w: 'sea' }); diver(t, { pose: 'point' }); L1(bst.s, 'DIE FLOTTE', .62); L2(t, tWeg - .1, 'IST WEG.', .7, '#8ad8ff'); } },
    // St2 Die Steuer bleibt
    { s: tDieS - .05, e: t1933 - .05, light: ROOM, cam: C(tDieS, t1933, -10.1, -9.5, 2), fx: () => { sparkle(.55, -2.6, -2.3, tBleibt, .55, 8); },
      draw: t => { bgPass({ w: 'office', band: 1 }); bigBottle(.55, -2.55, -2.3, 1.6, 1, false); banderole(.55, -2.93, -2.25, .75, 1); P(beamt, { x: -1.0, face: 1, pose: t > tBleibt ? 'cheer' : 'idle', expr: 'grin' });
        L1(tDieS - .05, 'DIE STEUER', .62); L2(t, tBleibt - .1, 'BLEIBT!', .74, '#ffe14d'); } },
    // St3 1933 abgeschafft
    { s: t1933 - .05, e: tDochS - .05, light: ROOM, cam: C(t1933, tDochS, -10.0, -9.5, -2), fx: () => { if (T > tAbge) cross(.55, -2.85, -2.2, .45, clamp((T - tAbge) / .4, 0, 1)); },
      draw: t => { bgPass({ w: 'office' }); bigCal(.55, -2.85, -2.3, .8, '1933', 'STEUER', gk(t1933 - .1), '#5a6a4a'); P(beamt, { x: -1.0, face: 1, pose: t > tAbge ? 'shock' : 'idle', expr: t > tAbge ? 'shock' : 'neutral' });
        L1(t1933 - .05, '1933:', .7); L2(t, tAbge - .1, 'ABGESCHAFFT', .62, '#8ad8ff'); } },
    // St4 1939 Kriegszuschlag
    { s: tDochS - .05, e: btd.s, light: () => ({ gold: .1, night: .45 }), cam: C(tDochS, btd.s, -10.2, -9.6, 2), fx: () => { flash(t1939, .35, '255,90,90'); },
      draw: t => { bgPass({ w: 'office', band: 1 }); bigCal(.55, -2.85, -2.3, .8, '1939', 'ZURÜCK', gk(t1939 - .1), '#a8282e'); P(beamt, { x: -1.0, face: 1, pose: 'hold', item: 'stamp', expr: t > t1939 ? 'grin' : 'neutral' });
        L1(tDochS - .05, 'DOCH 1939 KEHRT SIE ZURÜCK', .4); L2(t, tKriegsz - .1, 'ALS KRIEGSZUSCHLAG', .46, '#ff5a4a'); } },
    // D1 Und nach dem Krieg?
    { s: btd.s, e: t1952 - .05, light: DAY, cam: C(btd.s, t1952, -10.0, -9.5, -2), fx: () => { qmarks(0, -2.9, -2.4, btd.s + .3, 3, .4); },
      draw: t => { bgPass({ w: 'office', wall: '#8a8a7a', wall2: '#7a7a6a', band: 1 }); P(beamt, { x: -1.0, face: 1, pose: t > tBleibtT ? 'cheer' : 'idle', expr: 'grin', c: '#4a5a6a', hat: 'hair' }); P(beamt, { x: 1.0, face: -1, pose: t > tBleibtT ? 'shock' : 'idle', expr: t > tBleibtT ? 'shock' : 'neutral', hat: 'hair', must: null, c: '#6a5a4a', seed: 66 });
        L1(btd.s, 'NACH DEM KRIEG?', .54); L2(t, tBleibtT - .1, 'BLEIBT SIE EINFACH', .5, '#ffe14d'); } },
    // D2 1952 neues Gesetz
    { s: t1952 - .05, e: tHeute - .05, light: DAY, cam: C(t1952, tHeute, -10.1, -9.5, 2), fx: () => { sparkle(.55, -2.7, -2.3, tGesetz, .5, 7); },
      draw: t => { bgPass({ w: 'office', wall: '#8a8a7a', wall2: '#7a7a6a', band: 1 }); book(.55, -2.7, -2.3, 1.0, gk(t1952 - .1), 'SCHAUMWEIN-|STEUER-|GESETZ|1952'); P(beamt, { x: -1.0, face: 1, pose: 'point', expr: 'grin', c: '#4a5a6a', hat: 'hair' });
        L1(t1952 - .05, 'SEIT 1952', .62); L2(t, tGesetz - .2, 'NEUES GESETZ', .6, '#ffe14d'); } },
    // D3 Heute 1,02 € pro Flasche
    { s: tHeute - .05, e: tDasT - .05, light: NIGHTL, cam: C(tHeute, tDasT, -10.0, -9.5, -2), fx: () => { sparkle(.55, -2.75, -2.3, tCent, .5, 7); },
      draw: t => { bgPass({ w: 'party' }); bigBottle(.0, -2.6, -2.3, 1.5, gk(tHeute - .1), true); banderole(.0, -3.15, -2.25, .75, clamp((t - tEuro + .1) / .3, 0, 1), '1,02 €');
        couple({ p1: 'point', i1: null, e2: t > tCent ? 'shock' : 'grin', p2: 'hold' }); L1(tHeute - .05, 'HEUTE: PRO FLASCHE', .5); L2(t, tCent - .1, '1,02 € STEUER', .62, '#ffe14d'); } },
    // D4 300 Mio. € im Jahr
    { s: tDasT - .05, e: bn.s, light: NIGHTL, cam: C(tDasT, bn.s, -10.2, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'party' }); coinRain(t300 - .4, -2.3, 30, 0, 1.6); couple({ p1: t > t300 ? 'shock' : 'hold', p2: t > t300 ? 'shock' : 'hold', i1: t > t300 ? null : 'glass', i2: t > t300 ? null : 'glass', e1: t > t300 ? 'shock' : 'grin', e2: t > t300 ? 'shock' : 'grin' });
        L1(tDasT - .05, 'ÜBER 300 MIO. €', .56); L2(t, tJahr - .2, 'JEDES JAHR!', .66, '#ffe14d'); } },
    // N1 Regierung: +20 %
    { s: bn.s, e: tDerB - .05, light: HALL, cam: C(bn.s, tDerB, -10.1, -9.5, -2), fx: () => { sparkle(.55, -2.8, -2.3, t20, .5, 7); },
      draw: t => { bgPass({ w: 'bundestag' }); chartUp(.55, -2.8, -2.3, .85, gk(tRegierung - .1)); P(politiker, { x: -1.0, face: 1, pose: t > t20 ? 'cheer' : 'point', expr: 'grin' });
        L1(bn.s, '2026 WILL DIE REGIERUNG', .44); L2(t, t20 - .1, '+20 % SEKTSTEUER', .52, '#ff9a4a'); } },
    // N2 Bundestag streicht
    { s: tDerB - .05, e: bp.s, light: HALL, cam: C(tDerB, bp.s, -10.0, -9.5, 2), fx: () => { if (T > tGestr) cross(.55, -2.8, -2.2, .5, clamp((T - tGestr) / .4, 0, 1)); },
      draw: t => { bgPass({ w: 'bundestag' }); chartUp(.55, -2.8, -2.3, .85, 1); P(politiker, { x: -1.0, face: 1, pose: t > tGestr ? 'shock' : 'idle', expr: t > tGestr ? 'shock' : 'grin' });
        L1(tDerB - .05, 'DER BUNDESTAG', .58); L2(t, tGestr - .1, 'GESTRICHEN!', .7, '#ff5a4a'); } },
    // P1 Schiffe am Meeresgrund
    { s: bp.s, e: tIhre - .05, light: SEA, cam: C(bp.s, tIhre, -10.2, -9.5, -2), fx: () => { bubbles(-1.1, -1.9, -2.5, 6, .3, 1.2); },
      draw: t => { bgPass({ w: 'sea' }); diver(t, { pose: 'point' }); L1(bp.s, 'DIE SCHLACHTSCHIFFE:', .5); L2(t, tMeerP - .1, 'AUF DEM MEERESGRUND', .48, '#8ad8ff'); } },
    // P2 Steuer schwimmt oben
    { s: tIhre - .05, e: tProst - .05, light: () => ({ gold: .5, night: .2 }), cam: C(tIhre, tProst, -10.0, -9.5, 2), fx: () => { sparkle(1.5, -1.0, 1.5, tOben, .5, 8); },
      draw: t => { bgPass({ w: 'surface' }); bigBottle(1.5, -.5 + Math.sin(t * 2) * .05, 1.5, 1.5, 1, false, Math.sin(t * 1.5) * .15); banderole(1.5, -.98 + Math.sin(t * 2) * .05, 1.45, .62, 1);
        setLayer(1.5, 0); ell(1.5, .05, .65, .07); X.strokeStyle = 'rgba(230,240,255,.8)'; X.lineWidth = .02; X.stroke();
        P(matrose, { x: -1.1, face: 1, pose: t > tOben ? 'shock' : 'point', expr: t > tOben ? 'shock' : 'grin' }); L1(tIhre - .05, 'DIE STEUER', .62); L2(t, tSchwimmt - .1, 'SCHWIMMT OBEN!', .64, '#ffe14d'); } },
    // P3 Prost Neujahr
    { s: tProst - .05, e: 9999, light: NIGHTL, cam: C(tProst, tProst + 3.5, -9.9, -9.4, 2), fx: () => { fireworks(tProst, 5, .3); },
      draw: t => { bgPass({ w: 'party' }); couple({ p1: 'cheer', p2: 'cheer', i1: 'glass', i2: 'glass' }); bigGlass(-.25, -2.75, -2.3, .8, gk(tProst - .1)); bigGlass(.25, -2.75, -2.3, .8, gk(tProst));
        L1(tProst - .05, 'ALSO DANN:', .6); L2(t, tProst - .1, 'PROST NEUJAHR!', .66, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}

build();
window.render = render;
