// Warum Weihnachten am 25. Dezember? Generische Familie, frühe Christen, Gelehrter, Römer, Forscher, orthodoxe Familie.
// Keine realen Personen als Figuren (kein Kaiser, kein Papst gezeichnet), keine Marken.
// ---------- Hüte ----------
const _hatB = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .2 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; ell(Math.cos(a) * .48 * hw, top + .2 * HH + Math.sin(a) * .28 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'veil') { X.beginPath(); X.ellipse(0, top + .32 * HH, .6 * hw, .56 * HH, 0, PI * .88, PI * 2.12); X.fillStyle = col('#e8dcc0', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'fur') { rect(-.5 * hw, top - .22 * HH, hw, .42 * HH); X.fillStyle = col('#6a4a34', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(-.44 * hw + i * .18 * hw, top - .2 * HH); X.lineTo(-.4 * hw + i * .18 * hw, top + .1 * HH); X.strokeStyle = col('#4a3222', 0, 0); X.lineWidth = 2 / S; X.stroke(); } X.restore(); return; }
  if (t === 'scholar') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#5a3a6a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatB(t, hy, HH, hw, f, lift);
};
// ---------- Figuren ----------
const christ1 = o => Object.assign({ c: '#a8865a', hat: 'hood', belt: '#5a3a22', shoe: '#5a3a22', seed: 401, h: 1.76, expr: 'grin' }, o);
const christ2 = o => Object.assign({ c: '#7a8aa0', hat: 'veil', belt: '#5a3a22', shoe: '#5a3a22', seed: 403, h: 1.66, expr: 'grin' }, o);
const gelehrt = o => Object.assign({ c: '#4a3a6a', hat: 'scholar', must: '#d8d4dc', belt: '#c8a040', shoe: '#2a2230', seed: 405, h: 1.78, expr: 'grin' }, o);
const roemer = o => Object.assign({ c: '#f2ece0', hat: 'laurel', belt: '#c8282e', shoe: '#7a4e2e', seed: 301, h: 1.78, expr: 'grin' }, o);
const forsch = o => Object.assign({ c: '#f4f4f6', hat: 'hair', belt: null, shoe: '#2a2230', seed: 407, h: 1.76, expr: 'neutral' }, o);
const forsch2 = o => Object.assign({ c: '#eef2f6', hat: 'bun', belt: null, shoe: '#2a2230', seed: 409, h: 1.68, expr: 'neutral' }, o);
const ortho = o => Object.assign({ c: '#2a5a8a', hat: 'fur', must: '#4a3020', belt: '#c8282e', shoe: '#2a1e18', seed: 411, h: 1.8, expr: 'grin' }, o);
const ortho2 = o => Object.assign({ c: '#a83a4a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 413, h: 1.66, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
// ---------- Requisiten ----------
function cake(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.5, -.42, 1, .42); X.fillStyle = '#f4c8d8'; X.fill(); X.stroke(); rect(-.5, -.44, 1, .12); X.fillStyle = '#fff4f8'; X.fill(); X.stroke();
  for (let i = 0; i < 3; i++) { const cx = -.25 + i * .25; rect(cx - .03, -.72, .06, .28); X.fillStyle = ['#3a8ad0', '#f0c030', '#e03a3a'][i]; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(cx - .03, -.74); X.quadraticCurveTo(cx + Math.sin(T * 14 + i) * .02, -.9, cx + .03, -.74); X.fillStyle = '#ffb030'; X.fill(); }
  X.restore(); }
function openBook(x, y, z, s, k = 1, empty = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .035;
  X.beginPath(); X.moveTo(0, -.05); X.quadraticCurveTo(-.5, -.2, -.95, -.1); X.lineTo(-.95, .55); X.quadraticCurveTo(-.5, .45, 0, .6); X.quadraticCurveTo(.5, .45, .95, .55); X.lineTo(.95, -.1); X.quadraticCurveTo(.5, -.2, 0, -.05); X.closePath();
  X.fillStyle = '#7a2a2a'; X.fill(); X.stroke();
  for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(0, -.1); X.quadraticCurveTo(sg * .45, -.25, sg * .88, -.16); X.lineTo(sg * .88, .45); X.quadraticCurveTo(sg * .45, .36, 0, .5); X.closePath(); X.fillStyle = '#f8f0dc'; X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { const yy = -.08 + i * .09; rect(sg > 0 ? .12 : -.78, yy, .66 * (i === 5 ? .5 : 1), .025); X.fillStyle = '#9a8a76'; X.fill(); } }
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; if (empty) X.fillText('DATUM: ???', .45, .44); X.restore(); X.textAlign = 'left'; }
function sunDisc(x, y, z, r, k = 1, face = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, r * 3, '255,210,90', .55 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(T * .3);
  for (let i = 0; i < 12; i++) { X.rotate(PI / 6); X.beginPath(); X.moveTo(-r * .18, -r * 1.05); X.lineTo(0, -r * 1.55); X.lineTo(r * .18, -r * 1.05); X.closePath(); X.fillStyle = '#ffb030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .05; X.stroke(); }
  X.restore(); X.save(); X.translate(x, y); X.scale(k, k); ell(0, 0, r, r); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .07; X.stroke();
  if (face) { for (const sx of [-.32, .32]) { ell(sx * r, -.12 * r, .08 * r, .11 * r); X.fillStyle = PLUM; X.fill(); } X.beginPath(); X.arc(0, .08 * r, .38 * r, .15 * PI, .85 * PI); X.lineWidth = r * .07; X.stroke(); }
  X.restore(); }
function cross2(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); rect(-.08, -.7, .16, 1.4); X.fillStyle = col('#7a5232', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); rect(-.45, -.4, .9, .16); X.fill(); X.stroke(); X.restore(); }
function babyCrib(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y - .3 * s, z, 1.2 * s, '255,220,140', .5 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  X.beginPath(); X.moveTo(-.5, -.45); X.lineTo(.5, -.45); X.lineTo(.36, 0); X.lineTo(-.36, 0); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 7; i++) { X.beginPath(); X.moveTo(-.48 + i * .16, -.45); X.lineTo(-.44 + i * .16, -.58); X.strokeStyle = '#e8c040'; X.lineWidth = .04; X.stroke(); }
  ell(0, -.55, .26, .12); X.fillStyle = '#f4f0e8'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); ell(.2, -.6, .1, .1); X.fillStyle = '#f2c9a0'; X.fill(); X.stroke(); X.restore(); }
function arrowR(x0, x1, y, z, k, c = '#ffe14d') { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k); X.beginPath(); X.moveTo(x0, y); X.lineTo(xe, y); X.lineCap = 'round'; X.strokeStyle = PLUM; X.lineWidth = .16; X.stroke(); X.strokeStyle = c; X.lineWidth = .09; X.stroke();
  X.beginPath(); X.moveTo(xe + .12, y); X.lineTo(xe - .12, y - .14); X.lineTo(xe - .12, y + .14); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
function giftBox(x, y, z, s, k = 1, c = '#d83a3a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .04;
  rect(-.4, -.6, .8, .6); X.fillStyle = c; X.fill(); X.stroke(); rect(-.46, -.72, .92, .16); X.fill(); X.stroke(); rect(-.07, -.72, .14, .72); X.fillStyle = '#ffe14d'; X.fill(); X.stroke();
  for (const sg of [-1, 1]) { X.beginPath(); X.ellipse(sg * .15, -.82, .16, .09, sg * .4, 0, 2 * PI); X.fillStyle = '#ffe14d'; X.fill(); X.stroke(); } X.restore(); }
function crownS(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath();
  X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); for (const [cx, cc] of [[-.25, '#c8282e'], [0, '#2f6fd0'], [.25, '#3d8a5a']]) { ell(cx, -.1, .06, .06); X.fillStyle = cc; X.fill(); } X.restore(); }
const MON = ['MÄRZ', 'APRIL', 'MAI', 'JUNI', 'JULI', 'AUGUST', 'SEPT.', 'OKTOBER', 'NOVEMBER', 'DEZEMBER'];
// ---------- Welten ----------
function onion(x, z, s, c = '#3a8ad0') { setLayer(z); const w = 2.4 * s, h = 4 * s; rect(x - w / 2, -h, w, h); fillInk(col('#f2ece0'), 2.4, PLUM);
  for (const wx of [-.25, .25]) { X.beginPath(); X.rect(x + wx * w - .22 * s, -h * .8, .44 * s, .9 * s); X.fillStyle = NIGHT > .3 || GOLD > .3 ? '#ffd27a' : col('#7a8aa8'); X.fill(); ink(2, PLUM); }
  rect(x - .4 * s, -1.3 * s, .8 * s, 1.3 * s); fillInk(col('#7a4e2e'), 2.2, PLUM);
  rect(x - .5 * s, -h - 1.6 * s, 1 * s, 1.6 * s); fillInk(col('#f2ece0'), 2.2, PLUM);
  const cy = -h - 2.3 * s; X.beginPath(); X.moveTo(x, cy - 1.3 * s); X.bezierCurveTo(x + .3 * s, cy - .7 * s, x + 1.0 * s, cy - .5 * s, x + .62 * s, cy + .7 * s); X.lineTo(x - .62 * s, cy + .7 * s); X.bezierCurveTo(x - 1.0 * s, cy - .5 * s, x - .3 * s, cy - .7 * s, x, cy - 1.3 * s); X.closePath(); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x, cy - 1.3 * s); X.lineTo(x, cy - 2.0 * s); X.moveTo(x - .25 * s, cy - 1.75 * s); X.lineTo(x + .25 * s, cy - 1.75 * s); X.strokeStyle = col('#f0c030'); lw(4); X.stroke(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'room') { parlor({ wall: '#6a3a3e', wall2: '#5a2e34' }); windowAt(-2.6, -1.4, 8, 1.4, 1.9, NIGHT > .3 ? '#1e2a60' : '#bcd3ea');
    setLayer(8, 0); for (let i = 0; i < 9; i++) { ell(-3.6 + i * .9, -3.3 + Math.sin(i * 1.3) * .1, .07, .07); X.fillStyle = ['#ffd84a', '#ff6a6a', '#7ad0ff'][(i + Math.floor(T * 2)) % 3]; X.fill(); }
    xmasTree(3.0, 6, 1.0); return; }
  if (w === 'desert') { sky(); ridge(1800, '#c8a070', -60, 60, .0026, 5.3, .3); lawn(600, '#e0c08a');
    setLayer(60); for (let i = 0; i < 5; i++) { const x = -22 + i * 11, hh = 3 + rnd(i) * 2; rect(x - 2.4, -hh, 4.8, hh); fillInk(col(['#e8d4a8', '#dcc496', '#f0dcb4'][i % 3]), 2.2, PLUM); rect(x - .5, -1.6, 1, 1.6); X.fillStyle = col('#5a3a22'); X.fill(); rect(x + 1, -hh + .8, .8, .7); X.fillStyle = col(NIGHT > .3 || GOLD > .3 ? '#ffd27a' : '#5a4a3a'); X.fill(); }
    lawn(30, '#e6c890'); for (const [x, s] of [[-12, 2.4], [13, 2.8]]) { setLayer(28); rect(x - .15, -s * 2.4, .3, s * 2.4); X.fillStyle = col('#6a4a2a'); X.fill(); for (let j = 0; j < 6; j++) { const a = -PI / 2 + (j - 2.5) * .45; X.beginPath(); X.ellipse(x + Math.cos(a) * s * .7, -s * 2.4 + Math.sin(a) * s * .35 + .2, s * .8, s * .16, a, 0, 2 * PI); fillInk(col('#3a7a3a'), 1.8, PLUM); } }
    lawn(12, '#dcbc84', -60, 60); return; }
  if (w === 'study') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2430'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a6a4e'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a5a40'); lw(4); X.stroke();
    for (const sy of [-3.4, -2.5, -1.6]) { setLayer(8, 0); rect(-5, sy, 10, .1); fillInk(col('#5a3a22'), 2, PLUM); for (let i = 0; i < 12; i++) { const xx = -4.6 + i * .8; ell(xx, sy - .13, .32, .12); X.fillStyle = col('#f2e6c4'); X.fill(); ink(1.6, PLUM); ell(xx - .32, sy - .13, .06, .12); X.fillStyle = col('#c8a868'); X.fill(); } }
    floorBoards('#5a3e2a', '#4a3020'); return; }
  if (w === 'rome') { sky(); ridge(1800, '#b89a7a', -60, 60, .0026, 5.3, .3); lawn(600, '#d8c08a'); setLayer(120);
    for (let i = 0; i < 3; i++) { const x = -40 + i * 40; for (let c = 0; c < 6; c++) { rect(x - 13 + c * 5, -16, 2, 16); fillInk(col('#efe6d2'), 2.2, PLUM); } X.beginPath(); X.moveTo(x - 15, -16); X.lineTo(x, -23); X.lineTo(x + 15, -16); X.closePath(); fillInk(col('#e4d8bc'), 2.4, PLUM); rect(x - 15, -17, 30, 1.2); fillInk(col('#d8cab0'), 2, PLUM); }
    if (o.sun) { setLayer(120); const r = 5; ell(0, -20.2, r * .8, r * .8); X.fillStyle = col('#ffd84a', 0, 0); X.fill(); ink(2.4, PLUM); }
    lawn(60, '#e2cc98'); for (const [x, s] of [[-14, 3], [16, 3.4]]) { setLayer(40); rect(x - .2, -s * 3, .4, s * 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -s * 3.4, s * .6, s * 1.3); fillInk(col('#3a6a3a'), 2.2, PLUM); }
    lawn(14, '#d6bc86', -60, 60); setLayer(-.5, 0); for (let i = 0; i < 12; i++) { rect(-5 + i * .9, -.02, .85, .05); X.fillStyle = col('#c4a874'); X.fill(); } return; }
  if (w === 'snow') { sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5); for (let i = 0; i < 20; i++) pine(1500, -1100 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
    ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee'); onion(0, 70, 2.2, o.dome || '#3a8ad0'); onion(-22, 90, 1.6, '#3a9a5a'); onion(24, 95, 1.5, '#d8a030');
    lhouse(-12, 40, 1.1, '#c9b48a'); lhouse(13, 44, 1.2, '#b9a07a'); for (const [x, s] of [[-20, 1.6], [-16, 1.2], [18, 1.4], [24, 1.8]]) pine(30, x, s); lawn(12, '#e9eef4', -60, 60); return; }
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bw = B('why'), bd = B('death'), bc = B('calc'), bs = B('sun'), br = B('rome'), be = B('east'), bp = B('payoff');
  const tBibel = w('Bibel'), tKein = w('kein'), tGeb = w('Geburtstag'), tTrotz = w('Trotzdem'), tHalbe = w('halbe'), t25a = w('25'), tDez1 = w('Dezember'),
    tWarum = w('warum'), tDie = w('Die', bw.s), tChr = w('Christen'), tKeine = w('keine'), tGebs = w('Geburtstage', bw.s), tDer = w('Der', bw.s), tOrig = w('Origenes'), tSpot = w('spottete'), tGebs2 = w('Geburtstage', tSpot), tPhar = w('Pharao'), tHer = w('Herodes'),
    tWicht = w('Wichtiger'), tTod = w('Todestag'), tManche = w('Manche'), t25M = w('25', bd.s), tGest = w('gestorben'), tUnd = w('Und', bd.s), tEmpf = w('empfangen'),
    tAlso = w('Also'), t25c = w('25', bc.s), tPlus = w('plus'), tMon = w('Monate'), tErg = w('Ergebnis'), t25d = w('25', tErg), tDezc = w('Dezember', tErg),
    tDazu = w('Dazu'), tSonne = w('Sonne'), tIm = w('Im', bs.s), t274 = w('274'), tKais = w('Kaiser'), tTemp = w('Tempel'), tUnb = w('unbesiegten'), tUndS = w('Und', bs.s), tDessen = w('dessen'), tRoem = w('Römer'), t25s = w('25', bs.s),
    tWelche = w('Welche'), tStreit = w('streiten'), tSicher = w('Sicher'), t336 = w('336'), tErst = w('ersten', br.s), t25r = w('25', br.s),
    tDoch = w('Doch', be.s), tOsten = w('Osten'), t6 = w('6'), tUndE = w('Und', be.s), tPapst = w('Papst'), t1582 = w('1582'), tKal = w('Kalender', be.s), tMach = w('machten'), tNicht = w('nicht', be.s),
    tDesh = w('Deshalb'), t7 = w('7'), tFuer = w('Für', bp.s), t25p = w('25', bp.s), tNur = w('nur', bp.s), tAlt = w('alten', bp.s), tUndP = w('Und', bp.s), tEcht = w('echten'), tKennt = w('Kennt'), tNiem = w('niemand'), tFrohe = w('Frohe');
  KICKS = [[tBibel, 8], [tKein, 12], [tTrotz, 6], [t25a, 14], [tWarum, 8], [tKeine, 12], [tOrig, 8], [tSpot, 8], [tPhar, 10], [tTod, 8], [t25M, 12], [tEmpf, 10], [tAlso, 6], [tPlus, 10], [tErg, 8], [t25d, 16],
    [tSonne, 12], [t274, 8], [tTemp, 8], [tUnb, 10], [t25s, 14], [tStreit, 10], [t336, 12], [t25r, 12], [tOsten, 8], [t6, 10], [t1582, 10], [tNicht, 14], [t7, 14], [t25p, 14], [tAlt, 8], [tEcht, 8], [tNiem, 16], [tFrohe, 10]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tKein - .1, b: tKein + .6, amp: 1.4 }, { a: t25d - .1, b: t25d + .7, amp: 1.7 }, { a: tUnb - .1, b: tUnb + .7, amp: 1.5 }, { a: tNicht - .1, b: tNicht + .6, amp: 1.5 }, { a: tNiem - .1, b: tNiem + .7, amp: 1.6 }];
  DANGER = [tKein, tNicht];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const ROOM = () => ({ gold: .5, night: .3 }), NIGHTL = () => ({ gold: .2, night: .6 }), SUN = () => ({ gold: .45 }), DAY = () => ({ gold: .15 }), STUDY = () => ({ gold: .55, night: .2 }), DUSK = () => ({ gold: .35, night: .35 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const monthAt = (t, a, b) => MON[Math.min(9, Math.max(0, Math.floor(clamp((t - a) / (b - a), 0, 1) * 9.99)))];
  SHOTS = [
    // hook
    { s: 0, e: tTrotz - .05, light: ROOM, cam: C(0, tTrotz, -10.4, -9.7, -2), fx: () => { sparkle(.2, -2.6, -2.3, tBibel, .4, 6); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: 'hold', expr: t > tKein ? 'shock' : 'grin' }); P(kind, { x: 1.05, z: -2.75, face: -1, pose: t > tKein ? 'shock' : 'idle', expr: t > tKein ? 'shock' : 'grin' }); openBook(.1, -2.75, -2.3, .95, gk(tBibel - .2), t > tKein);
        L1(-1, 'DIE BIBEL', .62); L2(t, tKein, 'KEIN GEBURTSDATUM!', .48, '#ff5a4a'); } },
    { s: tTrotz - .05, e: bw.s, light: NIGHTL, cam: C(tTrotz, bw.s, -10.1, -9.5, 2), fx: () => { flash(t25a - .05, .45); sparkle(0, -2.8, -2.3, t25a, .6, 8); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.15, face: 1, pose: 'cheer' }); P(mutter, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.3, z: -2.75, face: 1, pose: 'cheer', jump: hop(t) }); bigCal(.35, -2.8, -2.3, .85, '25', 'DEZEMBER', gk(t25a - .15));
        L1(tTrotz - .05, 'TROTZDEM FEIERN ALLE', .46); L2(t, t25a, 'AM 25. DEZEMBER', .52); } },
    // why
    { s: bw.s, e: tDer - .05, light: SUN, cam: C(bw.s, tDer, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.2, -2.4, bw.s + .1, 3, .38); },
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: t > tKeine ? 'push' : 'idle', expr: 'neutral' }); P(christ2, { x: 1.1, face: -1, pose: 'idle' }); cake(0, -1.3, -2.4, .9, gk(tChr - .2)); cross(0, -1.65, -2.35, .55, clamp((t - tKeine) / .4, 0, 1));
        L1(bw.s, 'WEISST DU, WARUM?'); L2(t, tKeine, 'KEINE GEBURTSTAGE!', .48, '#ff5a4a'); } },
    { s: tDer - .05, e: bd.s, light: STUDY, cam: C(tDer, bd.s, -10.1, -9.5, 2), fx: () => { if (T > tPhar) sparkle(.4, -3.0, -2.3, tPhar, .4, 5); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.05, face: 1, pose: t > tSpot ? 'point' : 'hold', item: t > tSpot ? null : 'scroll', expr: 'grin' });
        thought(.45, -2.85, -2.3, tGebs2 - .1, .95, () => { crownS(-.28, .12, .5); crownS(.28, .12, .5); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('PHARAO', -.3, .3); X.fillText('HERODES', .3, .3); });
        L1(tDer - .05, 'GELEHRTER ORIGENES', .46); L2(t, tSpot, '„NUR FÜR TYRANNEN!“', .46, '#ff9a4a'); } },
    // death
    { s: bd.s, e: tManche - .05, light: DUSK, cam: C(bd.s, tManche, -10.4, -9.7, -2), fx: () => {},
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: 'point' }); P(christ2, { x: 1.1, face: -1, pose: 'hold' }); cross2(0, -2.6, -2.3, 1.1, gk(tTod - .2));
        L1(bd.s, 'WICHTIGER:', .58); L2(t, tTod, 'DER TODESTAG', .56); } },
    { s: tManche - .05, e: tUnd - .05, light: DUSK, cam: C(tManche, tUnd, -10.1, -9.5, 2), fx: () => { sparkle(.3, -2.7, -2.3, t25M, .5, 7); },
      draw: t => { bgPass({ w: 'desert' }); P(christ2, { x: -1.1, face: 1, pose: 'point' }); P(christ1, { x: 1.15, face: -1, pose: 'idle', seed: 415 }); bigCal(.15, -2.75, -2.3, .85, '25', 'MÄRZ', gk(t25M - .15), '#3a9a5a');
        L1(tManche - .05, 'MANCHE GLAUBTEN:', .52); L2(t, t25M, 'GESTORBEN AM 25. MÄRZ', .42); } },
    { s: tUnd - .05, e: bc.s, light: SUN, cam: C(tUnd, bc.s, -10.3, -9.6, -2), fx: () => { sparkle(.2, -2.9, -2.3, tEmpf, .5, 8); },
      draw: t => { bgPass({ w: 'desert' }); P(christ1, { x: -1.1, face: 1, pose: t > tEmpf ? 'cheer' : 'idle' }); P(christ2, { x: 1.1, face: -1, pose: t > tEmpf ? 'cheer' : 'idle' }); bigCal(.0, -2.75, -2.3, .75, '25', 'MÄRZ', 1, '#3a9a5a'); star(.0, -3.55, -2.3, .22, gk(tEmpf - .1));
        L1(tUnd - .05, 'AM SELBEN TAG', .56); L2(t, tEmpf, 'AUCH EMPFANGEN', .54, '#9ae04a'); } },
    // calc
    { s: bc.s, e: tErg - .05, light: STUDY, cam: C(bc.s, tErg, -10.4, -9.7, 2), fx: () => { if (T > tPlus) sparkle(0, -2.5, -2.3, tPlus, .4, 5); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.15, face: 1, pose: 'point', seed: 417, c: '#5a4a3a', must: '#3a2a22' }); P(christ2, { x: 1.15, face: -1, pose: 'idle' });
        bigCal(-.05, -2.7, -2.3, .8, '25', t > tPlus ? monthAt(t, tPlus, tErg - .1) : 'MÄRZ', gk(t25c - .15), t > tErg - .3 ? '#c8282e' : '#3a9a5a');
        L1(bc.s, 'ALSO RECHNETEN SIE:', .48); L2(t, tPlus, '+ 9 MONATE', .58); } },
    { s: tErg - .05, e: bs.s, light: ROOM, cam: C(tErg, bs.s, -10.1, -9.5, -2), fx: () => { flash(t25d - .05, .55); sparkle(0, -2.8, -2.3, t25d, .7, 10); },
      draw: t => { bgPass({ w: 'study' }); P(gelehrt, { x: -1.15, face: 1, pose: t > t25d ? 'cheer' : 'idle', seed: 417, c: '#5a4a3a', must: '#3a2a22' }); P(christ2, { x: 1.15, face: -1, pose: t > t25d ? 'cheer' : 'idle' });
        bigCal(0, -2.75, -2.3, .95, '25', 'DEZEMBER', gk(t25d - .1)); babyCrib(0, -1.35, -2.4, .8, gk(t25d + .2));
        L1(tErg - .05, 'ERGEBNIS:', .6); L2(t, t25d, '25. DEZEMBER!', .58); } },
    // sun
    { s: bs.s, e: tUndS - .05, light: SUN, cam: C(bs.s, tUndS, -10.4, -9.7, 2), fx: () => { if (T > tUnb) flash(tUnb - .05, .4, '255,220,120'); },
      draw: t => { bgPass({ w: 'rome' }); P(roemer, { x: -1.15, face: 1, pose: t > tTemp ? 'up' : 'point' }); P(roemer, { x: 1.15, face: -1, pose: 'cheer', seed: 305, c: '#e8dcc8' }); sunDisc(0, -2.75, -2.3, .5, gk(tSonne - .2));
        if (t < tTemp - .1) bigCal(0, -1.5, -2.35, .55, '274', 'IM JAHR', gk(t274 - .1), '#c8a040');
        L1(bs.s, 'DAZU KAM DIE SONNE', .5); if (t < tTemp - .1) L2(t, t274, 'ROM, JAHR 274', .54); else L2(t, tUnb, 'UNBESIEGTER SONNENGOTT', .4, '#ff9a4a'); } },
    { s: tUndS - .05, e: br.s, light: SUN, cam: C(tUndS, br.s, -10.1, -9.5, -2), fx: () => { flash(t25s - .05, .4, '255,220,120'); sparkle(.4, -2.7, -2.3, t25s, .5, 7); },
      draw: t => { bgPass({ w: 'rome', sun: 1 }); P(roemer, { x: -1.15, face: 1, pose: 'cheer', jump: hop(t) }); P(roemer, { x: 1.2, face: -1, pose: 'cheer', seed: 305, c: '#e8dcc8' }); sunDisc(-.35, -3.1, -2.3, .38, 1); bigCal(.45, -2.45, -2.3, .7, '25', 'DEZEMBER', gk(t25s - .15));
        L1(tUndS - .05, 'SEIN GEBURTSTAG:', .52); L2(t, t25s, 'AUCH AM 25.12.!', .56); } },
    // rome
    { s: br.s, e: tSicher - .05, light: DAY, cam: C(br.s, tSicher, -10.4, -9.7, 2), fx: () => { qmarks(0, -3.0, -2.4, tStreit, 3, .38); },
      draw: t => { bgPass({ w: 'study' }); P(forsch, { x: -1.1, face: 1, pose: 'point', expr: t > tStreit ? 'worried' : 'neutral' }); P(forsch2, { x: 1.1, face: -1, pose: t > tStreit ? 'push' : 'idle', expr: t > tStreit ? 'worried' : 'neutral' });
        if (t > tStreit) { cross2(-.45, -2.4, -2.35, .4, 1); sunDisc(.45, -2.4, -2.35, .22, 1, 0); }
        L1(br.s, 'RECHNUNG ODER SONNE?', .46); L2(t, tStreit, 'FORSCHER STREITEN', .5, '#ff9a4a'); } },
    { s: tSicher - .05, e: be.s, light: ROOM, cam: C(tSicher, be.s, -10.1, -9.5, -2), fx: () => { flash(t336 - .05, .4); sparkle(0, -2.9, -2.3, t336, .6, 8); },
      draw: t => { bgPass({ w: 'rome' }); P(christ1, { x: -1.15, face: 1, pose: 'cheer' }); P(roemer, { x: 1.15, face: -1, pose: 'cheer', seed: 309, c: '#f4e8d0' }); P(christ2, { x: -.35, z: -2.75, face: 1, pose: 'hold', item: 'sparkler' });
        bigCal(.4, -2.75, -2.3, .75, t > t25r - .1 ? '25.12.' : '336', t > t25r - .1 ? 'WEIHNACHTEN' : 'UM DAS JAHR', gk(t336 - .15), t > t25r - .1 ? '#c8282e' : '#c8a040');
        L1(tSicher - .05, 'SICHER IST:', .58); L2(t, t336, 'ROM, UM 336', .58); } },
    // east
    { s: be.s, e: tUndE - .05, light: DAY, cam: C(be.s, tUndE, -10.4, -9.7, 2), fx: () => { snowfall(100); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.1, face: 1, pose: 'point' }); P(ortho2, { x: 1.1, face: -1, pose: 'cheer' }); bigCal(.05, -2.75, -2.3, .8, '6', 'JANUAR', gk(t6 - .15), '#2f6fd0');
        L1(be.s, 'DER OSTEN FEIERTE', .52); L2(t, t6, 'LANGE AM 6. JANUAR', .48); } },
    { s: tUndE - .05, e: bp.s, light: DUSK, cam: C(tUndE, bp.s, -10.1, -9.5, -2), fx: () => { snowfall(100); if (T > tNicht) puff(0, -2.4, tNicht, .2, -2.6); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.1, face: 1, pose: t > tNicht ? 'push' : 'idle', expr: t > tMach ? 'neutral' : 'grin' }); P(ortho2, { x: 1.1, face: -1, pose: t > tNicht ? 'push' : 'idle' });
        if (t < tNicht) wallCal(0, -2.7, -2.3, 1.1, '1582', 'NEUER KALENDER', gk(t1582 - .1), '#c8a040'); else { wallCal(0, -2.7, -2.3, 1.1, '1582', 'NEUER KALENDER', 1, '#c8a040'); cross(0, -2.7, -2.25, .55, clamp((t - tNicht) / .4, 0, 1)); }
        L1(tUndE - .05, '1582: NEUER KALENDER', .46); L2(t, tNicht, 'NICHT MIT UNS!', .56, '#ff5a4a'); } },
    // payoff
    { s: bp.s, e: tUndP - .05, light: NIGHTL, cam: C(bp.s, tUndP, -10.4, -9.7, 2), fx: () => { snowfall(110); if (T > t25p) sparkle(0, -2.7, -2.3, t25p, .5, 8); },
      draw: t => { bgPass({ w: 'snow' }); P(ortho, { x: -1.15, face: 1, pose: 'cheer' }); P(ortho2, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.35, z: -2.75, face: 1, pose: 'cheer', hat: 'fur', jump: hop(t) });
        if (t < tFuer - .1) bigCal(.4, -2.75, -2.3, .8, '7', 'JANUAR', gk(t7 - .15), '#2f6fd0'); else { bigCal(.0, -2.95, -2.3, .55, '7 JAN', 'NEU', 1, '#2f6fd0', -.06); label(.0, -2.25, -2.3, t25p - .2, '=', .4, '#ffffff'); bigCal(.0, -1.55, -2.35, .55, '25 DEZ', 'ALT', gk(t25p - .15), '#c8282e', .05); }
        L1(bp.s, 'HEUTE: 7. JANUAR', .54); if (t > t25p - .1) L2(t, t25p, '= DER ALTE 25.12.!', .46, '#ffe14d'); } },
    { s: tUndP - .05, e: tFrohe - .05, light: ROOM, cam: C(tUndP, tFrohe, -10.1, -9.5, -2), fx: () => { qmarks(.1, -3.4, -2.4, tEcht + .1, 3, .4); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.1, face: 1, pose: t > tKennt ? 'shock' : 'idle', expr: t > tKennt ? 'shock' : 'grin' }); P(mutter, { x: 1.1, face: -1, pose: t > tKennt ? 'shock' : 'idle', expr: t > tKennt ? 'shock' : 'grin' }); P(kind, { x: .35, z: -2.75, face: -1, pose: 'hold', expr: 'worried' });
        bigCal(.0, -2.6, -2.3, .8, '??', 'GEBURTSTAG', gk(tEcht - .1), '#7a3a9a');
        L1(tUndP - .05, 'DER ECHTE GEBURTSTAG?', .46); L2(t, tNiem, 'KENNT NIEMAND!', .58, '#ff5a4a'); } },
    { s: tFrohe - .05, e: 9999, light: NIGHTL, cam: C(tFrohe, tFrohe + 4, -10.3, -9.6, 2), fx: () => { sparkle(0, -3.3, -2.4, tFrohe, .6, 9); },
      draw: t => { bgPass({ w: 'room' }); P(vater, { x: -1.15, face: 1, pose: 'cheer' }); P(mutter, { x: 1.15, face: -1, pose: 'cheer' }); P(kind, { x: -.3, z: -2.75, face: 1, pose: 'cheer', hat: 'party', jump: hop(t) }); giftBox(.4, -.02, -2.7, .55, 1); star(0, -3.25, -2.35, .3, gk(tFrohe));
        L1(tFrohe - .1, 'FROHE WEIHNACHTEN', .56); L2(t, tFrohe + .4, 'EGAL WANN!', .62, '#9ae04a'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
