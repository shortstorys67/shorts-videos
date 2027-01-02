// ===== Quadrantiden: Welten + Requisiten (eigene, generische Zeichnungen; Sternbilder stilisiert) =====
// ---- Bildschirm-Himmel (ohne Mond: Mondsichel geht erst nach dem Maximum auf) ----
const SKYSTARS = Array.from({ length: 320 }, (_, i) => ({ x: rnd(i * 3 + 1), y: rnd(i * 5 + 2), r: .8 + 2.2 * Math.pow(rnd(i * 7 + 3), 3), p: rnd(i * 11) * 6 }));
function skyOff() { return { px: -cam.x * 26 + (cam.sx || 0), py: cam.hy * .35 + (cam.sy || 0) }; }
function nightSky(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060a24'); g.addColorStop(.45, '#121a4a'); g.addColorStop(.8, '#2c3474'); g.addColorStop(1, '#4a4a88');
  X.fillStyle = g; X.fillRect(0, 0, W, H); HOR = hx('#3a4284');
  const { px, py } = skyOff();
  // Milchstraßen-Schleier
  X.save(); X.globalAlpha = .18; X.translate(W * .5 + px * .5, 500 + py * .5); X.rotate(-.5);
  const mg = X.createLinearGradient(0, -160, 0, 160); mg.addColorStop(0, 'rgba(160,170,255,0)'); mg.addColorStop(.5, 'rgba(200,200,255,1)'); mg.addColorStop(1, 'rgba(160,170,255,0)');
  X.fillStyle = mg; X.fillRect(-1400, -160, 2800, 320); X.restore();
  for (const s of SKYSTARS) { const x = ((s.x * (W + 300) + px * .6) % (W + 300) + W + 300) % (W + 300) - 150, y = s.y * 1250 - 80 + py * .6, tw = .55 + .45 * Math.sin(T * 2.6 + s.p);
    X.fillStyle = `rgba(255,248,225,${tw})`; X.beginPath(); X.arc(x, y, s.r, 0, 2 * PI); X.fill(); }
  if (o.cons) constellations(o.cons, px, py);
  if (o.comet) comet(o.comet, px, py);
  if (o.met) meteorShower(o.met, px, py, o.metBig || 1);
}
// Sternbild-Punkte (Bildschirm, relativ zum Zentrum), stilisiert
const CONS = {
  boot: { at: [-270, 150], pts: [[0, 190], [-60, 80], [70, 70], [-80, -40], [50, -60], [-10, -170]], ln: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]], main: 0, name: 'BÄRENHÜTER' },
  drac: { at: [250, -60], pts: [[-120, 210], [-60, 150], [-90, 70], [-20, 20], [60, 40], [120, -20], [90, -110], [150, -180], [210, -150], [190, -90]], ln: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 6]], name: 'DRACHE' },
  quad: { at: [-10, -20], pts: [[-80, -70], [90, -70], [-80, 100], [40, 45], [78, -5]], ln: [[0, 1], [0, 2], [1, 4], [4, 3], [3, 2]], name: 'MAUERQUADRANT' },
};
const RADIANT = [-10 + 0, -20 + 10];
function constellations(c, px, py) {
  const cx = W * .5 + px * .6, cy = (c.cy || 560) + py * .6; X.save(); X.lineCap = 'round';
  for (const key of ['boot', 'drac', 'quad']) { const k = c[key] || 0; if (k <= 0) continue; const C0 = CONS[key], ox = cx + C0.at[0], oy = cy + C0.at[1];
    const a = clamp(k, 0, 1), gone = key === 'quad' ? (c.gone || 0) : 0;
    X.globalAlpha = a * (1 - gone * .75);
    if (key === 'quad') { // Instrumenten-Silhouette: Viertelkreis
      X.beginPath(); X.moveTo(ox - 80, oy - 70); X.arc(ox - 80, oy - 70, 170, 0, PI / 2); X.closePath(); X.fillStyle = 'rgba(255,214,120,.16)'; X.fill();
      X.strokeStyle = 'rgba(255,214,120,.55)'; X.lineWidth = 3; X.setLineDash([10, 10]); X.stroke(); X.setLineDash([]); }
    X.strokeStyle = key === 'quad' ? 'rgba(255,220,130,.9)' : 'rgba(170,200,255,.8)'; X.lineWidth = 4;
    const n = Math.ceil(C0.ln.length * clamp(k * 1.2, 0, 1));
    X.beginPath(); for (const [i, j] of C0.ln.slice(0, n)) { X.moveTo(ox + C0.pts[i][0], oy + C0.pts[i][1]); X.lineTo(ox + C0.pts[j][0], oy + C0.pts[j][1]); } X.stroke();
    C0.pts.forEach((p, i) => { const r = i === C0.main ? 13 : 8; const gg = X.createRadialGradient(ox + p[0], oy + p[1], 1, ox + p[0], oy + p[1], r * 3);
      gg.addColorStop(0, 'rgba(255,250,230,1)'); gg.addColorStop(.3, 'rgba(255,240,200,.6)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = gg; X.fillRect(ox + p[0] - r * 3, oy + p[1] - r * 3, r * 6, r * 6);
      X.fillStyle = '#fffbe8'; X.beginPath(); X.arc(ox + p[0], oy + p[1], r * .5, 0, 2 * PI); X.fill(); });
    if (c.names) { X.globalAlpha = a * (1 - gone); X.font = '800 30px Poppins'; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = 7; X.strokeStyle = '#0d0a18';
      const ny = key === 'boot' ? oy + 260 : (key === 'drac' ? oy - 230 : oy - 110), nx = key === 'quad' ? ox + 10 : ox;
      X.strokeText(C0.name, nx, ny); X.fillStyle = key === 'quad' ? '#ffd86a' : '#bcd4ff'; X.fillText(C0.name, nx, ny); X.textAlign = 'left'; }
    if (key === 'quad' && c.cross > 0) { X.globalAlpha = 1; const s = 130, u = clamp(c.cross, 0, 1); X.lineWidth = 20; X.strokeStyle = '#0d0a18';
      const seg = (x0, y0, x1, y1, v) => { X.beginPath(); X.moveTo(x0, y0); X.lineTo(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v); X.stroke(); X.save(); X.lineWidth = 12; X.strokeStyle = '#ff3a3a'; X.stroke(); X.restore(); };
      seg(ox - s, oy - s + 10, ox + s, oy + s + 10, Math.min(1, u * 2)); if (u > .5) seg(ox + s, oy - s + 10, ox - s, oy + s + 10, (u - .5) * 2); }
  }
  X.restore();
}
// Meteore, die vom Radianten (im alten Mauerquadranten) ausstrahlen
function meteorShower(rate, px, py, big = 1, cy0 = 560) {
  const rx = W * .5 + px * .6 + RADIANT[0], ry = cy0 + py * .6 + RADIANT[1]; const n = Math.round(14 * rate);
  X.save(); X.globalCompositeOperation = 'lighter'; X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const per = 1.1 + rnd(i * 13) * 1.4, ph = ((T + rnd(i * 17) * per) % per) / per; if (ph > .32) continue; const u = ph / .32;
    const cyc = Math.floor((T + rnd(i * 17) * per) / per), a = rnd(i * 7 + cyc * 3.1) * 2 * PI, d0 = 90 + rnd(i * 5 + cyc) * 420, len = (160 + rnd(i * 9 + cyc) * 260) * big;
    const d1 = d0 + len * u, hx_ = rx + Math.cos(a) * d1, hy_ = ry + Math.sin(a) * d1 * .9, tl = len * .55 * Math.min(1, u * 2.5);
    const tx = hx_ - Math.cos(a) * tl, ty = hy_ - Math.sin(a) * tl * .9, fade = Math.sin(u * PI);
    const gg = X.createLinearGradient(tx, ty, hx_, hy_); gg.addColorStop(0, 'rgba(160,200,255,0)'); gg.addColorStop(.7, `rgba(200,225,255,${.55 * fade})`); gg.addColorStop(1, `rgba(255,255,255,${fade})`);
    X.strokeStyle = gg; X.lineWidth = (3 + 4 * rnd(i * 3)) * big; X.beginPath(); X.moveTo(tx, ty); X.lineTo(hx_, hy_); X.stroke();
    X.fillStyle = `rgba(255,255,240,${fade})`; X.beginPath(); X.arc(hx_, hy_, 4 * big + 3 * rnd(i), 0, 2 * PI); X.fill(); }
  X.restore();
}
function comet(o, px, py) { const k = o.k ?? 1; if (k <= 0) return; const x = o.x + px * .6, y = o.y + py * .6; X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = k;
  for (let j = 0; j < 3; j++) { X.save(); X.translate(x, y); X.rotate(-.55 + j * .12); const L = 620 - j * 120; const gg = X.createLinearGradient(0, 0, L, 0);
    gg.addColorStop(0, j === 2 ? 'rgba(140,200,255,.8)' : 'rgba(255,240,200,.75)'); gg.addColorStop(1, 'rgba(120,160,255,0)');
    X.fillStyle = gg; X.beginPath(); X.moveTo(0, -18); X.quadraticCurveTo(L * .5, -60 - j * 20 + Math.sin(T * 2 + j) * 8, L, -80 - j * 30); X.lineTo(L, 60 + j * 10); X.quadraticCurveTo(L * .5, 40, 0, 18); X.closePath(); X.fill(); X.restore(); }
  const cg = X.createRadialGradient(x, y, 2, x, y, 80); cg.addColorStop(0, 'rgba(255,255,255,1)'); cg.addColorStop(.25, 'rgba(210,240,255,.8)'); cg.addColorStop(1, 'rgba(140,200,255,0)');
  X.fillStyle = cg; X.fillRect(x - 80, y - 80, 160, 160); X.restore(); }
// ---- Winterlandschaft bei Nacht (Figuren stehen im Schnee) ----
function winterNight(o = {}) {
  nightSky(o);
  ridge(4200, '#1e2648', -200, 170, 0.0012, 2.1, .2);
  for (let i = 0; i < 26; i++) pine(1500, -1400 + i * 110 + rnd(i) * 40, 14 + rnd(i * 3) * 8);
  ridge(1800, '#3a4670', -60, 60, 0.0026, 5.3, .15);
  lawn(600, '#8a9ac4');
  for (let i = 0; i < 14; i++) pine(260, -170 + i * 26 + rnd(i) * 10, 2.6 + rnd(i * 3));
  lawn(140, '#9aa8d0');
  if (o.houses !== false) { lhouse(-14, 40, 1.1, '#c9b48a', false); lhouse(14, 46, 1.2, '#b9a07a', false); }
  for (const [x, s] of [[-22, 1.6], [-17, 1.2], [19, 1.4], [26, 1.8]]) pine(30, x, s);
  lawn(12, '#b4c0e0', -60, 60);
  if (o.scope) telescopeProp(o.scope, 2.2, 1.0);
}
// ---- Pariser Sternwarte 1795: Steinraum mit Mauerquadrant ----
function muralQuadrant(x, y, z, r, aim = .6) { setLayer(z, 0); X.save(); X.translate(x, y); X.lineJoin = 'round';
  X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, 0, PI / 2); X.closePath(); X.fillStyle = col('#6a4a2a'); X.fill(); ink(3, PLUM);
  X.beginPath(); X.arc(0, 0, r, 0, PI / 2); X.arc(0, 0, r * .86, PI / 2, 0, true); X.closePath(); X.fillStyle = col('#d8b050'); X.fill(); ink(2.4, PLUM);
  X.beginPath(); for (let i = 0; i <= 45; i++) { const a = i / 45 * PI / 2, l = i % 5 ? .05 : .1; X.moveTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86); X.lineTo(Math.cos(a) * r * (.86 + l), Math.sin(a) * r * (.86 + l)); } X.strokeStyle = col('#4a3018'); lw(2); X.stroke();
  for (const a of [PI / 8, PI / 4, 3 * PI / 8]) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(a) * r * .86, Math.sin(a) * r * .86); X.strokeStyle = col('#b89040'); lw(6); X.stroke(); }
  X.save(); X.rotate(aim); rect(-.06 * r, -.05 * r, r * 1.02, .1 * r); fillInk(col('#c89a3a'), 2.6, PLUM); rect(r * .9, -.07 * r, r * .14, .14 * r); fillInk(col('#4a3a2a'), 2.2, PLUM); X.restore();
  ell(0, 0, r * .06, r * .06); fillInk(col('#8a6a2a'), 2, PLUM);
  X.beginPath(); X.moveTo(0, 0); X.lineTo(0, r * .8); X.strokeStyle = col('#2a2026'); lw(1.6); X.stroke(); ell(0, r * .82, r * .025, r * .035); X.fillStyle = col('#2a2026'); X.fill();
  X.restore(); }
function observatory(o = {}) {
  stoneRoom({ wall: '#8a7a6a', wall2: '#766858', win: false, floor: '#5a4030', floor2: '#4a3424' });
  // hohes Fenster mit Sternenhimmel
  setLayer(8, 0); rect(1.0, -6.6, 2.6, 4.2); X.fillStyle = col('#0e1440'); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 24; i++) { ell(1.1 + rnd(i * 3) * 2.4, -6.5 + rnd(i * 5) * 4.0, .03, .03); X.fillStyle = `rgba(255,248,220,${.6 + .4 * Math.sin(T * 3 + i)})`; X.fill(); }
  X.beginPath(); X.moveTo(2.3, -6.6); X.lineTo(2.3, -2.4); X.moveTo(1.0, -4.5); X.lineTo(3.6, -4.5); X.strokeStyle = col('#3a2a20'); lw(5); X.stroke();
  muralQuadrant(-3.2, -6.4, 7.9, 4.6, o.aim ?? .55);
  // Kerzenlicht-Tisch mit Sternkatalog
  if (o.desk !== false) { deskT(3.1, 6.5, 2.2); setLayer(6.5, 0); candle(2.6, -.97, 6.5, 1.3); rect(3.0, -1.02, .9, .12); X.fillStyle = col('#f0e6cc'); X.fill(); ink(1.5, PLUM); }
}
// ---- Versammlungssaal Rom 1922 ----
function chartBoard(x, y, z, s, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1.5, -1.0, 3.0, 2.0); X.fillStyle = col('#182050', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-1.56, -1.06, 3.12, 2.12); X.strokeStyle = col('#8a5a2a', 0, 0); X.lineWidth = .06; X.stroke();
  const n = o.n ?? 24; for (let i = 0; i < 24; i++) { const cx = -1.28 + (i % 6) * .51, cy = -.75 + Math.floor(i / 6) * .5; if (i >= n) break;
    X.beginPath(); for (let k = 0; k < 4; k++) { const a = rnd(i * 9 + k) * 6.28, r = .08 + rnd(i * 5 + k) * .1; const xx = cx + Math.cos(a) * r, yy = cy + Math.sin(a) * r * .8; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }
    X.strokeStyle = 'rgba(180,205,255,.9)'; X.lineWidth = .02; X.stroke(); }
  if (o.quad !== undefined) { const cx = -1.28 + 3 * .51, cy = -.75 + 1 * .5; X.beginPath(); X.moveTo(cx - .12, cy - .1); X.arc(cx - .12, cy - .1, .24, 0, PI / 2); X.closePath(); X.fillStyle = 'rgba(255,214,120,.9)'; X.fill();
    if (o.quad > 0) { const u = clamp(o.quad, 0, 1); X.lineCap = 'round'; X.strokeStyle = '#ff3a3a'; X.lineWidth = .07; X.beginPath(); X.moveTo(cx - .24, cy - .2); X.lineTo(cx - .24 + .48 * Math.min(1, u * 2), cy - .2 + .4 * Math.min(1, u * 2));
      if (u > .5) { X.moveTo(cx + .24, cy - .2); X.lineTo(cx + .24 - .48 * (u - .5) * 2, cy - .2 + .4 * (u - .5) * 2); } X.stroke(); } }
  if (o.title) { X.font = '800 .2px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffd86a'; X.fillText(o.title, 0, .92); X.textAlign = 'left'; }
  X.restore(); }
function assembly(o = {}) { hallWorld({ wall: '#b8a888', wall2: '#a89878', win: false });
  for (const x of [-3.6, 3.6]) column(x, 7.5, 6, .7);
  setLayer(7.8, 0); rect(-2.6, -6.4, 5.2, .7); fillInk(col('#8a2a3a'), 2.4, PLUM); X.font = '800 .4px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#ffe8b0'); X.fillText('ROMA 1922', 0, -5.9); X.textAlign = 'left'; }
// ---- Ostasien 1490: Dächer vor Nachthimmel mit Komet ----
function eastNight(o = {}) { nightSky(o); ridge(1800, '#1e2648', -40, 60, 0.0026, 5.3, .15); lawn(600, '#2a3050');
  pagoda(-30, 120, 2.2, '#8a3a3a'); pagoda(34, 150, 2.6, '#7a3a4a'); hall(2, 60, 1.0); lawn(40, '#3a3a52'); lantern(-4, -2.2, 12, .8); lantern(4.5, -2.2, 12, .8);
  lawn(10, '#4a4660', -60, 60); }
// ---- Teleskop-Kontrollraum 2003 ----
function monitorQ(x, y, z, s, fn) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-1.4, -.95, 2.8, 1.9); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-1.3, -.85, 2.6, 1.7); X.fillStyle = '#04061a'; X.fill(); X.save(); X.beginPath(); X.rect(-1.3, -.85, 2.6, 1.7); X.clip();
  for (let i = 0; i < 40; i++) { X.fillStyle = `rgba(255,255,240,${.4 + .5 * rnd(i)})`; X.fillRect(-1.3 + rnd(i * 3) * 2.6, -.85 + rnd(i * 5) * 1.7, .012, .012); }
  fn(); X.restore(); rect(-.15, .95, .3, .35); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.stroke(); X.restore(); }
function rockShape(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI, rr = r * (.75 + .3 * rnd(i * 7 + 3)); i ? X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8) : X.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); }
  X.closePath(); X.fillStyle = '#4a4248'; X.fill(); X.strokeStyle = '#9a8e96'; X.lineWidth = r * .08; X.stroke(); ell(-r * .2, -r * .1, r * .18, r * .12); X.fillStyle = '#332e34'; X.fill(); ell(r * .3, r * .2, r * .12, r * .08); X.fill(); X.restore(); }
function controlRoom() { modernRoom(); setLayer(7.9, 0); for (let i = 0; i < 5; i++) { rect(-3.6 + i * .5, -3.6, .3, 2.6); fillInk(col('#3a4458'), 2, PLUM); for (let k = 0; k < 6; k++) { ell(-3.45 + i * .5, -3.3 + k * .4, .04, .04); X.fillStyle = k % 2 ? '#7aff8a' : '#ff5a4a'; X.fill(); } } }
function telescopeProp(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  X.beginPath(); X.moveTo(0, -1.0); X.lineTo(-.45, 0); X.moveTo(0, -1.0); X.lineTo(.45, 0); X.moveTo(0, -1.0); X.lineTo(.05, 0); X.strokeStyle = col('#3a2a22'); lw(6); X.stroke();
  X.save(); X.translate(0, -1.05); X.rotate(-.7); rect(-.5, -.1, 1.3, .2); fillInk(col('#c8a040'), 2.6, PLUM); rect(.75, -.13, .14, .26); fillInk(col('#8a6a2a'), 2.2, PLUM); X.restore(); X.restore(); }
function farWorld(o = {}) {
  const w = o.w;
  if (w === 'winter') return winterNight(o);
  if (w === 'sky') return nightSky(o);
  if (w === 'obs') return observatory(o);
  if (w === 'rome') return assembly(o);
  if (w === 'east') return eastNight(o);
  if (w === 'ctrl') return controlRoom(o);
}
function hallWorld(o = {}) { stoneRoom({ wall: o.wall || '#c8b89a', wall2: o.wall2 || '#b4a486', win: o.win ?? true, sky: '#bcd3ea', wx: 2.8, floor: '#8a6a4e', floor2: '#7a5a40' }); }
