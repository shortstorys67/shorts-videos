// ---------- Christstollen & Butterbrief ----------
const prince = (o) => Object.assign({ c: '#7a2a3a', hat: 'crown', belt: '#d8a020', shoe: '#2a1e16', must: '#6a4a2a', seed: 11 }, o);
const prince2 = (o) => Object.assign({ c: '#2a4a7a', hat: 'crown', belt: '#d8a020', shoe: '#2a1e16', seed: 12 }, o);
const pope = (o) => Object.assign({ c: '#f2eee4', hat: 'mitre', belt: '#c8a040', shoe: '#8a2a2a', seed: 13 }, o);
const baker = (o) => Object.assign({ c: '#f0ece2', hat: 'chef', belt: '#c8b8a0', shoe: '#2a1e16', must: '#5a3a22', seed: 14 }, o);
const kidS = (o) => Object.assign({ kid: true, h: 1.2, c: '#3a7a5a', hat: 'beanie', belt: '#2a3446', shoe: '#2a1e16', seed: 15 }, o);
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'crown') { X.beginPath(); X.moveTo(-.42 * hw, top + .12 * HH); X.lineTo(-.42 * hw, top - .22 * HH); X.lineTo(-.21 * hw, top - .06 * HH); X.lineTo(0, top - .3 * HH); X.lineTo(.21 * hw, top - .06 * HH); X.lineTo(.42 * hw, top - .22 * HH); X.lineTo(.42 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke(); ell(0, top - .02 * HH, .05 * hw, .05 * hw); X.fillStyle = '#c8282e'; X.fill(); }
  else if (t === 'mitre') { X.beginPath(); X.moveTo(-.36 * hw, top + .14 * HH); X.quadraticCurveTo(-.4 * hw, top - .5 * HH, 0, top - .78 * HH); X.quadraticCurveTo(.4 * hw, top - .5 * HH, .36 * hw, top + .14 * HH); X.closePath();
    X.fillStyle = col('#f6f2ea', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, top - .74 * HH); X.lineTo(0, top + .12 * HH); X.moveTo(-.3 * hw, top - .1 * HH); X.lineTo(.3 * hw, top - .1 * HH); X.strokeStyle = col('#d8a020', 0, 0); X.lineWidth = .045 * hw; X.stroke(); }
  else if (t === 'chef') { rect(-.36 * hw, top - .25 * HH, .72 * hw, .38 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    for (const dx of [-.22, 0, .22]) { ell(dx * hw, top - .32 * HH, .2 * hw, .18 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); } rect(-.34 * hw, top - .22 * HH, .68 * hw, .3 * HH); X.fillStyle = '#ffffff'; X.fill(); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// ---------- props ----------
function stollenShape(L, rich, sugar) {
  X.beginPath(); X.moveTo(-L, 0); X.quadraticCurveTo(-L * 1.02, -L * .42, -L * .5, -L * .46); X.quadraticCurveTo(-L * .1, -L * .3, L * .15, -L * .44); X.quadraticCurveTo(L * .95, -L * .5, L, 0); X.closePath();
  const g = X.createLinearGradient(0, -L * .5, 0, 0); g.addColorStop(0, col(rich ? '#e0a860' : '#c8b490', 0, 0)); g.addColorStop(1, col(rich ? '#b07838' : '#a89470', 0, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  if (rich) for (let i = 0; i < 9; i++) { ell(-L * .7 + rnd(i) * L * 1.4, -L * .12 - rnd(i * 3) * L * .22, L * .05, L * .035); X.fillStyle = col(i % 3 ? '#5a2a3a' : '#e8d0a0', 0, 0); X.fill(); }
  if (!rich) for (let i = 0; i < 6; i++) { X.beginPath(); const cx = -L * .6 + rnd(i + 9) * L * 1.2, cy = -L * .2 - rnd(i * 5) * L * .15; X.moveTo(cx, cy); X.lineTo(cx + L * .08, cy + L * .05); X.strokeStyle = col('#8a7a5a', 0, 0); X.lineWidth = 1.6 / S; X.stroke(); }
  if (sugar > 0) { X.save(); X.globalAlpha = sugar; X.beginPath(); X.moveTo(-L * .98, -L * .1); X.quadraticCurveTo(-L * 1.0, -L * .44, -L * .5, -L * .47); X.quadraticCurveTo(-L * .1, -L * .31, L * .15, -L * .45); X.quadraticCurveTo(L * .95, -L * .52, L * .98, -L * .1);
    X.quadraticCurveTo(L * .4, -L * .28, 0, -L * .18); X.quadraticCurveTo(-L * .5, -L * .26, -L * .98, -L * .1); X.closePath(); X.fillStyle = '#fbfaf6'; X.fill(); X.restore(); }
}
function stollen(x, y, z, L, o = {}) { if (L <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot || 0); stollenShape(L, !!o.rich, o.sugar || 0); X.restore(); }
function butterBlock(x, y, z, s = 1, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.25, 0); X.lineTo(-.25, -.16); X.lineTo(-.12, -.24); X.lineTo(.3, -.24); X.lineTo(.3, -.08); X.lineTo(.17, 0); X.closePath(); X.fillStyle = col('#f6d860', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.beginPath(); X.moveTo(-.25, -.16); X.lineTo(.17, -.16); X.lineTo(.3, -.24); X.moveTo(.17, -.16); X.lineTo(.17, 0); X.stroke(); X.restore(); }
function jug(x, y, z, s = 1, c = '#f4f2ec') { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.16, 0); X.quadraticCurveTo(-.22, -.25, -.1, -.38); X.lineTo(-.14, -.46); X.lineTo(.14, -.46); X.lineTo(.1, -.38); X.quadraticCurveTo(.22, -.25, .16, 0); X.closePath(); X.fillStyle = col('#8a6a9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  ell(0, -.45, .13, .03); X.fillStyle = c; X.fill(); X.restore(); }
function crossOut(x, y, z, r, t0) { if (T < t0) return; const k = clamp((T - t0) / .25, 0, 1); setLayer(z, 0); X.save(); X.translate(x, y);
  ell(0, 0, r, r); X.strokeStyle = '#d42a2a'; X.lineWidth = r * .16; X.globalAlpha = k; X.stroke(); X.beginPath(); X.moveTo(-r * .7, -r * .7); X.lineTo(-r * .7 + r * 1.4 * k, -r * .7 + r * 1.4 * k); X.stroke(); X.restore(); }
function sack(x, z, s = 1, txt = 'MEHL', y = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.3, 0); X.quadraticCurveTo(-.38, -.4, -.22, -.6); X.lineTo(-.12, -.7); X.lineTo(.12, -.7); X.lineTo(.22, -.6); X.quadraticCurveTo(.38, -.4, .3, 0); X.closePath(); X.fillStyle = col('#e8dcc0', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.font = '800 .12px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#6a4a2a', 0, 0); X.fillText(txt, 0, -.3); X.textAlign = 'left'; X.restore(); }
function bowl(x, z, s = 1, fill = '#e8d8b0') { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  ell(0, -.42, .5, .1); X.fillStyle = col(fill, 0, 0); X.fill();
  X.beginPath(); X.moveTo(-.5, -.42); X.quadraticCurveTo(-.45, 0, 0, 0); X.quadraticCurveTo(.45, 0, .5, -.42); X.closePath(); X.fillStyle = col('#a86a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); }
function scroll(x, y, z, s, k, txt, seal = true) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  const h = .9 * k; rect(-.5, -h / 2, 1, h); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  for (const yy of [-h / 2, h / 2]) { ell(-.55, yy, .07, .07); X.fillStyle = col('#c8a870', 0, 0); X.fill(); X.stroke(); ell(.55, yy, .07, .07); X.fill(); X.stroke(); rect(-.55, yy - .05, 1.1, .1); X.fill(); X.stroke(); }
  if (k > .6) { X.globalAlpha = (k - .6) / .4; for (let i = 0; i < 4; i++) { rect(-.38, -.25 + i * .1, .76 - (i === 3 ? .3 : 0), .025); X.fillStyle = col('#8a7a5a', 0, 0); X.fill(); }
    if (txt) { X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#6a2a1a', 0, 0); X.fillText(txt, 0, -.3); X.textAlign = 'left'; }
    if (seal) { ell(.28, .26, .09, .09); X.fillStyle = '#c8282e'; X.fill(); X.strokeStyle = PLUM; X.stroke(); } X.globalAlpha = 1; }
  X.restore(); }
function letter(x, y, z, s, rot = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rect(-.3, -.2, .6, .4); X.fillStyle = col('#f2e6c4', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  X.beginPath(); X.moveTo(-.3, -.2); X.lineTo(0, .05); X.lineTo(.3, -.2); X.stroke(); ell(0, .05, .05, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); }
function quill(x, y, z, t) { setLayer(z, 0); const yy = y + Math.sin(t * 12) * .03, xx = x + Math.sin(t * 7) * .05; X.beginPath(); X.moveTo(xx, yy); X.quadraticCurveTo(xx + .15, yy - .3, xx + .35, yy - .55); X.quadraticCurveTo(xx + .1, yy - .35, xx, yy); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); }
function chest(x, z, s = 1, open = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); rect(-.45, -.5, .9, .5); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  rect(-.45, -.3, .9, .06); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.save(); X.translate(-.45, -.5); X.rotate(-open * 1.2); rect(0, -.22, .9, .22); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke(); X.restore(); X.restore(); }
function castleHall(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#8a7a6a'); X.fill();
  for (let r = 0; r < 30; r++) { const y = -r * .55; X.beginPath(); X.moveTo(-40, y); X.lineTo(40, y); for (let x = -40 + (r % 2) * .55; x < 40; x += 1.1) { X.moveTo(x, y); X.lineTo(x, y - .55); } X.strokeStyle = col(o.wall2 || '#6e6052'); lw(2.5); X.stroke(); }
  for (const bx of [-3.2, 3.2]) { setLayer(7.9, 0); rect(bx - .55, -5.2, 1.1, 3.4); X.fillStyle = col(o.banner || '#8a2a3a'); X.fill(); ink(2.4, PLUM); X.beginPath(); X.moveTo(bx - .55, -1.8); X.lineTo(bx, -1.3); X.lineTo(bx + .55, -1.8); X.fillStyle = col(o.banner || '#8a2a3a'); X.fill(); ink(2.4, PLUM);
    ell(bx, -3.8, .3, .3); X.fillStyle = col('#f0c030'); X.fill(); }
  windowArch(0, -2.2, 8, 1.1, 2.4, NIGHT > .4 ? '#2a3a78' : '#bcd3ea');
  floorBoards('#5a4a3e', '#4a3a30');
}
function windowArch(x, y, z, w, h, sky) { setLayer(z, 0); X.beginPath(); X.moveTo(x - w / 2, y); X.lineTo(x - w / 2, y - h + w / 2); X.arc(x, y - h + w / 2, w / 2, PI, 0); X.lineTo(x + w / 2, y); X.closePath(); X.fillStyle = col(sky); X.fill(); ink(3, PLUM);
  X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - h); X.strokeStyle = col('#3a2a20'); lw(4); X.stroke(); }
function kitchen() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2018'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#a8846a'); X.fill();
  for (let r = 0; r < 30; r++) { const y = -r * .4; X.beginPath(); X.moveTo(-40, y); X.lineTo(40, y); for (let x = -40 + (r % 2) * .45; x < 40; x += .9) { X.moveTo(x, y); X.lineTo(x, y - .4); } X.strokeStyle = col('#8a6a52'); lw(2); X.stroke(); }
  // oven
  setLayer(7.8, 0); rect(1.6, -3.2, 2.6, 3.2); X.fillStyle = col('#7a5a48'); X.fill(); ink(3, PLUM); X.beginPath(); X.moveTo(2.2, -.6); X.lineTo(2.2, -1.6); X.arc(2.9, -1.6, .7, PI, 0); X.lineTo(3.6, -.6); X.closePath(); X.fillStyle = '#ff9a3a'; X.fill(); ink(3, PLUM);
  floorBoards('#6a5040', '#523c2e');
}
function town() { // medieval Saxon town with church, snow
  sky(); ridge(4200, '#5f7a98', -200, 170, 0.0012, 2.1, .5);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#dfe6ee'); lawn(140, '#e3e9f0');
  lhouse(-14, 40, 1.1, '#c9b48a'); lhouse(16, 46, 1.2, '#b9a07a'); church(1.5, 30, 1.6);
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [21, 1.4], [26, 1.8]]) pine(30, x, s);
  lhouse(-5, 18, .9, '#d8c49a'); lhouse(5.5, 16, .8, '#c8a47a'); lawn(12, '#e9eef4', -60, 60);
}
function domSite(k) { // Freiberg cathedral growing
  sky(); ridge(1800, '#8aa0b8', -60, 60, 0.0026, 5.3, .3); lawn(600, '#cfd8c4'); lawn(40, '#d8dcc8');
  setLayer(20, 0); const hgt = 2 + k * 9; X.save(); X.beginPath(); X.rect(-20, -hgt, 40, hgt); X.clip();
  rect(-5, -7, 10, 7); fillInk(col('#d8ccb4'), 2.6, PLUM); X.beginPath(); X.moveTo(-5.6, -7); X.lineTo(0, -10); X.lineTo(5.6, -7); X.closePath(); fillInk(col('#7a4a3a'), 2.6, PLUM);
  for (const tx of [-6.4, 6.4]) { rect(tx - 1.2, -11, 2.4, 11); fillInk(col('#cfc2a8'), 2.6, PLUM); X.beginPath(); X.moveTo(tx - 1.4, -11); X.lineTo(tx, -14); X.lineTo(tx + 1.4, -11); X.closePath(); fillInk(col('#5a6a7a'), 2.6, PLUM); }
  for (const wx of [-3, 0, 3]) { X.beginPath(); X.moveTo(wx - .6, -2); X.lineTo(wx - .6, -4.5); X.arc(wx, -4.5, .6, PI, 0); X.lineTo(wx + .6, -2); X.closePath(); X.fillStyle = col('#6a8ab8'); X.fill(); ink(2, PLUM); }
  X.restore();
  if (k < 1) { setLayer(19.8, 0); for (let i = 0; i < 6; i++) { const x = -7 + i * 2.8; X.beginPath(); X.moveTo(x, 0); X.lineTo(x, -hgt - 1); X.strokeStyle = col('#8a6a42'); lw(4); X.stroke(); } for (let y = -1; y > -hgt - 1; y -= 2) { X.beginPath(); X.moveTo(-7, y); X.lineTo(7, y); X.stroke(); } }
}
function modernKitchen() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e3a4e'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#d8e2e8'); X.fill();
  for (let x = -40; x < 40; x += .5) { setLayer(8, 0); X.beginPath(); X.moveTo(x, -4); X.lineTo(x, -1.2); X.strokeStyle = col('#b8c8d2'); lw(1.6); X.stroke(); }
  windowAt(-2.4, -1.4, 8, 1.6, 1.8, '#26336a'); floorBoards('#9a7450', '#7a5a3c');
}
function farWorld(o = {}) { if (o.hall) return castleHall(o); if (o.kitchen) return kitchen(); if (o.dom !== undefined) return domSite(o.dom); if (o.modern) return modernKitchen(); town(); }
function scaleBal(x, z, s, tiltK, tL, tR) { const a = tiltK * .12; const pans = [];
  setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.08, -1.6, .16, 1.6); fillInk(col('#8a7a6a'), 2.6, PLUM); rect(-.5, -.1, 1, .1); fillInk(col('#6a5a4a'), 2.6, PLUM);
  X.save(); X.translate(0, -1.6); X.rotate(a); rect(-1.1, -.04, 2.2, .08); fillInk(col('#c8a040'), 2.6, PLUM); X.restore();
  for (const sd of [-1, 1]) { const px = sd * 1.1 * Math.cos(a), py = -1.6 + sd * 1.1 * Math.sin(a);
    X.beginPath(); X.moveTo(px, py); X.lineTo(px - .3, py + .6); X.moveTo(px, py); X.lineTo(px + .3, py + .6); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
    ell(px, py + .62, .38, .07); X.fillStyle = col('#c8a040', 0, 0); X.fill(); X.stroke(); pans.push([x + px * s, (py + .6) * s]); }
  X.restore();
  if (tL) sack(pans[0][0], z - .01, .55 * s, 'MEHL', pans[0][1]);
  if (tR) butterBlock(pans[1][0], pans[1][1], z - .01, s * .9);
}
// ---------- shots ----------
const K = (t, ks) => keys(t, ks.map(k => Object.assign({}, k, { z: k.z > -10 ? k.z * 1.25 : k.z, y: k.z > -10 ? k.y - .1 : k.y })));
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('setting'), bd = B('dough'), bpr = B('princes'), bn = B('no'), bw = B('why'), bl = B('letter'), bpc = B('price'), br = B('rich'), bg = B('giant'), bp = B('payoff');
  const tTrock = w('trocken'), tFuer = w('Fürsten'), tPapst = w('Papst'), tBesch = w('beschwert'), tUnd = w('Und'), tWitz = w('Witz'),
    tSach = w('Sachsen'), tMitt = w('Mittelalter'), tFast = w('Fastenzeit'), tVerb = w('verbietet'), tButter = w('Butter', bs.s), tMilch = w('Milch'),
    tMehl = w('Mehl'), tHefe = w('Hefe'), tWass = w('Wasser'), tOel = w('Öl'), tFad = w('fad'), tTrock2 = w('trocken', bd.s),
    tGef = w('gefällt'), tKurf = w('Kurfürst'), tSchreib = w('schreiben'), tBitte = w('Bitte'),
    tNein = w('Nein'), tJahrz = w('Jahrzehntelang'), tEin = w('Ein', bn.s), tAnd = w('anderen'),
    tWeiss = w('Weißt'), tStreng = w('streng'), tAdv = w('Advent', bw.s), tOstern = w('Ostern'), tTier = w('tierische'), tTabu = w('tabu'), tInkl = w('inklusive'),
    t1491 = w('1491'), tBrief = w('Brief'), tInno = w('Innozenz'), tErl = w('erlaubt'), tButterbrief = w('Butterbrief'),
    tHaken = w('Haken'), tGez = w('gezahlt'), tGeld = w('Geld'), tKirche = w('Kirche', bpc.s), tDom = w('Doms'),
    tButter3 = w('Butter', br.s), tRos = w('Rosinen'), tMand = w('Mandeln'), tFastenb = w('Fastenbrot'), tLecker = w('Leckerbissen'),
    t1730 = w('1730'), tRiesen = w('Riesenstollen'), tHundert = w('hundert'), tTonnen = w('Tonnen'),
    tIron = w('Ironische'), tVerb2 = w('verboten'), tHeute = w('Heute', bp.s), tPflicht = w('Pflicht'), tZehn = w('zehn'), tDrei = w('drei');
  KICKS = [{ t: tTrock, a: 8 }, { t: tWitz, a: 12 }, { t: tVerb, a: 12 }, { t: tFad, a: 8 }, { t: tBitte, a: 8 }, { t: tNein, a: 16 }, { t: tAnd, a: 10 }, { t: tTabu, a: 10 },
    { t: t1491, a: 12 }, { t: tButterbrief, a: 12 }, { t: tHaken, a: 9 }, { t: tDom, a: 10 }, { t: tLecker, a: 10 }, { t: tTonnen, a: 14 }, { t: tPflicht, a: 16 }];
  TREMORS = [{ a: tNein - .2, b: tAnd + .6, amp: 4 }, { a: tRiesen - .1, b: tTonnen + .6, amp: 4 }];
  DANGER = [tVerb - .1, tNein - .1];
  const hallO = { hall: true };
  SHOTS = [
    // hook a: prince bites dry stollen, dust
    { s: 0, e: tPapst - .1, light: () => ({ gold: .3 }), cam: t => K(t, [{ t: 0, x: 0, y: -1.4, z: -5.6, hy: 60, roll: -2 }, { t: tTrock, x: .1, y: -1.45, z: -4.6, hy: 60, roll: -3 }, { t: tPapst, x: .1, y: -1.45, z: -4.4, hy: 60, roll: -3 }]),
      draw: t => { bgPass(hallO); warmGlow(.3); table(.55, .3, 1.8, '#6a4228'); stollen(.65, -.86, .28, .45, { rot: 0 });
        const bite = t > tTrock - .3; person(prince({ x: -.45, z: 0, face: 1, expr: bite ? 'shock' : 'smile', pose: bite ? 'hold2' : 'idle' }));
        if (bite) { puff(-.05, -.05, tTrock - .15, .12, -1.35); puff(.0, -.05, tTrock + .25, .1, -1.4); label(.5, -2.35, .1, tTrock, 'TROCKEN!', .3, '#ffffff'); } if (t > tFuer) qmarks(-.45, -2.35, 0, tFuer, 3, .25); } },
    // hook b: complaint letter flies to the pope
    { s: tPapst - .1, e: bs.s, light: () => ({ gold: .35 }), cam: t => K(t, [{ t: tPapst, x: 0, y: -1.5, z: -6.4, hy: 80, roll: 2 }, { t: tWitz, x: 0, y: -1.5, z: -5.6, hy: 80, roll: 3 }, { t: bs.s, x: 0, y: -1.5, z: -5.4, hy: 80, roll: 3 }]),
      draw: t => { bgPass({ hall: true, wall: '#c8b89a', wall2: '#a8987a', banner: '#d8b040' });
        person(pope({ x: .55, z: 0, face: -1, expr: t > tWitz - .1 ? 'shock' : 'neutral', pose: t > tBesch ? 'hold' : 'idle' }));
        const k = clamp((t - tPapst) / .9, 0, 1); if (k < 1) letter(lerp(-1.4, .25, k), -1.6 - Math.sin(k * PI) * .6, -.1, .8, k * 6); else scroll(.15, -1.75, -.1, .5, 1, 'Beschwerde', false);
        if (t > tWitz - .1) label(-.4, -2.6, 0, tWitz - .1, 'KEIN WITZ', .3, '#ffe14d'); } },
    // setting a: medieval Saxon town
    { s: bs.s, e: tVerb - .1, light: () => ({ gold: .25 }), cam: t => K(t, [{ t: bs.s, x: 1, y: -4.5, z: -32, hy: 330, roll: -2 }, { t: tFast, x: .5, y: -2.2, z: -13, hy: 260, roll: -2.4 }, { t: tVerb, x: 0, y: -1.5, z: -8, hy: 220, roll: 2 }]),
      draw: t => { bgPass({}); signpost(-2.2, .6, 'Sachsen'); person(baker({ x: -.9, z: -.3, face: 1, expr: 'smile', pose: 'idle' })); person(kidS({ x: .1, z: -.4, face: -1, expr: 'smile' }));
        if (t > tMitt) label(1.4, -3.4, .5, tMitt, 'Mittelalter', .35, '#ffffff'); if (t > tFast) label(-.4, -2.4, -.3, tFast, 'Advent = Fasten', .26, '#ffe14d'); snowfall(100); } },
    // setting b: butter & milk forbidden
    { s: tVerb - .1, e: bd.s, light: () => ({ gold: .2, night: .2 }), cam: t => K(t, [{ t: tVerb, x: 0, y: -1.4, z: -5.4, hy: 80, roll: 2 }, { t: bd.s, x: 0, y: -1.4, z: -5.0, hy: 80, roll: 3 }]),
      draw: t => { bgPass({ kitchen: true }); table(.1, .3, 2.2, '#6a4228'); butterBlock(-.35, -.82, .28, 1.3); jug(.45, -.82, .28, 1.2);
        person(baker({ x: -1.1, z: .1, face: 1, expr: t > tVerb ? 'shock' : 'neutral', pose: t > tVerb ? 'shock' : 'idle' }));
        crossOut(-.33, -1.05, .2, .38, tButter - .1); crossOut(.45, -1.15, .2, .42, tMilch - .1); stamp(0, -2.2, .2, tVerb - .05, 'VERBOTEN'); } },
    // dough: only flour, yeast, water, oil -> dry, sad
    { s: bd.s, e: bpr.s, light: () => ({ gold: .25 }), cam: t => K(t, [{ t: bd.s, x: 0, y: -1.4, z: -6.0, hy: 100, roll: -2 }, { t: tFad, x: 0, y: -1.3, z: -5.0, hy: 100, roll: -3 }, { t: bpr.s, x: 0, y: -1.3, z: -4.8, hy: 100, roll: -3 }]),
      draw: t => { bgPass({ kitchen: true }); table(.35, .3, 2.0, '#6a4228');
        const items = [[tMehl, 'Mehl'], [tHefe, 'Hefe'], [tWass, 'Wasser'], [tOel, 'Öl']];
        items.forEach(([ti, n], i) => { if (t > ti - .1 && t < tFad - .2) label(-.25 + i * .45, -2.3 + (i % 2) * .25, .3, ti - .1, n, .2, '#ffffff'); });
        if (t < tFad - .2) { bowl(.35, .28, .9); setLayer(.28, 0); } else { stollen(.35, -.86, .28, .5, {}); puff(.35, .27, tTrock2 - .1, .12, -1.0); }
        person(baker({ x: -.85, z: 0, face: 1, expr: t > tFad - .1 ? 'worried' : 'neutral', pose: t < tFad ? (Math.sin(t * 8) > 0 ? 'push' : 'hold2') : 'idle' }));
        if (t > tFad) label(.35, -1.9, .3, tFad, 'fad', .28, '#c8d0d8'); if (t > tTrock2) label(.35, -1.55, .3, tTrock2, 'trocken', .22, '#c8d0d8'); } },
    // princes write to the pope
    { s: bpr.s, e: bn.s, light: () => ({ gold: .35 }), cam: t => K(t, [{ t: bpr.s, x: 0, y: -1.5, z: -6.6, hy: 100, roll: 2 }, { t: tSchreib, x: 0, y: -1.5, z: -5.8, hy: 100, roll: 3 }, { t: bn.s, x: 0, y: -1.5, z: -5.6, hy: 100, roll: 3 }]),
      draw: t => { bgPass(hallO); warmGlow(.3); table(0, .3, 1.6, '#6a4228');
        person(prince({ x: -.85, z: 0, face: 1, expr: t > tGef && t < tKurf ? 'worried' : 'neutral', pose: t > tSchreib ? 'hold2' : 'idle' }));
        person(prince2({ x: .85, z: 0, face: -1, expr: t > tBitte ? 'grin' : 'neutral', pose: t > tBitte ? 'up' : 'idle' }));
        if (t > tSchreib - .2) { scroll(0, -1.05, .25, .38, eob(clamp((t - tSchreib + .2) / .4, 0, 1)), 'An den Papst', false); quill(.12, -1.0, .2, t); }
        if (t > tKurf) label(-.85, -.2, 0, tKurf, 'Ernst', .2, '#ffffff'); if (t > w('Albrecht')) label(.85, -.2, 0, w('Albrecht'), 'Albrecht', .2, '#ffffff');
        if (t > tBitte) bubbleText(0, -2.65, 0, tBitte - .1, 'Bitte erlaubt uns Butter!', .22, '#ffe14d'); } },
    // no: pope after pope says NEIN
    { s: bn.s, e: bw.s, light: () => ({ gold: .2, night: .25 }), cam: t => K(t, [{ t: bn.s, x: 0, y: -1.5, z: -6.2, hy: 80, roll: -2 }, { t: tNein, x: 0, y: -1.5, z: -5.4, hy: 80, roll: -4 }, { t: tEin, x: 0, y: -1.6, z: -7.2, hy: 80, roll: -3 }, { t: bw.s, x: 0, y: -1.6, z: -7.0, hy: 80, roll: -3 }]),
      draw: t => { bgPass({ hall: true, wall: '#c8b89a', wall2: '#a8987a', banner: '#d8b040' });
        const many = t > tEin - .1; const n = many ? 1 + Math.min(3, Math.floor((t - tEin + .1) / .45)) : 1;
        for (let i = 0; i < n; i++) person(pope({ x: (many ? -1.35 + i * .9 : .3), z: i * .02, face: -1, seed: 13 + i, c: ['#f2eee4', '#ece4d8', '#f6f0e6', '#eae6dc'][i], expr: 'neutral', pose: 'push' }));
        stamp(-.2, -2.2, -.1, tNein - .05, 'NEIN'); if (t > tJahrz) label(0, -2.75, -.1, tJahrz, 'Jahrzehnte', .26, '#ffffff');
        if (many) for (let i = 1; i < n; i++) stamp(-1.35 + i * .9, -2.0 + (i % 2) * .15, -.2, tEin - .1 + i * .45, 'NEIN'); } },
    // why: fasting rules, animal products taboo
    { s: bw.s, e: bl.s, light: () => ({ night: .45 }), cam: t => K(t, [{ t: bw.s, x: 0, y: -1.5, z: -5.8, hy: 120, roll: 2 }, { t: tTier, x: 0, y: -1.4, z: -5.0, hy: 120, roll: 3 }, { t: bl.s, x: 0, y: -1.4, z: -4.8, hy: 120, roll: 3 }]),
      draw: t => { bgPass({ hall: true, wall: '#5a4a6a', wall2: '#4a3c58', banner: '#3a5a8a' }); lightPool(0, -1.4, 0, 1.8, '255,220,150', .4);
        person(kidS({ x: .95, z: -.2, face: -1, expr: t > tTabu ? 'shock' : (t > tAdv ? 'neutral' : 'worried'), pose: t > tTabu ? 'shock' : 'idle' }));
        if (t < tAdv) qmarks(0, -2.4, 0, tWeiss, 3, .32);
        if (t > tAdv - .1 && t < tTier - .1) { label(-.2, -2.3, 0, tAdv - .1, 'Advent', .3, '#ffe14d'); label(-.2, -1.9, 0, tAdv + .3, '= Fastenzeit', .22, '#ffffff'); if (t > tOstern) label(-.2, -1.45, 0, tOstern, 'wie vor Ostern', .2, '#ffffff'); }
        if (t > tTier - .1) { const k = eob(clamp((t - tTier + .1) / .3, 0, 1)); butterBlock(-.75, -1.3, 0, 1.0, k); jug(-.1, -1.2, 0, 1.0 * k); setLayer(0, 0); ell(.45, -1.42, .13 * k, .17 * k); X.fillStyle = '#fbf6ec'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
          crossOut(-.72, -1.42, -.05, .3, tTabu - .1); crossOut(-.1, -1.45, -.05, .3, tTabu); crossOut(.45, -1.42, -.05, .25, tTabu + .1); if (t > tTabu) label(-.15, -2.2, 0, tTabu, 'TABU', .34, '#ff6a5a'); } } },
    // letter: 1491 Butterbrief arrives
    { s: bl.s, e: bpc.s, light: () => ({ gold: .5 }), cam: t => K(t, [{ t: bl.s, x: 0, y: -1.6, z: -6.6, hy: 100, roll: -2 }, { t: tBrief, x: 0, y: -1.6, z: -5.6, hy: 100, roll: -3 }, { t: tButterbrief, x: 0, y: -1.7, z: -5.2, hy: 100, roll: -2 }, { t: bpc.s, x: 0, y: -1.7, z: -5.1, hy: 100, roll: -2 }]),
      draw: t => { bgPass(hallO); warmGlow(.45);
        const won = t > tErl - .1; person(prince({ x: -.95, z: 0, face: 1, expr: won ? 'grin' : 'neutral', pose: won ? 'cheer' : 'idle', jump: won ? -Math.abs(Math.sin(t * 8)) * .08 : 0 }));
        person(prince2({ x: .95, z: 0, face: -1, expr: won ? 'grin' : 'neutral', pose: won ? 'cheer' : 'idle', jump: won ? -Math.abs(Math.sin(t * 8 + 1)) * .08 : 0 }));
        if (t > t1491 - .1) bubbleText(0, -2.95, 0, t1491 - .1, '1491', .6, '#ffe14d');
        if (t > tBrief - .3) { scroll(0, -1.55, -.05, .7, eob(clamp((t - tBrief + .3) / .5, 0, 1)), t > tButterbrief - .1 ? 'BUTTERBRIEF' : 'Erlaubnis'); }
        if (won) { butterBlock(0, -.95, -.1, .8, eob(clamp((t - tErl) / .3, 0, 1))); sparkle(0, -1.6, -.1, tErl, .25, 7); } if (t > tButterbrief) sparkle(0, -1.6, -.1, tButterbrief, .3, 8); } },
    // price: coins -> Freiberg cathedral is built
    { s: bpc.s, e: tGeld - .1, light: () => ({ gold: .3 }), cam: t => K(t, [{ t: bpc.s, x: 0, y: -1.4, z: -5.6, hy: 100, roll: 2 }, { t: tGeld, x: 0, y: -1.4, z: -5.0, hy: 100, roll: 3 }]),
      draw: t => { bgPass({ kitchen: true }); table(-.35, .3, 1.6, '#6a4228'); butterBlock(-.35, -.82, .28, 1.1); chest(.75, .1, .8, 1);
        person(baker({ x: -1.2, z: 0, face: 1, expr: t > tHaken ? 'worried' : 'smile', pose: t > tGez ? 'point' : 'idle' })); if (t > tHaken) label(-.35, -2.4, .2, tHaken, 'ABER…', .3, '#ffffff');
        coinRain(tGez - .2, .1, 22, .75, .7); } },
    { s: tGeld - .1, e: br.s, light: () => ({ gold: .45 }), cam: t => K(t, [{ t: tGeld, x: 0, y: -3.5, z: -18, hy: 300, roll: -2 }, { t: tDom, x: 0, y: -4.2, z: -24, hy: 330, roll: -2.5 }, { t: br.s, x: 0, y: -4.2, z: -25, hy: 330, roll: -2.5 }]),
      draw: t => { bgPass({ dom: ramp(t, tGeld, tDom - tGeld + .3) }); coinRain(tGeld, 2, 26, 0, 4);
        person(prince({ x: -1.6, z: -1, face: 1, expr: 'smile', pose: 'point' })); person(baker({ x: 1.6, z: -1, face: -1, expr: 'neutral', pose: 'idle' }));
        if (t > tDom - .1) label(0, -12.6, 18, tDom - .1, 'Freiberger Dom', 1.4, '#ffe14d'); } },
    // rich: butter, raisins, almonds -> delicious stollen
    { s: br.s, e: bg.s, light: () => ({ gold: .45 }), cam: t => K(t, [{ t: br.s, x: 0, y: -1.3, z: -5.0, hy: 100, roll: 2 }, { t: tFastenb, x: 0, y: -1.3, z: -4.6, hy: 100, roll: 3 }, { t: tLecker, x: 0, y: -1.35, z: -4.8, hy: 100, roll: -2 }, { t: bg.s, x: 0, y: -1.35, z: -4.8, hy: 100, roll: -2 }]),
      draw: t => { bgPass({ kitchen: true }); warmGlow(.4); table(.35, .3, 2.0, '#6a4228');
        const done = t > tFastenb - .1;
        if (!done) { bowl(.35, .28, .9, '#f0dca8'); const drops = [[tButter3, 'b'], [tRos, 'r'], [tMand, 'm']];
          drops.forEach(([ti, ty], j) => { const d = t - ti + .1; if (d < 0) return; const y = -2.3 + Math.min(1, d / .5) ** 2 * 1.3; if (d < .55) { if (ty === 'b') butterBlock(.35, y, .27, .8); else for (let i = 0; i < 6; i++) { setLayer(.27, 0); ell(.15 + i * .08, y - (i % 2) * .08, .045, .03); X.fillStyle = ty === 'r' ? '#5a2a3a' : '#e8d0a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.5 / S; X.stroke(); } }
            label(-.25 + j * .55, -2.5 + (j % 2) * .2, .3, ti - .1, ['Butter', 'Rosinen', 'Mandeln'][j], .2, '#ffffff'); }); }
        else { stollen(.35, -.86, .28, .55, { rich: true, sugar: clamp((t - tLecker + .3) / .6, 0, 1) }); if (t > tLecker) { sparkle(.35, -1.2, .25, tLecker, .45, 8); label(.35, -1.9, .3, tLecker, 'LECKER!', .3); } }
        person(baker({ x: -.85, z: 0, face: 1, expr: done ? 'grin' : 'smile', pose: done ? 'cheer' : 'hold2' })); } },
    // giant stollen 1730
    { s: bg.s, e: bp.s, light: () => ({ gold: .4 }), cam: t => K(t, [{ t: bg.s, x: 0, y: -2.0, z: -9, hy: 200, roll: 2 }, { t: tRiesen, x: 0, y: -2.6, z: -15, hy: 240, roll: 3 }, { t: tTonnen, x: 0, y: -2.8, z: -17, hy: 250, roll: 3 }, { t: bp.s, x: 0, y: -2.8, z: -17.5, hy: 250, roll: 3 }]),
      draw: t => { bgPass({}); const k = eob(clamp((t - tRiesen + .2) / .5, 0, 1));
        setLayer(1, 0); rect(-3.2, -.7, 6.4, .25); fillInk(col('#7a4a2a'), 3, PLUM); for (const wx of [-2.4, 2.4]) { ell(wx, -.38, .38, .38); fillInk(col('#5a3a22'), 3, PLUM); }
        stollen(0, -.7, .9, 2.3 * k, { rich: true, sugar: .9 });
        const BX = [[-2.6, -.8], [2.6, -.8], [-3.1, -.3], [3.1, -.3], [-2.2, -1.6], [2.2, -1.6], [-3.4, -1.2], [3.4, -1.2], [0, -2.4]]; const nb = t > tHundert - .2 ? 9 : 4; for (let i = 0; i < nb; i++) person(baker({ x: BX[i][0], z: BX[i][1] + 1.0, face: BX[i][0] < 0 ? 1 : -1, face: i < nb / 2 ? 1 : -1, seed: 30 + i, must: i % 3 ? null : '#5a3a22', expr: 'grin', pose: i % 2 ? 'cheer' : 'up' }));
        if (t > t1730 - .1) bubbleText(-1.4, -4.6, -.5, t1730 - .1, '1730', .9, '#ffe14d'); if (t > tTonnen - .1) label(.6, -3.6, -.5, tTonnen - .1, 'fast 2 Tonnen', .45, '#ffffff'); snowfall(60); } },
    // payoff a: forbidden -> mandatory
    { s: bp.s, e: tZehn - .15, light: () => ({ gold: .3, night: .2 }), cam: t => K(t, [{ t: bp.s, x: 0, y: -1.4, z: -5.4, hy: 100, roll: 2 }, { t: tPflicht, x: 0, y: -1.4, z: -4.8, hy: 100, roll: 3.5 }, { t: tZehn, x: 0, y: -1.4, z: -4.7, hy: 100, roll: 3.5 }]),
      draw: t => { bgPass({ modern: true }); table(.2, .3, 2.0, '#c99a62'); butterBlock(.2, -.82, .28, 2.0);
        if (t < tIron + .6) qmarks(.2, -2.4, 0, tIron - .1, 3, .3);
        person(kidS({ x: -.9, z: 0, face: 1, c: '#c8282e', seed: 70, expr: t > tPflicht ? 'grin' : 'neutral', pose: t > tPflicht ? 'cheer' : 'idle' }));
        if (t > tVerb2 - .1 && t < tHeute) { crossOut(.25, -1.0, .2, .4, tVerb2 - .1); label(.2, -2.1, .2, tVerb2 - .1, 'VERBOTEN', .3, '#ff6a5a'); }
        if (t > tHeute) { stamp(.2, -2.0, .2, tPflicht - .05, 'PFLICHT'); sparkle(.2, -1.0, .2, tPflicht, .5, 8); } } },
    // payoff b: scale 10 kg flour vs 3 kg butter
    { s: tZehn - .15, e: bp.e, light: () => ({ gold: .35, night: .1 }), cam: t => K(t, [{ t: tZehn, x: 0, y: -1.3, z: -6.2, hy: 80, roll: -2 }, { t: bp.e, x: 0, y: -1.3, z: -5.8, hy: 80, roll: -3 }]),
      draw: t => { bgPass({ modern: true }); scaleBal(-.4, .2, .75, -.6 + ramp(t, tDrei, .8) * .4, '10 kg', t > tDrei - .2 ? '3 kg' : null);
        label(-1.05, -2.1, .1, tZehn, '10 kg Mehl', .2, '#ffffff'); if (t > tDrei) label(.4, -2.1, .1, tDrei, '3 kg Butter', .2, '#ffe14d');
        person(baker({ x: 1.15, z: -.2, face: -1, expr: 'grin', pose: t > tDrei ? 'cheer' : 'point' })); if (t > tDrei + .2) sparkle(.4, -1.1, .1, tDrei + .2, .25, 7); } },
  ];
}
build();
window.render = render;
