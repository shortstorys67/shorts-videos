// ===== Hüte (aus nikolaus-bari, weihnachten-25-dezember, countdown-stummfilm) =====
const _hatS = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'mitre') { // white beard + bishop's mitre
    X.beginPath(); X.moveTo(-.32 * hw, hy + .05 * HH); X.quadraticCurveTo(-.3 * hw, hy + .62 * HH, .08 * hw, hy + .72 * HH); X.quadraticCurveTo(.46 * hw, hy + .62 * HH, .44 * hw, hy + .05 * HH);
    X.quadraticCurveTo(.08 * hw, hy + .3 * HH, -.32 * hw, hy + .05 * HH); X.fillStyle = '#f6f4f0'; X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.06 * hw, hy + .2 * HH); X.quadraticCurveTo(.07 * hw, hy + .28 * HH, .2 * hw, hy + .2 * HH); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top + .16 * HH); X.lineTo(-.34 * hw, top - .5 * HH); X.quadraticCurveTo(0, top - .95 * HH, .34 * hw, top - .5 * HH); X.lineTo(.4 * hw, top + .16 * HH); X.closePath();
    X.fillStyle = col('#f2ead2', 0, 0); X.fill(); X.stroke();
    rect(-.04 * hw, top - .7 * HH, .08 * hw, .86 * HH); X.fillStyle = col('#d4a020', 0, 0); X.fill();
    rect(-.4 * hw, top + .04 * HH, .8 * hw, .1 * HH); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'zucchetto') { X.beginPath(); X.ellipse(0, top + .12 * HH, .3 * hw, .14 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = '#1e1a22'; X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .3 * HH, .5 * hw, .3 * HH, 0, PI * .95, PI * 1.2); X.strokeStyle = '#8a8a8a'; X.lineWidth = .05 * hw; X.stroke(); X.restore(); return; }
  if (t === 'laurel') { X.beginPath(); X.ellipse(0, top + .2 * HH, .46 * hw, .24 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a2a22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 7; i++) { const a = PI + (i + .5) / 7 * PI; ell(Math.cos(a) * .48 * hw, top + .2 * HH + Math.sin(a) * .28 * HH, .09 * hw, .05 * HH, a + PI / 2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'scholar') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#5a3a6a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party2') { X.beginPath(); X.moveTo(-.3 * hw, top + .12 * HH); X.lineTo(.05 * hw, top - .7 * HH); X.lineTo(.36 * hw, top + .12 * HH); X.closePath(); X.fillStyle = col('#ffd23a', 0, 0); X.fill(); X.stroke();
    ell(.05 * hw, top - .72 * HH, .08 * hw, .08 * hw); X.fillStyle = '#ff4a6a'; X.fill(); X.stroke(); X.restore(); return; }
  X.restore(); return _hatS(t, hy, HH, hw, f, lift);
};
const _itemS = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'quill') { X.save(); X.beginPath(); X.moveTo(r[0], r[1] + .05); X.quadraticCurveTo(r[0] + .15, r[1] - .3, r[0] + .3, r[1] - .55);
    X.quadraticCurveTo(r[0] + .1, r[1] - .35, r[0], r[1] + .05); X.fillStyle = '#f4f2ee'; X.fill(); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'magnifier') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .18, r[1] - .2); X.strokeStyle = col('#5a3a22', 0, 0); X.lineWidth = .06; X.stroke();
    ell(r[0] + .28, r[1] - .32, .16, .16); X.fillStyle = 'rgba(200,230,255,.55)'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); return; }
  if (t === 'staff') { X.beginPath(); X.moveTo(r[0], r[1] + .55); X.lineTo(r[0], r[1] - .75); X.arc(r[0] + .12, r[1] - .75, .12, PI, 2 * PI * .9); X.strokeStyle = PLUM; X.lineWidth = .07; X.stroke(); X.strokeStyle = col('#d4a020', 0, 0); X.lineWidth = .04; X.stroke(); return; }
  return _itemS(t, hands, h, p);
};
