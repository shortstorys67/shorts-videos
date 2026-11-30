function stamp(x, y, z, t0, txt) { if (T < t0) return; const u = clamp((T - t0) / .18, 0, 1), k = 1 + (1 - u) * 1.6; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.18); X.scale(k, k); X.globalAlpha = u;
  X.font = '800 .3px Poppins'; X.textAlign = 'center'; const w = X.measureText(txt).width;
  X.beginPath(); X.roundRect(-w / 2 - .12, -.32, w + .24, .42, .05); X.strokeStyle = '#d42a2a'; X.lineWidth = .07; X.stroke(); X.fillStyle = '#d42a2a'; X.fillText(txt, 0, 0); X.restore(); X.textAlign = 'left'; X.globalAlpha = 1; }
function church(x, z, s) { setLayer(z); rect(x - 1.6 * s, -3 * s, 3.2 * s, 3 * s); fillInk(col('#e6dcc8'), 2.6, PLUM);
  X.beginPath(); X.moveTo(x - 1.9 * s, -3 * s); X.lineTo(x, -4.6 * s); X.lineTo(x + 1.9 * s, -3 * s); X.closePath(); fillInk(col('#8a4a3a'), 2.6, PLUM);
  rect(x + 1.0 * s, -6.5 * s, 1.1 * s, 3.5 * s); fillInk(col('#e6dcc8'), 2.6, PLUM); X.beginPath(); X.moveTo(x + .9 * s, -6.5 * s); X.lineTo(x + 1.55 * s, -8.6 * s); X.lineTo(x + 2.2 * s, -6.5 * s); X.closePath(); fillInk(col('#5a6a7a'), 2.6, PLUM);
  ell(x + 1.55 * s, -5.6 * s, .3 * s, .3 * s); fillInk(col('#f2ead8'), 2, PLUM);
  rect(x - .35 * s, -1.5 * s, .7 * s, 1.5 * s); fillInk(col('#5a3a22'), 2.2, PLUM);
  for (const wx of [-1.0, .6]) { rect(x + wx * s - .2 * s, -2.4 * s, .4 * s, .7 * s); X.fillStyle = GOLD > .25 || NIGHT > .3 ? '#ffd27a' : col('#9ab8d8'); X.fill(); ink(2, PLUM); } }
