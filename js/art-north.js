/* הזהבית – היער, המנסרה, החווה וטחנת הרוח */
var NORTH = (function () {
  var A = ART, f1 = A.f1;
  var MILL = { x: 1862, y: 204, h: 112, bw: 58, tw: 36 };

  // עשן נוטה מזרחה (הרוח ממערב)
  function smoke(x, y, s, id) {
    var o = '<g class="smoke"' + (id ? ' id="' + id + '"' : '') + '>';
    for (var i = 0; i < 7; i++) {
      var t = i / 6;
      o += '<circle cx="' + f1(x + t * 70 * s + t * t * 30 * s) + '" cy="' + f1(y - t * 40 * s) + '" r="' + f1((3 + t * 9) * s) + '" fill="#e8e6e2" opacity="' + f1(.75 - t * .6) + '" filter="url(#soft2)" style="animation-delay:' + f1(-i * .35) + 's"/>';
    }
    return o + '</g>';
  }

  function stream() {
    var p = [[1590, 250], [1610, 300], [1650, 350], [1668, 410], [1676, 452]], p2 = [[1690, 490], [1700, 520], [1726, 552], [1760, 566]];
    var o = '';
    [p, p2].forEach(function (q) { o += '<path d="' + A.smooth(q) + '" stroke="#7a6a48" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + A.smooth(q) + '" stroke="#3f8a92" stroke-width="13" fill="none" stroke-linecap="round"/><path d="' + A.smooth(q) + '" stroke="url(#pWater)" stroke-width="13" fill="none"/><path d="' + A.smooth(q) + '" stroke="#bfe3da" stroke-width="2" fill="none" opacity=".5" stroke-dasharray="6 9"/>'; });
    o += '<ellipse cx="1770" cy="570" rx="30" ry="14" fill="#3f8a92" stroke="#7a6a48" stroke-width="4"/>' + LAKE.reeds(1790, 572, 10, 77);
    return o;
  }

  function cabin(x, y) {
    var o = '';
    o += A.house(x, y, 62, 34, { wall: 'url(#pPlanks)', roof: 'url(#pTilesG)', roofH: 22, side: 14, chimney: true, chx: .2 });
    o += A.door(x + 24, y, 12, 22, '#4a2e18') + A.window_(x + 6, y - 26, 12, 10, 'rect') + A.window_(x + 44, y - 26, 12, 10, 'rect');
    // מדורה ועשן
    o += '<g transform="translate(' + (x + 100) + ' ' + (y + 6) + ')"><circle r="12" fill="#5a5048"/>';
    for (var k = 0; k < 7; k++) { var t = k / 7 * 6.28; o += '<ellipse cx="' + f1(Math.cos(t) * 11) + '" cy="' + f1(Math.sin(t) * 8) + '" rx="4" ry="3" fill="#8a8478"/>'; }
    o += '<path d="M-7 2l14 -4M-7 -4l14 4" stroke="#5a3a22" stroke-width="3"/><path d="M-5 0q2 -12 5 -14q1 6 5 2q0 8 -5 12z" fill="#f0a020"/><path d="M-2 0q1 -7 3 -8q1 4 3 1q0 5 -3 7z" fill="#ffe070"/></g>';
    o += smoke(x + 102, y - 8, 1.1);
    o += smoke(x + 16, y - 74, .8);
    // גדם וגרזן, ערימת עצים
    o += '<ellipse cx="' + (x + 76) + '" cy="' + (y + 22) + '" rx="9" ry="5" fill="#c49a5a" stroke="#6a4424" stroke-width="1.6"/><path d="M' + (x + 76) + ' ' + (y + 20) + 'l6 -12" stroke="#7a5a3a" stroke-width="2"/><path d="M' + (x + 80) + ' ' + (y + 10) + 'l6 -2l-1 6z" fill="#8a9299"/>';
    return o;
  }
  function logPile(x, y) {
    var o = A.gshadow(x + 30, y + 4, 44, 8, .3);
    var rows = [[0, 0, 6], [6, -10, 5], [12, -20, 4]];
    rows.forEach(function (r) {
      for (var i = 0; i < r[2]; i++) {
        var cx = x + r[0] + i * 12, cy = y + r[1];
        o += '<rect x="' + (cx - 34) + '" y="' + (cy - 6) + '" width="34" height="12" fill="#6a4424"/><rect x="' + (cx - 34) + '" y="' + (cy - 6) + '" width="34" height="4" fill="#8a5a30"/>';
        o += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#d9b07a" stroke="#6a4424" stroke-width="1.2"/><circle cx="' + cx + '" cy="' + cy + '" r="3.6" fill="none" stroke="#a87a48" stroke-width=".7"/><circle cx="' + cx + '" cy="' + cy + '" r="1.6" fill="none" stroke="#a87a48" stroke-width=".6"/>';
      }
    });
    return o;
  }
  function sawmill(x, y) {
    var o = '';
    o += A.house(x, y, 96, 48, { wall: 'url(#pPlanks)', roof: 'url(#pTilesG)', roofH: 30, side: 22, chimney: false });
    o += '<rect x="' + (x + 30) + '" y="' + (y - 34) + '" width="36" height="34" fill="#2a2016"/><circle cx="' + (x + 48) + '" cy="' + (y - 16) + '" r="11" fill="#c9ced2" stroke="#5a5f66" stroke-width="1.2"/>';
    for (var k = 0; k < 16; k++) { var t = k / 16 * 6.28; o += '<path d="M' + f1(x + 48 + Math.cos(t) * 11) + ' ' + f1(y - 16 + Math.sin(t) * 11) + 'l' + f1(Math.cos(t + .4) * 3) + ' ' + f1(Math.sin(t + .4) * 3) + '" stroke="#8a9299" stroke-width="1.2"/>'; }
    o += A.window_(x + 8, y - 36, 14, 12, 'rect') + A.window_(x + 74, y - 36, 14, 12, 'rect');
    // גלגל מים מסתובב בצד המערבי
    var wx = x - 12, wy = y - 22;
    o += '<g class="wheel" style="transform-origin:' + wx + 'px ' + wy + 'px"><circle cx="' + wx + '" cy="' + wy + '" r="24" fill="none" stroke="#5a3a22" stroke-width="3"/><circle cx="' + wx + '" cy="' + wy + '" r="16" fill="none" stroke="#6a4424" stroke-width="1.5"/>';
    for (var j = 0; j < 12; j++) { var a = j / 12 * 6.28; o += '<path d="M' + wx + ' ' + wy + 'L' + f1(wx + Math.cos(a) * 24) + ' ' + f1(wy + Math.sin(a) * 24) + '" stroke="#6a4424" stroke-width="1.6"/><rect x="' + f1(wx + Math.cos(a) * 24 - 3) + '" y="' + f1(wy + Math.sin(a) * 24 - 3) + '" width="6" height="6" fill="#7a5030" transform="rotate(' + f1(a * 57.3) + ' ' + f1(wx + Math.cos(a) * 24) + ' ' + f1(wy + Math.sin(a) * 24) + ')"/>'; }
    o += '<circle cx="' + wx + '" cy="' + wy + '" r="4" fill="#3a2414"/></g>';
    o += '<path d="M' + (wx - 4) + ' ' + (wy + 24) + 'q10 6 20 2" stroke="#e8f6f0" stroke-width="2" fill="none" opacity=".7"/>';
    o += logPile(x + 130, y + 8);
    return o;
  }
  function deer(x, y, s) {
    var o = A.gshadow(x + 6, y + 1, 12 * s, 3 * s, .3);
    o += '<path d="M' + f1(x - 9 * s) + ' ' + f1(y) + 'v' + f1(-10 * s) + 'M' + f1(x - 5 * s) + ' ' + f1(y) + 'v' + f1(-10 * s) + 'M' + f1(x + 6 * s) + ' ' + f1(y) + 'v' + f1(-10 * s) + 'M' + f1(x + 9 * s) + ' ' + f1(y) + 'v' + f1(-10 * s) + '" stroke="#6a4424" stroke-width="' + f1(1.6 * s) + '"/>';
    o += '<ellipse cx="' + x + '" cy="' + f1(y - 13 * s) + '" rx="' + f1(12 * s) + '" ry="' + f1(5.5 * s) + '" fill="#a8703a"/><path d="M' + f1(x + 9 * s) + ' ' + f1(y - 15 * s) + 'l' + f1(4 * s) + ' ' + f1(-9 * s) + '" stroke="#a8703a" stroke-width="' + f1(4 * s) + '"/><ellipse cx="' + f1(x + 15 * s) + '" cy="' + f1(y - 25 * s) + '" rx="' + f1(4 * s) + '" ry="' + f1(2.6 * s) + '" fill="#a8703a"/>';
    o += '<path d="M' + f1(x + 13 * s) + ' ' + f1(y - 27 * s) + 'l-2 -7l-3 -2M' + f1(x + 12 * s) + ' ' + f1(y - 31 * s) + 'l3 -3M' + f1(x + 16 * s) + ' ' + f1(y - 27 * s) + 'l2 -7l3 -2" stroke="#5a3a22" stroke-width="' + f1(1.1 * s) + '" fill="none"/>';
    o += '<circle cx="' + f1(x - 3 * s) + '" cy="' + f1(y - 14 * s) + '" r="' + f1(1 * s) + '" fill="#f4e6cc"/><circle cx="' + f1(x + 2 * s) + '" cy="' + f1(y - 12 * s) + '" r="' + f1(1 * s) + '" fill="#f4e6cc"/>';
    return o;
  }
  function forest() {
    var o = '', r = A.rng(303), list = [];
    function ok(x, y) {
      if (y > 446 && y < 500) return false; // מסילה
      if (Math.hypot(x - 1250, y - 300) < 90) return false; // בקתה
      if (Math.hypot(x - 1062, y - 330) < 60) return false;
      if (x > 1580 && x < 1880 && y > 330 && y < 600) return false; // מנסרה ונחל
      if (MOUNT.inside([x, y])) return false;
      return true;
    }
    for (var i = 0; i < 170; i++) {
      var x = 1090 + r() * 1120, y = 60 + r() * 560;
      if (x > 1480 && y < 300 && !(x > 2100)) continue; // שדה החיטה
      if (x > 1440 && y > 500) continue;
      if (x > 1500 && x < 2140 && y > 260 && y < 300) continue;
      if (x > 1300 && y > 500) continue;
      if (!ok(x, y)) continue;
      list.push([x, y, r()]);
    }
    list.sort(function (a, b) { return a[1] - b[1]; });
    list.forEach(function (t, k) {
      if (t[2] < .45) o += A.pine(t[0], t[1], .55 + t[2] * .4, 900 + k);
      else if (t[2] < .85) o += A.oak(t[0], t[1], .55 + (t[2] - .45) * .6, 900 + k);
      else o += A.birch(t[0], t[1], .7, 900 + k);
    });
    return o;
  }

  // ---------- החווה ----------
  function fields() {
    var o = '';
    // שדה חיטה סביב הטחנה (נוטה מזרחה)
    var f1p = [[1480, 40], [2260, 40], [2280, 200], [2140, 230], [2010, 210], [1860, 228], [1720, 250], [1560, 300], [1480, 240]];
    o += '<path d="' + A.smooth(f1p, true) + '" fill="url(#pField)" stroke="#8a7a3a" stroke-width="3"/>';
    o += '<path d="' + A.smooth(f1p, true) + '" fill="#f0d070" opacity=".15"/>';
    for (var i = 0; i < 8; i++) o += '<path d="M' + (1500 + i * 95) + ' 46q30 80 10 200" stroke="#a8883a" stroke-width="1.4" fill="none" opacity=".35"/>';
    // שדות נוספים מזרחה
    o += '<path d="M2380 60h560v170h-560z" fill="url(#pField)" opacity=".9"/><path d="M2380 60h560v170h-560z" fill="#7a9a3a" opacity=".45"/>';
    for (var j = 0; j < 9; j++) o += '<path d="M2380 ' + (70 + j * 18) + 'h560" stroke="#5a6a2a" stroke-width="2" opacity=".35"/>';
    o += '<path d="M2560 250h380v200h-380z" fill="url(#pMeadow)"/><path d="M2560 250h380v200h-380z" fill="none" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="2 8"/>';
    // גדר המכלאה
    var fence = '';
    for (var x = 2560; x <= 2940; x += 20) fence += 'M' + x + ' 452v-14';
    o += '<path d="' + fence + 'M2560 444H2940M2560 448H2940" stroke="#7a5a3a" stroke-width="2"/>';
    return o;
  }
  function barn(x, y) {
    var o = A.house(x, y, 120, 64, { wall: 'url(#pVPlanks)', roof: 'url(#pTilesG)', roofH: 44, side: 30, chimney: false });
    o += '<path d="M' + x + ' ' + (y - 64) + 'h120v64h-120z" fill="#a8302a" opacity=".55"/>';
    o += '<rect x="' + (x + 38) + '" y="' + (y - 46) + '" width="44" height="46" fill="#5a2a1a"/><path d="M' + (x + 38) + ' ' + (y - 46) + 'l44 46M' + (x + 82) + ' ' + (y - 46) + 'l-44 46" stroke="#f0e6d2" stroke-width="2.4"/><rect x="' + (x + 38) + '" y="' + (y - 46) + '" width="44" height="46" fill="none" stroke="#f0e6d2" stroke-width="2.4"/>';
    o += '<path d="M' + (x + 50) + ' ' + (y - 74) + 'h20v14h-20z" fill="#2a1a10" stroke="#f0e6d2" stroke-width="1.6"/>';
    // שבשבת עם תרנגול
    var vx = x + 60 + 15 * .4 + 6, vy = y - 64 - 15 - 44;
    o += weathervane(vx, vy);
    // ערמות חציר
    o += '<ellipse cx="' + (x + 150) + '" cy="' + (y + 4) + '" rx="22" ry="7" fill="#142208" opacity=".25"/><path d="M' + (x + 132) + ' ' + y + 'q0 -26 18 -28q18 2 18 28z" fill="#d8b04a"/><path d="M' + (x + 136) + ' ' + (y - 8) + 'q14 -4 28 0" stroke="#a8883a" stroke-width="1.2" fill="none"/>';
    return o;
  }
  function weathervane(x, y) {
    var o = '<g id="vane"><path d="M' + x + ' ' + (y + 16) + 'V' + (y - 30) + '" stroke="#2a2a2e" stroke-width="2"/>';
    // צלב כיוונים: צ למעלה, ד למטה, מז ימינה, מע שמאלה
    o += '<path d="M' + (x - 16) + ' ' + (y + 4) + 'H' + (x + 16) + 'M' + x + ' ' + (y - 6) + 'V' + (y + 14) + '" stroke="#2a2a2e" stroke-width="1.4"/>';
    o += A.txt(x, y - 8, 'צ', 7, { fill: '#1a1a1e', weight: 800 }) + A.txt(x, y + 21, 'ד', 7, { fill: '#1a1a1e', weight: 800 }) + A.txt(x + 23, y + 6.5, 'מז', 6.5, { fill: '#1a1a1e', weight: 800 }) + A.txt(x - 24, y + 6.5, 'מע', 6.5, { fill: '#1a1a1e', weight: 800 });
    // חץ מצביע מערבה (אל הרוח), נוצות במזרח
    o += '<path d="M' + (x - 20) + ' ' + (y - 22) + 'l6 -4v8z" fill="#2a2a2e"/><path d="M' + (x - 16) + ' ' + (y - 22) + 'H' + (x + 14) + '" stroke="#2a2a2e" stroke-width="1.8"/><path d="M' + (x + 10) + ' ' + (y - 22) + 'l8 -6h-4l-6 6l6 6h4z" fill="#2a2a2e"/>';
    // תרנגול פונה מערבה
    o += '<path d="M' + (x - 8) + ' ' + (y - 30) + 'q-4 -6 0 -10q2 -2 4 0l1 -2q2 2 0 4q5 2 6 8q6 -6 8 -2q-2 6 -8 8h-10z" fill="#2a2a2e"/><path d="M' + (x - 10) + ' ' + (y - 38) + 'l-3 1l3 1" fill="#2a2a2e"/>';
    return o + '</g>';
  }
  function cow(x, y, s, flip) {
    var o = A.gshadow(x + 6, y + 1, 14 * s, 3 * s, .3), k = flip ? -1 : 1;
    o += '<g transform="translate(' + x + ' ' + y + ') scale(' + (k * s) + ' ' + s + ')">';
    o += '<path d="M-10 0v-8M-6 0v-8M6 0v-8M10 0v-8" stroke="#3a3a3a" stroke-width="1.8"/><ellipse cx="0" cy="-12" rx="13" ry="6.5" fill="#f4f0e8"/><path d="M-6 -16q4 4 0 8q-6 -2 -6 -5zM4 -12q4 -4 7 -1q-1 5 -5 5z" fill="#2a2a2a"/>';
    o += '<ellipse cx="14" cy="-15" rx="5" ry="4" fill="#f4f0e8"/><ellipse cx="17" cy="-13" rx="2.6" ry="2" fill="#e8a8a0"/><path d="M12 -19l-2 -3M15 -19l1 -3" stroke="#d8c8a8" stroke-width="1.2"/><path d="M-13 -13q-3 4 -2 9" stroke="#3a3a3a" stroke-width="1" fill="none"/>';
    return o + '</g>';
  }
  function sheep(x, y, s) {
    var o = A.gshadow(x + 4, y + 1, 9 * s, 2.5 * s, .3);
    o += '<path d="M' + f1(x - 5 * s) + ' ' + y + 'v' + f1(-5 * s) + 'M' + f1(x + 5 * s) + ' ' + y + 'v' + f1(-5 * s) + '" stroke="#2a2a2a" stroke-width="' + f1(1.4 * s) + '"/>';
    for (var i = 0; i < 6; i++) o += '<circle cx="' + f1(x - 6 * s + i * 2.4 * s) + '" cy="' + f1(y - 9 * s - (i % 2) * 2 * s) + '" r="' + f1(3.6 * s) + '" fill="#f6f2ea"/>';
    o += '<ellipse cx="' + f1(x + 9 * s) + '" cy="' + f1(y - 10 * s) + '" rx="' + f1(3 * s) + '" ry="' + f1(2.4 * s) + '" fill="#2a2a2a"/>';
    return o;
  }
  function scarecrow(x, y) {
    var o = '<path d="M' + x + ' ' + y + 'V' + (y - 40) + 'M' + (x - 16) + ' ' + (y - 30) + 'H' + (x + 16) + '" stroke="#6a4424" stroke-width="2.4"/>';
    o += '<path d="M' + (x - 9) + ' ' + (y - 34) + 'h18l-2 16h-14z" fill="#3a5a8a"/><circle cx="' + x + '" cy="' + (y - 40) + '" r="6" fill="#e8d098"/><path d="M' + (x - 10) + ' ' + (y - 44) + 'h20l-4 -2h-12l-2 -6h8l-2 6" fill="#7a5a2a"/>';
    o += '<path d="M' + (x - 16) + ' ' + (y - 30) + 'l8 6M' + (x + 16) + ' ' + (y - 30) + 'l6 4" stroke="#d8b04a" stroke-width="2"/>';
    return o;
  }
  function tractor(x, y) {
    var o = A.gshadow(x + 14, y + 2, 26, 6, .3);
    o += '<circle cx="' + (x - 10) + '" cy="' + (y - 10) + '" r="11" fill="#2a2a2a"/><circle cx="' + (x - 10) + '" cy="' + (y - 10) + '" r="5" fill="#c0302a"/><circle cx="' + (x + 18) + '" cy="' + (y - 6) + '" r="6" fill="#2a2a2a"/><circle cx="' + (x + 18) + '" cy="' + (y - 6) + '" r="2.6" fill="#c0302a"/>';
    o += '<path d="M' + (x - 16) + ' ' + (y - 14) + 'h40v-10h-14v-14h-22z" fill="#2f7a3a"/><rect x="' + (x - 16) + '" y="' + (y - 40) + '" width="20" height="16" fill="#cfe3ef" stroke="#2f7a3a" stroke-width="2.4"/><path d="M' + (x + 16) + ' ' + (y - 24) + 'v-10" stroke="#3a3a3a" stroke-width="2.4"/>';
    return o;
  }
  function kiteKid(x, y) {
    var o = A.person(x, y, 1, '#e8a02a', { legs: '#3a4a6a', hair: '#6a3a1a' });
    var kx = x + 120, ky = y - 150;
    o += '<path d="M' + (x + 4) + ' ' + (y - 20) + 'Q' + (x + 70) + ' ' + (y - 40) + ' ' + kx + ' ' + (ky + 14) + '" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/>';
    o += '<g class="kite"><path d="M' + kx + ' ' + ky + 'l12 14l-12 18l-12 -18z" fill="#c0302a"/><path d="M' + kx + ' ' + ky + 'v32M' + (kx - 12) + ' ' + (ky + 14) + 'h24" stroke="#f0e0a0" stroke-width="1"/><path d="M' + kx + ' ' + (ky + 32) + 'q10 6 6 14q10 4 12 14" stroke="#f0c441" stroke-width="1.2" fill="none"/></g>';
    return o;
  }

  // ---------- טחנת הרוח ----------
  function millTower() {
    var m = MILL, o = '', x = m.x, y = m.y, h = m.h;
    o += '<ellipse cx="' + (x + 36) + '" cy="' + (y + 4) + '" rx="50" ry="12" fill="#142208" opacity=".3" filter="url(#soft2)"/>';
    var body = 'M' + (x - m.bw / 2) + ' ' + y + 'L' + (x - m.tw / 2) + ' ' + (y - h) + 'L' + (x + m.tw / 2) + ' ' + (y - h) + 'L' + (x + m.bw / 2) + ' ' + y + 'Z';
    o += '<path d="' + body + '" fill="url(#pPlaster)"/><path d="' + body + '" fill="url(#gTower)"/>';
    for (var i = 1; i < 7; i++) { var yy = y - i * h / 7, w = m.bw / 2 - (m.bw - m.tw) / 2 * i / 7; o += '<path d="M' + f1(x - w) + ' ' + f1(yy) + 'H' + f1(x + w) + '" stroke="#b8a888" stroke-width=".8" opacity=".6"/>'; }
    o += A.window_(x - 6, y - 76, 12, 14, 'arch') + A.window_(x - 5, y - 46, 10, 10, 'rect');
    // גלריה
    o += '<path d="M' + (x - 36) + ' ' + (y - 58) + 'H' + (x + 36) + '" stroke="#5a3a22" stroke-width="4"/><path d="M' + (x - 36) + ' ' + (y - 66) + 'H' + (x + 36) + '" stroke="#5a3a22" stroke-width="1.5"/>';
    for (var k = -36; k <= 36; k += 8) o += '<path d="M' + (x + k) + ' ' + (y - 58) + 'v-8" stroke="#5a3a22" stroke-width="1.2"/>';
    return o;
  }
  function millDoor() {
    var x = MILL.x, y = MILL.y, o = '';
    o += '<rect x="' + (x - 11) + '" y="' + (y - 28) + '" width="22" height="28" fill="#1a120c"/>';
    o += '<g data-show="millDoor"><path d="M' + (x - 9) + ' ' + (y - 1) + 'q0 -16 9 -16q9 0 9 16z" fill="#e8dcc0" stroke="#8a7a5a" stroke-width="1"/>';
    o += '<g transform="translate(' + (x - 4) + ' ' + (y - 9) + ') scale(.32)">' + millIcon('#7a1d18') + '</g>';
    o += '<text class="f-print" x="' + (x + 4.5) + '" y="' + (y - 5) + '" font-size="8" font-weight="800" text-anchor="middle" fill="#7a1d18">2</text>';
    o += '<path d="M' + (x - 11) + ' ' + (y - 28) + 'l-12 6v28l12 -6z" fill="url(#pVPlanks)"/></g>';
    o += '<g data-hide="millDoor"><rect x="' + (x - 11) + '" y="' + (y - 28) + '" width="22" height="28" fill="url(#pVPlanks)"/>';
    o += '<g id="millBolt"><rect x="' + (x - 15) + '" y="' + (y - 16) + '" width="30" height="5" rx="1" fill="#8a5a30" stroke="#4a2e18" stroke-width="1"/></g>';
    o += '<g class="hot" data-act="millDoor" tabindex="0" role="button" aria-label="דלת הטחנה"><rect x="' + (x - 16) + '" y="' + (y - 30) + '" width="32" height="32" fill="transparent"/></g></g>';
    return o;
  }
  function millIcon(col) {
    return '<g fill="' + col + '"><path d="M-6 14L-4 -2H4L6 14Z"/><path d="M0 -4L-12 -16L-9 -19L0 -8ZM0 -4L12 -16L9 -19L0 -8ZM0 -4L-12 8L-9 11L0 0ZM0 -4L12 8L9 11L0 0Z"/></g>';
  }
  // כיפה וכנפיים לפי הכיוון (0 צפון ... 6 מערב), phase = סיבוב הכנפיים
  function millCap(dir, phase) {
    var m = MILL, ang = dir * 45 * Math.PI / 180, nx = Math.sin(ang), ny = -Math.cos(ang);
    function pr(gx, gy, h) { return [m.x + gx + .3 * gy, m.y - m.h + .45 * gy - h]; }
    var tx = -ny, ty = nx; // ציר אופקי בדיסקה
    var T = [tx + .3 * ty, .45 * ty];
    var hubG = [nx * 16, ny * 16], hub = pr(hubG[0], hubG[1], 10);
    var o = '', front = ny > -.2;
    // מוט הזנב וגלגל
    var tail0 = pr(-nx * 12, -ny * 12, 6), tail1 = pr(-nx * 66, -ny * 66, -m.h + 6);
    var tailEl = '<path d="M' + f1(tail0[0]) + ' ' + f1(tail0[1]) + 'L' + f1(tail1[0]) + ' ' + f1(tail1[1]) + '" stroke="#5a3a22" stroke-width="4"/><circle cx="' + f1(tail1[0]) + '" cy="' + f1(tail1[1] - 3) + '" r="6" fill="none" stroke="#3a2414" stroke-width="2.4"/>';
    tailEl += '<g class="hot" data-act="millTail" tabindex="0" role="button" aria-label="מוט הזנב"><path d="M' + f1(tail0[0]) + ' ' + f1(tail0[1]) + 'L' + f1(tail1[0]) + ' ' + f1(tail1[1]) + '" stroke="transparent" stroke-width="22"/><circle cx="' + f1(tail1[0]) + '" cy="' + f1(tail1[1]) + '" r="16" fill="transparent"/></g>';
    var blades = '';
    for (var b = 0; b < 4; b++) {
      var phi = phase + b * Math.PI / 2, ca = Math.cos(phi), sa = Math.sin(phi), cb = -sa, sb = ca;
      function D(u, v) { var dx = u * ca + v * cb, dy = u * sa + v * sb; return [hub[0] + dx * T[0], hub[1] + dx * T[1] - dy]; }
      var q = [D(10, 0), D(72, 0), D(72, 13), D(16, 13)];
      blades += '<path d="M' + f1(D(0, 0)[0]) + ' ' + f1(D(0, 0)[1]) + 'L' + f1(D(74, 0)[0]) + ' ' + f1(D(74, 0)[1]) + '" stroke="#4a2e18" stroke-width="3"/>';
      blades += '<path d="' + A.poly(q) + 'Z" fill="#efe6d2" opacity=".92" stroke="#6a4424" stroke-width="1"/>';
      var lat = '';
      for (var u = 22; u <= 70; u += 12) { var a1 = D(u, 0), a2 = D(u, 13); lat += 'M' + f1(a1[0]) + ' ' + f1(a1[1]) + 'L' + f1(a2[0]) + ' ' + f1(a2[1]); }
      var e1 = D(16, 6.5), e2 = D(72, 6.5); lat += 'M' + f1(e1[0]) + ' ' + f1(e1[1]) + 'L' + f1(e2[0]) + ' ' + f1(e2[1]);
      blades += '<path d="' + lat + '" stroke="#8a6a48" stroke-width=".9"/>';
    }
    blades += '<circle cx="' + f1(hub[0]) + '" cy="' + f1(hub[1]) + '" r="4.5" fill="#3a2414"/>';
    // הכיפה
    var c0 = pr(0, 0, 0), cap = '<ellipse cx="' + f1(c0[0]) + '" cy="' + f1(c0[1]) + '" rx="' + (m.tw / 2 + 3) + '" ry="6" fill="#4a3a2e"/><path d="M' + f1(c0[0] - m.tw / 2 - 3) + ' ' + f1(c0[1]) + 'Q' + f1(c0[0] - m.tw / 2) + ' ' + f1(c0[1] - 26) + ' ' + f1(c0[0] + nx * 4) + ' ' + f1(c0[1] - 28) + 'Q' + f1(c0[0] + m.tw / 2) + ' ' + f1(c0[1] - 26) + ' ' + f1(c0[0] + m.tw / 2 + 3) + ' ' + f1(c0[1]) + 'Z" fill="url(#pTilesG)"/><path d="M' + f1(c0[0] - m.tw / 2 - 3) + ' ' + f1(c0[1]) + 'Q' + f1(c0[0] - m.tw / 2) + ' ' + f1(c0[1] - 26) + ' ' + f1(c0[0] + nx * 4) + ' ' + f1(c0[1] - 28) + 'Q' + f1(c0[0] + m.tw / 2) + ' ' + f1(c0[1] - 26) + ' ' + f1(c0[0] + m.tw / 2 + 3) + ' ' + f1(c0[1]) + 'Z" fill="url(#gTower)" opacity=".7"/>';
    var shaft = '<path d="M' + f1(c0[0]) + ' ' + f1(c0[1] - 12) + 'L' + f1(hub[0]) + ' ' + f1(hub[1]) + '" stroke="#3a2414" stroke-width="5"/>';
    var tailFront = ny < 0; // הזנב לכיוון הצופה כשהכנפיים פונות צפונה
    return { back: (front ? '' : blades + shaft) + (tailFront ? '' : tailEl), cap: cap, front: (front ? shaft + blades : '') + (tailFront ? tailEl : '') };
  }

  function farmBuild() {
    var o = fields();
    o += barn(2440, 360);
    o += A.house(2700, 560, 90, 50, { roof: 'url(#pTiles)', roofH: 32, side: 22 }) + A.door(2736, 560, 14, 26) + A.window_(2712, 528, 14, 12, 'rect') + A.window_(2760, 528, 14, 12, 'rect');
    o += smoke(2770, 474, .9);
    o += cow(2620, 330, 1.1) + cow(2700, 380, 1, true) + cow(2820, 320, 1.05) + sheep(2640, 420, 1) + sheep(2662, 428, .9) + sheep(2880, 410, 1);
    o += scarecrow(2700, 170) + tractor(2400, 470);
    o += kiteKid(2770, 600);
    // עצים בשולי החווה
    [[2960, 260, 'oak'], [2950, 520, 'oak'], [2380, 560, 'poplar'], [2340, 300, 'poplar'], [2300, 230, 'oak']].forEach(function (t, k) { o += t[2] === 'oak' ? A.oak(t[0], t[1], .7, 1200 + k) : A.poplar(t[0], t[1], .9, 1200 + k); });
    return o;
  }
  function forestBuild() {
    return stream() + forest() + cabin(1210, 320) + sawmill(1700, 440) + deer(1380, 210, 1.1) + deer(1420, 236, .9) + rabbit(1150, 430);
  }
  function rabbit(x, y) {
    var o = '<path d="M' + (x - 20) + ' ' + y + 'h40v-14q-20 -8 -40 0z" fill="#6a4424"/><ellipse cx="' + (x + 20) + '" cy="' + (y - 7) + '" rx="5" ry="7" fill="#3a2414"/><ellipse cx="' + (x - 20) + '" cy="' + (y - 7) + '" rx="5" ry="7" fill="#c49a5a" stroke="#6a4424" stroke-width="1"/>';
    o += '<g class="hot" data-act="atm" data-i="rabbit" tabindex="0" role="button" aria-label="גזע חלול"><rect x="' + (x - 26) + '" y="' + (y - 30) + '" width="56" height="34" fill="transparent"/><g id="rabbit"><ellipse cx="' + (x + 22) + '" cy="' + (y - 8) + '" rx="3.4" ry="4" fill="#b8a898"/><path d="M' + (x + 21) + ' ' + (y - 11) + 'l-1 -8M' + (x + 24) + ' ' + (y - 11) + 'l1 -8" stroke="#b8a898" stroke-width="2.2" stroke-linecap="round"/><circle cx="' + (x + 23.4) + '" cy="' + (y - 9) + '" r=".8" fill="#111"/></g></g>';
    return o;
  }
  function defs() {
    return '<defs><linearGradient id="gTower" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>';
  }
  return { defs: defs, forestBuild: forestBuild, farmBuild: farmBuild, millTower: millTower, millDoor: millDoor, millCap: millCap, millIcon: millIcon, smoke: smoke, MILL: MILL };
})();
