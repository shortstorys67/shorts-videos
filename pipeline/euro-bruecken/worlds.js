function studyWorld(o = {}) {
X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2430'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a6a4e'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a5a40'); lw(4); X.stroke();
    for (const sy of [-3.4, -2.5, -1.6]) { setLayer(8, 0); rect(-5, sy, 10, .1); fillInk(col('#5a3a22'), 2, PLUM); for (let i = 0; i < 12; i++) { const xx = -4.6 + i * .8; ell(xx, sy - .13, .32, .12); X.fillStyle = col('#f2e6c4'); X.fill(); ink(1.6, PLUM); ell(xx - .32, sy - .13, .06, .12); X.fillStyle = col('#c8a868'); X.fill(); } }
    floorBoards('#5a3e2a', '#4a3020'); }
// ===== Euro-Brücken: Requisiten + Welten (eigene, generische Zeichnungen – keine Nachbildung echter Banknoten) =====
const BCOL = ['#a8aab4', '#d8504a', '#4a8ad8', '#f09a3a', '#5ab46a', '#f0c83a', '#a86ad0'];
const BVAL = ['5', '10', '20', '50', '100', '200', '500'];
function archPath(x0, x1, yb, spring, kind) { const r = (x1 - x0) / 2, cx = (x0 + x1) / 2; X.moveTo(x0, yb); X.lineTo(x0, spring);
  if (kind === 'pointed') { X.quadraticCurveTo(x0, spring - r * 1.25, cx, spring - r * 1.55); X.quadraticCurveTo(x1, spring - r * 1.25, x1, spring); }
  else if (kind === 'seg') X.quadraticCurveTo(cx, spring - r * 1.0, x1, spring);
  else X.arc(cx, spring, r, PI, 2 * PI);
  X.lineTo(x1, yb); X.closePath(); }
// Brücke im lokalen Koordinatensystem: Basis y=0, Fahrbahn oben bei y=-h, Breite w. lwU = Linienbreite in lokalen Einheiten.
function bridgeArt(st, w, h, c, lwU) {
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.strokeStyle = PLUM; X.lineWidth = lwU; const dk = col(lighterC(c, -55)); c = col(c);
  if (st <= 4) {
    const spec = [[3, .26, .5, 'round'], [2, .34, .42, 'round'], [3, .24, .38, 'pointed'], [3, .2, .45, 'seg'], [1, .58, .32, 'round']][st];
    const [n, aw, sp, kind] = spec; X.beginPath(); X.rect(-w / 2, -h, w, h);
    for (let i = 0; i < n; i++) { let cw = aw * w; if (st === 3 && i === 1) cw *= 1.5; const cx = (n === 1 ? 0 : (-1 + 2 * i / (n - 1)) * w * (n === 2 ? .22 : .32)); archPath(cx - cw / 2, cx + cw / 2, 0, -h * sp, kind); }
    X.fillStyle = c; X.fill('evenodd'); X.stroke();
    // Steinfugen
    X.beginPath(); for (let r = 1; r < 4; r++) { X.moveTo(-w / 2, -h + r * h * .12); X.lineTo(w / 2, -h + r * h * .12); } X.strokeStyle = dk; X.lineWidth = lwU * .5; X.stroke();
    X.strokeStyle = PLUM; X.lineWidth = lwU;
    X.beginPath(); X.rect(-w / 2 - w * .03, -h - h * .1, w * 1.06, h * .12); X.fillStyle = dk; X.fill(); X.stroke();
    if (st === 3 || st === 0) { X.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -w / 2 + i * w / 10; X.rect(xx - w * .012, -h - h * .28, w * .024, h * .18); } X.fillStyle = c; X.fill(); X.stroke();
      X.beginPath(); X.rect(-w / 2, -h - h * .32, w, h * .05); X.fillStyle = dk; X.fill(); X.stroke(); }
    if (st === 4) for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w * .44 - w * .04, -h - h * .45, w * .08, h * .35); X.fillStyle = c; X.fill(); X.stroke(); X.beginPath(); X.arc(s * w * .44, -h - h * .52, w * .045, 0, 2 * PI); X.fillStyle = '#f0c030'; X.fill(); X.stroke(); }
    if (st === 1) for (const s of [-1, 0, 1]) { X.beginPath(); X.rect(s * w * .45 - w * .035, -h - h * .3, w * .07, h * .2); X.fillStyle = dk; X.fill(); X.stroke(); }
    if (st === 2) for (const s of [-.33, .33]) { X.beginPath(); X.moveTo(s * w - w * .05, -h - h * .1); X.lineTo(s * w, -h - h * .5); X.lineTo(s * w + w * .05, -h - h * .1); X.closePath(); X.fillStyle = c; X.fill(); X.stroke(); }
  } else if (st === 5) { // Eisen-Bogenbrücke
    for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w / 2 - (s > 0 ? w * .1 : 0), -h * .4, w * .1, h * .4); X.fillStyle = '#b8b0a4'; X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-w * .4, -h * .38); X.quadraticCurveTo(0, -h * 1.5, w * .4, -h * .38); X.strokeStyle = PLUM; X.lineWidth = lwU * 4.2; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * 2.4; X.stroke();
    X.beginPath(); for (let i = 1; i < 8; i++) { const u = i / 8, xx = -w * .4 + u * w * .8, yy = -h * .38 - Math.sin(u * PI) * h * .56; X.moveTo(xx, yy); X.lineTo(xx, -h * .4); } X.strokeStyle = PLUM; X.lineWidth = lwU * 1.6; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * .7; X.stroke();
    X.beginPath(); X.rect(-w / 2, -h * .44, w, h * .09); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.stroke();
  } else { // moderne Schrägseilbrücke
    X.beginPath(); X.rect(w * .12, -h * 1.25, w * .06, h * 1.25); X.fillStyle = c; X.fill(); X.stroke();
    X.beginPath(); for (let i = 1; i <= 5; i++) { X.moveTo(w * .15, -h * 1.2 + i * h * .05); X.lineTo(w * .15 - i * w * .12, -h * .42); X.moveTo(w * .15, -h * 1.2 + i * h * .05); X.lineTo(w * .15 + i * w * .065, -h * .42); }
    X.strokeStyle = PLUM; X.lineWidth = lwU * 1.2; X.stroke(); X.strokeStyle = c; X.lineWidth = lwU * .5; X.stroke();
    X.beginPath(); X.rect(-w / 2, -h * .44, w, h * .08); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.stroke();
    for (const s of [-1, 1]) { X.beginPath(); X.rect(s * w / 2 - (s > 0 ? w * .06 : 0), -h * .38, w * .06, h * .38); X.fillStyle = '#b8b0a4'; X.fill(); X.stroke(); }
  }
  X.restore();
}
function windowArt(st, w, h, c, lwU) { X.save(); X.strokeStyle = PLUM; X.lineWidth = lwU; X.lineJoin = 'round';
  const kind = ['round', 'round', 'pointed', 'seg', 'round', 'round', 'seg'][st];
  X.beginPath(); X.rect(-w / 2, -h, w, h); archPath(-w * .3, w * .3, 0, -h * .55, kind); X.fillStyle = c; X.fill('evenodd'); X.stroke();
  X.beginPath(); archPath(-w * .3, w * .3, 0, -h * .55, kind); X.fillStyle = '#cfe6f6'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -h * .85); X.moveTo(-w * .3, -h * .45); X.lineTo(w * .3, -h * .45); X.stroke(); X.restore(); }
// Geldschein (generisch): i = 0..6
function note(x, y, z, s, k, i, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(o.rot ?? -.04); const fl = o.flip ?? 1; X.scale(s * k * fl, s * k);
  const c = BCOL[i], lwU = 2.6 / (S * s * k * Math.max(.15, Math.abs(fl))); const L = lighterC(c, 70);
  X.beginPath(); X.roundRect(-1, -.52, 2, 1.04, .06); X.fillStyle = `rgb(${L.join(',')})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU * 1.2; X.stroke();
  X.beginPath(); X.roundRect(-.92, -.44, 1.84, .88, .04); X.strokeStyle = c; X.lineWidth = lwU * 1.4; X.stroke();
  // Sterne-Ring-freier Hintergrund: weiche Streifen
  X.save(); X.globalAlpha = .35; for (let j = 0; j < 5; j++) { X.beginPath(); X.moveTo(-.9, -.3 + j * .16); X.quadraticCurveTo(0, -.42 + j * .16, .9, -.3 + j * .16); X.strokeStyle = c; X.lineWidth = lwU * .8; X.stroke(); } X.restore();
  if (fl < 0) X.scale(-1, 1);
  const a = o.art ?? 1;
  if (a > 0) { X.save(); X.globalAlpha = a; X.translate(.18, .3); if (o.front) windowArt(i, .85, .62, c, lwU); else bridgeArt(i, 1.2, .42, c, lwU); X.restore(); }
  if (o.birds) { for (let j = 0; j < 3; j++) { const u = clamp(o.birds - j * .2, 0, 1); if (u <= 0) continue; bird(.18 + (j - 1) * .32 + u * .05, -.02 - j % 2 * .12, .22 * eob(u), '#2a6ad0', lwU); } }
  X.font = `800 ${i >= 4 ? .3 : .36}px Poppins`; X.textAlign = 'left'; X.lineJoin = 'round'; X.lineWidth = lwU * 2; X.strokeStyle = PLUM; X.strokeText(BVAL[i], -.86, -.14); X.fillStyle = c; X.fillText(BVAL[i], -.86, -.14);
  X.font = '800 .22px Poppins'; X.textAlign = 'right'; X.strokeText('€', .86, -.24); X.fillStyle = '#ffffff'; X.fillText('€', .86, -.24);
  X.restore(); X.textAlign = 'left'; }
function bird(x, y, s, c, lwU) { X.save(); X.translate(x, y); X.scale(s, s); const f = Math.sin(T * 14 + x * 9) * .35;
  X.beginPath(); X.ellipse(0, 0, .5, .22, -.1, 0, 2 * PI); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = lwU / s; X.stroke();
  X.beginPath(); X.moveTo(-.1, -.05); X.quadraticCurveTo(-.2, -.6 - f, -.55, -.75 - f); X.quadraticCurveTo(-.2, -.3, .15, -.08); X.closePath(); X.fillStyle = c; X.fill(); X.stroke();
  X.beginPath(); X.arc(.42, -.12, .16, 0, 2 * PI); X.fillStyle = c; X.fill(); X.stroke(); X.beginPath(); X.moveTo(.56, -.14); X.lineTo(.76, -.08); X.lineTo(.56, -.04); X.closePath(); X.fillStyle = '#f0a030'; X.fill(); X.stroke();
  X.beginPath(); X.arc(.46, -.15, .035, 0, 2 * PI); X.fillStyle = PLUM; X.fill(); X.restore(); }
function flyBirds(t0, n = 7) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const d = T - t0 - i * .12; if (d < 0) continue;
  const x = W * .55 + d * (260 + rnd(i) * 200) * (i % 2 ? 1 : -.8), y = H * .36 - d * (180 + rnd(i * 3) * 160) + Math.sin(d * 6 + i) * 20; bird(x, y, 50, ['#2a6ad0', '#3ab4d0', '#e0603a'][i % 3], 3.2); } }
// Geldautomat
function atm(x, z, k = 0) { setLayer(z, 0); rect(x - .75, -2.5, 1.5, 2.5); fillInk(col('#8a94a8'), 2.6, PLUM); rect(x - .55, -2.25, 1.1, .7); fillInk(col('#2a6a9a'), 2.2, PLUM);
  X.font = '800 .42px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffe14d'; X.fillText('€', x, -1.72); X.textAlign = 'left';
  rect(x - .5, -1.3, 1, .1); X.fillStyle = '#1a1a22'; X.fill();
  for (let j = 0; j < 3; j++) { rect(x - .5 + j * .36, -1.45, .28, .1); X.fillStyle = col('#c8ccd8'); X.fill(); ink(1.6, PLUM); }
  if (k > 0) for (let j = 0; j < 3; j++) { const u = clamp(k * 3 - j, 0, 1); if (u > 0) note(x + (j - 1) * .05, -1.2 + u * .25, z - .02 - j * .01, .22, 1, [0, 1, 2][j], { rot: .04 - j * .05, art: 1 }); setLayer(z, 0); } }
// Zeichentisch
function draftDesk(x, z, o = {}) { setLayer(z, 0); X.save(); X.translate(x, 0);
  rect(-.08, -1.1, .16, 1.1); fillInk(col('#5a3a22', 0, 0), 2.4, PLUM); rect(-.6, -.06, 1.2, .06); fillInk(col('#5a3a22', 0, 0), 2.4, PLUM);
  X.save(); X.translate(0, -1.15); X.rotate(-.35); rect(-.85, -.6, 1.7, 1.1); fillInk(col('#d8c8a8', 0, 0), 2.6, PLUM); rect(-.75, -.52, 1.5, .94); X.fillStyle = '#fbf7ee'; X.fill();
  if (o.art !== undefined) { X.translate(0, .22); X.scale(.6, .6); bridgeArt(o.art, 1.9, .7, BCOL[o.art], 2.2 / (S * .6)); } X.restore(); X.restore(); }
// Rathaus-Stempel & Smiley-Brief
function smileyLetter(x, y, z, s, k) { sheet(x, y, z, 1.5 * s, 1.0 * s, k, (w, h) => { X.font = `800 ${.13 * s}px Poppins`; X.fillStyle = '#2a3a6a'; X.textAlign = 'center'; X.fillText('ZENTRALBANK', 0, -.3 * s);
  X.beginPath(); for (let i = 0; i < 3; i++) { X.moveTo(-.55 * s, (-.12 + i * .1) * s); X.lineTo((.5 - i * .15) * s, (-.12 + i * .1) * s); } X.strokeStyle = 'rgba(40,40,60,.5)'; X.lineWidth = .015 * s; X.stroke();
  X.save(); X.translate(.42 * s, .24 * s); X.rotate(-.2); ell(0, 0, .2 * s, .2 * s); X.fillStyle = '#ffd23a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke();
  ell(-.07 * s, -.05 * s, .025 * s, .035 * s); X.fillStyle = PLUM; X.fill(); ell(.07 * s, -.05 * s, .025 * s, .035 * s); X.fill(); X.beginPath(); X.arc(0, .0, .11 * s, .2 * PI, .8 * PI); X.stroke(); X.restore();
  X.font = `800 ${.2 * s}px Poppins`; X.fillStyle = '#2a8a3a'; X.fillText('OK!', -.3 * s, .32 * s); }); }
function faceSheet(x, y, z, s, k, crossed = 0, i = 0) { sheet(x, y, z, .8 * s, 1.0 * s, k, (w, h) => { ell(0, -.08 * s, .2 * s, .24 * s); X.fillStyle = '#f0c8a0'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02 * s; X.stroke();
  ell(-.07 * s, -.1 * s, .02 * s, .03 * s); X.fillStyle = PLUM; X.fill(); ell(.07 * s, -.1 * s, .02 * s, .03 * s); X.fill(); X.beginPath(); X.arc(0, -.02 * s, .07 * s, .2 * PI, .8 * PI); X.stroke();
  X.beginPath(); X.moveTo(-.3 * s, .4 * s); X.quadraticCurveTo(0, .1 * s, .3 * s, .4 * s); X.fillStyle = ['#6a7ab0', '#b06a6a', '#6ab07a'][i % 3]; X.fill(); X.stroke(); });
  if (crossed > 0) cross(x, y, z + .02, .35 * s, crossed); }
function sheetStack(x, y, z, s, n) { for (let i = 0; i < n; i++) faceSheet(x + (rnd(i) - .5) * 1.6 * s + (i % 8) * .05 - .2, y + (rnd(i * 3) - .5) * .5 * s, z + .01 * i, s * .55, 1, 0, i); }
// ---------- Welten ----------
function brickHouse(x, z, s, c) { setLayer(z); const w = 2.6 * s, h = 4 * s; rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - w / 2, -h); for (let i = 0; i < 3; i++) { X.lineTo(x - w / 2 + i * w / 6, -h - i * s * .7); X.lineTo(x - w / 2 + (i + 1) * w / 6, -h - i * s * .7); }
  X.lineTo(x + w / 2 - w * 2 / 6, -h - 2 * s * .7 - s * .6); X.lineTo(x + w / 2 - w * 2 / 6, -h - 2 * s * .7); for (let i = 2; i >= 0; i--) { X.lineTo(x + w / 2 - i * w / 6, -h - i * s * .7); X.lineTo(x + w / 2 - i * w / 6, -h - (i - 1) * s * .7); }
  X.lineTo(x + w / 2, -h); X.closePath(); fillInk(col(c), 2.4, PLUM);
  for (const [wx, wy] of [[-.5, -.75], [.5, -.75], [-.5, -.45], [.5, -.45]]) { rect(x + wx * w * .6 - .35 * s, h * wy - .4 * s, .7 * s, .8 * s); X.fillStyle = NIGHT > .4 ? '#ffd27a' : col('#f2f2f2'); X.fill(); ink(1.8, PLUM); rect(x + wx * w * .6 - .25 * s, h * wy - .3 * s, .5 * s, .6 * s); X.fillStyle = NIGHT > .4 ? '#ffc060' : col('#4a5a7a'); X.fill(); }
  rect(x - .35 * s, -1.3 * s, .7 * s, 1.3 * s); fillInk(col('#2a5a3a'), 2, PLUM); }
function windmill(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x - 1.0 * s, -7 * s); X.lineTo(x + 1.0 * s, -7 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#6a5a52'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - 1.3 * s, -7 * s); X.quadraticCurveTo(x, -9 * s, x + 1.3 * s, -7 * s); X.closePath(); fillInk(col('#3a3a44'), 2.4, PLUM);
  X.save(); X.translate(x, -7.4 * s); X.rotate(T * .8); for (let i = 0; i < 4; i++) { X.rotate(PI / 2); rect(-.15 * s, -6 * s, .3 * s, 6 * s); X.fillStyle = col('#5a4030'); X.fill(); rect(.15 * s, -5.6 * s, 1.0 * s, 4.2 * s); X.fillStyle = col('#eae2d2'); X.fill(); ink(2, PLUM); } X.restore(); }
function tulipRow(z, x0, x1) { setLayer(z); for (let x = x0; x < x1; x += .45) { const c = ['#e0303a', '#f0c030', '#f07a2a', '#d04a9a'][Math.floor(rnd(x * 7 + z) * 4)]; rect(x - .02, -.5, .04, .5); X.fillStyle = col('#3a7a3a'); X.fill(); ell(x, -.55, .11, .14); X.fillStyle = col(c); X.fill(); ink(1.2, PLUM); } }
// Kanal-Streifen mit Brücke: Reihenfolge fern -> nah
function canal(zb, brs, nb = 1) { // brs: [{i,x,w,h,k}]
  lawn(zb + 2.0, '#4a8ac0', -200, 200); setLayer(zb + 1.9); X.beginPath(); for (let j = 0; j < 14; j++) { const xx = -30 + j * 4.6 + Math.sin(T + j) * .5; X.moveTo(xx, 0); X.lineTo(xx + 1.6, 0); } X.strokeStyle = col('#9ad0f0'); lw(3); X.stroke();
  for (const br of brs) { const k = br.k ?? 1; if (k <= 0) continue; setLayer(zb); X.save(); X.translate(br.x, 0);
    X.save(); X.globalAlpha = .28; X.scale(1, -.45); bridgeArt(br.i, br.w, br.h * k, BCOL[br.i], 2.6 / S); X.restore();
    bridgeArt(br.i, br.w, br.h * k, BCOL[br.i], 2.6 / S); X.restore(); if (nb) { for (const s of [-1, 1]) { setLayer(zb - .2); rect(br.x + s * (br.w / 2 + .4) - .4, -.15, .8, .15); X.fillStyle = col('#8a8478'); X.fill(); } } }
  lawn(zb - 1.6, '#6aa84a', -200, 200); }
const BRIDGES7 = [{ i: 0, x: -9.6, z: 40 }, { i: 1, x: -3.2, z: 40 }, { i: 2, x: 3.2, z: 40 }, { i: 3, x: 9.6, z: 40 }, { i: 4, x: -5.3, z: 18 }, { i: 5, x: 0, z: 18 }, { i: 6, x: 5.3, z: 18 }];
function dutchWorld(o = {}) {
  sky(); ridge(1800, '#8ab0a0', -10, 14, 0.0026, 5.3, .35); lawn(600, '#7ab45a');
  if (o.mill !== false) { windmill(-60, 300, 3.2); windmill(80, 360, 3); }
  for (let i = 0; i < 12; i++) brickHouse(-44 + i * 8 + rnd(i) * 2, 110, 1.6 + rnd(i * 3) * .4, ['#a8503a', '#b8643e', '#8a4a3a', '#c07a4a'][i % 4]);
  lawn(90, '#72aa52');
  const list = o.bridges || []; const zs = o.zs || [40, 18];
  for (const zb of zs) { const bz = list.filter(q => q.z === zb).map(b => Object.assign({ w: zb > 30 ? 5.6 : (zb > 10 ? 4.6 : 6.8), h: zb > 30 ? 2.6 : (zb > 10 ? 2.2 : 2.8) }, b)); canal(zb, bz); if (o.tulips && zb === zs[zs.length - 1]) tulipRow(zb - 2.4, -6, 6); }
  if (o.front) lawn(2.5, '#7ab85a', -100, 100);
}
function studioWorld(o = {}) { studyWorld(o); setLayer(7.9, 0);
  for (const [px, st] of [[-3.2, 0], [3.4, 2]]) { rect(px - .7, -3.9, 1.4, 1.0); fillInk(col('#fbf7ee'), 2.2, PLUM); X.save(); X.translate(px, -3.05); bridgeArt(st, 1.1, .4, BCOL[st], 2 / S); X.restore(); } }
function hallWorld(o = {}) { stoneRoom({ wall: o.wall || '#c8b89a', wall2: o.wall2 || '#b4a486', win: o.win ?? true, sky: '#bcd3ea', wx: 2.8, floor: '#8a6a4e', floor2: '#7a5a40' }); }
function officeWorld() { modernRoom(); setLayer(7.9, 0); rect(1.6, -3.9, 2.2, 1.4); fillInk(col('#ff8a2a'), 2.2, PLUM); X.font = '800 .34px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#ffffff'); X.fillText('RATHAUS', 2.7, -3.05); X.textAlign = 'left'; }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'city') return bigCity(o);
  if (w === 'street') return street(o);
  if (w === 'dutch') return dutchWorld(o);
  if (w === 'studio') return studioWorld(o);
  if (w === 'hall') return hallWorld(o);
  if (w === 'office') return officeWorld(o);
}
