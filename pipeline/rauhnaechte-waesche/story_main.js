// Rauhnächte: keine Wäsche aufhängen. Generische Bauernfamilie, Geisterheer (Wilde Jagd, Anführer mit Schlapphut = Sagengestalt),
// Räuchern, Mond/Sonne-Lücke, Lostage, moderne Rauhnacht-Fans, Pointe mit Wäscheberg. Keine realen Personen, keine Marken/Logos.
// ---------- Figuren ----------
const bauer2 = o => Object.assign({ c: '#6a4a3a', hat: 'wool', must: '#5a3a26', belt: '#3a2a1e', shoe: '#2a1e18', seed: 501, h: 1.8, expr: 'grin' }, o);
const baeuerin = o => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 503, h: 1.66, expr: 'grin' }, o);
const bub = o => Object.assign({ c: '#c84a3a', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 505, h: 1.2, kid: true, expr: 'grin' }, o);
const oma = o => Object.assign({ c: '#5a4a6a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 507, h: 1.58, expr: 'grin' }, o);
const fan = o => Object.assign({ c: '#c89ad8', hat: 'bun', belt: null, shoe: '#2a2230', seed: 509, h: 1.68, expr: 'grin' }, o);
const typ = o => Object.assign({ c: '#3a7ab0', hat: 'hair', belt: null, shoe: '#2a2230', seed: 511, h: 1.78, expr: 'grin' }, o);
const histo = o => Object.assign({ c: '#f2f2f4', hat: 'hair', must: '#d8d4dc', belt: null, shoe: '#2a2230', seed: 513, h: 1.76, expr: 'neutral' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
const MONTHS = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
// Wäscheleine mit Laken; sheets: [{x, w, a (0..1 sichtbar), lift (0..1 weggezogen)}]
function clothesline(x0, x1, z, sheets = [], wind = 1) {
  setLayer(z, 0);
  for (const x of [x0, x1]) { rect(x - .06, -2.5, .12, 2.5); X.fillStyle = col('#6a4a2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  const ry = x => -2.35 + .18 * (1 - Math.pow((2 * (x - x0) / (x1 - x0) - 1), 2));
  X.beginPath(); for (let i = 0; i <= 20; i++) { const x = lerp(x0, x1, i / 20); i ? X.lineTo(x, ry(x)) : X.moveTo(x, ry(x)); } X.strokeStyle = '#e8e0d0'; X.lineWidth = .025; X.stroke();
  for (const s of sheets) { if ((s.a ?? 1) <= 0) continue; const lift = s.lift || 0;
    X.save(); X.globalAlpha = s.a ?? 1; X.translate(lift * 2.2, -lift * 2.6); X.rotate(-lift * .5);
    const xa = s.x - s.w / 2, xb = s.x + s.w / 2, h = s.h || 1.0, ya = ry(xa), yb = ry(xb);
    X.beginPath(); X.moveTo(xa, ya);
    for (let i = 0; i <= 10; i++) { const x = lerp(xa, xb, i / 10); X.lineTo(x, ry(x)); }
    for (let i = 10; i >= 0; i--) { const u = i / 10, x = lerp(xa, xb, u) + Math.sin(T * 5 + u * 4) * .08 * wind, y = ry(lerp(xa, xb, u)) + h + Math.sin(T * 6 + u * 7 + s.x) * .07 * wind - u * .15 * wind; X.lineTo(x, y); }
    X.closePath(); X.fillStyle = s.c || '#f8f6f0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    for (const u of [.33, .66]) { X.beginPath(); X.moveTo(lerp(xa, xb, u), ry(lerp(xa, xb, u)) + .05); X.quadraticCurveTo(lerp(xa, xb, u) + Math.sin(T * 5) * .05, ry(lerp(xa, xb, u)) + h * .6, lerp(xa, xb, u) + .05, ry(lerp(xa, xb, u)) + h * .9); X.strokeStyle = 'rgba(160,150,170,.5)'; X.lineWidth = .02; X.stroke(); }
    for (const x of [xa + .05, xb - .05]) { rect(x - .03, ry(x) - .06, .06, .12); X.fillStyle = '#c8a060'; X.fill(); }
    X.restore(); }
}
// Geist mit Schweif
function spook(x, y, z, s, a = 1, tilt = 0) { if (a <= 0) return; setLayer(z, 0);
  for (let k = 1; k <= 5; k++) { ell(x - k * .16 * s, y - .25 * s + Math.sin(T * 5 + k) * .03, (.24 - k * .035) * s, (.18 - k * .025) * s); X.fillStyle = `rgba(230,236,255,${.35 * a * (1 - k / 6)})`; X.fill(); }
  X.save(); X.translate(x, y); X.rotate(tilt); X.translate(-x, -y); ghostSpirit(x, y, z, s, a); X.restore(); }
// Anführer der Wilden Jagd (Sagengestalt): großer Geist mit Schlapphut und Speer
function huntLeader(x, y, z, s, a = 1) { if (a <= 0) return; spook(x, y, z, s, a);
  setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y + Math.sin(T * 4 + x) * .06); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .03;
  ell(0, -.6, .46, .09); X.fillStyle = '#2a3050'; X.fill(); X.stroke(); X.beginPath(); X.ellipse(0, -.62, .22, .2, 0, PI, 2 * PI); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.36, .1); X.lineTo(.6, -1.05); X.strokeStyle = '#8a6a4a'; X.lineWidth = .045; X.stroke(); X.beginPath(); X.moveTo(.6, -1.05); X.lineTo(.55, -.88); X.lineTo(.67, -.9); X.closePath(); X.fillStyle = '#c8ccd8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  X.restore(); }
function hunt(z, n, y0, speed, s = .5, a = .9, dir = 1) {
  for (let i = 0; i < n; i++) { const span = 16, x = dir * ((((T * speed + i * span / n + rnd(i) * 1.2) % span) + span) % span - span / 2); const y = y0 + Math.sin(i * 1.7) * .55 + Math.sin(T * 2.3 + i) * .12;
    spook(x, y, z, s * (.8 + .4 * rnd(i + 3)), a, -.15 * dir); }
}
function stormClouds(a = .5) { X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 9; i++) { const x = ((rnd(i) * 1500 + T * (30 + i * 9)) % 1600) - 260, y = 120 + rnd(i * 3) * 520;
    for (let j = 0; j < 4; j++) { X.beginPath(); X.ellipse(x + j * 90, y + Math.sin(j * 2) * 30, 140, 70, 0, 0, 2 * PI); X.fillStyle = `rgba(28,26,52,${a * .55})`; X.fill(); } } }
function pan(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .7 * s, '255,140,60', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.moveTo(-.4, -.05); X.quadraticCurveTo(0, .32, .4, -.05); X.closePath(); X.fillStyle = '#5a5a66'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.38, -.04); X.lineTo(.85, -.22); X.lineWidth = .07; X.strokeStyle = '#3a2a22'; X.stroke();
  for (let i = 0; i < 5; i++) { ell(-.25 + i * .12, -.06, .07, .04); X.fillStyle = i % 2 ? '#ff7a2a' : '#ffc04a'; X.fill(); }
  for (let i = 0; i < 4; i++) { ell(-.2 + i * .14, -.12, .06, .025, .4); X.fillStyle = '#3a6a3a'; X.fill(); }
  X.restore(); }
function bigSmoke(x, y, z, s, a = .7) { setLayer(z, 0); for (let i = 0; i < 9; i++) { const u = ((T * .35 + i / 9) % 1); ell(x + Math.sin(u * 6 + i) * .5 * s, y - u * 2.6 * s, (.25 + u * .8) * s, (.2 + u * .55) * s); X.fillStyle = `rgba(200,196,210,${a * (1 - u) * .7})`; X.fill(); } }
function moonDisc(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '200,215,255', .45 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, r, r); X.fillStyle = '#f4f0d8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const [cx, cy, cr] of [[-.3, -.2, .18], [.25, .1, .14], [-.05, .35, .1]]) { ell(cx * r, cy * r, cr * r, cr * r); X.fillStyle = '#d8d2b4'; X.fill(); }
  for (const dx of [-.28, .28]) { ell(dx * r, -.05 * r, .06 * r, .1 * r); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(0, .15 * r, .25 * r, .2, PI - .2); X.lineWidth = .03; X.stroke(); X.restore(); }
function sunFace(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '255,210,90', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * .4);
  for (let i = 0; i < 12; i++) { X.save(); X.rotate(i * PI / 6); X.beginPath(); X.moveTo(-.12 * r, -1.05 * r); X.lineTo(0, -1.5 * r); X.lineTo(.12 * r, -1.05 * r); X.closePath(); X.fillStyle = '#ffb030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }
  X.rotate(-T * .4); ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const dx of [-.3, .3]) { ell(dx * r, -.1 * r, .07 * r, .11 * r); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); X.arc(0, .1 * r, .35 * r, .2, PI - .2); X.lineWidth = .035; X.stroke(); X.restore(); }
function yearBar(x, y, z, len, k, c, txt) { if (k <= 0) return; setLayer(z, 0); const L = len * k; rect(x, y - .14, L, .28); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  if (k > .6) { X.font = `800 ${fitSize(txt, .19, Math.max(.3, L - .1))}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, x + L / 2, y + .07); X.textAlign = 'left'; } }
function nightRow(x, y, z, n, k, s = .16) { setLayer(z, 0); for (let i = 0; i < n; i++) { const kk = clamp(k * n - i, 0, 1); if (kk <= 0) continue; const xx = x + (i - (n - 1) / 2) * s * 2.3;
  X.save(); X.translate(xx, y + Math.sin(T * 3 + i) * .03); X.scale(eob(kk), eob(kk)); ell(0, 0, s, s); X.fillStyle = '#1e2350'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); X.arc(.02, 0, s * .6, -PI * .6, PI * .6); X.arc(-.08 * s / .16, 0, s * .5, PI * .5, -PI * .5, true); X.closePath(); X.fillStyle = '#ffe9a0'; X.fill(); X.restore(); } }
function monthCard(x, y, z, s, txt, k = 1, sun = 0, c = '#2f5fb0') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * eob(k), s * eob(k)); X.rotate(Math.sin(x * 3) * .06);
  rect(-.4, -.46, .8, .92); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.4, -.46, .8, .26); X.fillStyle = c; X.fill(); X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText(txt, 0, -.27);
  if (sun) { for (let i = 0; i < 8; i++) { X.save(); X.translate(0, .12); X.rotate(i * PI / 4 + T); rect(-.025, -.27, .05, .09); X.fillStyle = '#ffb030'; X.fill(); X.restore(); } ell(0, .12, .16, .16); X.fillStyle = '#ffd84a'; X.fill(); X.stroke(); }
  else { ell(0, .12, .13, .13); X.fillStyle = '#ffe9a0'; X.fill(); X.stroke(); }
  X.restore(); X.textAlign = 'left'; }
function bookStack(x, z, n, s = 1) { setLayer(z, 0); const cs = ['#c8323a', '#2f6fd0', '#3a9a5a', '#e8b830', '#8a4ab0', '#e0703a'];
  for (let i = 0; i < n; i++) { const w = (.9 + rnd(i) * .3) * s, h = .16 * s, y = -(i + 1) * h; X.save(); X.translate(x + (rnd(i * 5) - .5) * .12 * s, y); X.rotate((rnd(i * 7) - .5) * .08);
    rect(-w / 2, 0, w, h); X.fillStyle = cs[i % 6]; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); rect(-w / 2 + .06, h * .35, w * .55, h * .25); X.fillStyle = 'rgba(255,240,200,.7)'; X.fill(); X.restore(); } }
function phoneR(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.05);
  X.beginPath(); X.roundRect(-.32, -.6, .64, 1.2, .1); X.fillStyle = '#22202a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.roundRect(-.27, -.52, .54, 1.04, .05); X.fillStyle = '#3a2a5a'; X.fill();
  rect(-.05, -.02, .1, .26); X.fillStyle = '#f4ead0'; X.fill(); X.beginPath(); X.moveTo(-.04, -.03); X.quadraticCurveTo(Math.sin(T * 12) * .03, -.2, .04, -.03); X.fillStyle = '#ffb030'; X.fill();
  for (let i = 0; i < 3; i++) { const u = ((T * .6 + i / 3) % 1); X.save(); X.translate(.12 + i * .03, .3 - u * .7); X.scale(.6, .6); X.globalAlpha = 1 - u; X.beginPath(); X.moveTo(0, .06); X.bezierCurveTo(-.12, -.04, -.04, -.14, 0, -.06); X.bezierCurveTo(.04, -.14, .12, -.04, 0, .06); X.fillStyle = '#ff5a7a'; X.fill(); X.restore(); }
  X.restore(); }
function cards(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  for (let i = -1; i <= 1; i++) { X.save(); X.rotate(i * .3); X.translate(0, -.3); rect(-.2, -.32, .4, .64); X.fillStyle = '#2a2a6a'; X.fill(); X.strokeStyle = '#e8c860'; X.lineWidth = .03; X.stroke(); star(0, 0, z, .08, 1); X.restore(); }
  X.restore(); }
function basket(x, z, s, over = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  const cs = ['#3a7ab0', '#e05a5a', '#f0c030', '#6aa84a', '#f4f0e8', '#8a5ab0'];
  for (let i = 0; i < 9 * over; i++) { ell((rnd(i) - .5) * .9, -.75 - rnd(i * 3) * .45 * over, .22, .14, rnd(i * 5) * 2); X.fillStyle = cs[i % 6]; X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-.55, -.8); X.lineTo(.55, -.8); X.lineTo(.45, 0); X.lineTo(-.45, 0); X.closePath(); X.fillStyle = '#b8884a'; X.fill(); X.stroke();
  for (let j = 1; j < 4; j++) { X.beginPath(); X.moveTo(-.55 + j * .025, -.8 + j * .2); X.lineTo(.55 - j * .025, -.8 + j * .2); X.strokeStyle = '#8a5a2a'; X.lineWidth = .025; X.stroke(); }
  X.restore(); }
function sofa(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.roundRect(-1.4, -1.25, 2.8, .7, .2); X.fillStyle = '#7a4a6a'; X.fill(); X.stroke(); X.beginPath(); X.roundRect(-1.5, -.65, 3.0, .5, .15); X.fillStyle = '#8a5a7a'; X.fill(); X.stroke();
  for (const dx of [-1.5, 1.2]) { X.beginPath(); X.roundRect(dx, -.95, .3, .8, .12); X.fillStyle = '#6a3a5a'; X.fill(); X.stroke(); } X.restore(); }
function door(x, z, s = 1, lit = 1) { setLayer(z); X.save(); rect(x - .6 * s, -2.1 * s, 1.2 * s, 2.1 * s); fillInk(col('#6a4228'), 2.4, PLUM); if (lit) { rect(x - .3 * s, -1.8 * s, .6 * s, .5 * s); X.fillStyle = '#ffd27a'; X.fill(); ink(2, PLUM); } X.restore(); }
// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'farm') { village(); setLayer(9); rect(-5, -4.2, 10, 4.2); fillInk(col('#c9b48a'), 2.6, PLUM); X.beginPath(); X.moveTo(-5.6, -4.2); X.lineTo(0, -7.4); X.lineTo(5.6, -4.2); X.closePath(); fillInk(col('#7a4a3a'), 2.6, PLUM);
    for (const wx of [-3, 3]) { rect(wx - .6, -3.2, 1.2, 1.1); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#5a6a8a'); X.fill(); ink(2, PLUM); }
    door(0, 9, 1.4, NIGHT > .3); setLayer(6, 0); for (let i = 0; i < 12; i++) { ell(-4 + i * .7, -.02, .5, .06); X.fillStyle = col('#eef2f8'); X.fill(); } return; }
  if (w === 'storm') { village(); return; }
  if (w === 'stube') { parlor({ wall: '#7a5a3e', wall2: '#6a4a32' }); windowAt(-2.4, -1.5, 8, 1.6, 2.0, '#141a40');
    setLayer(8, 0); rect(1.8, -3.1, 1.2, .08); X.fillStyle = col('#5a3a22'); X.fill(); for (let i = 0; i < 3; i++) { rect(1.95 + i * .35, -3.45, .2, .35); X.fillStyle = col(['#c8a868', '#3a6a3a', '#a86a3a'][i]); X.fill(); ink(1.6, PLUM); }
    return; }
  if (w === 'cosmos') { sky(); ridge(4200, '#2a3460', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#3a4878', -60, 60, 0.0026, 5.3, .3); lawn(600, '#cfd8e8');
    for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)); lawn(30, '#dde4ee', -60, 60); return; }
  if (w === 'modern') { modernRoom(); setLayer(8, 0); for (let i = 0; i < 10; i++) { ell(-3.8 + i * .85, -3.4 + Math.sin(i * 1.3) * .1, .06, .06); X.fillStyle = ['#ffd84a', '#ff9a6a', '#ffe9a0'][(i + Math.floor(T * 2)) % 3]; X.fill(); } return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bsh = B('sheet'), bsm = B('smoke'), bg = B('gap'), bl = B('los'), bt = B('today'), bp = B('payoff');
  const tRauh = w('Rauhnächte'), tUnd = w('Und'), tStreng = w('strenge'), tBlo = w('Bloß'), tKeine = w('keine'), tWae = w('Wäsche'),
    tWeis = w('Weißt'), tIn = w('In', bw.s), tZw = w('zwölf', bw.s), tRast = w('rast'), tWild = w('Wilde'), tEin = w('Ein', bw.s), tToten = w('Toten'), tDaem = w('Dämonen'), tWotan = w('Wotan'), tWer = w('Wer', bw.s), tDrin = w('drinnen'), tFenst = w('Fenster'),
    tFlat = w('Flatterte'), tLaken = w('Laken'), tGeist = w('Geist', bsh.s), tVerf = w('verfangen'), tSchl = w('Schlimmer'), tNimmt = w('nimmt'), tAls = w('Als', bsh.s), tLeich = w('Leichentuch'), tHaus = w('Haus', bsh.s),
    tAlso = w('Also', bsm.s), tLeer = w('leer'), tStatt = w('Stattdessen'), tRaeu = w('räucherten'), tWach = w('Wacholder'), tWeih = w('Weihrauch'), tViel = w('Vielleicht'), tName = w('Name'), tRauch = w('Rauchnächte'),
    tAber = w('Aber', bg.s), tGenau = w('genau'), tEine = w('Eine', bg.s), tMond = w('Mondmonate'), t354 = w('354'), tDas = w('Das', bg.s), tElf = w('elf', bg.s), tDiese = w('Diese', bg.s), tLuecke = w('Lücke'), tZwN = w('zwölf', tLuecke), tZwJ = w('zwischen', bg.s),
    tJede = w('jede', bl.s), tMonat = w('Monat', bl.s), tSchien = w('Schien'), tSonne = w('Sonne', bl.s), tGut = w('gut', bl.s),
    tHeute = w('Heute', bt.s), tRies = w('riesiges'), tCome = w('Comeback'), tSeit = w('Seit'), t2007 = w('2007'), t350 = w('350'), tSuch = w('Suchanfragen'), tVerz = w('verzehnfacht'), tDazu = w('Dazu', bt.s), tOrak = w('Orakelkarten'), tTik = w('TikTok'),
    tOb = w('Ob', bp.s), tGerm = w('Germanen'), tUns = w('unsicher'), tAberP = w('Aber', bp.s), tGar = w('garantiert'), tZwischenP = w('Zwischen', bp.s), tKeineP = w('keine', bp.s), tNur = w('Nur', bp.s), tGeistP = w('Geist', bp.s), tFaul = w('Faulheit');
  KICKS = [[tRauh, 8], [tStreng, 8], [tBlo, 12], [tWae, 14], [tWeis, 8], [tWild, 12], [tDaem, 10], [tWotan, 14], [tDrin, 8], [tFenst, 10], [tLaken, 8], [tVerf, 10], [tNimmt, 14], [tLeich, 16],
    [tLeer, 8], [tRaeu, 10], [tWeih, 8], [tRauch, 12], [tGenau, 8], [t354, 12], [tElf, 12], [tLuecke, 10], [tZwJ, 14], [tJede, 8], [tMonat, 10], [tSonne, 10], [tGut, 8],
    [tRies, 10], [tCome, 12], [t350, 10], [tVerz, 14], [tOrak, 8], [tTik, 8], [tUns, 10], [tGar, 10], [tKeineP, 12], [tGeistP, 8], [tFaul, 16]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tWild - .1, b: tWild + .8, amp: 1.5 }, { a: tWotan - .1, b: tWotan + .7, amp: 1.7 }, { a: tNimmt - .1, b: tNimmt + .6, amp: 1.5 }, { a: tLeich - .1, b: tLeich + .8, amp: 1.8 }, { a: tFaul - .1, b: tFaul + .7, amp: 1.5 }];
  DANGER = [tKeine, tWotan, tLeich];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), ROOM = () => ({ gold: .5, night: .3 }), DARK = () => ({ gold: .1, night: .9 }), DAY = () => ({ gold: .25 }), WARM = () => ({ gold: .55, night: .2 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const SH = (xs, lift = []) => xs.map((x, i) => ({ x, w: .95, lift: lift[i] || 0 }));
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { snowfall(120); sparkle(0, -3.1, -2.3, tRauh, .5, 8); },
      draw: t => { bgPass({ w: 'farm' }); P(bauer2, { x: -1.1, face: 1, pose: 'point' }); P(baeuerin, { x: 1.1, face: -1, pose: 'hold' }); P(bub, { x: .1, z: -2.75, face: 1, pose: 'cheer', jump: hop(t) });
        nightRow(0, -3.0, -2.3, 12, clamp((t - tRauh + .2) / 1.4, 0, 1), .13);
        L1(-1, 'DIE RAUHNÄCHTE', .6); L2(t, tRauh + .3, 'BEGINNEN JETZT!', .54); } },
    { s: tUnd - .05, e: bw.s, light: NITE, cam: C(tUnd, bw.s, -10.1, -9.5, 2), fx: () => { snowfall(120); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -1.9, t < tBlo ? SH([-.6]) : []); P(baeuerin, { x: -.9, face: 1, pose: t > tBlo ? 'shock' : 'hold', expr: t > tBlo ? 'shock' : 'grin' }); P(oma, { x: 1.1, face: -1, pose: t > tBlo ? 'push' : 'point', expr: 'worried' });
        banSign(.2, -3.15, -2.3, .75, gk(tKeine - .1));
        L1(tUnd - .05, 'STRENGE REGEL:', .54); L2(t, tKeine, 'KEINE WÄSCHE!', .58, '#ff5a4a'); } },
    // why
    { s: bw.s, e: tIn - .05, light: ROOM, cam: C(bw.s, tIn, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.2, -2.4, bw.s + .1, 3, .38); },
      draw: t => { bgPass({ w: 'stube' }); P(bub, { x: -.6, z: -2.75, face: 1, pose: 'idle', expr: 'worried' }); P(oma, { x: 1.0, face: -1, pose: 'point' });
        L1(bw.s, 'WEISST DU, WARUM?', .52); } },
    { s: tIn - .05, e: tEin - .05, light: DARK, cam: C(tIn, tEin, -10.3, -9.6, 2), fx: () => { stormClouds(.8); snowfall(90); },
      draw: t => { bgPass({ w: 'storm' }); hunt(-1.2, 7, -3.5, 4.2, .75, clamp((t - tRast + .3) / .5, 0, 1)); P(bauer2, { x: -1.15, face: 1, pose: t > tWild ? 'shock' : 'point', expr: t > tWild ? 'shock' : 'neutral' }); P(bub, { x: 1.0, z: -2.75, face: -1, pose: t > tWild ? 'shock' : 'idle', expr: 'shock' });
        if (t < tRast) nightRow(0, -3.0, -2.3, 12, 1, .13);
        L1(tIn - .05, '12 NÄCHTE LANG', .52); L2(t, tWild, 'DIE WILDE JAGD!', .56, '#ff9a4a'); } },
    { s: tEin - .05, e: tWer - .05, light: DARK, cam: C(tEin, tWer, -10.0, -9.5, -2), fx: () => { stormClouds(.9); if (T > tWotan) flash(tWotan - .05, .5, '200,210,255'); },
      draw: t => { bgPass({ w: 'storm' }); hunt(-1.4, 8, -2.4, 5.0, .75, 1); huntLeader(.15, -2.95, -2.3, 1.05, gk(tWotan - .3)); P(oma, { x: -1.2, face: 1, pose: 'shock', expr: 'shock' }); P(bub, { x: 1.15, z: -2.75, face: -1, pose: 'shock', expr: 'shock' });
        L1(tEin - .05, 'TOTE & DÄMONEN', .52); L2(t, tWotan, 'ANGEFÜHRT VON WOTAN', .44, '#ff5a4a'); } },
    { s: tWer - .05, e: bsh.s, light: ROOM, cam: C(tWer, bsh.s, -10.2, -9.6, 2), fx: () => { if (T > tFenst) sparkle(-1.4, -2.6, -2.4, tFenst, .3, 5); },
      draw: t => { bgPass({ w: 'stube' }); setLayer(7.9, 0); ghost(.9, () => { for (let i = 0; i < 3; i++) spook(-3.4 + ((T * 1.6 + i * 1.1) % 3.2), -2.2 + Math.sin(i * 2) * .3, 7.9, .35, .9); });
        P(baeuerin, { x: 1.0, face: -1, pose: 'push', expr: 'worried' }); P(bub, { x: -.2, z: -2.75, face: -1, pose: 'shock', expr: 'shock' }); deskT(0, -2.3, 2.0);
        L1(tWer - .05, 'DRINNEN BLEIBEN!', .54); L2(t, tFenst, 'NICHT RAUSSCHAUEN!', .48, '#ff9a4a'); } },
    // sheet
    { s: bsh.s, e: tSchl - .05, light: NITE, cam: C(bsh.s, tSchl, -10.4, -9.7, -2), fx: () => { snowfall(100); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -2.2, SH([-.7, .6]), 1.8); spook(lerp(-3.5, .4, clamp((t - tGeist + .3) / .9, 0, 1)), -2.9, -2.25, .55, clamp((t - tGeist + .4) / .4, 0, 1));
        P(bauer2, { x: -1.4, face: 1, pose: t > tVerf ? 'shock' : 'idle', expr: t > tVerf ? 'shock' : 'grin' });
        L1(bsh.s, 'EIN WEISSES LAKEN …', .5); L2(t, tVerf, 'GEIST VERFÄNGT SICH!', .46, '#ff9a4a'); } },
    { s: tSchl - .05, e: tAls - .05, light: DARK, cam: C(tSchl, tAls, -10.1, -9.5, 2), fx: () => { snowfall(100); stormClouds(.6); },
      draw: t => { bgPass({ w: 'farm' }); const lf = clamp((t - tNimmt + .1) / 1.2, 0, 1); clothesline(-1.9, 1.9, -2.2, SH([-.7, .6], [0, lf]), 2.2); spook(.6 + lf * 2.2, -2.95 - lf * 2.6, -2.25, .6, 1, -.3);
        P(bauer2, { x: -1.05, face: 1, pose: 'shock', expr: 'shock' }); P(baeuerin, { x: -.2, z: -2.7, face: 1, pose: t > tNimmt ? 'shock' : 'idle', expr: 'shock' });
        L1(tSchl - .05, 'SCHLIMMER NOCH:', .52); L2(t, tNimmt, 'ER NIMMT ES MIT!', .54, '#ff5a4a'); } },
    { s: tAls - .05, e: bsm.s, light: DARK, cam: C(tAls, bsm.s, -10.3, -9.6, -2), fx: () => { if (T > tLeich) flash(tLeich - .05, .4, '200,210,255'); },
      draw: t => { bgPass({ w: 'stube' }); P(bauer2, { x: -1.15, face: 1, pose: 'shock', expr: 'worried' }); P(baeuerin, { x: 1.15, face: -1, pose: 'shock', expr: 'worried' }); P(bub, { x: .1, z: -2.75, face: 1, pose: 'idle', expr: 'worried' });
        setLayer(-2.3, 0); X.save(); const k = gk(tLeich - .2); if (k > 0) { X.translate(0, -3.0 + Math.sin(T * 3) * .05); X.scale(k, k); X.beginPath(); X.moveTo(-.55, -.4); X.quadraticCurveTo(0, -.75, .55, -.4); X.lineTo(.6, .45); for (let i = 0; i < 5; i++) X.quadraticCurveTo(.6 - i * .24 - .12, .58 + (i % 2) * .08, .6 - (i + 1) * .24, .45); X.closePath(); X.fillStyle = '#eef0f4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); for (const dx of [-.16, .16]) { ell(dx, -.25, .05, .08); X.fillStyle = PLUM; X.fill(); } } X.restore();
        L1(tAls - .05, 'ALS LEICHENTUCH', .54); L2(t, tHaus - .2, 'FÜR JEMANDEN IM HAUS', .44, '#ff5a4a'); } },
    // smoke
    { s: bsm.s, e: tStatt - .05, light: NITE, cam: C(bsm.s, tStatt, -10.4, -9.7, 2), fx: () => { snowfall(80); },
      draw: t => { bgPass({ w: 'farm' }); clothesline(-1.9, 1.9, -2.2, []); P(baeuerin, { x: -1.0, face: 1, pose: 'cheer' }); P(oma, { x: 1.1, face: -1, pose: 'point', expr: 'grin' }); basket(.2, -2.55, .7, .6);
        L1(bsm.s, 'ALSO:', .6); L2(t, tLeer, 'DIE LEINE BLEIBT LEER', .46, '#9ae04a'); } },
    { s: tStatt - .05, e: tViel - .05, light: WARM, cam: C(tStatt, tViel, -10.1, -9.5, -2), fx: () => { if (T > tWeih) sparkle(.6, -2.6, -2.3, tWeih, .4, 6); },
      draw: t => { bgPass({ w: 'stube' }); bigSmoke(.55, -1.4, -2.35, .8, clamp((t - tRaeu + .3) / .6, 0, 1)); P(bauer2, { x: -.9, face: 1, pose: 'hold' }); pan(-.15, -1.15, -2.4, .7, gk(tRaeu - .3)); P(bub, { x: 1.2, z: -2.75, face: -1, pose: 'cheer', jump: hop(t) });
        L1(tStatt - .05, 'HAUS AUSRÄUCHERN', .5); L2(t, tWach, t < tWeih - .1 ? 'MIT WACHOLDER' : '… UND WEIHRAUCH', .5, '#ffe14d'); } },
    { s: tViel - .05, e: bg.s, light: WARM, cam: C(tViel, bg.s, -10.3, -9.6, 2), fx: () => { },
      draw: t => { bgPass({ w: 'stube' }); bigSmoke(-1.2, -1.2, -2.2, 1.1, .8); bigSmoke(1.2, -1.2, -2.2, 1.1, .8); P(oma, { x: -1.0, face: 1, pose: 'point' }); P(bauer2, { x: 1.05, face: -1, pose: 'hold' }); pan(.5, -1.15, -2.4, .7, 1);
        if (t > tName) qmarks(0, -3.1, -2.4, tName, 2, .3);
        L1(tViel - .05, 'DER NAME?', .6); L2(t, tRauch, 'RAUCH-NÄCHTE!', .58, '#ff9a4a'); } },
    // gap
    { s: bg.s, e: tMond - .3, light: NITE, cam: C(bg.s, tMond, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.5, -2.4, tGenau, 3, .34); },
      draw: t => { bgPass({ w: 'cosmos' }); P(bub, { x: -.9, z: -2.75, face: 1, pose: 'point', expr: 'worried' }); P(oma, { x: 1.0, face: -1, pose: 'idle' }); nightRow(0, -2.7, -2.3, 12, clamp((t - bg.s) / 1.2, 0, 1), .13);
        L1(bg.s, 'WARUM 12 NÄCHTE?', .52); } },
    { s: tMond - .3, e: tDas - .05, light: NITE, cam: C(tMond, tDas, -10.2, -9.6, 2), fx: () => { sparkle(.5, -2.7, -2.3, t354, .5, 7); },
      draw: t => { bgPass({ w: 'cosmos' }); moonDisc(-.5, -2.9, -2.3, .45, gk(tMond - .4)); bigCal(.55, -2.75, -2.3, .7, '354', 'TAGE', gk(t354 - .15), '#4a5ab0'); P(oma, { x: -1.2, face: 1, pose: 'up' }); P(bub, { x: 1.2, z: -2.75, face: -1, pose: 'cheer' });
        L1(tMond - .3, '12 MONDMONATE =', .5); L2(t, t354, 'NUR 354 TAGE', .56); } },
    { s: tDas - .05, e: tDiese - .05, light: DAY, cam: C(tDas, tDiese, -10.4, -9.7, -2), fx: () => { if (T > tElf) flash(tElf - .05, .35, '255,220,120'); },
      draw: t => { bgPass({ w: 'cosmos' }); sunFace(-.5, -2.9, -2.3, .42, gk(tDas - .1)); bigCal(.55, -2.75, -2.3, .7, '365', 'TAGE', gk(tDas + .1), '#e0a030'); P(bauer2, { x: -1.2, face: 1, pose: 'point' }); P(bub, { x: 1.2, z: -2.75, face: -1, pose: t > tElf ? 'shock' : 'idle', expr: t > tElf ? 'shock' : 'grin' });
        L1(tDas - .05, 'DAS SONNENJAHR:', .52); L2(t, tElf, '+ 11 TAGE', .62, '#ff9a4a'); } },
    { s: tDiese - .05, e: bl.s, light: NITE, cam: C(tDiese, bl.s, -10.2, -9.6, 2), fx: () => { if (T > tZwJ) sparkle(1.0, -2.6, -2.3, tZwJ, .5, 8); },
      draw: t => { bgPass({ w: 'cosmos' }); const L = 2.6, x0 = -1.3; yearBar(x0, -3.05, -2.3, L * 354 / 365, gk(tDiese - .2), '#a8b4f0', 'MONDJAHR'); yearBar(x0, -2.6, -2.3, L, gk(tDiese), '#ffd84a', 'SONNENJAHR');
        if (t > tLuecke - .2) { setLayer(-2.3, 0); const a = .55 + .45 * Math.sin(T * 8); rect(x0 + L * 354 / 365, -3.19, L * 11 / 365 + .02, .28); X.fillStyle = `rgba(255,70,70,${a})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); nightRow(x0 + L + .1, -3.5, -2.3, 3, clamp((t - tZwN + .2) / .5, 0, 1), .07); }
        P(oma, { x: -1.2, face: 1, pose: 'point' }); P(bauer2, { x: 1.25, face: -1, pose: t > tZwJ ? 'cheer' : 'idle' });
        L1(tDiese - .05, 'DIE LÜCKE: 12 NÄCHTE', .44); L2(t, tZwJ, 'ZWISCHEN DEN JAHREN', .46); } },
    // los
    { s: bl.s, e: tSchien - .05, light: NITE, cam: C(bl.s, tSchien, -10.4, -9.7, -2), fx: () => { snowfall(60); },
      draw: t => { bgPass({ w: 'cosmos' }); for (let i = 0; i < 12; i++) monthCard(-1.25 + (i % 6) * .5, -3.15 + Math.floor(i / 6) * .62, -2.3, .5, MONTHS[i], clamp((t - tJede + .1 - i * .12) / .3, 0, 1));
        P(oma, { x: -1.25, face: 1, pose: 'point' }); P(bub, { x: 1.25, z: -2.75, face: -1, pose: 'cheer' });
        L1(bl.s, 'JEDE NACHT =', .56); L2(t, tMonat, 'EIN MONAT IM NEUEN JAHR', .4); } },
    { s: tSchien - .05, e: bt.s, light: DAY, cam: C(tSchien, bt.s, -10.2, -9.6, 2), fx: () => { if (T > tGut) sparkle(0, -2.8, -2.3, tGut, .6, 8); },
      draw: t => { bgPass({ w: 'cosmos' }); monthCard(0, -2.85, -2.3, 1.2, 'MAI', gk(tSchien - .1), t > tSonne - .1); P(bauer2, { x: -1.1, face: 1, pose: t > tGut ? 'cheer' : 'point' }); P(baeuerin, { x: 1.1, face: -1, pose: t > tGut ? 'cheer' : 'idle' });
        L1(tSchien - .05, 'SCHIEN DIE SONNE?', .5); L2(t, tGut, 'GUTER MONAT!', .58, '#9ae04a'); } },
    // today
    { s: bt.s, e: tSeit - .05, light: ROOM, cam: C(bt.s, tSeit, -10.4, -9.7, -2), fx: () => { sparkle(0, -3.0, -2.3, tCome, .6, 8); },
      draw: t => { bgPass({ w: 'modern' }); bigSmoke(1.0, -1.2, -2.3, .5, .6); P(fan, { x: -1.0, face: 1, pose: 'cheer', jump: hop(t) }); P(typ, { x: 1.1, face: -1, pose: 'hold', expr: 'grin' }); cards(0.1, -2.75, -2.3, .9, gk(tRies - .2));
        L1(bt.s, 'HEUTE:', .6); L2(t, tCome, 'RIESIGES COMEBACK', .5); } },
    { s: tSeit - .05, e: tDazu - .05, light: ROOM, cam: C(tSeit, tDazu, -10.2, -9.6, 2), fx: () => { if (T > tVerz) sparkle(.5, -3.0, -2.3, tVerz, .6, 8); },
      draw: t => { bgPass({ w: 'modern' }); bookStack(-.5, -2.3, Math.floor(clamp((t - t2007) / 1.4, 0, 1) * 14)); if (t > tSuch - .1) bigCal(.75, -2.9, -2.3, .7, '× 10', 'SUCHANFRAGEN', gk(tSuch), '#8a4ab0');
        P(fan, { x: -1.35, face: 1, pose: 'point' }); P(typ, { x: 1.35, face: -1, pose: t > tVerz ? 'shock' : 'idle', expr: t > tVerz ? 'shock' : 'grin' });
        L1(tSeit - .05, 'SEIT 2007:', .58); if (t < tSuch - .1) L2(t, t350, 'ÜBER 350 BÜCHER', .52); else L2(t, tVerz, 'VERZEHNFACHT!', .58, '#ff9a4a'); } },
    { s: tDazu - .05, e: bp.s, light: ROOM, cam: C(tDazu, bp.s, -10.3, -9.6, -2), fx: () => { },
      draw: t => { bgPass({ w: 'modern' }); bigSmoke(-.6, -1.6, -2.35, .5, .7); pan(-.6, -1.55, -2.35, .6, gk(tDazu - .2)); cards(.0, -2.85, -2.3, .75, gk(tOrak - .2)); phoneR(.6, -2.6, -2.3, .7, gk(tTik - .2));
        P(fan, { x: -1.2, face: 1, pose: 'hold' }); P(typ, { x: 1.25, face: -1, pose: 'cheer' });
        L1(tDazu - .05, 'RÄUCHERSETS & KARTEN', .44); L2(t, tTik, 'RITUALE IM NETZ', .52); } },
    // payoff
    { s: bp.s, e: tAberP - .05, light: WARM, cam: C(bp.s, tAberP, -10.4, -9.7, 2), fx: () => { qmarks(.2, -3.4, -2.4, tUns - .2, 3, .34); },
      draw: t => { bgPass({ w: 'stube' }); ghost(.45, () => P(bauer2, { x: .4, z: -2.5, face: -1, pose: 'idle', hat: 'hood', c: '#7a6a4a', seed: 521 })); P(histo, { x: -1.15, face: 1, pose: 'hold', item: 'scroll', expr: t > tUns ? 'worried' : 'neutral' });
        L1(bp.s, 'SCHON DIE GERMANEN?', .46); L2(t, tUns, 'UNSICHER!', .62, '#ff9a4a'); } },
    { s: tAberP - .05, e: tNur - .05, light: ROOM, cam: C(tAberP, tNur, -10.2, -9.6, -2), fx: () => { if (T > tKeineP) sparkle(0, -2.9, -2.3, tKeineP, .5, 7); },
      draw: t => { bgPass({ w: 'modern' }); sofa(0, -2.0, .9); basket(1.25, -2.4, .9, 1.4); P(typ, { x: -.4, z: -2.55, face: 1, pose: t > tKeineP ? 'cheer' : 'idle', expr: 'grin' }); banSign(1.25, -3.6, -2.3, .5, gk(tKeineP - .1));
        L1(tAberP - .05, 'ÜBERLEBT HAT:', .54); L2(t, tKeineP, 'KEINE WÄSCHE!', .58, '#ff5a4a'); } },
    { s: tNur - .05, e: 9999, light: ROOM, cam: C(tNur, tNur + 4, -10.3, -9.6, 2), fx: () => { sparkle(.9, -2.6, -2.35, tFaul, .5, 8); },
      draw: t => { bgPass({ w: 'modern' }); sofa(0, -2.0, .9); basket(1.2, -2.4, 1.0, 1.6); P(typ, { x: -.6, z: -2.55, face: 1, pose: 'cheer', expr: 'grin' });
        spook(1.0, -2.45 + Math.sin(T * 2) * .05, -2.35, .85, gk(tGeistP - .2)); if (t > tFaul - .2) { setLayer(-2.35, 0); X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a7ab0'; X.fillText('z Z z', 1.45, -2.75 - Math.sin(T * 2) * .05); X.textAlign = 'left'; }
        L1(tNur - .05, 'DER GEIST HEUTE:', .52); L2(t, tFaul, 'FAULHEIT!', .66, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
