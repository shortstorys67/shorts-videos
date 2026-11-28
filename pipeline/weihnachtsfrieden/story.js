// Weihnachtsfrieden 1914 – story layer on top of engine.js
const GER = '#7c816b', BRI = '#9a8656', FRA = '#4a5d9a';

// ---------- world ----------
function deadTrees(z, xs) {
  setLayer(z);
  for (const [x, s] of xs) {
    X.beginPath(); X.moveTo(x - .5 * s, 0); X.lineTo(x - .25 * s, -9 * s); X.lineTo(x - .9 * s, -11 * s); X.moveTo(x - .25 * s, -9 * s); X.lineTo(x + .1 * s, -12.5 * s);
    X.moveTo(x + .4 * s, 0); X.lineTo(x + .3 * s, -7 * s); X.lineTo(x + 1.4 * s, -9 * s); X.strokeStyle = col('#3a3430'); lw(10); X.stroke();
  }
}
function mudDetail(z, x0, x1, seed, n = 90) {
  if (cam.y > -0.3) return; setLayer(z);
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd(seed + i) * (x1 - x0), y = 0.3 + Math.pow(rnd(seed + i * 3), 1.5) * 40, s = .3 + rnd(seed + i * 7) * .6;
    const r = rnd(seed + i * 11);
    if (r < .25) { ell(x, y, s * 1.6, s * .35); X.fillStyle = col(NIGHT > .4 ? '#2c3460' : '#8fa3c0'); X.fill(); ink(1.4); }
    else if (r < .5) { ell(x, y, s * .5, s * .2); X.fillStyle = col('#e8eef5'); X.fill(); }
    else { X.beginPath(); X.moveTo(x - s * .4, y); X.lineTo(x - s * .1, y - s * .7); X.lineTo(x + s * .3, y); X.strokeStyle = col('#5f5a40'); lw(2.2); X.stroke(); }
  }
}
function crater(z, x, w) { setLayer(z); ell(x, .4, w, w * .18); X.fillStyle = col('#4b4436'); X.fill(); ink(2.4); ell(x, .25, w * .7, w * .1); X.fillStyle = col('#3a3429'); X.fill(); }
function farWorld(o = {}) {
  if (o.interior) { tentInterior(); return; }
  if (o.london) { londonWorld(); return; }
  sky();
  ridge(4200, '#56658a', -160, 150, 0.0012, 2.1, .55);
  ridge(1800, '#6c7458', -40, 50, 0.0026, 5.3, .38);
  lawn(600, '#7d7a63');
  deadTrees(320, [[-140, 1.6], [-95, 1.3], [-40, 1.5], [30, 1.2], [85, 1.7], [150, 1.4], [210, 1.2]]);
  lawn(250, '#78735b');
  if (!o.noFarTrench) { sandbags(220, -400, 400, 2, true); }
  deadTrees(160, [[-60, 1.1], [45, 1.3], [120, .9]]);
  lawn(90, '#726c53');
  mudDetail(90, -120, 120, 7, 80); mudDetail(-20, -40, 40, 51, 110);
}
function sandbags(z, x0, x1, rows, far) {
  setLayer(z);
  const bw = 1.0, bh = .36;
  for (let r = 0; r < rows; r++) {
    const y = -bh * (r + 1), off = (r % 2) * bw * .5;
    for (let x = x0 + off; x < x1; x += bw) {
      X.beginPath(); X.roundRect ? X.roundRect(x, y, bw * .98, bh * .98, .12) : X.rect(x, y, bw, bh);
      X.fillStyle = col(['#b8a57e', '#ad9a72', '#c2b089'][(((Math.floor(x * 7) + r) % 3) + 3) % 3]); X.fill();
      if (!far) { ink(2.4); X.beginPath(); X.moveTo(x + bw * .15, y + bh * .5); X.lineTo(x + bw * .85, y + bh * .5); X.strokeStyle = col('#8d7c58'); lw(1.2); X.stroke(); }
      if (NIGHT > .3) { rect(x, y, bw, bh * .25); X.fillStyle = `rgba(235,242,255,${.22 * NIGHT})`; X.fill(); } // frost on top
    }
  }
  if (far) { rect(x0, -bh * rows, x1 - x0, bh * rows); X.strokeStyle = col('#6f6248'); lw(2); X.stroke(); }
}
function wire(z, x0, x1) {
  setLayer(z);
  for (let x = x0; x <= x1; x += 3) { X.beginPath(); X.moveTo(x - .4, 0); X.lineTo(x + .4, -1.2); X.moveTo(x + .4, 0); X.lineTo(x - .4, -1.2); X.strokeStyle = col('#4a3a2a'); lw(4.5); X.stroke(); }
  for (let x = x0; x < x1; x += .7) { ell(x + .35, -.65, .42, .5); X.strokeStyle = col('#5b5b66'); lw(1.8); X.stroke(); }
  for (let x = x0; x < x1; x += .35) { X.beginPath(); X.moveTo(x, -1.0 - (x * 3 % 1) * .2); X.lineTo(x + .08, -.92); X.strokeStyle = col('#5b5b66'); lw(1.6); X.stroke(); }
}
function xtree(x, y, z, s, t0) {
  setLayer(z, 0);
  rect(x - .06 * s, y - .25 * s, .12 * s, .25 * s); X.fillStyle = col('#5b3c22'); X.fill(); ink(2, PLUM);
  for (let k = 0; k < 3; k++) { const w = (.8 - k * .2) * s, yb = y - .2 * s - k * .45 * s; X.beginPath(); X.moveTo(x - w / 2, yb); X.lineTo(x, yb - .75 * s); X.lineTo(x + w / 2, yb); X.closePath(); fillInk(col(['#2f5a37', '#376640', '#3f7247'][k]), 2.4, PLUM); }
  const cand = [[-.28, -.35], [.26, -.4], [-.17, -.78], [.18, -.85], [0, -1.25], [-.05, -.55]];
  cand.forEach(([cx, cy], i) => {
    const on = t0 !== null && T > t0 + i * .12; const px = x + cx * s, py = y + cy * s;
    rect(px - .025 * s, py - .1 * s, .05 * s, .1 * s); X.fillStyle = '#f4f0e6'; X.fill();
    if (on) { const fl = 1 + Math.sin(T * 17 + i * 3) * .15; ell(px, py - .14 * s, .035 * s, .07 * s * fl); X.fillStyle = '#ffd34a'; X.fill(); }
  });
  if (t0 !== null && T > t0) lightPool(x, y - .6 * s, z, 1.6 * s, '255,200,110', .55 * clamp((T - t0) / .5, 0, 1));
}
function notes(x0, y0, z, t0, dir, n = 8, dist = 14) {
  if (T < t0) return; setLayer(z, 0);
  for (let i = 0; i < n; i++) {
    const u = (T - t0 - i * .35) / 3.2; if (u < 0 || u > 1) continue;
    const x = x0 + dir * u * dist, y = y0 - Math.sin(u * PI) * 3.2 - i % 3 * .3 + Math.sin(T * 4 + i) * .2, a = Math.sin(u * PI);
    X.globalAlpha = a; X.save(); X.translate(x, y); X.rotate(Math.sin(T * 3 + i) * .2); X.scale(2.2, 2.2);
    ell(0, 0, .22, .16, -.4); X.fillStyle = '#fff3c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    X.beginPath(); X.moveTo(.2, -.05); X.lineTo(.2, -.75); X.quadraticCurveTo(.45, -.6, .5, -.4); X.strokeStyle = '#fff3c4'; lw(4); X.stroke(); X.restore(); X.globalAlpha = 1;
  }
}
function ball(x, y, z, r = .11, rot = 0) {
  setLayer(z, 0); X.save(); X.translate(x, y - r); X.rotate(rot);
  ell(0, 0, r, r); X.fillStyle = col('#8a5a2e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.beginPath(); X.moveTo(-r, 0); X.quadraticCurveTo(0, -r * .4, r, 0); X.moveTo(0, -r); X.quadraticCurveTo(r * .4, 0, 0, r); X.strokeStyle = col('#5a3a1e', 0, 0); X.lineWidth = 1.8 / S; X.stroke();
  X.restore();
}
function cross(x, z, s = 1) {
  setLayer(z); ell(x, 0, .9 * s, .22 * s); X.fillStyle = col('#4b4436'); X.fill(); ink(2);
  rect(x - .05 * s, -1.1 * s, .1 * s, 1.1 * s); fillInk(col('#7a5b3a'), 2.4, PLUM); rect(x - .35 * s, -.85 * s, .7 * s, .1 * s); fillInk(col('#7a5b3a'), 2.4, PLUM);
}
function flare(t0, x, z) {
  const u = (T - t0) / 6; if (u < 0 || u > 1) return; setLayer(z, 0);
  const y = -60 + u * 40; ell(x, y, 1.2, 1.2); X.fillStyle = '#fffbe8'; X.fill();
  X.beginPath(); X.moveTo(x, y); X.lineTo(x - 2, y - 5); X.lineTo(x + 2, y - 5); X.closePath(); X.fillStyle = 'rgba(240,240,240,.6)'; X.fill();
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 0, x, y, 60); g.addColorStop(0, `rgba(230,240,255,${.5 * Math.sin(u * PI)})`); g.addColorStop(1, 'rgba(230,240,255,0)'); X.fillStyle = g; X.fillRect(x - 60, y - 60, 120, 140); X.restore();
}
function muzzle(x, y, z, t0) {
  const u = (T - t0) / .25; if (u < 0 || u > 1) return; setLayer(z, 0);
  X.save(); X.translate(x, y); X.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? .25 : .8 * (1 - u * .5); X.lineTo(Math.cos(j * PI / 5) * r, Math.sin(j * PI / 5) * r); } X.closePath(); X.fillStyle = '#ffe27a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore();
  lightPool(x, y, z, 6, '255,220,140', .6 * (1 - u));
}
function qmarks(x, y, z, t0, n = 3, s = 1) {
  if (T < t0) return; setLayer(z, 0); X.font = `800 ${1.4 * s}px Poppins`; X.textAlign = 'center';
  for (let i = 0; i < n; i++) { const u = clamp((T - t0 - i * .25) / .35, 0, 1); if (u <= 0) continue; const k = eob(u);
    X.save(); X.translate(x + (i - (n - 1) / 2) * 1.6 * s, y - Math.sin(T * 2 + i) * .3 * s); X.scale(k, k); X.rotate(Math.sin(T * 1.7 + i) * .15);
    X.lineWidth = .18 * s; X.strokeStyle = PLUM; X.strokeText('?', 0, 0); X.fillStyle = '#ffe14d'; X.fillText('?', 0, 0); X.restore(); }
  X.textAlign = 'left';
}
function snowfall(n = 140) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const sp = 40 + rnd(i) * 70, x = (rnd(i * 3) * W + Math.sin(T * .8 + i) * 30 + T * 12) % W, y = (rnd(i * 7) * H + T * sp) % H, r = 2 + rnd(i * 9) * 4;
    X.fillStyle = `rgba(255,255,255,${.5 + .5 * rnd(i * 5)})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); }
}
function tentInterior() {
  X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6b5a3e'); g.addColorStop(1, '#3e3222'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  setLayer(30, 0); for (let x = -40; x < 40; x += 6) { X.beginPath(); X.moveTo(x, -30); X.lineTo(x + 3, 10); X.strokeStyle = 'rgba(40,30,20,.35)'; lw(6); X.stroke(); }
  // hanging lamp
  setLayer(6, 0); X.beginPath(); X.moveTo(0, -12); X.lineTo(0, -4.2); X.strokeStyle = '#2a2018'; lw(3); X.stroke(); ell(0, -4, .35, .3); X.fillStyle = '#ffd98a'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  lightPool(0, -3.5, 6, 9, '255,205,120', .45);
  // map on wall
  setLayer(10, 0); rect(-5, -6.5, 10, 4.5); X.fillStyle = '#d9c9a0'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
  X.beginPath(); X.moveTo(-4, -3); X.bezierCurveTo(-2, -5, 0, -2.5, 1, -4.5); X.bezierCurveTo(2, -6, 3.5, -3.5, 4.5, -5); X.strokeStyle = '#b43a3a'; lw(4); X.stroke();
  // floor
  setLayer(5, 0); rect(-30, 0, 60, 20); X.fillStyle = '#4a3b28'; X.fill();
}
function londonWorld() {
  sky();
  setLayer(400); for (let i = 0; i < 30; i++) { const x = -300 + i * 22, h = 14 + rnd(i) * 16; rect(x, -h, 20, h); fillInk(col(['#b07a5a', '#9a6a52', '#c49a74'][i % 3]), 2.4); for (let k = 0; k < 4; k++) { rect(x + 3 + k * 4, -h + 4, 2, 3); X.fillStyle = col('#4c4562'); X.fill(); } }
  // clock tower
  setLayer(300); rect(30, -70, 12, 70); fillInk(col('#d9b97a'), 3); rect(28, -74, 16, 6); fillInk(col('#c8a86a'), 3);
  ell(36, -64, 4.2, 4.2); fillInk(col('#f4eed8'), 3); X.beginPath(); X.moveTo(36, -64); X.lineTo(36, -67); X.moveTo(36, -64); X.lineTo(38.2, -64); ink(2.4);
  X.beginPath(); X.moveTo(28, -74); X.lineTo(36, -92); X.lineTo(44, -74); X.closePath(); fillInk(col('#6a6a7a'), 3);
  lawn(120, '#8a8578'); setLayer(120); rect(-300, 0, 600, 3); X.fillStyle = col('#6c6a66'); X.fill();
}
// extended hats
const _hat = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'pickel') { X.beginPath(); X.ellipse(0, top + .12 * HH, .5 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#a59a76', 0, 0); X.fill(); X.stroke();
    rect(-.58 * hw, top + .1 * HH, 1.16 * hw, .07 * HH); X.fillStyle = col('#3a3024', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.06 * hw, top - .16 * HH); X.lineTo(0, top - .42 * HH); X.lineTo(.06 * hw, top - .16 * HH); X.closePath(); X.fillStyle = col('#a59a76', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'tommy') { X.beginPath(); X.ellipse(0, top + .1 * HH, .52 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#8f7c50', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.22 * hw, top + .12 * HH, .36 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#5a4a2e', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'kepi') { X.beginPath(); X.moveTo(-.32 * hw, top + .12 * HH); X.lineTo(-.28 * hw, top - .22 * HH); X.lineTo(.28 * hw, top - .26 * HH); X.lineTo(.32 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#c8343a', 0, 0); X.fill(); X.stroke();
    rect(-.33 * hw, top + .02 * HH, .66 * hw, .1 * HH); X.fillStyle = col('#2f3c6e', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.ellipse(.22 * hw, top + .13 * HH, .25 * hw, .05 * HH, 0, 0, 2 * PI); X.fillStyle = '#1e1b22'; X.fill(); }
  else if (t === 'general') { X.beginPath(); X.ellipse(0, top + .08 * HH, .55 * hw, .22 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col(f > 1 ? '#7c816b' : '#8f7c50', 0, 0); X.fill(); X.stroke();
    rect(-.48 * hw, top + .02 * HH, .96 * hw, .08 * HH); X.fillStyle = col('#b8282e', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.ellipse(.24 * hw, top + .12 * HH, .34 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = '#1e1b22'; X.fill(); }
  else if (t === 'baker') { X.beginPath(); X.moveTo(-.34 * hw, top + .1 * HH); X.lineTo(-.3 * hw, top - .1 * HH); X.bezierCurveTo(-.5 * hw, top - .5 * HH, .5 * hw, top - .5 * HH, .3 * hw, top - .1 * HH); X.lineTo(.34 * hw, top + .1 * HH); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); }
  else { X.restore(); return _hat(t, hy, HH, hw, f, lift); }
  X.restore();
};
const ger = (o) => Object.assign({ c: GER, hat: 'pickel', belt: '#3a3024', shoe: '#2a2018' }, o);
const bri = (o) => Object.assign({ c: BRI, hat: 'tommy', belt: '#5a4a2e', shoe: '#3a2a1a' }, o);
const fra = (o) => Object.assign({ c: FRA, hat: 'kepi', belt: '#2a2018', shoe: '#2a2018' }, o);
// cigarette / gift items via person hook: draw in hand after person
function giftAt(p, kind) { const h = p._hands; if (!h) return; X.setTransform(1, 0, 0, 1, 0, 0); const [hx_, hy_] = h[1];
  if (kind === 'cig') { X.fillStyle = '#e8e2d0'; X.fillRect(hx_ - 14, hy_ - 26, 28, 18); X.fillStyle = '#b8282e'; X.fillRect(hx_ - 14, hy_ - 26, 28, 6); X.strokeStyle = PLUM; X.lineWidth = 3; X.strokeRect(hx_ - 14, hy_ - 26, 28, 18); }
  else { X.fillStyle = '#c9a24a'; X.fillRect(hx_ - 16, hy_ - 30, 32, 24); X.fillStyle = '#b8282e'; X.fillRect(hx_ - 3, hy_ - 30, 6, 24); X.strokeStyle = PLUM; X.lineWidth = 3; X.strokeRect(hx_ - 16, hy_ - 30, 32, 24); } }

// ---------- shots ----------
function build() {
  const B = n => beat(n);
  const bh = B('hook'), bs = B('setting'), bt = B('trees'), bg = B('song'), btr = B('trap'), bm = B('morning'), bf = B('football'), bsc = B('scale'), bl = B('london'), bge = B('generals'), bp = B('payoff');
  const w = (s, f) => wt(s, f || 0);
  const tSchiesst = w('schießt'), tKein = w('Kein'), tNiem = w('Niemandsland', bs.s), tKopf = w('Kopf'), tBesch = w('beschossen'), tLicht = w('Lichter'), tBaeume = w('Weihnachtsbäume'), tFam = w('Familien'),
    tStille = w('Stille'), tZur = w('zurück'), tFalle = w('Falle'), tKlett = w('klettern'), tSchuett = w('schütteln'), tTausch = w('tauschen'), tBegr = w('begraben'), tFuss = w('Fußball', bf.s), tSpiel = w('Spiel', bf.s),
    tHundert = w('hunderttausend'), tBriten = w('Briten', bsc.s), tDeutsche = w('Deutsche', bsc.s), tFranz = w('Franzosen'), tManche = w('Manche'), tLondon = w('London'), tJetzt = w('Jetzt', bl.s), tFussErg = w('Fußballergebnissen'),
    tWuet = w('wütend'), tBefehle = w('Befehle'), tNie = w('Nie'), tGew = w('gewonnen'), tNiemand = w('niemand', bp.s), tPunkt = w('Punkt');
  KICKS = [{ t: tBesch, a: 12 }, { t: tFalle, a: 6 }, { t: tFuss + .1, a: 8 }, { t: tWuet + .2, a: 14 }, { t: tBefehle + .3, a: 12 }];
  TREMORS = [{ a: tWuet, b: tNie + .8, amp: 3 }, { a: tBesch - .3, b: tBesch + .5, amp: 4 }];
  DANGER = [tBesch, tNie];
  const kickBall = (t, x0, x1, t0, per) => { const u = (((t - t0) / per) % 2 + 2) % 2, k = u < 1 ? u : 2 - u; return { x: lerp(x0, x1, k), y: -Math.sin(k * PI) * 1.4, rot: t * 6 }; };
  const parapets = (night) => { sandbags(0, -24, -4, 3); sandbags(0, 4, 24, 3); wire(1.5, -3, 3); crater(-2, -1.5, 1.8); crater(3, 2.5, 2.4); };
  SHOTS = [
    // 0 hook: day frost, football in no-man's land
    { s: 0, e: bh.e, light: () => ({ gold: .35 }), cam: t => keys(t, [{ t: 0, x: 0, y: -1.3, z: -16, hy: 330, roll: -3 }, { t: tKein, x: .2, y: -1.3, z: -14.5, hy: 330, roll: -4 }, { t: bh.e, x: .3, y: -1.3, z: -13.6, hy: 330, roll: -4.6 }]),
      draw: t => { bgPass({}); setLayer(6); sandbags(9, -30, -9, 3); sandbags(9, 9, 30, 3);
        const b = kickBall(t, -1.15, 1.15, 0, 1.25); const kick = (side) => { const u = (((t) / 1.25) % 2 + 2) % 2; return side < 0 ? (u < .15 || u > 1.85) : (u > .85 && u < 1.15); };
        person(ger({ x: -1.55, z: -5, face: 1, arms: kick(-1) ? [-.6, .9] : [-.3, .5], expr: 'grin', seed: 1, lean: kick(-1) ? -6 : 0 }));
        person(bri({ x: 1.55, z: -5, face: -1, arms: kick(1) ? [-.6, .9] : [-.3, .5], expr: 'grin', seed: 2, lean: kick(1) ? -6 : 0 }));
        ball(b.x, b.y, -5, .14, b.rot);
        crowdPerson([ger({ x: -3.4, z: 2, pose: 'cheer', seed: 3, expr: 'smile' }), bri({ x: 3.6, z: 2.5, pose: 'up', seed: 4, face: -1, expr: 'smile' }), ger({ x: -2.5, z: 3.4, seed: 5, expr: 'smile', pose: 'wave' }), bri({ x: 2.6, z: 3.6, seed: 6, face: -1, expr: 'grin' })]); } },
    // 1 setting: night wide, two trench lines, no-man's land, sniper
    { s: bs.s, e: bt.s, light: () => ({ night: .85 }), cam: t => keys(t, [{ t: bs.s, x: -6, y: -2.2, z: -30, hy: 300, roll: -2 }, { t: tNiem - .3, x: 0, y: -2.2, z: -26, hy: 320, roll: -2.5 }, { t: tKopf, x: 6, y: -1.9, z: -17, hy: 340, roll: 3 }, { t: bt.s, x: 6.5, y: -1.9, z: -15.5, hy: 340, roll: 3.6 }]),
      draw: t => { bgPass({}); flare(bs.s + .3, 20, 200);
        for (let i = 0; i < 6; i++) person(ger({ x: -21 + i * 3.2, z: 1, expr: 'neutral', seed: 10 + i, face: 1 }));
        const pop = t > tKopf && t < tBesch + .2;
        for (let i = 0; i < 6; i++) person(bri({ x: 5.2 + i * 3.1, z: 1, expr: i === 1 && t > tBesch ? 'shock' : 'neutral', seed: 20 + i, face: -1, y: i === 1 && pop ? -.45 : 0 }));
        parapets(); muzzle(-4.4, -1.2, -.2, tBesch - .05); if (t > tBesch) puff(8.3, -.1, tBesch + .08, .6, -1.2); } },
    // 2 trees: from British side, German candles light up across no-man's land
    { s: bt.s, e: bg.s, light: () => ({ night: .9 }), cam: t => keys(t, [{ t: bt.s, x: 4.6, y: -1.75, z: -10, hy: 160, roll: 2.5 }, { t: tFam, x: 2, y: -1.75, z: -7.5, hy: 160, roll: 3.2 }, { t: bg.s, x: 1.5, y: -1.75, z: -6.8, hy: 160, roll: 3.6 }]),
      draw: t => { bgPass({}); setLayer(0);
        sandbags(30, -22, 14, 4, false); for (let i = 0; i < 4; i++) xtree(-16 + i * 6.5, -1.45, 29.8, 2.1, tLicht + i * .35);
        wire(14, -12, 18); crater(8, -2, 3);
        person(bri({ x: 4.1, z: -3.2, face: -1, expr: t > tLicht + .3 ? 'shock' : 'neutral', seed: 30, y: -.15 }));
        sandbags(-4.2, -2, 12, 2); } },
    // 3 song: wide, notes cross no-man's land both ways
    { s: bg.s, e: btr.s, light: () => ({ night: .9 }), cam: t => keys(t, [{ t: bg.s, x: 0, y: -2.0, z: -30, hy: 470, roll: -2 }, { t: btr.s, x: 0, y: -2.0, z: -26, hy: 470, roll: -2.6 }]),
      draw: t => { bgPass({}); for (let i = 0; i < 4; i++) xtree(-14 + i * 2.8, -1.1, -.2, 1.7, bt.s);
        for (let i = 0; i < 5; i++) person(ger({ x: -18 + i * 3.2, z: 1, expr: t > tStille ? 'smile' : 'neutral', seed: 40 + i, face: 1 }));
        for (let i = 0; i < 5; i++) person(bri({ x: 5.2 + i * 3.2, z: 1, expr: t > tZur ? 'smile' : 'neutral', seed: 50 + i, face: -1 }));
        parapets(); notes(-5, -3.2, -.5, tStille - .1, 1, 8, 10); notes(5, -3.6, -.5, tZur - .1, -1, 8, 10); } },
    // 4 trap: tight on British eyes
    { s: btr.s, e: bm.s, light: () => ({ night: .95 }), xf: false, cam: t => keys(t, [{ t: btr.s, x: .05, y: -1.62, z: -5.4, hy: 80, roll: -5 }, { t: bm.s, x: .05, y: -1.62, z: -5.0, hy: 80, roll: -6 }]),
      draw: t => { bgPass({}); person(bri({ x: 0, z: -3, face: -1, expr: 'worried', seed: 60 })); sandbags(-3.3, -3, 3, 3); } },
    // 5 morning: climb out, handshake, gifts; burial sub-shot
    { s: bm.s, e: tBegr - .1, light: () => ({ gold: .75, night: .1 }), cam: t => keys(t, [{ t: bm.s, x: 0, y: -1.8, z: -40, hy: 560, roll: 2 }, { t: tSchuett - .2, x: 0, y: -1.4, z: -12, hy: 420, roll: 2.6 }, { t: tBegr, x: 0, y: -1.4, z: -10.5, hy: 420, roll: 3 }]),
      draw: t => { bgPass({}); parapets();
        const m = ramp(t, tKlett, 2.2), meet = 1 - ramp(t, tKlett, tSchuett - tKlett);
        const shake = t > tSchuett ? Math.sin(t * 14) * .15 : 0;
        const g1 = ger({ x: -.75 - 6 * meet, z: -2, face: 1, walk: meet > 0.02 ? t * 7 : null, arms: t > tSchuett - .2 ? [-.2, 1.2 + shake] : null, expr: 'smile', seed: 70 });
        const b1 = bri({ x: .75 + 6 * meet, z: -2, face: -1, walk: meet > 0.02 ? t * 7 : null, arms: t > tSchuett - .2 ? [-.2, 1.2 - shake] : null, expr: 'smile', seed: 71 });
        crowdPerson([ger({ x: -9 + 3 * m, z: 1, face: 1, expr: 'smile', seed: 72, walk: t * 6 }), bri({ x: 9 - 3 * m, z: 1, face: -1, expr: 'smile', seed: 73, walk: t * 6 })]);
        person(g1); person(b1); if (t > tTausch) { giftAt(g1, 'gift'); giftAt(b1, 'cig'); } } },
    { s: tBegr - .1, e: bf.s, light: () => ({ gold: .55, night: .2 }), dof: 8, cam: t => keys(t, [{ t: tBegr, x: 0, y: -1.3, z: -10.5, hy: 380, roll: -2 }, { t: bf.s, x: 0, y: -1.3, z: -9.8, hy: 380, roll: -2.4 }]),
      draw: t => { bgPass({}); cross(-.55, -1.5, 1.0); cross(.65, -1.2, 1.0);
        person(ger({ x: -1.35, z: -2.6, face: 1, arms: [.5, .7], expr: 'neutral', seed: 74 })); person(bri({ x: 1.45, z: -2.6, face: -1, arms: [.5, .7], expr: 'neutral', seed: 75 })); } },
    // 6 football: energetic follow
    { s: bf.s, e: bsc.s, light: () => ({ gold: .4 }), cam: t => { const b = kickBall(t, -5, 5, tFuss, 1.1); return keys(t, [{ t: bf.s, x: b.x * .5, y: -1.4, z: -14, hy: 400, roll: -4 }, { t: bsc.s, x: b.x * .5, y: -1.4, z: -12, hy: 400, roll: 4 }]); },
      draw: t => { bgPass({}); parapets(); const b = t > tFuss ? kickBall(t, -5, 5, tFuss, 1.1) : { x: -5, y: 0, rot: 0 };
        crowdPerson([ger({ x: -5.4 + Math.sin(t * 2) * .3, z: -3, face: 1, walk: t * 9, expr: 'grin', seed: 80 }), bri({ x: 5.4 - Math.sin(t * 2) * .3, z: -3, face: -1, walk: t * 9, expr: 'grin', seed: 81 }),
          ger({ x: b.x - 1.5, z: -1, face: 1, walk: t * 10, expr: 'smile', seed: 82 }), bri({ x: b.x + 1.6, z: -.6, face: -1, walk: t * 10, expr: 'smile', seed: 83 })]);
        ball(b.x, b.y, -3, .14, b.rot); if (t > tFuss) puff(b.x, -3, tFuss + 1.1 * Math.floor((t - tFuss) / 1.1), .35); } },
    // 7 scale: high wide over the whole front + three nations pop in
    { s: bsc.s, e: bl.s, light: () => ({ gold: .5 }), cam: t => keys(t, [{ t: bsc.s, x: -40, y: -2, z: -210, hy: 200, roll: -2 }, { t: tBriten - .2, x: 0, y: -2, z: -200, hy: 200, roll: -3 }, { t: bl.s, x: 2, y: -2, z: -197, hy: 200, roll: -3.4 }]),
      draw: t => { bgPass({ noFarTrench: true }); sandbags(40, -300, -12, 3, true); sandbags(40, 12, 300, 3, true);
        for (let i = 0; i < 30; i++) { xtree(-140 + i * 9, -1.1, 41, 2.6, bsc.s - 1); }
        setLayer(30); for (let i = 0; i < 26; i++) { const x = -120 + i * 9 + Math.sin(t + i) * .5; for (let k = 0; k < 3; k++) { ell(x + k * .9, -1.6, .35, .35); X.fillStyle = col('#fdf8f3'); X.fill(); ink(1.2); rect(x + k * .9 - .3, -1.3, .6, 1.3); X.fillStyle = col([GER, BRI, FRA][(i + k) % 3]); X.fill(); } }
        const pop = (t0, x) => eob((t - t0 + .05) / .3);
        if (t > tBriten - .05) person(bri({ x: 1.5, z: -189, y: 2.6 * (1 - pop(tBriten)), face: -1, expr: 'grin', seed: 90, pose: 'wave' }));
        if (t > tDeutsche - .05) person(ger({ x: -.3, z: -189.5, y: 2.6 * (1 - pop(tDeutsche)), face: 1, expr: 'grin', seed: 91, pose: 'wave' }));
        if (t > tFranz - .05) person(fra({ x: 3.3, z: -188.5, y: 2.6 * (1 - pop(tFranz)), face: -1, expr: 'grin', seed: 92, pose: 'cheer' })); } },
    // 8 london: question, flashback, shouting
    { s: bl.s, e: tManche - .05, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: bl.s, x: 0, y: -1.5, z: -11, hy: 360, roll: 3 }, { t: tManche, x: 0, y: -1.5, z: -9.5, hy: 360, roll: 3.6 }]),
      draw: t => { bgPass({}); parapets(); person(ger({ x: -1.2, z: -3, face: 1, expr: 'neutral', seed: 100 })); person(bri({ x: 1.4, z: -3, face: -1, expr: 'neutral', seed: 101 })); qmarks(0, -3.4, -3, bl.s + .2, 3, .7); } },
    { s: tManche - .05, e: tJetzt - .05, light: () => ({ gold: .85 }), dof: 6, cam: t => keys(t, [{ t: tManche, x: 0, y: -1.5, z: -10, hy: 380, roll: -3 }, { t: tJetzt, x: .4, y: -1.5, z: -9, hy: 380, roll: -3.6 }]),
      draw: t => { bgPass({ london: true }); person({ x: 0, z: -4, face: 1, c: '#f4f1ea', hat: 'baker', belt: '#d0c8b8', expr: 'smile', seed: 102, arms: [-.2, 1.6] });
        setLayer(-4, 0); X.save(); X.translate(.95, -1.55); ell(0, 0, .42, .1); X.fillStyle = '#e0b46a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); ell(-.1, -.12, .16, .1); X.fillStyle = '#c98a3e'; X.fill(); X.stroke(); ell(.15, -.12, .14, .09); X.fill(); X.stroke(); X.restore(); } },
    { s: tJetzt - .05, e: bge.s, light: () => ({ gold: .5, night: .2 }), cam: t => keys(t, [{ t: tJetzt, x: 0, y: -1.6, z: -12.5, hy: 400, roll: 2 }, { t: bge.s, x: 0, y: -1.6, z: -10.5, hy: 400, roll: 2.6 }]),
      draw: t => { bgPass({}); parapets(); person(ger({ x: -1.45, z: -3, face: 1, arms: [-2.6, 2.6], expr: 'grin', seed: 103, y: -.1 })); person(bri({ x: 1.55, z: -3, face: -1, pose: 'point', expr: 'smile', seed: 104 }));
        if (t > tFussErg - .3) { const k = eob((t - tFussErg + .3) / .3); setLayer(-3, 0); X.save(); X.translate(0, -3.0); X.scale(k * .8, k * .8); ell(0, 0, .95, .7); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
          X.restore(); if (k > .5) { ball(-.2, -2.82, -3, .16, 0); X.font = '800 .42px Poppins'; X.fillStyle = PLUM; X.fillText('?', .1, -2.88); } } } },
    // 9 generals: furious, order stamped
    { s: bge.s, e: bp.s, cam: t => keys(t, [{ t: bge.s, x: 0, y: -1.6, z: -11.5, hy: 300, roll: -4 }, { t: tBefehle, x: .1, y: -1.6, z: -10.2, hy: 300, roll: -5.5 }, { t: bp.s, x: .1, y: -1.6, z: -9.8, hy: 300, roll: -6 }]),
      draw: t => { bgPass({ interior: true }); const ang = t > tWuet;
        person({ x: -1.05, z: -2.5, face: 1, c: GER, hat: 'general', belt: '#3a3024', must: '#d8d8d8', expr: ang ? 'shock' : 'neutral', seed: 110, pose: ang ? 'shock' : 'idle', hatLift: ang ? Math.max(0, Math.sin((t - tWuet) * 3)) * .12 : 0 });
        person({ x: 1.15, z: -2.4, face: -1, c: BRI, hat: 'general', belt: '#5a4a2e', must: '#7a5a3a', expr: ang ? 'shock' : 'neutral', seed: 111, pose: ang ? 'shock' : 'idle' });
        setLayer(-3.2, 0); rect(-3, -.95, 6, .12); X.fillStyle = '#5a4026'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke(); rect(-2.8, -.83, .15, .83); X.fill(); rect(2.65, -.83, .15, .83); X.fill();
        if (t > tBefehle) { const k = eob((t - tBefehle) / .3); X.save(); X.translate(0, -1.05); X.scale(k, k); rect(-.55, -.7, 1.1, .7); X.fillStyle = '#f2ead4'; X.fill(); X.strokeStyle = PLUM; lw(3); X.stroke();
          for (let i = 0; i < 4; i++) { rect(-.4, -.6 + i * .12, .8 - (i % 2) * .2, .03); X.fillStyle = '#8a8070'; X.fill(); }
          if (t > tNie - .1) { const s2 = eob((t - tNie + .1) / .25); X.translate(.1, -.3); X.scale(s2, s2); X.rotate(-.25); ell(0, 0, .3, .3); X.strokeStyle = '#c8202a'; lw(9); X.stroke(); X.beginPath(); X.moveTo(-.2, -.2); X.lineTo(.2, .2); X.moveTo(.2, -.2); X.lineTo(-.2, .2); X.stroke(); }
          X.restore(); } } },
    // 10 payoff: night snow, lone ball, question marks
    { s: bp.s, e: bp.e, light: () => ({ night: .9 }), cam: t => keys(t, [{ t: bp.s, x: 0, y: -1.2, z: -13, hy: 330, roll: 2 }, { t: tPunkt, x: 0, y: -1.0, z: -8.6, hy: 200, roll: 3 }, { t: bp.e, x: 0, y: -1.0, z: -8.2, hy: 200, roll: 3.2 }]),
      draw: t => { bgPass({}); parapets(); xtree(-.75, 0, -2.6, 1.3, bp.s - 2); lightPool(-.6, -.3, -2.6, 1.6, '255,200,110', .45); ball(.45, 0, -2.6, .14, .3); qmarks(0, -2.1, -2.6, tGew, 3, .45); snowfall(160); } },
  ];
}
build();
window.render = render;
