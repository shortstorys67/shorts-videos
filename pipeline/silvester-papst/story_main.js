// Warum heißt Silvester Silvester? Generische Bohnenkopf-Figuren (Bischof, Kaiser als Legendenfigur, Mönch, Gelehrter, Partygäste) –
// keine Porträts realer Personen, keine Marken/Logos.
// ---------- Figuren ----------
const papst = o => Object.assign({ c: '#f0e6d0', hat: 'mitre', belt: '#c8282e', shoe: '#7a2a2a', seed: 901, h: 1.8, expr: 'smile', item: 'staff' }, o);
const bischof2 = o => Object.assign({ c: '#2a4a8a', hat: 'mitre', belt: '#d4a020', shoe: '#2a2230', seed: 903, h: 1.78, expr: 'neutral', item: 'staff' }, o);
const imperator = o => Object.assign({ c: '#6a2a8a', hat: 'laurel', belt: '#d4a020', shoe: '#7a4e2e', seed: 905, h: 1.82, expr: 'grin' }, o);
const roemerin = o => Object.assign({ c: '#5a7aa8', hat: 'veil', belt: '#c8a060', shoe: '#5a3a22', seed: 907, h: 1.66, expr: 'grin' }, o);
const roemer = o => Object.assign({ c: '#c8884a', hat: 'hood', belt: '#5a3a22', shoe: '#5a3a22', seed: 909, h: 1.76, expr: 'grin' }, o);
const moench = o => Object.assign({ c: '#6a4a30', hat: 'tonsure', belt: '#e8dcc0', shoe: '#3a2a1e', seed: 911, h: 1.72, expr: 'smile' }, o);
const kardinal = o => Object.assign({ c: '#b8282e', hat: 'zucchetto', belt: '#f0c030', shoe: '#2a1e18', seed: 913, h: 1.76, expr: 'grin' }, o);
const fuerst = o => Object.assign({ c: '#2a6a5a', hat: 'beret', belt: '#c8a040', shoe: '#2a1a14', seed: 915, h: 1.8, expr: 'neutral', must: '#4a3020' }, o);
const gelehrt = o => Object.assign({ c: '#3a3a6a', hat: 'scholar', must: '#5a3a26', belt: '#c8a040', shoe: '#2a2230', seed: 917, h: 1.78, expr: 'neutral' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); if (p.spots > 0) spots(p); return p; };
function spots(p) { setLayer(p.z, 0); const h = p.h || 1.75, hy = -(h / 3.5) * 3 - (p.y ? -p.y : 0) + (p.jump || 0);
  for (let i = 0; i < 7; i++) { const dx = (rnd(i * 7 + 3) - .45) * .34, dy = (rnd(i * 11 + 5) - .5) * .32; ell(p.x + dx * (p.face || 1) + .03, hy + dy, .028, .024); X.fillStyle = `rgba(200,60,60,${.85 * p.spots})`; X.fill(); }
  for (let i = 0; i < 5; i++) { ell(p.x + (rnd(i * 13) - .5) * .3, -.9 - rnd(i * 17) * .4, .03, .026); X.fillStyle = `rgba(200,60,60,${.7 * p.spots})`; X.fill(); } }
// ---------- Requisiten ----------
function empireMap(x, y, z, s, k, west = 0) { sheet(x, y, z, 2.6 * s, 1.7 * s, k, (w, h) => {
  rect(-w / 2 + .06, -h / 2 + .06, w - .12, h - .12); X.fillStyle = '#9ac8e8'; X.fill();
  const land = (pts, c) => { X.beginPath(); pts.forEach(([a, b], i) => i ? X.lineTo(a * s, b * s) : X.moveTo(a * s, b * s)); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); };
  const wc = west > 0 ? `rgb(${216 + 39 * west},${196 + 14 * west},${138 - 60 * west})` : '#d8c48a';
  land([[-1.2, -.75], [-.3, -.75], [-.2, -.35], [-.45, -.15], [-.75, -.1], [-.6, -.25], [-1.0, -.3]], wc); // Gallien/Britannien
  land([[-1.2, -.2], [-.65, -.15], [-.55, .25], [-.85, .45], [-1.2, .38]], wc); // Hispanien
  land([[-.25, -.4], [.05, -.42], [.0, -.25], [.22, .05], [.38, .3], [.26, .34], [.06, .06], [-.12, -.2]], wc); // Italien
  land([[-1.2, .55], [.4, .5], [.9, .6], [.95, .78], [-1.2, .8]], '#d8c48a'); // Afrika
  land([[.3, -.75], [1.25, -.75], [1.25, .3], [.9, .25], [.65, -.05], [.45, -.2], [.25, -.45]], '#c8b88a'); // Osten
  X.font = `800 ${.13 * s}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('ROM', -.02 * s, -.12 * s); X.fillText('OSTEN', .85 * s, -.45 * s);
  if (west > .3) { X.globalAlpha = Math.min(1, (west - .3) * 2); X.fillStyle = '#8a2a2a'; X.font = `800 ${.17 * s}px Poppins`; X.fillText('WESTEN', -.8 * s, -.4 * s); X.globalAlpha = 1; }
  ell(-.02 * s, -.28 * s, .05 * s, .05 * s); X.fillStyle = '#c8282e'; X.fill(); X.textAlign = 'left'; }); }
function waxSeal(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * (1 + (1 - k) * 1.2), s * (1 + (1 - k) * 1.2)); X.globalAlpha = clamp(k * 1.5, 0, 1);
  X.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI, r = i % 2 ? .42 : .48; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fillStyle = '#b8222a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  ell(0, 0, .3, .3); X.strokeStyle = '#7a1218'; X.lineWidth = .04; X.stroke(); crownS(0, .1, .36); X.restore(); }
function crownS(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.5, -.45); X.lineTo(-.25, -.2); X.lineTo(0, -.55); X.lineTo(.25, -.2); X.lineTo(.5, -.45); X.lineTo(.5, 0); X.closePath(); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = '#7a1218'; X.lineWidth = .06; X.stroke(); X.restore(); }
function wordSheet(x, y, z, s, k, hl = 0) { sheet(x, y, z, 2.4 * s, 1.5 * s, k, (w, h) => {
  X.font = `800 ${.15 * s}px Poppins`; X.textAlign = 'left'; X.fillStyle = '#3a2a2a';
  const rows = [['CONSTANTINVS', 'IMPERATOR'], ['DONAMVS', 'ROMAM', 'ET'], ['OMNES', 'SATRAPAS', 'NOSTROS'], ['DECERNIMVS', '…']];
  rows.forEach((r, i) => { let xx = -1.05 * s; const yy = (-.45 + i * .3) * s; r.forEach(wd => { const ww = X.measureText(wd + ' ').width; if (wd === 'SATRAPAS' && hl > 0) { X.fillStyle = '#c8282e'; X.fillText(wd, xx, yy);
        X.beginPath(); X.ellipse(xx + X.measureText(wd).width / 2, yy - .05 * s, X.measureText(wd).width / 2 + .08 * s, .14 * s, -.05, 0, 2 * PI * Math.min(1, hl)); X.strokeStyle = '#e02a2a'; X.lineWidth = .04 * s; X.stroke(); X.fillStyle = '#3a2a2a'; }
      else X.fillText(wd, xx, yy); xx += ww; }); }); }); }
function tombStone(x, z, s, k = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.moveTo(-.55, 0); X.lineTo(-.55, -1.0); X.arc(0, -1.0, .55, PI, 0); X.lineTo(.55, 0); X.closePath();
  fillInk(col('#b8b0a4', 0, 0), 2.6, PLUM); X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('SILVESTER', 0, -1.05); X.font = '800 .22px Poppins'; X.fillText('† 335', 0, -.72);
  X.beginPath(); X.moveTo(0, -1.42); X.lineTo(0, -1.22); X.moveTo(-.08, -1.35); X.lineTo(.08, -1.35); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.restore(); X.textAlign = 'left'; }
function bed(x, z, w = 2.2) { setLayer(z, 0); rect(x - w / 2, -.62, w, .26); fillInk(col('#f2ece0', 0, 0), 2.6, PLUM); rect(x - w / 2 - .1, -.4, w + .2, .14); fillInk(col('#7a4e2e', 0, 0), 2.6, PLUM);
  rect(x - w / 2 - .12, -1.1, .14, 1.1); fillInk(col('#6a4228', 0, 0), 2.4, PLUM); rect(x + w / 2 - .02, -.85, .14, .85); fillInk(col('#6a4228', 0, 0), 2.4, PLUM);
  ell(x - w / 2 + .35, -.68, .3, .12); X.fillStyle = col('#fbf7ee', 0, 0); X.fill(); ink(2, PLUM); }
function blanket(x, z, w = 1.9) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2 + .5, -.62); X.quadraticCurveTo(x, -.95, x + w / 2, -.66); X.lineTo(x + w / 2, -.5); X.lineTo(x - w / 2 + .5, -.5); X.closePath(); fillInk(col('#6a2a8a', 0, 0), 2.6, PLUM); }
function waterDrops(x, y, z, t0, n = 7) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < n; i++) { const u = ((T - t0) * 1.4 + i / n) % 1; const xx = x + (rnd(i) - .5) * .25, yy = y + u * .55;
  X.beginPath(); X.moveTo(xx, yy - .06); X.quadraticCurveTo(xx + .04, yy, xx, yy + .03); X.quadraticCurveTo(xx - .04, yy, xx, yy - .06); X.fillStyle = `rgba(120,190,255,${1 - u})`; X.fill(); } }
function bowl(x, y, z, s = 1) { setLayer(z, 0); X.beginPath(); X.ellipse(x, y, .22 * s, .1 * s, 0, 0, PI); X.closePath(); fillInk(col('#c8a040', 0, 0), 2.2, PLUM); ell(x, y, .22 * s, .05 * s); X.fillStyle = '#9ad0f0'; X.fill(); }
function writingDesk(x, z) { deskT(x, z, 1.8); candle(x + .65, -.85, z - .01, 1.6); }
// ---------- Welten ----------
function palace(o = {}) { stoneRoom({ wall: '#d8c8a8', wall2: '#c4b494', win: false, floor: '#b89a7a', floor2: '#a08464' });
  for (const cx of [-3.6, -1.2, 1.2, 3.6]) { column(cx, 7.6, 7, .7, '#efe6d2'); }
  setLayer(7.7, 0); for (const sg of [-1, 1]) { X.beginPath(); X.moveTo(sg * 2.4, -7.5); X.quadraticCurveTo(sg * 1.6, -4, sg * 2.2, -1.5); X.lineTo(sg * 3.0, -1.5); X.lineTo(sg * 3.0, -7.5); X.closePath(); fillInk(col('#6a2a7a'), 2.4, PLUM); }
  rect(-3.2, -7.9, 6.4, .5); fillInk(col('#c8a040'), 2.4, PLUM);
  if (o.night) { windowAt(0, -2.2, 7.65, 1.3, 1.8, '#1e2a60'); for (let i = 0; i < 9; i++) { ell(-.5 + rnd(i) * 1.0, -3.9 + rnd(i * 3) * 1.3, .03, .03); X.fillStyle = '#fff6d0'; X.fill(); } }
  else { setLayer(7.65, 0); ell(0, -3.4, .9, .9); fillInk(col('#c8a040'), 2.4, PLUM); crownS(0, -3.2, 1.0); } }
function scriptorium() { stoneRoom({ wall: '#7a6a58', wall2: '#685a4a', sky: '#141c44', wx: 2.6, floor: '#5a3e2a', floor2: '#4a3020' });
  shelf(-2.2, -2.6, 7.8, 2.6); shelf(-2.2, -1.7, 7.8, 2.6); lightPool(.6, -1.2, -2.2, 2.4, '255,190,100', .35); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'city') return bigCity(o);
  if (w === 'rome') return romeWorld(o);
  if (w === 'crypt') { crypt(o); for (const [cx, cz] of [[-2.3, 7], [2.3, 7], [-4.2, 6.5], [4.2, 6.5]]) { rect(cx - .06, -1.4, .12, .2); candle(cx, -1.2, cz, 1.8); lightPool(cx, -1.8, cz, 1.6, '255,190,100', .35); } return; }
  if (w === 'church') return church(o);
  if (w === 'palace') return palace(o);
  if (w === 'scriptorium') return scriptorium(o);
  if (w === 'study') return studyWorld(o);
}
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const br = B('rome'), bd = B('death'), bw = B('why'), bg = B('gift'), bf = B('forge'), bv = B('valla'), bt = B('truth'), bp = B('payoff');
  const tNacht = w('Nacht'), tSilv = w('Silvester'), tDer = w('Der'), tPapst = w('Papst'), tUnd = w('Und'), tGef = w('gefälscht'),
    tRom = w('Rom', br.s), t314 = w('314'), tBisch = w('Bischof', br.s), tUeber = w('Über'), tWenig = w('wenig'),
    t335 = w('335'), tStirbt = w('stirbt'), tSein = w('Sein', bd.s), tGed = w('Gedenktag'), t31 = w('31'), tLetzte = w('letzte'), tDaher = w('Daher'), tName2 = w('Name', bd.s + 4),
    tWeisst = w('Weißt'), tBer = w('berühmt', bw.s), tWegen = w('Wegen'), tLeg = w('Legende'), tKaiser = w('Kaiser', bw.s), tKrank = w('krank'), tAus = w('Aussatz'), tSilv3 = w('Silvester', bw.s), tHeilt = w('heilt'), tTauft = w('tauft'),
    tDank = w('Dank'), tSchenkt = w('schenkt'), tRom2 = w('Rom', bg.s), tWesten = w('Westen'), tMit = w('Mit', bg.s), tBrief = w('Brief'), tSiegel = w('Siegel'),
    tNur = w('Nur'), tUrk = w('Urkunde'), t400 = w('400'), tSpaet = w('später'), t750 = w('750'), tTrotz = w('Trotzdem'), tPaepste = w('Päpste'), tJahrh = w('jahrhundertelang'),
    t1440 = w('1440'), tGel = w('Gelehrte'), tAusein = w('auseinander'), tDarin = w('Darin'), tSatrap = w('Satrap'), tKein = w('kein', bv.s), tEine = w('Eine', bv.s), tFaelsch = w('Fälschung'),
    tTaufe = w('Taufe'), tKonst = w('Konstantin', bt.s), t337 = w('337'), tSterbe = w('Sterbebett'), tAnderen = w('anderen'), tSilv4 = w('Silvester', bt.s), tZwei = w('zwei', bt.s), tTot = w('tot'),
    tFeiern = w('feiern', bp.s), tMann = w('Mann'), tNie = w('nie'), tPass = w('passiert'), tProst = w('Prost'), tNeu = w('Neujahr');
  KICKS = [[tNacht, 10], [tSilv, 14], [tPapst, 14], [tGef, 22], [tRom, 12], [t314, 12], [tBisch, 10], [tWenig, 12], [t335, 12], [tStirbt, 14], [t31, 16], [tLetzte, 10], [tDaher, 14],
    [tWeisst, 10], [tBer, 12], [tLeg, 12], [tKaiser, 12], [tAus, 16], [tHeilt, 14], [tTauft, 14], [tSchenkt, 12], [tRom2, 10], [tWesten, 16], [tBrief, 10], [tSiegel, 18],
    [tNur, 12], [t400, 14], [tSpaet, 18], [t750, 12], [tTrotz, 10], [tJahrh, 14], [t1440, 12], [tGel, 10], [tAusein, 14], [tSatrap, 18], [tFaelsch, 26],
    [tTaufe, 12], [t337, 14], [tSterbe, 14], [tAnderen, 16], [tSilv4, 10], [tTot, 22], [tMann, 10], [tNie, 16], [tPass, 12], [tProst, 20], [tNeu, 24]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tGef - .05, b: tGef + .7, amp: 1.8 }, { a: tAus - .05, b: tAus + .5, amp: 1.2 }, { a: tSiegel - .05, b: tSiegel + .5, amp: 1.4 }, { a: tSpaet - .05, b: tSpaet + .6, amp: 1.6 },
    { a: tFaelsch - .05, b: tFaelsch + 1.0, amp: 3.0 }, { a: tTot - .05, b: tTot + .6, amp: 1.6 }, { a: tProst - .05, b: tProst + 1.6, amp: 2.4 }];
  DANGER = [tGef, tAus, tSpaet, tFaelsch, tTot];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), DARK = () => ({ gold: .05, night: .92 }), DAY = () => ({ gold: .1 }), WARM = () => ({ gold: .6, night: .1 }), DUSK = () => ({ gold: .45, night: .5 }), CANDLE = () => ({ gold: .5, night: .45 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', green = '#9aff6a', skyC = '#7ad0ff';
  SHOTS = [
    // hook
    { s: 0, e: tDer - .05, light: DARK, cam: C(0, tDer, -10.4, -9.7, -2), fx: () => { fireworks(.2, 6, .28); },
      draw: t => { bgPass({ w: 'city', crowd: 30, ball: clamp(t / tDer, 0, 1) }); P(gast1, { x: -1.0, face: 1, pose: t > tSilv ? 'cheer' : 'wave', item: 'sparkler', expr: 'grin', jump: t > tSilv ? hop(t) : 0 });
        P(gast2, { x: 1.0, face: -1, pose: t > tSilv ? 'cheer' : 'hold', item: t > tSilv ? null : 'glass', expr: 'grin', jump: t > tSilv ? hop(t + .3) : 0 });
        L1(-1, 'HEUTE NACHT:', .62); L2(t, tSilv, 'SILVESTER!', .74, gold); } },
    { s: tDer - .05, e: br.s, light: WARM, cam: C(tDer, br.s, -10.1, -9.4, 2), fx: () => { if (T > tGef) flash(tGef, .4, '255,90,70'); },
      draw: t => { bgPass({ w: 'church' }); P(papst, { x: -1.0, face: 1, pose: 'hold', expr: t > tGef ? 'worried' : 'smile' }); P(gast1, { x: 1.1, face: -1, item: t > tGef ? null : 'sparkler', pose: t > tGef ? 'shock' : 'idle', expr: t > tGef ? 'shock' : 'grin', hatLift: t > tGef ? .1 : 0 });
        if (t > tUnd) { scrollBig(.1, -2.85, -2.3, 1.3, gk(tUnd), 'LEGENDE'); if (t > tGef) cross(.1, -2.85, -2.28, .45, clamp((t - tGef) / .35, 0, 1)); }
        L1(tDer - .05, 'DER NAME: EIN PAPST', .5); L2(t, tGef, 'GEFÄLSCHT?!', .74, red); } },
    // rome
    { s: br.s, e: tUeber - .05, light: DAY, cam: C(br.s, tUeber, -10.4, -9.7, -2, -.1, .2), fx: () => { if (T > tBisch) sparkle(-1.0, -2.6, -2.3, tBisch, .5, 8); },
      draw: t => { bgPass({ w: 'rome' }); bigCal(.15, -2.85, -2.3, .5, '314', 'ROM', gk(t314 - .1), '#8a2a3a');
        P(papst, { x: -1.0, face: 1, pose: t > tBisch ? 'wave' : 'hold', expr: 'grin' }); P(roemerin, { x: 1.1, face: -1, pose: t > tBisch ? 'cheer' : 'idle', expr: 'grin', jump: t > tBisch ? hop(t) : 0 }); P(roemer, { x: 1.75, face: -1, z: -2.75, pose: 'wave', expr: 'grin' });
        L1(br.s, 'ROM, IM JAHR 314', .56); L2(t, tBisch, 'BISCHOF VON ROM', .54, gold); } },
    { s: tUeber - .05, e: bd.s, light: DAY, cam: C(tUeber, bd.s, -10.2, -9.5, 2), fx: () => { qmarks(0, -2.9, -2.4, tUeber + .2, 3, .32); },
      draw: t => { bgPass({ w: 'rome' }); P(papst, { x: -.9, face: 1, pose: t > tWenig ? 'up' : 'idle', expr: t > tWenig ? 'neutral' : 'smile', item: t > tWenig ? null : 'staff' }); P(roemer, { x: .95, face: -1, pose: 'hold', expr: 'worried' });
        L1(tUeber - .05, 'ÜBER IHN SELBST?', .56); L2(t, tWenig, 'KAUM ETWAS BEKANNT', .5, skyC); } },
    // death
    { s: bd.s, e: tSein - .05, light: CANDLE, cam: C(bd.s, tSein, -10.4, -9.7, -2), fx: () => { },
      draw: t => { bgPass({ w: 'crypt' }); sarcophagus(.15, -2.3, .7); bigCal(.15, -2.75, -2.25, .45, '335', 'ROM', gk(t335 - .1), '#3a3a5a');
        P(moench, { x: -1.15, face: 1, pose: 'hold', item: 'torch', expr: 'worried' }); P(roemerin, { x: 1.2, face: -1, pose: 'idle', expr: 'worried' });
        L1(bd.s, 'IM JAHR 335', .62); L2(t, tStirbt, 'STIRBT ER', .62, '#c8d0e0'); } },
    { s: tSein - .05, e: bw.s, light: WARM, cam: C(tSein, bw.s, -10.3, -9.5, 2), fx: () => { if (T > tDaher) { sparkle(0, -2.9, -2.3, tDaher, .7, 10); flash(tDaher, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'church' }); bigCal(0, -2.75, -2.3, .62, t > t31 ? '31.' : '', t > t31 ? 'DEZEMBER' : 'GEDENKTAG', gk(tGed - .1), '#c8282e');
        P(moench, { x: -1.15, face: 1, pose: t > tDaher ? 'cheer' : 'hold', item: t > tDaher ? null : 'book', expr: 'grin', jump: t > tDaher ? hop(t) : 0 }); P(gast2, { x: 1.15, face: -1, pose: t > tDaher ? 'cheer' : 'idle', expr: t > tDaher ? 'grin' : 'smile', jump: t > tDaher ? hop(t + .3) : 0 });
        L1(tSein - .05, t > tLetzte ? 'LETZTER TAG DES JAHRES' : 'SEIN GEDENKTAG', .48); L2(t, tDaher, 'DAHER: SILVESTER!', .54, gold); } },
    // why
    { s: bw.s, e: tWegen - .05, light: WARM, cam: C(bw.s, tWegen, -10.4, -9.7, -2), fx: () => { qmarks(0, -2.95, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'church' }); P(papst, { x: -.95, face: 1, pose: 'hold', expr: 'smile' }); P(gast1, { x: 1.0, face: -1, item: null, pose: 'idle', expr: 'worried' });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tBer, 'ER SO BERÜHMT WURDE?', .48, gold); } },
    { s: tWegen - .05, e: tSilv3 - .05, light: DUSK, cam: C(tWegen, tSilv3, -10.2, -9.5, 2), fx: () => { if (T > tAus) flash(tAus, .25, '255,90,70'); },
      draw: t => { bgPass({ w: 'palace' }); P(imperator, { x: -.2, face: 1, pose: t > tKrank ? 'shock' : 'idle', expr: t > tKrank ? 'worried' : 'neutral', spots: clamp((t - tKrank) / .4, 0, 1) }); if (t > tAus) sweat(-.05, -1.9, -2.65, tAus);
        P(roemer, { x: 1.2, face: -1, pose: t > tAus ? 'shock' : 'idle', expr: t > tAus ? 'shock' : 'neutral' });
        L1(tWegen - .05, 'EINE LEGENDE:', .6); L2(t, tKaiser, t > tAus ? 'VOLLER AUSSATZ!' : 'DER KAISER IST KRANK', .5, t > tAus ? red : gold); } },
    { s: tSilv3 - .05, e: bg.s, light: WARM, cam: C(tSilv3, bg.s, -10.3, -9.6, -2), fx: () => { if (T > tHeilt) sparkle(.6, -1.6, -2.3, tHeilt, .7, 10); if (T > tTauft) { waterDrops(.55, -2.0, -2.25, tTauft); sparkle(.6, -1.7, -2.3, tTauft + .2, .6, 8); } },
      draw: t => { bgPass({ w: 'palace' }); P(papst, { x: -1.0, face: 1, pose: t > tTauft ? 'up' : 'point', item: t > tTauft ? null : 'staff', expr: 'grin' });
        P(imperator, { x: .6, face: -1, pose: t > tTauft ? 'cheer' : 'idle', expr: t > tHeilt ? 'grin' : 'worried', spots: 1 - clamp((t - tHeilt) / .6, 0, 1), jump: t > tTauft ? hop(t) : 0 }); if (t > tTauft) bowl(.55, -2.05, -2.27, 1);
        L1(tSilv3 - .05, 'SILVESTER HEILT IHN …', .5); L2(t, tTauft, '… UND TAUFT IHN!', .58, green); } },
    // gift
    { s: bg.s, e: tMit - .05, light: WARM, cam: C(bg.s, tMit, -10.4, -9.7, -2), fx: () => { if (T > tWesten) sparkle(-.5, -2.9, -2.3, tWesten, .6, 10); },
      draw: t => { bgPass({ w: 'palace' }); empireMap(0, -2.85, -2.3, .75, gk(tSchenkt - .2), clamp((t - tWesten + .2) / .5, 0, 1));
        P(imperator, { x: -1.2, face: 1, pose: t > tSchenkt ? 'point' : 'hold', expr: 'grin' }); P(papst, { x: 1.2, face: -1, pose: t > tWesten ? 'cheer' : 'hold', item: t > tWesten ? null : 'staff', expr: 'grin' });
        L1(bg.s, 'AUS DANK SCHENKT ER …', .5); L2(t, tRom2, t > tWesten ? 'DEN GANZEN WESTEN!' : 'DIE STADT ROM …', .54, gold); } },
    { s: tMit - .05, e: bf.s, light: WARM, cam: C(tMit, bf.s, -10.2, -9.4, 2), fx: () => { if (T > tSiegel) flash(tSiegel, .3, '255,230,160'); },
      draw: t => { bgPass({ w: 'palace' }); scrollBig(0, -2.75, -2.3, 2.0, gk(tMit), 'SCHENKUNG'); waxSeal(.55, -2.25, -2.27, .45, clamp((t - tSiegel + .1) / .25, 0, 1));
        P(imperator, { x: -1.25, face: 1, pose: 'hold', expr: 'grin' }); P(papst, { x: 1.25, face: -1, pose: t > tSiegel ? 'cheer' : 'hold', item: t > tSiegel ? null : 'staff', expr: 'grin', jump: t > tSiegel ? hop(t) : 0 });
        L1(tMit - .05, 'MIT BRIEF …', .62); L2(t, tSiegel, '… UND SIEGEL!', .64, gold); } },
    // forge
    { s: bf.s, e: tTrotz - .05, light: NITE, cam: C(bf.s, tTrotz, -10.4, -9.7, -2), fx: () => { if (T > tSpaet) flash(tSpaet, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'scriptorium' }); writingDesk(.35, -2.45); scrollBig(.2, -1.12, -2.47, .7, 1, 'SCHENKUNG');
        bigCal(.35, -2.85, -2.3, .45, t > t750 ? 'UM 750' : '', t > t750 ? 'N. CHR.' : '…', gk(t400 - .1), '#3a3a5a');
        P(moench, { x: -.85, face: 1, pose: 'hold', item: 'quill', expr: t > tSpaet ? 'grin' : 'neutral', lean: Math.sin(t * 8) * 1.5 }); if (t > tUrk && t < tSpaet) zzzQuill(-.3, -1.4, -2.3, tUrk);
        L1(bf.s, 'NUR: DIE URKUNDE …', .52); L2(t, tSpaet, '… 400 JAHRE SPÄTER!', .54, red); } },
    { s: tTrotz - .05, e: bv.s, light: CANDLE, cam: C(tTrotz, bv.s, -10.2, -9.5, 2), fx: () => { if (T > tJahrh) sparkle(0, -2.8, -2.3, tJahrh, .5, 8); },
      draw: t => { bgPass({ w: 'church' }); scrollBig(0, -2.8, -2.3, 1.4, gk(tTrotz), 'SCHENKUNG');
        P(kardinal, { x: -1.15, face: 1, pose: t > tPaepste ? 'point' : 'hold', expr: 'grin' }); P(fuerst, { x: 1.15, face: -1, pose: 'hold', expr: t > tJahrh ? 'worried' : 'neutral' }); P(papst, { x: -1.75, face: 1, z: -2.75, pose: 'hold', expr: 'grin' });
        L1(tTrotz - .05, 'TROTZDEM BERUFEN SICH …', .46); L2(t, tJahrh, 'PÄPSTE JAHRHUNDERTELANG', .44, gold); } },
    // valla
    { s: bv.s, e: tDarin - .05, light: CANDLE, cam: C(bv.s, tDarin, -10.4, -9.7, -2), fx: () => { if (T > tAusein) sparkle(.4, -2.8, -2.3, tAusein, .5, 8); },
      draw: t => { bgPass({ w: 'study' }); bigCal(.45, -2.85, -2.3, .5, '1440', 'ERST', gk(t1440 - .1), '#2a4a8a');
        P(gelehrt, { x: -.9, face: 1, pose: t > tAusein ? 'point' : 'hold', item: 'magnifier', expr: t > tAusein ? 'grin' : 'neutral' }); P(kardinal, { x: 1.25, face: -1, pose: 'idle', expr: t > tAusein ? 'worried' : 'smile' });
        L1(bv.s, 'ERST 1440', .64); L2(t, tGel, 'EIN GELEHRTER PRÜFT', .5, gold); } },
    { s: tDarin - .05, e: tEine - .05, light: CANDLE, cam: C(tDarin, tEine, -10.2, -9.5, 2), fx: () => { if (T > tSatrap) qmarks(1.0, -2.0, -2.4, tSatrap + .3, 2, .26); },
      draw: t => { bgPass({ w: 'study' }); wordSheet(.1, -2.7, -2.3, .95, gk(tDarin), clamp((t - tSatrap) / .5, 0, 1));
        P(gelehrt, { x: -1.15, face: 1, pose: t > tSatrap ? 'point' : 'hold', item: 'magnifier', expr: t > tSatrap ? 'shock' : 'neutral' }); P(roemer, { x: 1.2, face: -1, pose: t > tKein ? 'shock' : 'idle', expr: t > tKein ? 'shock' : 'neutral' });
        L1(tDarin - .05, 'DARIN STEHT:', .6); L2(t, tSatrap, '„SATRAP“ ?!', .66, red); } },
    { s: tEine - .05, e: bt.s, light: CANDLE, cam: C(tEine, bt.s, -10.4, -9.6, -2), fx: () => { if (T > tFaelsch) { flash(tFaelsch, .5, '255,90,70'); sparkle(0, -2.8, -2.3, tFaelsch + .1, .8, 10); } },
      draw: t => { bgPass({ w: 'study' }); scrollBig(0, -2.75, -2.3, 1.6, 1, 'SCHENKUNG'); if (t > tFaelsch) cross(0, -2.75, -2.28, .6, clamp((t - tFaelsch) / .35, 0, 1));
        P(gelehrt, { x: -1.2, face: 1, pose: t > tFaelsch ? 'cheer' : 'point', item: t > tFaelsch ? null : 'magnifier', expr: 'grin', jump: t > tFaelsch ? hop(t) : 0 }); P(kardinal, { x: 1.2, face: -1, pose: t > tFaelsch ? 'shock' : 'idle', expr: t > tFaelsch ? 'shock' : 'worried', hatLift: t > tFaelsch ? .12 : 0 });
        L2(t, tFaelsch, 'FÄLSCHUNG!', .86, red); } },
    // truth
    { s: bt.s, e: tSilv4 - .05, light: NITE, cam: C(bt.s, tSilv4, -10.4, -9.7, -2), fx: () => { if (T > tAnderen) sparkle(1.1, -2.4, -2.3, tAnderen, .5, 8); },
      draw: t => { bgPass({ w: 'palace', night: true }); bed(-.35, -2.5, 2.3); P(imperator, { x: .55, y: -.62, face: 1, lean: -90, pose: 'idle', expr: 'worried', z: -2.52 }); blanket(-.35, -2.54, 2.0);
        bigCal(-.2, -2.95, -2.3, .45, '337', 'ERST', gk(t337 - .1), '#2a4a8a');
        if (t > tSterbe) P(bischof2, { x: 1.05, face: -1, pose: t > tAnderen ? 'point' : 'hold', item: t > tAnderen ? null : 'staff', expr: 'neutral' }); if (t > tAnderen) waterDrops(.2, -1.6, -2.4, tAnderen + .1);
        L1(bt.s, 'UND DIE TAUFE?', .62); L2(t, tSterbe, t > tAnderen ? 'EIN ANDERER BISCHOF!' : 'AUF DEM STERBEBETT', .5, t > tAnderen ? red : gold); }, capY: 1720 },
    { s: tSilv4 - .05, e: bp.s, light: CANDLE, cam: C(tSilv4, bp.s, -10.2, -9.4, 2), fx: () => { qmarks(1.15, -2.3, -2.4, tSilv4 + .2, 3, .26); if (T > tTot) flash(tTot, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'crypt' }); tombStone(0, -2.35, 1.05);
        P(moench, { x: -1.15, face: 1, pose: t > tTot ? 'shock' : 'hold', item: t > tTot ? null : 'torch', expr: t > tTot ? 'shock' : 'neutral' }); P(roemer, { x: 1.15, face: -1, pose: 'idle', expr: t > tTot ? 'shock' : 'worried' });
        L1(tSilv4 - .05, 'UND SILVESTER?', .62); L2(t, tTot, 'SCHON 2 JAHRE TOT!', .54, red); } },
    // payoff
    { s: bp.s, e: tProst - .05, light: DARK, cam: C(bp.s, tProst, -10.4, -9.7, -2), fx: () => { fireworks(bp.s + .3, 4, .26); },
      draw: t => { bgPass({ w: 'city', crowd: 34, ball: clamp((t - bp.s) / (tProst - bp.s), 0, 1) * .8 });
        P(gast1, { x: -1.1, face: 1, pose: 'hold', item: 'glass', expr: 'grin' }); P(papst, { x: 1.05, face: -1, pose: t > tNie ? 'up' : 'hold', item: t > tNie ? null : 'staff', expr: t > tNie ? 'neutral' : 'smile' });
        L1(bp.s, 'WIR FEIERN EINEN MANN …', .48); L2(t, tNie, 'DESSEN GESCHICHTE NIE PASSIERT IST', .4, gold); } },
    { s: tProst - .05, e: 9999, light: DARK, cam: C(tProst, tProst + 6, -10.4, -9.6, -2), fx: () => { if (T > tProst) { flash(tProst, .6, '255,240,200'); fireworks(tProst, 8, .3); confetti(tProst - .1, 90); } },
      draw: t => { bgPass({ w: 'city', crowd: 50, ball: 1 });
        for (const [x, fn, s, f, it] of [[-1.3, gast1, 811, 1, 'sparkler'], [-.45, gast2, 813, 1, 'glass'], [.45, papst, 815, -1, null], [1.3, imperator, 817, -1, 'glass']]) P(fn, { x, face: f, seed: s, item: it, pose: 'cheer', expr: 'grin', jump: hop(t + x) });
        L2(t, tProst, 'PROST NEUJAHR!', .8, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
function zzzQuill(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); X.beginPath(); for (let i = 0; i < 12; i++) { const u = ((T - t0) * .8 + i / 12) % 1; X.lineTo(x + u * .5, y + Math.sin(u * 30) * .03 + .9); } X.strokeStyle = 'rgba(40,30,40,.6)'; X.lineWidth = .015; X.stroke(); }
build();
window.render = render;
