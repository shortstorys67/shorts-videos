// ---------- Glühwein & das Bußgeld von 1956 ----------
// extra hats
const _hat2 = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.6 / S; X.strokeStyle = PLUM;
  if (t === 'laurel') { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = PI * (1.05 + i * .085); const x = s * Math.cos(a) * .46 * hw * -1, y = top + .22 * HH + Math.sin(a) * .3 * HH;
      X.save(); X.translate(x, y); X.rotate(s * (i * .25 - .2)); ell(0, 0, .09 * hw, .04 * HH * 2.2); X.fillStyle = col('#5a9a3a', 0, 0); X.fill(); X.lineWidth = 2 / S; X.stroke(); X.restore(); } }
  else if (t === 'crown') { X.beginPath(); X.moveTo(-.36 * hw, top + .1 * HH); X.lineTo(-.36 * hw, top - .3 * HH); X.lineTo(-.18 * hw, top - .1 * HH); X.lineTo(0, top - .38 * HH); X.lineTo(.18 * hw, top - .1 * HH); X.lineTo(.36 * hw, top - .3 * HH); X.lineTo(.36 * hw, top + .1 * HH); X.closePath();
    X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.stroke(); for (const [cx, cc] of [[-.18, '#c8282e'], [0, '#2f6fd0'], [.18, '#3d8a5a']]) { ell(cx * hw, top - .0 * HH, .045 * hw, .045 * hw); X.fillStyle = cc; X.fill(); } }
  else if (t === 'officer') { rect(-.5 * hw, top + .02 * HH, hw, .16 * HH); X.fillStyle = col('#24304e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(0, top + .02 * HH, .55 * hw, .2 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2c3a5e', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.25 * hw, top + .2 * HH, .3 * hw, .06 * HH, 0, 0, PI); X.fillStyle = '#15131a'; X.fill(); ell(0, top - .02 * HH, .07 * hw, .06 * hw); X.fillStyle = '#f0c030'; X.fill(); }
  else if (t === 'beret') { X.beginPath(); X.ellipse(.08 * hw, top + .06 * HH, .55 * hw, .2 * HH, -.15, 0, 2 * PI); X.fillStyle = col('#3a5a8a', 0, 0); X.fill(); X.stroke(); ell(.3 * hw, top - .08 * HH, .12 * hw, .05 * HH, .4); X.fillStyle = '#f2f2f2'; X.fill(); X.stroke(); }
  else { X.restore(); return _hat2(t, hy, HH, hw, f, lift); }
  X.restore();
};
// extra items
const _item = item;
item = function (t, hands, h, p) {
  const [l, r] = hands;
  if (t === 'mug') { X.save(); X.translate(r[0] + .02, r[1] + .02); rect(-.07, -.17, .14, .17); X.fillStyle = col('#c8283a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S; X.stroke();
    X.beginPath(); X.arc(.08, -.09, .045, -PI / 2, PI / 2); X.stroke(); rect(-.07, -.12, .14, .03); X.fillStyle = '#ffffff'; X.fill();
    for (let i = 0; i < 2; i++) { const u = ((T * .7 + i * .5) % 1); X.beginPath(); X.moveTo(-.02 + i * .04, -.2 - u * .3); X.quadraticCurveTo(.03 + i * .04, -.27 - u * .3, -.02 + i * .04, -.34 - u * .3); X.strokeStyle = `rgba(255,255,255,${.6 * (1 - u)})`; X.lineWidth = 2.4 / S; X.stroke(); }
    X.restore(); return; }
  if (t === 'bottle') { X.save(); X.translate(r[0], r[1]); bottleShape(.75); X.restore(); return; }
  if (t === 'goblet') { X.save(); X.translate(r[0], r[1]); X.beginPath(); X.moveTo(-.08, -.2); X.lineTo(.08, -.2); X.quadraticCurveTo(.07, -.06, 0, -.05); X.quadraticCurveTo(-.07, -.06, -.08, -.2); X.fillStyle = col('#f0c030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    rect(-.012, -.05, .024, .07); X.fill(); X.stroke(); rect(-.05, .01, .1, .02); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'letter') { X.save(); X.translate(r[0] + .05, r[1] - .1); X.rotate(-.15); rect(-.15, -.1, .3, .2); X.fillStyle = '#f6f1e2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke();
    X.beginPath(); X.moveTo(-.15, -.1); X.lineTo(0, .02); X.lineTo(.15, -.1); X.stroke(); ell(0, .02, .03, .03); X.fillStyle = '#c8282e'; X.fill(); X.restore(); return; }
  if (t === 'quill') { X.save(); X.translate(r[0], r[1]); X.rotate(.5); X.beginPath(); X.moveTo(0, .02); X.quadraticCurveTo(.08, -.25, .02, -.45); X.quadraticCurveTo(-.06, -.25, 0, .02); X.fillStyle = '#f6f6f2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S; X.stroke(); X.restore(); return; }
  if (t === 'amph') { X.save(); X.translate(r[0], r[1] - .05); X.scale(.5, .5); amphShape(); X.restore(); return; }
  return _item(t, hands, h, p);
};
// ---------- props ----------
function steam(x, y, s, a = 1, n = 3) { for (let i = 0; i < n; i++) { const u = ((T * .6 + i / n) % 1); X.beginPath(); const xx = x + (i - (n - 1) / 2) * .12 * s; X.moveTo(xx, y - u * .7 * s);
  X.bezierCurveTo(xx + .1 * s, y - (u * .7 + .12) * s, xx - .1 * s, y - (u * .7 + .24) * s, xx, y - (u * .7 + .36) * s); X.strokeStyle = `rgba(255,255,255,${.55 * a * Math.sin(u * PI)})`; X.lineWidth = .05 * s; X.lineCap = 'round'; X.stroke(); } }
function mug(x, y, z, s = 1, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.arc(.2, -.24, .1, -PI / 2, PI / 2); X.strokeStyle = PLUM; X.lineWidth = .1; X.stroke(); X.strokeStyle = col('#c8283a', 0, 0); X.lineWidth = .05; X.stroke();
  X.beginPath(); X.moveTo(-.2, -.46); X.lineTo(.2, -.46); X.lineTo(.18, 0); X.lineTo(-.18, 0); X.closePath(); X.fillStyle = col('#c8283a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  rect(-.195, -.32, .385, .08); X.fillStyle = '#ffffff'; X.fill();
  X.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? .035 : .08, a = j * PI / 5 - PI / 2; X.lineTo(Math.cos(a) * rr, -.15 + Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffe14d'; X.fill();
  ell(0, -.46, .2, .045); X.fillStyle = '#5a0f22'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2 / S / s; X.stroke();
  steam(0, -.5, 1); X.restore(); }
function bottleShape(sc = 1, lbl = true) { X.save(); X.scale(sc * .4, sc * .4);
  X.beginPath(); X.moveTo(-.18, 0); X.lineTo(-.18, -.6); X.quadraticCurveTo(-.18, -.75, -.06, -.82); X.lineTo(-.06, -1.05); X.lineTo(.06, -1.05); X.lineTo(.06, -.82); X.quadraticCurveTo(.18, -.75, .18, -.6); X.lineTo(.18, 0); X.closePath();
  X.fillStyle = col('#5a1a2a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S / (sc * .4); X.stroke(); rect(-.06, -1.1, .12, .08); X.fillStyle = col('#c8282e', 0, 0); X.fill(); X.stroke();
  if (lbl) { rect(-.16, -.5, .32, .26); X.fillStyle = '#f6ecd0'; X.fill(); X.stroke(); X.fillStyle = col('#c8282e', 0, 0); X.font = '800 .07px Poppins'; X.textAlign = 'center'; X.fillText('GLÜH', 0, -.39); X.fillText('WEIN', 0, -.31); X.textAlign = 'left'; }
  X.beginPath(); X.moveTo(-.12, -.58); X.lineTo(-.12, -.08); X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = .03; X.stroke(); X.restore(); }
function bottle(x, y, z, s = 1, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); bottleShape(s); X.restore(); }
function amphShape() { X.beginPath(); X.moveTo(-.12, -1.0); X.lineTo(.12, -1.0); X.lineTo(.1, -.85); X.quadraticCurveTo(.42, -.7, .34, -.3); X.quadraticCurveTo(.25, -.05, 0, .05); X.quadraticCurveTo(-.25, -.05, -.34, -.3); X.quadraticCurveTo(-.42, -.7, -.1, -.85); X.closePath();
  X.fillStyle = col('#c0703a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * .1, -.92); X.quadraticCurveTo(s * .34, -.98, s * .26, -.68); X.stroke(); }
  X.beginPath(); X.moveTo(-.3, -.45); X.lineTo(.3, -.45); X.moveTo(-.28, -.38); X.lineTo(.28, -.38); X.strokeStyle = col('#2a1a14', 0, 0); X.lineWidth = .025; X.stroke(); }
function amphora(x, y, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); amphShape(); X.restore(); }
function honeyPot(x, y, z, s = 1, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); ell(0, -.2, .22, .2); X.fillStyle = col('#e0a030', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S; X.stroke();
  rect(-.16, -.44, .32, .1); X.fillStyle = col('#b07a30', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-.1, -.36); X.quadraticCurveTo(-.12, -.22, -.06, -.2); X.quadraticCurveTo(-.02, -.22, -.04, -.34); X.fillStyle = '#ffc840'; X.fill();
  X.font = '800 .1px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a3a10'; X.fillText('MEL', 0, -.12); X.textAlign = 'left'; X.restore(); }
// spices: type 'zimt' | 'ingwer' | 'muskat' | 'safran' | 'stern' | 'zucker' | 'nelke'
function spice(t, x, y, z, s = 1, k = 1, rot = 0) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot); X.strokeStyle = PLUM; X.lineWidth = 2.6 / S / s;
  if (t === 'zimt') { for (const dx of [-.06, .06]) { rect(dx - .06, -.4, .12, .8); X.fillStyle = col('#9a5a2a', 0, 0); X.fill(); X.stroke(); X.beginPath(); X.ellipse(dx, -.4, .06, .03, 0, 0, 2 * PI); X.fillStyle = col('#6a3a1a', 0, 0); X.fill(); X.stroke(); } }
  else if (t === 'ingwer') { X.beginPath(); X.moveTo(-.35, .05); X.quadraticCurveTo(-.3, -.2, -.1, -.12); X.quadraticCurveTo(-.05, -.35, .1, -.2); X.quadraticCurveTo(.3, -.25, .35, 0); X.quadraticCurveTo(.2, .15, 0, .1); X.quadraticCurveTo(-.2, .18, -.35, .05); X.fillStyle = col('#e0c08a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'muskat') { ell(0, 0, .2, .16); X.fillStyle = col('#8a5a32', 0, 0); X.fill(); X.stroke(); X.beginPath(); for (let i = 0; i < 4; i++) { X.moveTo(-.15 + i * .1, -.1); X.quadraticCurveTo(-.1 + i * .1, 0, -.15 + i * .1, .1); } X.strokeStyle = col('#5a3a1a', 0, 0); X.stroke(); }
  else if (t === 'safran') { for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, .15); X.quadraticCurveTo((i - 2.5) * .06, -.05, (i - 2.5) * .1, -.3); X.strokeStyle = col('#d8281e', 0, 0); X.lineWidth = .05; X.stroke(); } }
  else if (t === 'stern') { X.beginPath(); for (let j = 0; j < 16; j++) { const rr = j % 2 ? .08 : .26, a = j * PI / 8; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = col('#7a4a2a', 0, 0); X.fill(); X.stroke(); }
  else if (t === 'zucker') { for (const [dx, dy] of [[-.12, 0], [.12, 0], [0, -.2]]) { rect(dx - .1, dy - .1, .2, .2); X.fillStyle = '#ffffff'; X.fill(); X.stroke(); } }
  else if (t === 'nelke') { for (const dx of [-.12, 0, .12]) { X.beginPath(); X.moveTo(dx, .2); X.lineTo(dx, -.1); X.strokeStyle = col('#5a2a1a', 0, 0); X.lineWidth = .05; X.stroke(); ell(dx, -.14, .06, .06); X.fillStyle = col('#5a2a1a', 0, 0); X.fill(); } }
  X.restore(); }
function pot(x, z, s = 1, hot = .5) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-.5, -.6, 1, .6); X.fillStyle = col('#3a3a44'); X.fill(); ink(2.6, PLUM); // stove
  if (hot > 0) { for (let i = 0; i < 5; i++) { X.beginPath(); const fx = -.3 + i * .15; X.moveTo(fx - .05, -.6); X.quadraticCurveTo(fx, -.75 - .05 * Math.sin(T * 20 + i), fx + .05, -.6); X.fillStyle = `rgba(80,140,255,${.8 * hot})`; X.fill(); } }
  rect(-.42, -1.3, .84, .62); X.fillStyle = col('#b0b6c2'); X.fill(); ink(3, PLUM); rect(-.48, -1.34, .96, .08); X.fillStyle = col('#c8ccd6'); X.fill(); ink(2.4, PLUM);
  for (const sx of [-1, 1]) { rect(sx * .48 - (sx > 0 ? 0 : .12), -1.22, .12, .05); X.fillStyle = PLUM; X.fill(); }
  ell(0, -1.3, .4, .06); X.fillStyle = '#6a1428'; X.fill();
  for (let i = 0; i < Math.round(hot * 8); i++) { const u = ((T * 1.5 + rnd(i)) % 1); ell(-.3 + rnd(i * 3) * .6, -1.3 - u * .05, .03 * (1 - u) + .01, .02); X.fillStyle = 'rgba(255,190,200,.8)'; X.fill(); }
  steam(0, -1.4, 1.6, .6 + hot, 4); X.restore(); }
function thermo(x, y, z, s, v) { // v 0..1
  setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s); rect(-.08, -1.2, .16, 1.15); X.fillStyle = '#f6f6f2'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  ell(0, 0, .14, .14); X.fillStyle = '#e0283a'; X.fill(); X.stroke(); rect(-.04, -.05 - 1.05 * v, .08, 1.05 * v + .05); X.fillStyle = '#e0283a'; X.fill();
  for (let i = 1; i < 6; i++) { X.beginPath(); X.moveTo(.08, -.05 - i * .2); X.lineTo(.0, -.05 - i * .2); X.lineWidth = 2 / S / s; X.stroke(); } X.restore(); }
function stamp(x, y, z, t0, txt, s = 1, c = '#d42a2a') { if (T < t0) return; const u = clamp((T - t0) / .18, 0, 1), k = 1 + (1 - u) * 1.6; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.18); X.scale(k * s, k * s); X.globalAlpha = u;
  X.font = '800 .5px Poppins'; X.textAlign = 'center'; X.textBaseline = 'middle'; const w = X.measureText(txt).width; X.beginPath(); X.rect(-w / 2 - .14, -.36, w + .28, .72); X.fillStyle = 'rgba(255,245,235,.88)'; X.fill(); X.strokeStyle = c; X.lineWidth = .08; X.stroke();
  X.fillStyle = c; X.fillText(txt, 0, .02); X.restore(); X.textAlign = 'left'; X.textBaseline = 'alphabetic'; }
function parchment(x, y, z, s, prog, title = 'Glühwein') { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-.7, -.9); X.lineTo(.7, -.9); X.quadraticCurveTo(.75, 0, .7, .9); X.lineTo(-.7, .9); X.quadraticCurveTo(-.65, 0, -.7, -.9); X.closePath(); X.fillStyle = '#f2e2bc'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  X.font = '800 .16px Poppins'; X.textAlign = 'center'; X.fillStyle = '#5a2a1a'; if (prog > 0) X.fillText(title, 0, -.65);
  const n = 7; for (let i = 0; i < n; i++) { const u = clamp(prog * n - i, 0, 1); if (u <= 0) break; X.beginPath(); X.moveTo(-.55, -.42 + i * .18); for (let j = 0; j <= 20 * u; j++) X.lineTo(-.55 + j * .055, -.42 + i * .18 + Math.sin(j * 2.3 + i) * .015); X.strokeStyle = '#5a3a2a'; X.lineWidth = .02; X.stroke(); }
  X.textAlign = 'left'; X.restore(); }
function lawBook(x, y, z, s, t0) { setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1.0, -.65, 2.0, 1.3); X.fillStyle = col('#2a4a3a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 3 / S / s; X.stroke();
  for (const sx of [-1, 1]) { rect(sx > 0 ? .02 : -.94, -.58, .92, 1.16); X.fillStyle = '#f6f1e2'; X.fill(); X.stroke(); }
  X.font = '800 .11px Poppins'; X.textAlign = 'center'; X.fillStyle = '#2a2a3a'; X.fillText('WEINGESETZ', -.48, -.42); X.fillText('§', .48, -.42);
  X.beginPath(); for (let i = 0; i < 6; i++) { X.moveTo(-.82, -.28 + i * .14); X.lineTo(-.14, -.28 + i * .14); } X.strokeStyle = '#7a7a8a'; X.lineWidth = .02; X.stroke();
  X.beginPath(); for (let i = 0; i < 2; i++) { X.moveTo(.14, -.28 + i * .14); X.lineTo(.82, -.28 + i * .14); } X.stroke();
  if (T > t0) { X.fillStyle = '#d42a2a'; X.font = '800 .14px Poppins'; X.fillText('Glühwein?', .48, .1); X.fillText('— fehlt —', .48, .32); }
  X.textAlign = 'left'; X.restore(); }
function barrel(x, z, s = 1) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s); X.beginPath(); X.ellipse(0, -.55, .45, .55, 0, 0, 2 * PI); X.fillStyle = col('#8a5a32'); X.fill(); ink(3, PLUM);
  for (const dx of [-.3, .3]) { X.beginPath(); X.moveTo(dx, -1.05); X.quadraticCurveTo(dx * 1.4, -.55, dx, -.05); X.strokeStyle = col('#4a4a52'); lw(5); X.stroke(); } ell(0, -.55, .14, .14); X.fillStyle = col('#5a3a1a'); X.fill(); ink(2, PLUM); X.restore(); }
// market stall
function stall(x, z, s, c, sign) { setLayer(z, 0); X.save(); X.translate(x, 0); X.scale(s, s);
  rect(-1.2, -2.3, .12, 2.3); fillInk(col('#6a4a2e'), 2.4, PLUM); rect(1.08, -2.3, .12, 2.3); fillInk(col('#6a4a2e'), 2.4, PLUM);
  rect(-1.3, -1.0, 2.6, 1.0); fillInk(col(c), 2.6, PLUM); X.beginPath(); for (let i = -1.3; i < 1.3; i += .26) { X.moveTo(i, -1.0); X.lineTo(i, 0); } X.strokeStyle = col('#00000022'.slice(0, 7) === '#000000' ? '#4a3020' : '#4a3020'); lw(1.5); X.stroke();
  X.beginPath(); X.moveTo(-1.6, -2.2); X.lineTo(0, -3.2); X.lineTo(1.6, -2.2); X.closePath(); fillInk(col('#8a3a2a'), 2.6, PLUM);
  X.beginPath(); X.moveTo(-1.6, -2.2); X.lineTo(0, -3.2); X.lineTo(1.6, -2.2); X.lineTo(1.45, -2.12); X.lineTo(0, -3.02); X.lineTo(-1.45, -2.12); X.closePath(); X.fillStyle = col('#f4f7fb'); X.fill();
  // lights along roof edge
  for (let i = 0; i <= 10; i++) { const u = i / 10, xx = -1.5 + u * 3.0, yy = -2.15 + Math.sin(u * PI) * .12; ell(xx, yy, .045, .055); X.fillStyle = NIGHT > .3 ? ['#ffd25a', '#ff6a4a', '#fff2b0'][i % 3] : '#e8e4d8'; X.fill();
    if (NIGHT > .3) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(xx, yy, 0, xx, yy, .22); g.addColorStop(0, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,200,90,0)'); X.fillStyle = g; X.fillRect(xx - .25, yy - .25, .5, .5); X.restore(); } }
  if (sign) { rect(-.8, -1.95, 1.6, .42); fillInk(col('#f2e2bc'), 2.4, PLUM); X.font = '800 .24px Poppins'; X.textAlign = 'center'; X.fillStyle = col('#a8202e'); X.fillText(sign, 0, -1.66); X.textAlign = 'left'; }
  X.restore(); }
function counterFront(z, x0 = -3, x1 = 3, c = '#7a4e2e') { setLayer(z, 0); rect(x0, -1.0, x1 - x0, 1.0); fillInk(col(c), 3, PLUM); rect(x0 - .05, -1.06, x1 - x0 + .1, .1); fillInk(col('#5a3a22'), 2.4, PLUM);
  X.beginPath(); for (let x = x0; x < x1; x += .3) { X.moveTo(x, -.96); X.lineTo(x, 0); } X.strokeStyle = col('#5e3c22'); lw(2); X.stroke(); }
function stringLights(z, y, x0, x1, n = 24) { setLayer(z, 0); X.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n; const xx = lerp(x0, x1, u), yy = y + Math.sin(u * PI * 3) * .25; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.strokeStyle = '#2a2a22'; lw(2); X.stroke();
  for (let i = 0; i <= n; i++) { const u = i / n; const xx = lerp(x0, x1, u), yy = y + Math.sin(u * PI * 3) * .25 + .1; X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(xx, yy, 0, xx, yy, .35); g.addColorStop(0, 'rgba(255,200,90,.7)'); g.addColorStop(1, 'rgba(255,200,90,0)'); X.fillStyle = g; X.fillRect(xx - .4, yy - .4, .8, .8); X.restore();
    ell(xx, yy, .06, .08); X.fillStyle = ['#ffd25a', '#ff6a4a', '#fff2b0', '#7ad0ff'][i % 4]; X.fill(); } }
// worlds
function market() {
  sky(); ridge(4200, '#2f3a58', -200, 170, 0.0012, 2.1, .5); ridge(1800, '#3e4a6a', -60, 60, 0.0026, 5.3, .3); lawn(600, '#5a6a88');
  // church
  setLayer(120); rect(-6, -26, 12, 26); fillInk(col('#7a6a7a'), 2, PLUM); X.beginPath(); X.moveTo(-2.5, -26); X.lineTo(0, -44); X.lineTo(2.5, -26); X.closePath(); fillInk(col('#4a4a62'), 2, PLUM);
  rect(-2.5, -36 + 10, 5, 10); fillInk(col('#8a7a8a'), 2, PLUM); ell(0, -22, 1.4, 1.4); X.fillStyle = '#ffd27a'; X.fill(); ink(2, PLUM);
  lhouse(-16, 46, 1.4, '#9a8a6a', false); lhouse(18, 50, 1.5, '#8a7a5a', false); lhouse(-8, 34, 1.1, '#a8907a', false); lhouse(9, 32, 1.1, '#b89a7a', false);
  lawn(30, '#8a96b0', -80, 80);
  stall(-6.5, 14, 1.2, '#a06a3a', 'Glühwein'); stall(6.8, 15, 1.2, '#7a5a3a', 'Lebkuchen'); stall(0, 18, 1.1, '#8a5a3a', 'Glühwein');
  stringLights(10, -5.2, -10, 10, 30);
  lawn(8, '#9aa6c0', -80, 80);
}
function rome() {
  sky(); ridge(4200, '#9aa07a', -180, 150, 0.0012, 2.1, .4); ridge(1800, '#b8b088', -60, 60, 0.0026, 5.3, .3); lawn(600, '#c8b880');
  setLayer(40); for (let i = 0; i < 6; i++) { const x = -7.5 + i * 3; rect(x - .5, -8, 1, 8); fillInk(col('#efe6d2'), 2.4, PLUM); X.beginPath(); for (const d of [-.25, 0, .25]) { X.moveTo(x + d, -7.6); X.lineTo(x + d, -.3); } X.strokeStyle = col('#cfc4ae'); lw(2); X.stroke(); rect(x - .7, -8.5, 1.4, .5); fillInk(col('#e6dcc6'), 2.4, PLUM); }
  rect(-9, -10, 18, 1.5); fillInk(col('#e6dcc6'), 2.4, PLUM); X.beginPath(); X.moveTo(-9.5, -10); X.lineTo(0, -13.5); X.lineTo(9.5, -10); X.closePath(); fillInk(col('#efe6d2'), 2.4, PLUM);
  for (const [x, s] of [[-14, 2.0], [14, 2.2]]) { setLayer(30); rect(x - .15, -6 * s / 2, .3, 6 * s / 2); X.fillStyle = col('#6a4a2a'); X.fill(); ell(x, -6 * s / 2 - 1.2, 1.0, 2.2); X.fillStyle = col('#3a5a2a'); X.fill(); ink(2, PLUM); }
  lawn(14, '#d6c890', -60, 60); setLayer(8); rect(-40, -0.02, 80, .04); X.fillStyle = col('#b8a878'); X.fill();
}
function castle() {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2230'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#6a6270'); X.fill();
  X.beginPath(); for (let y = -16; y < 0; y += .55) { X.moveTo(-40, y); X.lineTo(40, y); } for (let y = -16, r = 0; y < 0; y += .55, r++) for (let x = -40 + (r % 2) * .5; x < 40; x += 1.0) { X.moveTo(x, y); X.lineTo(x, y + .55); } X.strokeStyle = col('#544c5a'); lw(2); X.stroke();
  for (const bx of [-3.2, 3.2]) { X.beginPath(); X.moveTo(bx - .6, -6); X.lineTo(bx + .6, -6); X.lineTo(bx + .6, -3.2); X.lineTo(bx, -3.6); X.lineTo(bx - .6, -3.2); X.closePath(); X.fillStyle = col('#9a2a3a'); X.fill(); ink(3, PLUM); crown(bx, -4.6, 8, .7); }
  for (const tx of [-1.6, 1.6]) { rect(tx - .06, -3.4, .12, .5); X.fillStyle = col('#5a3a22'); X.fill(); flame(tx, -3.4, .14, tx * 7); lightPool(tx, -3.5, 8, 1.2, '255,170,80', .35); }
  floorBoards('#5a4a44', '#4a3a36');
}
function shop56() { parlor({ wall: '#6a5a48', wall2: '#5a4a3a' }); setLayer(7.9, 0); for (const sy of [-2.1, -3.1]) { rect(-3.6, sy, 7.2, .08); X.fillStyle = col('#5a3a22'); X.fill(); ink(2, PLUM); for (let i = 0; i < 14; i++) { if (sy < -3 && i % 3 === 0) continue; X.save(); X.translate(-3.3 + i * .5, sy); bottleShape(.75, false); X.restore(); } } }
function cellar() { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2a2026'); X.fillRect(0, 0, W, H); setLayer(8, 0); X.beginPath(); X.moveTo(-40, 0); X.lineTo(-40, -5); X.quadraticCurveTo(0, -12, 40, -5); X.lineTo(40, 0); X.closePath(); X.fillStyle = col('#7a5a4a'); X.fill();
  for (let i = 0; i < 9; i++) barrel(-4 + i, 6, 1.0); floorBoards('#4a3a30', '#3a2a22'); lightPool(0, -3, 6, 3, '255,190,110', .3); }
function farWorld(o = {}) { if (o.market) return market(); if (o.rome) return rome(); if (o.castle) return castle(); if (o.shop) return shop56(); if (o.cellar) return cellar(); if (o.modern) return modernRoom(); return parlor(o); }

// characters
const vendor = (o) => Object.assign({ c: '#7a2a3a', hat: 'beanie', belt: '#3a1a22', shoe: '#2a1e16', seed: 12 }, o);
const visA = (o) => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: '#2a3a34', shoe: '#2a1e16', seed: 31 }, o);
const visB = (o) => Object.assign({ c: '#c8a02e', hat: 'wool', belt: '#5a4a1a', shoe: '#2a2a2a', seed: 44 }, o);
const kid = (o) => Object.assign({ kid: true, h: 1.2, c: '#3a6a9a', hat: 'beanie', belt: '#2a3446', shoe: '#2a1e16', seed: 5 }, o);
const roman = (o) => Object.assign({ c: '#f2ead8', hat: 'laurel', belt: '#a8282e', shoe: '#8a5a32', seed: 51 }, o);
const king = (o) => Object.assign({ c: '#8a2a4a', hat: 'crown', belt: '#f0c030', shoe: '#2a1e16', must: '#6a4a2a', seed: 61 }, o);
const noble = (o) => Object.assign({ c: '#2a5a4a', hat: 'beret', belt: '#f0c030', shoe: '#2a1e16', seed: 64 }, o);
const graf = (o) => Object.assign({ c: '#2a2e4e', hat: 'tophat', belt: '#1c1a22', shoe: '#1c1a22', must: '#8a8a8a', seed: 71 }, o);
const merch = (o) => Object.assign({ c: '#5a4a3a', hat: 'fedora', belt: '#2a2220', shoe: '#1c1a22', must: '#4a3020', seed: 21 }, o);
const offi = (o) => Object.assign({ c: '#2c3a5e', hat: 'officer', belt: '#1c1a22', shoe: '#1c1a22', seed: 81 }, o);
const modern = (o) => Object.assign({ c: '#c8282e', hat: 'beanie', belt: '#2a3446', shoe: '#2a2a2a', seed: 70 }, o);

// ---------- shots ----------
function build() {
  const B = n => beat(n), w = (s, f) => wt(s, f || 0);
  const bh = B('hook'), bs = B('setting'), br = B('romans'), bm = B('middle'), bx = B('saxony'), ba = B('augsburg'), bf = B('fine'), bpy = B('pay'), bwh = B('why'), bt = B('today'), bp = B('payoff');
  const tBuss = w('Bußgeld'), tHeute = w('Heute'), tHalb = w('halb'), tMarkt = w('Weihnachtsmarkt'),
    tGlueh = w('Glühwein', bs.s), tHeiss = w('Heißer'), tZimt = w('Zimt', bs.s), tGew = w('Gewürzen', bs.s), tZuck = w('Zucker', bs.s),
    tRoemer = w('Römer'), tHonig = w('Honig'), tGew2 = w('Gewürzen', br.s), tSauer = w('sauer'), tUeber = w('überdecken'),
    tMittel = w('Mittelalter'), tKoen = w('Könige'), tAdl = w('Adlige'), tGewSind = w('Gewürze', bm.s), tTeuer = w('teuer'),
    tJh = w('Jahrhundert'), tGraf = w('Graf'), tSachsen = w('Sachsen'), tRez = w('Glühwein-Rezepte'), tMit = w('Mit', bx.s), tZimt2 = w('Zimt', bx.s), tIng = w('Ingwer'), tMusk = w('Muskat'), tSaf = w('Safran'),
    t1956 = w('1956'), tAugs = w('Augsburg'), tIdee = w('Idee'), tFertig = w('fertig'), tFlasch = w('Flaschen'),
    tStadt = w('Stadt'), tBescheid = w('Bußgeldbescheid'), tGrund = w('Grund'), tZuck2 = w('Zucker', bf.s), tVerb = w('verboten'), tUndSo = w('Und', bf.s), tGesetz = w('Weingesetz'),
    tZahlen = w('zahlen', bpy.s), tWeiter = w('weiter'), tHeute2 = w('Heute', bpy.s), tAeltest = w('älteste'),
    tWeisst = w('Weißt'), tKochen = w('kochen'), tVerd = w('verdampft'), t78 = w('78'), tZuHeiss = w('heiß', bwh.s), tWeg = w('weg'), tLeid = w('leidet'),
    tMaerkte = w('Weihnachtsmärkten'), t40 = w('40'), tLiter = w('Liter'), tAusg = w('ausgeschenkt'),
    tIron = w('Ironische'), tDamals = w('Damals', bp.s), tVerk = w('verkauft'), tHeute3 = w('Heute', bp.s), tAlle = w('alle'), tTasse = w('Tasse'), tPfand = w('Pfand');
  KICKS = [{ t: tBuss, a: 14 }, { t: tMarkt, a: 8 }, { t: tGlueh, a: 9 }, { t: tSauer, a: 10 }, { t: tTeuer, a: 12 }, { t: tSaf, a: 8 }, { t: t1956, a: 12 }, { t: tIdee, a: 8 },
    { t: tBescheid, a: 16 }, { t: tVerb, a: 12 }, { t: tGesetz, a: 9 }, { t: tZahlen, a: 10 }, { t: tAeltest, a: 8 }, { t: t78, a: 10 }, { t: tWeg, a: 10 }, { t: tLiter, a: 14 }, { t: tTasse, a: 9 }, { t: tPfand, a: 16 }];
  TREMORS = [{ a: tBuss - .1, b: tBuss + .9, amp: 5 }, { a: tBescheid - .1, b: tBescheid + 1.2, amp: 6 }, { a: tVerb - .1, b: tVerb + .5, amp: 3 }];
  DANGER = [tBuss - .05, tBescheid - .05, tVerb - .05];
  const K = (t, ks) => keys(t, ks.map(k => Object.assign({}, k, { z: k.z > -10 ? k.z * 1.3 : k.z * 1.1 })));
  const MK = { market: true };
  SHOTS = [
    // hook a: steaming mug, BUSSGELD stamp
    { s: 0, e: tHeute - .05, light: () => ({ night: .75, gold: .15 }), cam: t => K(t, [{ t: 0, x: 0, y: -1.5, z: -4.6, hy: 60, roll: -2 }, { t: tBuss, x: 0, y: -1.5, z: -4.0, hy: 60, roll: -3 }, { t: tHeute, x: 0, y: -1.5, z: -3.9, hy: 60, roll: -3.5 }]),
      draw: t => { bgPass(MK); warmGlow(.3); person(vendor({ x: .95, z: .6, face: -1, expr: t > tBuss ? 'shock' : 'grin', pose: t > tBuss ? 'shock' : 'wave' })); counterFront(.2, -3, 3); mug(-.2, -1.06, .15, 1.6); stamp(0, -2.6, .1, tBuss - .05, 'BUSSGELD!', .9); snowfall(60); } },
    // hook b: market crowd
    { s: tHeute - .05, e: bs.s, light: () => ({ night: .8 }), cam: t => K(t, [{ t: tHeute, x: 0, y: -2.6, z: -14, hy: 220, roll: 2 }, { t: bs.s, x: 0, y: -2.4, z: -11.5, hy: 220, roll: 3 }]),
      draw: t => { bgPass(MK); person(visA({ x: -2.2, z: -1, face: 1, expr: 'grin', pose: 'hold', item: 'mug' })); person(modern({ x: -.7, z: -1.3, face: 1, expr: 'smile', pose: 'cheer' }));
        person(visB({ x: .8, z: -1, face: -1, expr: 'grin', pose: 'hold', item: 'mug' })); person(kid({ x: 2.1, z: -1.2, face: -1, expr: 'grin', pose: 'wave' }));
        if (t > tHalb - .1) label(0, -4.1, -1, tHalb - .1, 'halb Deutschland', .5, '#ffe14d'); snowfall(110); } },
    // setting: vendor + pot, ingredients
    { s: bs.s, e: br.s, light: () => ({ night: .6, gold: .25 }), cam: t => K(t, [{ t: bs.s, x: 0, y: -1.5, z: -6.6, hy: 100, roll: -2 }, { t: br.s, x: 0, y: -1.5, z: -5.8, hy: 100, roll: -3 }]),
      draw: t => { bgPass(MK); warmGlow(.35); person(vendor({ x: -1.15, z: .5, face: 1, expr: 'grin', pose: t > tHeiss ? 'point' : 'wave' })); counterFront(.2, -3, 3); pot(.6, .15, .8, .7);
        label(0, -3.0, .2, tGlueh - .05, 'GLÜHWEIN', .42, '#ffe14d');
        [[tZimt, 'zimt', -.4, 'Zimt'], [tGew, 'stern', .55, 'Gewürze'], [tZuck, 'zucker', 1.5, 'Zucker']].forEach(([ti, ty, x, nm], i) => { if (t > ti - .1) { const k = eob(clamp((t - ti + .1) / .3, 0, 1)); spice(ty, x, -2.25, .1, .85, k, Math.sin(t * 2 + i) * .2); label(x, -1.62, .1, ti, nm, .22, '#ffffff'); } });
        snowfall(40); } },
    // romans
    { s: br.s, e: bm.s, light: () => ({ gold: .3 }), cam: t => K(t, [{ t: br.s, x: 0, y: -1.4, z: -7.6, hy: 100, roll: 2 }, { t: tSauer, x: -.4, y: -1.4, z: -6.4, hy: 100, roll: 3 }, { t: bm.s, x: 0, y: -1.4, z: -6.6, hy: 100, roll: 2 }]),
      draw: t => { bgPass({ rome: true }); amphora(.15, 0, .3, 1.1); const sour = t > tSauer - .1 && t < tUeber;
        person(roman({ x: -1.1, z: 0, face: 1, expr: sour ? 'shock' : (t > tUeber ? 'grin' : 'smile'), pose: t > tUeber ? 'cheer' : 'hold', item: t > tUeber ? null : 'goblet' }));
        person(roman({ x: 1.35, z: -.1, face: -1, c: '#e8d8b8', belt: '#3a5a8a', seed: 55, expr: sour ? 'worried' : 'grin', pose: t > tHonig - .1 ? 'point' : 'idle' }));
        if (t > tRoemer - .1 && t < tSauer - .1) bubbleText(0, -3.0, .3, tRoemer - .1, 'Antikes Rom', .42, '#ffe14d');
        if (t > tHonig - .1) { const k = eob(clamp((t - tHonig + .1) / .3, 0, 1)); honeyPot(.7, -1.45, .25, .9, k); }
        if (t > tGew2 - .1) { const d = t - tGew2; ['zimt', 'nelke', 'stern'].forEach((ty, i) => { const u = clamp((d - i * .15) / .8, 0, 1); spice(ty, lerp(-.6 + i * .5, .15, u), lerp(-2.4, -1.3, u * u), .28, .4 * (1 - u * .6), 1, d * 3 + i); }); }
        if (sour) { label(-1.1, -2.6, 0, tSauer - .1, 'SAUER!', .32, '#9ad04a'); }
        if (t > tUeber) { sparkle(.15, -1.2, .3, tUeber, .5, 7); label(0, -2.9, .3, tUeber, 'lecker!', .32, '#ffe14d'); } } },
    // middle ages
    { s: bm.s, e: bx.s, light: () => ({ gold: .45, night: .2 }), cam: t => K(t, [{ t: bm.s, x: 0, y: -1.5, z: -7.4, hy: 100, roll: -2 }, { t: tTeuer, x: 0, y: -1.5, z: -6.4, hy: 100, roll: -3.5 }, { t: bx.s, x: 0, y: -1.5, z: -6.3, hy: 100, roll: -3.5 }]),
      draw: t => { bgPass({ castle: true }); table(0, .3, 1.6, '#6a3a22');
        [['zimt', -.45], ['muskat', 0], ['safran', .45]].forEach(([ty, x]) => spice(ty, x, -1.1, .28, .45));
        person(king({ x: -1.15, z: 0, face: 1, expr: 'grin', pose: 'hold', item: 'goblet' })); person(noble({ x: 1.2, z: -.1, face: -1, expr: t > tTeuer ? 'shock' : 'smile', pose: t > tTeuer ? 'shock' : 'hold', item: t > tTeuer ? null : 'goblet' }));
        if (t > tMittel - .1 && t < tTeuer - .2) bubbleText(0, -3.0, .3, tMittel - .1, 'Mittelalter', .42, '#ffe14d');
        if (t > tTeuer) { label(0, -3.0, .3, tTeuer, 'SUPER TEUER!', .34, '#ffe14d'); } coinRain(tGewSind, .25, 22, 0, 1.4); } },
    // saxony a: count writes recipe
    { s: bx.s, e: tMit - .05, light: () => ({ night: .55, gold: .35 }), cam: t => K(t, [{ t: bx.s, x: 0, y: -1.4, z: -7.0, hy: 100, roll: 2 }, { t: tRez, x: 0, y: -1.4, z: -6.2, hy: 100, roll: 3 }, { t: tMit, x: 0, y: -1.4, z: -6.0, hy: 100, roll: 3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#4a3a5a', wall2: '#3e304e' }); warmGlow(.35); table(.35, .3, 1.8, '#6a4a2e'); candle(1.0, -.82, .29, .6);
        lightPool(1.0, -1.3, .29, 1.4, '255,190,110', .35);
        person(graf({ x: -.85, z: 0, face: 1, expr: 'smile', pose: Math.sin(t * 9) > 0 ? 'hold' : 'hold2', item: 'quill' }));
        parchment(.3, -1.55, .28, .55, clamp((t - tGraf) / 2.4, 0, 1));
        if (t > tJh - .2) bubbleText(0, -3.05, .3, tJh - .2, '19. Jh. · Sachsen', .4, '#ffe14d'); if (t > tRez) sparkle(.3, -1.6, .27, tRez, .4, 6); } },
    // saxony b: ingredients on parchment
    { s: tMit - .05, e: ba.s, capY: 1600, light: () => ({ night: .5, gold: .4 }), cam: t => K(t, [{ t: tMit, x: 0, y: -1.5, z: -4.4, hy: 40, roll: -2 }, { t: ba.s, x: 0, y: -1.5, z: -3.9, hy: 40, roll: -3 }]),
      draw: t => { bgPass({ parlor: true, wall: '#4a3a5a', wall2: '#3e304e' }); warmGlow(.4); table(0, .3, 2.6, '#6a4a2e'); parchment(.4, -1.6, .29, .68, 1, 'Rezept'); person(graf({ x: -.9, z: .1, face: 1, expr: 'grin', pose: 'point' }));
        [[tZimt2, 'zimt', 0, -2.05, 'Zimt'], [tIng, 'ingwer', .85, -2.05, 'Ingwer'], [tMusk, 'muskat', 0, -1.15, 'Muskat'], [tSaf, 'safran', .85, -1.15, 'Safran']].forEach(([ti, ty, x, y, nm]) => {
          if (t > ti - .1) { const k = eob(clamp((t - ti + .1) / .3, 0, 1)); spice(ty, x, y, .2, .75, k); label(x, y - .38, .2, ti, nm, .2, ty === 'safran' ? '#ffe14d' : '#ffffff'); } });
        if (t > tSaf) sparkle(.85, -1.15, .2, tSaf, .3, 6); } },
    // augsburg a: 1956, merchant walks, idea
    { s: ba.s, e: tFertig - .3, light: () => ({ gold: .2, night: .1 }), cam: t => K(t, [{ t: ba.s, x: 0, y: -1.6, z: -9.0, hy: 140, roll: 2 }, { t: tIdee, x: 0, y: -1.5, z: -7.0, hy: 140, roll: 3 }, { t: tFertig, x: 0, y: -1.5, z: -6.8, hy: 140, roll: 3 }]),
      draw: t => { bgPass({ shop: true }); signpost(-1.25, .4, 'Augsburg'); const m = ramp(t, ba.s, 1.6); const idea = t > tIdee - .1;
        person(merch({ x: -1.6 + m * 1.6, z: 0, face: 1, walk: m < .98 ? t * 7 : null, expr: idea ? 'grin' : 'smile', pose: idea ? 'up' : 'idle' }));
        if (t > t1956 - .15) bubbleText(.9, -2.75, .2, t1956 - .15, '1956', .7, '#ffe14d');
        if (idea) { bulbIcon(0, -2.65, 0, .7 * eob(clamp((t - tIdee + .1) / .3, 0, 1)), true); sparkle(0, -2.7, 0, tIdee - .1, .35, 7); } } },
    // augsburg b: bottles fill
    { s: tFertig - .3, e: bf.s, light: () => ({ gold: .3 }), cam: t => K(t, [{ t: tFertig, x: 0, y: -1.4, z: -6.8, hy: 100, roll: -2 }, { t: bf.s, x: 0, y: -1.4, z: -6.0, hy: 100, roll: -3 }]),
      draw: t => { bgPass({ shop: true }); table(.35, .3, 2.0, '#6a4a2e'); pot(-.0, .35, .5, .4);
        for (let i = 0; i < 5; i++) { const ti = tFlasch - .4 + i * .18; if (t > ti) bottle(.55 + i * .22, -.82, .29, 1.1, eob(clamp((t - ti) / .25, 0, 1))); }
        person(merch({ x: -1.15, z: 0, face: 1, expr: 'grin', pose: t > tFlasch ? 'cheer' : 'point' }));
        if (t > tFertig - .1) label(.35, -2.6, .3, tFertig - .1, 'fertig gemischt', .26, '#ffffff'); if (t > tFlasch) { label(1.0, -1.95, .3, tFlasch, 'in Flaschen!', .24, '#ffe14d'); sparkle(1.0, -1.1, .28, tFlasch, .4, 7); } } },
    // fine a: official brings Bußgeldbescheid
    { s: bf.s, e: tGrund - .1, light: t => ({ gold: .3 * (1 - ramp(t, tBescheid - .3, .4)), night: .35 * ramp(t, tBescheid - .3, .4) }), cam: t => K(t, [{ t: bf.s, x: 0, y: -1.5, z: -7.2, hy: 100, roll: 2 }, { t: tBescheid, x: 0, y: -1.5, z: -6.0, hy: 100, roll: 4 }, { t: tGrund, x: 0, y: -1.5, z: -5.9, hy: 100, roll: 4 }]),
      draw: t => { bgPass({ shop: true }); table(-.2, .4, 1.6, '#6a4a2e'); for (let i = 0; i < 4; i++) bottle(-.6 + i * .25, -.82, .39, 1.0);
        const m = ramp(t, bf.s, 1.2); const hit = t > tBescheid - .1;
        person(offi({ x: 2.2 - m * 1.0, z: 0, face: -1, walk: m < .98 ? t * 7 : null, expr: 'neutral', pose: t > tStadt ? 'push' : 'idle', item: t > tStadt ? 'letter' : null }));
        person(merch({ x: -1.15, z: -.05, face: 1, expr: hit ? 'shock' : 'smile', pose: hit ? 'shock' : 'idle', jump: hit ? -Math.abs(Math.sin(t * 9)) * .06 : 0 }));
        if (t > tStadt - .1 && !hit) label(.6, -2.7, 0, tStadt - .1, 'Stadt Augsburg', .24, '#ffffff');
        stamp(.1, -2.65, 0, tBescheid - .05, 'BUSSGELD', .8); } },
    // fine b: sugar in wine forbidden
    { s: tGrund - .1, e: tUndSo - .05, capY: 1600, light: () => ({ night: .35, gold: .1 }), cam: t => K(t, [{ t: tGrund, x: 0, y: -1.4, z: -4.2, hy: 40, roll: -2 }, { t: tUndSo, x: 0, y: -1.4, z: -3.8, hy: 40, roll: -3 }]),
      draw: t => { bgPass({ shop: true }); person(merch({ x: -.95, z: .5, face: 1, expr: t > tVerb ? 'shock' : 'worried', pose: t > tVerb ? 'shock' : 'idle' })); table(.2, .3, 2.2, '#6a4a2e'); if (t < tZuck2) qmarks(0, -2.2, .2, tGrund, 3, .3);
        if (t > tZuck2 - .1) { spice('zucker', -.1, -1.3, .25, .7); label(-.1, -1.7, .25, tZuck2 - .1, 'Zucker', .2, '#ffffff'); label(.35, -1.32, .25, tZuck2, '+', .3, '#ffffff'); bottle(.8, -.82, .25, 1.6); }
        crossOut(.35, -1.3, .2, .7, tVerb - .05); if (t > tVerb) label(.3, -2.35, .2, tVerb, 'VERBOTEN', .34, '#ff6a5a'); } },
    // fine c: law book
    { s: tUndSo - .05, e: bpy.s, capY: 1600, light: () => ({ night: .4, gold: .15 }), cam: t => K(t, [{ t: tUndSo, x: 0, y: -1.5, z: -5.2, hy: 60, roll: 2 }, { t: bpy.s, x: 0, y: -1.5, z: -4.6, hy: 60, roll: 3 }]),
      draw: t => { bgPass({ shop: true }); table(0, .3, 2.6, '#6a4a2e'); lawBook(.4, -1.55, .28, .72, tGesetz - .1);
        person(merch({ x: -.95, z: -.1, face: 1, expr: t > tGesetz ? 'worried' : 'neutral', pose: 'point' })); if (t > tGesetz) qmarks(.65, -2.5, .2, tGesetz, 3, .28); } },
    // pay a: he pays, keeps going
    { s: bpy.s, e: tHeute2 - .1, light: () => ({ gold: .3 }), cam: t => K(t, [{ t: bpy.s, x: 0, y: -1.5, z: -7.0, hy: 100, roll: -2 }, { t: tWeiter, x: 0, y: -1.5, z: -6.2, hy: 100, roll: -3 }, { t: tHeute2, x: 0, y: -1.5, z: -6.1, hy: 100, roll: -3 }]),
      draw: t => { bgPass({ shop: true }); const go = t > tWeiter - .1;
        person(offi({ x: 1.25, z: -.1, face: -1, expr: 'neutral', pose: go ? 'idle' : 'hold' }));
        person(merch({ x: -1.1, z: 0, face: 1, expr: go ? 'grin' : 'worried', pose: go ? 'cheer' : 'push' }));
        if (!go) { const d = t - tZahlen + .2; for (let i = 0; i < 8; i++) { const u = clamp((d - i * .12) / .5, 0, 1); if (u > 0 && u < 1) coin(lerp(-.7, 1.0, u), -1.4 - Math.sin(u * PI) * .6, -.05, .09); } if (t > tZahlen) label(0, -2.8, 0, tZahlen, 'zahlen…', .3, '#ffffff'); }
        if (go) { for (let i = 0; i < 6; i++) { const ti = tWeiter + i * .15; if (t > ti) bottle(-.4 + i * .22, -.0, -.2, 1.1, eob(clamp((t - ti) / .25, 0, 1))); } label(0, -2.8, 0, tWeiter, 'Weitermachen!', .3, '#ffe14d'); } } },
    // pay b: oldest Glühwein cellar today
    { s: tHeute2 - .1, e: bwh.s, light: () => ({ gold: .35, night: .2 }), cam: t => K(t, [{ t: tHeute2, x: 0, y: -1.8, z: -9.5, hy: 140, roll: 2 }, { t: bwh.s, x: 0, y: -1.7, z: -8.3, hy: 140, roll: 3 }]),
      draw: t => { bgPass({ cellar: true }); for (let i = 0; i < 7; i++) bottle(-1.2 + i * .4, 0, .2, 1.3); person(merch({ x: -1.35, z: -.2, face: 1, expr: 'grin', pose: 'cheer' }));
        if (t > tAeltest - .1) { label(0, -3.6, .2, tAeltest - .1, 'älteste', .4, '#ffe14d'); label(0, -3.05, .2, tAeltest, 'Glühwein-Kellerei', .36, '#ffffff'); crown(0, -4.3, .2, .7, eob(clamp((t - tAeltest) / .3, 0, 1))); sparkle(0, -3.5, .2, tAeltest, .6, 8); } } },
    // why a: question
    { s: bwh.s, e: tVerd - .1, light: () => ({ night: .45 }), cam: t => K(t, [{ t: bwh.s, x: 0, y: -1.4, z: -6.0, hy: 100, roll: 2 }, { t: tVerd, x: 0, y: -1.4, z: -5.4, hy: 100, roll: 3 }]),
      draw: t => { bgPass({ modern: true }); pot(.55, .3, .8, t > tKochen ? 1 : .5); person(kid({ x: -.9, z: 0, face: 1, expr: 'worried', pose: t > tKochen ? 'point' : 'idle' }));
        qmarks(-.9, -2.0, 0, tWeisst, 3, .3); if (t > tKochen) { crossOut(.55, -1.9, .25, .45, tKochen + .1); label(.55, -2.6, .25, tKochen, 'nie kochen!', .26, '#ff6a5a'); } } },
    // why b: thermometer, alcohol escapes
    { s: tVerd - .1, e: bt.s, light: () => ({ night: .45 }), cam: t => K(t, [{ t: tVerd, x: 0, y: -1.5, z: -5.8, hy: 100, roll: -2 }, { t: tWeg, x: 0, y: -1.6, z: -5.0, hy: 100, roll: -4 }, { t: bt.s, x: 0, y: -1.6, z: -4.9, hy: 100, roll: -4 }]),
      draw: t => { bgPass({ modern: true }); const v = clamp((t - tVerd) / (t78 - tVerd + .1), 0, 1) * .78 + ramp(t, tZuHeiss - .2, .5) * .2;
        pot(-.2, .3, .85, .4 + v * .6); thermo(.9, -.95, .25, .9, v); if (t > t78 - .1) label(.85, -2.25, .25, t78 - .1, '78 °C', .3, '#ffe14d');
        if (t > tZuHeiss - .2) { const d = t - tZuHeiss + .2; ['A', 'L', 'K', 'O', 'H', 'O', 'L'].forEach((ch, i) => { const u = clamp((d - i * .1) / 1.6, 0, 1); if (u <= 0 || u >= 1) return; setLayer(.3, 0); X.save(); X.globalAlpha = 1 - u; X.font = '800 .26px Poppins'; X.textAlign = 'center'; X.lineWidth = .05; X.strokeStyle = PLUM;
            const xx = -.2 + (i - 3) * .2 + Math.sin(u * 6 + i) * .15, yy = -1.6 - u * 2.2; X.strokeText(ch, xx, yy); X.fillStyle = '#9ad0ff'; X.fillText(ch, xx, yy); X.restore(); }); }
        if (t > tWeg) label(-.2, -3.2, .3, tWeg, 'Alkohol weg!', .3, '#ff6a5a');
        if (t <= tLeid - .1) person(kid({ x: -1.25, z: -.1, face: 1, expr: t > tWeg ? 'shock' : 'worried', pose: t > tWeg ? 'shock' : 'point' })); if (t > tLeid - .1) { person(visA({ x: -1.3, z: -.1, face: 1, expr: 'worried', pose: 'hold', item: 'mug' })); label(-1.3, -2.35, -.1, tLeid, 'bäh', .22, '#9ad04a'); } } },
    // today: market wide, 40 million litres
    { s: bt.s, e: bp.s, light: () => ({ night: .85 }), cam: t => K(t, [{ t: bt.s, x: -2, y: -5, z: -30, hy: 220, roll: 2 }, { t: tLiter, x: 0, y: -3.0, z: -15, hy: 220, roll: 3 }, { t: bp.s, x: .3, y: -2.8, z: -13.5, hy: 220, roll: 3.4 }]),
      draw: t => { bgPass(MK); const P = [[-2.6, visA, 1, 'hold'], [-1.3, modern, 1, 'cheer'], [0, vendor, -1, 'hold'], [1.3, visB, -1, 'hold'], [2.6, visA, -1, 'cheer']];
        P.forEach(([x, f, fc, ps], i) => person(f({ x, z: -1.5 - (i % 2) * .3, face: fc, expr: 'grin', pose: ps, item: ps === 'hold' ? 'mug' : null, c: i === 4 ? '#5a3a7a' : undefined, seed: 90 + i })));
        if (t > t40 - .15) { const k = clamp((t - t40 + .15) / 1.2, 0, 1); label(0, -5.6, -1.5, t40 - .15, 'über ' + Math.round(40 * k) + ' Mio.', .75, '#ffe14d'); }
        if (t > tLiter) label(0, -4.6, -1.5, tLiter, 'Liter pro Jahr', .55, '#ffffff'); snowfall(110); } },
    // payoff a: back then he paid
    { s: bp.s, e: tHeute3 - .1, light: () => ({ gold: .4 }), cam: t => K(t, [{ t: bp.s, x: 0, y: -1.5, z: -7.0, hy: 100, roll: 2 }, { t: tVerk, x: 0, y: -1.5, z: -6.2, hy: 100, roll: 3 }, { t: tHeute3, x: 0, y: -1.5, z: -6.1, hy: 100, roll: 3 }]),
      draw: t => { bgPass({ shop: true }); if (t < tDamals) qmarks(0, -2.6, 0, tIron - .1, 3, .3);
        person(merch({ x: -1.1, z: 0, face: 1, expr: 'worried', pose: t > tDamals ? 'push' : 'idle' })); person(offi({ x: 1.2, z: -.1, face: -1, expr: 'neutral', pose: 'hold', item: 'letter' }));
        if (t > tDamals - .1) bubbleText(0, -2.9, .2, tDamals - .1, '1956: Bußgeld', .42, '#ffe14d');
        if (t > tDamals) { const d = t - tDamals; for (let i = 0; i < 6; i++) { const u = clamp((d - i * .2) / .5, 0, 1); if (u > 0 && u < 1) coin(lerp(-.7, 1.0, u), -1.4 - Math.sin(u * PI) * .5, -.05, .09); } } } },
    // payoff b: today we all pay + Pfand
    { s: tHeute3 - .1, e: bp.e, light: () => ({ night: .75, gold: .1 }), cam: t => K(t, [{ t: tHeute3, x: 0, y: -1.5, z: -6.8, hy: 100, roll: -2 }, { t: tPfand, x: 0, y: -1.5, z: -5.4, hy: 100, roll: -4 }, { t: bp.e, x: 0, y: -1.5, z: -5.3, hy: 100, roll: -4 }]),
      draw: t => { bgPass(MK); warmGlow(.3); person(vendor({ x: 1.2, z: .5, face: -1, expr: 'grin', pose: 'hold', item: 'mug' })); counterFront(.2, .2, 3);
        const pf = t > tPfand - .05; person(modern({ x: -1.0, z: -.2, face: 1, expr: pf ? 'shock' : 'smile', pose: pf ? 'shock' : 'push', jump: pf ? -Math.abs(Math.sin(t * 9)) * .06 : 0 }));
        if (t > tAlle) { const d = t - tAlle; for (let i = 0; i < 10; i++) { const u = clamp((d - i * .18) / .5, 0, 1); if (u > 0 && u < 1) coin(lerp(-.6, .9, u), -1.4 - Math.sin(u * PI) * .5, 0, .09); } }
        if (t > tAlle - .1 && !pf) label(0, -2.85, .2, tAlle - .1, 'Heute: alle!', .3, '#ffffff');
        if (t > tTasse - .1) { mug(.3, -1.06, .15, .9, eob(clamp((t - tTasse + .1) / .3, 0, 1))); label(-.3, -2.35, .1, tTasse - .1, '€ € €', .3, '#ffe14d'); }
        if (pf) stamp(.1, -3.3, .1, tPfand - .05, '+ PFAND', .7, '#d42a2a'); snowfall(50); } },
  ];
}
build();
window.render = render;
