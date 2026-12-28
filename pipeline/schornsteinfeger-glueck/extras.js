// aus silvesterkugel-zeitball
function confetti(t0, n = 90) { if (T < t0) return; X.setTransform(1, 0, 0, 1, 0, 0); const cs = ['#ff4a6a', '#ffd23a', '#3ac8ff', '#7aff8a', '#ffffff', '#c87aff'];
  for (let i = 0; i < n; i++) { const d = T - t0 - rnd(i * 3) * 1.5; if (d < 0) continue; const x = (rnd(i) * W + Math.sin(d * 2 + i) * 40) % W, y = -40 + d * (160 + rnd(i * 5) * 140);
    if (y > H) continue; X.save(); X.translate(x, y); X.rotate(d * 4 + i); X.fillStyle = cs[i % 6]; X.fillRect(-9, -5, 18, 10); X.restore(); } }
function stoneRoom(o = {}) { X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#3a2a32'); X.fillRect(0, 0, W, H);
  setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col(o.wall || '#a8987a'); X.fill();
  for (let r = 0; r < 26; r++) for (let i = 0; i < 40; i++) { const bx = -40 + i * 2 + (r % 2) * 1, by = -r * .6; X.beginPath(); X.rect(bx, by - .6, 2, .6); X.strokeStyle = col(o.wall2 || '#8a7a60'); lw(2); X.stroke(); }
  if (o.win !== false) windowAt(o.wx ?? 2.4, -1.6, 8, 1.4, 1.9, o.sky || (NIGHT > .4 ? '#1a2250' : '#bcd3ea'));
  floorBoards(o.floor || '#6a4630', o.floor2 || '#523522'); }
