// Lametta: Silber -> Blei -> Plastik. „Früher war mehr Lametta“ – und mehr Blei.
// ---------- extra hats ----------
const _hat3 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'opa') { // Glatze mit grauem Haarkranz + Brille
    for (const s of [-1, 1]) { X.beginPath(); X.ellipse(s * .44 * hw, hy - .12 * HH, .14 * hw, .26 * HH, 0, 0, 2 * PI); X.fillStyle = col('#d8d6dc', 0, 0); X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.3 * hw, hy + .02 * HH); X.lineTo(.42 * hw, hy + .02 * HH); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    for (const cx of [-.12, .26]) { ell(cx * hw * (f || 1), hy + .02 * HH, .12 * hw, .1 * HH); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); }
    X.restore(); return; }
  if (t === 'goggles') { // Forscher: Zylinder
    X.restore(); return _hat3('tophat', hy, HH, hw, f, lift); }
  X.restore(); return _hat3(t, hy, HH, hw, f, lift);
};
// ---------- colors ----------
function hexLerp(a, b, u) { const A = hx(a), B = hx(b); const c = A.map((v, i) => Math.round(v + (B[i] - v) * u)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); }
function hsl2hex(h, s, l) { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); }
function strandCol(mode, i, dark) {
  if (mode === 'plastic') return hsl2hex((i * 47 + T * 70) % 360, 70, 72);
  if (mode === 'lead') return i % 3 ? '#c9ced8' : '#e6e9f0';
  const base = i % 3 ? '#e9eef8' : '#ffffff'; return dark > 0 ? hexLerp(base, i % 2 ? '#3e3830' : '#5a5040', dark) : base;
}
// ---------- items ----------
const _item3 = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'tinsel') { const m = p.tm || 'silver'; for (let i = 0; i < 9; i++) { const sw = m === 'lead' ? 0 : Math.sin(T * 3 + i) * .04; X.beginPath(); X.moveTo(r[0] - .08 + i * .02, r[1]); X.quadraticCurveTo(r[0] - .08 + i * .02 + sw, r[1] + .25, r[0] - .1 + i * .025 + sw * 2, r[1] + (m === 'lead' ? .62 : .5));
      X.strokeStyle = col(strandCol(m, i, p.dk || 0), 0, 0); X.lineWidth = .014; X.stroke(); }
    ell(r[0], r[1], .05, .04); X.fillStyle = col('#fdf0e3', 0, 0); X.fill(); return; }
  if (t === 'loupe') { X.save(); X.translate(r[0] + .1, r[1] - .12); X.beginPath(); X.moveTo(-.1, .12); X.lineTo(0, 0); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .05; X.stroke();
    ell(.07, -.08, .12, .12); X.fillStyle = 'rgba(200,230,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); return; }
  if (t === 'crate') { X.save(); X.translate((l[0] + r[0]) / 2, (l[1] + r[1]) / 2 - .05); rect(-.32, -.36, .64, .4); X.fillStyle = col('#9a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    for (let i = 0; i < 4; i++) { ell(-.2 + i * .13, -.38, .07, .05); X.fillStyle = col('#d0783a', 0, 0); X.fill(); X.stroke(); }
    X.scale(p.face || 1, 1); X.font = '800 .11px Poppins'; X.textAlign = 'center'; X.fillStyle = '#f6e6c8'; X.fillText('KUPFER', 0, -.12); X.restore(); X.textAlign = 'left'; return; }
  if (t === 'lbox') { X.save(); X.translate(r[0] + .05, r[1] - .12); rect(-.17, -.12, .34, .24); X.fillStyle = col(p.bc || '#2f5aa0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    X.scale(p.face || 1, 1); X.font = '800 .07px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('LAMETTA', 0, .025); X.restore(); X.textAlign = 'left'; return; }
  return _item3(t, hands, h, p);
};
const opa = (o) => Object.assign({ c: '#6a5a4a', hat: 'opa', belt: null, shoe: '#2a1e16', seed: 71, h: 1.7, expr: 'neutral' }, o);
const prof = (o) => Object.assign({ c: '#2a2630', hat: 'tophat', belt: null, shoe: '#1e1a20', seed: 72, h: 1.78, expr: 'neutral' }, o);
const worker = (o) => Object.assign({ c: '#4a6a8a', hat: 'cap', belt: '#3a2a1e', shoe: '#2a1e16', seed: 73, h: 1.74, expr: 'smile' }, o);
const vlady = (o) => lady(Object.assign({ c: '#6a2a4a' }, o));

// ---------- props ----------
function ltree(x, z, s = 1, o = {}) {
  const mode = o.mode || 'silver', amt = o.amt ?? 1, dark = o.dark || 0;
  setLayer(z, 0); rect(x - .12 * s, -.5 * s, .24 * s, .5 * s); X.fillStyle = col('#4a3020'); X.fill();
  const tiers = [];
  for (let k = 0; k < 3; k++) { const w = (2.0 - k * .55) * s, yb = -.4 * s - k * .8 * s, yt = yb - 1.4 * s; tiers.push([w, yb, yt]);
    X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yt); X.lineTo(x + w / 2, yb); X.closePath(); X.fillStyle = col(['#1f5a3a', '#256a44', '#2c7a4c'][k]); X.fill(); ink(2.2, PLUM); }
  for (let i = 0; i < 7; i++) { const yy = -.7 * s - rnd(i * 3 + 1) * 2.0 * s, ww = (1 - (-yy / s - .4) / 2.6) * .7 * s; const xx = x + (rnd(i * 7 + 2) - .5) * 2 * ww; ell(xx, yy, .08 * s, .08 * s); X.fillStyle = ['#d23a3a', '#f0c030', '#3a6ad0'][i % 3]; X.fill(); ink(1.4, PLUM); }
  if (o.candles) for (let i = 0; i < 6; i++) { const yy = -.8 * s - i * .38 * s, xx = x + (i % 2 ? .32 : -.36) * s * (1 - i * .14); candle(xx, z - .01, .14 * s, yy); }
  // Lametta-Fäden
  const n = Math.round(70 * amt); setLayer(z - .02, 0);
  for (let i = 0; i < n; i++) { const k = i % 3, [w, yb, yt] = tiers[k]; const v = .25 + rnd(i * 5 + 3) * .75; const yy = lerp(yt, yb, v) + .02 * s; const half = w / 2 * v * .92; const xx = x + (rnd(i * 11 + 7) * 2 - 1) * half;
    const L = (mode === 'lead' ? .55 : .38 + rnd(i) * .12) * s * (o.len || 1); const sw = mode === 'lead' ? 0 : Math.sin(T * (mode === 'plastic' ? 3.5 : 2) + i) * (mode === 'plastic' ? .07 : .035) * s;
    X.beginPath(); X.moveTo(xx, yy); X.quadraticCurveTo(xx + sw * .5, yy + L * .5, xx + sw, yy + L); X.strokeStyle = col(strandCol(mode, i, dark), 0, 0); X.lineWidth = .016 * s; X.stroke(); }
  if (mode !== 'lead' && dark < .5 || mode === 'plastic') for (let i = 0; i < 14; i++) { const a = Math.max(0, Math.sin(T * 4 + i * 2.1)); if (a < .5) continue; const k = i % 3, [w, yb, yt] = tiers[k], v = .4 + rnd(i * 9) * .5; const yy = lerp(yt, yb, v) + .2 * s, xx = x + (rnd(i * 13) * 2 - 1) * w / 2 * v * .85;
    X.save(); X.translate(xx, yy); X.rotate(T + i); X.scale(a * .9, a * .9); starShape(0, 0, .07 * s); X.fillStyle = '#ffffff'; X.fill(); X.restore(); }
  setLayer(z, 0); starShape(x, -2.85 * s, .2 * s); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM);
  if (o.candles) lightPool(x, -1.6 * s, z, 2.4 * s, '255,200,120', .3);
}
function elemTile(x, y, z, s, sym, name, num, c, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.55, 1, 1.1); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.textAlign = 'center'; X.fillStyle = PLUM; X.font = '800 .16px Poppins'; X.fillText(num, -.3, -.34); X.font = '800 .52px Poppins'; X.fillText(sym, 0, .14); X.font = '800 .15px Poppins'; X.fillText(name, 0, .42);
  X.restore(); X.textAlign = 'left'; }
function barChart(z, k) { setLayer(z, 0); const y0 = -1.0; // Kupfer vs Silber
  rect(-1.1, y0 - 2.4 * k, .9, 2.4 * k); X.fillStyle = '#d0783a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  rect(.4, y0 - .06 * k, .9, .06 * k + .001); X.fillStyle = '#e8eef8'; X.fill(); X.stroke();
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('KUPFER', -.65, y0 + .35); X.fillText('SILBER', .85, y0 + .35);
  if (k > .6) { X.fillStyle = '#ffe14d'; X.font = '800 .34px Poppins'; X.fillText('≈ 99 %', -.65, y0 - 2.4 * k - .15); X.fillText('≈ 1 %', .85, y0 - .3); } X.textAlign = 'left'; }
function warnSign(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(Math.sin(T * 6) * .05);
  X.beginPath(); X.moveTo(0, -.6); X.lineTo(.62, .45); X.lineTo(-.62, .45); X.closePath(); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .07; X.lineJoin = 'round'; X.stroke();
  ell(0, .02, .17, .15); X.fillStyle = PLUM; X.fill(); rect(-.1, .12, .2, .12); X.fill(); ell(-.06, .0, .045, .05); X.fillStyle = '#ffd23a'; X.fill(); ell(.06, .0, .045, .05); X.fill();
  X.restore(); }
function boxStack(x, z, n, s = 1) { setLayer(z, 0); let i = 0; for (let r = 0; i < n; r++) for (let c = 0; c < 6 - r && i < n; c++, i++) {
  const bx = x + (c - (5 - r) / 2) * .36 * s, by = -r * .26 * s; rect(bx - .17 * s, by - .26 * s, .34 * s, .26 * s); X.fillStyle = col(['#2f5aa0', '#c8282e', '#2f8a4a'][i % 3]); X.fill(); ink(1.8, PLUM);
  rect(bx - .12 * s, by - .17 * s, .24 * s, .07 * s); X.fillStyle = col('#e8eef8'); X.fill(); } }
function factory(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2a30'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#6a6a72'); X.fill();
  for (let r = 0; r < 12; r++) for (let i = -10; i < 10; i++) { rect(i * 1.4 + (r % 2) * .7, -r * .6 - .6, 1.36, .56); X.fillStyle = col(['#7a4a3a', '#6e4234', '#84503e'][(r + i + 40) % 3]); X.fill(); }
  for (const wx of [-2.6, 0, 2.6]) { const lit = o.off ? 0 : 1; setLayer(7.9, 0); rect(wx - .8, -4.6, 1.6, 1.8); X.fillStyle = col(lit ? '#c9dcef' : '#20263a'); X.fill(); ink(2.6, PLUM);
    X.beginPath(); for (let i = 1; i < 4; i++) { X.moveTo(wx - .8 + i * .4, -4.6); X.lineTo(wx - .8 + i * .4, -2.8); } X.moveTo(wx - .8, -3.7); X.lineTo(wx + .8, -3.7); X.strokeStyle = col('#3a3a44'); lw(3); X.stroke(); }
  floorBoards('#5a5a5e', '#48484c');
  if (o.machine !== false) { setLayer(1.5, 0); rect(-1.2, -1.3, 2.4, 1.3); fillInk(col('#4a6a7a'), 2.6, PLUM);
    for (const cx of [-.6, .6]) { const a = o.off ? 0 : T * 4; X.save(); X.translate(cx, -1.3); X.rotate(a); ell(0, 0, .35, .35); X.fillStyle = col('#a8b0bc'); X.fill(); ink(2.4, PLUM); rect(-.05, -.35, .1, .7); X.fillStyle = col('#5a6470'); X.fill(); X.restore(); }
    setLayer(1.45, 0); for (let i = 0; i < 12; i++) { const xx = -1 + i * .18, sw = o.off ? 0 : Math.sin(T * 3 + i) * .02; X.beginPath(); X.moveTo(xx, -1.0); X.lineTo(xx + sw, -.2); X.strokeStyle = col(i % 2 ? '#c9ced8' : '#eef0f4'); lw(2); X.stroke(); } }
}
function trashBin(x, z, s, k = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-.5, -1.3); X.lineTo(.5, -1.3); X.lineTo(.42, 0); X.lineTo(-.42, 0); X.closePath(); X.fillStyle = col('#c8282e'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.save(); X.translate(-.55, -1.32); X.rotate(-.5 * k); rect(0, -.1, 1.1, .1); X.fillStyle = col('#9a1e24'); X.fill(); X.stroke(); X.restore();
  X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('SONDER-', 0, -.75); X.fillText('MÜLL', 0, -.52); X.restore(); X.textAlign = 'left'; }
function deDot(k) { // Roth bei Nürnberg auf der Karte
  if (k <= 0) return; setLayer(-2.42, 0); const x = MX(11.1), y = -2.25 + MY(49.25); X.save(); X.translate(x, y); X.scale(k, k);
  ell(0, 0, .12, .12); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }

// ---------- worlds ----------
function oldParlor(o = {}) { room(Object.assign({ wall: '#6a4a5a', wall2: '#5c3e4e', winX: 3.4 }, o)); }
function farWorld(o = {}) {
  if (o.room) return room(o); if (o.study) return study(); if (o.board) return blackboard(); if (o.factory) return factory(o); if (o.street) return street(); if (o.modern) return modernRoom();
  return snowVillage();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bk = B('kerzen'), bs = B('silber'), bm = B('mythos'), bd = B('dunkel'), bw = B('why'), bg = B('gift'), br = B('roth'), bhe = B('heute'), bp = B('payoff');
  const tLam = w('Lametta'), tStimmt = w('Stimmt'), tAber = w('Aber'), tBlei = w('Blei', bh.s),
    t19 = w('19', bk.s), tKerzen = w('Kerzen'), tFaeden = w('Fäden', bk.s), tLicht = w('Licht'),
    t1879 = w('1879'), tKupfer = w('Kupfer', bs.s), tVers = w('versilbert'), tFast = w('Fast'), tSilber1 = w('Silber', bs.s + 5),
    tUebr = w('Übrigens'), t1610 = w('1610'), tNbg = w('Nürnberg'), tBelegt = w('Belegt'),
    tProb = w('Problem'), tLaeuft = w('läuft', bd.s), tFleckig = w('fleckig'), tUndD = w('Und', bd.s), tWK = w('Weltkrieg'), tKrieg = w('Krieg', bd.s + 2),
    tWeiss = w('Weißt'), tSchnur = w('schnurgerade'), tWegen = w('Wegen'), tStann = w('Stanniol'), tZinn = w('Zinn'), tBlei2 = w('Blei', bw.s + 6), tEs = w('Es', bw.s), tGewicht = w('Gewicht'), tGlatt = w('glatt'),
    tNur = w('Nur', bg.s), tGiftig = w('giftig'), tKinder = w('Kinder'), tMund = w('Mund'), tUSA = w('USA'), t1972 = w('1972'), tFrei = w('freiwillig'),
    tDE = w('Deutschland', br.s), tNie = w('nie', br.s), tAberR = w('Aber', br.s), tMode = w('Mode'), tDie = w('Die', br.s), tRoth = w('Roth'), t50 = w('50'), tAm = w('Am', br.s), tHundert = w('hundert'), tIm = w('Im', br.s + 5), t2015 = w('2015'), tSchluss = w('Schluss'),
    tPlastik = w('Plastik'), tAlu = w('Alu-Schicht'), tUndH = w('Und', bhe.s), tSonder = w('Sondermüll'),
    tWirk = w('wirklich'), tOpa = w('Opa', bp.s), tRecht = w('recht'), tEr = w('Er', bp.s), tVermisst = w('vermisst'), tBleiP = w('Blei', bp.s);
  KICKS = [{ t: tLam, a: 8 }, { t: tStimmt, a: 9 }, { t: tBlei, a: 12 }, { t: tKerzen, a: 7 }, { t: tKupfer, a: 8 }, { t: tFast, a: 7 }, { t: t1610, a: 8 }, { t: tBelegt, a: 10 },
    { t: tLaeuft, a: 7 }, { t: tWK, a: 10 }, { t: tWegen, a: 12 }, { t: tZinn, a: 7 }, { t: tGewicht, a: 8 }, { t: tGiftig, a: 11 }, { t: t1972, a: 8 }, { t: tNie, a: 9 }, { t: tMode, a: 7 },
    { t: t50, a: 9 }, { t: tHundert, a: 8 }, { t: tSchluss, a: 12 }, { t: tPlastik, a: 8 }, { t: tSonder, a: 9 }, { t: tRecht, a: 10 }, { t: tBleiP, a: 14 }];
  TREMORS = [{ a: tBlei - .05, b: tBlei + .7, amp: 2.2 }, { a: tWK - .1, b: tWK + .8, amp: 2.4 }, { a: tWegen - .05, b: tWegen + .7, amp: 2.6 }, { a: tGiftig - .05, b: tGiftig + .6, amp: 1.8 }, { a: tSchluss - .05, b: tSchluss + .8, amp: 2.4 }, { a: tBleiP - .05, b: tBleiP + .9, amp: 2.6 }];
  DANGER = [tGiftig + .05, tSchluss + .05];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const TZ = -1.1; // Baum-Tiefe
  SHOTS = [
    // HOOK 1: Opa – früher war mehr Lametta
    { s: 0, e: tAber - .05, light: () => ({ night: .5, gold: .35 }), cam: C(0, tAber, -10.4, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { amt: .12 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: t > tStimmt ? 'cheer' : 'idle', expr: 'grin' }));
        label(0, -4.95, -2.2, 0, 'FRÜHER WAR', .48, '#ffffff'); label(0, -4.35, -2.2, .3, 'MEHR LAMETTA', .48, '#ffffff');
        if (t > tStimmt - .1) stampText(0, -3.7, -2.15, tStimmt, 'STIMMT!', .46, '#ffe14d'); } },
    // HOOK 2: … und mehr Blei
    { s: tAber - .05, e: bk.s, light: () => ({ night: .5, gold: .3 }), cam: C(tAber, bk.s, -10.0, -9.2, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: t > tBlei ? 'shock' : 'cheer', expr: t > tBlei ? 'shock' : 'grin' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: t > tBlei ? 'shock' : 'idle', expr: t > tBlei ? 'shock' : 'smile' }));
        elemTile(0, -3.3, -2.3, .75, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tBlei));
        label(0, -4.85, -2.2, tAber - .1, 'ABER FRÜHER WAR AUCH…', .36, '#ffffff');
        if (t > tBlei - .1) stampText(0, -4.15, -2.15, tBlei, 'MEHR BLEI DRIN!', .46, '#ff8a6a'); } },
    // KERZEN: 19. Jh., echte Kerzen, glitzernde Fäden
    { s: bk.s, e: bs.s, light: () => ({ night: .75, gold: .35 }), cam: C(bk.s, bs.s, -10.4, -9.4, -2),
      draw: t => { oldParlor({}); bgPass({ room: true, wall: '#6a4a5a', wall2: '#5c3e4e' }); warmGlow(.6); ltree(0, TZ, 1.15, { amt: ramp(t, tFaeden - .2, .8) * 1.0 + .01, candles: true });
        person(prof({ x: -1.65, z: -2.62, face: 1, pose: 'idle', expr: 'smile' })); person(vlady({ x: 1.65, z: -2.64, face: -1, pose: t > tFaeden ? 'cheer' : 'hold', item: t > tFaeden ? null : 'tinsel', expr: 'grin' }));
        person(kid({ x: -.75, z: -2.5, face: 1, pose: t > tLicht ? 'cheer' : 'idle', expr: 'grin', h: 1.1 }));
        label(0, -4.85, -2.2, t19 - .1, '19. JAHRHUNDERT', .46, '#ffffff');
        if (t > tKerzen - .1 && t < tFaeden - .1) stampText(0, -4.15, -2.15, tKerzen, 'ECHTE KERZEN!', .44, '#ffe14d');
        if (t > tFaeden - .1) stampText(0, -4.15, -2.15, tFaeden, 'GLITZER-FÄDEN', .44, '#ffffff'); } },
    // SILBER 1: Analyse 1879
    { s: bs.s, e: tFast - .05, light: () => ({ gold: .35, night: .2 }), cam: C(bs.s, tFast, -10.4, -9.6, 2),
      draw: t => { bgPass({ study: true });
        person(prof({ x: -1.1, z: -2.6, face: 1, pose: 'hold', item: 'loupe', expr: t > tKupfer ? 'grin' : 'neutral' }));
        person(vlady({ x: 1.5, z: -2.62, face: -1, pose: 'hold', item: 'tinsel', expr: 'smile' }));
        label(0, -4.85, -2.2, t1879 - .2, 'ANALYSE 1879', .5, '#ffffff');
        if (t > tKupfer - .1) stampText(0, -4.15, -2.15, tKupfer, 'KUPFER…', .46, '#ff9a5a');
        if (t > tVers - .1) label(0, -3.5, -2.2, tVers, 'HAUCHDÜNN VERSILBERT', .32, '#e8eef8'); } },
    // SILBER 2: 99 % Kupfer, 1 % Silber
    { s: tFast - .05, e: bm.s, light: () => ({ gold: .3 }), cam: C(tFast, bm.s, -10.2, -9.6, -2),
      draw: t => { bgPass({ board: true }); setLayer(-2.45, 0); barChart(-2.45, eob((t - tFast) / .8));
        person(prof({ x: -1.6, z: -2.3, face: 1, pose: 'point', expr: 'grin', h: 1.4 }));
        label(0, -4.85, -2.2, tFast - .1, 'FAST NUR KUPFER', .46, '#ffffff');
        if (t > tSilber1 - .1) stampText(0, -4.15, -2.15, tSilber1, 'BISSCHEN SILBER', .42, '#e8eef8'); } },
    // MYTHOS: 1610 Nürnberg? nicht belegt
    { s: bm.s, e: bd.s, light: () => ({ gold: .3 }), cam: C(bm.s, bd.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ board: true }); calPage(0, -2.7, -2.4, 1.15, '1610', 'NÜRNBERG?', ramp(t, tBelegt, .5)); qmarks(0, -3.9, -2.3, t1610 + .2, 3, .3);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'point', expr: 'smile' })); person(prof({ x: 1.6, z: -2.64, face: -1, pose: t > tBelegt ? 'shock' : 'idle', expr: t > tBelegt ? 'worried' : 'neutral' }));
        label(0, -4.85, -2.2, tUebr - .1, 'STEHT ÜBERALL:', .46, '#ffffff');
        if (t > tBelegt - .1) stampText(0, -1.0, -2.15, tBelegt, 'NICHT BELEGT', .46, '#ff6a5a'); } },
    // DUNKEL 1: Silber läuft an
    { s: bd.s, e: tUndD - .05, light: () => ({ night: .6, gold: .3 }), cam: C(bd.s, tUndD, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, wall: '#6a4a5a', wall2: '#5c3e4e' }); warmGlow(.4); const dk = ramp(t, tLaeuft, tFleckig - tLaeuft + .3); ltree(0, TZ, 1.15, { amt: 1, dark: dk, candles: true });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: dk > .4 ? 'shock' : 'idle', expr: dk > .4 ? 'shock' : 'smile' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: dk > .4 ? 'shock' : 'idle', expr: dk > .4 ? 'worried' : 'grin' }));
        label(0, -4.85, -2.2, tProb - .1, 'DAS PROBLEM:', .46, '#ffffff');
        if (t > tLaeuft - .1) stampText(0, -4.15, -2.15, tLaeuft, 'SILBER LÄUFT AN', .42, '#ffe14d'); } },
    // DUNKEL 2: Erster Weltkrieg – Kupfer wird gebraucht
    { s: tUndD - .05, e: bw.s, light: () => ({ gold: .1 }), cam: C(tUndD, bw.s, -10.4, -9.6, 2),
      draw: t => { bgPass({ street: true }); const u = ramp(t, tWK, 1.6);
        person(worker({ x: lerp(-.6, 2.9, u), z: -2.6, face: 1, pose: 'carry', item: 'crate', hat: 'helmet', c: '#5a6a4a', expr: 'neutral', walk: u > 0 && u < 1 ? T * 8 : null }));
        person(vlady({ x: -1.6, z: -2.66, face: 1, pose: t > tKrieg ? 'shock' : 'idle', expr: t > tKrieg ? 'worried' : 'smile', hat: 'scarf' }));
        label(0, -4.85, -2.2, tWK - .2, 'ERSTER WELTKRIEG', .46, '#ffffff');
        if (t > tKrieg - .1) stampText(0, -4.15, -2.15, tKrieg, 'KUPFER FÜR DEN KRIEG', .38, '#ff8a6a'); } },
    // WHY 1: warum so schwer und schnurgerade?
    { s: bw.s, e: tWegen - .05, light: () => ({ night: .5, gold: .35 }), cam: C(bw.s, tWegen, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 }); qmarks(0, -3.75, -2.3, tWeiss + .2, 3, .3);
        person(kid({ x: -1.6, z: -2.62, face: 1, pose: 'point', expr: 'worried' })); person(opa({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tWeiss - .1, 'WARUM HING ES…', .46, '#ffffff');
        if (t > tSchnur - .1) stampText(0, -4.15, -2.15, tSchnur, 'SO SCHNURGERADE?', .42, '#ffe14d'); } },
    // WHY 2: wegen Blei – Stanniol = Zinn + Blei
    { s: tWegen - .05, e: tEs - .05, light: () => ({ gold: .3 }), cam: C(tWegen, tEs, -10.0, -9.4, 2),
      draw: t => { bgPass({ board: true });
        elemTile(0, -2.7, -2.4, 1.3, 'Pb', 'BLEI', '82', '#b8c0cc', t < tStann - .1 ? gk(tWegen) : 0);
        if (t > tStann - .15) { elemTile(-.85, -2.6, -2.4, .95, 'Sn', 'ZINN', '50', '#d8dce4', gk(tStann)); label(0, -2.5, -2.38, tZinn + .2, '+', .6, '#ffffff'); elemTile(.85, -2.6, -2.4, .95, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tStann + .25)); }
        person(opa({ x: -1.55, z: -2.3, face: 1, pose: 'point', expr: 'grin', h: 1.3 }));
        if (t < tStann - .1) stampText(0, -4.4, -2.15, tWegen, 'WEGEN BLEI!', .55, '#ff8a6a');
        else { label(0, -4.85, -2.2, tStann - .1, 'STANNIOL =', .5, '#ffffff'); if (t > tZinn - .1) label(0, -4.2, -2.2, tZinn, 'ZINN + BLEI', .4, '#ffe14d'); } } },
    // WHY 3: läuft nicht an, Gewicht zieht glatt
    { s: tEs - .05, e: bg.s, light: () => ({ night: .45, gold: .35 }), cam: C(tEs, bg.s, -9.6, -9.0, -2),
      draw: t => { bgPass({ room: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.5, len: 1 + .25 * ramp(t, tGewicht, .5) });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: 'grin' })); person(opa({ x: 1.6, z: -2.62, face: -1, pose: t > tGlatt ? 'cheer' : 'idle', expr: 'grin' }));
        label(0, -4.85, -2.2, tEs - .1, 'LÄUFT NICHT AN', .46, '#ffffff');
        if (t > tGewicht - .1) stampText(0, -4.15, -2.15, tGewicht, 'GEWICHT ZIEHT GLATT', .38, '#ffe14d'); } },
    // GIFT 1: Blei ist giftig – Kinder, Mund
    { s: bg.s, e: tUSA - .4, light: () => ({ night: .45, gold: .3 }), cam: C(bg.s, tUSA - .4, -10.2, -9.4, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.3); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 });
        warnSign(0, -3.4, -2.3, .7, gk(tGiftig));
        person(kid({ x: -1.4, z: -2.6, face: 1, pose: t > tMund ? 'up' : 'hold', item: 'tinsel', tm: 'lead', expr: 'grin' })); person(vlady({ x: 1.6, z: -2.62, face: -1, pose: t > tMund ? 'shock' : 'idle', expr: t > tGiftig ? 'shock' : 'smile' }));
        label(0, -4.85, -2.2, tNur - .1, 'NUR:', .5, '#ffffff');
        if (t > tGiftig - .1) stampText(0, -4.15, -2.15, tGiftig, 'BLEI IST GIFTIG!', .44, '#ff6a5a'); } },
    // GIFT 2: USA 1972 – freiwillig gestoppt
    { s: tUSA - .4, e: br.s, light: () => ({ gold: .2 }), cam: C(tUSA - .4, br.s, -10.4, -9.6, -2),
      draw: t => { const off = t > tFrei; bgPass({ factory: true, off }); const done = ramp(t, tFrei, .5);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: off ? 'point' : 'idle', expr: off ? 'grin' : 'neutral' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: off ? 'cheer' : 'idle', hat: 'fedora', c: '#6a5a4a', seed: 74, expr: 'smile' }));
        if (done > 0) { setLayer(-2.3, 0); X.save(); X.translate(0, -2.0); X.scale(done, done); ell(0, 0, .6, .6); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText('STOP', 0, .1); X.restore(); X.textAlign = 'left'; }
        label(0, -4.85, -2.2, tUSA - .2, 'USA 1972', .56, '#ffffff');
        if (t > tFrei - .1) stampText(0, -4.15, -2.15, tFrei, 'FREIWILLIG GESTOPPT', .4, '#ffe14d'); } },
    // ROTH 1: Deutschland – nie verboten
    { s: br.s, e: tAberR - .05, light: () => ({ gold: .3 }), cam: C(br.s, tAberR, -10.2, -9.6, 2),
      draw: t => { bgPass({ board: true }); deMap(-2.45, -2.25, {});
        person(opa({ x: -1.6, z: -2.4, face: 1, pose: 'cheer', expr: 'grin', h: 1.25 })); person(kid({ x: 1.6, z: -2.4, face: -1, pose: 'idle', expr: 'smile', h: 1.0 }));
        label(0, -4.95, -2.2, br.s, 'IN DEUTSCHLAND:', .44, '#ffffff');
        if (t > tNie - .1) stampText(0, -4.3, -2.15, tNie, 'NIE VERBOTEN', .46, '#ffe14d'); } },
    // ROTH 2: aus der Mode
    { s: tAberR - .05, e: tDie - .05, light: () => ({ gold: .3 }), cam: C(tAberR, tDie, -10.0, -9.4, -2),
      draw: t => { bgPass({ modern: true }); const off = ramp(t, tMode - .2, 1.0); ltree(0, TZ, 1.15, { mode: 'lead', amt: 1.4 * (1 - off) + .02 });
        person(vlady({ x: -1.5, z: -2.62, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: 'neutral', c: '#3a6a8a', hat: 'hair' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, tAberR - .1, 'ABER:', .5, '#ffffff');
        if (t > tMode - .1) stampText(0, -4.15, -2.15, tMode, 'AUS DER MODE', .46, '#ff8a6a'); } },
    // ROTH 3: letzte Fabrik in Roth, bis zu 50 Tonnen
    { s: tDie - .05, e: tAm - .05, light: () => ({ gold: .25 }), cam: C(tDie, tAm, -10.4, -9.6, 2),
      draw: t => { bgPass({ factory: true, machine: false }); boxStack(0, -2.45, Math.round(21 * ramp(t, t50 - .4, .8)), 1.0);
        person(worker({ x: -1.45, z: -2.6, face: 1, pose: t > t50 ? 'cheer' : 'idle', expr: 'grin' })); person(worker({ x: 1.55, z: -2.62, face: -1, pose: 'hold', item: 'lbox', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'grin' }));
        label(0, -4.85, -2.2, tRoth - .1, 'LETZTE FABRIK: ROTH', .4, '#ffffff');
        if (t > t50 - .1) stampText(0, -4.15, -2.15, t50, 'BIS 50 TONNEN/JAHR', .4, '#ffe14d'); } },
    // ROTH 4: am Ende ein paar hundert Kilo
    { s: tAm - .05, e: tIm - .05, light: () => ({ gold: .15, night: .25 }), cam: C(tAm, tIm, -10.0, -9.4, -2),
      draw: t => { bgPass({ factory: true, machine: false }); boxStack(0, -2.45, Math.max(1, Math.round(21 * (1 - ramp(t, tAm, tHundert - tAm + .2)))), 1.0);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: 'idle', expr: t > tHundert ? 'worried' : 'neutral' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: 'idle', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'worried' }));
        label(0, -4.85, -2.2, tAm - .1, 'AM ENDE:', .5, '#ffffff');
        if (t > tHundert - .1) stampText(0, -4.15, -2.15, tHundert, 'PAAR HUNDERT KILO', .42, '#ff8a6a'); } },
    // ROTH 5: Dezember 2015 – Schluss
    { s: tIm - .05, e: bhe.s, light: () => ({ night: .7 }), cam: C(tIm, bhe.s, -10.2, -9.2, 2), fx: () => snowfall(60),
      draw: t => { const off = t > tSchluss - .05; bgPass({ factory: true, off }); calPage(0, -2.7, -2.4, .9, '2015', 'DEZEMBER', off ? ramp(t, tSchluss, .5) : 0);
        person(worker({ x: -1.6, z: -2.6, face: 1, pose: off ? 'shock' : 'idle', expr: off ? 'shock' : 'worried', hat: 'beanie' })); person(worker({ x: 1.6, z: -2.62, face: -1, pose: off ? 'shock' : 'idle', hat: 'hair', c: '#8a4a3a', seed: 75, expr: 'worried' }));
        label(0, -4.85, -2.2, tIm - .1, 'DEZEMBER 2015', .5, '#ffffff');
        if (t > tSchluss - .1) stampText(0, -4.15, -2.15, tSchluss, 'SCHLUSS!', .55, '#ff6a5a'); } },
    // HEUTE 1: Plastik mit Alu
    { s: bhe.s, e: tUndH - .05, light: () => ({ night: .35, gold: .25 }), cam: C(bhe.s, tUndH, -10.2, -9.4, -2),
      draw: t => { bgPass({ modern: true }); ltree(0, TZ, 1.15, { mode: 'plastic', amt: 1.3 });
        person(vlady({ x: -1.6, z: -2.62, face: 1, pose: 'cheer', expr: 'grin', c: '#3a6a8a', hat: 'hair' })); person(kid2({ x: 1.6, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        label(0, -4.85, -2.2, bhe.s, 'HEUTE:', .5, '#ffffff');
        if (t > tPlastik - .1) stampText(0, -4.15, -2.15, tPlastik, 'PLASTIK + ALU', .46, '#7fe0ff'); } },
    // HEUTE 2: altes Bleilametta in den Sondermüll
    { s: tUndH - .05, e: bp.s, light: () => ({ gold: .2 }), cam: C(tUndH, bp.s, -10.2, -9.6, 2),
      draw: t => { bgPass({ street: true }); trashBin(.5, -2.5, 1.0, ramp(t, tSonder - .4, .4));
        const th = ramp(t, tSonder - .3, .5); person(opa({ x: -1.5, z: -2.62, face: 1, pose: th > .5 ? 'point' : 'hold', item: th > .5 ? null : 'lbox', bc: '#6a6a72', expr: 'worried' }));
        if (th > 0 && th < 1) { setLayer(-2.45, 0); const bx = lerp(-1.1, .5, th), by = -1.1 - Math.sin(th * PI) * .9; rect(bx - .17, by - .12, .34, .24); X.fillStyle = col('#6a6a72'); X.fill(); ink(2, PLUM); }
        label(0, -4.85, -2.2, tUndH - .1, 'ALTES BLEILAMETTA?', .42, '#ffffff');
        if (t > tSonder - .1) stampText(0, -4.15, -2.15, tSonder, 'SONDERMÜLL!', .5, '#ffe14d'); } },
    // PAYOFF 1: früher war wirklich mehr Lametta
    { s: bp.s, e: tOpa - .05, light: () => ({ night: .5, gold: .35 }), cam: C(bp.s, tOpa, -10.2, -9.4, -2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.4); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -1.6, z: -2.6, face: 1, pose: 'point', expr: 'worried' })); person(kid({ x: 1.6, z: -2.62, face: -1, pose: 'idle', expr: 'smile' }));
        label(0, -4.85, -2.2, bp.s, 'FRÜHER WAR WIRKLICH…', .42, '#ffffff');
        if (t > tWirk) stampText(0, -4.15, -2.15, tWirk + .3, 'MEHR LAMETTA', .48, '#ffe14d'); } },
    // PAYOFF 2: Opa hatte recht
    { s: tOpa - .05, e: tEr - .05, light: () => ({ night: .5, gold: .4 }), cam: C(tOpa, tEr, -9.8, -9.2, 2),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.45); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -.9, z: -2.6, face: 1, pose: t > tRecht ? 'cheer' : 'idle', expr: 'grin', jump: t > tRecht ? -Math.abs(Math.sin(T * 7)) * .08 : 0 })); person(kid({ x: 1.4, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        sparkle(-.9, -1.9, -2.4, tRecht, .5, 6);
        if (t > tRecht - .1) stampText(0, -4.5, -2.15, tRecht, 'OPA HATTE RECHT!', .46, '#ffe14d'); } },
    // PAYOFF 3: er vermisst eigentlich Blei
    { s: tEr - .05, e: bp.e, light: () => ({ night: .5, gold: .4 }), cam: t => keys(t, [{ t: tEr, x: 0, y: -1.5, z: -9.8, hy: 250, roll: -1 }, { t: tBleiP + .3, x: 0, y: -1.6, z: -9.0, hy: 250, roll: 2 }, { t: bp.e, x: 0, y: -1.6, z: -8.8, hy: 250, roll: 3 }]),
      draw: t => { bgPass({ room: true, pic: true, wall: '#5a6a7a', wall2: '#4e5e6e' }); warmGlow(.45); ltree(0, TZ, 1.15, { mode: 'plastic', amt: .35 });
        person(opa({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'tinsel', tm: 'lead', expr: t > tBleiP ? 'shock' : 'smile' })); person(kid({ x: 1.4, z: -2.62, face: -1, pose: t > tBleiP ? 'shock' : 'idle', expr: t > tBleiP ? 'shock' : 'smile' }));
        elemTile(.25, -3.2, -2.3, .7, 'Pb', 'BLEI', '82', '#b8c0cc', gk(tBleiP));
        label(0, -4.85, -2.2, tEr - .1, 'ER VERMISST…', .5, '#ffffff');
        if (t > tBleiP - .1) stampText(0, -4.15, -2.15, tBleiP, 'BLEI!', .62, '#ff8a6a'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1690; sh.cam = t => { const c = c0(t); c.z -= 2.5; return c; }; }
}
build();
window.render = render;
