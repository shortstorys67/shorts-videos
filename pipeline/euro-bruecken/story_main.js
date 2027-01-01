// Euro-Brücken: Generische Bohnenkopf-Figuren (Grafiker, Designer, Anwohner, Jury, Partygäste) – keine Porträts realer Personen,
// keine Nachbildung echter Banknoten (eigene, vereinfachte Schein- und Brückenzeichnungen), keine Marken/Logos.
const grafiker = o => Object.assign({ c: '#3a4a6a', hat: 'fedora', belt: null, shoe: '#2a2230', seed: 931, h: 1.78, expr: 'smile', must: '#4a3428' }, o);
const designer = o => Object.assign({ c: '#f07a2a', hat: 'cap', belt: null, shoe: '#2a2230', seed: 933, h: 1.76, expr: 'grin' }, o);
const anwohner = o => Object.assign({ c: '#4a7a5a', hat: 'scarf', belt: null, shoe: '#3a2a1e', seed: 935, h: 1.72, expr: 'neutral' }, o);
const anwohnerin = o => Object.assign({ c: '#9a4a7a', hat: 'bun', belt: null, shoe: '#3a2a1e', seed: 937, h: 1.66, expr: 'neutral' }, o);
const juror = o => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1a1a22', seed: 939, h: 1.8, expr: 'neutral' }, o);
const buerger = o => Object.assign({ c: '#5a6a8a', hat: 'hair', belt: null, shoe: '#2a2230', seed: 941, h: 1.78, expr: 'grin' }, o);
const landA = o => Object.assign({ c: '#c8383a', hat: 'beanie', seed: 943, h: 1.74, expr: 'grin' }, o);
const landB = o => Object.assign({ c: '#2a6ab0', hat: 'tophat', seed: 945, h: 1.8, expr: 'grin' }, o);
const landC = o => Object.assign({ c: '#3a9a5a', hat: 'wool', seed: 947, h: 1.7, expr: 'grin' }, o);
const landD = o => Object.assign({ c: '#e0a030', hat: 'fedora', seed: 949, h: 1.76, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bs = B('start'), bc = B('contest'), bd = B('design'), bw = B('why'), bst = B('stam'), bb = B('build'), br = B('react'), bf = B('future'), bp = B('payoff');
  const tNicht = w('nicht'), tAbs = w('Absichtlich'), tUnd = w('Und'), tAlle = w('alle'), tLauf = w('laufen'),
    t25 = w('25'), tJan = w('Januar'), t2002 = w('2002'), tZwoelf = w('zwölf'), tGeld = w('Geld'), tEntw = w('Entworfen'), tGraf = w('Grafiker'), tWien = w('Wien'),
    t1996 = w('1996'), tGew = w('gewinnt'), t40 = w('40'), tStatt = w('Statt'), tGes = w('Gesichtern'), tBau = w('Bauwerke', bc.s),
    tVorne = w('Vorne'), tOffen = w('Offenheit'), tHinten = w('Hinten'), tVerb = w('Verbindung'), tSieben = w('Sieben', bd.s), tEpo = w('Epochen'), tAnt = w('Antike'), tMod = w('Moderne'),
    tWeisst = w('Weißt'), tKeine = w('keine', bw.s), tJedes = w('Jedes'), tEigene = w('eigene'), tAlso = w('Also'), tVer = w('verändert'), tKeiner = w('keiner'), tSo = w('So', bw.s), tNiemand = w('niemand'), tBen = w('benachteiligt'),
    t2011 = w('2011'), tDes = w('Designer'), tLustig = w('lustig'), tBr2 = w('Brücken', bst.s), tDann = w('Dann'), tBaut = w('baut'), tEben = w('eben'),
    tStadt = w('Stadt'), tJa = w('ja'), tZB = w('Zentralbank'), tHumor = w('Humor'), tOk = w('Okay'), tAus = w('Aus', bb.s), tBeton = w('Beton'), tEnt = w('entstehen'), tForm = w('Form'), tFarbe = w('Farbe'),
    tManche = w('Manche'), tHaess = w('hässlich'), tGesch = w('Geschichte'), tUnd2 = w('Und', br.s), tErf = w('Erfinder'), tNennt = w('Nennt'), tDisney = w('Disneyland'),
    tBald = w('Bald'), tVersch = w('verschwinden'), t2030 = w('2030er-Jahre'), tNeue = w('neue', bf.s), tVoeg = w('Vögeln'),
    tKeinem = w('keinem'), tJetzt = w('Jetzt'), tEinem = w('einem', bp.s), tGlueck = w('Glückwunsch'), tNL = w('Niederlande');
  KICKS = [[tNicht, 18], [tAbs, 14], [tAlle, 12], [t25, 12], [t2002, 14], [tZwoelf, 12], [tGeld, 16], [tGraf, 10], [t1996, 12], [tGew, 16], [t40, 12], [tGes, 10], [tBau, 14],
    [tVorne, 10], [tOffen, 10], [tHinten, 12], [tVerb, 10], [tSieben, 12], [tAnt, 8], [tMod, 10], [tWeisst, 10], [tKeine, 12], [tJedes, 12], [tEigene, 16], [tAlso, 10], [tVer, 14], [tKeiner, 12], [tNiemand, 14],
    [t2011, 12], [tLustig, 14], [tDann, 10], [tBaut, 18], [tJa, 16], [tOk, 14], [tBeton, 12], [tEnt, 14], [tFarbe, 12], [tHaess, 16], [tGesch, 10], [tErf, 10], [tDisney, 18],
    [tVersch, 14], [t2030, 12], [tVoeg, 14], [tKeinem, 12], [tJetzt, 12], [tEinem, 18], [tGlueck, 20], [tNL, 24]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tNicht - .05, b: tNicht + .6, amp: 1.8 }, { a: tEigene - .3, b: tEigene + .7, amp: 2.6 }, { a: tBaut - .05, b: tBaut + .6, amp: 1.6 },
    { a: tEnt - .1, b: tEnt + 1.4, amp: 1.4 }, { a: tHaess - .05, b: tHaess + .5, amp: 1.4 }, { a: tVersch - .05, b: tVersch + .6, amp: 1.6 }, { a: tGlueck - .05, b: tGlueck + 1.4, amp: 2.4 }];
  DANGER = [tNicht, tEigene, tHaess, tVersch];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const WIDE = (t0, t1, a, b, r) => t => keys(t, [{ t: t0, x: 0, y: -4, z: a, hy: 100, roll: r }, { t: t1, x: .2, y: -4, z: b, hy: 90, roll: r * 1.6 }]);
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .15, night: .75 }), DAY = () => ({ gold: .08 }), WARM = () => ({ gold: .55, night: .05 }), GOLDEN = () => ({ gold: .7 }), DUSK = () => ({ gold: .5, night: .4 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const L1W = (t0, txt, s = .5) => label(0, -6.4, -2.2, t0, txt, s, '#ffffff');
  const L2W = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -5.65, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', green = '#9aff6a', skyC = '#7ad0ff', orange = '#ff9a3a';
  const B1 = { i: 2, x: 0, z: 7 }; // eine große Brücke hinter den Figuren
  const ALL7 = BRIDGES7;
  SHOTS = [
    // hook: Die Brücke gibt es nicht
    { s: 0, e: tUnd - .05, light: DAY, cam: C(0, tUnd, -10.4, -9.7, -2), fx: () => { if (T > tNicht) flash(tNicht, .35, '255,90,70'); if (T > tAbs) qmarks(0, -2.0, -2.35, tAbs, 3, .26); },
      draw: t => { bgPass({ w: 'street' }); const fade = 1 - clamp((t - tNicht) / .5, 0, 1);
        note(0, -2.8, -2.3, .95, gk(.05), 2, { art: .15 + .85 * fade }); if (t > tNicht) cross(.17, -2.72, -2.28, .3, clamp((t - tNicht) / .35, 0, 1));
        P(buerger, { x: -1.15, face: 1, pose: t > tNicht ? 'shock' : 'point', expr: t > tNicht ? 'shock' : 'grin' }); P(anwohnerin, { x: 1.15, face: -1, pose: t > tNicht ? 'shock' : 'idle', expr: t > tNicht ? 'shock' : 'smile', hatLift: t > tNicht ? .1 : 0 });
        L1(0, 'DIESE BRÜCKE?', .62); L2(t, tNicht, t > tAbs ? 'GIBT ES NICHT – ABSICHTLICH!' : 'GIBT ES NICHT!', .5, red); } },
    { s: tUnd - .05, e: bs.s, light: GOLDEN, cam: C(tUnd, bs.s, -10.2, -9.5, 2), fx: () => { if (T > tAlle) sparkle(0, -3.0, -2.3, tAlle, .7, 10); },
      draw: t => { bgPass({ w: 'dutch', bridges: [B1, { i: 3, x: -6, z: 13 }, { i: 1, x: 6, z: 20 }], zs: [50, 20, 13, 7], tulips: true });
        P(designer, { x: -1.0, face: 1, pose: t > tAlle ? 'cheer' : 'wave', expr: 'grin', jump: t > tAlle ? hop(t) : 0 }); P(anwohner, { x: 1.05, face: -1, pose: t > tLauf ? 'shock' : 'idle', expr: t > tLauf ? 'shock' : 'neutral' });
        L1(tUnd - .05, 'UND TROTZDEM …', .6); L2(t, tAlle, 'ALLE 7 KANNST DU BEGEHEN!', .5, gold); } },
    // start: Silvester 2001/2002
    { s: bs.s, e: tEntw - .05, light: NITE, cam: C(bs.s, tEntw, -10.4, -9.7, -2), fx: () => { fireworks(bs.s + .3, 5, .26); if (T > tGeld) sparkle(.05, -1.5, -2.35, tGeld, .5, 8); },
      draw: t => { bgPass({ w: 'city', crowd: 30, ball: 1 }); bigCal(-.05, -3.0, -2.3, .5, t > t2002 ? '2002' : '1.1.', t > t2002 ? '1. JANUAR' : 'NEUJAHR', gk(tJan - .2), '#2a4a9a');
        atm(0, -2.45, clamp((t - tGeld + .2) / .8, 0, 1));
        P(gast1, { x: -1.25, face: 1, pose: t > tGeld ? 'cheer' : 'wave', item: t > tGeld ? null : 'sparkler', expr: 'grin', jump: t > tGeld ? hop(t) : 0 }); P(gast2, { x: 1.25, face: -1, pose: t > tZwoelf ? 'cheer' : 'hold', item: t > tZwoelf ? null : 'glass', expr: 'grin', jump: t > tZwoelf ? hop(t + .3) : 0 });
        L1(bs.s, 'HEUTE VOR 25 JAHREN', .5); L2(t, tZwoelf, '12 LÄNDER, NEUES GELD!', .52, gold); } },
    { s: tEntw - .05, e: bc.s, light: WARM, cam: C(tEntw, bc.s, -10.2, -9.5, 2, -.1, .15), fx: () => { if (T > tWien) sparkle(-.9, -2.4, -2.35, tWien, .5, 8); },
      draw: t => { bgPass({ w: 'studio' }); draftDesk(.55, -2.45, { art: t > tGraf ? 0 : undefined });
        P(grafiker, { x: -.75, face: 1, pose: t > tWien ? 'wave' : 'point', item: t > tWien ? null : 'quill', expr: 'grin' });
        L1(tEntw - .05, 'ENTWORFEN VON …', .6); L2(t, tGraf, 'EINEM GRAFIKER AUS WIEN', .48, gold); } },
    // contest
    { s: bc.s, e: tStatt - .05, light: DAY, cam: C(bc.s, tStatt, -10.4, -9.7, -2), fx: () => { if (T > tGew) { sparkle(-1.0, -2.3, -2.35, tGew, .6, 10); flash(tGew, .2, '255,230,160'); } },
      draw: t => { bgPass({ w: 'hall' }); bigCal(-.9, -3.55, -2.3, .42, '1996', 'WETTBEWERB', gk(t1996 - .1), '#8a2a3a');
        if (t > t40 - .2) sheetStack(.75, -3.0, -2.32, .9, Math.min(40, Math.floor((t - t40 + .2) * 60)));
        P(grafiker, { x: -1.05, face: 1, pose: t > tGew ? 'cheer' : 'hold', expr: 'grin', jump: t > tGew ? hop(t) : 0 }); P(juror, { x: 1.2, face: -1, pose: t > tGew ? 'point' : 'idle', expr: t > tGew ? 'smile' : 'neutral' });
        L1(bc.s, t > tGew ? 'ER GEWINNT!' : '1996', .62); L2(t, t40, 'GEGEN RUND 40 ENTWÜRFE', .5, gold); } },
    { s: tStatt - .05, e: bd.s, light: DAY, cam: C(tStatt, bd.s, -10.2, -9.5, 2), fx: () => { if (T > tBau) sparkle(.6, -2.9, -2.3, tBau, .6, 8); },
      draw: t => { bgPass({ w: 'hall' }); faceSheet(-.6, -2.9, -2.3, 1.15, gk(tStatt), clamp((t - tGes - .1) / .35, 0, 1), 1);
        if (t > tBau - .1) { const k = gk(tBau - .1); setLayer(-2.3, 0); X.save(); X.translate(.65, -2.9); X.scale(k, k); rect(-.5, -.55, 1.0, 1.1); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); X.translate(0, .42); windowArt(1, .8, .9, '#d8504a', .03); X.restore(); }
        P(grafiker, { x: -1.2, face: 1, pose: t > tBau ? 'point' : 'hold', expr: 'grin' }); P(juror, { x: 1.25, face: -1, pose: t > tBau ? 'wave' : 'idle', expr: t > tBau ? 'grin' : 'neutral' });
        L1(tStatt - .05, 'STATT GESICHTERN …', .56); L2(t, tBau, '… BAUWERKE!', .68, gold); } },
    // design: Vorderseite / Rückseite
    { s: bd.s, e: tSieben - .05, light: WARM, cam: C(bd.s, tSieben, -10.4, -9.7, -2), fx: () => { if (T > tHinten) sparkle(.2, -2.9, -2.3, tHinten + .2, .7, 10); },
      draw: t => { bgPass({ w: 'studio' }); const u = clamp((t - tHinten + .15) / .4, 0, 1), fl = Math.cos(u * PI);
        note(0, -2.85, -2.3, 1.0, gk(bd.s), 4, { flip: Math.abs(fl) < .05 ? .05 : fl, front: u < .5, rot: -.03 });
        P(grafiker, { x: -1.2, face: 1, pose: t > tHinten ? 'wave' : 'point', expr: 'grin' }); P(gast1, { x: 1.25, face: -1, hat: 'hair', pose: t > tVerb ? 'cheer' : 'idle', expr: 'grin', jump: t > tVerb ? hop(t) : 0 });
        L1(bd.s, t > tHinten ? 'HINTEN: BRÜCKEN' : 'VORNE: FENSTER & TORE', .5); L2(t, tOffen, t > tVerb ? 'FÜR VERBINDUNG' : (t > tHinten ? '' : 'FÜR OFFENHEIT'), .56, t > tHinten ? green : skyC); } },
    { s: tSieben - .05, e: bw.s, light: WARM, cam: C(tSieben, bw.s, -10.3, -9.6, 2), fx: () => { if (T > tMod) sparkle(1.3, -2.5, -2.3, tMod, .5, 8); },
      draw: t => { bgPass({ w: 'studio' }); for (let i = 0; i < 7; i++) { const t0 = tSieben + i * (tMod - tSieben) / 6.5; note(-1.1 + i * .37, -2.75 - Math.sin(i / 6 * PI) * .4, -2.3 - i * .01, .3, gk(t0), i, { rot: -.3 + i * .1 }); }
        if (t > tAnt) label(-1.0, -2.15, -2.25, tAnt, 'ANTIKE', .22, '#ffffff'); if (t > tMod) label(1.0, -2.15, -2.25, tMod, 'MODERNE', .22, '#ffffff');
        P(grafiker, { x: -1.15, face: 1, pose: 'point', expr: 'grin', z: -2.75 }); P(juror, { x: 1.2, face: -1, pose: t > tMod ? 'cheer' : 'idle', expr: 'grin', z: -2.75 });
        L1(tSieben - .05, '7 SCHEINE', .62); L2(t, tEpo, '7 EPOCHEN', .66, gold); } },
    // why
    { s: bw.s, e: tJedes - .05, light: WARM, cam: C(bw.s, tJedes, -10.4, -9.7, -2), fx: () => { qmarks(0, -3.1, -2.4, bw.s + .2, 3, .32); },
      draw: t => { bgPass({ w: 'street' }); note(0, -2.6, -2.3, .7, gk(tKeine - .2), 5, {});
        P(anwohner, { x: -1.1, face: 1, pose: 'hold', expr: 'worried' }); P(anwohnerin, { x: 1.1, face: -1, pose: 'idle', expr: 'neutral' });
        L1(bw.s, 'WEISST DU, WARUM …', .52); L2(t, tKeine, 'KEINE ECHTE BRÜCKE?', .52, gold); } },
    { s: tJedes - .05, e: tAlso - .05, light: DUSK, cam: C(tJedes, tAlso, -10.2, -9.5, 2), fx: () => { if (T > tEigene) flash(tEigene, .25, '255,90,70'); },
      draw: t => { bgPass({ w: 'hall' }); const sh = t > tEigene ? Math.sin(t * 30) * .04 : 0;
        const ps = [[landA, -1.45, 1, 'MEINE!'], [landB, -.5, 1, 'NEIN, MEINE!'], [landC, .5, -1, 'MEINE!!'], [landD, 1.45, -1, 'MEINE!']];
        ps.forEach(([fn, x, f, txt], j) => { P(fn, { x: x + sh * (j % 2 ? 1 : -1), face: f, pose: t > tEigene ? (j % 2 ? 'shock' : 'point') : 'wave', expr: t > tEigene ? 'worried' : 'grin', z: -2.6 - (j % 2) * .12 });
          if (t > tLand0(j)) bubbleText(x * .55, -2.5 - (j % 2) * .7, -2.35, tLand0(j), txt, .5); });
        function tLand0(j) { return tJedes + .15 + j * .28; }
        L1(tJedes - .05, 'JEDES LAND …', .6); L2(t, tEigene, 'WILL SEINE EIGENE!', .56, red); } },
    { s: tAlso - .05, e: tSo - .05, light: WARM, cam: C(tAlso, tSo, -10.4, -9.6, -2), fx: () => { if (T > tVer) sparkle(.6, -2.9, -2.3, tVer, .5, 8); if (T > tKeiner) qmarks(.6, -3.7, -2.4, tKeiner, 3, .24); },
      draw: t => { bgPass({ w: 'studio' }); openBook(-.55, -2.85, -2.3, 1.2, gk(tAlso), 'BRÜCKEN');
        setLayer(-2.28, 0); if (t > tAlso) { X.save(); X.translate(-.55, -2.62); bridgeArt(1, .5, .18, '#8a8a94', .012); X.restore(); }
        if (t > tVer - .2) { const k = gk(tVer - .2), m = clamp((t - tVer) / 1.2, 0, 1); setLayer(-2.3, 0); X.save(); X.translate(.7, -2.9); X.scale(k, k); rect(-.5, -.4, 1.0, .8); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
          X.translate(0, .26); const st = m < .5 ? 1 : 3; X.scale(1 + Math.sin(m * PI * 4) * .06, 1); bridgeArt(st, .8, .3 + m * .06, BCOL[st], .012); X.restore(); }
        P(grafiker, { x: -1.35, face: 1, pose: 'hold', item: 'quill', expr: t > tKeiner ? 'grin' : 'neutral', z: -2.7 }); P(juror, { x: 1.4, face: -1, pose: t > tKeiner ? 'shock' : 'idle', expr: t > tKeiner ? 'shock' : 'neutral', z: -2.7 });
        L1(tAlso - .05, t > tVer ? '… UND VERÄNDERT' : 'ABGEZEICHNET …', .56); L2(t, tKeiner, 'KEINER ERKENNT SIE!', .54, gold); } },
    { s: tSo - .05, e: bst.s, light: GOLDEN, cam: C(tSo, bst.s, -10.2, -9.5, 2), fx: () => { if (T > tBen) { sparkle(0, -2.8, -2.3, tBen, .8, 12); flash(tBen, .2, '255,240,200'); } },
      draw: t => { bgPass({ w: 'hall' }); note(0, -2.7, -2.3, .75, gk(tSo), 3, {});
        [[landA, -1.45, 1], [landB, -.5, 1], [landC, .5, -1], [landD, 1.45, -1]].forEach(([fn, x, f], j) => P(fn, { x, face: f, pose: t > tNiemand ? 'cheer' : 'idle', expr: 'grin', z: -2.6 - (j % 2) * .12, jump: t > tNiemand ? hop(t + j) : 0 }));
        L1(tSo - .05, 'SO FÜHLT SICH …', .6); L2(t, tNiemand, 'NIEMAND BENACHTEILIGT', .5, green); } },
    // stam
    { s: bst.s, e: tBr2 - .05, light: DAY, cam: C(bst.s, tBr2, -10.4, -9.7, -2), fx: () => { if (T > tLustig) sparkle(-.9, -2.3, -2.35, tLustig, .5, 8); },
      draw: t => { bgPass({ w: 'dutch', zs: [38, 20, 7], tulips: true }); bigCal(.55, -3.0, -2.3, .45, '2011', 'NIEDERLANDE', gk(t2011 - .1), '#e0601a');
        P(designer, { x: -.9, face: 1, pose: t > tLustig ? 'cheer' : 'hold', expr: 'grin', lean: t > tLustig ? Math.sin(t * 14) * 4 : 0 }); if (t > tLustig) bubbleText(-.2, -2.3, -2.35, tLustig, 'HAHA!', .55, '#ffffff');
        note(-.55, -1.15, -2.62, .22, gk(tDes), 5, { rot: .2 });
        L1(bst.s, '2011', .7); L2(t, tLustig, 'EIN DESIGNER LACHT', .52, orange); } },
    { s: tBr2 - .05, e: bb.s, light: DAY, cam: C(tBr2, bb.s, -10.2, -9.5, 2), fx: () => { if (T > tBaut) { sparkle(.6, -2.9, -2.3, tBaut, .7, 10); flash(tBaut, .2, '255,230,160'); } },
      draw: t => { bgPass({ w: 'dutch', zs: [38, 20, 7], tulips: true }); thought(.5, -3.0, -2.35, tBr2, 1.0, () => { bridgeArt(5, .9, .35, BCOL[5], .02); X.translate(0, 0); });
        if (t > tDann) { qmarks(.5, -3.9, -2.4, tBr2 + .3, 0, .2); }
        P(designer, { x: -1.0, face: 1, pose: t > tBaut ? 'up' : 'hold', item: t > tBaut ? 'hammer' : 'plan', expr: t > tBaut ? 'grin' : 'smile', jump: t > tEben ? hop(t) : 0 });
        L1(tBr2 - .05, 'GIBT ES NICHT?', .62); L2(t, tDann, 'DANN BAUT MAN SIE EBEN!', .5, orange); } },
    // build
    { s: bb.s, e: tAus - .05, light: DAY, cam: C(bb.s, tAus, -10.4, -9.7, -2), fx: () => { if (T > tJa) flash(tJa, .25, '255,230,160'); if (T > tOk) sparkle(.6, -2.8, -2.3, tOk, .6, 8); },
      draw: t => { bgPass({ w: 'office' }); if (t < tZB) stampText(0, -2.9, -2.3, tJa, 'JA!', .9, green); else smileyLetter(.15, -2.9, -2.3, 1.15, gk(tZB));
        P(buerger, { x: -1.15, face: 1, pose: t > tJa ? 'cheer' : 'hold', expr: 'grin' }); P(designer, { x: 1.2, face: -1, pose: t > tOk ? 'cheer' : 'idle', expr: 'grin', jump: t > tOk ? hop(t) : 0 });
        L1(bb.s, t > tZB ? 'DIE ZENTRALBANK …' : 'SPIJKENISSE SAGT …', .5); L2(t, t > tZB ? tHumor : tJa, t > tZB ? '… MIT HUMOR: OK!' : 'JA!', .6, gold); } },
    { s: tAus - .05, e: br.s, light: GOLDEN, cam: WIDE(tAus, br.s, -13.5, -12.4, -1.5), fx: () => { for (let i = 0; i < 7; i++) { const t0 = tEnt + i * .3; puff(BRIDGES7[i].x, BRIDGES7[i].z - .3, t0, BRIDGES7[i].z > 30 ? .9 : .5); } },
      draw: t => { const bl = ALL7.map((b, j) => Object.assign({}, b, { k: clamp((t - tEnt - j * .3) / .45, 0, 1) }));
        bgPass({ w: 'dutch', bridges: bl,  });
        P(designer, { x: 1.0, face: -1, hat: 'hard', pose: t > tEnt ? 'cheer' : 'point', expr: 'grin', z: 2 });
        if (t > tFarbe) for (let i = 0; i < 7; i++) note(-1.62 + i * .54, -7.3, -2.6, .27, gk(tFarbe + i * .06), i, { rot: 0 });
        L1W(tAus - .05, 'GEFÄRBTER BETON', .56); L2W(t, tForm, 'WIE AUF DEM GELD!', .6, gold); }, capY: 1620 },
    // react
    { s: br.s, e: tUnd2 - .05, light: DAY, cam: C(br.s, tUnd2, -10.4, -9.7, -2), fx: () => { if (T > tGesch) sparkle(1.1, -2.3, -2.35, tGesch + .2, .5, 8); },
      draw: t => { bgPass({ w: 'dutch', bridges: [{ i: 4, x: 0, z: 7 }], zs: [38, 20, 7], tulips: true });
        P(anwohner, { x: -1.15, face: 1, pose: t > tGesch ? 'cheer' : 'point', expr: t > tGesch ? 'grin' : 'worried' }); if (t > tHaess && t < tGesch) bubbleText(-.5, -2.5, -2.35, tHaess, 'HÄSSLICH!', .55);
        P(designer, { x: 1.15, face: -1, pose: t > tGesch - .3 ? 'hold' : 'idle', expr: 'grin' }); if (t > tGesch - .3) note(.75, -2.2, -2.35, .3, gk(tGesch - .3), 4, {});
        if (t > tGesch + .3) bubbleText(-.5, -2.5, -2.35, tGesch + .3, 'HAHA, COOL!', .5);
        L1(br.s, 'MANCHE ANWOHNER …', .56); L2(t, tHaess, t > tGesch ? 'BIS SIE DIE GESCHICHTE HÖREN' : 'FINDEN SIE HÄSSLICH', .44, t > tGesch ? green : red); } },
    { s: tUnd2 - .05, e: bf.s, light: WARM, cam: C(tUnd2, bf.s, -10.2, -9.5, 2), fx: () => { if (T > tDisney) sparkle(.4, -2.6, -2.35, tDisney, .6, 10); },
      draw: t => { bgPass({ w: 'studio' }); draftDesk(.9, -2.45, { art: 2 });
        P(grafiker, { x: -.4, face: 1, pose: t > tNennt ? 'shock' : 'hold', expr: t > tNennt ? 'neutral' : 'smile' }); if (t > tNennt) bubbleText(.6, -2.75, -2.35, tNennt + .1, t > tDisney - .1 ? 'KLEINES DISNEYLAND!' : '…', .5);
        L1(tUnd2 - .05, 'UND DER ERFINDER?', .58); L2(t, tDisney, '„KLEINES DISNEYLAND“', .5, gold); } },
    // future
    { s: bf.s, e: bp.s, light: DAY, cam: C(bf.s, bp.s, -10.4, -9.6, -2), fx: () => { if (T > tVersch) flash(tVersch, .3, '255,90,70'); flyBirds(tVoeg - .1, 7); },
      draw: t => { bgPass({ w: 'street' }); const fade = 1 - clamp((t - tVersch) / .6, 0, 1);
        note(0, -2.75, -2.3, .95, gk(bf.s), 1, { art: fade, birds: t > tVoeg - .3 ? clamp((t - tVoeg + .3) / .5, 0, 1.4) : 0 });
        if (t > t2030 - .1) bigCal(-1.0, -3.7, -2.25, .36, '2030er', 'ANFANG', gk(t2030 - .1), '#2a6ad0');
        P(buerger, { x: -1.15, face: 1, pose: t > tVersch ? 'shock' : 'hold', expr: t > tVersch ? 'shock' : 'smile' }); P(anwohnerin, { x: 1.15, face: -1, pose: t > tVoeg ? 'cheer' : 'idle', expr: t > tVoeg ? 'grin' : 'worried', jump: t > tVoeg ? hop(t) : 0 });
        L1(bf.s, t > tNeue ? 'NEUE SCHEINE:' : 'BALD VERSCHWINDEN SIE', .5); L2(t, tVoeg, 'VÖGEL STATT BRÜCKEN', .54, skyC); } },
    // payoff
    { s: bp.s, e: tGlueck - .05, light: GOLDEN, cam: WIDE(bp.s, tGlueck, -13.8, -12.6, -1.5), fx: () => { if (T > tEinem) { sparkle(0, -3.0, -2.6, tEinem, .9, 12); flash(tEinem, .3, '255,240,200'); } },
      draw: t => { bgPass({ w: 'dutch', bridges: ALL7 }); P(anwohner, { x: -1.6, face: 1, pose: t > tEinem ? 'point' : 'idle', expr: 'neutral', z: 2 }); P(designer, { x: 1.6, face: -1, pose: t > tEinem ? 'cheer' : 'wave', expr: 'grin', z: 2 });
        L1W(bp.s, 'KEINEM LAND …', .62); L2W(t, tJetzt, t > tEinem ? 'JETZT ALLE IN EINEM!' : 'SOLLTEN SIE GEHÖREN', .52, gold); }, capY: 1620 },
    { s: tGlueck - .05, e: 9999, light: GOLDEN, cam: C(tGlueck, tGlueck + 5, -10.6, -9.8, -2), fx: () => { if (T > tGlueck) { flash(tGlueck, .5, '255,240,200'); confetti(tGlueck - .1, 100); } },
      draw: t => { bgPass({ w: 'dutch', bridges: [B1, { i: 5, x: -6, z: 13 }, { i: 0, x: 6, z: 20 }], zs: [50, 20, 13, 7], tulips: true });
        for (const [x, fn, f] of [[-1.35, designer, 1], [-.45, anwohner, 1], [.45, anwohnerin, -1], [1.35, buerger, -1]]) P(fn, Object.assign({ x, face: f, pose: 'cheer', expr: 'grin', jump: hop(t + x) }, fn === designer ? { hat: 'party2' } : {}));
        L1(tGlueck - .05, 'GLÜCKWUNSCH,', .66); L2(t, tNL, 'NIEDERLANDE!', .8, orange); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}
build();
window.render = render;
