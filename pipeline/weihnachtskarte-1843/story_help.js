function envShape(w, c = '#f6f0de', v = 0, lines = null) {
  const hh = w * .64; rect(-w / 2, -hh / 2, w, hh); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = Math.max(.012, w * .045); X.stroke();
  X.beginPath(); X.moveTo(-w / 2, -hh / 2); X.lineTo(0, hh * .08); X.lineTo(w / 2, -hh / 2); X.lineWidth = Math.max(.008, w * .03); X.stroke();
  rect(w * .28, -hh * .42, w * .16, w * .18); X.fillStyle = ['#d8352e', '#2f6fd0', '#3d8a5a', '#e08a2a'][v % 4]; X.fill(); X.lineWidth = Math.max(.006, w * .02); X.stroke();
  if (lines) { X.font = `800 ${w * .085}px Poppins`; X.textAlign = 'center'; X.fillStyle = '#2a3a8a'; lines.forEach((ln, i) => X.fillText(ln, 0, hh * .12 + i * w * .11)); X.textAlign = 'left'; }
}
function envelope(x, y, z, s, k = 1, rot = 0, v = 0, lines = null, c = '#f6f0de') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); envShape(s, c, v, lines); X.restore(); }
const ENVC = ['#f6f0de', '#f2d6d0', '#d6e6f2', '#f2ecc0', '#e0f0d6'];
function letterRain(t0, z, n = 30, spread = 4.4, speed = 2.6, y0 = -6.8, stopY = -.2) { const d = T - t0; if (d < 0) return;
  for (let i = 0; i < n; i++) { const dd = d - rnd(i * 5) * 1.6; if (dd < 0) continue; const y = y0 + dd * speed * (.8 + rnd(i) * .5); if (y > stopY) continue;
    envelope((rnd(i * 3) - .5) * spread + Math.sin(dd * 2 + i) * .3, y, z - rnd(i * 7) * .2, .42, 1, Math.sin(dd * 3 + i) * .6, i, null, ENVC[i % 5]); } }
function letterPile(x, z, amt, w = 1.6) { const n = Math.floor(amt); for (let i = 0; i < n; i++) { const row = Math.floor(Math.sqrt(i * 1.3)); const xx = x + (rnd(i * 3) - .5) * w * Math.max(.25, 1 - row * .12);
  envelope(xx, -.12 - row * .1 - rnd(i * 7) * .05, z + rnd(i) * .05, .38, 1, (rnd(i * 9) - .5) * .9, i, null, ENVC[i % 5]); } }
function stampText(x, y, z, t0, txt, size = .45, c = '#ff5a4a') { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(1 + (1 - k) * 1.5, 1 + (1 - k) * 1.5); X.rotate(-.06); X.globalAlpha = clamp(k, 0, 1);
  X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; const tw = X.measureText(txt).width; X.lineWidth = size * .12; X.strokeStyle = '#c8282e'; X.strokeRect(-tw / 2 - size * .2, -size * .95, tw + size * .4, size * 1.25);
  X.lineWidth = size * .24; X.strokeStyle = PLUM; X.strokeText(txt, 0, 0); X.fillStyle = c; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; }
function crossMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, -.5); X.lineTo(.5, .5); X.moveTo(.5, -.5); X.lineTo(-.5, .5); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.stroke(); X.strokeStyle = '#ff4a3a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function checkMark(x, y, z, t0, s = .35) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * s, k * s);
  X.beginPath(); X.moveTo(-.5, 0); X.lineTo(-.15, .38); X.lineTo(.55, -.45); X.strokeStyle = PLUM; X.lineWidth = .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5ae06a'; X.lineWidth = .2; X.stroke(); X.restore(); }
function parchment(x, y, z, w, h, k = 1, rot = -.03, c = '#f6efdc') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k);
  rect(-w / 2, -h / 2, w, h); X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .05; X.stroke();
  rect(-w / 2 + .08, -h / 2 + .08, w - .16, h - .16); X.strokeStyle = 'rgba(140,100,60,.5)'; X.lineWidth = .02; X.stroke(); X.restore(); }
function arrow(x0, y0, x1, y1, z, k = 1) { if (k <= 0) return; setLayer(z, 0); const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0);
  X.beginPath(); X.moveTo(x0, y0); X.lineTo(xe, ye); X.moveTo(xe - Math.cos(a - .5) * .16, ye - Math.sin(a - .5) * .16); X.lineTo(xe, ye); X.lineTo(xe - Math.cos(a + .5) * .16, ye - Math.sin(a + .5) * .16);
  X.strokeStyle = PLUM; X.lineWidth = .09; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#ffe14d'; X.lineWidth = .045; X.stroke(); }
function heartIcon(x, y, z, s, k = 1, c = '#ff4a6a') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(0, .35); X.bezierCurveTo(-.6, -.05, -.45, -.6, 0, -.3); X.bezierCurveTo(.45, -.6, .6, -.05, 0, .35); X.closePath(); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); X.restore(); }
function bulb(x, y, z, t0) { if (T < t0) return; const k = eob((T - t0) / .3); setLayer(z, 0); lightPool(x, y, z, .9 * k, '255,230,120', .6); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k * .55, k * .55);
  ell(0, 0, .42, .45); X.fillStyle = '#ffe96a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke(); rect(-.18, .38, .36, .26); X.fillStyle = '#9aa0ad'; X.fill(); X.stroke(); X.restore(); }
function mailbox(x, z, s = 1, open = 0) { setLayer(z, 0); rect(x - .05 * s, -1.1 * s, .1 * s, 1.1 * s); fillInk(col('#3a3a44'), 2.4, PLUM);
  rect(x - .32 * s, -1.75 * s, .64 * s, .7 * s); fillInk(col('#f0c030'), 2.8, PLUM); X.beginPath(); X.ellipse(x, -1.75 * s, .32 * s, .14 * s, 0, PI, 2 * PI); fillInk(col('#e0ac1e'), 2.8, PLUM);
  rect(x - .2 * s, -1.6 * s, .4 * s, .06 * s); X.fillStyle = PLUM; X.fill(); }
function signHP(x, z, txt = 'HIMMELPFORT') { setLayer(z, 0); for (const dx of [-.75, .75]) { rect(x + dx - .05, -1.9, .1, 1.9); fillInk(col('#5a5a5a'), 2.2, PLUM); }
  X.font = '800 .3px Poppins'; const w = X.measureText(txt).width + .4; rect(x - w / 2, -2.5, w, .6); fillInk(col('#f0c030', 0, 0), 2.8, PLUM); X.textAlign = 'center'; X.fillStyle = '#1a1a1a'; X.fillText(txt, x, -2.08); X.textAlign = 'left'; }
function wreath(x, z, s, lit) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  for (let i = 0; i < 4; i++) { const cx = -.6 + i * .4, on = i < lit; rect(cx - .07, -1.55, .14, .5); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
    if (on) { const fl = 1 + Math.sin(T * 13 + i) * .12; X.beginPath(); X.ellipse(cx, -1.66, .05, .1 * fl, 0, 0, 2 * PI); X.fillStyle = '#ffb02a'; X.fill(); X.beginPath(); X.ellipse(cx, -1.64, .025, .05 * fl, 0, 0, 2 * PI); X.fillStyle = '#fff2a0'; X.fill(); } }
  X.beginPath(); X.ellipse(0, -1.02, .95, .16, 0, 0, 2 * PI); X.fillStyle = col('#2f6a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke();
  for (let i = 0; i < 14; i++) { ell(-.85 + i * .13, -1.02 + Math.sin(i * 2.3) * .08, .09, .06); X.fillStyle = col(i % 3 ? '#3a7a44' : '#26583a', 0, 0); X.fill(); }
  X.restore(); for (let i = 0; i < lit; i++) lightPool(x + (-.6 + i * .4) * s, -1.66 * s, z, .5, '255,190,90', .45); }
function firework(x, y, z, t0, c = '#ffd24a', s = 1) { const u = (T - t0) / 1.3; if (u < 0 || u > 1) return; setLayer(z, 0);
  if (u < .25) { const k = u / .25; ell(x, lerp(-.5, y, k), .04, .1); X.fillStyle = '#fff0b0'; X.fill(); return; }
  const v = (u - .25) / .75; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = s * (.2 + 1.1 * Math.sqrt(v)); X.globalAlpha = 1 - v;
    ell(x + Math.cos(a) * r, y + Math.sin(a) * r + v * v * .4, .06 * s, .06 * s); X.fillStyle = c; X.fill(); } X.globalAlpha = 1; lightPool(x, y, z, 1.6 * s, '255,220,140', .35 * (1 - v)); }
function globe(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, 0, 1, 1); X.fillStyle = col('#3a7ad0', 0, 0); X.fill(); X.save(); X.clip();
  const sh = T * .25; for (const [cx, cy, rx, ry] of [[-.4, -.3, .35, .28], [.2, .1, .3, .45], [.6, -.45, .4, .2], [-.6, .45, .3, .2], [.9, .5, .25, .18]]) { ell(((cx + sh + 1.6) % 3.2) - 1.6, cy, rx, ry); X.fillStyle = col('#5aa04a', 0, 0); X.fill(); }
  X.restore(); ell(0, 0, 1, 1); X.strokeStyle = PLUM; X.lineWidth = .06; X.stroke();
  X.beginPath(); X.ellipse(0, 0, 1, .35, 0, 0, 2 * PI); X.moveTo(0, -1); X.lineTo(0, 1); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = .025; X.stroke(); X.restore(); }
function numberCount(x, y, z, t0, d, target, size = .5, c = '#ffe14d', suffix = '') { if (T < t0) return; const v = Math.round(target * sst((T - t0) / d)); const s = v.toLocaleString('de-DE') + suffix;
  setLayer(z, 0); const k = eob((T - t0) / .3); X.save(); X.translate(x, y); X.scale(k, k); X.font = `800 ${size}px Poppins`; X.textAlign = 'center'; X.lineJoin = 'round'; X.lineWidth = size * .22; X.strokeStyle = PLUM; X.strokeText(s, 0, 0); X.fillStyle = c; X.fillText(s, 0, 0); X.restore(); X.textAlign = 'left'; }
function desk(x, z, w = 2.6, lampOn = true) { setLayer(z, 0); rect(x - w / 2, -.92, w, .12); fillInk(col('#7a4e2e'), 3, PLUM); rect(x - w / 2 + .1, -.8, .1, .8); X.fill(); ink(2, PLUM); rect(x + w / 2 - .2, -.8, .1, .8); X.fill(); ink(2, PLUM);
  if (lampOn) { rect(x + w / 2 - .45, -1.5, .05, .6); X.fillStyle = col('#2a2a34'); X.fill(); X.beginPath(); X.moveTo(x + w / 2 - .7, -1.4); X.lineTo(x + w / 2 - .45, -1.62); X.lineTo(x + w / 2 - .25, -1.45); X.closePath(); fillInk(col('#2a6a4a'), 2.4, PLUM); lightPool(x + w / 2 - .5, -1.2, z, 1.4, '255,220,150', .5); } }
function counter(z, x0 = -3, x1 = 3) { setLayer(z, 0); rect(x0, -1.15, x1 - x0, 1.15); fillInk(col('#8a5a34'), 3, PLUM); rect(x0 - .05, -1.22, x1 - x0 + .1, .1); fillInk(col('#a8744a'), 3, PLUM);
  for (let x = x0 + .5; x < x1; x += 1.2) { rect(x, -.95, .8, .75); X.strokeStyle = col('#6a4226'); lw(3); X.stroke(); } }
function garland(z, y0, x0, x1) { setLayer(z, 0); X.beginPath(); for (let x = x0; x <= x1; x += .1) X.lineTo(x, y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .18); X.strokeStyle = col('#2f6a3a'); X.lineWidth = .12; X.stroke();
  for (let i = 0; x0 + i * .5 <= x1; i++) { const x = x0 + i * .5, yy = y0 + Math.cos((x - x0) / (x1 - x0) * 2 * PI * 3) * .18 + .06, on = .6 + .4 * Math.sin(T * 4 + i);
    ell(x, yy, .06, .06); X.fillStyle = ['#ffd24a', '#ff5a5a', '#5ad0ff'][i % 3]; X.globalAlpha = on; X.fill(); X.globalAlpha = 1; } }
function wingsBack(x, z, h = 1.75, face = 1) { setLayer(z + .01, 0); const y = -h * .62; for (const s of [-1, 1]) { X.beginPath(); X.moveTo(x + s * .1, y); X.quadraticCurveTo(x + s * .7, y - .55 + Math.sin(T * 4) * .05, x + s * .55, y + .25); X.quadraticCurveTo(x + s * .35, y + .1, x + s * .1, y + .15); X.closePath(); X.fillStyle = col('#ffffff', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke(); } }

// ---------- worlds ----------
function room(o = {}) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#5f8a86'); X.fill();
  X.beginPath(); for (let x = -40; x < 40; x += .9) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col(o.wall2 || '#557c78'); lw(5); X.stroke();
  rect(-40, -1, 80, 1); X.fillStyle = col('#5a3f30'); X.fill(); ink(2, PLUM);
  windowAt(o.wx ?? 3.2, -1.6, 8, 1.6, 2.0, NIGHT > .3 ? '#24306a' : '#bcd3ea');
  if (NIGHT > .3 || o.snow) { setLayer(8, 0); for (let i = 0; i < 14; i++) { const u = (T * .25 + rnd(i)) % 1; ell((o.wx ?? 3.2) - .7 + rnd(i * 3) * 1.4, -3.5 + u * 1.85, .03, .03); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); } }
  floorBoards(o.floor || '#7a5034', o.floor2 || '#5a3a24');
}
