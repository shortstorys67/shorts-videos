// Die Weihnachtsgurke – Amerikas „deutscher" Brauch, den in Deutschland kaum jemand kennt
// ---------- hats ----------
const _hatG = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'kepi') { // generic 19th c. soldier cap: tilted blue cylinder + visor
    X.beginPath(); X.moveTo(-.44 * hw, top + .16 * HH); X.lineTo(-.36 * hw, top - .42 * HH); X.lineTo(.32 * hw, top - .32 * HH); X.lineTo(.46 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#2e3e6e', 0, 0); X.fill(); X.stroke();
    rect(-.46 * hw, top + .06 * HH, .92 * hw, .1 * HH); X.fillStyle = col('#1e2a4e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.42 * hw, top + .18 * HH, .28 * hw, .06 * HH, 0, 0, PI); X.fillStyle = col('#141a2e', 0, 0); X.fill(); X.stroke();
    X.restore(); return; }
  if (t === 'curly') { // curly dark hair
    for (let i = 0; i < 7; i++) { const a = PI + i / 6 * PI; ell(Math.cos(a) * .4 * hw, top + .22 * HH + Math.sin(a) * .3 * HH, .14 * hw, .12 * HH); X.fillStyle = col('#3a2418', 0, 0); X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'blond') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .32 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#e8c050', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(.5 * hw, top + .2 * HH); X.quadraticCurveTo(.7 * hw, hy + .1 * HH, .5 * hw, hy + .45 * HH); X.lineTo(.42 * hw, hy); X.closePath(); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'goggles') { // glassblower: headband with goggles
    X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .3 * HH, 0, PI * .95, PI * 2.05); X.fillStyle = col('#6a4a30', 0, 0); X.fill(); X.stroke();
    rect(-.5 * hw, top + .1 * HH, hw, .09 * HH); X.fillStyle = col('#2a2a30', 0, 0); X.fill();
    for (const s of [-1, 1]) { ell(.1 * hw + s * .16 * hw, top + .12 * HH, .12 * hw, .1 * HH); X.fillStyle = 'rgba(120,200,230,.85)'; X.fill(); X.stroke(); }
    X.restore(); return; }
  if (t === 'press') { // reporter: hat with press card
    rect(-.6 * hw, top + .12 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#6a5a44', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.36 * hw, top + .13 * HH); X.lineTo(-.3 * hw, top - .22 * HH); X.quadraticCurveTo(0, top - .12 * HH, .3 * hw, top - .22 * HH); X.lineTo(.36 * hw, top + .13 * HH); X.closePath(); X.fillStyle = col('#7a6a52', 0, 0); X.fill(); X.stroke();
    rect(.08 * hw, top - .14 * HH, .22 * hw, .16 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatG(t, hy, HH, hw, f, lift);
};
// ---------- props ----------
function pickleShape(L, glow = 0) { // centred, horizontal, length L
  const r = L * .2;
  X.beginPath(); X.moveTo(-L / 2 + r, -r);
  for (let i = 0; i <= 8; i++) { const x = -L / 2 + r + i * (L - 2 * r) / 8; X.lineTo(x, -r - Math.sin(i * 1.9) * r * .12); }
  X.arc(L / 2 - r, 0, r, -PI / 2, PI / 2);
  for (let i = 8; i >= 0; i--) { const x = -L / 2 + r + i * (L - 2 * r) / 8; X.lineTo(x, r + Math.sin(i * 2.3) * r * .1); }
  X.arc(-L / 2 + r, 0, r, PI / 2, PI * 1.5); X.closePath();
  const g = X.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#9ae05a'); g.addColorStop(.45, '#4aa83a'); g.addColorStop(1, '#2a6a2a');
  X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = L * .045; X.stroke();
  for (let i = 0; i < 6; i++) { ell(-L * .32 + i * L * .13, (i % 2 ? .3 : -.25) * r, r * .1, r * .1); X.fillStyle = '#2f7a2a'; X.fill(); }
  X.beginPath(); X.ellipse(-L * .05, -r * .5, L * .28, r * .14, -.05, 0, 2 * PI); X.fillStyle = 'rgba(255,255,255,.65)'; X.fill();
  rect(-L / 2 - r * .5, -r * .35, r * .55, r * .7); X.fillStyle = '#d8b040'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = L * .03; X.stroke();
  X.beginPath(); X.arc(-L / 2 - r * .75, 0, r * .25, 0, 2 * PI); X.strokeStyle = '#c8a030'; X.lineWidth = L * .025; X.stroke();
  if (glow > 0) { X.save(); X.globalCompositeOperation = 'screen'; const gg = X.createRadialGradient(0, 0, 0, 0, 0, L); gg.addColorStop(0, `rgba(255,170,60,${.8 * glow})`); gg.addColorStop(1, 'rgba(255,120,30,0)'); X.fillStyle = gg; X.fillRect(-L, -L, 2 * L, 2 * L); X.restore(); }
}
function pickle(x, y, z, L, rot = 0, k = 1, glow = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); pickleShape(L, glow); X.restore(); }
function bauble(x, y, r, c) { ell(x, y, r, r); const g = X.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, col(c, 0, 0)); g.addColorStop(1, col(c, .5, 0)); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = r * .12; X.stroke();
  rect(x - r * .25, y - r * 1.2, r * .5, r * .3); X.fillStyle = '#d8b040'; X.fill(); }
// decorated christmas tree, base at y=0, height 3.4*s
function xtree(x, z, s = 1, o = {}) {
  setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.12, -.35, .24, .35); X.fillStyle = col('#5a3a22'); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  rect(-.32, -.32, .64, .32); X.fillStyle = col('#a8282e'); X.fill(); X.stroke();
  const tiers = [[1.5, -.3, 1.2], [1.2, -1.05, 1.05], [.9, -1.75, .95], [.6, -2.4, .85]];
  for (const [w, yb, h] of tiers) { X.beginPath(); X.moveTo(-w, yb); for (let i = 0; i <= 8; i++) X.lineTo(-w + i * w / 4, yb + (i % 2 ? -.06 : .06)); X.lineTo(0, yb - h * 1.2); X.closePath();
    const g = X.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, col('#2f7a46')); g.addColorStop(.6, col('#246a3c')); g.addColorStop(1, col('#184a2a')); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); }
  // garland of lights
  for (let r = 0; r < 4; r++) { const yb = -.6 - r * .68, w = 1.25 - r * .28; for (let i = 0; i < 7; i++) { const u = i / 6, lx = -w + u * 2 * w, ly = yb - u * .3 + Math.sin(u * PI) * .12;
    const on = .55 + .45 * Math.sin(T * 5 + i * 1.7 + r); ell(lx, ly, .04, .04); X.fillStyle = ['#ffd24a', '#ff6a5a', '#6ad0ff', '#ffffff'][(i + r) % 4]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1; } }
  if (o.baubles !== false) { const B2 = [[-.9, -.55, '#d23a3a'], [.7, -.62, '#f0c030'], [-.2, -.9, '#3a6ad0'], [.4, -1.3, '#d23a3a'], [-.55, -1.45, '#f0c030'], [.1, -1.95, '#c04ac0'], [-.3, -2.3, '#3a6ad0'], [.35, -2.55, '#f0c030']];
    for (const [bx, by, c] of B2) bauble(bx, by, .12, c); }
  // star
  X.save(); X.translate(0, -3.4); X.rotate(Math.sin(T * 1.5) * .06); X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .1 : .24; X.lineTo(Math.sin(j * PI / 5) * rr, -Math.cos(j * PI / 5) * rr); } X.closePath();
  X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore();
  X.restore(); lightPool(x, -3.4 * s, z, .9 * s, '255,220,120', .5);
}
function giftBox(x, y, z, s, k = 1, c = '#d23a3a', rib = '#f0c030') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.5, -.8, 1, .8); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-.56, -.98, 1.12, .2); X.fillStyle = col(c, .2, 0); X.fill(); X.stroke(); rect(-.08, -.98, .16, .98); X.fillStyle = rib; X.fill(); X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * .2, -1.08, .2, .1, sd * .4, 0, 2 * PI); X.fillStyle = rib; X.fill(); X.stroke(); }
  X.restore(); }
function magnifier(x, y, z, s = 1, rot = .5) { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rect(-.04, .2, .08, .45); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, 0, .22, .22); X.fillStyle = 'rgba(190,230,255,.35)'; X.fill(); X.lineWidth = .06; X.strokeStyle = PLUM; X.stroke(); X.lineWidth = .035; X.strokeStyle = '#c8a030'; X.stroke(); X.restore(); }
function ring(x, y, z, r, t0) { if (T < t0) return; const u = (T - t0); setLayer(z, 0); const p = 1 + .08 * Math.sin(u * 9); ell(x, y, r * p * eob(u / .3), r * .7 * p * eob(u / .3));
  X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .055; X.stroke(); }
function fence(z, y = -2.4) { setLayer(z, 0); for (let i = -12; i <= 12; i++) { const x = i * .7; rect(x - .07, y - .2 + rnd(i) * .2, .14, -y + .2); fillInk(col('#4a3624'), 2.4, PLUM); }
  for (const yy of [y + .3, y + 1.1, y + 1.9]) { X.beginPath(); X.moveTo(-9, yy); for (let x = -9; x <= 9; x += .35) X.lineTo(x, yy + Math.sin(x * 3) * .04); X.strokeStyle = col('#6a6a72'); X.lineWidth = .03; X.stroke(); } }
function tent(x, z, s = 1) { setLayer(z); X.beginPath(); X.moveTo(x - 1.6 * s, 0); X.lineTo(x, -1.8 * s); X.lineTo(x + 1.6 * s, 0); X.closePath(); fillInk(col('#cfc3a4'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .3 * s, 0); X.lineTo(x, -.9 * s); X.lineTo(x + .3 * s, 0); X.closePath(); X.fillStyle = col('#3a3226'); X.fill(); }
function campfire(x, z) { setLayer(z, 0); for (const a of [-.4, .4]) { X.save(); X.translate(x, -.06); X.rotate(a); rect(-.35, -.05, .7, .1); X.fillStyle = col('#5a3a22'); X.fill(); X.restore(); }
  for (let i = 0; i < 3; i++) { const fl = 1 + Math.sin(T * 12 + i * 2) * .15; X.beginPath(); X.ellipse(x + (i - 1) * .1, -.25, .1, .25 * fl, 0, 0, 2 * PI); X.fillStyle = ['#ff8a2a', '#ffc84a', '#ff6a2a'][i]; X.fill(); }
  lightPool(x, -.3, z, 2.2, '255,150,60', .55); }
function crate(x, z, s = 1, txt = '', open = 0) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.6, -.8, 1.2, .8); fillInk(col('#b08a5a'), 2.6, PLUM); X.beginPath(); for (const yy of [-.55, -.28]) { X.moveTo(-.6, yy); X.lineTo(.6, yy); } X.strokeStyle = col('#8a6a3e'); X.lineWidth = .025; X.stroke();
  if (txt) { X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#3a2416'); X.fillText(txt, 0, -.36); X.textAlign = 'left'; }
  X.save(); X.translate(-.6, -.8); X.rotate(-open * 1.9); rect(0, -.08, 1.2, .08); fillInk(col('#c49a64'), 2.4, PLUM); X.restore();
  X.restore(); }
function glassThing(kind, x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y + Math.sin(T * 3 + x) * .04); X.scale(s * k, s * k);
  if (kind === 'apple') { bauble(0, 0, .3, '#d8302e'); X.beginPath(); X.moveTo(0, -.3); X.lineTo(.05, -.45); X.strokeStyle = '#5a3a22'; X.lineWidth = .05; X.stroke(); }
  if (kind === 'nut') { ell(0, 0, .26, .3); const g = X.createRadialGradient(-.1, -.1, .02, 0, 0, .3); g.addColorStop(0, '#fff6c0'); g.addColorStop(.3, '#e0b040'); g.addColorStop(1, '#9a6a1a'); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(.08, 0, 0, .3); X.strokeStyle = '#8a5a14'; X.lineWidth = .025; X.stroke(); }
  if (kind === 'pear') { X.beginPath(); X.moveTo(0, -.34); X.bezierCurveTo(.18, -.3, .12, -.05, .28, .12); X.bezierCurveTo(.36, .36, -.36, .36, -.28, .12); X.bezierCurveTo(-.12, -.05, -.18, -.3, 0, -.34); X.closePath();
    const g = X.createRadialGradient(-.1, 0, .02, 0, .1, .35); g.addColorStop(0, '#ffffd0'); g.addColorStop(.3, '#e8d040'); g.addColorStop(1, '#a89a1a'); X.fillStyle = g; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); }
  if (kind === 'carrot') { X.beginPath(); X.moveTo(-.1, -.3); X.lineTo(.1, -.3); X.lineTo(0, .4); X.closePath(); X.fillStyle = '#f08a2a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    for (const a of [-.4, 0, .4]) { X.beginPath(); X.moveTo(0, -.3); X.lineTo(Math.sin(a) * .15, -.5); X.strokeStyle = '#4aa83a'; X.lineWidth = .05; X.stroke(); } X.beginPath(); X.ellipse(-.03, -.1, .03, .12, 0, 0, 2 * PI); X.fillStyle = 'rgba(255,255,255,.6)'; X.fill(); }
  X.restore(); }
function banner(x, y, z, txt, size = .28, k = 1, c = '#f6efdc', tc = '#2a6a2a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, 1);
  X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width + size * 1.4; X.beginPath(); X.moveTo(-w / 2, -size); X.lineTo(w / 2, -size); X.lineTo(w / 2 - size * .3, 0); X.lineTo(w / 2, size * .6); X.lineTo(-w / 2, size * .6); X.lineTo(-w / 2 + size * .3, 0); X.closePath();
  X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = size * .1; X.stroke(); X.textAlign = 'center'; X.fillStyle = tc; X.fillText(txt, 0, size * .3); X.textAlign = 'left'; X.restore(); }
function furnace(x, z) { setLayer(z, 0); rect(x - 1.1, -2.4, 2.2, 2.4); fillInk(col('#7a4a3a'), 2.8, PLUM);
  for (let r = 0; r < 6; r++) for (let c2 = 0; c2 < 4; c2++) { rect(x - 1.1 + c2 * .55 + (r % 2) * .27, -2.4 + r * .4, .55, .4); X.strokeStyle = col('#5a3428'); X.lineWidth = .02; X.stroke(); }
  X.beginPath(); X.arc(x, -1.0, .5, PI, 2 * PI); X.lineTo(x + .5, -.5); X.lineTo(x - .5, -.5); X.closePath(); const fl = .85 + .15 * Math.sin(T * 9); X.fillStyle = `rgb(255,${Math.round(150 * fl)},40)`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  lightPool(x, -1.0, z, 3.2, '255,140,40', .55); }
function shelf(x, z, w = 3) { setLayer(z, 0); for (let i = 0; i < 3; i++) { rect(x - w / 2, -1.2 - i * .7, w, .07); fillInk(col('#7a4e2e'), 2, PLUM);
  for (let j = 0; j < 7; j++) { const bx = x - w / 2 + .25 + j * (w - .5) / 6; if (i === 0) glassThing(['apple', 'nut', 'pear', 'carrot'][j % 4], bx, -1.42, z, .5); else { setLayer(z, 0); bauble(bx, -1.36 - i * .7, .1, ['#d23a3a', '#f0c030', '#3a6ad0', '#c04ac0'][(j + i) % 4]); } } } }
function ship(x, z, s = 1) { setLayer(z); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(-3, -1.2); X.lineTo(3.2, -1.2); X.lineTo(2.6, 0); X.lineTo(-2.6, 0); X.closePath(); fillInk(col('#3a2a2a'), 2.6, PLUM);
  rect(-1.2, -2.4, 2.4, 1.2); fillInk(col('#e9e2d2'), 2.4, PLUM); rect(-.4, -3.6, .6, 1.2); fillInk(col('#c8382e'), 2.4, PLUM);
  for (let i = 0; i < 4; i++) { const u = ((T * .3 + i / 4) % 1); ell(-.1 + u * 1.2, -3.8 - u * 2, .3 + u * .5, .25 + u * .4); X.fillStyle = `rgba(80,80,90,${.6 * (1 - u)})`; X.fill(); }
  X.restore(); }
function water(z) { setLayer(z); rect(-60, -.05, 120, 40); X.fillStyle = col('#3a6a9a'); X.fill(); X.beginPath(); for (let i = 0; i < 40; i++) { const x = -30 + i * 1.5 + Math.sin(T + i) * .2; X.moveTo(x, .3 + (i % 3) * .5); X.lineTo(x + .6, .3 + (i % 3) * .5); } X.strokeStyle = col('#8abada'); X.lineWidth = .06; X.stroke(); }

// ---------- worlds ----------
function usRoom() { room({ wall: '#8a3a3a', wall2: '#7a3232', wx: 3.4 }); garland(8, -4.4, -8, 8);
  setLayer(8, 0); rect(-4.6, -1.9, 2.4, 1.9); fillInk(col('#a89a8a'), 2.6, PLUM); rect(-4.2, -1.3, 1.6, 1.3); X.fillStyle = col('#2a1a14'); X.fill(); lightPool(-3.4, -.6, 8, 1.4, '255,150,60', .4);
  for (let i = 0; i < 3; i++) { const sx = -4.3 + i * .7; rect(sx, -1.85, .35, .55); fillInk(col(['#d23a3a', '#2f7a46', '#f6f4f0'][i]), 2, PLUM); } }
function deRoom() { room({ wall: '#6a7a5a', wall2: '#5e6e50', wx: -3.4 }); setLayer(8, 0); rect(2.2, -4.2, 1.6, 1.1); fillInk(col('#e9dfc4'), 2.4, PLUM); ell(3.0, -3.65, .35, .3); X.fillStyle = col('#7a9a6a'); X.fill(); }
function camp() { sky(); ridge(1800, '#2a3058', -40, 50, 0.0026, 5.3, .3); lawn(600, '#3a3a30'); for (const [x, z] of [[-9, 30], [-3, 34], [4, 32], [11, 36]]) tent(x, z, 1.4); lawn(20, '#46443a'); }
function harbor() { sky(); ridge(1800, '#7a8aa8', -40, 50, 0.0026, 5.3, .3); water(120); ship(-14, 80, 3); lawn(40, '#a08a6a');
  setLayer(30); for (let i = 0; i < 6; i++) { const x = -10 + i * 4.2, h = 5 + rnd(i) * 2; rect(x - 1.8, -h, 3.6, h); fillInk(col(['#b06a52', '#c49a74', '#8a6a7a'][i % 3]), 2.4, PLUM); for (const wx of [-.8, .8]) { rect(x + wx - .4, -h + 1, .8, .9); X.fillStyle = col('#3a3456'); X.fill(); } }
  lawn(14, '#b89a72'); }
function shopIn() { room({ wall: '#a87a4a', wall2: '#9a6e40', wx: 3.6 }); shelf(-2.6, 6, 3.4); }
function michigan() { village(); setLayer(30); }
function deStreet() { street(); }
function workshop() { room({ wall: '#4a3a3a', wall2: '#40302f', wx: -3.6 }); furnace(2.6, 5); }
function farWorld(o = {}) { if (o.us) return usRoom(); if (o.de) return deRoom(); if (o.camp) return camp(); if (o.harbor) return harbor(); if (o.shop) return shopIn();
  if (o.mi) return michigan(); if (o.street) return deStreet(); if (o.work) return workshop(); return room(o); }

// ---------- items ----------
const _itemG = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'pickle') { X.save(); X.translate(r[0] + .1, r[1] - .05); X.rotate(-.9); pickleShape(.42, p.glow || 0); X.restore(); return; }
  if (t === 'bigpickle') { X.save(); X.translate((l[0] + r[0]) / 2, Math.min(l[1], r[1]) - .3); X.rotate(-.2); pickleShape(1.1); X.restore(); return; }
  if (t === 'clip') { X.save(); X.translate(l[0] + .05, l[1] - .1); rect(-.14, -.2, .28, .38); X.fillStyle = col('#8a5a34', 0, 0); X.fill(); X.stroke(); rect(-.1, -.15, .2, .3); X.fillStyle = '#ffffff'; X.fill();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.07, -.1 + i * .07); X.lineTo(.07, -.1 + i * .07); } X.lineWidth = .012; X.stroke(); X.restore(); X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .1, r[1] - .2); X.lineWidth = .03; X.stroke(); return; }
  if (t === 'mag') { X.save(); X.translate(r[0] + .12, r[1] - .25); X.rotate(.4); rect(-.04, .2, .08, .45); X.fillStyle = col('#5a3a22', 0, 0); X.fill(); X.lineWidth = .03; X.strokeStyle = PLUM; X.stroke();
    ell(0, 0, .22, .22); X.fillStyle = 'rgba(190,230,255,.35)'; X.fill(); X.lineWidth = .06; X.stroke(); X.lineWidth = .035; X.strokeStyle = '#c8a030'; X.stroke(); X.restore(); return; }
  if (t === 'blowpipe') { const f0 = p.face || 1; X.save(); X.translate(0, 0); const y0 = -1.6 * h / 1.75; X.beginPath(); X.moveTo(.15, y0); X.lineTo(1.3, y0 + .25); X.strokeStyle = col('#7a7a82', 0, 0); X.lineWidth = .045; X.stroke();
    X.translate(1.3 + .25 * (p.blow || 1), y0 + .3); X.rotate(.15); X.scale(p.blow || 1, p.blow || 1); pickleShape(.5, p.glow ?? .8); X.restore(); return; }
  return _itemG(t, hands, h, p);
};

// ---------- characters ----------
const usDad = (o) => Object.assign({ c: '#c8282e', hat: 'hair', belt: null, shoe: '#2a1a14', seed: 21, h: 1.82, expr: 'grin' }, o);
const usMom = (o) => Object.assign({ c: '#2a7a8a', hat: 'blond', belt: null, shoe: '#2a1a14', seed: 23, h: 1.7, expr: 'smile' }, o);
const usKid = (o) => Object.assign({ kid: true, h: 1.15, c: '#2f8a4a', hat: 'beanie', belt: null, shoe: '#4a2a1e', seed: 27, expr: 'grin' }, o);
const usKid2 = (o) => usKid(Object.assign({ c: '#e0a030', hat: 'curly', seed: 29 }, o));
const deMan = (o) => Object.assign({ c: '#5a6a8a', hat: 'cap', belt: null, shoe: '#2a1e16', seed: 33, h: 1.8, expr: 'neutral', must: '#6a4a30' }, o);
const deWoman = (o) => Object.assign({ c: '#8a4a6a', hat: 'bun', belt: null, shoe: '#2a1e16', seed: 35, h: 1.68, expr: 'neutral' }, o);
const soldier = (o) => Object.assign({ c: '#34467a', hat: 'kepi', belt: '#5a3a22', shoe: '#1e1410', seed: 41, h: 1.76, expr: 'worried', must: '#8a5a30' }, o);
const guard = (o) => soldier(Object.assign({ c: '#7a7a7a', seed: 43, expr: 'neutral', must: null }, o));
const merchant = (o) => Object.assign({ c: '#3a3446', hat: 'tophat', belt: null, shoe: '#1e1410', seed: 45, h: 1.8, expr: 'grin', must: '#3a2a20' }, o);
const reporter = (o) => Object.assign({ c: '#8a6a4a', hat: 'press', belt: '#4a3424', shoe: '#2a1e16', seed: 47, h: 1.76, expr: 'smile', item: 'clip', pose: 'hold' }, o);
const blower = (o) => Object.assign({ c: '#6a5a4a', hat: 'goggles', belt: '#3a2a20', shoe: '#2a1e16', seed: 49, h: 1.76, expr: 'smile', must: '#5a3a22' }, o);
const fan = (o) => Object.assign({ c: '#2f8a4a', hat: 'wool', belt: null, shoe: '#2a1e16', seed: 51, h: 1.72, expr: 'grin', pose: 'cheer' }, o);

// auto-fit text labels to the visible width (~3.2 m at the label layer)
const _label0 = label, _stamp0 = stampText, _bub0 = bubbleText;
function fitSize(txt, size, maxW = 3.1) { X.save(); X.font = `800 ${size}px Poppins`; const w = X.measureText(txt).width; X.restore(); return w > maxW ? size * maxW / w : size; }
label = (x, y, z, t0, txt, size = .3, fill = '#ffe14d') => _label0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size), fill);
stampText = (x, y, z, t0, txt, size = .45, c = '#ff5a4a') => _stamp0(cam.x + (x - cam.x) * .3, y, z, t0, txt, fitSize(txt, size, 2.4), c);
bubbleText = (x, y, z, t0, txt, s = 1, fill, tc) => { const w = fitSize(txt, .62, 3.2 / s) / .62; _bub0(x, y, z, t0, txt, s * w, fill, tc); };
// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), br = B('rule'), bw = B('why'), bl = B('legend'), bs = B('shop'), bi = B('hit'), bu = B('survey'), bp = B('payoff');
  const tMil = w('Millionen'), tGurke = w('Gurke'), tBaum = w('Weihnachtsbaum'), tUnd = w('Und'), tSicher = w('sicher'), tDeutsch = w('deutscher'), tAlt = w('alter'), tBrauch = w('Brauch'), tNur = w('Nur'), tDeutschen = w('Deutschen'), tNichts = w('nichts'),
    tGruene = w('grüne', br.s), tGlas = w('Glas', br.s), tVers = w('versteckt'), tWer = w('Wer', br.s), tMorgen = w('Weihnachtsmorgen'), tFindet = w('findet'), tExtra = w('Extra-Geschenk'), tOder = w('Oder'), tAusp = w('auspacken'),
    tWeiss = w('Weißt'), tGurke3 = w('Gurke', bw.s), tGruen = w('Grün'), tGruenen = w('grünen'), tPerf = w('perfekte'), tVersteck = w('Versteck'),
    tWoher = w('woher'), tLeg = w('Legende', bl.s), tBayern = w('Bayern'), tBk = w('Bürgerkrieg'), tEr = w('Er', bl.s), tGef = w('Gefangenschaft'), tKrank = w('krank'), tEr2 = w('Er', tKrank), tSauer = w('saure'), tUnd3 = w('Und', tSauer), tGesund = w('gesund'), tBew = w('Beweise'), tKeine = w('keine', bl.s),
    tWahr = w('Wahrscheinlicher'), t1880 = w('1880'), tWool = w('Woolworth'), tDeu2 = w('Deutschland', bs.s), tAmerika = w('Amerika', bs.s), tFr = w('Früchte'), tNuesse = w('Nüsse'), tGem = w('Gemüse'), tUnd4 = w('Und', tGem), tGeschichte = w('Geschichte', bs.s), tBesser = w('besser'),
    tHit = w('Hit'), tMich = w('Michigan'), tWelt = w('Welthauptstadt'), tWg = w('Weihnachtsgurke', bi.s), tFest = w('Gurkenfest'),
    tInD = w('Deutschland', bu.s), t2016 = w('2016'), tUmfr = w('Umfrage'), t91 = w('91'), tNie = w('nie', bu.s), tGehoert = w('gehört'), tNur2 = w('Nur', bu.s), t2 = w('2', bu.s), tHaengen = w('hängen', bu.s),
    tDeutschest = w('deutscheste'), tAmer = w('Amerikas'), tEins = w('eins'), tAmerik = w('amerikanisch'), tNur3 = w('Nur', bp.s), tGlasG = w('Glasgurken'), tHeute = w('heute', bp.s), tDeu3 = w('Deutschland', bp.s), tGebl = w('geblasen'), tFuer = w('Für', bp.s), tAmi = w('Amerikaner', bp.s);
  KICKS = [{ t: tMil, a: 8 }, { t: tGurke, a: 12 }, { t: tDeutsch, a: 9 }, { t: tBrauch, a: 7 }, { t: tDeutschen, a: 8 }, { t: tNichts, a: 14 }, { t: tGlas, a: 6 }, { t: tVers, a: 8 }, { t: tFindet, a: 8 }, { t: tExtra, a: 10 }, { t: tAusp, a: 7 },
    { t: tGurke3, a: 9 }, { t: tGruen, a: 6 }, { t: tVersteck, a: 11 }, { t: tLeg, a: 9 }, { t: tBayern, a: 7 }, { t: tBk, a: 9 }, { t: tGef, a: 10 }, { t: tKrank, a: 10 }, { t: tSauer, a: 8 }, { t: tGesund, a: 10 }, { t: tBew, a: 12 },
    { t: t1880, a: 10 }, { t: tWool, a: 7 }, { t: tFr, a: 6 }, { t: tNuesse, a: 6 }, { t: tGem, a: 6 }, { t: tBesser, a: 11 }, { t: tHit, a: 9 }, { t: tWelt, a: 10 }, { t: tFest, a: 12 },
    { t: t2016, a: 8 }, { t: t91, a: 14 }, { t: tGehoert, a: 8 }, { t: t2, a: 10 }, { t: tDeutschest, a: 7 }, { t: tAmerik, a: 15 }, { t: tGebl, a: 8 }, { t: tAmi, a: 12 }];
  TREMORS = [{ a: tNichts - .1, b: tNichts + .8, amp: 2.4 }, { a: tGef - .1, b: tKrank + .7, amp: 2.2 }, { a: tBew - .1, b: tBew + .8, amp: 2.6 }, { a: t91 - .1, b: t91 + .9, amp: 2.6 }, { a: tAmerik - .1, b: tAmerik + .9, amp: 3 }];
  DANGER = [tNichts, tKrank, tBew, t91];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const L1 = -4.6, L2 = -3.95, LZ = -2.2;
  SHOTS = [
    // 0 millions of Americans hang a pickle on the tree
    { s: 0, e: tUnd - .05, light: () => ({ night: .35, gold: .3 }), cam: C(0, tUnd, -10.4, -9.4, -2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(.9, -2.1, .85);
        const u = ramp(t, tGurke - .9, .9), hx = lerp(-.4, .35, u), hy = lerp(-1.9, -2.15, u);
        person(usDad({ x: -.9, z: -2.6, face: 1, pose: u < 1 ? 'point' : 'cheer', expr: t > tGurke ? 'grin' : 'smile' }));
        pickle(u < 1 ? hx : .55, u < 1 ? hy : -1.95 + Math.sin(T * 3) * .03, -2.15, .5, u < 1 ? -.6 : .25, 1, 0);
        person(usKid({ x: -.2, z: -2.7, face: 1, pose: 'up' }));
        if (t > tMil - .1) label(0, L1, LZ, tMil, 'MILLIONEN AMERIKANER', .32, '#ffffff');
        if (t > tGurke - .1) { stampText(0, L2, -2.1, tGurke, 'EINE GURKE?!', .48, '#8aff6a'); sparkle(.55, -1.95, -2.15, tGurke, .5, 6); } } },
    // 1 they are sure: old German custom
    { s: tUnd - .05, e: tNur - .05, light: () => ({ night: .35, gold: .3 }), cam: C(tUnd, tNur, -9.6, -8.9, 2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(1.2, -2.0, .85); pickle(.95, -1.7, -2.05, .45, .25);
        person(usDad({ x: -.5, z: -2.6, face: 1, pose: t > tDeutsch ? 'wave' : 'point', expr: 'grin' })); person(usMom({ x: .35, z: -2.65, face: -1, pose: 'hold', expr: 'smile' }));
        if (t > tSicher - .1) label(0, L1, LZ, tSicher, 'GANZ SICHER:', .34, '#ffffff');
        if (t > tAlt - .1) stampText(0, L2, -2.1, tAlt, 'ALTER DEUTSCHER BRAUCH!', .3, '#ffe14d'); } },
    // 2 only the Germans know nothing about it
    { s: tNur - .05, e: br.s, light: () => ({ gold: .25 }), cam: C(tNur, br.s, -10.0, -9.0, -2),
      draw: t => { bgPass({ de: true }); xtree(0, -1.9, .8); const sh = t > tNichts - .1;
        person(deMan({ x: -1.0, z: -2.6, face: 1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'neutral' })); person(deWoman({ x: 1.0, z: -2.6, face: -1, pose: sh ? 'shock' : 'idle', expr: sh ? 'shock' : 'neutral' }));
        if (t > tDeutschen - .1) label(0, L1, LZ, tDeutschen, 'UND DIE DEUTSCHEN?', .34, '#ffffff');
        if (sh) { stampText(0, L2, -2.1, tNichts, 'KEINE AHNUNG!', .44, '#ff5a4a'); qmarks(-1.0, -2.55, -2.3, tNichts, 3, .3); qmarks(1.0, -2.45, -2.3, tNichts + .15, 3, .3); } } },
    // 3 glass pickle hidden deep in the tree
    { s: br.s, e: tWer - .05, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: br.s, x: .1, y: -1.6, z: -9.4, hy: 250, roll: -1 }, { t: tWer, x: .2, y: -1.7, z: -8.6, hy: 245, roll: 1 }]),
      draw: t => { bgPass({ us: true }); warmGlow(.3); xtree(.75, -2.0, 1.0);
        const u = ramp(t, tVers - .8, .9), px = lerp(-.3, .7, u), py = lerp(-2.0, -1.55, u);
        person(usMom({ x: -.8, z: -2.6, face: 1, pose: u < 1 ? 'point' : 'hold', expr: 'grin' }));
        pickle(px, py, -2.05, .45, lerp(-.8, .3, u), eob((t - tGruene + .2) / .3), u > .95 ? 0 : 0);
        if (t > tGlas - .1) label(0, L1, LZ, tGlas, 'GURKE AUS GLAS', .36, '#8aff6a');
        if (t > tVers - .1) stampText(0, L2, -2.1, tVers, 'TIEF IM BAUM VERSTECKT', .28, '#ffe14d'); } },
    // 4 first to find it gets an extra present
    { s: tWer - .05, e: bw.s, light: () => ({ gold: .55 }), cam: C(tWer, bw.s, -10.2, -9.4, 2),
      draw: t => { bgPass({ us: true }); warmGlow(.5); xtree(1.1, -2.0, .85); const f = t > tFindet;
        if (!f) pickle(1.0, -1.45, -2.05, .4, .3);
        person(usKid({ x: -.3, z: -2.6, face: 1, pose: f ? 'cheer' : 'idle', item: f ? 'pickle' : 'mag', walk: f ? null : t * 7, expr: f ? 'grin' : 'smile' }));
        person(usKid2({ x: -1.3, z: -2.7, face: 1, pose: f ? 'shock' : 'point', expr: f ? 'shock' : 'smile' }));
        giftBox(.55, 0, -2.3, .55, eob((t - tExtra) / .35), '#3a6ad0', '#f0c030'); giftBox(.95, 0, -2.25, .4, eob((t - tExtra - .15) / .35));
        if (t > tMorgen - .1) label(0, L1, LZ, tMorgen, 'WEIHNACHTSMORGEN', .34, '#ffffff');
        if (t > tExtra - .1) { stampText(0, L2, -2.1, tExtra, 'EXTRA-GESCHENK!', .4, '#ffe14d'); sparkle(.6, -.6, -2.3, tExtra, .5, 7); }
        if (t > tOder - .1) label(0, -3.35, LZ, tOder, 'ODER: ZUERST AUSPACKEN', .26, '#8aff6a'); } },
    // 5 why a pickle? green in green
    { s: bw.s, e: bl.s, light: () => ({ night: .3, gold: .2 }), cam: t => keys(t, [{ t: bw.s, x: .2, y: -1.8, z: -8.6, hy: 250, roll: 0 }, { t: tGruen, x: .2, y: -1.7, z: -7.4, hy: 250, roll: 2 }, { t: bl.s, x: .25, y: -1.65, z: -6.9, hy: 250, roll: -2 }]),
      draw: t => { bgPass({ us: true }); xtree(.2, -2.0, 1.1); pickle(.45, -1.5, -2.05, .45, .35);
        person(usKid2({ x: -.9, z: -2.6, face: 1, pose: 'hold', item: 'mag', expr: t > tVersteck ? 'grin' : 'worried' }));
        if (t > tWeiss - .1) qmarks(-.9, -1.8, -2.3, tWeiss, 3, .28);
        if (t > tGurke3 - .1) label(0, L1 + .5, LZ, tGurke3, 'WARUM EINE GURKE?', .25, '#ffffff');
        if (t > tGruen - .1) stampText(0, L2 + .4, -2.1, tGruen, 'GRÜN IM GRÜNEN', .28, '#8aff6a');
        if (t > tPerf - .1) ring(.45, -1.5, -2.05, .38, tPerf);
        if (t > tVersteck - .1) label(.1, -.55, -2.2, tVersteck, 'PERFEKTES VERSTECK', .22, '#ffe14d'); } },
    // 6 legend: Bavarian soldier in US civil war
    { s: bl.s, e: tEr - .05, light: () => ({ night: .6 }), cam: C(bl.s, tEr, -10.4, -9.6, -2),
      draw: t => { bgPass({ camp: true }); campfire(1.2, -2.0);
        person(soldier({ x: -.4, z: -2.6, face: 1, pose: 'idle', expr: 'neutral', item: 'spear' }));
        if (t > tLeg - .1) stampText(0, L1, -2.1, tLeg, 'DIE LEGENDE', .42, '#ffe14d');
        if (t > tBayern - .1) label(0, L2, LZ, tBayern, 'SOLDAT AUS BAYERN', .32, '#ffffff');
        if (t > tBk - .1) label(0, -3.35, LZ, tBk, 'US-BÜRGERKRIEG', .3, '#ff8a6a'); } },
    // 7 captured and seriously ill
    { s: tEr - .05, e: tEr2 - .05, light: () => ({ night: .65 }), cam: C(tEr, tEr2, -9.6, -8.9, 2),
      draw: t => { bgPass({ camp: true }); fence(-1.6);
        person(guard({ x: 1.6, z: -2.0, face: -1, pose: 'idle', item: 'spear' }));
        person(soldier({ x: -.3, z: -2.6, face: 1, pose: 'idle', lean: t > tKrank ? 14 : 0, expr: t > tKrank ? 'worried' : 'neutral', c: '#4a5272' }));
        if (t > tGef - .1) stampText(0, L1, -2.1, tGef, 'GEFANGEN', .48, '#ff5a4a');
        if (t > tKrank - .1) label(0, L2, LZ, tKrank, 'SCHWER KRANK', .4, '#ffffff'); } },
    // 8 asks for a sour pickle — and recovers
    { s: tEr2 - .05, e: tBew - .05, light: () => ({ night: .6 }), cam: C(tEr2, tBew, -9.4, -8.8, -2),
      draw: t => { bgPass({ camp: true }); fence(-1.6); campfire(1.4, -2.2); const ok = t > tGesund;
        person(soldier({ x: -.5, z: -2.6, face: 1, pose: ok ? 'cheer' : 'hold', lean: ok ? 0 : 12, expr: ok ? 'grin' : 'worried', item: t > tUnd3 ? 'pickle' : null, c: '#4a5272' }));
        if (t > tSauer - .4 && t < tUnd3) bubbleText(.1, -3.0, -2.3, tSauer - .4, 'Saure Gurke, bitte…', .8);
        if (ok) { sparkle(-.5, -2.0, -2.3, tGesund, .6, 8); stampText(0, L2, -2.1, tGesund, 'WIEDER GESUND!', .42, '#8aff6a'); } } },
    // 9 no evidence
    { s: tBew - .05, e: bs.s, light: () => ({ night: .6 }), cam: C(tBew, bs.s, -9.8, -9.2, 2),
      draw: t => { bgPass({ camp: true }); fence(-1.6);
        person(soldier({ x: -.5, z: -2.6, face: 1, pose: 'cheer', expr: 'grin', item: 'pickle', c: '#4a5272' }));
        if (t > tBew - .1) label(0, L1, LZ, tBew, 'BEWEISE?', .5, '#ffffff');
        if (t > tKeine - .1) { stampText(0, L2, -2.1, tKeine, 'KEINE!', .6, '#ff5a4a'); crossMark(-.5, -2.0, -2.2, tKeine + .1, .6); qmarks(-.5, -2.6, -2.3, tKeine, 3, .3); } } },
    // 10 more likely: around 1880 Woolworth imports German glass ornaments
    { s: bs.s, e: tFr - .05, light: () => ({ gold: .15 }), cam: C(bs.s, tFr, -10.6, -9.6, -2),
      draw: t => { bgPass({ harbor: true });
        const u = ramp(t, tDeu2 - .3, 1.0); crate(-.2, -2.25, .9, 'GLAS · ZERBRECHLICH'); crate(lerp(2.6, 1.0, u), -2.3, .8, 'AUS DEUTSCHLAND');
        person(merchant({ x: -1.3, z: -2.6, face: 1, pose: t > tAmerika ? 'cheer' : 'point' }));
        if (t > tWahr - .1) label(0, L1, LZ, tWahr, 'WAHRSCHEINLICHER:', .32, '#ffffff');
        if (t > t1880 - .1) stampText(0, L2, -2.1, t1880, 'UM 1880', .5, '#ffe14d');
        if (t > tWool - .1) label(0, -3.35, LZ, tWool, 'HÄNDLER IN DEN USA', .28, '#8ad0ff'); } },
    // 11 fruits, nuts and vegetables of glass
    { s: tFr - .05, e: tUnd4 - .05, light: () => ({ gold: .3 }), cam: C(tFr, tUnd4, -9.4, -8.8, 2),
      draw: t => { bgPass({ shop: true }); crate(0, -2.3, 1.1, 'AUS DEUTSCHLAND', ramp(t, tFr - .3, .4));
        glassThing('apple', -.8, -2.3, -2.25, 1, eob((t - tFr) / .35)); glassThing('pear', -.3, -2.6, -2.25, 1, eob((t - tFr - .2) / .35));
        glassThing('nut', .25, -2.4, -2.25, 1, eob((t - tNuesse) / .35)); glassThing('carrot', .8, -2.5, -2.25, 1, eob((t - tGem) / .35)); pickle(.1, -1.75, -2.2, .55, -.2, eob((t - tGem - .2) / .35));
        for (const [tt, x, y] of [[tFr, -.8, -2.3], [tNuesse, .25, -2.4], [tGem, .8, -2.5]]) sparkle(x, y, -2.25, tt, .4, 5);
        if (t > tFr - .1) label(0, L1, LZ, tFr, 'FRÜCHTE · NÜSSE · GEMÜSE', .26, '#ffffff');
        if (t > tGem - .1) stampText(0, L2, -2.1, tGem, 'ALLES AUS GLAS', .38, '#8ad0ff'); } },
    // 12 a glass pickle sells better with a story
    { s: tUnd4 - .05, e: bi.s, light: () => ({ gold: .45 }), cam: C(tUnd4, bi.s, -9.8, -9.0, -2),
      draw: t => { bgPass({ shop: true }); warmGlow(.3);
        person(merchant({ x: -.6, z: -2.6, face: 1, pose: 'hold', item: 'pickle', expr: t > tBesser ? 'grin' : 'smile' }));
        book(.75, -1.6, -2.3, .7, eob((t - tGeschichte) / .35), 'LEGENDE|DER|GURKE');
        if (t > tBesser - .1) coinRain(tBesser, -2.4, 26, .3, 2.6);
        if (t > tGeschichte - .1) label(0, L1, LZ, tGeschichte, 'GURKE + GESCHICHTE', .32, '#8aff6a');
        if (t > tBesser - .1) stampText(0, L2, -2.1, tBesser, 'VERKAUFT SICH!', .42, '#ffe14d'); } },
    // 13 hit – Michigan world capital, pickle festival
    { s: bi.s, e: bu.s, light: () => ({ gold: .2 }), cam: t => keys(t, [{ t: bi.s, x: 0, y: -1.6, z: -11.4, hy: 250, roll: -1 }, { t: bu.s, x: 0, y: -1.6, z: -10.2, hy: 245, roll: 2 }]),
      draw: t => { bgPass({ mi: true }); snowfall(50);
        if (t > tFest - .2) for (let i = 0; i < 4; i++) firework(-1.6 + i * 1.1, -4.2 + (i % 2) * .4, -1.6, tFest + i * .25, ['#8aff6a', '#ffd24a', '#ff6a5a', '#6ad0ff'][i], .7);
        const fest = t > tFest - .1;
        person(fan({ x: -1.4, z: -2.6, face: 1, seed: 51, pose: fest ? 'cheer' : 'wave' })); person(fan({ x: 1.4, z: -2.6, face: -1, seed: 53, c: '#c8382e', hat: 'beanie', pose: fest ? 'cheer' : 'wave' }));
        person(fan({ x: 0, z: -2.65, face: 1, seed: 55, c: '#3a6ad0', hat: 'hair', pose: 'carry', item: 'bigpickle', h: 1.78 }));
        const wl = t > tWelt - .1;
        if (!wl && t > tHit - .1) stampText(0, L1, -2.1, tHit, 'EIN HIT!', .5, '#ffe14d');
        if (!wl && t > tMich - .1) label(0, L2, LZ, tMich, 'MICHIGAN, USA', .34, '#ffffff');
        if (wl) { stampText(0, L1, -2.1, tWelt, 'WELTHAUPTSTADT', .45, '#ffe14d'); label(0, L2, LZ, tWelt + .3, 'DER WEIHNACHTSGURKE', .34, '#8aff6a'); }
        if (fest) label(0, -.45, LZ, tFest, 'MIT GURKENFEST!', .3, '#8aff6a'); } },
    // 14 and in Germany? survey 2016
    { s: bu.s, e: t91 - .05, light: () => ({ gold: .45 }), cam: C(bu.s, t91, -10.0, -9.2, -2),
      draw: t => { bgPass({ street: true });
        person(reporter({ x: -1.0, z: -2.6, face: 1 })); person(deWoman({ x: .9, z: -2.6, face: -1, pose: 'idle', expr: 'neutral', hat: 'scarf', c: '#4a6a8a' }));
        if (t > tUmfr - .4) bubbleText(0, -3.0, -2.3, tUmfr - .3, 'Weihnachtsgurke?', .8);
        if (t > tInD - .1) label(0, L1, LZ, tInD, 'UND IN DEUTSCHLAND?', .32, '#ffffff');
        if (t > t2016 - .1) stampText(0, L2, -2.1, t2016, 'UMFRAGE 2016', .42, '#ffe14d'); } },
    // 15 91 % never heard of it, only 2 % hang one
    { s: t91 - .05, e: bp.s, light: () => ({ gold: .4 }), cam: C(t91, bp.s, -10.6, -9.8, 2),
      draw: t => { bgPass({ street: true }); const two = t > t2 - .1;
        const crowd = [[-1.5, deMan, {}], [-.75, deWoman, { hat: 'scarf', c: '#4a6a8a' }], [0, deMan, { seed: 37, c: '#7a5a3a', hat: 'fedora', must: null }], [.75, deWoman, { seed: 39, c: '#a85a3a', hat: 'hair' }], [1.5, deMan, { seed: 61, c: '#3a6a5a', hat: 'wool', must: null }]];
        crowd.forEach(([x, fn, o], i) => { const hero = i === 3 && two; person(fn(Object.assign({ x, z: -2.6 - (i % 2) * .1, face: x < 0 ? 1 : -1, pose: hero ? 'cheer' : 'shock', expr: hero ? 'grin' : 'shock', item: hero ? 'pickle' : null, h: 1.6 + rnd(i) * .2 }, o)));
          if (!hero) qmarks(x, -2.3, -2.4, t91 + .2 + i * .1, 1, .3); });
        if (two) sparkle(.75, -2.2, -2.4, t2, .5, 6);
        numberCount(0, L1 + .2, LZ, t91, .8, 91, .7, '#ff5a4a', ' %');
        if (t > tNie - .1) label(0, L2 + .35, LZ, tNie, 'NOCH NIE GEHÖRT', .32, '#ffffff');
        if (two) stampText(.75, -3.0, -2.1, t2, 'NUR 2 %', .4, '#8aff6a'); } },
    // 16 the most German custom in America is ... American
    { s: bp.s, e: tNur3 - .05, light: () => ({ night: .35, gold: .35 }), cam: C(bp.s, tNur3, -10.0, -9.0, -2),
      draw: t => { bgPass({ us: true }); warmGlow(.4); xtree(1.0, -2.0, .85); pickle(.85, -1.6, -2.05, .45, .25);
        const am = t > tAmerik - .1;
        person(usDad({ x: -.6, z: -2.6, face: 1, pose: am ? 'shock' : 'wave', expr: am ? 'shock' : 'grin' }));
        if (t > tDeutschest - .1) label(0, L1, LZ, tDeutschest, 'TYPISCH DEUTSCH?', .36, '#ffffff');
        if (am) { crossMark(0, -4.7, -2.15, tAmerik, .9); stampText(0, L2, -2.1, tAmerik, 'AMERIKANISCH!', .46, '#ff5a4a'); } } },
    // 17 only the glass pickles are still blown in Germany – for the Americans
    { s: tNur3 - .05, e: bp.e, light: () => ({ night: .5 }), cam: t => keys(t, [{ t: tNur3, x: 0, y: -1.5, z: -10.2, hy: 250, roll: 1 }, { t: tGebl + .3, x: 0, y: -1.55, z: -9.4, hy: 245, roll: -1 }, { t: bp.e, x: 0, y: -1.6, z: -9.0, hy: 245, roll: -2 }]),
      draw: t => { bgPass({ work: true }); const b = .6 + .5 * ramp(t, tGebl - .3, 1.2);
        person(blower({ x: -.95, z: -2.6, face: 1, pose: 'push', item: 'blowpipe', blow: b, glow: clamp(1 - ramp(t, tFuer, 1), .15, 1) }));
        const n = Math.floor(clamp((t - tFuer) / .18, 0, 6)); for (let i = 0; i < 3; i++) crate(-.1 + i * .95, -2.35, .7, 'USA', 1);
        for (let i = 0; i < n; i++) pickle(-.3 + (i % 3) * .95, -.7 - Math.floor(i / 3) * .12, -2.36, .35, (rnd(i) - .5) * .6);
        if (t > tDeu3 - .1) label(0, L1, LZ, tDeu3, 'GEBLASEN IN DEUTSCHLAND', .28, '#ffffff');
        if (t > tAmi - .1) stampText(0, L2, -2.1, tAmi, 'FÜR DIE USA', .46, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
