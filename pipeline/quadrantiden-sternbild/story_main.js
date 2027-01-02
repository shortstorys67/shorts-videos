// Quadrantiden: generische Bohnenkopf-Figuren (Astronom 1795, Italiener 1825, Astronomen 1922, Sterngucker 1490, Forscherin 2003, Familie) –
// keine Porträts realer Personen, keine Marken. Sternbilder stilisiert.
const astronom = o => Object.assign({ c: '#2a3a6a', hat: 'tricorn', belt: '#c89a3a', shoe: '#2a2230', seed: 951, h: 1.78, expr: 'smile', must: '#e8e4ea' }, o);
const gehilfe = o => Object.assign({ c: '#7a4a3a', hat: 'beret', belt: null, shoe: '#2a2230', seed: 953, h: 1.62, expr: 'grin' }, o);
const italiener = o => Object.assign({ c: '#2a6a4a', hat: 'fedora', belt: null, shoe: '#3a2a1e', seed: 955, h: 1.76, expr: 'neutral', must: '#2a1e18' }, o);
const bauerin = o => Object.assign({ c: '#a84a3a', hat: 'scarf', belt: null, shoe: '#3a2a1e', seed: 957, h: 1.66, expr: 'neutral' }, o);
const prof1 = o => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: null, shoe: '#1a1a22', seed: 959, h: 1.8, expr: 'neutral', must: '#5a5a5a' }, o);
const prof2 = o => Object.assign({ c: '#4a3a5a', hat: 'hair', belt: null, shoe: '#1a1a22', seed: 961, h: 1.74, expr: 'neutral' }, o);
const prof3 = o => Object.assign({ c: '#3a4a3a', hat: 'fedora', belt: null, shoe: '#1a1a22', seed: 963, h: 1.78, expr: 'neutral' }, o);
const guck1 = o => Object.assign({ c: '#a8323a', hat: 'futou', belt: '#2a2026', shoe: '#1e1b22', seed: 965, h: 1.76, expr: 'neutral' }, o);
const guck2 = o => Object.assign({ c: '#3a6a9a', hat: 'hood', belt: '#c89a3a', shoe: '#2a2230', seed: 967, h: 1.7, expr: 'neutral' }, o);
const guck3 = o => Object.assign({ c: '#5a7a3a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 969, h: 1.72, expr: 'neutral' }, o);
const forscherin = o => Object.assign({ c: '#e8eef4', hat: 'bun', belt: null, shoe: '#2a2230', seed: 971, h: 1.68, expr: 'smile' }, o);
const papa = o => Object.assign({ c: '#3a6a9a', hat: 'beanie', belt: null, shoe: '#2a1e18', seed: 973, h: 1.8, expr: 'grin' }, o);
const mama = o => Object.assign({ c: '#b04a5a', hat: 'scarf', belt: null, shoe: '#3a2228', seed: 975, h: 1.68, expr: 'grin' }, o);
const kid = o => Object.assign({ c: '#e0a030', hat: 'wool', belt: null, shoe: '#2a2230', seed: 977, h: 1.2, kid: true, expr: 'grin' }, o);
const P = (fn, o) => { const p = fn(Object.assign({ z: -2.6 }, o)); person(p); return p; };
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bpar = B('paris'), bsk = B('sky'), bit = B('italy'), bro = B('rome'), bwh = B('why'), brk = B('rock'), bgl = B('glow'), bto = B('tonight'), bpa = B('payoff');
  const tNicht = w('nicht'), tUnd = w('Und'), tMontag = w('Montag'), tRegnen = w('regnen'),
    t1795 = w('1795'), tAstro = w('Astronom'), tZehn = w('zehntausende'), tMit = w('mit', bpar.s), tViertel = w('Viertelkreis'), tWand = w('Wand'), tMQ = w('Mauerquadranten'),
    tDank = w('Dankbarkeit'), tHimmel = w('Himmel', bsk.s), tDrache = w('Drache'), tBaer = w('Bärenhüter'), tEin = w('Ein', bsk.s + 2), tGeb = w('geboren'), tMQ2 = w('Mauerquadrant', bsk.s + 2),
    t1825 = w('1825'), tItal = w('Italiener'), tPloetz = w('plötzlich'), tSchwarm = w('Schwarm'), tEcke = w('Ecke'), tNach = w('Nach', bit.s), tQuad = w('Quadrantiden'),
    t1922 = w('1922'), tRaeum = w('räumen'), tRom = w('Rom'), tNur = w('Nur', bro.s), t88 = w('88'), tBleiben = w('bleiben'), tDer = w('Der', bro.s + 4), tFliegt = w('fliegt'), tRaus = w('raus'),
    tWeisst = w('Weißt'), tWirk = w('wirklich'), t1490 = w('1490'), tChina = w('China'), tKomet = w('Kometen', bwh.s), tDanach = w('Danach'), tVersch = w('verschwunden', bwh.s),
    t2003 = w('2003'), tTele = w('Teleskop'), tDunkel = w('dunklen'), tKreist = w('kreist'), tVerm = w('Vermutlich'), tRest = w('Überrest'), tSeine = w('Seine'), tStaub = w('Staubspur'), tKreuzt = w('kreuzt'), tJan = w('Januar', brk.s),
    tRasen = w('rasen'), t41 = w('41'), tSek = w('Sekunde'), tVergl = w('verglühen'),
    tHoeh = w('Höhepunkt'), tWenige = w('wenige'), tMo = w('Montag', bto.s), tHalb = w('halb'), tAlso = w('Also'), tWarm = w('warm'), tOben = w('oben'),
    tGel = w('gelöscht'), tKomet2 = w('Komet', bpa.s), tVersch2 = w('verschwunden', bpa.s), tNur2 = w('Nur', bpa.s), tKeiner = w('keiner'), tGesagt = w('gesagt');
  KICKS = [[tNicht, 18], [tRegnen, 12], [t1795, 12], [tZehn, 10], [tWand, 10], [tMQ, 14], [tHimmel, 10], [tDrache, 10], [tBaer, 10], [tGeb, 16], [t1825, 12], [tPloetz, 14], [tSchwarm, 12], [tQuad, 18],
    [t1922, 12], [tRaeum, 12], [t88, 14], [tBleiben, 8], [tRaus, 22], [tWeisst, 10], [t1490, 12], [tKomet, 12], [tVersch, 18], [t2003, 12], [tDunkel, 14], [tRest, 12], [tKreuzt, 14],
    [t41, 16], [tVergl, 14], [tHalb, 12], [tOben, 14], [tGel, 16], [tVersch2, 12], [tKeiner, 22]].map(([t, a]) => ({ t, a }));
  TREMORS = [{ a: tNicht - .05, b: tNicht + .6, amp: 1.8 }, { a: tRaus - .1, b: tRaus + .7, amp: 2.6 }, { a: tVersch - .05, b: tVersch + .6, amp: 1.6 },
    { a: tRasen - .1, b: tVergl + .6, amp: 1.2 }, { a: tGel - .05, b: tGel + .5, amp: 1.6 }, { a: tKeiner - .05, b: tKeiner + 1.2, amp: 2.2 }];
  DANGER = [tNicht, tRaus, tVersch, tGel];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  // Himmels-Kamera: Figuren unten, viel Himmel
  const SKY = (t0, t1, a, b, r, x0 = 0, x1 = .15) => t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.6 }]);
  const gk = t0 => eob((T - t0) / .35);
  const NITE = () => ({ gold: .05, night: .72 }), WARM = () => ({ gold: .55, night: .2 }), DAY = () => ({ gold: .08 });
  const L1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  // Himmels-Shots: Texte unten über den Köpfen
  const S1 = (t0, txt, s = .5) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const S2 = (t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0 - .1, txt, s, c); };
  const LX = (x, t0, txt, s = .5) => label(x, -4.85, -2.2, t0, txt, s, '#ffffff');
  const LX2 = (x, t, t0, txt, s = .54, c = '#ffe14d') => { if (t > t0 - .1) stampText(x, -4.15, -2.15, t0 - .1, txt, s, c); };
  const hop = t => -.07 * Math.abs(Math.sin(t * 6));
  const gold = '#ffd23a', red = '#ff5a4a', green = '#9aff6a', skyC = '#7ad0ff';
  const K = (t0, d = .9) => clamp((T - t0) / d, 0, 1);
  SHOTS = [
    // hook
    { s: 0, e: tUnd - .05, light: NITE, cam: SKY(0, tUnd, -10.4, -9.8, -2), fx: () => { if (T > tNicht) flash(tNicht, .35, '255,90,70'); },
      draw: t => { bgPass({ w: 'winter', met: 1.0, cons: { quad: 1, boot: .6, drac: .6, cross: K(tNicht, .35) } });
        P(papa, { x: -1.0, face: 1, pose: t > tNicht ? 'shock' : 'point', expr: t > tNicht ? 'shock' : 'grin', arms: t > tNicht ? null : [-.2, -2.6] }); P(kid, { x: .55, face: -1, pose: t > tNicht ? 'shock' : 'up', expr: t > tNicht ? 'shock' : 'grin', z: -2.5 });
        S1(0, t > w('Sternbild') ? 'AUS EINEM STERNBILD,' : 'DIESE STERNSCHNUPPEN …', .56); S2(t, tNicht, 'DAS ES NICHT MEHR GIBT!', .52, red); } },
    { s: tUnd - .05, e: bpar.s, light: NITE, cam: SKY(tUnd, bpar.s, -10.2, -9.6, 2), fx: () => { if (T > tRegnen) sparkle(0, -2.9, -2.3, tRegnen, .7, 10); },
      draw: t => { bgPass({ w: 'winter', met: t > tRegnen - .2 ? 2.6 : 1.2, metBig: 1.2 });
        P(mama, { x: -1.05, face: 1, pose: t > tRegnen ? 'cheer' : 'wave', expr: 'grin', jump: t > tRegnen ? hop(t) : 0 }); P(kid, { x: .2, face: 1, pose: 'up', expr: 'grin', z: -2.45, jump: t > tRegnen ? hop(t + .4) : 0 }); P(papa, { x: 1.15, face: -1, pose: t > tRegnen ? 'cheer' : 'idle', expr: 'grin' });
        S1(tUnd - .05, 'IN DER NACHT AUF MONTAG', .5); S2(t, tRegnen, 'REGNEN SIE WIEDER!', .56, gold); } },
    // paris 1795
    { s: bpar.s, e: tMit - .05, light: WARM, cam: C(bpar.s, tMit, -10.4, -9.7, -2, -.1, .1), fx: () => { if (T > tZehn) twinkleStars(tZehn); },
      draw: t => { bgPass({ w: 'obs', aim: .5 }); bigCal(-.2, -3.35, -2.3, .46, '1795', 'PARIS', gk(t1795 - .1), '#2a3a8a');
        P(astronom, { x: -1.15, face: 1, pose: t > tZehn ? 'point' : 'hold', item: t > tZehn ? null : 'quill', expr: 'grin' }); P(gehilfe, { x: 1.2, face: -1, pose: t > tZehn ? 'shock' : 'hold', item: 'book', expr: t > tZehn ? 'shock' : 'smile' });
        L1(bpar.s, 'PARIS, 1795', .62); L2(t, tZehn, 'ZEHNTAUSENDE STERNE!', .52, gold); } },
    { s: tMit - .05, e: bsk.s, light: WARM, cam: C(tMit, bsk.s, -10.0, -9.95, 2, -.5, -.4), fx: () => { if (T > tMQ) sparkle(-2.0, -4.0, -2.35, tMQ, .7, 10); },
      draw: t => { bgPass({ w: 'obs', aim: .35 + .3 * Math.sin(clamp((t - tViertel) / 1.5, 0, 1) * PI / 2) , desk: false });
        P(astronom, { x: -.55, face: -1, pose: t > tViertel ? 'point' : 'idle', expr: 'grin', arms: t > tViertel ? [-.2, -2.4] : null }); P(gehilfe, { x: .75, face: -1, pose: t > tMQ ? 'cheer' : 'idle', expr: 'grin', jump: t > tMQ ? hop(t) : 0 });
        LX(-.45, tMit - .05, 'SEIN WERKZEUG:', .6); LX2(-.45, t, tMQ, 'DER MAUERQUADRANT', .56, gold); } },
    // sky: ans Firmament
    { s: bsk.s, e: tEin - .05, light: NITE, cam: SKY(bsk.s, tEin, -10.4, -9.8, -2), fx: () => { if (T > tHimmel) sparkle(-.9, -2.2, -2.35, tHimmel, .5, 8); },
      draw: t => { bgPass({ w: 'winter', houses: false, scope: -2.4, cons: { boot: K(tBaer - .2, .6), drac: K(tDrache - .2, .6), names: 1 } });
        P(astronom, { x: -1.0, face: 1, pose: 'up', item: null, expr: 'grin' }); P(gehilfe, { x: 1.05, face: -1, pose: t > tBaer ? 'point' : 'idle', expr: 'grin', arms: t > tBaer ? [-.2, -2.5] : null });
        S1(bsk.s, 'AUS DANKBARKEIT: AN DEN HIMMEL!', .4); S2(t, tDrache, t > tBaer ? 'ZWISCHEN DRACHE & BÄRENHÜTER' : 'ZWISCHEN DRACHE …', .44, skyC); } },
    { s: tEin - .05, e: bit.s, light: NITE, cam: SKY(tEin, bit.s, -10.2, -9.6, 2), fx: () => { if (T > tGeb) { flash(tGeb, .25, '255,230,160'); } },
      draw: t => { bgPass({ w: 'winter', houses: false, scope: -2.4, cons: { boot: 1, drac: 1, quad: K(tEin, 1.0), names: 1 } });
        P(astronom, { x: -1.0, face: 1, pose: t > tGeb ? 'cheer' : 'up', expr: 'grin', jump: t > tGeb ? hop(t) : 0 }); P(gehilfe, { x: 1.05, face: -1, pose: t > tGeb ? 'cheer' : 'idle', expr: 'grin', jump: t > tGeb ? hop(t + .3) : 0 });
        S1(tEin - .05, 'EIN NEUES STERNBILD:', .56); S2(t, tMQ2, 'DER MAUERQUADRANT!', .56, gold); } },
    // italy 1825
    { s: bit.s, e: tNach - .05, light: NITE, cam: SKY(bit.s, tNach, -10.4, -9.8, -2), fx: () => { if (T > tPloetz) flash(tPloetz, .2, '200,220,255'); },
      draw: t => { bgPass({ w: 'winter', met: t > tSchwarm - .3 ? 2.6 : .2, cons: { quad: t > tEcke - .2 ? .7 : 0 } }); bigCal(0, -3.15, -2.3, .4, '1825', 'JANUAR', gk(t1825 - .1), '#2a7a4a');
        P(italiener, { x: -1.05, face: 1, pose: t > tPloetz ? 'shock' : 'idle', expr: t > tPloetz ? 'shock' : 'neutral', hatLift: t > tPloetz && t < tPloetz + .6 ? .12 : 0 }); P(bauerin, { x: 1.1, face: -1, pose: t > tEcke ? 'point' : (t > tSchwarm ? 'shock' : 'idle'), expr: t > tSchwarm ? 'shock' : 'neutral', arms: t > tEcke ? [-.2, -2.5] : null });
        S1(bit.s, t > tItal ? 'EIN ITALIENER SIEHT …' : 'JANUAR 1825', .5); S2(t, tSchwarm, t > tEcke ? 'GENAU AUS DIESER ECKE!' : 'EINEN SCHWARM STERNSCHNUPPEN!', .42, skyC); } },
    { s: tNach - .05, e: bro.s, light: NITE, cam: SKY(tNach, bro.s, -10.2, -9.6, 2), fx: () => { if (T > tQuad) { sparkle(0, -2.7, -2.35, tQuad, .9, 12); flash(tQuad, .25, '255,240,200'); } },
      draw: t => { bgPass({ w: 'winter', met: 2.2, cons: { quad: 1, names: 1 } });
        P(italiener, { x: -1.05, face: 1, pose: t > tQuad ? 'cheer' : 'point', expr: 'grin', arms: t > tQuad ? null : [-.2, -2.5], jump: t > tQuad ? hop(t) : 0 }); P(bauerin, { x: 1.1, face: -1, pose: t > tQuad ? 'cheer' : 'idle', expr: 'grin', jump: t > tQuad ? hop(t + .3) : 0 });
        S1(tNach - .05, 'BENANNT NACH DEM STERNBILD:', .44); S2(t, tQuad, 'QUADRANTIDEN!', .72, gold); } },
    // rome 1922
    { s: bro.s, e: tNur - .05, light: DAY, cam: C(bro.s, tNur, -10.4, -9.7, -2), fx: () => { if (T > tRaeum) sparkle(0, -3.0, -2.35, tRaeum, .5, 8); },
      draw: t => { bgPass({ w: 'rome' });
        P(prof1, { x: -1.25, face: 1, pose: t > tRaeum ? 'point' : 'idle', expr: 'neutral' }); P(prof2, { x: 1.25, face: -1, pose: t > tRaeum ? 'hold' : 'idle', item: t > tRaeum ? 'scroll' : null, expr: 'smile' });
        L1(bro.s, 'ROM, 1922', .62); L2(t, tRaeum, 'DER HIMMEL WIRD AUFGERÄUMT', .46, gold); } },
    { s: tNur - .05, e: tDer - .05, light: DAY, cam: C(tNur, tDer, -10.2, -9.6, 2), fx: () => { if (T > tBleiben) sparkle(0, -2.9, -2.3, tBleiben, .6, 8); },
      draw: t => { bgPass({ w: 'rome' }); chartBoard(0, -2.85, -2.3, .78, { n: Math.floor(24 * K(t88 - .3, 1.2)), quad: 0, title: '88 STERNBILDER' });
        P(prof1, { x: -1.45, face: 1, pose: 'point', expr: 'neutral', z: -2.7 }); P(prof3, { x: 1.45, face: -1, pose: t > tBleiben ? 'wave' : 'idle', expr: 'smile', z: -2.7 });
        L1(tNur - .05, 'NUR 88 STERNBILDER …', .52); L2(t, tBleiben, '… DÜRFEN BLEIBEN', .56, green); } },
    { s: tDer - .05, e: bwh.s, light: DAY, cam: C(tDer, bwh.s, -10.2, -9.95, -2), fx: () => { if (T > tRaus) flash(tRaus, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'rome' }); chartBoard(0, -2.85, -2.3, .78, { n: 24, quad: K(tRaus - .3, .45), title: '88 STERNBILDER' });
        if (t > tRaus) stampText(.2, -2.4, -2.25, tRaus, 'GESTRICHEN!', .5, red);
        P(prof1, { x: -1.45, face: 1, pose: t > tFliegt ? 'point' : 'idle', expr: 'neutral', z: -2.7 }); P(prof2, { x: 1.45, face: -1, pose: t > tRaus ? 'shock' : 'idle', expr: t > tRaus ? 'shock' : 'neutral', z: -2.7 });
        L1(tDer - .05, 'DER MAUERQUADRANT …', .54); L2(t, tFliegt, '… FLIEGT RAUS!', .66, red); } },
    // why
    { s: bwh.s, e: t1490 - .05, light: NITE, cam: SKY(bwh.s, t1490, -10.4, -9.8, -2), fx: () => { qmarks(0, -3.2, -2.4, bwh.s + .2, 3, .3); },
      draw: t => { bgPass({ w: 'winter', met: 1.4 });
        P(kid, { x: -.7, face: 1, pose: 'up', expr: 'neutral', z: -2.5 }); P(papa, { x: .9, face: -1, pose: t > tWirk ? 'shock' : 'idle', expr: t > tWirk ? 'worried' : 'neutral' });
        S1(bwh.s, 'WEISST DU, WOHER …', .54); S2(t, tWirk, 'SIE WIRKLICH KOMMEN?', .56, gold); } },
    { s: t1490 - .05, e: tDanach - .05, light: NITE, cam: SKY(t1490, tDanach, -10.2, -9.6, 2), fx: () => { if (T > tKomet) sparkle(1.2, -3.6, -2.35, tKomet, .8, 10); },
      draw: t => { bgPass({ w: 'east', comet: { x: 700, y: 420, k: K(tKomet - .8, .8) } }); bigCal(0, -3.0, -2.3, .4, '1490', 'OSTASIEN', gk(t1490 - .1), '#a8323a');
        P(guck1, { x: -1.35, face: 1, pose: t > tKomet ? 'point' : 'idle', expr: t > tKomet ? 'shock' : 'neutral', arms: t > tKomet ? [-.2, -2.5] : null }); P(guck2, { x: -.2, face: 1, pose: t > tKomet ? 'up' : 'idle', expr: t > tKomet ? 'grin' : 'neutral', z: -2.5 }); P(guck3, { x: 1.2, face: -1, pose: t > tKomet ? 'shock' : 'hold', item: t > tKomet ? null : 'scroll', expr: t > tKomet ? 'shock' : 'neutral' });
        S1(t1490 - .05, t > tChina ? 'CHINA, JAPAN, KOREA' : '1490', .56); S2(t, tKomet, 'EIN KOMET!', .68, skyC); } },
    { s: tDanach - .05, e: brk.s, light: NITE, cam: SKY(tDanach, brk.s, -10.2, -9.9, -2), fx: () => { if (T > tVersch) { flash(tVersch, .3, '255,90,70'); qmarks(1.0, -3.6, -2.4, tVersch + .2, 3, .3); } },
      draw: t => { bgPass({ w: 'east', comet: { x: 700, y: 420, k: 1 - K(tVersch - .1, .5) } });
        P(guck1, { x: -1.35, face: 1, pose: t > tVersch ? 'shock' : 'point', expr: t > tVersch ? 'shock' : 'grin' }); P(guck2, { x: -.2, face: 1, pose: t > tVersch ? 'shock' : 'up', expr: t > tVersch ? 'worried' : 'grin', z: -2.5 }); P(guck3, { x: 1.2, face: -1, pose: 'shock', expr: 'shock' });
        S1(tDanach - .05, 'DANACH …', .6); S2(t, tVersch, 'SPURLOS VERSCHWUNDEN!', .52, red); } },
    // rock 2003
    { s: brk.s, e: tVerm - .05, light: () => ({ night: .35 }), cam: C(brk.s, tVerm, -10.4, -9.7, -2), fx: () => { if (T > tDunkel) sparkle(.35, -3.0, -2.35, tDunkel, .5, 8); },
      draw: t => { bgPass({ w: 'ctrl' }); bigCal(1.2, -1.75, -2.28, .42, '2003', 'TELESKOP', gk(t2003 - .1), '#2a6ad0');
        monitorQ(.35, -2.95, -2.32, .62, () => { const k = K(tDunkel - .3, .5); X.beginPath(); X.ellipse(0, 0, 1.1, .45, -.2, 0, 2 * PI); X.strokeStyle = 'rgba(122,208,255,.6)'; X.lineWidth = .02; X.setLineDash([.06, .05]); X.stroke(); X.setLineDash([]);
          if (t > tKreist) { X.beginPath(); X.ellipse(0, 0, 1.12, .47, -.2, 0, 2 * PI); X.strokeStyle = 'rgba(255,214,120,.85)'; X.lineWidth = .05; X.stroke(); }
          const a = (t - brk.s) * .8; if (k > 0) rockShape(Math.cos(a) * 1.1 * Math.cos(-.2) - Math.sin(a) * .45 * Math.sin(-.2), Math.cos(a) * 1.1 * Math.sin(-.2) + Math.sin(a) * .45 * Math.cos(-.2), .16 * k, t); });
        P(forscherin, { x: -1.35, face: 1, pose: t > tDunkel ? 'point' : 'idle', expr: t > tDunkel ? 'grin' : 'smile', z: -2.7 });
        L1(brk.s, t > tTele ? 'EIN TELESKOP ENTDECKT …' : '2003', .52); L2(t, tDunkel, t > tKreist ? 'KREIST WIE DER SCHWARM!' : 'EINEN DUNKLEN BROCKEN', .48, t > tKreist ? gold : skyC); } },
    { s: tVerm - .05, e: tSeine - .05, light: () => ({ night: .35 }), cam: C(tVerm, tSeine, -10.2, -9.6, 2), fx: () => { if (T > tRest) sparkle(.35, -3.0, -2.35, tRest, .6, 10); },
      draw: t => { bgPass({ w: 'ctrl' }); monitorQ(.35, -2.95, -2.32, .62, () => { const g = K(tRest - .2, .6); X.save(); X.globalAlpha = .6 * g; X.translate(-.15, .05); X.scale(.0024, .0024); X.translate(-W / 2, -H * .3);
            comet({ x: W / 2, y: H * .3, k: 1 }, 0, 0); X.restore(); rockShape(-.15, .05, .2, t * .6); });
        P(forscherin, { x: -1.35, face: 1, pose: t > tRest ? 'cheer' : 'hold', item: t > tRest ? null : 'book', expr: 'grin', z: -2.7, jump: t > tRest ? hop(t) : 0 });
        L1(tVerm - .05, 'VERMUTLICH …', .6); L2(t, tRest, 'EIN REST DES KOMETEN!', .5, gold); } },
    { s: tSeine - .05, e: bgl.s, light: () => ({ night: .35 }), cam: C(tSeine, bgl.s, -10.4, -9.7, -2), fx: () => { if (T > tKreuzt) flash(tKreuzt, .2, '255,230,160'); },
      draw: t => { bgPass({ w: 'ctrl' }); monitorQ(.35, -2.95, -2.32, .62, () => {
          const sg = X.createRadialGradient(0, 0, .01, 0, 0, .2); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(.4, '#ffc840'); sg.addColorStop(1, 'rgba(255,160,40,0)'); X.fillStyle = sg; X.fillRect(-.2, -.2, .4, .4);
          X.beginPath(); X.ellipse(0, 0, .75, .5, 0, 0, 2 * PI); X.strokeStyle = 'rgba(122,208,255,.8)'; X.lineWidth = .02; X.stroke();
          const sk = K(tStaub - .2, .8); X.save(); X.rotate(1.2); for (let i = 0; i < 160 * sk; i++) { const a = i / 160 * 2 * PI, r = .95 + rnd(i) * .05; X.fillStyle = 'rgba(255,214,120,.85)'; X.fillRect(Math.cos(a) * 1.15 * r - .55, Math.sin(a) * .22 * r, .018, .018); } X.restore();
          const ea = -PI * .5 - .9 + 1.6 * K(tSeine, tJan - tSeine); const ex = Math.cos(ea) * .75, ey = Math.sin(ea) * .5; ell(ex, ey, .07, .07); X.fillStyle = '#3a8ad8'; X.fill(); X.strokeStyle = '#ffffff'; X.lineWidth = .012; X.stroke();
          if (t > tKreuzt) { X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText('ERDE', ex, ey - .12); X.textAlign = 'left'; } });
        P(forscherin, { x: -1.35, face: 1, pose: t > tKreuzt ? 'point' : 'idle', expr: 'grin', z: -2.7 });
        L1(tSeine - .05, 'SEINE STAUBSPUR …', .56); L2(t, tKreuzt, 'KREUZT DIE ERDE IM JANUAR', .46, gold); } },
    // glow
    { s: bgl.s, e: bto.s, light: NITE, cam: SKY(bgl.s, bto.s, -10.0, -9.95, 2), fx: () => { if (T > tVergl) { flash(tVergl, .35, '255,240,220'); sparkle(0, -2.6, -2.35, tVergl, .8, 12); } },
      draw: t => { bgPass({ w: 'winter', met: 3.0, metBig: 1.7 });
        P(kid, { x: -.75, face: 1, pose: t > tRasen ? 'shock' : 'up', expr: t > tRasen ? 'shock' : 'grin', z: -2.5 }); P(mama, { x: .85, face: -1, pose: t > tVergl ? 'cheer' : 'point', expr: 'grin', arms: t > tVergl ? null : [-.2, -2.5] });
        S1(bgl.s, 'DIE KÖRNCHEN RASEN MIT', .5); S2(t, t41, t > tVergl ? '… UND VERGLÜHEN!' : '41 KM PRO SEKUNDE!', .56, t > tVergl ? gold : skyC); } },
    // tonight
    { s: bto.s, e: tAlso - .05, light: NITE, cam: C(bto.s, tAlso, -10.4, -9.7, -2), fx: () => { if (T > tHalb) sparkle(0, -3.1, -2.3, tHalb, .6, 8); },
      draw: t => { bgPass({ w: 'winter', met: .8 }); bigCal(0, -3.1, -2.3, .5, t > tHalb ? '4:30' : 'MO', t > tHalb ? 'UHR FRÜH' : '4. JANUAR', gk(tMo - .2), '#2a4a9a');
        P(papa, { x: -1.2, face: 1, pose: t > tWenige ? 'point' : 'idle', expr: 'grin' }); P(mama, { x: 1.2, face: -1, pose: 'hold', item: 'cup', expr: 'grin' }); P(kid, { x: .45, face: -1, pose: t > tHalb ? 'shock' : 'idle', expr: t > tHalb ? 'shock' : 'grin', z: -2.45 });
        L1(bto.s, 'NUR WENIGE STUNDEN!', .56); L2(t, tMo, 'MONTAG, CA. 4:30 UHR', .54, gold); } },
    { s: tAlso - .05, e: bpa.s, light: NITE, cam: SKY(tAlso, bpa.s, -10.2, -9.6, 2), fx: () => { if (T > tOben) sparkle(0, -2.9, -2.3, tOben, .7, 10); },
      draw: t => { bgPass({ w: 'winter', met: t > tOben - .3 ? 2.6 : 1 });
        P(papa, { x: -1.2, face: 1, pose: t > tOben ? 'up' : 'hold', expr: 'grin' }); P(kid, { x: -.2, face: 1, pose: t > tOben ? 'cheer' : 'idle', expr: 'grin', z: -2.45, jump: t > tOben ? hop(t) : 0 }); P(mama, { x: 1.15, face: -1, pose: t > tOben ? 'up' : 'wave', expr: 'grin' });
        S1(tAlso - .05, 'WARM ANZIEHEN …', .6); S2(t, tOben, '… UND NACH OBEN SCHAUEN!', .5, gold); } },
    // payoff
    { s: bpa.s, e: tNur2 - .05, light: NITE, cam: SKY(bpa.s, tNur2, -10.4, -9.8, -2), fx: () => { if (T > tGel) flash(tGel, .3, '255,90,70'); },
      draw: t => { bgPass({ w: 'winter', cons: { quad: 1, boot: .5, drac: .5, cross: K(tGel - .2, .4), gone: K(tGel + .3, .8), names: 0 }, comet: { x: 820, y: 330, k: .9 * (1 - K(tVersch2 - .2, .5)) } });
        P(astronom, { x: -1.05, face: 1, pose: t > tGel ? 'shock' : 'point', expr: t > tGel ? 'shock' : 'neutral', arms: t > tGel ? null : [-.2, -2.5] }); P(guck1, { x: 1.1, face: -1, pose: t > tVersch2 ? 'shock' : 'idle', expr: t > tVersch2 ? 'worried' : 'neutral' });
        S1(bpa.s, 'STERNBILD GELÖSCHT,', .56); S2(t, tKomet2, 'KOMET VERSCHWUNDEN …', .56, red); } },
    { s: tNur2 - .05, e: 9999, light: NITE, cam: SKY(tNur2, tNur2 + 5, -10.6, -9.8, -2), fx: () => { if (T > tKeiner) { flash(tKeiner, .4, '255,240,200'); sparkle(0, -2.9, -2.3, tKeiner, 1, 14); } },
      draw: t => { bgPass({ w: 'winter', met: t > tKeiner - .3 ? 3.4 : 2, metBig: 1.4 });
        for (const [x, fn, f] of [[-1.35, astronom, 1], [-.45, kid, 1], [.45, italiener, -1], [1.35, papa, -1]]) P(fn, { x, face: f, pose: t > tKeiner ? 'cheer' : 'up', expr: 'grin', jump: t > tKeiner ? hop(t + x) : 0, z: fn === kid ? -2.5 : -2.6 });
        S1(tNur2 - .05, 'NUR DEN STERNSCHNUPPEN …', .48); S2(t, tKeiner, 'HAT DAS KEINER GESAGT!', .52, gold); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || (sh.cam === undefined ? 1560 : 1560);
}
const _spk = sparkle; sparkle = (x, y, z, t0, s = 1, n = 5) => _spk(x, y, z, t0, s * .45, n);
function twinkleStars(t0) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const d = T - t0 - rnd(i * 3) * 1.2; if (d < 0) continue; const x = 90 + rnd(i * 5) * 900, y = 150 + rnd(i * 7) * 500, a = Math.max(0, Math.sin(d * 5 + i)) * Math.min(1, d * 3);
    X.fillStyle = `rgba(255,240,180,${a})`; X.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? 3 : 12, an = j * PI / 4; X.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } X.fill(); } X.restore(); }
build();
window.render = render;
