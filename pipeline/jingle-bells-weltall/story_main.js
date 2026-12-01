// Jingle Bells – das erste Lied im Weltall, eigentlich gar kein Weihnachtslied
// ---------- hats ----------
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift;
  X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'astro') { // white helmet ring around the head + visor glint
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .72 * hw, .66 * HH, 0, 0, 2 * PI); X.strokeStyle = col('#f4f6fa', 0, 0); X.lineWidth = .14 * hw; X.stroke();
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .79 * hw, .73 * HH, 0, 0, 2 * PI); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
    X.beginPath(); X.ellipse(0, hy + .02 * HH, .65 * hw, .59 * HH, 0, 0, 2 * PI); X.stroke();
    X.beginPath(); X.arc(-.3 * hw, hy - .25 * HH, .22 * hw, PI * 1.1, PI * 1.45); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = .05 * hw; X.stroke();
    rect(-.25 * hw, top - .18 * HH, .5 * hw, .1 * HH); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'headset') { X.beginPath(); X.ellipse(0, top + .2 * HH, .52 * hw, .34 * HH, 0, PI * .92, PI * 2.08); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.arc(0, hy, .56 * hw, PI * 1.05, PI * 1.95); X.lineWidth = .05 * hw; X.strokeStyle = '#2a2a34'; X.stroke(); ell(.55 * hw, hy, .09 * hw, .12 * hw); X.fillStyle = '#2a2a34'; X.fill();
    X.beginPath(); X.moveTo(.55 * hw, hy + .05 * HH); X.quadraticCurveTo(.5 * hw, hy + .35 * HH, .15 * hw, hy + .3 * HH); X.lineWidth = .03 * hw; X.stroke(); X.restore(); return; }
  if (t === 'bonnet') { X.beginPath(); X.ellipse(0, top + .25 * HH, .58 * hw, .45 * HH, 0, PI * .85, PI * 2.15); X.fillStyle = col('#c84a6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, hy + .2 * HH); X.lineTo(.1 * hw, hy + .5 * HH); X.lineTo(.5 * hw, hy + .2 * HH); X.strokeStyle = col('#c84a6a', 0, 0); X.lineWidth = .05 * hw; X.stroke(); X.restore(); return; }
  if (t === 'santa') { X.beginPath(); X.moveTo(-.5 * hw, top + .15 * HH); X.quadraticCurveTo(0, top - .9 * HH, .7 * hw, top - .2 * HH); X.lineTo(.5 * hw, top + .15 * HH); X.closePath(); X.fillStyle = col('#d23a3a', 0, 0); X.fill(); X.stroke();
    rect(-.55 * hw, top + .08 * HH, 1.1 * hw, .14 * HH); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); ell(.72 * hw, top - .2 * HH, .1 * hw, .1 * hw); X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hat2(t, hy, HH, hw, f, lift);
};
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'harmonica') { const cx = r[0] - .02, cy = r[1] - .05; X.save(); X.translate(cx, cy); X.rotate(-.2); rect(-.09, -.035, .18, .07); X.fillStyle = '#c9ccd6'; X.fill(); X.stroke();
    X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.07 + i * .045, -.01); X.lineTo(-.07 + i * .045, .01); } X.lineWidth = .012; X.stroke(); X.restore(); return; }
  if (t === 'bells') { for (const hnd of [l, r]) { X.beginPath(); X.moveTo(hnd[0] - .12, hnd[1] + .02); X.lineTo(hnd[0] + .12, hnd[1] + .02); X.strokeStyle = col('#8a2a2a', 0, 0); X.lineWidth = .04; X.stroke();
      for (let i = 0; i < 3; i++) { const bx = hnd[0] - .1 + i * .1 + Math.sin(T * 30 + i) * .015, by = hnd[1] + .07; ell(bx, by, .04, .04); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); } } return; }
  if (t === 'sheet') { const cx = (l[0] + r[0]) / 2, cy = Math.min(l[1], r[1]) - .1; rect(cx - .16, cy - .22, .32, .3); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.stroke(); return; }
  return _item(t, hands, h, p);
};
const astro = (o) => Object.assign({ c: '#eef1f5', hat: 'astro', belt: '#3a6ac8', shoe: '#d8dce4', seed: 71, h: 1.72, expr: 'smile' }, o);
const control = (o) => Object.assign({ c: '#f2f2f0', hat: 'headset', belt: '#2a2a34', shoe: '#2a2a34', seed: 72, h: 1.72, expr: 'neutral' }, o);
const pierpont = (o) => Object.assign({ c: '#2a2a3a', hat: 'tophat', belt: '#7a2a2a', shoe: '#1e1a20', seed: 73, h: 1.76, expr: 'smile', must: '#5a3a22' }, o);
const lady = (o) => Object.assign({ c: '#4a6a9a', hat: 'bonnet', belt: '#f2ead8', shoe: '#2a1e16', seed: 74, h: 1.6, expr: 'grin' }, o);
const villager = (o) => Object.assign({ c: '#8a6a3a', hat: 'wool', belt: '#2a2a3a', shoe: '#2a1e16', seed: 75 }, o);
const visitor = (o) => Object.assign({ c: '#3a7a6a', hat: 'cap', belt: null, shoe: '#2a2a34', seed: 76, h: 1.62, expr: 'smile' }, o);

// ---------- props ----------
function note(x, y, z, s, t0, i = 0) { if (T < t0) return; const u = T - t0, k = eob(clamp(u / .35, 0, 1)); setLayer(z, 0);
  X.save(); X.translate(x + Math.sin(T * 2 + i) * .08, y - (u * .15) % 1); X.scale(s * k, s * k); X.rotate(Math.sin(T * 1.6 + i) * .2);
  ell(0, 0, .16, .12, -.4); X.fillStyle = '#ffe14d'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.13, -.04); X.lineTo(.13, -.62); X.quadraticCurveTo(.3, -.5, .34, -.3); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.restore(); }
function notes(x, y, z, t0, n = 5, spread = 1.6, s = .7) { for (let i = 0; i < n; i++) note(x + (rnd(i * 3 + 1) - .5) * spread, y - rnd(i * 5) * 1.2, z, s * (.7 + rnd(i * 7) * .5), t0 + i * .12, i); }
function astroFace(x, y, s, expr = 'smile', seed = 1) { // small head with helmet for windows
  const HH = s, hw = s / .94; bean(x + .03 * hw, y + .03 * HH, hw * 1.03, HH * 1.05); X.fillStyle = PLUM; X.fill(); bean(x, y, hw, HH * 1.02); X.fillStyle = '#fdf8f3'; X.fill();
  for (const s2 of [-1, 1]) { ell(x + .08 * hw + s2 * .13 * hw, y, .045 * hw, .065 * hw); X.fillStyle = PLUM; X.fill(); }
  X.beginPath(); if (expr === 'shock') { ell(x + .07 * hw, y + .25 * HH, .06 * hw, .09 * HH); X.fillStyle = '#4a1d2c'; X.fill(); } else { X.arc(x + .07 * hw, y + .16 * HH, .1 * hw, .2 * PI, .8 * PI); X.strokeStyle = PLUM; X.lineWidth = .03 * s; X.stroke(); }
  X.beginPath(); X.ellipse(x, y + .02 * HH, .72 * hw, .66 * HH, 0, 0, 2 * PI); X.strokeStyle = '#f4f6fa'; X.lineWidth = .14 * hw; X.stroke(); }
function capsule(x, y, z, s, rot = 0, faces = null, num = '') { setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(-.55, -1); X.lineTo(.55, -1); X.lineTo(1, .6); X.lineTo(-1, .6); X.closePath(); X.fillStyle = col('#2a2e3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-.4, -1.45, .8, .45); X.fillStyle = col('#3a3e4c', 0, 0); X.fill(); X.stroke(); rect(-1.05, .6, 2.1, .7); X.fillStyle = col('#e8ecf2', 0, 0); X.fill(); X.stroke();
  for (let i = -3; i <= 3; i++) { X.beginPath(); X.moveTo(i * .3, .6); X.lineTo(i * .3, 1.3); X.strokeStyle = col('#b8bcc8', 0, 0); X.lineWidth = .02; X.stroke(); }
  for (const wx of [-.3, .3]) { ell(wx, -.35, .27, .31); X.fillStyle = col('#1a2a4a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
    if (faces) { X.save(); ell(wx, -.35, .27, .31); X.clip(); astroFace(wx, -.3, .24, faces, wx > 0 ? 2 : 1); X.restore(); } }
  if (num) { X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(num, 0, 1.08); X.textAlign = 'left'; }
  X.restore(); }
function spaceWorld() { X.setTransform(1, 0, 0, 1, 0, 0); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05060f'); g.addColorStop(1, '#141a3a'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) { const x = rnd(i * 3 + 7) * W, y = rnd(i * 5 + 3) * H, r = .6 + rnd(i * 11) * 1.8; X.fillStyle = `rgba(255,255,255,${.35 + .6 * Math.abs(Math.sin(T * 1.5 + i))})`; X.beginPath(); X.arc(x, y, r, 0, 2 * PI); X.fill(); }
  const ex = W / 2, ey = H * 1.55, er = H * .82; const eg = X.createRadialGradient(ex, ey - er * .6, er * .2, ex, ey, er); eg.addColorStop(0, '#5ab0f0'); eg.addColorStop(.8, '#2a6ac0'); eg.addColorStop(1, '#1a3a7a');
  X.beginPath(); X.arc(ex, ey, er, 0, 2 * PI); X.fillStyle = eg; X.fill(); X.lineWidth = 18; X.strokeStyle = 'rgba(140,200,255,.45)'; X.stroke();
  X.save(); X.beginPath(); X.arc(ex, ey, er, 0, 2 * PI); X.clip(); for (let i = 0; i < 6; i++) { X.fillStyle = 'rgba(90,170,100,.85)'; X.beginPath(); X.ellipse(((i * 260 + T * 12) % (W + 400)) - 200, ey - er + 80 + rnd(i) * 160, 120 + rnd(i * 3) * 90, 40 + rnd(i * 5) * 30, 0, 0, 2 * PI); X.fill(); }
  X.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 8; i++) { X.beginPath(); X.ellipse(((i * 190 + T * 20) % (W + 300)) - 150, ey - er + 60 + rnd(i * 9) * 220, 90, 18, 0, 0, 2 * PI); X.fill(); } X.restore(); }
function cockpit() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a3e4a'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#5a5e6c'); X.fill();
  for (const wx of [-2.2, 2.2]) { ell(wx, -3.2, 1.0, 1.15); X.fillStyle = '#070a1a'; X.fill(); ink(5, PLUM);
    X.save(); ell(wx, -3.2, 1.0, 1.15); X.clip(); for (let i = 0; i < 20; i++) { ell(wx - 1 + rnd(i * 3 + wx) * 2, -4.3 + rnd(i * 7) * 2.2, .03, .03); X.fillStyle = '#ffffff'; X.fill(); }
    ell(wx, -1.4, 1.6, .9); X.fillStyle = '#3a8ae0'; X.fill(); X.restore(); }
  rect(-40, -1.5, 80, 1.5); X.fillStyle = col('#4a4e5a'); X.fill(); ink(3, PLUM);
  for (let i = 0; i < 16; i++) { const px = -7 + i * .9; rect(px, -1.3, .5, .3); X.fillStyle = col('#2a2e38'); X.fill(); ell(px + .12, -1.15, .06, .06); X.fillStyle = ['#e04a3a', '#4ae07a', '#f0c030'][i % 3]; X.fill(); }
  floorBoards('#4a4e5a', '#3a3e48'); }
function controlRoom() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a3040'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#4a5a6a'); X.fill(); rect(-3.5, -5.5, 7, 3.2); X.fillStyle = col('#0e1a2a'); X.fill(); ink(4, PLUM);
  X.beginPath(); for (let x = -3.3; x < 3.3; x += .05) X.lineTo(x, -3.9 + Math.sin(x * 1.8 + T * .5) * .9); X.strokeStyle = '#4ae07a'; lw(3); X.stroke();
  floorBoards('#5a5e6a', '#4a4e58'); }
function horse(x, y, z, s, run = 0, face = 1, o = {}) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * face, s);
  const g = Math.sin(run), c = o.c || '#8a5a34';
  for (const [lx, ph] of [[-.55, 0], [-.35, PI], [.4, PI / 2], [.6, PI * 1.5]]) { const a = Math.sin(run + ph) * .4; X.beginPath(); X.moveTo(lx, -.75); X.lineTo(lx + Math.sin(a) * .35, -.38); X.lineTo(lx + Math.sin(a) * .5, -.02); X.strokeStyle = PLUM; X.lineWidth = .1; X.lineCap = 'round'; X.stroke(); }
  ell(0, -.9 + g * .02, .8, .35); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(.55, -1.05); X.quadraticCurveTo(.75, -1.6, .95, -1.75); X.lineTo(1.15, -1.5); X.quadraticCurveTo(.95, -1.2, .8, -.85); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  ell(1.15, -1.62, .3, .16, .4); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke(); ell(1.08, -1.72, .035, .045); X.fillStyle = PLUM; X.fill();
  X.beginPath(); X.moveTo(.92, -1.78); X.lineTo(.95, -1.98); X.lineTo(1.04, -1.8); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(.95, -1.8); X.quadraticCurveTo(.6, -1.5, .55, -1.05); X.strokeStyle = col('#3a2416', 0, 0); X.lineWidth = .09; X.stroke();
  X.beginPath(); X.moveTo(-.78, -1.0); X.quadraticCurveTo(-1.1, -.9 + g * .1, -1.05, -.5); X.strokeStyle = col('#3a2416', 0, 0); X.lineWidth = .1; X.stroke();
  if (o.bells) for (let i = 0; i < 4; i++) { ell(.1 + i * .16, -.72, .045, .045); X.fillStyle = '#f0c030'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .02; X.stroke(); }
  if (o.helmet) { X.beginPath(); X.ellipse(1.1, -1.65, .45, .38, .3, 0, 2 * PI); X.strokeStyle = '#f4f6fa'; X.lineWidth = .08; X.stroke(); X.strokeStyle = PLUM; X.lineWidth = .025; X.stroke(); }
  X.restore(); }
function sleigh(x, y, z, s, face = 1, c = '#c8282e') { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * face, s);
  X.beginPath(); X.moveTo(-.8, -.15); X.lineTo(.7, -.15); X.quadraticCurveTo(1.0, -.15, .95, -.4); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.moveTo(-.75, -.25); X.lineTo(-.85, -.9); X.lineTo(-.3, -.75); X.lineTo(.5, -.75); X.lineTo(.6, -.25); X.closePath(); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .045; X.stroke();
  X.beginPath(); X.moveTo(-.6, -.6); X.lineTo(.4, -.6); X.strokeStyle = '#f0c030'; X.lineWidth = .04; X.stroke(); X.restore(); }
function heart(x, y, z, s, t0) { if (T < t0) return; const k = eob(clamp((T - t0) / .3, 0, 1)); setLayer(z, 0); X.save(); X.translate(x, y - (T - t0) * .2); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, .3); X.bezierCurveTo(-.5, 0, -.3, -.4, 0, -.15); X.bezierCurveTo(.3, -.4, .5, 0, 0, .3); X.fillStyle = '#ff5a7a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke(); X.restore(); }
function songSheet(x, y, z, s, k = 1, title = 'JINGLE BELLS', rot = -.04) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#f6efdc', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  X.font = '800 .085px Poppins'; X.textAlign = 'center'; X.fillStyle = '#3a2a22'; const ln = title.split('|'); ln.forEach((l, i) => X.fillText(l, 0, -.5 + i * .1));
  for (let r = 0; r < 4; r++) { const yy = -.26 + r * .22; X.beginPath(); for (let l = 0; l < 5; l++) { X.moveTo(-.4, yy + l * .025); X.lineTo(.4, yy + l * .025); } X.strokeStyle = '#8a7a6a'; X.lineWidth = .006; X.stroke();
    for (let j = 0; j < 6; j++) { ell(-.32 + j * .13, yy + .02 + rnd(r * 9 + j) * .08, .022, .017); X.fillStyle = '#2a2020'; X.fill(); } }
  X.restore(); X.textAlign = 'left'; }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.12); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function xtree(x, z, s, lit = 1) { pine(z, x, s); setLayer(z, 0); for (let i = 0; i < 10; i++) { const yy = -1.1 * s - rnd(i * 3) * 3.2 * s, ww = (1.3 - (-yy / s - 1) * .3) * s; ell(x + (rnd(i * 5) - .5) * ww, yy, .07 * s, .07 * s); X.fillStyle = ['#e04a3a', '#f0c030', '#4a8ae0'][i % 3]; X.fill(); ink(1.6, PLUM); }
  X.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? .1 * s : .25 * s, a = j * PI / 5 - PI / 2; X.lineTo(x + Math.cos(a) * r, -4.75 * s + Math.sin(a) * r); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill(); ink(2, PLUM); }
function turkey(x, y, z, s) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); ell(0, -.18, .4, .2); X.fillStyle = col('#c87a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (const sx of [-1, 1]) { X.beginPath(); X.moveTo(sx * .3, -.25); X.lineTo(sx * .5, -.42); X.strokeStyle = '#f2ead8'; X.lineWidth = .06; X.stroke(); }
  ell(0, 0, .55, .08); X.fillStyle = '#f2f2f2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); X.restore(); }
function museum() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a3a44'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#d8d0c0'); X.fill(); for (const px of [-4.5, 4.5]) { rect(px - .4, -16, .8, 16); fillInk(col('#ece6da'), 3, PLUM); }
  floorBoards('#8a7a6a', '#6a5a4c'); }
function vitrine(x, z, s, k = 1) { setLayer(z, 0); rect(x - .6 * s, -.95 * s, 1.2 * s, .95 * s); fillInk(col('#5a4a3a'), 3, PLUM);
  rect(x - .6 * s, -1.75 * s, 1.2 * s, .8 * s); X.fillStyle = 'rgba(190,225,255,.35)'; X.fill(); ink(3, PLUM);
  X.save(); X.translate(x - .22 * s, -1.15 * s); X.rotate(-.15); rect(-.18 * s, -.06 * s, .36 * s, .12 * s); X.fillStyle = '#c9ccd6'; X.fill(); ink(2, PLUM); X.restore();
  for (let i = 0; i < 4; i++) { ell(x + (.1 + i * .1) * s, -1.12 * s, .045 * s, .045 * s); X.fillStyle = '#f0c030'; X.fill(); ink(1.6, PLUM); }
  X.beginPath(); X.moveTo(x + .05 * s, -1.2 * s); X.lineTo(x + .45 * s, -1.2 * s); X.strokeStyle = col('#8a2a2a'); lw(3); X.stroke();
  X.beginPath(); X.moveTo(x - .45 * s, -1.65 * s); X.lineTo(x - .25 * s, -1.4 * s); X.strokeStyle = 'rgba(255,255,255,.7)'; lw(3); X.stroke(); }
function farWorld(o = {}) { if (o.space) return spaceWorld(); if (o.cockpit) return cockpit(); if (o.control) return controlRoom(); if (o.parlor) return parlor(o); if (o.street) return street(); if (o.museum) return museum(); village(); }

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('space'), bu = B('ufo'), bj = B('jingle'), bw = B('why'), bo = B('origin'), bm = B('myth'), bp = B('payoff');
  const tErste = w('erste'), tWelt = w('Weltall'), tWeih = w('Weihnachtslied'), tNur = w('Nur'), tKeins = w('keins'),
    tDez = w('Dezember'), tGem6 = w('6'), tGem7 = w('7'), tTreff = w('treffen'), t30 = w('30'), tZent = w('Zentimeter'),
    tKurz = w('Kurz'), tStaff = w('Stafford', bu.s), tUnb = w('unbekanntes'), tObj = w('Objekt'), tNord = w('Norden'), tSued = w('Süden'), tSign = w('Signal'), tKommt = w('Kommt'), tSanta = w('Weihnachtsmann'),
    tMusik = w('Musik'), tSchirra = w('Schirra'), tMund = w('Mundharmonika'), tSchuett = w('schüttelt'), tJingle = w('Jingle', bj.s), tInstr = w('Instrumente'), tGesch = w('geschmuggelt'), tZahn = w('Zahnseide'),
    tWeiss = w('Weißt'), tText = w('Text'), tKein = w('kein', bw.s), tSchlitt = w('Schlittenfahrt'), tFlirt = w('Flirten'), tWett = w('Wettrennen'),
    tPier = w('Pierpont'), t1857 = w('1857'), tBoston = w('Boston'), tTitel = w('Titel'), tEinsp = w('einspännige'), tZweiJ = w('zwei', bo.s), tJB2 = w('Jingle', bo.s),
    tOft = w('Oft'), tErnte = w('Erntedankfest'), tBew = w('Bewiesen'), tNicht = w('nicht', bm.s), tErstMit = w('Erst', bm.s + 1), tZeit = w('Zeit'),
    tMundH = w('Mundharmonika', bp.s), tSmith = w('Smithsonian-Museum'), tWash = w('Washington'), tDas = w('Das', bp.s + 2), tHandelt = w('handelt'), tPferd = w('Pferd');
  KICKS = [{ t: tErste, a: 8 }, { t: tWeih, a: 8 }, { t: tKeins, a: 11 }, { t: tTreff, a: 7 }, { t: t30, a: 9 }, { t: tUnb, a: 10 }, { t: tSign, a: 8 }, { t: tSanta, a: 10 }, { t: tJingle, a: 12 },
    { t: tGesch, a: 7 }, { t: tKein, a: 10 }, { t: tWett, a: 8 }, { t: t1857, a: 7 }, { t: tJB2, a: 9 }, { t: tNicht, a: 10 }, { t: tSmith, a: 6 }, { t: tPferd, a: 13 }];
  TREMORS = [{ a: tUnb - .1, b: tSign + .6, amp: 2.2 }, { a: tWett - .2, b: tWett + 1.0, amp: 2.6 }, { a: tPferd - .1, b: tPferd + .7, amp: 2.4 }];
  DANGER = [tUnb, tNicht];
  const C = (t0, t1, a, b, r) => (t => keys(t, [{ t: t0, x: 0, y: -1.5, z: a, hy: 250, roll: r }, { t: t1, x: .1, y: -1.6, z: b, hy: 245, roll: r * 1.8 }]));
  SHOTS = [
    // 0a hook: capsule in orbit, notes float out, astronauts in windows
    { s: 0, e: tNur - .05, cam: C(0, tNur, -11.5, -10.0, -2),
      draw: t => { bgPass({ space: true }); capsule(0, -2.4, -2.3, 1.05, Math.sin(T * .5) * .08, 'smile', 'GEMINI');
        notes(0, -3.6, -2.25, tErste, 7, 2.6, .75);
        if (t > tWelt - .1) label(0, -4.4, -2.2, tWelt, 'ERSTES LIED IM ALL', .38, '#ffe14d');
        if (t > tWeih - .1) { label(0, -3.9, -2.2, tWeih, 'EIN WEIHNACHTSLIED!', .3, '#ffffff'); sparkle(0, -2.4, -2.15, tWeih, .45, 6); } } },
    // 0b hook: ...actually not one
    { s: tNur - .05, e: bs.s, cam: C(tNur, bs.s, -10.2, -9.4, 3),
      draw: t => { bgPass({ space: true });
        person(astro({ x: -.55, z: -2.5, y: -1.1 + Math.sin(T * 1.5) * .12, face: 1, lean: -8, pose: t > tKeins ? 'shock' : 'idle', expr: t > tKeins ? 'shock' : 'smile' }));
        setLayer(-2.4, 0); X.save(); X.translate(0, -.7); xtree(.8, -2.4, .38); X.restore();
        if (t > tKeins - .1) { stampText(.8, -2.9, -2.2, tKeins, 'GAR KEINS?!', .4); qmarks(-.55, -2.85, -2.2, tKeins, 3, .4); } } },
    // 1a Dec 1965: two capsules meet
    { s: bs.s, e: t30 - .05, cam: C(bs.s, t30, -12, -10.5, -2),
      draw: t => { bgPass({ space: true }); const d = lerp(1.6, .95, ramp(t, tTreff - .5, 1.8));
        capsule(-d, -2.6, -2.3, .62, .5 + Math.sin(T * .5) * .05, 'smile', '6'); capsule(d, -2.5, -2.3, .62, -.5 + Math.sin(T * .6) * .05, 'smile', '7');
        label(0, -4.5, -2.2, tDez, 'DEZEMBER 1965', .4, '#ffe14d');
        if (t > tGem6 - .1) label(-1.0, -1.25, -2.2, tGem6, 'GEMINI 6', .26, '#ffffff');
        if (t > tGem7 - .1) label(1.0, -1.25, -2.2, tGem7, 'GEMINI 7', .26, '#ffffff');
        if (t > tTreff - .1) sparkle(0, -2.6, -2.15, tTreff, .6, 6); } },
    // 1b only 30 cm apart
    { s: t30 - .05, e: bu.s, cam: C(t30, bu.s, -9.8, -9.0, 2.5),
      draw: t => { bgPass({ space: true });
        capsule(-.72, -2.6, -2.3, .62, .5, 'smile', '6'); capsule(.72, -2.5, -2.3, .62, -.5, 'smile', '7');
        label(0, -4.3, -2.2, t30, 'NUR 30 CM!', .5, '#ffe14d');
        setLayer(-2.2, 0); X.beginPath(); X.moveTo(-.22, -3.5); X.lineTo(.22, -3.5); X.moveTo(-.22, -3.6); X.lineTo(-.22, -3.4); X.moveTo(.22, -3.6); X.lineTo(.22, -3.4); X.strokeStyle = '#ffe14d'; lw(6); X.stroke();
        if (t > tZent - .1) bubbleText(.2, -1.25, -2.2, tZent, 'HALLO NACHBARN!', .4, '#fff6c8'); } },
    // 2a UFO report in the cockpit
    { s: bu.s, e: tNord - .05, light: () => ({ night: .2 }), cam: C(bu.s, tNord, -11, -9.6, -2),
      draw: t => { bgPass({ cockpit: true });
        person(astro({ x: -.6, z: -2.6, face: 1, pose: t > tUnb ? 'point' : 'idle', expr: t > tUnb ? 'shock' : 'smile' }));
        person(astro({ x: .65, z: -2.6, face: -1, seed: 77, pose: 'idle', expr: t > tObj ? 'worried' : 'smile' }));
        if (t > tStaff - .1) label(-.6, -2.4, -2.15, tStaff, 'TOM STAFFORD', .22, '#ffffff');
        if (t > tUnb - .1) { label(0, -4.4, -2.2, tUnb, 'UNBEKANNTES', .42, '#ff7a6a'); label(0, -3.9, -2.2, tUnb + .3, 'OBJEKT!', .42, '#ff7a6a'); } } },
    // 2b north to south, signal... Santa?
    { s: tNord - .05, e: bj.s, light: () => ({ night: .2 }), cam: C(tNord, bj.s, -10.5, -9.6, 2.5),
      draw: t => { bgPass({ space: true }); const u = ramp(t, tNord - .3, tSanta - tNord + .6);
        const ox = lerp(-.9, .45, u), oy = lerp(-4.2, -2.6, u);
        if (t < tKommt) { setLayer(-2.25, 0); ell(ox, oy, .12, .12); X.fillStyle = '#ff4a3a'; X.fill(); ink(3, PLUM); if (t > tSign && (T * 4 % 1) < .5) { ell(ox, oy, .3, .3); X.strokeStyle = '#ffe14d'; lw(4); X.stroke(); } }
        else { horse(ox + .75, oy + .35, -2.25, .45, T * 9, 1, { bells: true }); sleigh(ox - .15, oy + .42, -2.25, .55, 1); person({ x: ox - .15, y: oy + .05, z: -2.25, h: 1.05, c: '#d23a3a', hat: 'santa', belt: '#2a2a2a', must: '#ffffff', expr: 'grin', pose: 'wave', seed: 79 }); }
        label(-1.1, -4.55, -2.2, tNord, 'N', .4, '#ffffff'); label(1.1, -1.85, -2.2, tSued, 'S', .4, '#ffffff');
        if (t > tSign - .1 && t < tKommt) label(-.2, -3.7, -2.2, tSign, 'SIGNAL?', .4, '#ffe14d');
        if (t > tSanta - .1) label(-.1, -3.95, -2.2, tSanta, 'DER WEIHNACHTSMANN?!', .3, '#ffe14d');
        capsule(-1.0, -1.45, -2.3, .42, .3, t > tKommt ? 'shock' : 'smile', ''); } },
    // 3a Jingle Bells in the capsule
    { s: bj.s, e: tInstr - .05, light: () => ({ gold: .15 }), cam: C(bj.s, tInstr, -11, -9.8, 2),
      draw: t => { bgPass({ cockpit: true }); const fl = Math.sin(T * 2) * .08;
        person(astro({ x: -.6, z: -2.6, y: fl, face: 1, pose: 'hold2', item: t > tMund - .2 ? 'harmonica' : null, expr: 'grin', seed: 77 }));
        person(astro({ x: .65, z: -2.6, y: -fl, face: -1, pose: t > tSchuett ? 'cheer' : 'idle', item: t > tSchuett - .2 ? 'bells' : null, expr: 'grin' }));
        if (t > tSchirra - .1) label(-.6, -2.45, -2.15, tSchirra, 'WALLY SCHIRRA', .22, '#ffffff');
        if (t > tMusik) notes(0, -3.4, -2.2, tMusik, 7, 2.6, .7);
        if (t > tJingle - .2) { label(0, -4.35, -2.2, tJingle - .2, 'JINGLE BELLS!', .55, '#ffe14d'); sparkle(0, -4.4, -2.15, tJingle, .7, 8); } } },
    // 3b smuggled aboard with dental floss
    { s: tInstr - .05, e: bw.s, light: () => ({ gold: .1 }), cam: C(tInstr, bw.s, -10.2, -9.4, -2.5),
      draw: t => { bgPass({ cockpit: true });
        person(astro({ x: -.85, z: -2.6, face: 1, pose: 'hold2', item: 'harmonica', expr: 'grin', seed: 77 }));
        setLayer(-2.2, 0); X.save(); X.translate(.5, -2.85); X.rotate(-.1); X.scale(1.6, 1.6); rect(-.45, -.15, .9, .3); X.fillStyle = '#c9ccd6'; X.fill(); ink(5, PLUM);
        X.beginPath(); for (let i = 0; i < 8; i++) { X.moveTo(-.38 + i * .1, -.05); X.lineTo(-.38 + i * .1, .05); } X.strokeStyle = PLUM; lw(4); X.stroke(); X.restore();
        if (t > tGesch - .1) label(.4, -4.2, -2.15, tGesch, 'GESCHMUGGELT!', .36, '#ffe14d');
        if (t > tZahn - .2) { setLayer(-2.2, 0); X.beginPath(); X.moveTo(-.3, -2.4); X.quadraticCurveTo(.5, -1.9 + Math.sin(T * 3) * .05, 1.3, -2.5); X.strokeStyle = '#ffffff'; lw(3); X.stroke(); label(.4, -3.65, -2.15, tZahn, 'MIT ZAHNSEIDE', .3, '#ffffff'); } } },
    // 4a why: lyrics contain no Christmas
    { s: bw.s, e: tSchlitt - .05, light: () => ({ gold: .3 }), cam: C(bw.s, tSchlitt, -11, -9.8, 2),
      draw: t => { bgPass({ parlor: true, wall: '#6a5a4a', wall2: '#5a4a3c' }); warmGlow(.3); qmarks(0, -4.4, -2.2, tWeiss, 3, .4);
        songSheet(.65, -2.75, -2.25, 1.25, 1, 'JINGLE BELLS|(TEXT)');
        if (t > tText - .1) { setLayer(-2.2, 0); const mx = .65 + Math.sin(T * 2) * .3, my = -2.8 + Math.cos(T * 1.7) * .3; ell(mx, my, .3, .3); X.fillStyle = 'rgba(200,230,255,.35)'; X.fill(); X.strokeStyle = PLUM; lw(6); X.stroke(); X.beginPath(); X.moveTo(mx + .21, my + .21); X.lineTo(mx + .5, my + .5); X.lineWidth = .08; X.stroke(); }
        if (t > tKein - .1) stampText(.65, -2.0, -2.2, tKein, 'WEIHNACHTEN: 0×', .32);
        person(villager({ x: -.9, z: -2.6, face: 1, pose: t > tKein ? 'shock' : 'point', expr: t > tKein ? 'shock' : 'smile' })); } },
    // 4b sleigh ride, flirting, race
    { s: tSchlitt - .05, e: bo.s, light: () => ({ gold: .35 }), cam: C(tSchlitt, bo.s, -10.6, -9.8, -2),
      draw: t => { bgPass({}); snowfall(60);
        const race = t > tWett - .2, dx = race ? lerp(0, .5, ramp(t, tWett - .2, .8)) : 0;
        if (race) { horse(.25 - dx * .4, 0, -2.75, .55, T * 12, 1, { c: '#e9e4dc' }); sleigh(-.85 - dx * .4, 0, -2.75, .65, 1, '#3a6ac8'); person(villager({ x: -.9 - dx * .4, y: -.35, z: -2.75, h: 1.3, pose: 'cheer', expr: 'grin' })); }
        horse(.45 + dx, 0, -2.55, .6, T * (race ? 12 : 6), 1, { bells: true }); sleigh(-.65 + dx, 0, -2.55, .72, 1);
        person(pierpont({ x: -.85 + dx, y: -.38, z: -2.55, h: 1.4, pose: 'hold', must: null, hat: 'cap', expr: 'grin' })); person(lady({ x: -.45 + dx, y: -.38, z: -2.56, h: 1.3, pose: 'idle' }));
        if (t > tSchlitt - .1) label(0, -4.3, -2.2, tSchlitt, 'SCHLITTENFAHRT', .38, '#ffffff');
        if (t > tFlirt - .1) { label(0, -3.85, -2.2, tFlirt, 'FLIRTEN', .36, '#ff9ab0'); heart(-.65 + dx, -2.2, -2.5, .5, tFlirt); heart(-.35 + dx, -2.4, -2.5, .35, tFlirt + .25); }
        if (t > tWett - .1) label(0, -3.4, -2.2, tWett, 'WETTRENNEN!', .38, '#ffe14d'); } },
    // 5a origin: Pierpont, Boston 1857
    { s: bo.s, e: tZweiJ - .05, light: () => ({ gold: .2 }), cam: C(bo.s, tZweiJ, -11.5, -10, 2),
      draw: t => { bgPass({ street: true }); snowfall(40);
        person(pierpont({ x: -.7, z: -2.6, face: 1, pose: 'hold', item: 'sheet', expr: 'grin' }));
        if (t > tPier - .1) label(0, -3.85, -2.15, tPier, 'JAMES LORD PIERPONT', .28, '#ffffff');
        if (t > t1857 - .1) label(0, -4.4, -2.2, t1857, 'BOSTON 1857', .42, '#ffe14d');
        if (t > tTitel - .2) songSheet(.75, -2.6, -2.25, 1.15, eob((t - tTitel + .2) / .35), 'ONE HORSE|OPEN SLEIGH');
        if (t > tEinsp - .1) label(.75, -1.55, -2.15, tEinsp, '= DER EINSPÄNNIGE', .2, '#ffffff'); } },
    // 5b renamed 1859
    { s: tZweiJ - .05, e: bm.s, light: () => ({ gold: .2 }), cam: C(tZweiJ, bm.s, -10.5, -9.8, -2),
      draw: t => { bgPass({ street: true }); snowfall(40);
        person(pierpont({ x: -.75, z: -2.6, face: 1, pose: t > tJB2 ? 'cheer' : 'point', expr: 'grin' }));
        songSheet(.65, -2.6, -2.25, 1.15, 1, t > tJB2 - .1 ? 'JINGLE|BELLS' : 'ONE HORSE|OPEN SLEIGH');
        label(0, -4.4, -2.2, tZweiJ, '1859', .5, '#ffe14d');
        if (t > tJB2 - .1) { label(.65, -1.55, -2.15, tJB2, 'NEUER NAME!', .3, '#ffe14d'); sparkle(.65, -2.6, -2.15, tJB2, .7, 8); } } },
    // 6a myth: Thanksgiving? not proven
    { s: bm.s, e: tErstMit - .05, light: () => ({ gold: .45 }), cam: C(bm.s, tErstMit, -11.5, -10.2, 2),
      draw: t => { bgPass({ parlor: true, wall: '#7a5a3a', wall2: '#6a4a2e' }); warmGlow(.35);
        table(0, -2.35, 1.6, '#7a4e2e'); turkey(0, -.84, -2.34, .9);
        crowdPerson([villager({ x: -1.15, z: -2.6, face: 1, pose: 'hold', item: 'sheet', expr: 'grin' }), lady({ x: 1.15, z: -2.6, face: -1, pose: 'hold', item: 'sheet' })]);
        if (t > tErnte - .1) label(0, -4.3, -2.2, tErnte, 'FÜR ERNTEDANK?', .4, '#ffe14d');
        if (t > tNicht - .1) stampText(0, -3.0, -2.2, tNicht, 'NICHT BEWIESEN', .4); } },
    // 6b becomes a Christmas song over time
    { s: tErstMit - .05, e: bp.s, light: () => ({ night: .45 }), cam: C(tErstMit, bp.s, -11.5, -10.6, -2),
      draw: t => { bgPass({ parlor: true, wall: '#5a4a5e', wall2: '#4c3e50' }); warmGlow(.4);
        xtree(0, -2.45, .55);
        crowdPerson([villager({ x: -1.1, z: -2.6, face: 1, pose: 'hold', item: 'sheet', expr: 'grin' }), lady({ x: 1.1, z: -2.6, face: -1, pose: 'hold', item: 'sheet' })]);
        notes(0, -3.6, -2.2, tErstMit, 6, 2.4, .6);
        if (t > tZeit - .3) label(0, -4.4, -2.2, tZeit - .3, 'WEIHNACHTSLIED', .45, '#ffe14d'); } },
    // 7a museum: harmonica & bells in Washington
    { s: bp.s, e: tDas - .05, light: () => ({ gold: .1 }), cam: C(bp.s, tDas, -11.5, -10.2, 2),
      draw: t => { bgPass({ museum: true });
        vitrine(.45, -2.45, 1.3);
        crowdPerson([visitor({ x: -.85, z: -2.6, face: 1, pose: 'point', expr: 'grin' }), visitor({ x: -1.4, z: -2.7, face: 1, c: '#8a4a6a', hat: 'bun', seed: 78, h: 1.55, pose: 'idle', expr: 'smile' })]);
        if (t > tSmith - .1) label(0, -4.3, -2.2, tSmith, 'SMITHSONIAN', .45, '#ffe14d');
        if (t > tWash - .1) label(0, -3.8, -2.2, tWash, 'WASHINGTON, D.C.', .3, '#ffffff'); } },
    // 7b payoff: it's about a horse
    { s: tDas - .05, e: bp.e, cam: t => keys(t, [{ t: tDas, x: 0, y: -1.5, z: -11, hy: 250, roll: -2 }, { t: tPferd, x: 0, y: -1.6, z: -9.6, hy: 245, roll: -3.5 }, { t: bp.e, x: 0, y: -1.6, z: -9.3, hy: 245, roll: -4 }]),
      draw: t => { bgPass({ space: true }); const fl = Math.sin(T * 1.6) * .1;
        person(astro({ x: -.8, z: -2.5, y: -1.0 + fl, face: 1, lean: -6, pose: 'hold2', item: 'harmonica', expr: 'grin', seed: 77 }));
        if (t > tHandelt - .2) { const k = eob((t - tHandelt + .2) / .4); horse(.5, -1.0 - fl + (1 - k) * 2, -2.45, .62, T * 3, -1, { bells: true, helmet: true }); }
        notes(0, -3.5, -2.2, tDas, 5, 2.2, .6);
        if (t > tPferd - .1) { label(0, -4.35, -2.2, tPferd, 'ES GEHT UM EIN PFERD!', .3, '#ffe14d'); sparkle(.6, -2.0, -2.15, tPferd, .7, 8); } } },
  ];
  for (const sh of SHOTS) { const c0 = sh.cam; sh.capY = sh.capY || 1480; sh.cam = t => { const c = c0(t); c.z -= 1.7; return c; }; }
}
build();
window.render = render;
