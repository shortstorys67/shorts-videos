// ===== Welten aus weihnachten-25-dezember =====
function studyWorld(o = {}) {
X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = col('#2e2430'); X.fillRect(0, 0, W, H); setLayer(8, 0); rect(-40, -16, 80, 16); X.fillStyle = col('#8a6a4e'); X.fill();
    X.beginPath(); for (let x = -40; x < 40; x += 1.1) { X.moveTo(x, -16); X.lineTo(x, 0); } X.strokeStyle = col('#7a5a40'); lw(4); X.stroke();
    for (const sy of [-3.4, -2.5, -1.6]) { setLayer(8, 0); rect(-5, sy, 10, .1); fillInk(col('#5a3a22'), 2, PLUM); for (let i = 0; i < 12; i++) { const xx = -4.6 + i * .8; ell(xx, sy - .13, .32, .12); X.fillStyle = col('#f2e6c4'); X.fill(); ink(1.6, PLUM); ell(xx - .32, sy - .13, .06, .12); X.fillStyle = col('#c8a868'); X.fill(); } }
    floorBoards('#5a3e2a', '#4a3020'); }
function romeWorld(o = {}) {
sky(); ridge(1800, '#b89a7a', -60, 60, .0026, 5.3, .3); lawn(600, '#d8c08a'); setLayer(120);
    for (let i = 0; i < 3; i++) { const x = -40 + i * 40; for (let c = 0; c < 6; c++) { rect(x - 13 + c * 5, -16, 2, 16); fillInk(col('#efe6d2'), 2.2, PLUM); } X.beginPath(); X.moveTo(x - 15, -16); X.lineTo(x, -23); X.lineTo(x + 15, -16); X.closePath(); fillInk(col('#e4d8bc'), 2.4, PLUM); rect(x - 15, -17, 30, 1.2); fillInk(col('#d8cab0'), 2, PLUM); }
    if (o.sun) { setLayer(120); const r = 5; ell(0, -20.2, r * .8, r * .8); X.fillStyle = col('#ffd84a', 0, 0); X.fill(); ink(2.4, PLUM); }
    lawn(60, '#e2cc98'); for (const [x, s] of [[-14, 3], [16, 3.4]]) { setLayer(40); rect(x - .2, -s * 3, .4, s * 3); X.fillStyle = col('#5a3a22'); X.fill(); ell(x, -s * 3.4, s * .6, s * 1.3); fillInk(col('#3a6a3a'), 2.2, PLUM); }
    lawn(14, '#d6bc86', -60, 60); setLayer(-.5, 0); for (let i = 0; i < 12; i++) { rect(-5 + i * .9, -.02, .85, .05); X.fillStyle = col('#c4a874'); X.fill(); } }
