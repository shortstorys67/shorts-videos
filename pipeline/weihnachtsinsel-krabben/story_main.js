// Die Weihnachtsinsel: Straßensperren für 100 Mio. rote Krabben, Mond-Termin, Spinnerameisen, Wespe als Retterin.
// ---------- hats ----------
const _hatW = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'ranger') { // breiter Rangerhut
    X.beginPath(); X.ellipse(0, top + .14 * HH, .82 * hw, .12 * HH, 0, 0, 2 * PI); X.fillStyle = col('#b89a5a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .12 * HH); X.lineTo(-.34 * hw, top - .26 * HH); X.quadraticCurveTo(0, top - .36 * HH, .34 * hw, top - .26 * HH); X.lineTo(.4 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#c8aa68', 0, 0); X.fill(); X.stroke();
    rect(-.4 * hw, top + .0 * HH, .8 * hw, .08 * HH); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'captain') { // Kapitän 1643: breiter Filzhut mit Feder
    X.beginPath(); X.ellipse(0, top + .12 * HH, .78 * hw, .13 * HH, -.08, 0, 2 * PI); X.fillStyle = col('#2a2230', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .1 * HH); X.quadraticCurveTo(-.3 * hw, top - .4 * HH, 0, top - .38 * HH); X.quadraticCurveTo(.3 * hw, top - .4 * HH, .36 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col('#342a3c', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.25 * hw, top - .1 * HH); X.quadraticCurveTo(.9 * hw, top - .7 * HH, 1.0 * hw, top - .2 * HH); X.strokeStyle = col('#f2f0f4', 0, 0); X.lineWidth = .09 * hw; X.stroke();
    for (const s of [-1, 1]) { ell(s * .5 * hw, top + .55 * HH, .14 * hw, .22 * HH); X.fillStyle = col('#5a3a26', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'sun') { // Sonnenhut Kind
    X.beginPath(); X.ellipse(0, top + .12 * HH, .7 * hw, .12 * HH, 0, 0, 2 * PI); X.fillStyle = col('#f2d24a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .1 * HH, .38 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#f6dc60', 0, 0); X.fill(); X.stroke(); rect(-.38 * hw, top + .02 * HH, .76 * hw, .07 * HH); X.fillStyle = '#e04a4a'; X.fill(); X.restore(); return; }
  X.restore(); return _hatW(t, hy, HH, hw, f, lift);
};
const _itemW = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'scope') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); rect(-.05, -.42, .1, .5); X.fillStyle = col('#b08a3a', 0, 0); X.fill(); X.stroke(); rect(-.07, -.5, .14, .1); X.fillStyle = col('#6a4a22', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'umbrella') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(0, .1); X.lineTo(0, -1.0); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    X.beginPath(); X.moveTo(-.65, -.85); X.quadraticCurveTo(0, -1.45, .65, -.85); X.quadraticCurveTo(.43, -.95, .22, -.85); X.quadraticCurveTo(0, -.95, -.22, -.85); X.quadraticCurveTo(-.43, -.95, -.65, -.85); X.closePath(); X.fillStyle = col('#3a8ad0', 0, 0); X.fill(); X.lineWidth = .025; X.stroke(); X.restore(); return; }
  if (t === 'broom') { X.save(); X.translate(r[0], r[1]); X.rotate(.5); X.beginPath(); X.moveTo(0, -.5); X.lineTo(0, .7); X.strokeStyle = col('#8a5a2a', 0, 0); X.lineWidth = .05; X.stroke();
    X.beginPath(); X.moveTo(-.16, 1.0); X.lineTo(-.06, .68); X.lineTo(.06, .68); X.lineTo(.16, 1.0); X.closePath(); X.fillStyle = col('#e0c060', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); return; }
  if (t === 'baitbag') { ell(r[0] + .05, r[1] + .2, .2, .22); X.fillStyle = col('#e8e0c8', 0, 0); X.fill(); X.stroke(); X.font = '800 .09px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText('KÖDER', r[0] + .05, r[1] + .24); X.textAlign = 'left'; return; }
  if (t === 'sign') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(0, .15); X.lineTo(0, -.8); X.strokeStyle = col('#6a6a72', 0, 0); X.lineWidth = .04; X.stroke();
    X.beginPath(); for (let j = 0; j < 8; j++) X.lineTo(Math.cos(j * PI / 4 + PI / 8) * .3, -1.05 + Math.sin(j * PI / 4 + PI / 8) * .3); X.closePath(); X.fillStyle = '#d42a2a'; X.fill(); X.strokeStyle = '#fff'; X.lineWidth = .03; X.stroke();
    X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText('STOP', 0, -1.0); X.restore(); X.textAlign = 'left'; return; }
  return _itemW(t, hands, h, p);
};
// ---------- characters ----------
const ranger = (o) => Object.assign({ c: '#5a7a3a', hat: 'ranger', belt: '#5a3a22', shoe: '#3a2a1e', seed: 11, h: 1.8, expr: 'smile' }, o);
const islander = (o) => Object.assign({ c: '#e0604a', hat: 'bun', belt: null, shoe: '#3a2a1e', seed: 23, h: 1.68, expr: 'smile' }, o);
const kid = (o) => Object.assign({ c: '#3aa0c8', hat: 'sun', belt: null, shoe: '#e8e0d8', seed: 35, h: 1.22, expr: 'grin' }, o);
const captain = (o) => Object.assign({ c: '#2a3a6a', hat: 'captain', belt: '#c8a040', shoe: '#1a1418', seed: 45, h: 1.82, expr: 'neutral', must: '#5a3a26' }, o);
const sailor = (o) => Object.assign({ c: '#c8c0b0', hat: 'cap', belt: '#5a3a22', shoe: '#2a2228', seed: 55, h: 1.74, expr: 'smile' }, o);
const driver = (o) => Object.assign({ c: '#7a5aa8', hat: 'hair', belt: null, shoe: '#2a2228', seed: 65, h: 1.78, expr: 'neutral' }, o);

// ---------- Krabben ----------
function crab(x, z, s, o = {}) {
  setLayer(z, o.fog ?? 0); NF = .5; X.save(); X.translate(x, o.y || 0); X.rotate(o.rot || 0); X.scale(s * (o.face || 1), s); X.lineJoin = 'round'; X.lineCap = 'round';
  const c = o.c || '#d8402a', ph = o.walk ?? null, bob = ph !== null ? Math.abs(Math.sin(ph)) * .035 : 0, simple = o.simple;
  ell(0, 0, .6, .07); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) {
    const sw = ph !== null ? Math.sin(ph * 1.0 + k * 1.4 + (sd > 0 ? PI : 0)) * .07 : 0;
    const bx = sd * (.22 + k * .04), by = -.38 + k * .03 - bob, jx = sd * (.5 + k * .07) + sw, jy = -.62 + k * .09 - bob + Math.max(0, sw) * .4, fx = sd * (.6 + k * .1) + sw * 1.4, fy = -.02;
    X.beginPath(); X.moveTo(bx, by); X.lineTo(jx, jy); X.lineTo(fx, fy);
    if (!simple) { X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); }
    X.strokeStyle = col(k % 2 ? c : lighterC(c, -20), 0, 0); X.lineWidth = .06; X.stroke();
  }
  X.translate(0, -.44 - bob + (o.squash || 0));
  // eye stalks
  const er = o.expr === 'shock' ? .085 : .068;
  for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * .1, -.18); X.lineTo(sd * .14, -.4 - (o.expr === 'shock' ? .06 : 0)); X.strokeStyle = PLUM; X.lineWidth = .065; X.stroke(); X.strokeStyle = col(c, 0, 0); X.lineWidth = .035; X.stroke(); }
  // body
  ell(0, 0, .44, .27); const g = X.createLinearGradient(-.44, -.27, .44, .27); g.addColorStop(0, col(lighterC(c, 30), 0, 0)); g.addColorStop(.6, col(c, 0, 0)); g.addColorStop(1, col(lighterC(c, -55), 0, 0));
  X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = simple ? .04 : .045; X.stroke();
  if (!simple) { ell(-.16, -.1, .1, .05, -.3); X.fillStyle = 'rgba(255,220,200,.45)'; X.fill(); }
  if (o.eggs) { ell(0, .2, .3, .12); X.fillStyle = col('#6a3a24', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); for (let i = 0; i < 9; i++) { ell(-.22 + i * .055, .2 + (i % 2) * .04 - .02, .025, .025); X.fillStyle = '#c8783a'; X.fill(); } }
  // eyes
  for (const sd of [-1, 1]) { const ex = sd * .14, ey = -.42 - (o.expr === 'shock' ? .06 : 0);
    if (o.expr === 'dead') { X.beginPath(); X.moveTo(ex - .05, ey - .05); X.lineTo(ex + .05, ey + .05); X.moveTo(ex + .05, ey - .05); X.lineTo(ex - .05, ey + .05); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); continue; }
    ell(ex, ey, er, er * 1.1); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    if (blinking((o.seed || 3) + (x * 7 | 0)) && o.expr !== 'shock') { X.beginPath(); X.moveTo(ex - er, ey); X.lineTo(ex + er, ey); X.stroke(); }
    else { ell(ex + .015 + (o.look || 0) * .02, ey + .012, er * .5, er * .6); X.fillStyle = PLUM; X.fill(); } }
  // mouth
  if (!simple) { X.beginPath(); if (o.expr === 'shock') { ell(0, .03, .05, .07); X.fillStyle = '#4a1d2c'; X.fill(); }
    else if (o.expr === 'worried') { X.moveTo(-.07, .06); X.quadraticCurveTo(0, .0, .07, .06); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
    else { X.arc(0, -.02, .08, .2 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); } }
  if (o.sweat) for (let i = 0; i < 3; i++) { const u = ((T * 1.2 + i / 3) % 1); X.beginPath(); const dx = (i - 1) * .3, dy = -.3 + u * .5; X.moveTo(dx, dy - .08); X.quadraticCurveTo(dx + .05, dy, dx, dy + .03); X.quadraticCurveTo(dx - .05, dy, dx, dy - .08); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); }
  // claws
  const raise = o.claws || 0, snap = Math.abs(Math.sin(T * (o.snapF || 6) + x)) * .4;
  for (const sd of [-1, 1]) { const ax = sd * (.42 + raise * .05), ay = -.05 - raise * .45;
    X.beginPath(); X.moveTo(sd * .3, .08); X.quadraticCurveTo(sd * .5, .12 - raise * .2, ax, ay); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = col(c, 0, 0); X.lineWidth = .06; X.stroke();
    X.save(); X.translate(ax, ay - .06); X.rotate(sd * (.3 - raise * .3));
    ell(0, 0, .13, .1); X.fillStyle = col(lighterC(c, 10), 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    X.beginPath(); X.moveTo(-.02, -.08); X.quadraticCurveTo(sd * .02, -.25 - snap * .1, sd * .12, -.2 - snap * .08); X.quadraticCurveTo(sd * .06, -.12, sd * .04, -.08); X.closePath(); X.fillStyle = col(lighterC(c, 10), 0, 0); X.fill(); X.stroke();
    X.restore(); }
  if (o.hat === 'santa') { X.save(); X.translate(0, -.26); X.beginPath(); X.moveTo(-.2, 0); X.quadraticCurveTo(.05, -.45, .3, -.32); X.lineTo(.2, 0); X.closePath(); X.fillStyle = '#e02a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
    rect(-.24, -.05, .48, .08); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(.31, -.32, .06, .06); X.fill(); X.stroke(); X.restore(); }
  X.restore(); NF = 1;
}
function lighterC(c, d) { const a = hx(c); return [clamp(a[0] + d, 0, 255), clamp(a[1] + d, 0, 255), clamp(a[2] + d, 0, 255)]; }
// Schwarm: Krabben zwischen z0 und z1, laufen mit vx (m/s) über die Breite
function swarm(o) {
  const n = o.n || 60, span = (o.x1 ?? 6) - (o.x0 ?? -6), arr = [];
  for (let i = 0; i < n; i++) { const z = o.z0 + rnd(i * 3 + (o.seed || 0)) * (o.z1 - o.z0); let x = (o.x0 ?? -6) + (((rnd(i * 7 + (o.seed || 0)) * span + (o.vx || 0) * (T - (o.t0 || 0))) % span) + span) % span;
    if (o.k !== undefined && rnd(i * 13) > o.k) continue; arr.push({ x, z, i }); }
  arr.sort((a, b) => b.z - a.z);
  for (const c of arr) crab(c.x, c.z, (o.s || .45) * (.8 + rnd(c.i * 5) * .4), { walk: (o.vx ? T * 16 : T * 3) + c.i, face: (o.vx || 0) < 0 ? -1 : 1, simple: o.simple ?? true, y: o.y || 0, c: o.c, seed: c.i, hat: o.santa && rnd(c.i * 17) < .35 ? 'santa' : null, claws: o.claws ? (Math.sin(T * 5 + c.i) > .3 ? .8 : 0) : 0 });
}
function babies(z0, z1, n, k, seed = 5, vx = -.25) { const arr = [];
  for (let i = 0; i < n; i++) { if (rnd(i * 11 + seed) > k) continue; const z = z0 + rnd(i * 3 + seed) * (z1 - z0), x = -4 + ((rnd(i * 7 + seed) * 8 + vx * T) % 8 + 8) % 8; arr.push({ x, z, i }); }
  arr.sort((a, b) => b.z - a.z); for (const c of arr) crab(c.x, c.z, .13 + rnd(c.i) * .04, { walk: T * 20 + c.i, simple: true, face: vx < 0 ? -1 : 1, c: '#c8402a', seed: c.i }); }

// ---------- Ameisen, Wespe, Schildläuse ----------
function ant(x, y, z, s, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * face, s); X.lineCap = 'round'; const ph = o.walk ?? T * 18 + x * 5;
  for (let k = 0; k < 3; k++) for (const sd of [0, 1]) { const a = Math.sin(ph + k * 2 + sd * PI) * .25; X.beginPath(); X.moveTo(-.05 + k * .12, -.12); X.lineTo(-.1 + k * .14 + a * .3, -.04 + (sd ? .02 : 0)); X.lineTo(-.18 + k * .2 + a * .5, .0); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  ell(-.22, -.14, .16, .1, .2); X.fillStyle = col('#e8b020', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  ell(.05, -.14, .09, .05); X.fill(); X.stroke(); ell(.24, -.18, .1, .09); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.3, -.25); X.quadraticCurveTo(.35, -.42, .46, -.44 + Math.sin(T * 9 + x) * .03); X.moveTo(.26, -.26); X.quadraticCurveTo(.26, -.42, .36, -.48); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  ell(.29, -.2, .035, .04); X.fillStyle = '#fff'; X.fill(); ell(.3, -.2, .018, .022); X.fillStyle = PLUM; X.fill();
  if (o.angry) { X.beginPath(); X.moveTo(.24, -.26); X.lineTo(.33, -.24); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  X.restore(); }
function antTrail(y, z, x0, x1, n, s, vx, seed = 1) { for (let i = 0; i < n; i++) { const span = x1 - x0, x = x0 + ((rnd(i * 5 + seed) * span + vx * T) % span + span) % span; ant(x, y + (rnd(i * 3) - .5) * .05, z, s * (.85 + rnd(i) * .3), vx >= 0 ? 1 : -1, { angry: true }); } }
function wasp(x, y, z, s, face = 1) { setLayer(z, 0); X.save(); X.translate(x, y + Math.sin(T * 4) * .05 * s); X.scale(s * face, s); X.lineCap = 'round';
  const fl = Math.sin(T * 60) * .5 + .5;
  for (const k of [0, 1]) { X.save(); X.translate(-.02 + k * .06, -.22); X.rotate(-.7 - fl * .5 + k * .25); ell(0, -.2, .1, .24); X.fillStyle = 'rgba(220,240,255,.65)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); X.restore(); }
  ell(-.25, -.1, .2, .1, .3); X.fillStyle = col('#2a2a30', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  for (const sx of [-.32, -.2]) { X.beginPath(); X.moveTo(sx, -.2); X.lineTo(sx + .04, -.0); X.strokeStyle = '#e8c020'; X.lineWidth = .04; X.stroke(); }
  ell(.02, -.14, .1, .08); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.strokeStyle = PLUM; X.stroke();
  ell(.17, -.17, .09, .085); X.fill(); X.stroke(); ell(.2, -.19, .05, .055); X.fillStyle = col('#c83a2a', 0, 0); X.fill();
  ell(.22, -.2, .02, .02); X.fillStyle = '#fff'; X.fill();
  X.beginPath(); X.moveTo(.2, -.25); X.quadraticCurveTo(.28, -.4, .36, -.38); X.strokeStyle = PLUM; X.lineWidth = .018; X.stroke();
  for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(-.04 + k * .06, -.08); X.lineTo(-.08 + k * .08, .06); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  X.restore(); }
function scaleBug(x, y, z, s, dead = 0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s * (1 - dead * .4)); X.beginPath(); X.ellipse(0, 0, .14, .1, 0, PI, 2 * PI); X.closePath();
  X.fillStyle = col(dead ? '#8a7a6a' : '#e88a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); ell(-.04, -.06, .03, .02); X.fillStyle = 'rgba(255,240,200,.6)'; X.fill(); X.restore(); }
function honeyDrop(x, y, z, s, t0) { const u = ((T - t0) % 1.2) / 1.2; if (T < t0) return; setLayer(z, 0); X.save(); X.translate(x, y + u * .3); X.scale(s, s); X.beginPath(); X.moveTo(0, -.08); X.quadraticCurveTo(.06, 0, 0, .04); X.quadraticCurveTo(-.06, 0, 0, -.08); X.fillStyle = `rgba(255,200,60,${1 - u})`; X.fill(); X.restore(); }
function acid(x, y, z, t0, dir = 1, s = 1) { const d = T - t0; if (d < 0 || d > 2.5) return; setLayer(z, 0);
  for (let i = 0; i < 14; i++) { const dd = (d * 1.8 + rnd(i) ) % 1; const px = x + dir * dd * .9 * s, py = y - Math.sin(dd * PI) * .3 * s + (rnd(i * 3) - .5) * .12;
    ell(px, py, .035 * s, .035 * s); X.fillStyle = `rgba(200,240,60,${.9 - dd * .5})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); } }

// ---------- Welt-Elemente ----------
function jungleTree(x, z, s, v = 0) { setLayer(z); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(x - .35 * s, 0); X.quadraticCurveTo(x - .25 * s, -4 * s, x - .15 * s, -8 * s); X.lineTo(x + .15 * s, -8 * s); X.quadraticCurveTo(x + .25 * s, -4 * s, x + .4 * s, 0); X.closePath(); fillInk(col(v % 2 ? '#7a5a42' : '#6a4e3a'), 2.2, PLUM);
  for (const [bx, by] of [[-.8, -1.2], [.9, -.9]]) { X.beginPath(); X.moveTo(x + bx * .3 * s, 0); X.lineTo(x + bx * s * .7, 0); X.lineTo(x + bx * .2 * s, by * s); X.closePath(); X.fillStyle = col('#5a4232'); X.fill(); }
  const cs = ['#2f6a3a', '#3a7a44', '#26583a'];
  for (let k = 0; k < 6; k++) { ell(x + (rnd(k + v * 9) - .5) * 4 * s, -8.2 * s - rnd(k * 3 + v) * 2.6 * s, (1.6 + rnd(k * 7 + v) * 1.2) * s, (1.1 + rnd(k * 5) * .6) * s); X.fillStyle = col(cs[(k + v) % 3]); X.fill(); ink(2, PLUM); } }
function fern(x, z, s) { setLayer(z); for (let k = 0; k < 6; k++) { const a = -PI / 2 + (k - 2.5) * .35; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + Math.cos(a) * s * .6, -s * .9, x + Math.cos(a) * s * 1.3, Math.sin(a) * s * .7 - s * .2);
  X.strokeStyle = col('#3a8a4a'); lw(5); X.stroke(); } }
function burrow(x, z, w = .45) { setLayer(z, 0); ell(x, -.01, w, w * .26); X.fillStyle = col('#2a1a14'); X.fill(); X.beginPath(); X.ellipse(x, -.01, w, w * .26, 0, PI * 1.05, PI * 1.95); X.strokeStyle = col('#8a6a4a'); lw(5); X.stroke(); }
function jungle(o = {}) { sky(); ridge(3000, '#3a6a5a', -220, 160, 0.0012, 3.1, .45);
  for (let i = 0; i < 22; i++) jungleTree(-900 + i * 85 + rnd(i) * 30, 700, 9 + rnd(i * 3) * 5, i);
  lawn(400, '#3a5a3a');
  for (let i = 0; i < 16; i++) jungleTree(-80 + i * 11 + rnd(i * 2) * 4, 70, 1.5 + rnd(i * 5) * .7, i + 3);
  lawn(60, '#5a4a32');
  for (let i = 0; i < 12; i++) jungleTree(-26 + i * 4.6 + rnd(i * 4) * 2, 22, .9 + rnd(i * 6) * .3, i + 7);
  lawn(20, '#6a5236', -80, 80);
  for (let i = 0; i < 18; i++) fern(-12 + rnd(i * 3) * 24, 10 + rnd(i * 5) * 6, .8 + rnd(i) * .5);
  if (!o.road) { lawn(9, '#6e5638', -60, 60); leafLitter(8, -10, 10, 3); }
}
function leafLitter(z0, x0, x1, seed) { for (const z of [z0, z0 - 2, z0 - 4, z0 - 6, z0 - 8, z0 - 10]) { setLayer(z, 0); for (let i = 0; i < 30; i++) { const xx = x0 + rnd(i * 9 + z + seed) * (x1 - x0); ell(xx, -.02, .12, .035, rnd(i) * 2); X.fillStyle = col(['#8a6a3a', '#a07a3a', '#6a5a2a'][i % 3]); X.fill(); } } }
function road(o = {}) { jungle({ road: true });
  lawn(9, '#6e5638', -60, 60);
  lawn(6, '#4a4a52', -60, 60);                     // Asphalt
  setLayer(3.5, 0); for (let x = -30; x < 30; x += 2) { rect(x, -.02, 1.0, .03); X.fillStyle = col('#f2f0e0'); X.fill(); }
  lawn(1.0, '#6e5638', -60, 60); leafLitter(.5, -6, 6, 9);
}
function barrierBar(x0, x1, z, k = 1, txt = 'STRASSE GESPERRT') { setLayer(z, 0);
  for (const px of [x0, x1]) { rect(px - .06, -1.1, .12, 1.1); fillInk(col('#e8e8ec'), 2.4, PLUM); }
  const L = x1 - x0; X.save(); X.translate(x0, -1.0); X.rotate(-(1 - k) * 1.3);
  rect(0, -.09, L, .18); X.fillStyle = '#f4f4f4'; X.fill(); ink(2.4, PLUM);
  X.save(); X.beginPath(); X.rect(0, -.09, L, .18); X.clip(); for (let s = 0; s < L; s += .4) { X.beginPath(); X.moveTo(s, .09); X.lineTo(s + .2, -.09); X.lineTo(s + .4, -.09); X.lineTo(s + .2, .09); X.closePath(); X.fillStyle = '#d42a2a'; X.fill(); } X.restore(); X.restore();
  if (txt && k > .9) { rect((x0 + x1) / 2 - 1.0, -1.75, 2.0, .5); fillInk('#fff3c0', 2.4, PLUM); X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#c8282e'; X.fillText(txt, (x0 + x1) / 2, -1.43); X.textAlign = 'left'; }
}
function car(x, z, s, c = '#3a8ad0', face = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * face, s); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-1.9, -.35); X.lineTo(-1.9, -.95); X.lineTo(-1.0, -1.05); X.lineTo(-.55, -1.6); X.lineTo(.8, -1.6); X.lineTo(1.35, -1.05); X.lineTo(1.9, -.95); X.lineTo(1.9, -.35); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  for (const [a, b] of [[-.85, .05], [.15, 1.15]]) { X.beginPath(); X.moveTo(a + .05, -1.1); X.lineTo(a + .3, -1.5); X.lineTo(b - .1, -1.5); X.lineTo(b + .15, -1.1); X.closePath(); X.fillStyle = '#bfe0f4'; X.fill(); X.stroke(); }
  for (const wx of [-1.2, 1.2]) { ell(wx, -.35, .34, .34); X.fillStyle = '#2a2a30'; X.fill(); X.stroke(); ell(wx, -.35, .14, .14); X.fillStyle = '#c8c8d0'; X.fill(); }
  ell(1.82, -.8, .08, .1); X.fillStyle = '#fff6b0'; X.fill(); X.restore(); }
function crabBridge(z, k = 1) { if (k <= 0) return; setLayer(z, 0); const h = 3.2, x0 = -2.6, x1 = 2.6;
  for (const px of [x0, x1]) { rect(px - .2, -h, .4, h); fillInk(col('#8a8a92'), 2.4, PLUM); X.beginPath(); for (let y = -h; y < 0; y += .4) { X.moveTo(px - .2, y); X.lineTo(px + .2, y + .4); } X.strokeStyle = col('#5a5a62'); lw(2); X.stroke(); }
  X.save(); X.beginPath(); X.rect(x0 - .3, -h - 1, (x1 - x0 + .6) * k, 2); X.clip();
  X.beginPath(); X.moveTo(x0 - .2, -h); X.quadraticCurveTo(0, -h - .7, x1 + .2, -h); X.lineTo(x1 + .2, -h + .3); X.quadraticCurveTo(0, -h - .4, x0 - .2, -h + .3); X.closePath(); X.fillStyle = col('#9aa0a8'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); for (let x = x0; x < x1; x += .25) { const yy = -h + .3 - .7 * (1 - Math.pow(x / (x1 + .2), 2)) * .9; X.moveTo(x, yy - .3); X.lineTo(x, yy - .9); } X.strokeStyle = col('#5a6068'); lw(2); X.stroke();
  X.restore(); }
function bridgeTop(x) { return -3.2 - .7 * (1 - Math.pow(x / 2.8, 2)) + .02; }
function sea(o = {}) { sky(); lawn(3000, '#2a5aa0'); if (o.island !== false) islandSil(o.ix ?? 120, o.iz ?? 900, o.is ?? 1);
  lawn(400, '#2f6aaa'); waveLines(300, 60, 2); lawn(60, '#3a78b4'); waveLines(40, 30, 3); lawn(14, '#4a88c0', -80, 80); waveLines(10, 12, 4); }
function waveLines(z, n, seed) { setLayer(z, 0); for (let i = 0; i < n; i++) { const x = (rnd(i * 3 + seed) - .5) * z * 1.6 + Math.sin(T * .8 + i) * z * .01; X.beginPath(); X.moveTo(x - z * .02, -.0); X.quadraticCurveTo(x, -z * .006 - .02, x + z * .02, 0); X.strokeStyle = 'rgba(235,245,255,.7)'; lw(3); X.stroke(); } }
function islandSil(x, z, s) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-170, 0); X.lineTo(-150, -40); X.quadraticCurveTo(-90, -62, 0, -66); X.quadraticCurveTo(90, -62, 150, -42); X.lineTo(175, 0); X.closePath(); fillInk(col('#3a7a4a'), 2.4, PLUM);
  X.beginPath(); X.moveTo(-170, 0); X.lineTo(-150, -40); X.lineTo(150, -42); X.lineTo(175, 0); X.closePath(); X.fillStyle = col('#8a8a7a'); X.fill();
  for (let i = 0; i < 26; i++) { ell(-140 + i * 11, -52 - rnd(i) * 12, 9, 7); X.fillStyle = col(i % 2 ? '#2f6a3a' : '#3a7a44'); X.fill(); }
  X.restore(); }
function ship(x, z, s, face = 1) { setLayer(z, 0); X.save(); X.translate(x, Math.sin(T * 1.6) * .03 * s); X.rotate(Math.sin(T * 1.3) * .02); X.scale(s * face, s); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-3, -1.2); X.lineTo(3.2, -1.3); X.lineTo(2.6, 0); X.lineTo(-2.5, 0); X.closePath(); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  rect(-3.1, -1.9, 1.2, .7); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { rect(-1.4 + i * 1.0, -.85, .3, .3); X.fillStyle = '#2a1a14'; X.fill(); }
  X.beginPath(); X.moveTo(-3, -.6); X.lineTo(2.9, -.66); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .08; X.stroke();
  for (const [mx, mh] of [[-1.4, 4.2], [.6, 5.0], [2.2, 3.6]]) { rect(mx - .07, -1.2 - mh, .14, mh); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.stroke();
    for (const [sy, sw] of [[.25, 1.0], [.58, .8]]) { const yy = -1.2 - mh * (1 - sy) , bw = sw * mh * .4; X.beginPath(); X.moveTo(mx - bw, yy - mh * .28); X.quadraticCurveTo(mx + Math.sin(T * 2) * .05 + .25, yy - mh * .14, mx - bw, yy); X.lineTo(mx + bw, yy); X.quadraticCurveTo(mx + .25 + bw, yy - mh * .14, mx + bw, yy - mh * .28); X.closePath(); X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.lineWidth = .04; X.stroke(); } }
  X.beginPath(); X.moveTo(.6, -6.2); X.lineTo(1.4, -6.0 + Math.sin(T * 6) * .05); X.lineTo(.6, -5.8); X.closePath(); X.fillStyle = '#d42a2a'; X.fill(); X.stroke();
  X.restore(); }
function beach(o = {}) { sky(); lawn(3000, '#2a5aa0'); lawn(300, '#2f6aaa'); waveLines(200, 40, 2);
  const zw = o.zw ?? 6; lawn(40, '#3a78b4'); waveLines(30, 30, 3);
  // Brandung / Schaumlinie
  lawn(zw + 2, '#4a8cc4', -60, 60); setLayer(zw + .02, 0); X.beginPath(); X.moveTo(-60, 0); for (let x = -60; x <= 60; x += .5) X.lineTo(x, -.06 - Math.abs(Math.sin(x * .9 + T * 2)) * .08); X.lineTo(60, .2); X.lineTo(-60, .2); X.closePath(); X.fillStyle = 'rgba(240,248,255,.9)'; X.fill();
  lawn(zw, o.night ? '#b8a880' : '#e2cc98', -60, 60);
  lawn(Math.min(zw - .5, 3), o.rocks ? '#6a6460' : '#d8c08a', -60, 60);
  if (o.rocks) { for (let i = 0; i < 14; i++) { const rx = -7 + i * 1.1 + rnd(i) * .5, rz = 2 + rnd(i * 3) * .8; setLayer(rz, 0); ell(rx, -.15, .5 + rnd(i * 5) * .3, .35); fillInk(col(['#7a726a', '#6a625a', '#857c72'][i % 3]), 2, PLUM); }
    lawn(1.2, '#d8c08a', -60, 60); }
  for (const [bx, bz] of (o.burrows || [])) burrow(bx, bz, .4);
  for (const [px, pz, ps] of [[-3.4, 9, 1.1], [3.6, 7, 1.0], [-5.5, 14, 1.2], [6, 16, 1.3], [-2.6, 22, 1.0]]) palm(px, pz, ps);
}
function palm(x, z, s) { setLayer(z); X.lineCap = 'round'; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + .6 * s, -3 * s, x + .3 * s, -6 * s); X.strokeStyle = PLUM; lw(16); X.stroke(); X.strokeStyle = col('#8a6a4a'); lw(11); X.stroke();
  const tx = x + .3 * s, ty = -6 * s; for (let k = 0; k < 7; k++) { const a = -PI + k * PI / 6 + Math.sin(T * 1.5 + k) * .05, ex = tx + Math.cos(a) * 2.2 * s, ey = ty + Math.sin(a) * 1.0 * s + 1.0 * s * Math.abs(Math.cos(a));
    X.beginPath(); X.moveTo(tx, ty); X.quadraticCurveTo((tx + ex) / 2, ty - .9 * s, ex, ey); X.quadraticCurveTo((tx + ex) / 2, ty - .3 * s, tx, ty); X.fillStyle = col(k % 2 ? '#2f7a3a' : '#3a8a44'); X.fill(); ink(2, PLUM); }
  for (const d of [-.2, .2]) { ell(tx + d * s, ty + .25 * s, .2 * s, .2 * s); X.fillStyle = col('#6a4a2a'); X.fill(); ink(1.6, PLUM); } }
function halfMoon(a = 1, big = 0) { // überdeckt die rechte Hälfte des Engine-Vollmonds (abnehmender Halbmond)
  if (NIGHT < .2) return; X.setTransform(1, 0, 0, 1, 0, 0); X.translate(W / 2, H / 2); X.rotate(cam.roll * PI / 180); X.translate(-W / 2, -H / 2 + cam.hy);
  const mx = W * .74, my = H / 2 - 900, M = X.getTransform(), sp = M.transformPoint(new DOMPoint(mx + 130, my)); const d = X.getImageData(clamp(sp.x | 0, 0, W - 1), clamp(sp.y | 0, 0, H - 1), 1, 1).data;
  X.beginPath(); X.arc(mx, my, 64, -PI / 2, PI / 2); X.closePath(); X.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; X.fill();
}
function bigMoon(cx, cy, r, k = 1) { if (k <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.translate(cx, cy); X.scale(k, k);
  const g = X.createRadialGradient(0, 0, r * .5, 0, 0, r * 2); g.addColorStop(0, 'rgba(230,235,255,.5)'); g.addColorStop(1, 'rgba(230,235,255,0)'); X.fillStyle = g; X.fillRect(-r * 2, -r * 2, r * 4, r * 4);
  X.beginPath(); X.arc(0, 0, r, PI / 2, PI * 1.5); X.closePath(); X.fillStyle = '#f8f2da'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 8; X.stroke();
  X.beginPath(); X.arc(0, 0, r, PI / 2, PI * 1.5); X.closePath(); X.save(); X.clip(); for (const [qx, qy, qr] of [[-.4, -.3, .14], [-.6, .25, .1], [-.2, .45, .12]]) { X.beginPath(); X.arc(qx * r, qy * r, qr * r, 0, 2 * PI); X.fillStyle = '#e2dcc0'; X.fill(); } X.restore();
  // Gesicht
  X.fillStyle = PLUM; X.beginPath(); X.arc(-r * .35, -r * .12, r * .07, 0, 2 * PI); X.fill(); X.beginPath(); X.arc(-r * .3, r * .22, r * .16, .1 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = 7; X.stroke();
  X.restore(); }
function house(o = {}) { jungle({ road: true }); lawn(9, '#5a9a4a', -60, 60);
  setLayer(3.2, 0); rect(-4, -3.0, 8, 3.0); fillInk(col('#f2dca0'), 2.6, PLUM);
  X.beginPath(); X.moveTo(-4.6, -3.0); X.lineTo(0, -5.0); X.lineTo(4.6, -3.0); X.closePath(); fillInk(col('#c8543a'), 2.6, PLUM);
  rect(-.2, -2.1, 1.3, 2.1); X.fillStyle = col('#3a2a24'); X.fill(); ink(2.4, PLUM); // offene Tür
  X.save(); X.translate(1.1, 0); X.transform(1, -.25, 0, 1, 0, 0); rect(0, -2.1, .45, 2.1); X.fillStyle = col('#4a8ac0'); X.fill(); ink(2.2, PLUM); X.restore();
  for (const wx of [-2.6, 2.6]) { rect(wx - .55, -2.3, 1.1, .9); X.fillStyle = col('#bfe0f4'); X.fill(); ink(2.2, PLUM); X.beginPath(); X.moveTo(wx, -2.3); X.lineTo(wx, -1.4); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke(); }
  lawn(3.0, '#5a9a4a', -60, 60);
  for (let i = 0; i < 10; i++) { setLayer(2.5 - rnd(i) * 1.5, 0); const fx = -4 + rnd(i * 3) * 8; X.beginPath(); X.moveTo(fx, 0); X.lineTo(fx, -.45); X.strokeStyle = col('#2a6a2a'); lw(3); X.stroke(); ell(fx, -.5, .12, .12); X.fillStyle = ['#ff6a9a', '#ffd24a', '#ff8a3a'][i % 3]; X.fill(); }
}
function macro(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, col(o.dark ? '#1e3a2a' : '#4a8a5a', 0, 0)); g.addColorStop(1, col(o.dark ? '#2a2a1a' : '#8ab05a', 0, 0)); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { const bx = rnd(i * 3) * W, by = rnd(i * 5) * H * .8, r = 40 + rnd(i * 7) * 90; X.beginPath(); X.arc(bx, by, r, 0, 2 * PI); X.fillStyle = `rgba(255,255,220,${.05 + rnd(i) * .08})`; X.fill(); }
  // großes Blatt hinten
  setLayer(4, 0); X.beginPath(); X.moveTo(-3, -4.5); X.quadraticCurveTo(0, -7.5, 3.5, -5); X.quadraticCurveTo(0, -3, -3, -4.5); X.fillStyle = col('#3a8a4a', 0, 0); X.fill(); ink(2.4, PLUM);
  // Ast
  branch(-2.35, -2.0);
}
function branch(z, y) { setLayer(z, 0); X.beginPath(); X.moveTo(-6, y + .25); X.quadraticCurveTo(0, y - .15, 6, y + .1); X.lineTo(6, y + .45); X.quadraticCurveTo(0, y + .2, -6, y + .6); X.closePath();
  const g = X.createLinearGradient(0, y - .2, 0, y + .5); g.addColorStop(0, col('#9a7048', 0, 0)); g.addColorStop(1, col('#5a3a22', 0, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 4 / S; X.stroke(); }
function branchY(x, y) { return y + .02 - x * .012; }
function rain(a = 1, n = 160) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.strokeStyle = `rgba(200,220,255,${.55 * a})`; X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < n; i++) { const x = (rnd(i * 3) * (W + 200) - T * 120) % (W + 200), y = (rnd(i * 7) * H + T * (1400 + rnd(i) * 500)) % H; const xx = x < 0 ? x + W + 200 : x; X.moveTo(xx, y); X.lineTo(xx - 12, y + 60); } X.stroke();
  X.fillStyle = `rgba(40,50,80,${.18 * a})`; X.fillRect(0, 0, W, H); }
function sunGlare(a) { if (a <= 0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(W * .8, H * .12, 20, W * .8, H * .12, H * .7);
  g.addColorStop(0, `rgba(255,240,180,${.9 * a})`); g.addColorStop(.2, `rgba(255,200,110,${.45 * a})`); g.addColorStop(1, 'rgba(255,160,80,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
  X.save(); X.translate(W * .8, H * .12); X.rotate(T * .3); X.strokeStyle = `rgba(255,235,150,${.8 * a})`; X.lineWidth = 10; X.beginPath(); for (let i = 0; i < 12; i++) { const an = i * PI / 6; X.moveTo(Math.cos(an) * 110, Math.sin(an) * 110); X.lineTo(Math.cos(an) * 170, Math.sin(an) * 170); } X.stroke();
  X.beginPath(); X.arc(0, 0, 90, 0, 2 * PI); X.fillStyle = `rgba(255,236,140,${a})`; X.fill(); X.restore(); }
function counter(x, y, z, t0, t1, to, txt) { if (T < t0) return; const u = sst((T - t0) / (t1 - t0)), v = Math.round(to * u); label(x, y, z, t0, v.toLocaleString('de-DE') + txt, .5, '#ffe14d'); }
function eggCloud(x, y, z, t0, s = 1) { const d = T - t0; if (d < 0 || d > 3) return; setLayer(z, 0);
  for (let i = 0; i < 40; i++) { const a = rnd(i) * PI * 2, r = (.2 + d * (.5 + rnd(i * 3))) * s; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .5 - d * .1;
    ell(px, py, .03 * s, .03 * s); X.fillStyle = `rgba(230,140,70,${Math.max(0, 1 - d / 3)})`; X.fill(); } }
function fish(x, z, s, t0) { const d = T - t0; if (d < 0 || d > 1.4) return; setLayer(z, 0); const y = -Math.sin(clamp(d / 1.2, 0, 1) * PI) * 1.2 + .2;
  X.save(); X.translate(x + d * .6, y); X.rotate(-Math.cos(clamp(d / 1.2, 0, 1) * PI) * .6); X.scale(s, s);
  X.beginPath(); X.moveTo(-.5, 0); X.quadraticCurveTo(0, -.35, .5, 0); X.quadraticCurveTo(0, .35, -.5, 0); X.fillStyle = col('#5aa0c8', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(-.45, 0); X.lineTo(-.75, -.22); X.lineTo(-.75, .22); X.closePath(); X.fill(); X.stroke();
  ell(.28, -.06, .06, .06); X.fillStyle = '#fff'; X.fill(); X.stroke(); ell(.3, -.06, .03, .03); X.fillStyle = PLUM; X.fill();
  X.beginPath(); X.arc(.42, .06, .1, -.3, 1.2 * PI * .5); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }
function splash(x, z, t0, s = 1) { const u = (T - t0) / .6; if (u < 0 || u > 1) return; setLayer(z, 0); for (let i = 0; i < 9; i++) { const a = PI + i / 8 * PI, r = s * (.3 + u * .8); ell(x + Math.cos(a) * r, Math.sin(a) * r * 1.2 - u * .2, .06 * s, .06 * s); X.fillStyle = `rgba(220,240,255,${1 - u})`; X.fill(); } }
function ruler(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); rect(-1.2, -.2, 2.4, .4); X.fillStyle = '#f4dc6a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.beginPath(); for (let i = 0; i <= 24; i++) { X.moveTo(-1.1 + i * .0917, -.2); X.lineTo(-1.1 + i * .0917, -.2 + (i % 5 === 0 ? .18 : .09)); } X.lineWidth = .015; X.stroke(); X.restore(); }
function calendar(x, y, z, s, k, txt) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k); rect(-.5, -.55, 1, 1.1); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(-.5, -.55, 1, .3); X.fillStyle = '#d42a2a'; X.fill(); X.stroke(); X.font = '800 .17px Poppins'; X.textAlign = 'center'; X.fillStyle = '#fff'; X.fillText('TERMIN', 0, -.35);
  X.font = '800 .3px Poppins'; X.fillStyle = PLUM; X.fillText(txt, 0, .25); X.restore(); X.textAlign = 'left'; }

function farWorld(o = {}) { if (o.sea) return sea(o); if (o.beach) return beach(o); if (o.road) return road(o); if (o.house) return house(o); if (o.macro) return macro(o); return jungle(o); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bna = B('name'), bfo = B('forest'), bra = B('rain'), bmo = B('moon'), beg = B('eggs'), bba = B('babies'), ban = B('ants'), bwa = B('wasp'), bpa = B('payoff');
  const tInsel = w('Insel'), tOzean = w('Ozean'), tStr = w('Straßen'), tGes = w('gesperrt'), tFuer = w('Für'), tHundert = w('hundert'), tMio = w('Millionen'), tRote = w('rote'),
    tSie = w('Sie', bna.s), tWI = w('Weihnachtsinsel'), tWeil = w('weil'), tKap = w('Kapitän'), tWTag = w('Weihnachtstag'), t1643 = w('1643'), tAn = w('an', bna.s + 3), tVorbei = w('vorbeisegelte'),
    tDas = w('Das', bfo.s), tRegenw = w('Regenwald'), tIn = w('In', bfo.s), tSonne = w('Sonne'), tAus = w('austrocknen'),
    tDoch = w('Doch'), tRegen = w('Regen'), tLaufen = w('laufen', bra.s), tLos = w('los'), tMeer = w('Meer', bra.s), tUeber = w('Über'), tGaerten = w('Gärten'), tSogar = w('sogar'), tHaeuser = w('Häuser'), tDie = w('Die', bra.s + 4), tBaut = w('baut'), tBruecken = w('Brücken'),
    tWeisst = w('Weißt'), tEilig = w('eilig'), tDer = w('Der', bmo.s), tMond = w('Mond', bmo.s), tTermin = w('Termin'), tDieE = w('Die', bmo.s + 2.5), tEier = w('Eier', bmo.s), tSonnenauf = w('Sonnenaufgang'), tMeer2 = w('Meer', bmo.s + 3), tBei = w('bei', bmo.s), tAbn = w('abnehmendem'), tFlut = w('Flut'), tAblauf = w('ablaufender'),
    tJedes = w('Jedes', beg.s), tWeib = w('Weibchen'), tHT = w('hunderttausend'), tRund = w('Rund'), tWochen = w('Wochen'), tHoehle = w('Höhle'), tDann = w('dann', beg.s), tSchuett = w('schüttelt'), tWellen = w('Wellen'),
    tEinen = w('Einen'), tWinzig = w('winzige'), tFuenf = w('fünf'), tMilli = w('Millimeter', bba.s), tMeist = w('Meist'), tKeine = w('keine'), tAber = w('Aber'), tJahrz = w('Jahrzehnt'), tStrand = w('Strand', bba.s + 5), tRot = w('rot'),
    tDannA = w('Dann', ban.s), tFeind = w('Feind'), tGelbe = w('Gelbe'), tSpinner = w('Spinnerameisen'), tIhre = w('Ihre'), tSaeure = w('Säure'), tMioA = w('Millionen', ban.s), tGetoet = w('getötet'),
    tRettung = w('Rettung'), tGift = w('Giftköder'), tEine = w('eine', bwa.s), tWespe = w('Wespe'), tMalay = w('Malaysia'), tSieW = w('Sie', bwa.s), tSchild = w('Schildläuse'), tZucker = w('Zuckersaft'), tAmeisen = w('Ameisen', bwa.s), tHeute = w('Heute'), tMioW = w('Millionen', bwa.s),
    tDerK = w('Der', bpa.s), tWeihn = w('Weihnachten', bpa.s), tVorbei2 = w('vorbei', bpa.s), tFuerK = w('Für', bpa.s), tHaelt = w('hält'), tGanze = w('ganze', bpa.s), tInsel2 = w('Insel', bpa.s), tAnEnd = w('an', bpa.s + 3);
  window.TT = { tGes, tMio, tWI, t1643, tHaeuser, tBruecken, tMond, tHT, tRot, tSpinner, tGetoet, tWespe, tMioW, tInsel2 };
  KICKS = [{ t: tInsel, a: 6 }, { t: tStr, a: 7 }, { t: tGes, a: 11 }, { t: tHundert, a: 8 }, { t: tMio, a: 12 }, { t: tRote, a: 8 }, { t: tWI, a: 9 }, { t: tKap, a: 6 }, { t: t1643, a: 9 }, { t: tVorbei, a: 7 },
    { t: tRegenw, a: 6 }, { t: tSonne, a: 6 }, { t: tAus, a: 8 }, { t: tRegen, a: 9 }, { t: tLos, a: 9 }, { t: tMeer, a: 7 }, { t: tGaerten, a: 6 }, { t: tHaeuser, a: 10 }, { t: tBruecken, a: 9 },
    { t: tEilig, a: 7 }, { t: tMond, a: 9 }, { t: tTermin, a: 8 }, { t: tSonnenauf, a: 7 }, { t: tAbn, a: 6 }, { t: tFlut, a: 7 }, { t: tHT, a: 10 }, { t: tWochen, a: 6 }, { t: tHoehle, a: 6 }, { t: tWellen, a: 8 },
    { t: tWinzig, a: 7 }, { t: tFuenf, a: 6 }, { t: tKeine, a: 9 }, { t: tJahrz, a: 6 }, { t: tRot, a: 12 }, { t: tFeind, a: 11 }, { t: tSpinner, a: 10 }, { t: tSaeure, a: 8 }, { t: tGetoet, a: 12 },
    { t: tRettung, a: 7 }, { t: tGift, a: 7 }, { t: tWespe, a: 9 }, { t: tMalay, a: 6 }, { t: tSchild, a: 7 }, { t: tAmeisen, a: 7 }, { t: tHeute, a: 8 }, { t: tMioW, a: 12 },
    { t: tWeihn, a: 7 }, { t: tVorbei2, a: 8 }, { t: tHaelt, a: 9 }, { t: tGanze, a: 9 }, { t: tInsel2, a: 13 }];
  TREMORS = [{ a: tMio - .1, b: tMio + .9, amp: 2.0 }, { a: tLaufen - .1, b: tLaufen + 1.0, amp: 1.4 }, { a: tRot - .1, b: tRot + .9, amp: 1.8 }, { a: tFeind - .1, b: tSpinner + .8, amp: 2.0 }, { a: tGetoet - .1, b: tGetoet + .7, amp: 2.0 }, { a: tMioW - .1, b: tMioW + .9, amp: 1.8 }, { a: tInsel2 - .1, b: tInsel2 + 1.0, amp: 2.2 }];
  DANGER = [tFeind, tSpinner, tGetoet];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), a = a > -10.3 ? a - .4 : a, t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .12 }), JUNG = () => ({ gold: .25 }), HOT = () => ({ gold: .75 }), RAINL = () => ({ night: .4, gold: 0 }), NIGHTL = () => ({ night: .8, gold: .05 }), DAWN = () => ({ night: .45, gold: .55 }), SEA = () => ({ gold: .3 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const hero = (x, o = {}) => crab(x, o.z ?? -2.4, o.s ?? 1.05, Object.assign({ seed: 7, face: 1 }, o));
  SHOTS = [
    // H1 Straße wird gesperrt
    { s: 0, e: tFuer - .05, light: DAY, cam: C(0, tFuer, -9.8, -9.2, -2), fx: () => {},
      draw: t => { bgPass({ road: true }); barrierBar(-1.9, 1.9, -1.6, sst((t - tGes + .6) / .6));
        person(ranger({ x: -1.3, z: -2.6, face: 1, pose: t > tGes ? 'point' : 'wave', expr: 'neutral' })); car(2.6, -.4, .8, '#e0a030', -1);
        L1(tInsel - .1, 'INDISCHER OZEAN', .5); L2(t, tGes, 'STRASSE GESPERRT!', .5, '#ff8a6a'); } },
    // H2 100 Mio. Krabben
    { s: tFuer - .05, e: tSie - .05, light: DAY, cam: C(tFuer, tSie, -10.4, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ road: true }); swarm({ z0: 6, z1: -1.4, n: 120, seed: 3, vx: -1.0, s: .42, k: clamp((t - tFuer + .3) / 1.2, 0, 1) });
        hero(.35, { walk: t * 12, claws: t > tMio ? .9 : 0, expr: 'smile' }); person(driver({ x: -1.35, z: -2.75, face: 1, pose: t > tMio ? 'shock' : 'idle', expr: t > tMio ? 'shock' : 'neutral' }));
        L1(tFuer, 'FÜR ÜBER', .5); L2(t, tHundert, '100 MILLIONEN KRABBEN!', .44, '#ff8a6a'); } },
    // N1 Weihnachtsinsel
    { s: tSie - .05, e: tWeil - .05, light: SEA, cam: C(tSie, tWeil, -10.2, -9.6, -2), fx: () => { sparkle(0, -3.4, -2.2, tWI, .5, 8); },
      draw: t => { bgPass({ sea: true, ix: 0, iz: 700, is: 1.2 }); person(islander({ x: -1.3, z: -2.6, face: 1, pose: 'wave', expr: 'grin' })); hero(.5, { expr: 'smile', claws: .9, z: -2.45 });
        L1(tSie, 'SIE HEISST', .5); L2(t, tWI, 'WEIHNACHTSINSEL', .54, '#7aff8a'); } },
    // N2 Kapitän 1643
    { s: tWeil - .05, e: tAn - .05, light: SEA, cam: C(tWeil, tAn, -9.9, -9.3, 2), fx: () => { if (t1643) sparkle(.0, -3.5, -2.2, t1643, .4, 6); },
      draw: t => { bgPass({ sea: true, ix: 180, iz: 900, is: 1 }); setLayer(-1.6, 0);
        ship(-.6, -1.7, .55, 1); person(captain({ x: -.9, z: -2.55, y: -.72, face: 1, pose: 'hold', item: 'scope', expr: 'neutral' })); person(sailor({ x: .75, z: -2.5, y: -.72, face: -1, pose: 'wave', expr: 'grin' }));
        setLayer(-2.6, 0); rect(-3, -.62, 6, .14); X.fillStyle = col('#6a4428', 0, 0); X.fill(); ink(2.4, PLUM); rect(-3, -.48, 6, 2); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); ink(2.4, PLUM);
        L1(tWeil, 'ENGLISCHER KAPITÄN', .46); L2(t, tWTag, 'WEIHNACHTEN 1643', .5); } },
    // N3 ... segelte vorbei
    { s: tAn - .05, e: bfo.s, light: SEA, cam: C(tAn, bfo.s, -10.2, -9.6, -2), fx: () => qmarks(.5, -2.5, -2.3, tVorbei + .2, 2, .2),
      draw: t => { bgPass({ beach: true, zw: 2.5 }); ship(-6 + (t - tAn) * 3, 60, 2.4, 1);
        hero(.45, { expr: 'worried', look: -1 }); crab(-.9, -2.2, .7, { expr: 'neutral', seed: 9, face: -1 });
        L1(tAn, 'UND SEGELTE…', .5); L2(t, tVorbei, 'EINFACH VORBEI!', .52); } },
    // F1 Regenwald
    { s: bfo.s, e: tIn - .05, light: JUNG, cam: C(bfo.s, tIn, -10.4, -9.4, 2), fx: () => {},
      draw: t => { bgPass({}); for (const [bx, bz] of [[-1.2, 2], [1.4, 3], [.2, 5], [-2.2, 4]]) { burrow(bx, bz, .45); crab(bx, bz + .05, .4, { y: .25 - .25 * sst((t - bfo.s - .3 - bx * .1) / .6), simple: true, seed: bx * 5 | 0 }); }
        burrow(.4, -2.3, .7); hero(.4, { y: .35 - .35 * sst((t - tRegenw + .6) / .5), expr: 'smile', z: -2.32 }); person(ranger({ x: -1.35, z: -2.7, face: 1, pose: 'point', expr: 'smile' }));
        L1(tDas, 'DAS GANZE JAHR', .5); L2(t, tRegenw - .2, 'VERSTECKT IM REGENWALD', .42, '#7aff8a'); } },
    // F2 Sonne trocknet aus
    { s: tIn - .05, e: tDoch - .05, light: HOT, cam: C(tIn, tDoch, -9.8, -9.2, -2), fx: () => sunGlare(clamp((T - tIn) / .6, 0, 1)),
      draw: t => { bgPass({}); burrow(-.5, -2.2, .7); const hide = sst((t - tAus - .2) / .5);
        hero(.4, { expr: t > tAus - .2 ? 'shock' : 'worried', sweat: true, x: 0 }); crab(-.5, -2.25, .8, { y: .7 * hide, expr: 'worried', seed: 5, sweat: true });
        L1(tIn, 'IN DER SONNE…', .5); L2(t, tAus, 'AUSGETROCKNET!', .54, '#ff8a6a'); } },
    // R1 erster großer Regen
    { s: tDoch - .05, e: tLaufen - .05, light: RAINL, cam: C(tDoch, tLaufen, -10.2, -9.4, 2), fx: () => rain(clamp((T - tRegen + .8) / .6, 0, 1)),
      draw: t => { bgPass({}); hero(.45, { expr: t > tRegen ? 'smile' : 'worried', claws: t > tRegen ? .9 : 0, z: -2.35 }); person(ranger({ x: -1.35, z: -2.7, face: 1, pose: 'hold', item: 'umbrella', expr: 'grin' }));
        L1(tDoch, 'DER ERSTE GROSSE', .48); L2(t, tRegen, 'REGEN!', .7, '#8ad8ff'); } },
    // R2 los zum Meer
    { s: tLaufen - .05, e: tUeber - .05, light: RAINL, cam: C(tLaufen, tUeber, -10.6, -9.6, -2), fx: () => rain(.7),
      draw: t => { bgPass({}); swarm({ z0: 7, z1: -1.6, n: 110, seed: 7, vx: -1.3, s: .42 }); hero(.55 - (t - tLaufen) * .25, { walk: t * 16, face: -1, expr: 'grin', z: -2.35 });
        L1(tLaufen, 'SIE LAUFEN LOS…', .48); L2(t, tMeer - .15, 'ZUM MEER!', .62, '#8ad8ff'); } },
    // R3 über Straßen, durch Gärten
    { s: tUeber - .05, e: tSogar - .05, light: RAINL, cam: C(tUeber, tSogar, -10.0, -9.4, 2), fx: () => rain(.5),
      draw: t => { bgPass({ road: true }); car(-.2, 2.2, .85, '#3a8ad0', 1); swarm({ z0: 5.5, z1: -1.6, n: 90, seed: 11, vx: -1.1, s: .42 });
        person(islander({ x: 1.35, z: -2.65, face: -1, pose: t > tGaerten ? 'shock' : 'point', expr: t > tGaerten ? 'shock' : 'smile' }));
        L1(tUeber, 'ÜBER STRASSEN,', .5); L2(t, tGaerten - .1, 'DURCH GÄRTEN,', .54); } },
    // R4 sogar durch Häuser
    { s: tSogar - .05, e: tDie - .05, light: RAINL, cam: C(tSogar, tDie, -10.0, -9.3, -2), fx: () => rain(.4),
      draw: t => { bgPass({ house: true }); swarm({ z0: 3.1, z1: 3.05, n: 16, seed: 13, vx: -.9, x0: -.2, x1: 1.0, s: .4 }); swarm({ z0: 2.6, z1: -1.4, n: 40, seed: 17, vx: -.9, s: .42 });
        person(islander({ x: -1.35, z: -2.65, face: 1, pose: 'hold', item: 'broom', expr: 'shock' }));
        L1(tSogar, 'SOGAR', .5); L2(t, tHaeuser - .1, 'DURCH HÄUSER!', .58, '#ff8a6a'); } },
    // R5 Krabbenbrücken
    { s: tDie - .05, e: bmo.s, light: DAY, cam: C(tDie, bmo.s, -10.6, -9.6, 2), fx: () => sparkle(0, -4.0, 1.5, tBruecken, 1.0, 8),
      draw: t => { bgPass({ road: true }); crabBridge(2.6, sst((t - tBaut + .4) / .8));
        if (t > tBaut + .3) for (let i = 0; i < 9; i++) { const x = 2.4 - (((t - tBaut) * .8 + i * .55) % 5.0); crab(x, 2.55, .3, { y: bridgeTop(x), walk: t * 16 + i, face: -1, simple: true, seed: i }); }
        barrierBar(-1.9, 1.9, -.6, 1, null);
        person(ranger({ x: -1.35, z: -2.65, face: 1, pose: t > tBruecken ? 'cheer' : 'point', expr: 'grin' })); person(kid({ x: 1.3, z: -2.6, face: -1, pose: 'cheer', expr: 'grin' }));
        L1(tDie, 'DIE INSEL BAUT', .5); L2(t, tBruecken - .1, 'KRABBEN-BRÜCKEN!', .52); } },
    // M1 Weißt du, warum so eilig?
    { s: bmo.s, e: tDer - .05, light: NIGHTL, cam: C(bmo.s, tDer, -10.2, -9.4, -2), fx: () => { qmarks(-.9, -2.9, -2.3, tEilig, 3, .22); },
      draw: t => { bgPass({ beach: true, zw: 7, night: true }); halfMoon(); swarm({ z0: 6, z1: -1.4, n: 60, seed: 19, vx: 1.3, s: .42 }); hero(-.1, { walk: t * 18, expr: 'worried', z: -2.3 }); person(kid({ x: -1.35, z: -2.65, face: 1, pose: 'idle', expr: 'neutral' }));
        L1(tWeisst - .05, 'WEISST DU, WARUM…', .44); L2(t, tEilig - .1, '…SO EILIG?', .56); } },
    // M2 Der Mond bestimmt den Termin
    { s: tDer - .05, e: tDieE - .05, light: NIGHTL, cam: C(tDer, tDieE, -9.8, -9.3, 2), fx: () => { bigMoon(W * .5, H * .37, 185, gk(tMond - .2)); },
      draw: t => { bgPass({ beach: true, zw: 7, night: true }); halfMoon(); calendar(1.0, -1.6, -2.3, .9, gk(tTermin - .1), 'MOND'); hero(-.6, { expr: 'shock', look: 1 });
        L1(tDer, 'DER MOND', .56); L2(t, tTermin - .1, 'BESTIMMT DEN TERMIN', .46); } },
    // M3 vor Sonnenaufgang ins Meer
    { s: tDieE - .05, e: tBei - .05, light: DAWN, cam: C(tDieE, tBei, -10.2, -9.4, -2), fx: () => {},
      draw: t => { bgPass({ beach: true, zw: 1.5 }); hero(-.4, { eggs: true, expr: 'smile', walk: t * 8 }); crab(.85, -2.2, .8, { eggs: true, seed: 4, expr: 'smile', walk: t * 8 + 1 });
        L1(tDieE, 'DIE EIER MÜSSEN', .48); L2(t, tSonnenauf - .1, 'VOR SONNENAUFGANG INS MEER', .38); } },
    // M4 abnehmender Mond, ablaufende Flut
    { s: tBei - .05, e: beg.s, light: NIGHTL, cam: C(tBei, beg.s, -10.0, -9.3, 2), fx: () => {},
      draw: t => { bgPass({ beach: true, zw: lerp(1.2, 5.5, sst((t - tAblauf + .2) / 1.4)), night: true }); halfMoon(); hero(.3, { eggs: true, expr: 'neutral', z: -2.35 }); person(ranger({ x: -1.35, z: -2.7, face: 1, pose: 'point', expr: 'smile' }));
        L1(tBei, 'BEI ABNEHMENDEM MOND', .42); L2(t, tAblauf, 'UND ABLAUFENDER FLUT', .44, '#8ad8ff'); } },
    // E1 Weibchen mit 100.000 Eiern
    { s: beg.s, e: tRund - .05, light: DAWN, cam: C(beg.s, tRund, -9.6, -9.1, -2), fx: () => sparkle(0, -1.0, -2.3, tHT + .5, .4, 8),
      draw: t => { bgPass({ beach: true, zw: 4, rocks: true }); hero(0, { eggs: true, expr: 'grin', s: 1.25, z: -2.4 });
        L1(tJedes, 'JEDES WEIBCHEN', .5); if (t > tHT - .15) counter(0, -4.15, -2.15, tHT - .1, tHT + .7, 100000, ' EIER!'); } },
    // E2 2 Wochen in der Höhle
    { s: tRund - .05, e: tDann - .05, light: NIGHTL, cam: C(tRund, tDann, -9.9, -9.3, 2), fx: () => {},
      draw: t => { bgPass({ beach: true, zw: 5, rocks: true, night: true }); burrow(.2, -2.3, .75); halfMoon();
        hero(.2, { eggs: true, expr: 'neutral', y: .38, z: -2.31 }); calendar(-1.0, -1.7, -2.3, .85, gk(tWochen - .2), '2 WO.');
        L1(tRund, 'RUND ZWEI WOCHEN', .48); L2(t, tHoehle - .1, 'IN EINER HÖHLE AM STRAND', .4); } },
    // E3 Eier in die Wellen schütteln
    { s: tDann - .05, e: bba.s, light: DAWN, cam: C(tDann, bba.s, -9.8, -9.2, -2), fx: () => { eggCloud(.2, -.5, -2.3, tSchuett, 1.5); splash(.2, -2.25, tWellen, 1.2); },
      draw: t => { bgPass({ beach: true, zw: -1.9 }); const sh = t > tSchuett ? Math.sin(t * 40) * .06 : 0;
        setLayer(-2.0, 0); X.beginPath(); X.moveTo(-6, 0); for (let x = -6; x <= 6; x += .2) X.lineTo(x, -.12 - Math.abs(Math.sin(x * 1.3 + T * 3)) * .1); X.lineTo(6, .4); X.lineTo(-6, .4); X.closePath(); X.fillStyle = 'rgba(80,150,210,.7)'; X.fill();
        hero(.2 + sh, { eggs: t < tSchuett + .2, expr: t > tSchuett ? 'grin' : 'smile', rot: sh, z: -2.45 });
        L1(tDann, 'DANN SCHÜTTELT ES SIE', .42); L2(t, tWellen - .1, 'IN DIE WELLEN!', .56, '#8ad8ff'); } },
    // B1 winzige Krabben kommen zurück
    { s: bba.s, e: tFuenf - .05, light: DAY, cam: C(bba.s, tFuenf, -10.2, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ beach: true, zw: 3 }); babies(2.8, -1.8, 90, clamp((t - tWinzig + .5) / 1.0, 0, 1), 5);
        person(kid({ x: -1.3, z: -2.65, face: 1, pose: t > tWinzig ? 'shock' : 'idle', expr: t > tWinzig ? 'grin' : 'smile' }));
        L1(tEinen, 'EINEN MONAT SPÄTER', .46); L2(t, tWinzig, 'WINZIGE KRABBEN!', .52); } },
    // B2 fünf Millimeter
    { s: tFuenf - .05, e: tMeist - .05, light: DAY, cam: C(tFuenf, tMeist, -9.4, -9.1, -2), fx: () => {},
      draw: t => { bgPass({ beach: true, zw: 3 }); ruler(.1, -.15, -2.45, .7, gk(tFuenf - .1)); crab(-.65, -2.5, .14, { walk: T * 12, seed: 2, expr: 'grin' }); crab(-.35, -2.5, .13, { walk: T * 12 + 2, seed: 3 });
        hero(1.0, { expr: 'shock', s: .85, look: -1 });
        L1(tFuenf, 'NUR FÜNF', .5); L2(t, tMilli - .1, 'MILLIMETER!', .6); } },
    // B3 fast keine überlebt
    { s: tMeist - .05, e: tAber - .05, light: DAY, cam: C(tMeist, tAber, -9.8, -9.3, 2), fx: () => { fish(-.9, -2.0, .9, tKeine - .9); splash(-.4, -2.0, tKeine - .1, 1); },
      draw: t => { bgPass({ beach: true, zw: -1.9 }); setLayer(-2.0, 0); X.beginPath(); X.moveTo(-6, 0); for (let x = -6; x <= 6; x += .2) X.lineTo(x, -.12 - Math.abs(Math.sin(x * 1.3 + T * 3)) * .1); X.lineTo(6, .4); X.lineTo(-6, .4); X.closePath(); X.fillStyle = 'rgba(80,150,210,.7)'; X.fill();
        for (let i = 0; i < 5; i++) if (t < tKeine - .2 + i * .05) crab(-.8 + i * .12, -2.1, .12, { walk: T * 14 + i, simple: true, y: -.1 });
        hero(.85, { expr: t > tKeine - .1 ? 'shock' : 'worried', s: .9 });
        L1(tMeist, 'MEIST ÜBERLEBT', .5); L2(t, tKeine - .1, 'FAST KEINE!', .6, '#ff8a6a'); } },
    // B4 der Strand wird rot
    { s: tAber - .05, e: ban.s, light: DAY, cam: C(tAber, ban.s, -10.6, -9.6, -2), fx: () => sparkle(0, -2.0, -2.2, tRot, .6, 9),
      draw: t => { bgPass({ beach: true, zw: 8 }); babies(7.5, -1.7, 380, clamp((t - tStrand + .8) / 1.0, .05, 1), 9, -.2);
        person(ranger({ x: -1.35, z: -2.7, face: 1, pose: t > tRot ? 'cheer' : 'idle', expr: 'grin' })); person(kid({ x: 1.3, z: -2.68, face: -1, pose: t > tRot ? 'cheer' : 'point', expr: 'grin' }));
        L1(tAber, '1–2× PRO JAHRZEHNT', .46); L2(t, tStrand - .1, 'DER STRAND WIRD ROT!', .48, '#ff8a6a'); } },
    // A1 Feind: gelbe Spinnerameisen
    { s: ban.s, e: tIhre - .05, light: () => ({ gold: .1, night: .2 }), cam: C(ban.s, tIhre, -9.8, -9.2, 2), fx: () => flash(tFeind, .35, '255,90,80'),
      draw: t => { bgPass({ macro: true, dark: true }); antTrail(branchY(0, -2.0), -2.4, -3, 3, 8, 1.6, .6);
        L1(tFeind - .1, 'EIN FEIND:', .56); L2(t, tGelbe - .1, 'GELBE SPINNERAMEISEN', .42, '#ffd24a'); } },
    // A2 Säure, Millionen getötet
    { s: tIhre - .05, e: bwa.s, light: () => ({ gold: .1, night: .3 }), cam: C(tIhre, bwa.s, -9.6, -9.2, -2), fx: () => { acid(-.9, -.5, -2.4, tSaeure - .1, 1, 1.2); acid(-1.1, -.3, -2.42, tSaeure + .2, 1, 1.0); },
      draw: t => { bgPass({ jungle: true }); for (let i = 0; i < 7; i++) ant(-1.6 + i * .12 + Math.sin(i) * .1, -.02, -2.45 + i * .02, .7, 1, { angry: true, walk: T * 10 + i });
        hero(.55, { expr: t > tGetoet - .1 ? 'dead' : (t > tSaeure ? 'shock' : 'worried'), rot: t > tGetoet ? -sst((t - tGetoet) / .4) * .9 : 0 });
        L1(tSaeure - .1, 'AMEISENSÄURE', .52); L2(t, tMioA - .1, 'MILLIONEN KRABBEN GETÖTET', .4, '#ff5a4a'); } },
    // W1 Rettung: Giftköder
    { s: bwa.s, e: tEine - .05, light: JUNG, cam: C(bwa.s, tEine, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({}); person(ranger({ x: -.5, z: -2.6, face: 1, pose: 'hold', item: 'baitbag', expr: 'grin' }));
        for (let i = 0; i < 4; i++) { const ax = .7 + i * .25, gone = t > tGift + .2 + i * .1; if (!gone) ant(ax, -.02, -2.5, .7, -1, { angry: true, walk: T * 10 }); else puff(ax, -2.5, tGift + .2 + i * .1, .12); }
        L1(bwa.s, 'DIE RETTUNG:', .54); L2(t, tGift - .1, 'GIFTKÖDER', .62, '#7aff8a'); } },
    // W2 Wespe aus Malaysia, 2 mm
    { s: tEine - .05, e: tSieW - .05, light: () => ({ gold: .3 }), cam: C(tEine, tSieW, -9.6, -9.2, -2), fx: () => sparkle(.1, -2.8, -2.4, tWespe, .5, 8),
      draw: t => { bgPass({ macro: true }); const by = branchY(0, -2.0); for (let i = 0; i < 6; i++) scaleBug(-1.3 + i * .45, by - .02, -2.36, 1.6);
        wasp(.1 + Math.sin(t * 1.3) * .2, -2.85, -2.4, 2.4, 1); ruler(.1, -3.55, -2.42, .7, gk(tWespe));
        L1(tEine, 'WINZIGE WESPE: 2 MM', .44); L2(t, tMalay - .1, 'AUS MALAYSIA', .54); } },
    // W3 tötet Schildläuse, Zuckersaft füttert Ameisen
    { s: tSieW - .05, e: tHeute - .05, light: () => ({ gold: .3 }), cam: C(tSieW, tHeute, -9.9, -9.3, 2), fx: () => {},
      draw: t => { bgPass({ macro: true }); const by = branchY(0, -2.0);
        for (let i = 0; i < 6; i++) { const x = -1.3 + i * .45, dead = clamp((t - tSchild - i * .12) / .3, 0, 1); scaleBug(x, by - .02, -2.36, 1.6, dead); if (dead < 1) honeyDrop(x, by + .05, -2.36, 1, tSieW + i * .2); }
        const hungry = t > tAmeisen; antTrail(by - .02, -2.4, -3, 3, 4, 1.4, hungry ? -.15 : .4, 4);
        wasp(-1.0 + (t - tSieW) * .5, by - .5, -2.3, 1.8, 1);
        L1(tSieW, 'SCHILDLAUS WEG =', .48); L2(t, tZucker - .1, 'KEIN ZUCKERSAFT FÜR AMEISEN', .36); if (hungry) qmarks(.8, by - .9, -2.45, tAmeisen + .2, 2, .18); } },
    // W4 heute wieder 100 Mio.
    { s: tHeute - .05, e: bpa.s, light: DAY, cam: C(tHeute, bpa.s, -10.6, -9.6, -2), fx: () => sparkle(0, -2.2, -2.2, tMioW, .6, 9),
      draw: t => { bgPass({}); swarm({ z0: 8, z1: -1.4, n: 140, seed: 23, vx: -1.1, s: .42, claws: true }); hero(.4, { walk: t * 14, claws: .9, expr: 'grin', z: -2.35 });
        person(ranger({ x: -1.35, z: -2.7, face: 1, pose: 'cheer', expr: 'grin' }));
        L1(tHeute, 'HEUTE WIEDER', .52); L2(t, tMioW - .4, 'ÜBER 100 MILLIONEN!', .48, '#7aff8a'); } },
    // P1 Kapitän segelte vorbei
    { s: bpa.s, e: tFuerK - .05, light: SEA, cam: C(bpa.s, tFuerK, -10.0, -9.4, 2), fx: () => {},
      draw: t => { bgPass({ sea: true, ix: -160, iz: 900 }); ship(-.6, -1.7, .55, 1); person(captain({ x: -.6, z: -2.55, y: -.72, face: 1, pose: 'wave', expr: 'smile' }));
        setLayer(-2.6, 0); rect(-3, -.62, 6, .14); X.fillStyle = col('#6a4428', 0, 0); X.fill(); ink(2.4, PLUM); rect(-3, -.48, 6, 2); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); ink(2.4, PLUM);
        L1(tDerK, 'DER KAPITÄN', .52); L2(t, tVorbei2 - .2, 'SEGELTE EINFACH VORBEI', .42); } },
    // P2 die ganze Insel hält an
    { s: tFuerK - .05, e: 999, light: () => ({ gold: .5 }), cam: C(tFuerK, tAnEnd + 2, -10.6, -9.8, -2), fx: () => { flash(tInsel2, .25, '255,220,120'); },
      draw: t => { bgPass({ road: true }); car(-2.4, 1.2, .8, '#e0a030', 1); car(2.6, 1.0, .8, '#3a8ad0', -1);
        swarm({ z0: 4.5, z1: -1.4, n: 80, seed: 29, vx: -.9, s: .42, santa: true });
        hero(.5, { walk: t * 12, expr: 'grin', hat: 'santa', claws: t > tInsel2 ? .9 : 0, z: -2.3 });
        person(ranger({ x: -1.35, z: -2.72, face: 1, pose: 'hold', item: 'sign', expr: 'grin' }));
        L1(tFuerK, 'FÜR DIE KRABBEN', .5); L2(t, tGanze - .1, 'HÄLT DIE GANZE INSEL AN!', .42, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
