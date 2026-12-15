// Die erste Weihnachtskrippe (Greccio 1223) – keine Maria, kein Josef, nur Ochs und Esel. Krippenverbot 1782.
// ---------- hats ----------
const _hatK = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'tonsure') { // Mönch: Haarkranz + Kapuze im Nacken
    X.beginPath(); X.ellipse(0, top + .3 * HH, .53 * hw, .3 * HH, 0, PI * 1.02, PI * 1.98); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .1 * hw; X.stroke();
    X.beginPath(); X.moveTo(-.52 * hw, top + .55 * HH); X.quadraticCurveTo(-.62 * hw, top + 1.0 * HH, -.3 * hw, top + 1.12 * HH); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke(); X.restore(); return; }
  if (t === 'beret') { // Adliger 1223
    X.beginPath(); X.ellipse(.06 * hw, top + .08 * HH, .6 * hw, .22 * HH, -.12, 0, 2 * PI); X.fillStyle = col('#8a2030', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.3 * hw, top - .05 * HH); X.quadraticCurveTo(.7 * hw, top - .6 * HH, .45 * hw, top - .75 * HH); X.strokeStyle = col('#f2e6c0', 0, 0); X.lineWidth = .07 * hw; X.stroke(); X.restore(); return; }
  if (t === 'hood') { // Bauer/Hirte mit Kapuze
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col(f === 1 ? '#7a6a4a' : f, 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'veil') { // Frau 1223
    X.beginPath(); X.moveTo(-.6 * hw, top + .9 * HH); X.quadraticCurveTo(-.62 * hw, top - .15 * HH, 0, top - .12 * HH); X.quadraticCurveTo(.62 * hw, top - .15 * HH, .6 * hw, top + .9 * HH);
    X.lineTo(.48 * hw, top + .9 * HH); X.quadraticCurveTo(.5 * hw, top + .1 * HH, 0, top + .08 * HH); X.quadraticCurveTo(-.5 * hw, top + .1 * HH, -.48 * hw, top + .9 * HH); X.closePath(); X.fillStyle = col('#d8cfb8', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'prophet') { // Kapuze + Bart
    X.beginPath(); X.ellipse(0, top + .32 * HH, .62 * hw, .62 * HH, 0, PI * .82, PI * 2.18); X.fillStyle = col('#6a5a7a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.1 * hw, top + .78 * HH); X.quadraticCurveTo(.05 * hw, top + 1.45 * HH, .26 * hw, top + 1.4 * HH); X.quadraticCurveTo(.38 * hw, top + 1.05 * HH, .36 * hw, top + .78 * HH); X.closePath();
    X.fillStyle = col('#e8e4dc', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'tricorn') { // Beamter 1782 mit Perücke
    for (const s of [-1, 1]) { ell(s * .5 * hw, top + .5 * HH, .12 * hw, .1 * HH); X.fillStyle = '#f2f0ea'; X.fill(); X.stroke(); }
    X.beginPath(); X.moveTo(-.72 * hw, top + .12 * HH); X.quadraticCurveTo(-.5 * hw, top - .42 * HH, 0, top - .3 * HH); X.quadraticCurveTo(.5 * hw, top - .42 * HH, .72 * hw, top + .12 * HH); X.quadraticCurveTo(0, top - .02 * HH, -.72 * hw, top + .12 * HH); X.closePath();
    X.fillStyle = col('#24222c', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.68 * hw, top + .1 * HH); X.quadraticCurveTo(0, -.0 * HH + top, .68 * hw, top + .1 * HH); X.strokeStyle = col('#c8a040', 0, 0); X.lineWidth = .04 * hw; X.stroke(); X.restore(); return; }
  X.restore(); return _hatK(t, hy, HH, hw, f, lift);
};
// ---------- items ----------
const _itemK = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'torch') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.02, .25); X.lineTo(.04, -.45); X.strokeStyle = col('#6a4428', 0, 0); X.lineWidth = .06; X.stroke();
    const fl = 1 + .15 * Math.sin(T * 17 + (p.seed || 0)); X.beginPath(); X.moveTo(-.06, -.45); X.quadraticCurveTo(-.08, -.6 * fl, .05, -.78 * fl); X.quadraticCurveTo(.14, -.58 * fl, .13, -.45); X.closePath(); X.fillStyle = '#ffb02a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    ell(.04, -.52, .04, .07); X.fillStyle = '#fff2b0'; X.fill(); X.restore(); return; }
  if (t === 'scroll') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .05; X.save(); X.translate(cx, cy); rect(-.26, -.34, .52, .5); X.fillStyle = '#f2e6c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    for (const yy of [-.34, .16]) { rect(-.29, yy - .03, .58, .06); X.fillStyle = '#d8c090'; X.fill(); X.stroke(); }
    X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.18, -.24 + i * .07); X.lineTo(.18 - (i % 2) * .08, -.24 + i * .07); } X.strokeStyle = 'rgba(60,40,30,.7)'; X.lineWidth = .015; X.stroke();
    ell(.12, .06, .05, .05); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  if (t === 'cribc') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) + .02; X.save(); X.translate(cx, cy); miniCribShape(.62); X.restore(); return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .05, r[1] - .12); X.beginPath(); X.moveTo(0, .12); X.lineTo(.08, -.02); X.strokeStyle = col('#4a3020', 0, 0); X.lineWidth = .04; X.stroke(); ell(.13, -.1, .1, .1); X.fillStyle = 'rgba(200,230,255,.5)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); X.restore(); return; }
  if (t === 'book') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .08; X.save(); X.translate(cx, cy); X.rotate(p.flip ? PI : 0); rect(-.22, -.15, .44, .3); X.fillStyle = col('#7a2a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
    rect(-.2, -.13, .4, .26); X.fillStyle = '#f4ecd6'; X.fill(); X.beginPath(); X.moveTo(0, -.13); X.lineTo(0, .13); X.stroke(); X.restore(); return; }
  return _itemK(t, hands, h, p);
};
// ---------- characters ----------
const franz = (o) => Object.assign({ c: '#7a5434', hat: 'tonsure', belt: '#e8dcc0', shoe: '#5a3a22', seed: 11, h: 1.74, expr: 'smile' }, o);
const noble = (o) => Object.assign({ c: '#2a6a5a', hat: 'beret', belt: '#c8a040', shoe: '#2a1a14', seed: 23, h: 1.82, expr: 'neutral', must: '#4a3020' }, o);
const shep = (o) => Object.assign({ c: '#8a7450', hat: 'hood', belt: '#4a3420', shoe: '#3a2a1e', seed: 35, h: 1.76, expr: 'smile' }, o);
const vwoman = (o) => Object.assign({ c: '#5a6a9a', hat: 'veil', belt: null, shoe: '#3a2a1e', seed: 45, h: 1.66, expr: 'smile' }, o);
const vkid = (o) => Object.assign({ c: '#9a5a3a', hat: 'cap', belt: null, shoe: '#3a2a1e', seed: 55, h: 1.2, expr: 'grin' }, o);
const prophet = (o) => Object.assign({ c: '#4a3a5a', hat: 'prophet', belt: '#8a6a40', shoe: '#3a2a1e', seed: 65, h: 1.8, expr: 'neutral' }, o);
const official = (o) => Object.assign({ c: '#2a3a6a', hat: 'tricorn', belt: '#c8a040', shoe: '#14141a', seed: 75, h: 1.8, expr: 'neutral' }, o);
const farmer = (o) => Object.assign({ c: '#5a4a3a', hat: 'wool', belt: '#3a2a20', shoe: '#2a2228', seed: 85, h: 1.8, expr: 'smile', must: '#5a3a24' }, o);
const fwife = (o) => Object.assign({ c: '#8a3a3a', hat: 'scarf', belt: null, shoe: '#2a2228', seed: 87, h: 1.68, expr: 'smile' }, o);
const dad = (o) => Object.assign({ c: '#3a7a5a', hat: 'beanie', belt: null, shoe: '#2a2228', seed: 81, h: 1.8, expr: 'grin' }, o);
const girl = (o) => Object.assign({ c: '#e07a9a', hat: 'pigtails', belt: null, shoe: '#f2e0e8', seed: 91, h: 1.24, expr: 'grin' }, o);
const mum = (o) => Object.assign({ c: '#5a5a9a', hat: 'bun', belt: null, shoe: '#2a2228', seed: 95, h: 1.7, expr: 'smile' }, o);
// pigtails hat (aus Geschenkpapier-Video)
const _hatP = hat;
hat = function (t, hy, HH, hw, f, lift) {
  if (t !== 'pigtails') return _hatP(t, hy, HH, hw, f, lift);
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  X.beginPath(); X.ellipse(0, top + .18 * HH, .48 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#7a4a26', 0, 0); X.fill(); X.stroke();
  for (const s of [-1, 1]) { ell(s * .58 * hw, top + .4 * HH, .13 * hw, .2 * HH); X.fill(); X.stroke(); ell(s * .52 * hw, top + .24 * HH, .05 * hw, .05 * hw); X.fillStyle = '#e04a6a'; X.fill(); X.fillStyle = col('#7a4a26', 0, 0); }
  X.restore();
};

// ---------- Tiere ----------
function eyeAt(x, y, r, wink) { if (wink) { X.beginPath(); X.moveTo(x - r, y); X.quadraticCurveTo(x, y + r * .8, x + r, y); X.strokeStyle = PLUM; X.lineWidth = r * .45; X.stroke(); return; }
  ell(x, y, r, r * 1.1); X.fillStyle = '#ffffff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .3; X.stroke(); ell(x + r * .25, y + r * .1, r * .5, r * .6); X.fillStyle = PLUM; X.fill(); }
function legs(xs, top, w, c, ph) { for (let i = 0; i < xs.length; i++) { const a = ph !== null ? Math.sin(ph + i * PI / 2) * .25 : 0;
  X.beginPath(); X.moveTo(xs[i], top); X.lineTo(xs[i] + Math.sin(a) * .2, -.04); X.strokeStyle = PLUM; X.lineWidth = w + .05; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col(c, 0, 0); X.lineWidth = w; X.stroke();
  rect(xs[i] + Math.sin(a) * .2 - w * .55, -.1, w * 1.1, .1); X.fillStyle = '#2a2026'; X.fill(); } }
function ox(x, z, s, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, o.y || 0); X.scale(s * face, s); X.lineJoin = 'round';
  const c = o.c || '#9a6238', walk = o.walk ?? null, nod = Math.sin(T * 2.2 + x) * .03 + (o.chew ? Math.sin(T * 9) * .015 : 0);
  ell(.1, 0, .9, .08); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  legs([-.5, -.28, .38, .58], -.6, .15, c, walk);
  X.beginPath(); X.moveTo(-.72, -.95); X.quadraticCurveTo(-.92, -.7, -.86, -.42); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); ell(-.86, -.38, .06, .1); X.fillStyle = PLUM; X.fill();
  ell(0, -.88, .8, .4); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  ell(.05, -.66, .5, .16); X.fillStyle = col('#e8c8a0', 0, 0); X.fill();
  ell(-.25, -1.0, .2, .14, .3); X.fillStyle = col('#f2ece0', 0, 0); X.fill();
  X.save(); X.translate(.82, -1.02 + nod);
  for (const sx of [-.12, .12]) { X.beginPath(); X.moveTo(sx, -.2); X.quadraticCurveTo(sx * 2.8, -.38, sx * 2.4, -.55); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col('#f2e8cc', 0, 0); X.lineWidth = .06; X.stroke(); }
  ell(-.27, -.1, .14, .07, -.4); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  ell(0, 0, .3, .27); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  ell(.17, .13, .2, .15); X.fillStyle = col('#eab8a0', 0, 0); X.fill(); X.stroke();
  for (const nx of [.1, .25]) { ell(nx, .12, .025, .035); X.fillStyle = PLUM; X.fill(); }
  eyeAt(.06, -.08, .065, o.wink); X.beginPath(); X.moveTo(-.02, -.19); X.quadraticCurveTo(.06, -.22, .14, -.17); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  if (o.grin) { X.beginPath(); X.moveTo(.06, .21); X.quadraticCurveTo(.18, .28, .3, .2); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); }
  X.restore(); X.restore(); }
function donkey(x, z, s, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, o.y || 0); X.scale(s * face, s); X.lineJoin = 'round';
  const c = o.c || '#8e8c9a', walk = o.walk ?? null, nod = Math.sin(T * 2.6 + x + 1) * .03;
  ell(.1, 0, .75, .07); X.fillStyle = 'rgba(25,20,45,.3)'; X.fill();
  legs([-.42, -.24, .3, .46], -.58, .1, c, walk);
  X.beginPath(); X.moveTo(-.58, -.88); X.quadraticCurveTo(-.74, -.7, -.7, -.48); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); ell(-.7, -.45, .05, .09); X.fillStyle = PLUM; X.fill();
  ell(0, -.82, .64, .32); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  ell(.02, -.62, .42, .12); X.fillStyle = col('#d8d6de', 0, 0); X.fill();
  X.beginPath(); X.moveTo(.32, -1.05); X.lineTo(.56, -1.55 + nod); X.lineTo(.82, -1.45 + nod); X.lineTo(.6, -.82); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  X.beginPath(); X.moveTo(.34, -1.1); X.lineTo(.56, -1.58 + nod); X.strokeStyle = col('#3a3442', 0, 0); X.lineWidth = .08; X.stroke();
  X.save(); X.translate(.78, -1.52 + nod);
  for (const [ex, er] of [[-.12, -.25], [.02, -.05]]) { X.save(); X.translate(ex, -.18); X.rotate(er + Math.sin(T * 3 + ex * 9) * .06); ell(0, -.2, .07, .24); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); ell(0, -.2, .03, .16); X.fillStyle = col('#e0b8c0', 0, 0); X.fill(); X.restore(); }
  ell(.1, .05, .3, .17, .55); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  ell(.27, .19, .14, .11, .5); X.fillStyle = col('#ecebef', 0, 0); X.fill(); X.stroke(); ell(.32, .17, .02, .03); X.fillStyle = PLUM; X.fill();
  eyeAt(.06, -.04, .055, o.wink);
  if (o.grin) { X.beginPath(); X.moveTo(.2, .26); X.quadraticCurveTo(.3, .31, .38, .23); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  X.restore(); X.restore(); }

// ---------- Krippe / Requisiten ----------
function hayPile(w, h) { X.beginPath(); X.moveTo(-w / 2, 0); for (let i = 0; i <= 8; i++) { const xx = -w / 2 + i * w / 8; X.lineTo(xx, -h * (.6 + .4 * Math.sin(i * 1.7) ** 2)); } X.lineTo(w / 2, 0); X.closePath();
  X.fillStyle = col('#e8c45a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  X.beginPath(); for (let i = 0; i < 14; i++) { const xx = -w / 2 + rnd(i * 3) * w, yy = -h * rnd(i * 5) * .6; X.moveTo(xx, yy); X.lineTo(xx + (rnd(i) - .5) * .15, yy - .08); } X.strokeStyle = col('#b08a2a', 0, 0); X.lineWidth = .015; X.stroke(); }
function manger(x, z, s = 1, k = 1, hay = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s * k, s * k); X.lineJoin = 'round';
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .42, 0); X.lineTo(sx * .18, -.62); X.moveTo(sx * .18, 0); X.lineTo(sx * .42, -.62); X.strokeStyle = PLUM; X.lineWidth = .09; X.lineCap = 'round'; X.stroke(); X.strokeStyle = col('#8a5a32', 0, 0); X.lineWidth = .055; X.stroke(); }
  if (hay > 0) { X.save(); X.translate(0, -.6); X.scale(1, hay); hayPile(.86, .3); X.restore(); }
  X.beginPath(); X.moveTo(-.5, -.72); X.lineTo(.5, -.72); X.lineTo(.36, -.42); X.lineTo(-.36, -.42); X.closePath(); X.fillStyle = col('#9a6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.beginPath(); X.moveTo(-.44, -.6); X.lineTo(.44, -.6); X.strokeStyle = col('#6a4422', 0, 0); X.lineWidth = .02; X.stroke(); X.restore(); }
function babyGlow(x, y, z, s, a) { if (a <= 0) return; setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s);
  const g = X.createRadialGradient(0, 0, .02, 0, 0, .7); g.addColorStop(0, 'rgba(255,240,180,.95)'); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(-.7, -.7, 1.4, 1.4);
  ell(0, .02, .28, .12); X.fillStyle = '#f6f0e4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke();
  ell(.2, -.02, .1, .1); X.fillStyle = '#fdf8f3'; X.fill(); X.stroke(); X.beginPath(); X.arc(.22, -.01, .03, .2, PI - .2); X.stroke(); X.restore(); }
// Mini-Krippe (Stall mit Figuren), lokale Koordinaten: Boden-Mitte 0,0, Breite ~ s
function miniCribShape(s, mech = false) { X.save(); X.scale(s, s); X.lineJoin = 'round'; X.strokeStyle = PLUM; X.lineWidth = .025;
  rect(-.55, -.05, 1.1, .05); X.fillStyle = col('#6a4a2a', 0, 0); X.fill(); X.stroke();
  rect(-.48, -.7, .06, .65); X.fillStyle = col('#7a5030', 0, 0); X.fill(); X.stroke(); rect(.42, -.7, .06, .65); X.fill(); X.stroke();
  rect(-.42, -.66, .84, .61); X.fillStyle = col('#3a2a24', 0, 0); X.fill();
  X.beginPath(); X.moveTo(-.62, -.62); X.lineTo(0, -.95); X.lineTo(.62, -.62); X.lineTo(.56, -.56); X.lineTo(0, -.86); X.lineTo(-.56, -.56); X.closePath(); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke();
  // Stern
  X.save(); X.translate(0, -1.08); X.rotate(T * .5); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .04 : .1; X.lineTo(Math.cos(j * PI / 5) * rr, Math.sin(j * PI / 5) * rr); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); X.stroke(); X.restore();
  const bob = (i) => mech ? Math.sin(T * 5 + i * 1.7) * .04 : 0;
  // Figuren: Maria, Josef, Kind, Ochs, Esel
  const fig = (fx, h, c, head = '#fdf8f3', i = 0) => { const by = bob(i); X.beginPath(); X.moveTo(fx - .07, -.05); X.lineTo(fx - .05, -.05 - h + .06 + by); X.lineTo(fx + .05, -.05 - h + .06 + by); X.lineTo(fx + .07, -.05); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); ell(fx, -.05 - h + by, .045, .05); X.fillStyle = head; X.fill(); X.stroke(); };
  fig(-.2, .34, '#3a5aa8', '#fdf8f3', 0); fig(.2, .38, '#7a5434', '#fdf8f3', 1);
  rect(-.08, -.14, .16, .08); X.fillStyle = col('#9a6a3a', 0, 0); X.fill(); X.stroke(); ell(0, -.15, .06, .03); X.fillStyle = '#f6f0e4'; X.fill(); X.stroke();
  // kleine Tiere vorne
  ell(-.34, -.13, .1, .06); X.fillStyle = col('#9a6238', 0, 0); X.fill(); X.stroke(); ell(-.25, -.18 + bob(2), .045, .04); X.fill(); X.stroke();
  ell(.34, -.13, .09, .055); X.fillStyle = col('#8e8c9a', 0, 0); X.fill(); X.stroke(); ell(.26, -.19 + bob(3), .04, .035); X.fill(); X.stroke(); ell(.27, -.25 + bob(3), .012, .04); X.fill();
  if (mech) { for (const [gx, gy, gr, d] of [[-.6, -.25, .12, 1], [.62, -.3, .1, -1]]) { X.save(); X.translate(gx, gy); X.rotate(T * 3 * d); X.beginPath(); for (let j = 0; j < 16; j++) { const rr = j % 2 ? gr : gr * 1.3; X.lineTo(Math.cos(j * PI / 8) * rr, Math.sin(j * PI / 8) * rr); } X.closePath(); X.fillStyle = '#c8a048'; X.fill(); X.stroke(); X.restore(); } }
  X.restore(); }
function miniCrib(x, y, z, s, k = 1, mech = false) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); miniCribShape(s, mech); X.restore(); }
function angel(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y + Math.sin(T * 2 + x) * .05 * s); X.scale(s, s); X.strokeStyle = PLUM; X.lineWidth = .03;
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -.2); X.quadraticCurveTo(d * .45, -.55 - Math.sin(T * 6) * .05, d * .35, -.05); X.closePath(); X.fillStyle = '#f4f2ff'; X.fill(); X.stroke(); }
  X.beginPath(); X.moveTo(-.14, .25); X.lineTo(-.08, -.25); X.lineTo(.08, -.25); X.lineTo(.14, .25); X.closePath(); X.fillStyle = '#fff6d8'; X.fill(); X.stroke(); ell(0, -.35, .1, .11); X.fillStyle = '#fdf8f3'; X.fill(); X.stroke();
  ell(0, -.5, .1, .03); X.strokeStyle = '#ffd24a'; X.lineWidth = .025; X.stroke(); X.restore(); }
function openBook(x, y, z, s, k, head, cross_ = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-.62, -.34); X.quadraticCurveTo(-.3, -.42, 0, -.34); X.quadraticCurveTo(.3, -.42, .62, -.34); X.lineTo(.62, .36); X.quadraticCurveTo(.3, .3, 0, .38); X.quadraticCurveTo(-.3, .3, -.62, .36); X.closePath(); X.fillStyle = '#7a2a2a'; X.fill(); X.stroke();
  for (const d of [-1, 1]) { X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(d * .3, -.38, d * .58, -.3); X.lineTo(d * .58, .32); X.quadraticCurveTo(d * .3, .26, 0, .34); X.closePath(); X.fillStyle = '#f6eed8'; X.fill(); X.stroke(); }
  X.font = '800 .08px Poppins'; X.textAlign = 'center'; X.fillStyle = '#8a2a2a'; X.fillText(head, -.29, -.2);
  X.beginPath(); for (let i = 0; i < 7; i++) for (const d of [-1, 1]) { if (d < 0 && i === 0) continue; X.moveTo(d * .08 + (d < 0 ? -.44 : 0), -.18 + i * .065); X.lineTo(d * .08 + (d < 0 ? -.44 : 0) + .36 - (i % 3 === 2 ? .12 : 0), -.18 + i * .065); }
  X.strokeStyle = 'rgba(50,40,40,.55)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function scrollBig(x, y, z, s, k, head) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.5, -.4, 1, .8); X.fillStyle = '#f2e6c4'; X.fill(); X.stroke();
  for (const yy of [-.4, .4]) { rect(-.56, yy - .05, 1.12, .1); X.fillStyle = '#c8a070'; X.fill(); X.stroke(); }
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a2a2a'; X.fillText(head, 0, -.22);
  X.beginPath(); for (let i = 0; i < 5; i++) { X.moveTo(-.38, -.1 + i * .08); X.lineTo(.38 - (i % 2) * .15, -.1 + i * .08); } X.strokeStyle = 'rgba(60,40,30,.6)'; X.lineWidth = .016; X.stroke(); X.restore(); X.textAlign = 'left'; }
function decree(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.04); X.scale(s * k, s * k); X.strokeStyle = PLUM; X.lineWidth = .02;
  rect(-.45, -.6, .9, 1.2); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2a3a'; X.fillText('VERORDNUNG', 0, -.42);
  X.beginPath(); for (let i = 0; i < 7; i++) { X.moveTo(-.33, -.28 + i * .09); X.lineTo(.33 - (i % 3) * .1, -.28 + i * .09); } X.strokeStyle = 'rgba(40,40,60,.6)'; X.lineWidth = .016; X.stroke();
  ell(.22, .45, .1, .1); X.fillStyle = '#c8282e'; X.fill(); X.stroke(); X.restore(); X.textAlign = 'left'; }
function candle(x, y, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.04, -.25, .08, .25); X.fillStyle = '#f4ecd6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .015; X.stroke();
  const f = 1 + .12 * Math.sin(T * 15 + x * 9); X.beginPath(); X.moveTo(-.03, -.27); X.quadraticCurveTo(0, -.27 - .14 * f, .03, -.27); X.closePath(); X.fillStyle = '#ffc040'; X.fill(); X.restore(); }

// ---------- Welten ----------
function caveWorld(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#1e161c'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a3a3a'); X.fill();
  for (let i = 0; i < 60; i++) { const bx = -14 + rnd(i * 3) * 28, by = -14 + rnd(i * 5) * 14, r = .8 + rnd(i * 7) * 1.6; ell(bx, by, r * 1.3, r); X.fillStyle = col(['#54443e', '#3e302e', '#5e4c44'][i % 3]); X.fill(); ink(2, PLUM); }
  // Höhlenöffnung mit Nachthimmel
  setLayer(7.9, 0); X.save(); X.beginPath(); X.ellipse(5.2, -3.2, 2.4, 3.6, 0, 0, 2 * PI); X.clip(); const g = X.createLinearGradient(0, -7, 0, 0); g.addColorStop(0, '#0e1638'); g.addColorStop(1, '#3a4a8a'); X.fillStyle = g; X.fillRect(2, -8, 7, 8);
  for (let i = 0; i < 25; i++) { ell(3 + rnd(i * 3) * 4.4, -6.5 + rnd(i * 5) * 4.5, .04, .04); X.fillStyle = `rgba(255,250,220,${.5 + .5 * Math.sin(T * 3 + i)})`; X.fill(); }
  rect(2, -1.2, 7, 1.2); X.fillStyle = col('#2a3040'); X.fill(); X.restore(); X.beginPath(); X.ellipse(5.2, -3.2, 2.4, 3.6, 0, 0, 2 * PI); ink(4, PLUM);
  lawn(8, '#4a3a30', -40, 40); for (const z of [7, 5, 3, 1, -1, -3]) { setLayer(z, 0); X.beginPath(); for (let i = 0; i < 30; i++) { const xx = -8 + rnd(i * 9 + z) * 16; X.moveTo(xx, 0); X.lineTo(xx + .3, 0); } X.strokeStyle = col('#5a4838'); lw(3); X.stroke(); }
  if (o.candles) for (let i = 0; i < 6; i++) candle(-3.4 + i * 1.35 + (i > 2 ? .8 : 0), -1.6 - (i % 2) * .4, 7.5, 1.6);
}
function stoneHouse(x, z, s, c) { setLayer(z); const w = 3 * s, h = 2.4 * s; rect(x - w / 2, -h, w, h); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { X.rect(x - w / 2 + (i + (r % 2) * .5) * w / 4, -h + r * h / 4, w / 4, h / 4); } X.strokeStyle = col('#8a7a64'); lw(1.4); X.stroke();
  X.beginPath(); X.moveTo(x - w / 2 - .3 * s, -h); X.lineTo(x, -h - 1.1 * s); X.lineTo(x + w / 2 + .3 * s, -h); X.closePath(); fillInk(col('#b0543a'), 2.4, PLUM);
  rect(x - .3 * s, -1.1 * s, .6 * s, 1.1 * s); fillInk(col('#4a3020'), 2, PLUM); rect(x + .7 * s, -1.8 * s, .5 * s, .5 * s); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#3a3040'); X.fill(); ink(2, PLUM); }
function cypress(x, z, s) { setLayer(z); X.beginPath(); X.ellipse(x, -2.2 * s, .45 * s, 2.2 * s, 0, 0, 2 * PI); fillInk(col('#2a5a3a'), 2, PLUM); }
function hills(o = {}) { sky(); ridge(4200, '#6a7a9a', -260, 200, 0.0011, 1.3, .45); ridge(1800, '#7a8a6a', -90, 90, 0.0024, 4.1, .25);
  lawn(600, '#8a9a6a'); setLayer(120); X.beginPath(); X.moveTo(-200, 0); X.quadraticCurveTo(-40, -55, 30, -38); X.quadraticCurveTo(90, -25, 200, 0); X.closePath(); X.fillStyle = col('#7a8a5a'); X.fill(); ink(2, PLUM);
  for (const [hx_, hz, hs, hc] of [[-16, 70, 1.3, '#d8c8a8'], [-8, 80, 1.1, '#c8b494'], [6, 64, 1.2, '#e0d0b0'], [15, 76, 1.0, '#ccb898']]) stoneHouse(hx_, hz, hs, hc);
  for (const [cx, cz, cs] of [[-12, 40, 1.2], [11, 44, 1.4], [-20, 50, 1.6], [20, 36, 1.1]]) cypress(cx, cz, cs);
  lawn(20, '#9aa070', -60, 60); setLayer(14); X.beginPath(); X.moveTo(-30, 0); X.lineTo(-1, -0.01); X.lineTo(30, 0); X.fillStyle = col('#a8946a'); X.fill();
  if (o.cave) { setLayer(16, 0); X.beginPath(); X.ellipse(7, -2, 5, 6, 0, PI, 2 * PI); fillInk(col('#6a5a4a'), 2.4, PLUM); X.beginPath(); X.ellipse(7, -.2, 1.6, 2.2, 0, PI, 2 * PI); X.fillStyle = NIGHT > .3 ? '#ffb85a' : '#2a1e1a'; X.fill(); ink(2.4, PLUM); }
}
function church(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2e2a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.bare ? '#bab0a0' : '#d8c49a'); X.fill();
  for (let i = -3; i <= 3; i++) { const ax = i * 3.4; rect(ax - 1.0, -6, 2.0, 6); X.fillStyle = col('#6a5440'); X.fill(); X.beginPath(); X.ellipse(ax, -6, 1.0, 1.1, 0, PI, 2 * PI); X.fill(); ink(2.4, PLUM);
    rect(ax - .75, -5.6, 1.5, 3.4); X.fillStyle = col(o.bare ? '#7a8aa8' : '#e8b85a'); X.fill(); ink(2, PLUM); X.beginPath(); X.moveTo(ax, -5.6); X.lineTo(ax, -2.2); X.moveTo(ax - .75, -3.9); X.lineTo(ax + .75, -3.9); X.strokeStyle = col('#3a2a22'); lw(3); X.stroke();
    rect(ax + 1.3, -7.5, .8, 7.5); X.fillStyle = col('#c8b48a'); X.fill(); ink(2.2, PLUM); }
  lawn(8, '#8a7a6a', -40, 40); for (const z of [7, 5.5, 4, 2.5, 1, -.5, -2, -3.5]) { setLayer(z, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(40, 0); X.strokeStyle = col('#6a5a4a'); lw(2.5); X.stroke(); }
  if (!o.bare) warmGlow(.35, .5, .45); }
function hearth(x, z) { setLayer(z, 0); rect(x - 1.1, -1.6, 2.2, 1.6); fillInk(col('#8a6a5a'), 2.4, PLUM); rect(x - .7, -1.1, 1.4, 1.1); X.fillStyle = '#2a1a14'; X.fill(); ink(2, PLUM); flames(x, -.05, z - .01, .5); }
function flames(x, y, z, s) { setLayer(z, 0); for (let i = 0; i < 7; i++) { const fx = x + (rnd(i * 3) - .5) * s * 1.2, h = s * (.4 + rnd(i * 5) * .5) * (.8 + .3 * Math.sin(T * 14 + i));
  X.beginPath(); X.moveTo(fx - .1 * s, y); X.quadraticCurveTo(fx - .08 * s, y - h * .6, fx, y - h); X.quadraticCurveTo(fx + .08 * s, y - h * .6, fx + .1 * s, y); X.closePath(); X.fillStyle = i % 2 ? '#ffb02a' : '#ff6a2a'; X.fill(); } }
function home1800() { parlor({ wall: '#7a6450', wall2: '#6a5644' }); windowAt(-3.4, -1.4, 7.95, 1.5, 1.9, '#24306a'); hearth(3.6, 7.9); }
function livingRoom() { modernRoom(); pine(5, -3.0, 1.0); for (let i = 0; i < 9; i++) { setLayer(4.98, 0); ell(-3.0 + (rnd(i) - .5) * 1.8, -1.2 - rnd(i * 3) * 2.4, .1, .1); X.fillStyle = ['#ff5a4a', '#ffe14d', '#5ab0ff'][i % 3]; X.fill(); } }
function study() { parlor({ wall: '#5a4a5a', wall2: '#4c3e4c' }); }
function farWorld(o = {}) { if (o.hills) return hills(o); if (o.cave) return caveWorld(o); if (o.church) return church(o); if (o.home) return home1800(); if (o.living) return livingRoom(); if (o.study) return study(); return village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bbi = B('bible'), bis = B('isaiah'), bgr = B('greccio'), bca = B('cave'), bni = B('night'), bsp = B('spread'), bba = B('ban'), bho = B('home'), bpa = B('payoff');
  const tKrippe = w('Weihnachtskrippe'), tMaria = w('Maria'), tJosef = w('Josef'), tFigur = w('Figur'), tNur = w('Nur', bh.s), tOchsen = w('Ochsen'), tEsel = w('Esel', bh.s),
    tWeisst = w('Weißt'), tBeiden = w('beiden'), tIn = w('In', bbi.s), tBibel = w('Bibel'), tGar = w('gar'), tDa = w('Da', bbi.s), tFutter = w('Futterkrippe', bbi.s),
    tTiere = w('Tiere'), tJesaja = w('Jesaja'), tDer = w('Der', bis.s), tBesitzer = w('Besitzer'), tEsel2 = w('Esel', bis.s), tHerrn = w('Herrn'),
    tItal = w('Italien'), t1223 = w('1223'), tMoench = w('Mönch'), tFranz = w('Franziskus'), tArm = w('arm'), tLesen = w('Lesen'), tKaum = w('kaum'),
    tFels = w('Felsenhöhle'), tFutter2 = w('Futterkrippe', bca.s), tMit = w('Mit', bca.s), tHeu = w('Heu', bca.s), tOchsen2 = w('Ochsen', bca.s), tEsel3 = w('Esel', bca.s),
    tHeilig = w('Heiligen'), tFackeln = w('Fackeln'), tAn = w('An', bni.s), tMesse = w('Messe'), tEiner = w('Einer'), tKind = w('Kind'),
    tIdee = w('Idee'), tBald = w('Bald'), tRiesig = w('riesige'), tManche = w('manche'), tMasch = w('Maschinen'), tBewegt = w('bewegten'),
    tKaiser = w('Kaiser'), t1782 = w('1782'), tDurch = w('durchgriff'), tKrippen = w('Krippen', bba.s), tRaus = w('raus'), tBeamte = w('Beamte'), tKontr = w('kontrollierten'),
    tUnd = w('Und', bho.s), tHolten = w('Holten'), tHause = w('Hause'), tAls = w('Als', bho.s), t1804 = w('1804'), tWohn = w('Wohnzimmern'),
    tVerbot = w('Verbot', bpa.s), tAbg = w('abgeschafft'), tUeber = w('überall'), tUnd2 = w('Und', bpa.s), tOchs = w('Ochs', bpa.s), tStehen = w('Stehen'), tVorne = w('vorne'), tObwohl = w('Obwohl'), tNie = w('nie', bpa.s), tStanden = w('standen');
  KICKS = [{ t: tKrippe, a: 7 }, { t: tMaria, a: 8 }, { t: tJosef, a: 8 }, { t: tFigur, a: 9 }, { t: tOchsen, a: 9 }, { t: tEsel, a: 11 }, { t: tBeiden, a: 6 }, { t: tBibel, a: 6 }, { t: tGar, a: 10 }, { t: tFutter, a: 7 },
    { t: tJesaja, a: 9 }, { t: tBesitzer, a: 6 }, { t: tHerrn, a: 7 }, { t: t1223, a: 9 }, { t: tFranz, a: 7 }, { t: tArm, a: 7 }, { t: tKaum, a: 8 }, { t: tFels, a: 7 }, { t: tFutter2, a: 6 }, { t: tHeu, a: 6 }, { t: tOchsen2, a: 8 }, { t: tEsel3, a: 9 },
    { t: tFackeln, a: 7 }, { t: tMesse, a: 7 }, { t: tKind, a: 11 }, { t: tRiesig, a: 8 }, { t: tMasch, a: 9 }, { t: t1782, a: 11 }, { t: tDurch, a: 12 }, { t: tRaus, a: 13 }, { t: tKontr, a: 8 },
    { t: tHolten, a: 7 }, { t: tHause, a: 9 }, { t: t1804, a: 8 }, { t: tWohn, a: 10 }, { t: tAbg, a: 8 }, { t: tUeber, a: 11 }, { t: tVorne, a: 10 }, { t: tNie, a: 9 }, { t: tStanden, a: 13 }];
  TREMORS = [{ a: tFigur - .1, b: tFigur + .6, amp: 1.6 }, { a: tGar - .1, b: tGar + .6, amp: 1.4 }, { a: tKind - .1, b: tKind + .8, amp: 1.8 }, { a: t1782 - .1, b: tRaus + .9, amp: 2.4 }, { a: tUeber - .1, b: tUeber + .7, amp: 1.6 }, { a: tStanden - .1, b: tStanden + .9, amp: 2.0 }];
  DANGER = [tFigur, tGar, tDurch, tRaus];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), a = a > -10.3 ? a - .4 : a, t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const CAVEL = () => ({ night: .42, gold: .45 }), NIGHTL = () => ({ night: .78, gold: .1 }), GOLDL = () => ({ gold: .6 }), DAYL = () => ({ gold: .2 }), HOMEL = () => ({ night: .35, gold: .4 }), CHURCHL = () => ({ gold: .35 });
  const torchGlow = (x, y, z) => lightPool(x, y, z, 1.4, '255,180,90', .4);
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const trio = (t, o = {}) => { // Krippe mit Ochs und Esel (Greccio)
    if (o.franz !== false) person(franz({ x: o.fx ?? 0, z: -1.35, face: 1, pose: o.fpose || 'idle', expr: o.fexpr || 'smile' }));
    manger(0, -1.6, .95, o.mk ?? 1, o.hay ?? 1);
    if (o.oxk !== 0) ox(-1.05 - (1 - (o.oxk ?? 1)) * 2.4, -1.7, .72, 1, { chew: true, walk: (o.oxk ?? 1) < 1 ? T * 7 : null, wink: o.wink, grin: o.grin });
    if (o.dk !== 0) donkey(1.05 + (1 - (o.dk ?? 1)) * 2.4, -1.72, .8, -1, { walk: (o.dk ?? 1) < 1 ? T * 7 : null, wink: o.wink, grin: o.grin });
  };
  SHOTS = [
    // H1 Die erste Weihnachtskrippe: keine Maria, kein Josef, keine Figur
    { s: 0, e: tNur - .05, light: CAVEL, cam: C(0, tNur, -9.6, -9.0, -2), fx: () => { torchGlow(0, -1.2, -1.6); },
      draw: t => { bgPass({ cave: true }); manger(0, -1.6, .95);
        ghost(.4, () => { person({ c: '#3a5aa8', hat: 'veil', x: -.95, z: -1.65, face: 1, pose: 'hold2', expr: 'smile', h: 1.6, seed: 3 }); person({ c: '#7a5434', hat: 'hood', x: .95, z: -1.66, face: -1, pose: 'idle', expr: 'smile', h: 1.78, seed: 4 }); });
        cross(-.95, -1.1, -1.7, .45, clamp((t - tMaria) / .3, 0, 1)); cross(.95, -1.15, -1.7, .45, clamp((t - tJosef) / .3, 0, 1));
        person(franz({ x: -1.45, z: -2.6, face: 1, pose: t > tFigur ? 'shock' : 'point', expr: t > tFigur ? 'shock' : 'smile' }));
        L1(-.3, 'DIE ERSTE KRIPPE:', .5);
        if (t > tMaria - .1) stampText(0, -4.15, -2.15, tMaria, t > tFigur - .05 ? 'KEINE EINZIGE FIGUR!' : (t > tJosef - .05 ? 'KEINE MARIA, KEIN JOSEF' : 'KEINE MARIA'), .46, '#ff8a6a'); } },
    // H2 Nur Ochs und Esel
    { s: tNur - .05, e: bbi.s, light: CAVEL, cam: C(tNur, bbi.s, -10.0, -9.2, 2), fx: () => { torchGlow(0, -1.2, -1.6); sparkle(-1.0, -1.4, -1.9, tOchsen, .35, 6); sparkle(1.0, -1.6, -1.9, tEsel, .35, 6); },
      draw: t => { bgPass({ cave: true }); trio(t, { oxk: gk(tOchsen - .2), dk: gk(tEsel - .2), fpose: t > tEsel ? 'cheer' : 'idle', fexpr: 'grin' });
        L1(tNur - .05, 'NUR:', .56);
        if (t > tOchsen - .1) stampText(0, -4.15, -2.15, tOchsen, t > tEsel - .05 ? 'OCHS UND ESEL!' : 'EIN OCHSE…', .58, '#ffe14d'); } },
    // B1 Weißt du, warum die beiden in jeder Krippe stehen?
    { s: bbi.s, e: tIn - .05, light: HOMEL, cam: C(bbi.s, tIn, -10.2, -9.4, -2), fx: () => qmarks(0, -2.95, -2.3, tBeiden, 3, .24),
      draw: t => { bgPass({ living: true }); setLayer(-1.6, 0); table(0, -1.6, 2.2, '#7a4e2e'); miniCrib(0, -.82, -1.62, 1.1);
        person(girl({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'neutral' })); person(dad({ x: 1.3, z: -2.62, face: -1, pose: 'idle', expr: 'worried' }));
        L1(tWeisst - .05, 'WEISST DU, WARUM…', .44); L2(t, tBeiden, 'OCHS & ESEL IN JEDER KRIPPE?', .38); } },
    // B2 In der Weihnachtsgeschichte der Bibel kommen sie gar nicht vor
    { s: tIn - .05, e: tDa - .05, light: HOMEL, cam: C(tIn, tDa, -9.8, -9.2, 2), fx: () => flash(tGar, .3, '255,90,80'),
      draw: t => { bgPass({ living: true }); openBook(.2, -2.55, -2.1, 1.7, gk(tIn), 'LUKAS 2');
        ghost(.55, () => { ox(-.75, -2.0, .32, 1); donkey(.95, -2.0, .34, -1); }); cross(-.62, -.45, -2.05, .3, clamp((t - tGar) / .3, 0, 1)); cross(1.0, -.5, -2.05, .3, clamp((t - tGar - .15) / .3, 0, 1));
        person(girl({ x: -1.35, z: -2.6, face: 1, pose: t > tGar ? 'shock' : 'hold', item: t > tGar ? null : 'book', expr: t > tGar ? 'shock' : 'neutral' }));
        L1(tIn, 'IN DER BIBEL:', .5); L2(t, tGar, 'KEIN OCHS, KEIN ESEL!', .48, '#ff5a4a'); } },
    // B3 nur eine Futterkrippe
    { s: tDa - .05, e: bis.s, light: CAVEL, cam: C(tDa, bis.s, -9.6, -9.0, -2), fx: () => { torchGlow(.2, -1.0, -1.6); sparkle(.2, -1.2, -1.9, tFutter, .35, 6); },
      draw: t => { bgPass({ cave: true }); manger(.2, -1.6, 1.15, gk(tDa));
        person(shep({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'smile' }));
        L1(tDa, 'DA STEHT NUR:', .5); L2(t, tFutter, 'EINE FUTTERKRIPPE', .5); } },
    // I1 Prophet Jesaja
    { s: bis.s, e: tDer - .05, light: HOMEL, cam: C(bis.s, tDer, -10.0, -9.2, 2), fx: () => { lightPool(.4, -2.3, -2.1, 1.4, '255,210,130', .35); sparkle(.4, -2.4, -2.2, tJesaja, .4, 7); },
      draw: t => { bgPass({ study: true }); scrollBig(.45, -2.35, -2.1, 1.5, gk(bis.s + .1), 'JESAJA 1,3'); candle(1.3, -.82, -1.7, 1.2); setLayer(-1.6, 0); table(.9, -1.6, 1.4, '#6a4428');
        person(prophet({ x: -1.3, z: -2.6, face: 1, pose: 'point' }));
        L1(bis.s + .05, 'DIE TIERE STAMMEN VOM', .4); L2(t, tJesaja - .2, 'PROPHETEN JESAJA', .48); } },
    // I2 Der Ochse kennt seinen Besitzer und der Esel die Krippe seines Herrn
    { s: tDer - .05, e: bgr.s, light: GOLDL, cam: C(tDer, bgr.s, -10.2, -9.4, -2), fx: () => { sparkle(-1.0, -1.6, -2.2, tBesitzer, .3, 5); sparkle(1.0, -1.4, -2.2, tHerrn, .3, 5); },
      draw: t => { bgPass({ hills: true }); person(farmer({ x: -1.35, z: -2.5, face: 1, pose: 'wave', expr: 'grin' })); ox(-.55, -2.1, .62, -1, { chew: true }); manger(.85, -2.1, .8); donkey(1.15, -2.0, .62, -1);
        L1(tDer, 'DER OCHSE KENNT SEINEN BESITZER', .3); if (t > tEsel2 - .1) L2(t, tEsel2, 'DER ESEL DIE KRIPPE', .48); } },
    // G1 Italien, Weihnachten 1223
    { s: bgr.s, e: tMoench - .05, light: () => ({ gold: .7, night: .2 }), cam: C(bgr.s, tMoench, -11.2, -10.0, 2), fx: () => {},
      draw: t => { bgPass({ hills: true, cave: true }); person(franz({ x: -1.5 + (t - bgr.s) * .4, z: -2.6, face: 1, walk: (t - bgr.s) * 6, expr: 'smile' })); person(shep({ x: 1.35, z: -2.62, face: -1, pose: 'wave', expr: 'smile' }));
        L1(tItal, 'ITALIEN', .56); L2(t, t1223 - .2, 'WEIHNACHTEN 1223', .5); } },
    // G2 Der Mönch Franziskus will zeigen, wie arm Jesus zur Welt kam
    { s: tMoench - .05, e: tLesen - .05, light: () => ({ gold: .6, night: .25 }), cam: C(tMoench, tLesen, -10.2, -9.4, -2), fx: () => sparkle(-1.2, -2.6, -2.3, tFranz, .35, 6),
      draw: t => { bgPass({ hills: true }); person(franz({ x: -1.2, z: -2.6, face: 1, pose: t > tArm - .2 ? 'wave' : 'point', expr: 'grin' }));
        person(vwoman({ x: .6, z: -2.3, face: -1, pose: 'idle', expr: 'smile' })); person(vkid({ x: 1.45, z: -2.62, face: -1, pose: 'idle', expr: 'grin' }));
        L1(tMoench, 'MÖNCH FRANZISKUS', .48); L2(t, tArm - .2, 'WIE ARM JESUS ZUR WELT KAM', .38); } },
    // G3 Lesen konnte hier kaum jemand
    { s: tLesen - .05, e: bca.s, light: () => ({ gold: .55, night: .3 }), cam: C(tLesen, bca.s, -9.8, -9.2, 2), fx: () => qmarks(-.2, -2.9, -2.3, tKaum, 3, .22),
      draw: t => { bgPass({ hills: true }); person(shep({ x: -1.2, z: -2.6, face: 1, pose: 'hold', item: 'book', flip: true, expr: 'worried' })); person(vwoman({ x: 1.25, z: -2.62, face: -1, pose: 'idle', expr: 'worried' }));
        L1(tLesen, 'LESEN KONNTE HIER…', .46); L2(t, tKaum, 'KAUM JEMAND!', .58, '#ff8a6a'); } },
    // C1 In einer Felsenhöhle: Futterkrippe
    { s: bca.s, e: tMit - .05, light: CAVEL, cam: C(bca.s, tMit, -10.4, -9.4, -2), fx: () => { torchGlow(-.2, -1.2, -1.6); if (T > tFutter2) puff(0, -1.6, tFutter2, .25, -.1); },
      draw: t => { bgPass({ cave: true }); manger(0, -1.6, .95, gk(tFutter2 - .1), 0);
        person(franz({ x: -1.35, z: -2.6, face: 1, pose: 'point', expr: 'grin' })); person(noble({ x: 1.35, z: -2.62, face: -1, pose: 'hold', item: 'torch', expr: 'smile' }));
        L1(bca.s, 'IN EINER FELSENHÖHLE', .44); L2(t, tFutter2, 'EINE FUTTERKRIPPE', .5); } },
    // C2 Heu, echter Ochse, echter Esel
    { s: tMit - .05, e: bni.s, light: CAVEL, cam: C(tMit, bni.s, -10.0, -9.4, 2), fx: () => { torchGlow(0, -1.2, -1.6); sparkle(0, -1.1, -1.8, tHeu, .3, 5); },
      draw: t => { bgPass({ cave: true }); trio(t, { franz: false, hay: clamp((t - tHeu + .2) / .4, 0, 1), oxk: clamp((t - tOchsen2 + .9) / 1.0, 0, 1), dk: clamp((t - tEsel3 + .9) / 1.0, 0, 1) });
        person(noble({ x: 1.5, z: -2.75, face: -1, pose: 'cheer', expr: 'grin' }));
        L1(tMit, 'MIT HEU,', .5); if (t > tOchsen2 - .1) L2(t, tOchsen2, t > tEsel3 - .05 ? 'UND EINEM ECHTEN ESEL!' : 'EINEM ECHTEN OCHSEN', .44); } },
    // N1 Heilige Nacht – Leute mit Fackeln
    { s: bni.s, e: tAn - .05, light: NIGHTL, cam: C(bni.s, tAn, -11.0, -9.8, -2), fx: () => { warmGlow(.25, .5, .7); },
      draw: t => { bgPass({ hills: true, cave: true }); const wk = (t - bni.s) * 6;
        for (const [px, pz, mk, sd] of [[-1.9, -1.4, shep, 1], [-.9, -1.9, vwoman, 2], [.0, -2.3, vkid, 3], [.9, -2.6, shep, 4]]) { const xx = px + (t - bni.s) * .35; torchGlow(xx + .2, -1.9, pz); person(mk({ x: xx, z: pz, face: 1, walk: wk + sd, pose: 'hold', item: 'torch', seed: sd * 7, expr: 'smile', c: sd === 4 ? '#6a5a3a' : undefined })); }
        L1(bni.s, 'IN DER HEILIGEN NACHT', .42); L2(t, tFackeln, 'MIT FACKELN', .54); } },
    // N2 Messe an der Krippe
    { s: tAn - .05, e: tEiner - .05, light: CAVEL, cam: C(tAn, tEiner, -10.4, -9.6, 2), fx: () => { torchGlow(0, -1.4, -1.5); warmGlow(.3); },
      draw: t => { bgPass({ cave: true, candles: true }); trio(t, { fx: 0, fpose: 'up', fexpr: 'grin' });
        person(vwoman({ x: -1.45, z: -2.7, face: 1, pose: 'hold2', expr: 'smile' })); person(shep({ x: 1.45, z: -2.72, face: -1, pose: 'hold', item: 'torch', expr: 'smile' }));
        L1(tAn, 'AN DER KRIPPE:', .5); L2(t, tMesse, 'MESSE!', .62); } },
    // N3 ein Kind im Heu gesehen
    { s: tEiner - .05, e: bsp.s, light: CAVEL, cam: C(tEiner, bsp.s, -9.4, -9.0, -2), fx: () => { sparkle(0, -1.0, -1.8, tKind, .4, 8); flash(tKind, .35, '255,240,190'); },
      draw: t => { bgPass({ cave: true }); manger(0, -1.6, 1.0); babyGlow(0, -.92, -1.62, 1.0, clamp((t - tKind + .3) / .5, 0, 1));
        ox(-1.0, -1.7, .65, 1, { chew: true }); donkey(1.0, -1.72, .72, -1);
        person(noble({ x: -1.4, z: -2.6, face: 1, pose: t > tKind ? 'shock' : 'idle', expr: t > tKind ? 'shock' : 'neutral' }));
        L1(tEiner, 'EINER SCHWÖRT SPÄTER:', .44); L2(t, tKind, 'EIN KIND IM HEU!', .54); } },
    // S1 Die Idee verbreitet sich – riesige Kirchenkrippen
    { s: bsp.s, e: tManche - .05, light: CHURCHL, cam: C(bsp.s, tManche, -10.8, -9.6, 2), fx: () => { sparkle(0, -2.4, -1.4, tRiesig, .5, 8); },
      draw: t => { bgPass({ church: true }); miniCrib(0, -.0, -1.2, 2.3, gk(tBald - .2)); angel(-1.2, -2.6, -1.25, .9); angel(1.2, -2.7, -1.25, .9);
        person(vwoman({ x: -1.5, z: -2.7, face: 1, pose: 'cheer', expr: 'grin' })); person(vkid({ x: 1.45, z: -2.72, face: -1, pose: 'cheer', expr: 'grin' }));
        L1(tIdee, 'DIE IDEE VERBREITET SICH', .4); L2(t, tRiesig, 'RIESIGE KRIPPEN IN KIRCHEN', .38); } },
    // S2 mit Maschinen, die sich bewegten
    { s: tManche - .05, e: bba.s, light: CHURCHL, cam: C(tManche, bba.s, -10.2, -9.4, -2), fx: () => sparkle(0, -2.2, -1.6, tMasch, .4, 6),
      draw: t => { bgPass({ church: true }); miniCrib(0, 0, -1.4, 2.0, 1, true);
        person(farmer({ x: -1.45, z: -2.7, face: 1, pose: 'point', expr: 'grin', hat: 'hood' })); person(vkid({ x: 1.45, z: -2.72, face: -1, pose: 'cheer', expr: 'grin' }));
        L1(tManche, 'MANCHE MIT', .5); L2(t, tMasch, 'MASCHINEN!', .62); } },
    // K1 Kaiser Joseph II. 1782 – Verordnung
    { s: bba.s, e: tKrippen - .05, light: () => ({ gold: .05, night: .15 }), cam: C(bba.s, tKrippen, -10.4, -9.4, 2), fx: () => flash(t1782, .35, '255,90,80'),
      draw: t => { bgPass({ church: true, bare: true }); decree(.55, -2.45, -2.1, 1.4, gk(bba.s + .2));
        person(official({ x: -1.3, z: -2.6, face: 1, pose: 'point', expr: 'neutral' }));
        L1(tKaiser, 'KAISERLICHES VERBOT', .46); L2(t, t1782, '1782', .8, '#ff5a4a'); } },
    // K2 Krippen raus aus den Kirchen!
    { s: tKrippen - .05, e: tBeamte - .05, light: () => ({ gold: .05, night: .15 }), cam: C(tKrippen, tBeamte, -10.0, -9.4, -2), fx: () => flash(tRaus, .35, '255,90,80'),
      draw: t => { bgPass({ church: true, bare: true }); const u = clamp((t - tKrippen) / 1.6, 0, 1);
        person(shep({ x: -.3 + u * 1.6, z: -2.45, face: 1, walk: t * 7, pose: 'carry', item: 'cribc', expr: 'worried', c: '#5a5a4a' }));
        person(official({ x: -1.45, z: -2.65, face: 1, pose: 'point', expr: 'neutral' }));
        L1(tKrippen, 'KRIPPEN', .56); L2(t, tRaus, 'RAUS AUS DEN KIRCHEN!', .46, '#ff5a4a'); } },
    // K3 Beamte kontrollierten
    { s: tBeamte - .05, e: bho.s, light: () => ({ gold: .05, night: .2 }), cam: C(tBeamte, bho.s, -9.8, -9.2, 2), fx: () => qmarks(.6, -2.9, -2.3, tKontr, 2, .2),
      draw: t => { bgPass({ church: true, bare: true }); setLayer(-1.8, 0); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = 'rgba(80,60,50,.5)'; X.fillText('· · ·', .6, -.3); X.textAlign = 'left';
        person(official({ x: -.2 + Math.sin(t * 1.5) * .25, z: -2.5, face: 1, pose: 'hold', item: 'glass', expr: 'neutral' })); person(vwoman({ x: 1.45, z: -2.7, face: -1, pose: 'idle', expr: 'worried' }));
        L1(tBeamte, 'BEAMTE', .56); L2(t, tKontr, 'KONTROLLIERTEN DAS', .48); } },
    // W1 Leute holen die Krippen nach Hause
    { s: bho.s, e: tAls - .05, light: () => ({ night: .7, gold: .1 }), cam: C(bho.s, tAls, -10.6, -9.6, -2), fx: () => snowfall(120),
      draw: t => { bgPass({}); const u = (t - bho.s);
        person(farmer({ x: -1.3 + u * .35, z: -2.6, face: 1, walk: u * 6, pose: 'carry', item: 'cribc', expr: 'grin' })); person(fwife({ x: -2.3 + u * .35, z: -2.62, face: 1, walk: u * 6 + 1, pose: 'idle', expr: 'grin' }));
        person(vkid({ x: 1.0 + u * .3, z: -2.4, face: -1, pose: 'cheer', expr: 'grin', c: '#3a6a5a' }));
        L1(tUnd, 'UND DIE LEUTE?', .5); L2(t, tHolten, 'KRIPPE NACH HAUSE!', .5); } },
    // W2 1804 Verbot fällt – Krippe längst im Wohnzimmer
    { s: tAls - .05, e: bpa.s, light: HOMEL, cam: C(tAls, bpa.s, -10.2, -9.4, 2), fx: () => { warmGlow(.4); sparkle(0, -1.6, -1.9, tWohn, .4, 7); },
      draw: t => { bgPass({ home: true }); setLayer(-1.6, 0); table(0, -1.6, 2.2, '#6a4428'); miniCrib(0, -.82, -1.62, 1.1); candle(-.8, -.82, -1.61, 1); candle(.8, -.82, -1.61, 1);
        person(fwife({ x: -1.35, z: -2.6, face: 1, pose: 'hold2', expr: 'smile' })); person(farmer({ x: 1.35, z: -2.62, face: -1, pose: 'cheer', expr: 'grin' }));
        L1(t1804 - .2, '1804: VERBOT AUFGEHOBEN', .38); L2(t, tLaengst(), 'DA STAND SIE LÄNGST IM WOHNZIMMER', .32); } },
    // P1 nicht abgeschafft, sondern überall
    { s: bpa.s, e: tUnd2 - .05, light: HOMEL, cam: C(bpa.s, tUnd2, -10.6, -9.6, -2), fx: () => sparkle(0, -2.2, -2.2, tUeber, .5, 9),
      draw: t => { bgPass({ living: true }); setLayer(-1.6, 0); table(0, -1.6, 2.6, '#7a4e2e'); for (let i = 0; i < 3; i++) miniCrib(-.8 + i * .8, -.82, -1.62, .62, gk(tUeber - .3 + i * .12)); miniCrib(0, -.82, -1.62, 1.0, 1 - clamp((t - tUeber + .3) / .2, 0, 1));
        person(mum({ x: -1.4, z: -2.6, face: 1, pose: t > tUeber ? 'cheer' : 'idle', expr: 'grin' })); person(girl({ x: 1.35, z: -2.6, face: -1, pose: t > tUeber ? 'cheer' : 'idle', expr: 'grin' }));
        L1(tVerbot - .1, 'NICHT ABGESCHAFFT…', .46); L2(t, tUeber, 'SONDERN ÜBERALL!', .54); } },
    // P2 Ochs und Esel: ganz vorne
    { s: tUnd2 - .05, e: tObwohl - .05, light: HOMEL, cam: C(tUnd2, tObwohl, -10.0, -9.2, 2), fx: () => sparkle(0, -1.6, -2.0, tVorne, .4, 7),
      draw: t => { bgPass({ living: true }); miniCrib(0, 0, -1.2, 1.6); ox(-.95, -1.9, .7, 1, { chew: true, grin: true }); donkey(.95, -1.92, .76, -1, { grin: true });
        person(girl({ x: 1.6, z: -2.75, face: -1, pose: 'point', expr: 'grin' }));
        L1(tOchs - .1, 'OCHS UND ESEL?', .5); L2(t, tVorne, 'BIS HEUTE GANZ VORNE!', .48); } },
    // P3 obwohl sie nie in der Weihnachtsgeschichte standen
    { s: tObwohl - .05, e: 999, light: HOMEL, cam: C(tObwohl, tStanden + 2, -9.6, -9.0, -2), fx: () => { flash(tStanden, .25, '255,220,120'); },
      draw: t => { bgPass({ living: true }); openBook(0, -3.05, -2.05, 1.2, 1, 'LUKAS 2');
        ox(-.85, -1.9, .72, 1, { wink: t > tStanden - .1 && t < tStanden + 1.4, grin: true }); donkey(.9, -1.92, .78, -1, { wink: t > tStanden + .1 && t < tStanden + 1.6, grin: true });
        person(dad({ x: -1.38, z: -2.75, face: 1, pose: t > tStanden ? 'shock' : 'idle', expr: t > tStanden ? 'grin' : 'smile' }));
        L1(tObwohl, 'OBWOHL SIE', .5); L2(t, tNie, 'NIE DRINSTANDEN!', .58, '#ffe14d'); } },
  ];
  function tLaengst() { return w('längst', bho.s); }
  for (const sh of SHOTS) sh.capY = sh.capY || 1410;
}
build();
window.render = render;
