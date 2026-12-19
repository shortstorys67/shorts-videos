// Käsefondue an Silvester verdanken wir einem Kartell: Fondue bis ~1930 fast nur Westschweiz, Käseunion 1914 (feste Preise, wenige Sorten),
// Weltwirtschaftskrise -> Exporte brechen ein -> Käseberge -> Schweizer sollen selbst essen (geschmolzen), Kampagne Nationalgericht/"Fondue-Wetter"/Rezepte 4–100,
// Armee: Fondue-Sets an Regimenter -> Soldaten kochen zu Hause, Gratis-Kostproben + Slogan FIGUGEGL, Weltausstellung New York 1964, US-Fondue-Fieber + Schokolade,
// 1999 Auflösung nach Korruptionsskandalen. Pointe: Kartell wollte Käseberg loswerden – heute rühren wir freiwillig darin herum.

// ---------- Hüte / Kleidung ----------
const _hatF = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'senn') { // Sennenkäppi
    X.beginPath(); X.ellipse(0, top + .14 * HH, .44 * hw, .24 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    rect(-.47 * hw, top + .08 * HH, .94 * hw, .08 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'toque') { rect(-.36 * hw, top - .05 * HH, .72 * hw, .22 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    X.beginPath(); for (const dx of [-.26, 0, .26]) X.ellipse(dx * hw, top - .25 * HH, .22 * hw, .25 * HH, 0, 0, 2 * PI); X.fillStyle = '#ffffff'; X.fill(); X.stroke();
    rect(-.36 * hw, top - .05 * HH, .72 * hw, .22 * HH); X.fill(); X.restore(); return; }
  if (t === 'army') { X.beginPath(); X.ellipse(0, top + .14 * HH, .47 * hw, .32 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#5a6a3e', 0, 0); X.fill(); X.stroke();
    rect(-.6 * hw, top + .1 * HH, 1.2 * hw, .07 * HH); X.fillStyle = col('#4a5a32', 0, 0); X.fill(); X.stroke();
    rect(-.08 * hw, top - .02 * HH, .16 * hw, .1 * HH); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  X.restore(); return _hatF(t, hy, HH, hw, f, lift);
};
const _itemF = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'fork') { const a = p.forkA ?? -.6, len = .75, ex = r[0] + Math.cos(a) * len, ey = r[1] + Math.sin(a) * len;
    X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(ex, ey); X.strokeStyle = '#b8bcc6'; X.lineWidth = .025; X.stroke();
    rect(r[0] - .03, r[1] - .03, .06, .06); X.fillStyle = col('#8a2a2a', 0, 0); X.fill();
    X.save(); X.translate(ex, ey); X.rotate(a); rect(-.07, -.07, .14, .14); X.fillStyle = col('#e0b070', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    if (p.cheesy) { X.beginPath(); X.moveTo(-.08, -.07); X.quadraticCurveTo(0, .02, .08, -.07); X.lineTo(.08, .03); X.quadraticCurveTo(.02, .16, -.02, .03); X.lineTo(-.08, .05); X.closePath(); X.fillStyle = p.cheesy === 'choc' ? '#6a3a22' : '#f5d24a'; X.fill(); }
    X.restore(); return; }
  if (t === 'coinbag') { ell(r[0] + .05, r[1] + .12, .17, .16); X.fillStyle = col('#c8a050', 0, 0); X.fill(); X.stroke(); X.font = '800 .14px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('Fr.', r[0] + .05, r[1] + .17); X.textAlign = 'left'; return; }
  if (t === 'wedge') { X.save(); X.translate(r[0] + .05, r[1] - .1); X.beginPath(); X.moveTo(-.2, .08); X.lineTo(.22, .08); X.lineTo(.22, -.14); X.closePath(); X.fillStyle = col('#f2cf4a', 0, 0); X.fill(); X.stroke();
    for (const [hx2, hy2, rr] of [[.12, -.01, .03], [.17, .04, .02], [.04, .05, .02]]) { ell(hx2, hy2, rr, rr); X.fillStyle = col('#d8a828', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'cube') { X.save(); X.translate(r[0] + .03, r[1] - .06); X.beginPath(); X.moveTo(0, .06); X.lineTo(0, -.18); X.strokeStyle = '#d8c8a0'; X.lineWidth = .012; X.stroke();
    rect(-.05, -.26, .1, .1); X.fillStyle = col('#e0b070', 0, 0); X.fill(); X.stroke(); rect(-.05, -.2, .1, .05); X.fillStyle = '#f5d24a'; X.fill(); X.restore(); return; }
  return _itemF(t, hands, h, p);
};
// ---------- Figuren ----------
const senn = (o) => Object.assign({ c: '#3a5a8a', hat: 'senn', must: '#4a3226', belt: '#c8282e', shoe: '#2a1e18', seed: 61, h: 1.78, expr: 'grin' }, o);
const boss = (o) => Object.assign({ c: '#2e2c3a', hat: 'tophat', must: '#d8d2dc', belt: null, shoe: '#111', seed: 67, h: 1.84, expr: 'grin' }, o);
const soldat = (o) => Object.assign({ c: '#5a6a3e', hat: 'army', belt: '#3a2a1e', shoe: '#2a1e18', seed: 71, h: 1.78, expr: 'grin' }, o);
const koechin = (o) => Object.assign({ c: '#c8323a', hat: 'toque', belt: '#ffffff', shoe: '#2a1e18', seed: 73, h: 1.68, expr: 'grin' }, o);
const ami = (o) => Object.assign({ c: '#3a6a9a', hat: 'fedora', belt: null, shoe: '#2a1e18', seed: 79, h: 1.8, expr: 'grin' }, o);
const amiF = (o) => Object.assign({ c: '#e86a8a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 83, h: 1.66, expr: 'grin' }, o);
const baeuerin = (o) => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 89, h: 1.66, expr: 'grin' }, o);

// ---------- Requisiten ----------
// Caquelon auf Rechaud; y = Standfläche
function caquelon(x, y, z, s = 1, k = 1, o = {}) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  // Rechaud
  for (const dx of [-.28, .28]) { X.beginPath(); X.moveTo(dx, 0); X.lineTo(dx * .8, -.28); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.strokeStyle = '#2a2830'; X.lineWidth = .03; X.stroke(); }
  rect(-.32, -.3, .64, .05); X.fillStyle = '#2a2830'; X.fill();
  const fl = 1 + .12 * Math.sin(T * 17 + x); X.beginPath(); X.moveTo(-.08, -.04); X.quadraticCurveTo(-.06, -.16 * fl, 0, -.24 * fl); X.quadraticCurveTo(.06, -.16 * fl, .08, -.04); X.closePath(); X.fillStyle = '#5ab0ff'; X.fill();
  ell(0, -.03, .1, .03); X.fillStyle = '#3a3640'; X.fill();
  // Topf
  X.beginPath(); X.moveTo(-.42, -.62); X.quadraticCurveTo(-.46, -.3, -.22, -.27); X.lineTo(.22, -.27); X.quadraticCurveTo(.46, -.3, .42, -.62); X.closePath();
  X.fillStyle = col(o.pot || '#c8322e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 7; i++) { ell(-.3 + i * .1, -.46 + (i % 2) * .08, .025, .025); X.fillStyle = '#ffffff'; X.fill(); }
  X.beginPath(); X.moveTo(.4, -.55); X.lineTo(.85, -.68); X.strokeStyle = col('#6a4228', 0, 0); X.lineWidth = .07; X.stroke();
  ell(0, -.62, .42, .09); X.fillStyle = o.choc ? '#6a3a22' : '#f5d24a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * 1.4 + i / 4) % 1); ell(-.25 + rnd(i * 7) * .5, -.63 - u * .05, .035 * (1 - u) + .01, .02 * (1 - u) + .005); X.fillStyle = o.choc ? '#8a5a3a' : '#ffe98a'; X.fill(); }
  if (!o.noSteam) for (let i = 0; i < 3; i++) { const u = ((T * .5 + i / 3) % 1); ell(-.15 + i * .15 + Math.sin(u * 5 + i) * .05, -.75 - u * .7, .06 + u * .1, .05 + u * .08); X.fillStyle = `rgba(255,255,255,${.5 * (1 - u)})`; X.fill(); }
  X.restore(); }
// Käselaib (Trommel, Seitenansicht); y = Unterkante
function wheel(x, y, z, r, k = 1, txt = '', c = '#e8b840') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k);
  const h = r * .55; rect(-r, -h, 2 * r, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
  ell(0, -h, r, r * .22); X.fillStyle = col('#f5d870', 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-r, -h * .5); X.quadraticCurveTo(0, -h * .38, r, -h * .5); X.strokeStyle = col('#c8902a', 0, 0); X.lineWidth = r * .04; X.stroke();
  if (txt) { X.font = `800 ${fitSize(txt, h * .42, r * 1.8)}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, 0, -h * .22); X.textAlign = 'left'; }
  X.restore(); }
function wheelStack(x, z, cols, rows, r, n = 999, c = '#e8b840') { let i = 0; for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < cols - (ry % 2 ? 1 : 0); cx++) { if (i++ >= n) return;
  wheel(x + (cx - (cols - 1) / 2 + (ry % 2 ? .5 : 0)) * 2.05 * r, -ry * r * .58, z, r, 1, '', c); } }
// Käseberg (Haufen aus Laiben)
function cheeseMountain(x, z, hgt, w) { const rows = Math.max(1, Math.round(hgt)); for (let ry = 0; ry < rows; ry++) { const n = Math.max(1, Math.round(w * (1 - ry / (rows + .5)))); for (let i = 0; i < n; i++)
  wheel(x + (i - (n - 1) / 2) * .62 + (rnd(ry * 9 + i) - .5) * .1, -ry * .17, z - ry * .01, .3, 1, '', ['#e8b840', '#f0c450', '#dcae38'][(ry + i) % 3]); } }
function swissMap(x, y, z, s, k, westLit) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  const P0 = [[-1.0, .05], [-.82, -.2], [-.55, -.3], [-.2, -.5], [.15, -.48], [.45, -.52], [.8, -.45], [1.0, -.25], [.92, 0], [1.0, .2], [.6, .3], [.35, .2], [.2, .45], [-.05, .3], [-.3, .42], [-.55, .4], [-.8, .32]];
  const path = () => { X.beginPath(); P0.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.closePath(); };
  path(); X.fillStyle = '#b8b4c0'; X.fill(); X.save(); path(); X.clip();
  if (westLit > 0) { rect(-1.1, -.6, .75 + .0 * westLit, 1.2); X.fillStyle = `rgba(245,210,74,${westLit})`; X.fill(); }
  X.restore(); path(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  X.font = '800 .13px Poppins'; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText('FONDUE', -.72, .02); X.fillStyle = '#5a5666'; X.font = '800 .3px Poppins'; X.fillText('?', .35, .02);
  X.restore(); X.textAlign = 'left'; }
function poster(x, y, z, s, k, l1, l2, kind = 'snow') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.02);
  rect(-.55, -.8, 1.1, 1.6); X.fillStyle = '#f4ecd6'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.48, -.72, .96, .7); X.fillStyle = kind === 'snow' ? '#7aa0d0' : '#c8282e'; X.fill();
  if (kind === 'snow') { ell(-.1, -.5, .25, .12); ell(.12, -.52, .2, .14); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 8; i++) { ell(-.4 + rnd(i) * .8, -.35 + rnd(i * 3) * .3, .02, .02); X.fill(); } }
  else { X.beginPath(); X.moveTo(-.06, -.62); X.lineTo(.06, -.62); X.lineTo(.06, -.44); X.lineTo(.24, -.44); X.lineTo(.24, -.32); X.lineTo(.06, -.32); X.lineTo(.06, -.14); X.lineTo(-.06, -.14); X.lineTo(-.06, -.32); X.lineTo(-.24, -.32); X.lineTo(-.24, -.44); X.lineTo(-.06, -.44); X.closePath(); X.fillStyle = '#ffffff'; X.fill(); }
  X.restore(); caquelon(x, y + .55 * s * k, z - .01, .45 * s * k, 1, { noSteam: true }); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(.02);
  X.textAlign = 'center'; X.fillStyle = PLUM; X.font = `800 ${fitSize(l1, .15, .95)}px Poppins`; X.fillText(l1, 0, .04); X.fillStyle = '#c8282e'; X.font = `800 ${fitSize(l2, .19, .95)}px Poppins`; X.fillText(l2, 0, .74);
  X.restore(); X.textAlign = 'left'; }
function crossFlag(x, y, z, s) { setLayer(z, 0); rect(x - .02, y, .04, -y); X.fillStyle = '#6a4a32'; X.fill(); const w = .8 * s; X.save(); X.translate(x + .02, y);
  X.beginPath(); for (let i = 0; i <= 8; i++) X.lineTo(i * w / 8, Math.sin(T * 5 + i * .7) * .03); for (let i = 8; i >= 0; i--) X.lineTo(i * w / 8, w * .75 + Math.sin(T * 5 + i * .7) * .03); X.closePath(); X.fillStyle = '#d8282e'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke();
  const c = w * .5, m = w * .375, a = w * .09, b = w * .27; X.fillStyle = '#ffffff'; X.fillRect(c - a, m - b, 2 * a, 2 * b); X.fillRect(c - b, m - a, 2 * b, 2 * a); X.restore(); }
function sign(x, y, z, w, txt, bg = '#f4ead0', fc = '#c8282e') { setLayer(z, 0); rect(x - w / 2, y - .32, w, .5); X.fillStyle = col(bg, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
  X.font = `800 ${fitSize(txt, .3, w * .9)}px Poppins`; X.textAlign = 'center'; X.fillStyle = fc; X.fillText(txt, x, y + .03); X.textAlign = 'left'; }
function chartDown(x, y, z, s, k) { sheet(x, y, z, 1.3 * s, 1.0 * s, k, (w, h) => { X.beginPath(); X.moveTo(-w * .4, -h * .3); X.lineTo(-w * .4, h * .35); X.lineTo(w * .42, h * .35); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke();
  const u = clamp((T - (window._cd || 0)) / 1.2, 0, 1), pts = [[-.38, -.25], [-.2, -.2], [-.05, -.1], [.1, .05], [.25, .22], [.38, .3]]; X.beginPath(); pts.forEach(([a, b], i) => { if (i / 5 <= u + .01) (i ? X.lineTo(a * w, b * h) : X.moveTo(a * w, b * h)); });
  X.strokeStyle = '#c8282e'; X.lineWidth = .05; X.stroke(); txtC('EXPORT', 0, -h * .36, .12, PLUM); }); }
function recipe(x, y, z, s, k, n) { sheet(x, y, z, 1.4 * s, 1.05 * s, k, (w, h) => { txtC('KÄSEFONDUE', 0, -h * .28, .14 * s, '#c8282e'); txtC('REZEPT FÜR', 0, -h * .05, .13 * s, PLUM); txtC(n + ' PERSONEN', 0, h * .25, .2 * s, PLUM);
  for (let i = 0; i < 3; i++) { rect(-w * .35, h * .33 + i * .0, 0, 0); } }); }
function banner(x, y, z, w, l1, l2, c = '#c8282e') { setLayer(z, 0); X.save(); X.translate(x, y); const sw = Math.sin(T * 2) * .02;
  X.beginPath(); X.moveTo(-w / 2, -.4); X.quadraticCurveTo(0, -.34 + sw, w / 2, -.4); X.lineTo(w / 2, .4); X.quadraticCurveTo(0, .46 + sw, -w / 2, .4); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.font = `800 ${fitSize(l1, .26, w * .9)}px Poppins`; X.fillText(l1, 0, -.06); X.fillStyle = '#ffe14d'; X.font = `800 ${fitSize(l2, .26, w * .9)}px Poppins`; X.fillText(l2, 0, .3); X.restore(); X.textAlign = 'left'; }
function tent(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 2 * s, 0); X.lineTo(x, -1.8 * s); X.lineTo(x + 2 * s, 0); X.closePath(); fillInk(col('#6a7a4a'), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .5 * s, 0); X.lineTo(x, -1.4 * s); X.lineTo(x + .5 * s, 0); X.closePath(); fillInk(col('#3a4428'), 2, PLUM); }
function skyline(z) { setLayer(z); for (let i = 0; i < 16; i++) { const x = -48 + i * 6.4, h = 10 + rnd(i * 3) * 22, w = 4 + rnd(i) * 2; rect(x - w / 2, -h, w, h); fillInk(col(['#6a7a9a', '#7a8aa8', '#5a6a8a'][i % 3]), 2, PLUM);
  if (i % 5 === 2) { X.beginPath(); X.moveTo(x - w * .3, -h); X.lineTo(x, -h - 6); X.lineTo(x + w * .3, -h); X.closePath(); fillInk(col('#8a9ab8'), 2, PLUM); }
  for (let j = 0; j < 10; j++) { const wy = -h + 1.5 + j * 2.2; if (wy > -1) break; rect(x - w * .3, wy, w * .6, .7); X.fillStyle = col('#c8d8ea'); X.fill(); } } }
function globe(x, z, s) { setLayer(z); rect(x - .3 * s, -3 * s, .6 * s, 3 * s); X.fillStyle = col('#7a8090'); X.fill(); ink(2, PLUM); X.save(); X.translate(x, -6 * s); X.rotate(-.3);
  ell(0, 0, 3 * s, 3 * s); X.strokeStyle = col('#8a94a8'); lw(5); X.stroke(); for (const r of [.35, .7]) { ell(0, 0, 3 * s * r, 3 * s); X.stroke(); ell(0, 0, 3 * s, 3 * s * r); X.stroke(); } X.restore(); }
function winFireworks(x, y, z, w, h) { setLayer(z, 0); X.save(); X.beginPath(); X.rect(x - w / 2, y - h, w, h); X.clip(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const per = 1.4, tt = T + i * .47, cyc = Math.floor(tt / per), u = (tt % per) / per, sd = i * 5 + cyc * 3, cx = x + (rnd(sd) - .5) * w * .7, cy = y - h * (.45 + .35 * rnd(sd + 1));
    const r = .05 + .5 * Math.sqrt(u), hue = ['255,90,90', '255,220,90', '120,200,255', '160,255,140'][(i + cyc) % 4];
    for (let j = 0; j < 14; j++) { const a = j / 14 * 2 * PI; ell(cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * u * .15, .035 * (1 - u * .6), .035 * (1 - u * .6)); X.fillStyle = `rgba(${hue},${1 - u})`; X.fill(); } }
  X.restore(); }

// ---------- Welten ----------
function farWorld(o = {}) {
  const w = o.w || 'alps';
  if (w === 'living') { modernRoom(); setLayer(8, 0); windowAt(-2.6, -1.1, 8, 2.0, 2.2, '#1a2250'); winFireworks(-2.6, -1.1, 7.99, 2.0, 2.2);
    for (let i = 0; i < 12; i++) { const xx = -6 + i * 1.05; ell(xx, -4.0 + Math.sin(i * 1.3) * .12, .07, .07); X.fillStyle = ['#ffd27a', '#ff8a8a', '#8ad0ff'][i % 3]; X.fill(); }
    setLayer(7.9, 0); rect(1.4, -2.9, 1.6, 1.2); X.fillStyle = col('#c8a868'); X.fill(); ink(2.4, PLUM); rect(1.5, -2.8, 1.4, 1.0); X.fillStyle = col('#7a9ac0'); X.fill(); return; }
  if (w === 'hall' || w === 'office') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2028'); X.fillRect(0, 0, W, H); plankWall(8, w === 'office' ? '#4a4a5a' : '#6a5038', w === 'office' ? '#3a3a4a' : '#5a4230');
    shelf(-2.6, -2.2, 8, 2.4); shelf(-2.6, -1.2, 8, 2.4); for (const yy of [-2.2, -1.2]) for (let i = 0; i < 3; i++) wheel(-3.3 + i * .72, yy, 7.98, .3);
    windowAt(2.8, -1.2, 8, 1.4, 1.8, NIGHT > .4 ? '#2a3a78' : '#bcd3ea'); sign(0, -3.9, 7.9, 3.4, 'SCHWEIZERISCHE KÄSEUNION', '#2a2c3a', '#ffe14d');
    floorBoards('#5a3e2a', '#4a3020'); return; }
  if (w === 'cellar') { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#24202a'); X.fillRect(0, 0, W, H); setLayer(9, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a5260'); X.fill();
    for (let yy = -15; yy < 0; yy += .7) { setLayer(9, 0); X.beginPath(); for (let xx = -40; xx < 40; xx += 1.4) { X.rect(xx + ((yy * 10 | 0) % 2 ? .7 : 0), yy, 1.4, .7); } X.strokeStyle = col('#4a4250'); lw(2); X.stroke(); }
    for (const [xx, n] of [[-3.4, 4], [3.4, 4]]) for (let ry = 0; ry < n; ry++) { shelf(xx, -.9 - ry * 1.0, 8.5, 2.2); for (let i = 0; i < 3; i++) wheel(xx - .7 + i * .7, -.9 - ry * 1.0, 8.48, .3); }
    lawn(8, '#3a3440', -40, 40, 0); return; }
  if (w === 'street') { street(); for (let i = 0; i < 3; i++) poster(-6 + i * 6, -3.2, 39.9, 1.6, 1, 'BEI REGEN & SCHNEE:', 'FONDUE-WETTER!', i % 2 ? 'flag' : 'snow'); lawn(12, '#dfe6ef', -60, 60); return; }
  if (w === 'fair') { sky(); skyline(220); lawn(200, '#8a9aa8'); globe(-14, 60, 1.0); setLayer(40); for (let i = 0; i < 9; i++) { rect(-24 + i * 6, -9, .25, 9); X.fillStyle = col('#9aa0aa'); X.fill(); rect(-24 + i * 6, -9, 1.6, 1.0); X.fillStyle = col(['#c8282e', '#3a6ad0', '#f0c030'][i % 3]); X.fill(); }
    lawn(30, '#b8c0c8'); lawn(10, '#c8ccd2', -60, 60); return; }
  if (w === 'camp') { sky(); ridge(4200, '#5f7a98', -200, 190, 0.0012, 2.1, .5); ridge(1800, '#8aa0b8', -60, 70, 0.0026, 5.3, .3); lawn(600, '#dfe6ee');
    for (let i = 0; i < 10; i++) pine(220, -120 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3)); tent(-9, 30, 2.2); tent(9, 36, 2.4); tent(0, 60, 2.6); crossFlag(5, -5.5, 16, 2.2); lawn(12, '#e9eef4', -60, 60); return; }
  if (w === 'parlor') { parlor({ wall: '#7a6a52', wall2: '#6a5a44' }); return; }
  village();
}

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bw = B('why'), bu = B('union'), bc = B('crisis'), bk = B('campaign'), ba = B('army'), bt = B('tasting'), bo = B('world'), be = B('end'), bp = B('payoff');
  const tSilv = w('Silvester'), tKfondue = w('Käsefondue'), tVerdanken = w('verdanken'), tKartell = w('Käse-Kartell'),
    tWeisst = w('Weißt'), tBis = w('Bis'), t1930 = w('1930'), tWest = w('Westschweiz'), tIm = w('Im', bw.s), tUnbek = w('unbekannt'),
    t1914 = w('1914'), tKU = w('Käseunion', bu.s), tSie = w('Sie', bu.s), tKaufte = w('kaufte'), tPreisen = w('Preisen'), tSorten = w('Sorten'), tVor = w('Vor'), tEmm = w('Emmentaler'), tGrey = w('Greyerzer'),
    tKrise = w('Weltwirtschaftskrise'), tDie = w('Die', bc.s + 1), tBrachen = w('brachen'), tStapelte = w('stapelte'), tAlso = w('Also'), tSelbst = w('selbst'), tGeschm = w('Geschmolzen'),
    tNational = w('Nationalgericht'), tPlakate = w('Plakate'), tRegen = w('Regen'), tSchnee = w('Schnee'), tWetter = w('Fondue-Wetter'), tEs = w('Es', bk.s), tVier = w('vier'), tHundert = w('hundert'),
    tArmee = w('Armee'), tSets = w('Fondue-Sets'), tRegi = w('Regimenter'), tZu = w('Zu', ba.s), tKochten = w('kochten'), tFamilien = w('Familien'),
    tGratis = w('Gratis-Kostproben'), tWerbe = w('Werbespruch'), tFondueS = w('Fondue', bt.s + 1), tLuune = w('Luune'), tKurz = w('Kurz'), tFigu = w('Figugegl'),
    tWelt = w('Weltausstellung'), t1964 = w('1964'), tServ = w('servierte'), tAmerika = w('Amerika'), tFieber = w('Fondue-Fieber'), tSchoko = w('Schokolade'),
    t1999 = w('1999'), tKorr = w('Korruptionsskandalen'), tAufg = w('aufgelöst'), tDas = w('Das', be.s), tBlieb = w('blieb'), tDeutsch = w('deutschen'),
    tKartell2 = w('Kartell', bp.s), tKaeseberg = w('Käseberg'), tLos = w('loswerden'), tHeute = w('Heute'), tRuehren = w('rühren'), tFrei = w('freiwillig'), tHerum = w('herum');
  KICKS = [{ t: tKfondue, a: 8 }, { t: tKartell, a: 13 }, { t: t1930, a: 7 }, { t: tWest, a: 8 }, { t: tUnbek, a: 9 }, { t: t1914, a: 9 }, { t: tKU, a: 8 }, { t: tPreisen, a: 7 }, { t: tSorten, a: 8 },
    { t: tEmm, a: 7 }, { t: tGrey, a: 7 }, { t: tKrise, a: 14 }, { t: tBrachen, a: 10 }, { t: tStapelte, a: 10 }, { t: tSelbst, a: 8 }, { t: tGeschm, a: 12 }, { t: tNational, a: 12 }, { t: tWetter, a: 9 },
    { t: tHundert, a: 10 }, { t: tArmee, a: 9 }, { t: tSets, a: 8 }, { t: tFamilien, a: 7 }, { t: tGratis, a: 8 }, { t: tLuune, a: 8 }, { t: tFigu, a: 14 }, { t: t1964, a: 10 }, { t: tFieber, a: 12 },
    { t: tSchoko, a: 10 }, { t: t1999, a: 9 }, { t: tAufg, a: 14 }, { t: tBlieb, a: 9 }, { t: tKaeseberg, a: 12 }, { t: tFrei, a: 10 }, { t: tHerum, a: 9 }];
  TREMORS = [{ a: tKartell - .1, b: tKartell + .6, amp: 1.2 }, { a: tKrise - .1, b: tKrise + 1.1, amp: 2.2 }, { a: tStapelte - .1, b: tStapelte + .9, amp: 1.6 }, { a: tAufg - .1, b: tAufg + .7, amp: 1.8 }, { a: tKaeseberg - .1, b: tKaeseberg + .6, amp: 1.4 }];
  DANGER = [tKrise, tAufg];
  const C = (t0, t1, a, b, r, x0 = 0, x1 = .1) => (a = Math.min(a, -9.95), b = Math.min(b, -9.95), t => keys(t, [{ t: t0, x: x0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: x1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  const gk = (t0) => eob((T - t0) / .35);
  const DAY = () => ({ gold: .1 }), GOLDL = () => ({ gold: .5 }), ROOM = () => ({ gold: .5, night: .3 }), NIGHTR = () => ({ gold: .35, night: .5 }), HALL = () => ({ gold: .35 }), DIM = () => ({ gold: .2, night: .5 });
  const L1 = (t0, txt, s = .46) => label(0, -4.85, -2.2, t0, txt, s, '#ffffff');
  const L2 = (t, t0, txt, s = .5, c = '#ffe14d') => { if (t > t0 - .1) stampText(0, -4.15, -2.15, t0, txt, s, c); };
  const P = (f, o) => { const p = f(Object.assign({ z: -2.6 }, o)); person(p); return p; };
  const stir = (t, ph = 0) => -.75 + Math.sin(t * 5 + ph) * .18;
  const famTable = (t, o = {}) => {
    P(vater, { x: -1.2, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: o.choc ? 'choc' : 1, hat: o.party ? 'party' : 'hair', expr: o.e1 || 'grin' });
    P(mutter, { x: 1.05, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: 1, expr: o.e2 || 'grin' });
    P(kind, { x: -.55, face: 1, pose: o.kidPose || 'hold', item: o.kidItem === undefined ? 'sparkler' : o.kidItem, expr: o.e3 || 'grin', z: -2.85 });
    table(0, -2.35, 1.7, '#8a5a32'); caquelon(0, -.82, -2.34, .75, 1, o); };
  SHOTS = [
    // H1 Silvester-Fondue
    { s: 0, e: tVerdanken - .05, light: ROOM, cam: C(0, tVerdanken, -10.3, -9.6, -2), fx: () => { sparkle(0, -1.9, -2.3, tKfondue, .4, 6); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1 }); L1(.05, 'SILVESTER-KÄSEFONDUE', .44); } },
    // H2 Käse-Kartell
    { s: tVerdanken - .05, e: bw.s, light: HALL, cam: C(tVerdanken, bw.s, -9.9, -9.4, 2), fx: () => { coinRain(tKartell - .2, -2.3, 18, .9, .9); },
      draw: t => { bgPass({ w: 'hall' }); wheelStack(-.85, -2.3, 3, 3, .32); P(boss, { x: .55, face: -1, pose: t > tKartell ? 'cheer' : 'point', expr: 'grin' });
        L1(tVerdanken - .05, 'VERDANKEN WIR', .52); L2(t, tKartell - .1, 'EINEM KÄSE-KARTELL!', .46, '#ffe14d'); } },
    // W1 Weißt du warum
    { s: bw.s, e: tBis - .05, light: ROOM, cam: C(bw.s, tBis, -10.0, -9.5, -2), fx: () => qmarks(0, -2.75, -2.4, tWeisst + .1, 3, .42),
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1, e3: 'shock', kidPose: 'shock', kidItem: null }); L1(bw.s, 'WEISST DU, WARUM?', .5); } },
    // W2 Westschweiz
    { s: tBis - .05, e: tIm - .05, light: DAY, cam: C(tBis, tIm, -10.2, -9.6, 2), fx: () => { sparkle(-.75, -2.55, -2.3, tWest, .45, 7); },
      draw: t => { bgPass({ w: 'alps' }); swissMap(.05, -2.95, -2.3, .95, gk(tBis), clamp((t - tWest + .3) / .4, 0, 1));
        P(baeuerin, { x: -1.2, face: 1, pose: t > tWest ? 'cheer' : 'idle', item: t > tWest ? null : null, expr: 'grin', z: -2.7 }); P(senn, { x: 1.2, face: -1, pose: 'idle', expr: 'neutral', z: -2.7 });
        L1(tBis - .05, 'BIS UM 1930:', .54); L2(t, tWest - .1, 'NUR IN DER WESTSCHWEIZ', .42, '#ffe14d'); } },
    // W3 Rest unbekannt
    { s: tIm - .05, e: bu.s, light: DAY, cam: C(tIm, bu.s, -9.9, -9.4, -2), fx: () => { qmarks(.75, -2.6, -2.4, tUnbek - .3, 3, .36); },
      draw: t => { bgPass({ w: 'alps' }); table(.15, -2.35, 1.3, '#8a5a32'); caquelon(.15, -.82, -2.36, .58, 1);
        P(senn, { x: -.95, face: 1, pose: t > tUnbek ? 'shock' : 'point', expr: t > tUnbek ? 'shock' : 'neutral' }); P(senn, { x: 1.15, face: -1, pose: 'idle', expr: 'worried', seed: 62, c: '#7a4a3a', hat: 'wool', must: null });
        L1(tIm - .05, 'IM REST DES LANDES:', .48); L2(t, tUnbek - .1, 'UNBEKANNT!', .64, '#ff5a4a'); } },
    // U1 1914 Käseunion
    { s: bu.s, e: tSie - .05, light: HALL, cam: C(bu.s, tSie, -10.2, -9.5, 2), fx: () => { sparkle(0, -3.1, -2.3, tKU, .5, 7); },
      draw: t => { bgPass({ w: 'hall' }); bigCal(0, -2.85, -2.3, .85, '1914', 'GEGRÜNDET', gk(t1914 - .1)); P(boss, { x: -1.0, face: 1, pose: 'point', expr: 'grin' }); P(boss, { x: 1.05, face: -1, pose: 'hold', item: 'clip', expr: 'neutral', seed: 68, c: '#3a3a4e', hat: 'fedora', must: null });
        L1(bu.s, 'DIE SCHWEIZERISCHE', .5); L2(t, tKU - .1, 'KÄSEUNION', .66, '#ffe14d'); } },
    // U2 kaufte zu festen Preisen, bestimmte Sorten
    { s: tSie - .05, e: tVor - .05, light: HALL, cam: C(tSie, tVor, -10.0, -9.5, -2), fx: () => { coinRain(tPreisen - .2, -2.3, 14, -.2, .6); },
      draw: t => { bgPass({ w: 'hall' }); const so = t > tSorten - .2; wheel(.1, -.02, -2.32, .42, 1, 'KÄSE');
        if (so) { const names = ['TILSITER', 'SBRINZ', 'TOMME', 'VACHERIN']; names.forEach((n, i) => { label(-1.05 + i * .7, -2.75 - (i % 2) * .35, -2.25, tSorten - .1 + i * .08, n, .2, '#ffffff'); cross(-1.05 + i * .7, -2.82 - (i % 2) * .35, -2.24, .18, clamp((T - tSorten - .15 - i * .08) / .3, 0, 1)); }); }
        P(boss, { x: -1.05, face: 1, pose: so ? 'point' : 'hold', item: so ? null : 'coinbag', expr: 'grin' }); P(senn, { x: 1.1, face: -1, pose: t > tPreisen ? 'cheer' : 'idle', expr: 'grin' });
        L1(tSie - .05, 'FESTE PREISE', .54); L2(t, tSorten - .1, 'SIE BESTIMMT DIE SORTEN', .4, '#ff9a4a'); } },
    // U3 Emmentaler & Greyerzer
    { s: tVor - .05, e: bc.s, light: GOLDL, cam: C(tVor, bc.s, -10.1, -9.5, 2), fx: () => { sparkle(-.6, -1.0, -2.3, tEmm, .4, 6); sparkle(.65, -1.0, -2.3, tGrey, .4, 6); },
      draw: t => { bgPass({ w: 'hall' }); wheel(-.6, -.02, -2.32, .52, gk(tEmm - .15), 'EMMENTALER', '#f0c450'); wheel(.65, -.02, -2.32, .46, gk(tGrey - .15), 'GREYERZER', '#d8a038');
        P(boss, { x: -1.3, face: 1, pose: 'point', expr: 'grin', z: -2.7 }); P(senn, { x: 1.35, face: -1, pose: 'hold', item: 'wedge', expr: 'grin', z: -2.7 });
        L1(tVor - .05, 'VOR ALLEM:', .56); L2(t, tEmm - .1, t < tGrey - .1 ? 'EMMENTALER' : 'EMMENTALER & GREYERZER', .44, '#ffe14d'); } },
    // C1 Weltwirtschaftskrise
    { s: bc.s, e: tDie - .05, light: DIM, cam: C(bc.s, tDie, -10.2, -9.5, -3), fx: () => { flash(tKrise, .5, '255,80,60'); },
      draw: t => { bgPass({ w: 'office' }); window._cd = tKrise; chartDown(.45, -2.6, -2.3, .95, gk(bc.s)); P(boss, { x: -1.0, face: 1, pose: t > tKrise ? 'shock' : 'idle', expr: t > tKrise ? 'shock' : 'neutral' }); if (t > tKrise) sweat(-.8, -1.75, -2.65, tKrise);
        L1(bc.s, 'DANN KAM DIE', .56); L2(t, tKrise - .1, 'WELTWIRTSCHAFTSKRISE!', .42, '#ff5a4a'); } },
    // C2 Exporte brechen ein, Käse stapelt sich
    { s: tDie - .05, e: tAlso - .05, light: DIM, cam: C(tDie, tAlso, -10.4, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'cellar' }); const g = clamp((t - tStapelte + .6) / 1.0, 0, 1); cheeseMountain(.05, -2.25, 1 + g * 4, 3 + g * 2);
        P(senn, { x: -1.3, face: 1, pose: t > tStapelte ? 'shock' : 'carry', item: null, expr: t > tStapelte ? 'shock' : 'worried', z: -2.6 }); P(boss, { x: 1.3, face: -1, pose: 'shock', expr: t > tBrachen ? 'shock' : 'worried', z: -2.6 });
        L1(tDie - .05, 'EXPORTE BRECHEN EIN', .46); L2(t, tStapelte - .1, 'DER KÄSE STAPELT SICH!', .42, '#ff9a4a'); } },
    // C3 selbst essen – geschmolzen
    { s: tAlso - .05, e: bk.s, light: GOLDL, cam: C(tAlso, bk.s, -9.9, -9.4, -2), fx: () => { flash(tGeschm, .35, '255,220,120'); sparkle(.35, -1.7, -2.3, tGeschm, .5, 8); },
      draw: t => { bgPass({ w: 'hall' }); table(.35, -2.35, 1.4, '#8a5a32'); caquelon(.35, -.82, -2.36, .7, gk(tGeschm - .1));
        if (t < tGeschm - .1) wheel(.35, -.84, -2.37, .36, 1, 'KÄSE');
        P(boss, { x: -1.0, face: 1, pose: t > tGeschm ? 'cheer' : 'point', expr: 'grin' });
        L1(tAlso - .05, 'DIE SCHWEIZER SOLLEN', .48); L2(t, tSelbst - .1, t < tGeschm - .1 ? 'SELBST ESSEN!' : 'GESCHMOLZEN!', .6, '#ffe14d'); } },
    // K1 Nationalgericht
    { s: bk.s, e: tPlakate - .05, light: DAY, cam: C(bk.s, tPlakate, -10.2, -9.5, 2), fx: () => { sparkle(0, -1.6, -2.3, tNational, .55, 9); },
      draw: t => { bgPass({ w: 'alps' }); crossFlag(-.25, -2.8, -2.25, .9); table(.1, -2.35, 1.3, '#8a5a32'); caquelon(.1, -.82, -2.36, .62, 1);
        P(boss, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin' }); P(senn, { x: 1.2, face: -1, pose: t > tNational ? 'cheer' : 'idle', expr: 'grin' });
        L1(bk.s, 'FONDUE WIRD', .56); L2(t, tNational - .1, 'NATIONALGERICHT!', .52, '#ffe14d'); } },
    // K2 Plakate Fondue-Wetter
    { s: tPlakate - .05, e: tEs - .05, light: () => ({ gold: .1, night: .15 }), cam: C(tPlakate, tEs, -10.0, -9.5, -2), fx: () => { if (T > tSchnee - .2) snowfall(110); },
      draw: t => { bgPass({ w: 'street' }); poster(0, -2.55, -2.3, 1.15, gk(tPlakate), 'BEI REGEN & SCHNEE:', 'FONDUE-WETTER!');
        P(baeuerin, { x: -1.15, face: 1, pose: 'point', expr: 'grin', hat: 'scarf' }); P(kind, { x: 1.2, face: -1, pose: t > tWetter ? 'cheer' : 'idle', expr: 'grin' });
        L1(tPlakate - .05, 'PLAKATE:', .6); L2(t, tWetter - .1, '„FONDUE-WETTER“', .54, '#ffe14d'); } },
    // K3 Rezepte für 4 bis 100
    { s: tEs - .05, e: ba.s, light: GOLDL, cam: C(tEs, ba.s, -10.0, -9.5, 2), fx: () => {},
      draw: t => { bgPass({ w: 'hall' }); const n = t < tVier ? 4 : t < tHundert ? 4 : Math.round(lerp(4, 100, clamp((t - tHundert) / .6, 0, 1)));
        recipe(.35, -2.6, -2.3, 1.0, gk(tEs), n); P(koechin, { x: -1.0, face: 1, pose: t > tHundert ? 'shock' : 'point', expr: t > tHundert ? 'shock' : 'grin' });
        L1(tEs - .05, 'REZEPTE FÜR', .58); L2(t, tVier - .1, t < tHundert ? '4 PERSONEN…' : 'BIS 100 PERSONEN!', .5, '#ffe14d'); } },
    // A1 Armee
    { s: ba.s, e: tZu - .05, light: DAY, cam: C(ba.s, tZu, -10.3, -9.6, -2), fx: () => { sparkle(.0, -1.6, -2.3, tSets, .45, 7); },
      draw: t => { bgPass({ w: 'camp' }); crate(.95, -2.2, .8, 'FONDUE-SET'); table(-.2, -2.35, 1.3, '#6a5a3a'); caquelon(-.2, -.82, -2.36, .6, gk(tSets - .1));
        P(soldat, { x: -1.2, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, expr: 'grin' }); P(soldat, { x: .45, face: -1, pose: t > tSets ? 'cheer' : 'idle', expr: 'grin', seed: 72, z: -2.75 });
        L1(ba.s, 'DIE ARMEE HALF MIT', .5); L2(t, tSets - .1, 'FONDUE-SETS!', .6, '#ffe14d'); } },
    // A2 Zu Hause für die Familie
    { s: tZu - .05, e: bt.s, light: ROOM, cam: C(tZu, bt.s, -10.0, -9.5, 2), fx: () => { sparkle(0, -1.6, -2.3, tFamilien, .4, 6); },
      draw: t => { bgPass({ w: 'parlor' }); table(0, -2.35, 1.9, '#8a5a32'); caquelon(0, -.82, -2.36, .62, 1);
        P(soldat, { x: -.95, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, hat: 'hair', must: '#4a3226', expr: 'grin' });
        P(baeuerin, { x: .95, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: 1, expr: 'grin' }); P(kind, { x: .05, face: 1, pose: t > tFamilien ? 'cheer' : 'idle', expr: 'grin', z: -2.75 });
        L1(tZu - .05, 'ZU HAUSE KOCHTEN', .52); L2(t, tFamilien - .1, 'DIE SOLDATEN!', .6, '#ffe14d'); } },
    // T1 Gratis-Kostproben
    { s: bt.s, e: tFondueS - .05, light: DAY, cam: C(bt.s, tFondueS, -10.1, -9.5, -2), fx: () => { sparkle(0, -1.7, -2.3, tGratis, .45, 7); },
      draw: t => { bgPass({ w: 'street' }); table(0, -2.35, 1.5, '#c8282e'); caquelon(0, -.82, -2.36, .62, 1); sign(0, -2.75, -2.3, 1.6, 'GRATIS!');
        P(koechin, { x: -1.05, face: 1, pose: 'hold', item: 'cube', expr: 'grin' }); P(senn, { x: 1.1, face: -1, pose: 'hold', item: 'fork', forkA: -2.2, cheesy: 1, expr: 'grin', hat: 'fedora', c: '#6a5a8a', must: null, seed: 64 });
        L1(bt.s, 'GRATIS-KOSTPROBEN', .5); } },
    // T2 Slogan
    { s: tFondueS - .05, e: tKurz - .05, light: GOLDL, cam: C(tFondueS, tKurz, -10.0, -9.6, 2), fx: () => {},
      draw: t => { bgPass({ w: 'street' }); banner(0, -2.75, -2.3, 2.9, 'FONDUE ISCH GUET', t > tLuune - .6 ? 'UND GIT E GUETI LUUNE' : '…', '#c8282e');
        P(senn, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin', jump: -.06 * Math.abs(Math.sin(t * 6)) }); P(baeuerin, { x: 1.15, face: -1, pose: t > tLuune ? 'cheer' : 'wave', expr: 'grin' });
        L1(tFondueS - .05, 'DER WERBESPRUCH:', .5); } },
    // T3 Figugegl
    { s: tKurz - .05, e: bo.s, light: GOLDL, cam: C(tKurz, bo.s, -9.8, -9.3, -3), fx: () => { flash(tFigu, .4); sparkle(0, -3.3, -2.3, tFigu, .6, 10); },
      draw: t => { bgPass({ w: 'street' }); banner(0, -2.75, -2.3, 2.9, 'FONDUE ISCH GUET', 'UND GIT E GUETI LUUNE', '#c8282e');
        P(senn, { x: -1.15, face: 1, pose: 'cheer', expr: 'grin' }); P(baeuerin, { x: 1.15, face: -1, pose: 'cheer', expr: 'grin' });
        L1(tKurz - .05, 'KURZ:', .64); L2(t, tFigu - .1, 'FIGUGEGL!', .8, '#ffe14d'); } },
    // O1 Weltausstellung New York 1964
    { s: bo.s, e: tAmerika - .05, light: DAY, cam: C(bo.s, tAmerika, -10.3, -9.6, 2), fx: () => { sparkle(0, -1.6, -2.3, tServ, .45, 7); },
      draw: t => { bgPass({ w: 'fair' }); table(0, -2.35, 1.5, '#d8282e'); caquelon(0, -.82, -2.36, .62, 1); crossFlag(-.25, -2.7, -2.4, .7);
        P(koechin, { x: -1.1, face: 1, pose: 'point', expr: 'grin' }); P(ami, { x: 1.1, face: -1, pose: t > tServ ? 'hold' : 'idle', item: t > tServ ? 'fork' : null, forkA: -2.3, cheesy: 1, expr: t > tServ ? 'grin' : 'neutral' });
        L1(bo.s, 'WELTAUSSTELLUNG NEW YORK', .4); L2(t, t1964 - .1, t < tServ ? '1964' : '1964: FONDUE!', .58, '#ffe14d'); } },
    // O2 Fondue-Fieber + Schokolade
    { s: tAmerika - .05, e: be.s, light: () => ({ gold: .45, night: .2 }), cam: C(tAmerika, be.s, -10.1, -9.5, -2), fx: () => { sparkle(.2, -1.6, -2.3, tSchoko, .5, 8); },
      draw: t => { bgPass({ w: 'fair' }); const ch = t > tSchoko - .1; table(0, -2.35, 1.9, '#8a5a32'); caquelon(-.4, -.82, -2.36, .55, 1); if (ch) caquelon(.45, -.82, -2.36, .55, gk(tSchoko - .1), { choc: true, pot: '#f2efe6' });
        P(ami, { x: -1.05, face: 1, pose: 'hold', item: 'fork', forkA: stir(t), cheesy: 1, expr: 'grin', jump: -.05 * Math.abs(Math.sin(t * 7)) }); P(amiF, { x: 1.05, face: -1, pose: 'hold', item: 'fork', forkA: stir(t, 2), cheesy: ch ? 'choc' : 1, expr: 'grin', jump: -.05 * Math.abs(Math.sin(t * 7 + 1)) });
        L1(tAmerika - .05, 'AMERIKA:', .6); L2(t, tFieber - .1, ch ? 'SOGAR MIT SCHOKOLADE!' : 'FONDUE-FIEBER!', ch ? .42 : .58, ch ? '#ff9a4a' : '#ffe14d'); } },
    // E1 1999 aufgelöst
    { s: be.s, e: tDas - .05, light: DIM, cam: C(be.s, tDas, -10.2, -9.5, 2), fx: () => { },
      draw: t => { bgPass({ w: 'office' }); bigCal(.45, -2.7, -2.3, .8, '1999', 'KÄSEUNION', gk(t1999 - .1), '#2a2c3a');
        P(boss, { x: -1.0, face: 1, pose: t > tKorr ? 'shock' : 'idle', expr: t > tKorr ? 'shock' : 'worried' }); if (t > tKorr) sweat(-.8, -1.8, -2.65, tKorr);
        L1(be.s, 'KORRUPTIONSSKANDALE', .44); if (t > tAufg - .1) stampText(.45, -2.6, -2.2, tAufg, 'AUFGELÖST', .38, '#ff5a4a'); } },
    // E2 Fondue blieb – deutsche Silvestertische
    { s: tDas - .05, e: bp.s, light: NIGHTR, cam: C(tDas, bp.s, -10.2, -9.5, -2), fx: () => { sparkle(0, -1.7, -2.3, tBlieb, .45, 7); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1 }); L1(tDas - .05, 'DAS FONDUE BLIEB', .52); L2(t, tDeutsch - .1, 'AUCH BEI UNS AN SILVESTER', .4, '#ffe14d'); } },
    // P1 Käseberg loswerden
    { s: bp.s, e: tHeute - .05, light: DIM, cam: C(bp.s, tHeute, -10.4, -9.7, 2), fx: () => {},
      draw: t => { bgPass({ w: 'cellar' }); cheeseMountain(.35, -2.25, 5, 5); P(boss, { x: -1.25, face: 1, pose: 'push', expr: t > tKaeseberg ? 'worried' : 'grin', lean: 8 }); if (t > tKaeseberg) sweat(-1.05, -1.8, -2.65, tKaeseberg);
        L1(bp.s, 'DAS KARTELL WOLLTE NUR', .44); L2(t, tKaeseberg - .1, 'DEN KÄSEBERG LOSWERDEN', .42, '#ff9a4a'); } },
    // P2 heute rühren wir freiwillig
    { s: tHeute - .05, e: 9999, light: NIGHTR, cam: C(tHeute, tHeute + 3.5, -9.9, -9.4, -2), fx: () => { sparkle(0, -1.7, -2.3, tFrei, .55, 9); },
      draw: t => { bgPass({ w: 'living' }); famTable(t, { party: 1, kidItem: 'fork' }); L1(tHeute - .05, 'HEUTE RÜHREN WIR', .52); L2(t, tFrei - .1, 'FREIWILLIG DARIN HERUM!', .42, '#ffe14d'); } },
  ];
  for (const sh of SHOTS) sh.capY = sh.capY || 1560;
}

build();
window.render = render;
