function star(x, y, z, r, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(k, k); X.beginPath();
  for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r, a = -PI / 2 + j * PI / 5; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = '#ffd84a'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = 2.4 / S; X.stroke(); X.restore(); }
function sweat(x, y, z, t0) { if (T < t0) return; setLayer(z, 0); for (let i = 0; i < 2; i++) { const u = ((T - t0) * 1.3 + i * .5) % 1; X.save(); X.translate(x + i * .14, y + u * .25); X.beginPath(); X.moveTo(0, -.07); X.quadraticCurveTo(.05, 0, 0, .03); X.quadraticCurveTo(-.05, 0, 0, -.07); X.fillStyle = `rgba(140,200,255,${1 - u})`; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .01; X.stroke(); X.restore(); } }
function bigCal(x, y, z, s, txt, sub, k = 1, tc = '#c8282e', rot = -.03) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(rot);
  rect(-.6, -.62, 1.2, 1.24); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke(); rect(-.6, -.62, 1.2, .32); X.fillStyle = tc; X.fill(); X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.font = `800 ${fitSize(sub, .17, 1.05)}px Poppins`; X.fillText(sub, 0, -.4);
  X.fillStyle = PLUM; X.font = `800 ${fitSize(txt, .42, 1.05)}px Poppins`; X.fillText(txt, 0, .2); X.restore(); X.textAlign = 'left'; }

// ---------- Feuerwerk (Bildschirmkoordinaten) ----------
function fireworks(t0, n = 7, yMax = .36) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const per = 1.6, tt = T - t0 - i * .45; if (tt < 0) continue; const cyc = Math.floor(tt / per), u = (tt % per) / per, sd = i * 13 + cyc * 7;
    const cx = W * (.15 + .7 * rnd(sd)), cy = H * (.08 + (yMax - .08) * rnd(sd + 1)), hue = ['255,90,90', '255,220,90', '120,200,255', '160,255,140', '255,140,230'][(i + cyc) % 5];
    if (u < .25) { const v = u / .25; X.fillStyle = `rgba(255,230,180,.9)`; X.beginPath(); X.arc(cx, H * .62 - (H * .62 - cy) * v, 5, 0, 2 * PI); X.fill(); continue; }
    const v = (u - .25) / .75, r = 40 + 230 * Math.sqrt(v);
    for (let j = 0; j < 22; j++) { const a = j / 22 * 2 * PI; X.fillStyle = `rgba(${hue},${(1 - v) * .95})`; X.beginPath(); X.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r + v * v * 60, 6 * (1 - v * .6), 0, 2 * PI); X.fill(); } }
  X.restore(); }
// eine einzelne Rakete: Start t0, Explosion t0+1, verglüht bis t0+4
function oneRocket(t0, cx = .5) { if (T < t0) return; const tt = T - t0; X.setTransform(1, 0, 0, 1, 0, 0); X.save(); X.globalCompositeOperation = 'lighter';
  const ex = W * cx, ey = H * .2;
  if (tt < 1) { const v = sst(tt); const y = H * .7 - (H * .7 - ey) * v; X.fillStyle = 'rgba(255,230,170,.95)'; X.beginPath(); X.arc(ex, y, 8, 0, 2 * PI); X.fill();
    for (let k = 1; k < 10; k++) { X.fillStyle = `rgba(255,${180 - k * 10},80,${.6 - k * .06})`; X.beginPath(); X.arc(ex + Math.sin(k + T * 30) * 3, y + k * 14, 6 - k * .4, 0, 2 * PI); X.fill(); } }
  else { const v = clamp((tt - 1) / 3, 0, 1), r = 60 + 380 * Math.sqrt(v), a0 = 1 - v;
    if (a0 > 0) for (let ring = 0; ring < 2; ring++) for (let j = 0; j < 36; j++) { const a = j / 36 * 2 * PI + ring * .09, rr = r * (ring ? .62 : 1);
      X.fillStyle = `rgba(${ring ? '255,220,90' : '255,110,160'},${a0 * .95})`; X.beginPath(); X.arc(ex + Math.cos(a) * rr, ey + Math.sin(a) * rr + v * v * 120, 8 * (1 - v * .7), 0, 2 * PI); X.fill(); }
    if (tt < 1.25) { X.fillStyle = `rgba(255,255,255,${(1.25 - tt) * 3})`; X.beginPath(); X.arc(ex, ey, 120, 0, 2 * PI); X.fill(); } }
  X.restore(); }

// ---------- Hüte / Kleidung ----------
const _hatN = hat;
hat = function (t, hy, HH, hw, f, lift) {
  const top = hy - HH * 0.5 - lift; X.save(); X.lineWidth = 3.2 / S; X.strokeStyle = PLUM;
  if (t === 'dao') { // Haarknoten mit kleiner Kappe (Taoist)
    X.beginPath(); X.ellipse(0, top + .2 * HH, .47 * hw, .26 * HH, 0, PI, 2 * PI); X.fillStyle = col('#3a3a44', 0, 0); X.fill(); X.stroke();
    ell(0, top - .06 * HH, .14 * hw, .14 * HH); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.2 * hw, top - .16 * HH, .4 * hw, .12 * HH); X.fillStyle = col('#c89a3a', 0, 0); X.fill(); X.stroke(); rect(-.03 * hw, top - .34 * HH, .06 * hw, .3 * HH); X.fillStyle = col('#e8d8b0', 0, 0); X.fill(); X.restore(); return; }
  if (t === 'mian') { // kaiserliche Brettkrone mit Perlenschnüren
    X.beginPath(); X.ellipse(0, top + .18 * HH, .46 * hw, .26 * HH, 0, PI, 2 * PI); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.18 * hw, top - .22 * HH, .36 * hw, .32 * HH); X.fillStyle = col('#2a2630', 0, 0); X.fill(); X.stroke();
    rect(-.7 * hw, top - .3 * HH, 1.4 * hw, .1 * HH); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    for (let i = 0; i < 6; i++) { const bx = -.62 * hw + i * .248 * hw, sw = Math.sin(T * 3 + i) * .01; X.beginPath(); X.moveTo(bx, top - .2 * HH); X.lineTo(bx + sw, top + .12 * HH); X.strokeStyle = col('#c89a3a', 0, 0); X.lineWidth = .012; X.stroke();
      for (let k = 0; k < 3; k++) { ell(bx + sw, top - .12 * HH + k * .1 * HH, .025 * hw, .025 * hw); X.fillStyle = ['#e04a3a', '#f0c030', '#3a9ad0'][k]; X.fill(); } } X.restore(); return; }
  if (t === 'futou') { // Beamtenkappe mit Flügeln
    X.beginPath(); X.ellipse(0, top + .16 * HH, .47 * hw, .34 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke();
    for (const sg of [-1, 1]) { rect(sg > 0 ? .4 * hw : -1.0 * hw, top + .02 * HH, .6 * hw, .06 * HH); X.fillStyle = col('#1e1b22', 0, 0); X.fill(); X.stroke(); } X.restore(); return; }
  if (t === 'straw') { X.beginPath(); X.moveTo(-.78 * hw, top + .18 * HH); X.lineTo(0, top - .4 * HH); X.lineTo(.78 * hw, top + .18 * HH); X.closePath(); X.fillStyle = col('#d8b46a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-.4 * hw, top - .05 * HH); X.lineTo(.4 * hw, top - .05 * HH); X.strokeStyle = col('#a8843a', 0, 0); X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'police') { X.beginPath(); X.ellipse(0, top + .16 * HH, .48 * hw, .3 * HH, 0, PI, 2 * PI); X.closePath(); X.fillStyle = col('#2a3a6a', 0, 0); X.fill(); X.stroke();
    X.beginPath(); X.ellipse(.3 * hw, top + .17 * HH, .32 * hw, .06 * HH, 0, 0, 2 * PI); X.fillStyle = col('#1a1a22', 0, 0); X.fill(); X.stroke(); ell(-.05 * hw, top - .02 * HH, .08 * hw, .08 * hw); X.fillStyle = '#f0c030'; X.fill(); X.restore(); return; }
  if (t === 'hood') { X.beginPath(); X.ellipse(0, top + .3 * HH, .6 * hw, .55 * HH, 0, PI * .9, PI * 2.1); X.fillStyle = col('#6a3a2a', 0, 0); X.fill(); X.stroke(); X.restore(); return; }
  if (t === 'party') { X.beginPath(); X.moveTo(-.25 * hw, top + .1 * HH); X.lineTo(.05 * hw, top - .8 * HH); X.lineTo(.3 * hw, top + .1 * HH); X.closePath(); X.fillStyle = col('#e84a8a', 0, 0); X.fill(); X.stroke(); ell(.05 * hw, top - .82 * HH, .07 * hw, .07 * hw); X.fillStyle = '#ffe14d'; X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) { rect(-.18 * hw + i * .08 * hw, top - .1 * HH - i * .25 * HH, (.36 - i * .1) * hw, .06 * HH); X.fillStyle = '#ffe14d'; X.fill(); } X.restore(); return; }
  X.restore(); return _hatN(t, hy, HH, hw, f, lift);
};
const _itemN = item;
item = function (t, hands, h, p) {
  const [l, r] = hands; X.strokeStyle = PLUM; X.lineWidth = 3.2 / S;
  if (t === 'scroll') { const cx = (l[0] + r[0]) / 2 + .05, cy = Math.min(l[1], r[1]) - .18; rect(cx - .3, cy - .32, .6, .5); X.fillStyle = '#f4ead0'; X.fill(); X.stroke();
    for (const yy of [cy - .34, cy + .18]) { ell(cx, yy, .34, .045); X.fillStyle = col('#c8a868', 0, 0); X.fill(); X.stroke(); } for (let i = 0; i < 4; i++) { rect(cx - .22, cy - .22 + i * .09, .44 - (i % 2) * .14, .025); X.fillStyle = '#8a7a66'; X.fill(); } return; }
  if (t === 'flask') { X.save(); X.translate(r[0] + .02, r[1] - .14); ell(0, .02, .13, .13); X.fillStyle = p.liquid || '#7af0c8'; X.fill(); X.stroke(); rect(-.04, -.24, .08, .14); X.fillStyle = '#dfeff5'; X.fill(); X.stroke();
    rect(-.05, -.29, .1, .06); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); X.restore();
    lightPool(r[0], r[1] - .14, p.z, .6, '120,255,200', .35); setLayer(p.z, p.fog ?? 0); return; }
  if (t === 'glass') { X.save(); X.translate(r[0] + .02, r[1] - .12); X.beginPath(); X.moveTo(-.07, -.14); X.lineTo(.07, -.14); X.lineTo(.02, .02); X.lineTo(-.02, .02); X.closePath(); X.fillStyle = 'rgba(255,230,140,.9)'; X.fill(); X.stroke(); rect(-.01, .02, .02, .1); X.fill(); rect(-.05, .11, .1, .02); X.fill(); X.restore(); return; }
  if (t === 'sparkler') { X.beginPath(); X.moveTo(r[0], r[1]); X.lineTo(r[0] + .15, r[1] - .55); X.strokeStyle = '#9aa0aa'; X.lineWidth = .02; X.stroke(); const sx = r[0] + .15, sy = r[1] - .55;
    for (let i = 0; i < 10; i++) { const a = rnd(i + Math.floor(T * 20)) * 2 * PI, rr = .05 + rnd(i * 3 + Math.floor(T * 20)) * .18; X.beginPath(); X.moveTo(sx, sy); X.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); X.strokeStyle = '#ffe48a'; X.lineWidth = .012; X.stroke(); } return; }
  if (t === 'bamboo') { X.save(); X.translate(r[0], r[1]); X.rotate(-.5); rect(-.06, -.55, .12, .8); X.fillStyle = col('#8ab84a', 0, 0); X.fill(); X.stroke();
    for (const yy of [-.3, 0]) { rect(-.07, yy, .14, .04); X.fillStyle = col('#5a8a3a', 0, 0); X.fill(); } X.restore(); return; }
  if (t === 'tube') { X.save(); X.translate(r[0], r[1] - .1); X.rotate(-.2); rect(-.07, -.28, .14, .42); X.fillStyle = col('#d8322e', 0, 0); X.fill(); X.stroke(); rect(-.07, -.2, .14, .06); X.fillStyle = '#f0c030'; X.fill();
    X.beginPath(); X.moveTo(0, -.28); X.quadraticCurveTo(.06, -.38, .02, -.45); X.strokeStyle = '#3a2a22'; X.lineWidth = .015; X.stroke(); X.restore(); return; }
  if (t === 'cup') { X.save(); X.translate(r[0] + .02, r[1] - .1); X.beginPath(); X.moveTo(-.1, -.1); X.lineTo(.1, -.1); X.lineTo(.07, .05); X.lineTo(-.07, .05); X.closePath(); X.fillStyle = col('#e8c040', 0, 0); X.fill(); X.stroke();
    ell(0, -.1, .1, .025); X.fillStyle = '#b8c0d0'; X.fill(); X.restore(); return; }
  if (t === 'clip') { const cx = r[0] + .05, cy = r[1] - .2; rect(cx - .17, cy - .24, .34, .44); X.fillStyle = col('#a8743a', 0, 0); X.fill(); X.stroke(); rect(cx - .13, cy - .19, .26, .34); X.fillStyle = '#ffffff'; X.fill(); for (let i = 0; i < 4; i++) { rect(cx - .1, cy - .14 + i * .07, .2, .02); X.fillStyle = '#8a8496'; X.fill(); } return; }
  return _itemN(t, hands, h, p);
};
// ---------- Figuren ----------
const alchi = (o) => Object.assign({ c: '#5a4a8a', hat: 'dao', must: '#e8e4ea', belt: '#c89a3a', shoe: '#2a2230', seed: 11, h: 1.76, expr: 'grin' }, o);
const lehrling = (o) => Object.assign({ c: '#3a7a6a', hat: 'dao', belt: '#8a5a3a', shoe: '#2a2230', seed: 13, h: 1.62, expr: 'grin' }, o);
const kaiser = (o) => Object.assign({ c: '#e8b830', hat: 'mian', must: '#2a2026', belt: '#b02a3a', shoe: '#6a2a2a', seed: 17, h: 1.82, expr: 'grin' }, o);
const beamter = (o) => Object.assign({ c: '#a8323a', hat: 'futou', belt: '#2a2026', shoe: '#1e1b22', seed: 19, h: 1.76, expr: 'neutral' }, o);
const bauer = (o) => Object.assign({ c: '#3a6a9a', hat: 'straw', belt: '#5a3a22', shoe: '#3a2a1e', seed: 23, h: 1.72, expr: 'grin' }, o);
const ritter = (o) => Object.assign({ c: '#7a5a3a', hat: 'hood', belt: '#4a3420', shoe: '#2a1e18', seed: 29, h: 1.76, expr: 'grin' }, o);
const dame = (o) => Object.assign({ c: '#3a6a5a', hat: 'scarf', belt: null, shoe: '#2a1e18', seed: 31, h: 1.66, expr: 'grin' }, o);
const zoll = (o) => Object.assign({ c: '#3a4a5a', hat: 'cap', belt: '#1e1b22', shoe: '#111', seed: 37, h: 1.78, expr: 'neutral', item: 'clip' }, o);
const polizist = (o) => Object.assign({ c: '#2a3a6a', hat: 'police', belt: '#1a1a22', shoe: '#111', seed: 41, h: 1.82, expr: 'neutral' }, o);
const vater = (o) => Object.assign({ c: '#3a6a9a', hat: 'hair', must: '#3a2620', belt: null, shoe: '#2a1e18', seed: 43, h: 1.8, expr: 'grin' }, o);
const mutter = (o) => Object.assign({ c: '#b04a5a', hat: 'bun', belt: null, shoe: '#3a2228', seed: 47, h: 1.68, expr: 'grin' }, o);
const kind = (o) => Object.assign({ c: '#e0a030', hat: 'beanie', belt: null, shoe: '#2a2230', seed: 53, h: 1.2, kid: true, expr: 'grin' }, o);
function soot(p) { const h = p.h || 1.75, HH = h / 3.5, hw = HH / .94, hy = -3 * HH + .02, f = p.face || 1; setLayer(p.z, 0);
  for (const [dx, dy, r] of [[.12, .05, .07], [-.08, .12, .05], [.22, .15, .04], [0, -.16, .05]]) { ell(p.x + f * dx * hw, (p.y || 0) + hy + dy * HH * 2, r * hw * 1.4, r * HH * 1.6); X.fillStyle = 'rgba(40,30,40,.75)'; X.fill(); }
  for (let i = 0; i < 3; i++) { const u = ((T * .8 + i / 3) % 1); ell(p.x + Math.sin(u * 6 + i) * .1, (p.y || 0) + hy - HH * .6 - u * .7, .06 + u * .12, .05 + u * .1); X.fillStyle = `rgba(90,90,100,${.6 * (1 - u)})`; X.fill(); } }

// ---------- Requisiten ----------
function jar(x, y, z, s, txt, c, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.moveTo(-.28, -.55); X.lineTo(.28, -.55); X.quadraticCurveTo(.48, -.3, .42, .1); X.quadraticCurveTo(.4, .32, 0, .32); X.quadraticCurveTo(-.4, .32, -.42, .1); X.quadraticCurveTo(-.48, -.3, -.28, -.55); X.closePath();
  X.fillStyle = col(c, 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.3, -.66, .6, .12); X.fillStyle = col('#7a4e2e', 0, 0); X.fill(); X.stroke();
  if (txt) { rect(-.38, -.2, .76, .28); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = `800 ${fitSize(txt, .15, .68)}px Poppins`; X.textAlign = 'center'; X.fillStyle = PLUM; X.fillText(txt, 0, -.01); X.textAlign = 'left'; }
  X.restore(); }
function bottle(x, y, z, s, txt, c = '#7af0c8', k = 1, skull = false) { if (k <= 0) return; setLayer(z, 0); lightPool(x, y, z, .9 * s, '120,255,200', .3 * k); setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  ell(0, .1, .42, .42); X.fillStyle = c; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .04; X.stroke(); rect(-.12, -.62, .24, .36); X.fillStyle = '#dff1f5'; X.fill(); X.stroke(); rect(-.15, -.74, .3, .14); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { const u = ((T * .7 + i / 4) % 1); ell(-.15 + rnd(i) * .3, .3 - u * .5, .04, .04); X.fillStyle = `rgba(255,255,255,${.8 * (1 - u)})`; X.fill(); }
  if (txt) { rect(-.34, -.02, .68, .26); X.fillStyle = '#f4ead0'; X.fill(); X.stroke(); X.font = `800 ${fitSize(txt, .15, .6)}px Poppins`; X.textAlign = 'center'; X.fillStyle = skull ? '#b02a3a' : PLUM; X.fillText(txt, 0, .16); X.textAlign = 'left'; }
  X.restore(); }
function flames(x, y, z, s, a = 1) { if (a <= 0) return; setLayer(z, 0);
  for (let i = 0; i < 5; i++) { const fl = Math.sin(T * 13 + i * 2.1) * .08 * s, w = (.42 - i * .06) * s, hh = (1.0 - i * .12) * s * (1 + .15 * Math.sin(T * 9 + i)) * a, ox = (i - 2) * .12 * s;
    X.beginPath(); X.moveTo(x + ox - w / 2, y); X.quadraticCurveTo(x + ox - w * .6, y - hh * .5, x + ox + fl, y - hh); X.quadraticCurveTo(x + ox + w * .6, y - hh * .5, x + ox + w / 2, y); X.closePath();
    X.fillStyle = ['#d8422a', '#e8642a', '#f5a030', '#ffd060', '#fff0a0'][i]; X.fill(); }
  lightPool(x, y - .4 * s, z, 1.8 * s, '255,160,70', .45 * a); }
function smoke(x, y, z, s = 1, a = .7) { setLayer(z, 0); for (let i = 0; i < 6; i++) { const u = ((T * .45 + i / 6) % 1); ell(x + Math.sin(u * 5 + i) * .3 * s, y - u * 2.2 * s, (.2 + u * .5) * s, (.16 + u * .4) * s); X.fillStyle = `rgba(70,64,78,${a * (1 - u)})`; X.fill(); } }
function cauldron(x, z, s = 1, heat = 1, liquid = '#6a5a3a') { setLayer(z, 0);
  for (const dx of [-.45, .45]) { rect(x + dx * s - .04 * s, -.55 * s, .08 * s, .55 * s); X.fillStyle = col('#3a3440', 0, 0); X.fill(); ink(2, PLUM); }
  flames(x, -.05 * s, z, .55 * s, heat); setLayer(z, 0);
  X.beginPath(); X.moveTo(x - .62 * s, -1.05 * s); X.lineTo(x + .62 * s, -1.05 * s); X.quadraticCurveTo(x + .7 * s, -.4 * s, x, -.38 * s); X.quadraticCurveTo(x - .7 * s, -.4 * s, x - .62 * s, -1.05 * s); X.closePath(); fillInk(col('#4a4450', 0, 0), 3, PLUM);
  ell(x, -1.05 * s, .62 * s, .12 * s); fillInk(col(liquid, 0, 0), 2.4, PLUM);
  if (heat > .3) for (let i = 0; i < 4; i++) { const u = ((T * 1.4 + i / 4) % 1); ell(x + (rnd(i) - .5) * .8 * s, -1.08 * s - u * .3 * s, .05 * s * (1 + u), .05 * s * (1 + u)); X.strokeStyle = `rgba(255,255,255,${.8 * (1 - u)})`; X.lineWidth = 2 / S; X.stroke(); }
  rect(x - .7 * s, -1.12 * s, 1.4 * s, .08 * s); X.fillStyle = col('#2e2a36', 0, 0); X.fill(); ink(2, PLUM); }
function shelf(x, y, z, w) { setLayer(z, 0); rect(x - w / 2, y, w, .1); fillInk(col('#6a4a32'), 2, PLUM);
  for (let i = 0; i < Math.floor(w / .45); i++) { const jx = x - w / 2 + .25 + i * .45, hh = .25 + rnd(i * 3 + x) * .2; rect(jx - .12, y - hh, .24, hh); X.fillStyle = col(['#8a5a3a', '#3a6a7a', '#7a3a5a', '#c8a050', '#4a7a4a'][i % 5]); X.fill(); ink(1.6, PLUM); } }
function scrollSheet(x, y, z, s, k, lines) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k); X.rotate(-.03);
  rect(-.9, -.6, 1.8, 1.2); X.fillStyle = '#f2e6c4'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  for (const xx of [-.95, .95]) { rect(xx - .06, -.7, .12, 1.4); X.fillStyle = col('#8a5a3a', 0, 0); X.fill(); X.stroke(); }
  X.textAlign = 'center'; lines.forEach((l, i) => { X.font = `800 ${fitSize(l[0], l[1], 1.6)}px Poppins`; X.fillStyle = l[2] || PLUM; X.fillText(l[0], 0, -.25 + i * .3); }); X.restore(); X.textAlign = 'left'; }
function book(x, y, z, s, k = 1, title = 'BUCH') { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.rotate(-.05); X.scale(s * k, s * k);
  rect(-.5, -.66, 1, 1.32); X.fillStyle = col('#2a4a7a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-.42, -.58, .84, 1.16); X.strokeStyle = '#f0c030'; X.lineWidth = .02; X.stroke();
  X.textAlign = 'center'; X.fillStyle = '#f0c030'; title.split('|').forEach((l, i) => { X.font = `800 ${fitSize(l, i ? .2 : .12, .76)}px Poppins`; X.fillText(l, 0, -.2 + i * .26); });
  X.restore(); X.textAlign = 'left'; }
function powderPile(x, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.beginPath(); X.moveTo(x - .5 * s * k, 0); X.quadraticCurveTo(x, -.5 * s * k, x + .5 * s * k, 0); X.closePath(); fillInk(col('#2a2830', 0, 0), 2.4, PLUM);
  for (let i = 0; i < 6; i++) { const u = ((T * 2 + i / 6) % 1); if (rnd(i + Math.floor(T * 3)) > .5) continue; star(x + (rnd(i * 7) - .5) * .6 * s, -.2 * s - u * .3, z, .04, 1 - u); } }
function bambooStalk(x, z, h, s = 1, c = '#7aa84a') { setLayer(z); rect(x - .09 * s, -h, .18 * s, h); fillInk(col(c), 2, PLUM);
  for (let y = -.8; y > -h; y -= .9) { rect(x - .11 * s, y, .22 * s, .06); X.fillStyle = col('#4a7a3a'); X.fill(); }
  for (let k = 0; k < 3; k++) { const yy = -h + .4 + k * 1.3; if (yy > -.5) continue; X.save(); X.translate(x, yy); X.rotate((k % 2 ? 1 : -1) * .9); ell(.35, 0, .38, .07); X.fillStyle = col('#5a9a3a'); X.fill(); ink(1.4, PLUM); X.restore(); } }
function ghostSpirit(x, y, z, s, a = 1) { if (a <= 0) return; setLayer(z, 0); X.save(); X.globalAlpha = a; X.translate(x, y + Math.sin(T * 4 + x) * .06); X.scale(s, s);
  X.beginPath(); X.moveTo(-.3, 0); X.quadraticCurveTo(-.32, -.6, 0, -.62); X.quadraticCurveTo(.32, -.6, .3, 0); for (let i = 0; i < 4; i++) X.quadraticCurveTo(.3 - i * .15 - .075, .12 * (i % 2 ? -1 : 1) + .05, .3 - (i + 1) * .15, 0); X.closePath();
  X.fillStyle = '#eef0ff'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke(); for (const dx of [-.1, .1]) { ell(dx, -.38, .04, .07); X.fillStyle = PLUM; X.fill(); } ell(0, -.2, .06, .08); X.fill(); X.restore(); }
function crackerString(x, y, z, n, t0, s = 1) { setLayer(z, 0); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + n * .2 * s); X.strokeStyle = '#3a2a22'; X.lineWidth = .02; X.stroke();
  for (let i = 0; i < n; i++) { const tp = t0 + (n - 1 - i) * .14, gone = T > tp; const yy = y + .1 * s + i * .2 * s;
    if (!gone) for (const sg of [-1, 1]) { X.save(); X.translate(x + sg * .12 * s, yy); X.rotate(sg * .5); rect(-.05 * s, -.14 * s, .1 * s, .28 * s); X.fillStyle = col('#d8322e', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = 1.8 / S; X.stroke(); rect(-.05 * s, -.04 * s, .1 * s, .05 * s); X.fillStyle = '#f0c030'; X.fill(); X.restore(); }
    else if (T < tp + .18) { const u = (T - tp) / .18; ell(x, yy, .25 * s * (.5 + u), .25 * s * (.5 + u)); X.fillStyle = `rgba(255,240,170,${1 - u})`; X.fill(); for (let j = 0; j < 6; j++) { const a = j / 6 * 2 * PI + i; X.beginPath(); X.moveTo(x, yy); X.lineTo(x + Math.cos(a) * .4 * s * u, yy + Math.sin(a) * .4 * s * u); X.strokeStyle = `rgba(255,200,80,${1 - u})`; X.lineWidth = .03; X.stroke(); } }
    else if (T < tp + 1.2 && rnd(i) > .4) { const u = (T - tp - .18); rect(x + (rnd(i * 3) - .5) * .8 + u * .2, yy + u * u * 1.5, .06, .04); X.fillStyle = '#d8322e'; X.fill(); } }
  if (T > t0 - .2) { const fy = y + n * .2 * s - clamp((T - t0 + .2) / ((n) * .14), 0, 1) * n * .2 * s; for (let j = 0; j < 5; j++) { const a = rnd(j + Math.floor(T * 25)) * 2 * PI; X.beginPath(); X.moveTo(x, fy); X.lineTo(x + Math.cos(a) * .12, fy + Math.sin(a) * .12); X.strokeStyle = '#ffe48a'; X.lineWidth = .015; X.stroke(); } } }
function banSign(x, y, z, s, k = 1) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  rect(-.05, 0, .1, 1.6); X.fillStyle = col('#8a8f9a', 0, 0); X.fill(); X.strokeStyle = PLUM; X.lineWidth = .03; X.stroke();
  ell(0, -.1, .6, .6); X.fillStyle = '#ffffff'; X.fill(); X.lineWidth = .12; X.strokeStyle = '#d02a2a'; X.stroke();
  X.save(); X.rotate(-.6); rect(-.06, -.38, .12, .5); X.fillStyle = '#2f6fd0'; X.fill(); X.beginPath(); X.moveTo(-.1, -.38); X.lineTo(0, -.52); X.lineTo(.1, -.38); X.closePath(); X.fillStyle = '#d8322e'; X.fill(); X.beginPath(); X.moveTo(0, .12); X.lineTo(0, .5); X.strokeStyle = '#7a5a3a'; X.lineWidth = .03; X.stroke(); X.restore();
  X.beginPath(); X.moveTo(-.42, -.52); X.lineTo(.42, .32); X.strokeStyle = '#d02a2a'; X.lineWidth = .12; X.stroke(); X.restore(); }
function crate(x, z, s, txt, c = '#b8844a') { setLayer(z); rect(x - .6 * s, -1.1 * s, 1.2 * s, 1.1 * s); fillInk(col(c), 2.4, PLUM);
  X.beginPath(); X.moveTo(x - .6 * s, -1.1 * s); X.lineTo(x + .6 * s, 0); X.moveTo(x + .6 * s, -1.1 * s); X.lineTo(x - .6 * s, 0); X.strokeStyle = col('#8a5a2a'); lw(2); X.stroke();
  if (txt) { rect(x - .45 * s, -.75 * s, .9 * s, .36 * s); X.fillStyle = col('#f4ead0'); X.fill(); ink(1.6, PLUM); X.font = `800 ${fitSize(txt, .18 * s, .8 * s)}px Poppins`; X.textAlign = 'center'; X.fillStyle = col('#c8282e'); X.fillText(txt, x, -.51 * s); X.textAlign = 'left'; } }
function bar98(x, y, z, s, k) { if (k <= 0) return; setLayer(z, 0); X.save(); X.translate(x, y); X.scale(s, s);
  rect(-1, -.25, 2, .5); X.fillStyle = '#fbf7ee'; X.fill(); X.strokeStyle = PLUM; X.lineWidth = .035; X.stroke();
  rect(-1, -.25, 2 * .98 * k, .5); X.fillStyle = '#d8322e'; X.fill(); X.stroke(); X.font = '800 .3px Poppins'; X.textAlign = 'center'; X.fillStyle = '#ffffff'; X.fillText(Math.round(98 * k) + ' %', -.1, .1); X.restore(); X.textAlign = 'left'; }

function embers(x, y, z, t0, s = 1) { const d = T - t0; if (d < 0 || d > 1.6) return; setLayer(z, 0);
  for (let i = 0; i < 26; i++) { const a = -PI * rnd(i * 5), v = (1.2 + rnd(i * 3) * 2.2) * s, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 2.2 * d * d;
    ell(px, py, .035 * s, .035 * s); X.fillStyle = `rgba(255,${180 + (i % 3) * 25},80,${1 - d / 1.6})`; X.fill(); } }
// ---------- Welt ----------
function pagoda(x, z, s, c = '#b8323a') { setLayer(z); const lv = 4;
  for (let i = 0; i < lv; i++) { const w = (3.2 - i * .55) * s, y0 = -i * 1.5 * s, hh = 1.1 * s; rect(x - w / 2 * .7, y0 - hh, w * .7, hh); fillInk(col(c), 2, PLUM);
    X.beginPath(); X.moveTo(x - w / 2 - .3 * s, y0 - hh + .1 * s); X.quadraticCurveTo(x - w / 4, y0 - hh - .1 * s, x, y0 - hh - .5 * s); X.quadraticCurveTo(x + w / 4, y0 - hh - .1 * s, x + w / 2 + .3 * s, y0 - hh + .1 * s); X.closePath(); fillInk(col('#3a3a4a'), 2, PLUM); }
  rect(x - .05 * s, -lv * 1.5 * s - 1 * s, .1 * s, 1 * s); X.fillStyle = col('#c89a3a'); X.fill(); }
function hall(x, z, s) { setLayer(z); const w = 12 * s, h = 4 * s;
  rect(x - w / 2 - .4 * s, -.5 * s, w + .8 * s, .5 * s); fillInk(col('#d8ccb0'), 2.4, PLUM);
  for (let i = 0; i < 7; i++) { const cx = x - w / 2 + .5 * s + i * (w - 1 * s) / 6; rect(cx - .2 * s, -.5 * s - h, .4 * s, h); fillInk(col('#c0282e'), 2.2, PLUM); }
  rect(x - w / 2, -.5 * s - h - .6 * s, w, .6 * s); fillInk(col('#2f6a5a'), 2.2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - 1.5 * s, -.5 * s - h - .3 * s); X.quadraticCurveTo(x - w / 3, -h - 1.4 * s, x - w / 2.6, -h - 2.6 * s); X.lineTo(x + w / 2.6, -h - 2.6 * s); X.quadraticCurveTo(x + w / 3, -h - 1.4 * s, x + w / 2 + 1.5 * s, -.5 * s - h - .3 * s); X.closePath(); fillInk(col('#e0a830'), 2.6, PLUM);
  for (let i = 0; i < 14; i++) { const xx = x - w / 2.2 + i * w / 15; X.beginPath(); X.moveTo(xx, -h - 2.4 * s); X.lineTo(xx - .1 * s, -h - .9 * s); X.strokeStyle = col('#b8842a'); lw(1.6); X.stroke(); }
  for (const sg of [-1, 1]) { lantern(x + sg * w * .3, -h + .4 * s, z, .5 * s); } }
function lantern(x, y, z, s) { setLayer(z); X.beginPath(); X.moveTo(x, y - .5 * s); X.lineTo(x, y - .3 * s); X.strokeStyle = PLUM; lw(2); X.stroke(); ell(x, y, .32 * s, .4 * s); fillInk(col('#e8322e', 0, 0), 2, PLUM);
  rect(x - .2 * s, y - .44 * s, .4 * s, .08 * s); X.fillStyle = col('#f0c030', 0, 0); X.fill(); rect(x - .2 * s, y + .36 * s, .4 * s, .08 * s); X.fill(); if (NIGHT > .3 || GOLD > .3) lightPool(x, y, z, 1.6 * s, '255,140,70', .4); }
function hut(x, z, s, burn = 0) { setLayer(z); const w = 3.4 * s, h = 2.2 * s; rect(x - w / 2, -h, w, h); fillInk(col(burn > .5 ? '#7a5a42' : '#c8a878'), 2.4, PLUM);
  rect(x - .35 * s, -1.3 * s, .7 * s, 1.3 * s); fillInk(col('#5a3a22'), 2, PLUM); rect(x + .7 * s, -1.6 * s, .6 * s, .5 * s); X.fillStyle = burn ? '#ffb040' : col('#3a3456'); X.fill(); ink(2, PLUM);
  X.beginPath(); X.moveTo(x - w / 2 - .6 * s, -h + .2 * s); X.quadraticCurveTo(x - w / 4, -h - .2 * s, x, -h - 1.4 * s); X.quadraticCurveTo(x + w / 4, -h - .2 * s, x + w / 2 + .6 * s, -h + .2 * s); X.closePath(); fillInk(col('#8a6a3a'), 2.4, PLUM);
  if (burn > 0) { flames(x - .8 * s, -h + .1 * s, z - .01, 1.3 * s * burn, 1); flames(x + .9 * s, -h - .3 * s, z - .01, 1.1 * s * burn, 1); smoke(x, -h - 1.2 * s, z, 1.6 * s, .6); } }
function castle(x, z, s) { setLayer(z); const c = '#8a8aa0';
  rect(x - 5 * s, -5 * s, 10 * s, 5 * s); fillInk(col(c), 2.4, PLUM);
  for (const tx of [-5.5, 5.5]) { rect(x + tx * s - 1.2 * s, -8 * s, 2.4 * s, 8 * s); fillInk(col('#7a7a92'), 2.4, PLUM); X.beginPath(); X.moveTo(x + tx * s - 1.5 * s, -8 * s); X.lineTo(x + tx * s, -10.5 * s); X.lineTo(x + tx * s + 1.5 * s, -8 * s); X.closePath(); fillInk(col('#5a4a7a'), 2.4, PLUM);
    rect(x + tx * s - .3 * s, -6.5 * s, .6 * s, 1 * s); X.fillStyle = NIGHT > .3 ? '#ffd27a' : col('#3a3456'); X.fill(); }
  for (let i = 0; i < 8; i++) { rect(x - 5 * s + i * 1.3 * s, -5.6 * s, .7 * s, .6 * s); fillInk(col(c), 2, PLUM); }
  X.beginPath(); X.moveTo(x - 1.2 * s, 0); X.lineTo(x - 1.2 * s, -2.2 * s); X.quadraticCurveTo(x, -3.4 * s, x + 1.2 * s, -2.2 * s); X.lineTo(x + 1.2 * s, 0); X.closePath(); fillInk(col('#4a3a2a'), 2.4, PLUM); }
function ship(x, z, s) { setLayer(z); X.beginPath(); X.moveTo(x - 14 * s, -3 * s); X.lineTo(x + 14 * s, -3 * s); X.lineTo(x + 12 * s, 0); X.lineTo(x - 12.5 * s, 0); X.closePath(); fillInk(col('#3a4a6a'), 2.6, PLUM);
  rect(x - 14 * s, -3 * s, 28 * s, .6 * s); X.fillStyle = col('#c8322e'); X.fill();
  const cc = ['#d8742a', '#3a8a6a', '#c8322e', '#2f6fd0', '#e0b030'];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { rect(x - 11 * s + i * 2.3 * s, -3 * s - (j + 1) * 1.1 * s, 2.2 * s, 1.1 * s); fillInk(col(cc[(i + j * 2) % 5]), 2, PLUM); }
  rect(x + 9 * s, -8 * s, 3 * s, 2.8 * s); fillInk(col('#f0f0f0'), 2.4, PLUM); }
