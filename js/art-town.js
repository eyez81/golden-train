/* הזהבית – כיכר העיר, מגדל השעון, המזרקה, הדואר ורחוב הבתים */
var TOWN = (function () {
  var A = ART, f1 = A.f1;
  var CT = { x: 1440, y: 800, w: 72, h: 236, cy: 652, r: 27 }; // מגדל השעון
  var FT = { x: 1440, y: 985, rx: 62, ry: 32 };
  var KEY = [1462, 992], COINS = [[1418, 982], [1430, 996], [1452, 978], [1474, 998], [1410, 994], [1440, 1004]];
  var HOUSES = [ // x, y(קרקע), חלון, חתול, פרחים, צבע קיר, גג
    { x: 1962, y: 770, win: 'round', cat: true, fl: 'tulip', wall: '#e9d8b8', roof: 'url(#pTiles)' },
    { x: 2074, y: 770, win: 'rect', cat: true, fl: 'sun', wall: '#d9e2e8', roof: 'url(#pTilesG)' },
    { x: 2186, y: 770, win: 'round', cat: false, fl: 'sun', wall: '#f0d8c8', roof: 'url(#pTiles)' },
    { x: 1962, y: 1082, win: 'round', cat: true, fl: 'sun', wall: '#e2ecd6', roof: 'url(#pTilesG)' },
    { x: 2074, y: 1082, win: 'arch', cat: true, fl: 'sun', wall: '#f3e6c4', roof: 'url(#pTiles)' },
    { x: 2186, y: 1082, win: 'rect', cat: false, fl: 'tulip', wall: '#e6d2dc', roof: 'url(#pTilesG)' }
  ];

  function plaza() {
    var o = '';
    o += '<path d="M1000 830Q1000 800 1040 800H1860Q1900 800 1900 840V1150Q1900 1180 1860 1180H1040Q1000 1180 1000 1150Z" fill="url(#pCobble)"/>';
    o += '<path d="M1000 830Q1000 800 1040 800H1860Q1900 800 1900 840V1150Q1900 1180 1860 1180H1040Q1000 1180 1000 1150Z" fill="none" stroke="#6a6258" stroke-width="5"/>';
    o += '<ellipse cx="1440" cy="990" rx="140" ry="80" fill="#b8ab96" opacity=".45"/><ellipse cx="1440" cy="990" rx="140" ry="80" fill="none" stroke="#8a7e6a" stroke-width="3" stroke-dasharray="10 6"/>';
    // דרך לרחוב ולתחנה
    o += '<path d="M1900 940H1950V1200H1900Z" fill="url(#pCobble)"/><path d="M1950 860H2300V900H1950ZM1950 1170H2300V1210H1950Z" fill="url(#pCobble)"/>';
    o += '<path d="M1400 1180H1480V1260H1400Z" fill="url(#pCobble)"/>';
    // פנסי רחוב
    [[1060, 1170], [1820, 1170], [1060, 820], [1820, 820]].forEach(function (p) { o += lamp(p[0], p[1]); });
    return o;
  }
  function lamp(x, y) {
    return A.gshadow(x + 16, y + 1, 18, 3, .3) + '<path d="M' + x + ' ' + y + 'V' + (y - 44) + '" stroke="#2a2a2e" stroke-width="2.6"/><path d="M' + (x - 5) + ' ' + (y - 44) + 'h10l-2 -9h-6z" fill="#fff3c0" stroke="#2a2a2e" stroke-width="1.4"/><g class="lampGlow" data-show="won"><circle cx="' + x + '" cy="' + (y - 48) + '" r="18" fill="url(#gGlow)"/></g>';
  }

  // ---------- מגדל השעון ----------
  function tower() {
    var c = CT, x = c.x - c.w / 2, y = c.y, o = '';
    o += '<path d="M' + (c.x + c.w / 2) + ' ' + y + 'l90 16l40 -60l-120 -150z" fill="#142208" opacity=".2" filter="url(#soft)"/>';
    // צד מזרחי מוצל
    o += '<path d="M' + (x + c.w) + ' ' + y + 'l20 -10v' + (-c.h + 10) + 'l-20 10z" fill="url(#pStone)"/><path d="M' + (x + c.w) + ' ' + y + 'l20 -10v' + (-c.h + 10) + 'l-20 10z" fill="#000" opacity=".35"/>';
    o += '<rect x="' + x + '" y="' + (y - c.h) + '" width="' + c.w + '" height="' + c.h + '" fill="url(#pStone)"/>';
    o += '<rect x="' + x + '" y="' + (y - c.h) + '" width="' + c.w + '" height="' + c.h + '" fill="url(#gTower)" opacity=".6"/>';
    for (var i = 1; i < 14; i++) o += '<path d="M' + x + ' ' + (y - i * 17) + 'h' + c.w + '" stroke="#7a6a52" stroke-width=".8" opacity=".5"/>';
    // דלת וחלונות
    o += '<path d="M' + (c.x - 12) + ' ' + y + 'V' + (y - 30) + 'Q' + c.x + ' ' + (y - 44) + ' ' + (c.x + 12) + ' ' + (y - 30) + 'V' + y + 'Z" fill="#4a2e18"/>';
    o += A.window_(c.x - 6, y - 96, 12, 20, 'arch');
    // כרכוב
    o += '<rect x="' + (x - 5) + '" y="' + (y - 172) + '" width="' + (c.w + 10) + '" height="7" fill="#d8c9a8"/><rect x="' + (x - 5) + '" y="' + (y - 236) + '" width="' + (c.w + 10) + '" height="8" fill="#d8c9a8"/>';
    // חדר הפעמון
    o += '<rect x="' + (x + 8) + '" y="' + (y - 226) + '" width="' + (c.w - 16) + '" height="46" fill="#1a1410"/>';
    o += '<g id="bell"></g>';
    o += '<g data-hide="bellOpen"><rect x="' + (x + 8) + '" y="' + (y - 226) + '" width="' + (c.w / 2 - 8) + '" height="46" fill="url(#pVPlanks)"/><rect x="' + c.x + '" y="' + (y - 226) + '" width="' + (c.w / 2 - 8) + '" height="46" fill="url(#pVPlanks)"/>';
    for (var k = 0; k < 8; k++) o += '<path d="M' + (x + 8) + ' ' + (y - 222 + k * 5.6) + 'h' + (c.w - 16) + '" stroke="#3a2414" stroke-width="1.4"/>';
    o += '<path d="M' + c.x + ' ' + (y - 226) + 'v46" stroke="#2a1a10" stroke-width="1.6"/></g>';
    o += '<g data-show="bellOpen"><path d="M' + (x + 8) + ' ' + (y - 226) + 'l-12 6v38l12 -4z" fill="url(#pVPlanks)"/><path d="M' + (x + c.w - 8) + ' ' + (y - 226) + 'l12 6v38l-12 -4z" fill="url(#pVPlanks)"/></g>';
    // גג מחודד
    o += '<path d="M' + (x - 8) + ' ' + (y - 236) + 'L' + c.x + ' ' + (y - 330) + 'L' + (x + c.w + 8) + ' ' + (y - 236) + 'Z" fill="url(#pTilesG)"/><path d="M' + c.x + ' ' + (y - 330) + 'L' + (x + c.w + 8) + ' ' + (y - 236) + 'L' + (x + c.w + 26) + ' ' + (y - 246) + 'Z" fill="#2a2e34"/>';
    o += '<path d="M' + c.x + ' ' + (y - 330) + 'v-16" stroke="#c99a3e" stroke-width="2.4"/><circle cx="' + c.x + '" cy="' + (y - 348) + '" r="3.4" fill="url(#gGold)"/>';
    // השעון
    o += '<circle cx="' + c.x + '" cy="' + c.cy + '" r="' + (c.r + 5) + '" fill="url(#gBrass)"/><circle cx="' + c.x + '" cy="' + c.cy + '" r="' + c.r + '" fill="#fbf6e8" stroke="#3a2a1e" stroke-width="1.2"/>';
    for (var h = 1; h <= 12; h++) {
      var a = h / 12 * 2 * Math.PI, sx = c.x + Math.sin(a) * (c.r - 7), sy = c.cy - Math.cos(a) * (c.r - 7);
      o += '<text class="f-print" x="' + f1(sx) + '" y="' + f1(sy + 2.6) + '" font-size="7.2" font-weight="800" text-anchor="middle" fill="#2b1d12">' + h + '</text>';
    }
    for (var m = 0; m < 60; m++) { var b = m / 60 * 2 * Math.PI, L = m % 5 ? 1.6 : 3; o += '<path d="M' + f1(c.x + Math.sin(b) * (c.r - .5)) + ' ' + f1(c.cy - Math.cos(b) * (c.r - .5)) + 'L' + f1(c.x + Math.sin(b) * (c.r - .5 - L)) + ' ' + f1(c.cy - Math.cos(b) * (c.r - .5 - L)) + '" stroke="#2b1d12" stroke-width="' + (m % 5 ? .5 : 1) + '"/>'; }
    o += '<g id="clockHands"></g>';
    o += '<g class="hot" data-act="clock" tabindex="0" role="button" aria-label="שעון המגדל"><circle cx="' + c.x + '" cy="' + c.cy + '" r="' + (c.r + 6) + '" fill="transparent"/></g>';
    // ידית הכיוון בצד המזרחי
    var hx = x + c.w + 12, hy = y - 120;
    o += '<circle cx="' + hx + '" cy="' + hy + '" r="5" fill="#3a3a3e"/><g id="crankArm" style="transform-origin:' + hx + 'px ' + hy + 'px;transition:transform .35s"><path d="M' + hx + ' ' + hy + 'h16" stroke="#2a2a2e" stroke-width="3.4"/><rect x="' + (hx + 14) + '" y="' + (hy - 8) + '" width="5" height="9" rx="2" fill="#7a4a24"/></g>';
    o += '<g class="hot" data-act="crank" tabindex="0" role="button" aria-label="ידית כיוון"><circle cx="' + (hx + 8) + '" cy="' + hy + '" r="22" fill="transparent"/></g>';
    return o;
  }
  function clockHands(S) {
    var c = CT, idx = S.clock, ha = idx / 48 * 360, ma = (idx % 4) * 90, o = '';
    o += '<g transform="rotate(' + f1(ha) + ' ' + c.x + ' ' + c.cy + ')"><path d="M' + (c.x - 2.4) + ' ' + (c.cy + 4) + 'L' + (c.x - 1.4) + ' ' + (c.cy - 14) + 'L' + c.x + ' ' + (c.cy - 17) + 'L' + (c.x + 1.4) + ' ' + (c.cy - 14) + 'L' + (c.x + 2.4) + ' ' + (c.cy + 4) + 'Z" fill="#111"/></g>';
    if (S.handOn) o += '<g transform="rotate(' + ma + ' ' + c.x + ' ' + c.cy + ')"><path d="M' + (c.x - 1.6) + ' ' + (c.cy + 5) + 'L' + (c.x - .8) + ' ' + (c.cy - 22) + 'L' + c.x + ' ' + (c.cy - 24) + 'L' + (c.x + .8) + ' ' + (c.cy - 22) + 'L' + (c.x + 1.6) + ' ' + (c.cy + 5) + 'Z" fill="#111"/></g>';
    o += '<rect x="' + (c.x - 2.4) + '" y="' + (c.cy - 2.4) + '" width="4.8" height="4.8" fill="#8a9299" stroke="#3a3a3e" stroke-width=".8"/>';
    if (S.handOn) o += '<circle cx="' + c.x + '" cy="' + c.cy + '" r="1.6" fill="#111"/>';
    return o;
  }
  function towerIcon(col) { return '<g fill="' + col + '"><rect x="-4" y="-6" width="8" height="16"/><path d="M-6 -6L0 -14L6 -6Z"/><circle cx="0" cy="-1" r="2.2" fill="#fbf6e8"/></g>'; }
  function bellArt(S, swing) {
    var c = CT, y = c.y - 214, o = '';
    o += '<g' + (swing ? ' class="swing" style="transform-origin:' + c.x + 'px ' + y + 'px"' : '') + '><path d="M' + c.x + ' ' + (y - 6) + 'v6" stroke="#3a2a1e" stroke-width="2"/><path d="M' + (c.x - 14) + ' ' + (y + 30) + 'Q' + (c.x - 13) + ' ' + y + ' ' + c.x + ' ' + y + 'Q' + (c.x + 13) + ' ' + y + ' ' + (c.x + 14) + ' ' + (y + 30) + 'Z" fill="url(#gBrass)"/><path d="M' + (c.x - 15) + ' ' + (y + 30) + 'h30" stroke="#7a5516" stroke-width="2.2"/>';
    o += '<g transform="translate(' + (c.x - 5) + ' ' + (y + 19) + ') scale(.55)">' + towerIcon('#4a2a08') + '</g><text class="f-print" x="' + (c.x + 5) + '" y="' + (y + 25) + '" font-size="10" font-weight="800" text-anchor="middle" fill="#4a2a08">5</text>';
    return o + '</g>';
  }

  // ---------- מזרקה ----------
  function fountain() {
    var f = FT, o = '';
    o += '<ellipse cx="' + (f.x + 14) + '" cy="' + (f.y + 14) + '" rx="' + (f.rx + 14) + '" ry="' + (f.ry + 10) + '" fill="#142208" opacity=".22" filter="url(#soft2)"/>';
    o += '<path d="M' + (f.x - f.rx - 6) + ' ' + f.y + 'v14a' + (f.rx + 6) + ' ' + (f.ry + 6) + ' 0 0 0 ' + (2 * f.rx + 12) + ' 0v-14z" fill="url(#pStone)"/><path d="M' + (f.x - f.rx - 6) + ' ' + f.y + 'v14a' + (f.rx + 6) + ' ' + (f.ry + 6) + ' 0 0 0 ' + (2 * f.rx + 12) + ' 0v-14z" fill="#5a4a36" opacity=".25"/>';
    o += '<ellipse cx="' + f.x + '" cy="' + f.y + '" rx="' + (f.rx + 6) + '" ry="' + (f.ry + 6) + '" fill="#d8ccb2"/>';
    o += '<ellipse cx="' + f.x + '" cy="' + (f.y + 1) + '" rx="' + f.rx + '" ry="' + f.ry + '" fill="#6aa0a0"/>';
    // קרקעית: מטבעות והמפתח
    COINS.forEach(function (c, i) { o += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="4" ry="2.4" fill="' + (i % 2 ? '#c88a4a' : '#d8b44a') + '" stroke="#7a5a2a" stroke-width=".6"/>'; });
    o += '<g id="keyInWater" data-hide="keyTaken">' + cloverKey(KEY[0], KEY[1], .9, 14) + '</g>';
    o += '<ellipse cx="' + f.x + '" cy="' + (f.y + 1) + '" rx="' + f.rx + '" ry="' + f.ry + '" fill="#4a90a0" opacity=".35"/>';
    o += '<ellipse cx="' + f.x + '" cy="' + (f.y + 1) + '" rx="' + f.rx + '" ry="' + f.ry + '" fill="url(#pWater)" opacity=".7"/>';
    // עמוד וזרזיפים
    o += '<rect x="' + (f.x - 6) + '" y="' + (f.y - 44) + '" width="12" height="46" fill="url(#pStone)"/><ellipse cx="' + f.x + '" cy="' + (f.y - 44) + '" rx="18" ry="6" fill="#d8ccb2"/><ellipse cx="' + f.x + '" cy="' + (f.y - 45) + '" rx="14" ry="4" fill="#7ab4b4"/>';
    o += '<g class="spray" opacity=".8">';
    [[-1, 1], [1, 1], [-.5, .7], [.5, .7]].forEach(function (s) { o += '<path d="M' + f.x + ' ' + (f.y - 50) + 'q' + f1(s[0] * 22) + ' -18 ' + f1(s[0] * 40) + ' 36" stroke="#e8f6f8" stroke-width="2" fill="none" stroke-dasharray="4 3"/>'; });
    o += '<path d="M' + f.x + ' ' + (f.y - 46) + 'v-14" stroke="#e8f6f8" stroke-width="2.4"/></g>';
    o += '<g class="hot" data-act="fountain" tabindex="0" role="button" aria-label="מזרקה"><ellipse cx="' + f.x + '" cy="' + f.y + '" rx="' + (f.rx + 6) + '" ry="' + (f.ry + 8) + '" fill="transparent"/></g>';
    o += '<g class="hot" data-act="fkey" tabindex="0" role="button" aria-label="משהו מבריק"><circle cx="' + KEY[0] + '" cy="' + KEY[1] + '" r="11" fill="transparent"/></g>';
    COINS.forEach(function (c, i) { o += '<g class="hot" data-act="coin" data-i="' + i + '" tabindex="-1"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="6" fill="transparent"/></g>'; });
    return o;
  }
  function cloverKey(x, y, s, rot) {
    var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')">';
    o += '<path d="M2 0H20M14 0v4M18 0v3" stroke="#a8b0b8" stroke-width="2.4" stroke-linecap="round"/>';
    o += '<circle cx="-3" cy="-3.4" r="3.4" fill="#b8c0c8" stroke="#5a6068" stroke-width=".7"/><circle cx="-3" cy="3.4" r="3.4" fill="#b8c0c8" stroke="#5a6068" stroke-width=".7"/><circle cx="-6.6" cy="0" r="3.4" fill="#b8c0c8" stroke="#5a6068" stroke-width=".7"/><circle cx="-3.2" cy="0" r="1.4" fill="#5a6068"/>';
    return o + '</g>';
  }

  // ---------- בתים בכיכר ----------
  function bakery() {
    var x = 1030, y = 800, o = A.house(x, y, 120, 66, { wall: '#f1dcb4', roofH: 40, side: 26, chx: .2 });
    o += '<rect x="' + (x + 8) + '" y="' + (y - 50) + '" width="58" height="34" fill="#3a2414"/><rect x="' + (x + 10) + '" y="' + (y - 48) + '" width="54" height="30" fill="url(#gGlassWarm)" opacity=".8"/>';
    for (var i = 0; i < 4; i++) o += '<ellipse cx="' + (x + 18 + i * 12) + '" cy="' + (y - 24) + '" rx="6" ry="3.6" fill="#b8742a" stroke="#7a4a1a" stroke-width=".8"/><path d="M' + (x + 14 + i * 12) + ' ' + (y - 25) + 'l3 -2M' + (x + 18 + i * 12) + ' ' + (y - 25) + 'l3 -2" stroke="#e8c080" stroke-width=".8"/>';
    o += '<path d="M' + (x + 4) + ' ' + (y - 52) + 'h66l-6 -10h-54z" fill="#b8302a"/><path d="M' + (x + 10) + ' ' + (y - 62) + 'h10v10h-10zM' + (x + 30) + ' ' + (y - 62) + 'h10v10h-10zM' + (x + 50) + ' ' + (y - 62) + 'h10v10h-10z" fill="#f4ece0"/>';
    o += A.door(x + 82, y, 18, 32, '#6a3a1a');
    // שלט בצורת כעך
    o += '<path d="M' + (x + 118) + ' ' + (y - 58) + 'h12" stroke="#2a2a2e" stroke-width="2"/><g transform="translate(' + (x + 130) + ' ' + (y - 48) + ')"><path d="M0 -8q-10 0 -10 8q0 8 10 4q10 4 10 -4q0 -8 -10 -8M-4 2l8 -8M4 2l-8 -8" stroke="#b8742a" stroke-width="3" fill="none"/></g>';
    o += A.txt(x + 46, y - 74, 'מאפייה', 11, { fill: '#5a2a10', weight: 800 });
    o += NORTH.smoke(x + 28, y - 116, 1);
    return o;
  }
  function postOffice() {
    var x = 1690, y = 800, o = A.house(x, y, 140, 70, { wall: '#f4e6a8', roofH: 42, side: 28, chx: .8 });
    o += '<rect x="' + (x + 8) + '" y="' + (y - 96) + '" width="70" height="16" fill="#1d4f8f"/>' + A.txt(x + 43, y - 84, 'דואר', 12, { fill: '#fff', weight: 800 });
    o += A.door(x + 100, y, 20, 34, '#1d4f8f');
    // חלון הדלפק עם המכתב
    o += '<rect x="' + (x + 10) + '" y="' + (y - 58) + '" width="66" height="40" fill="#3a2a1e"/><rect x="' + (x + 13) + '" y="' + (y - 55) + '" width="60" height="26" fill="#6a5040"/>';
    o += '<rect x="' + (x + 6) + '" y="' + (y - 22) + '" width="74" height="8" fill="#8a5a30"/><rect x="' + (x + 6) + '" y="' + (y - 22) + '" width="74" height="3" fill="#b07a48"/>';
    o += A.person(x + 44, y - 26, .75, '#3a5a8a', { hat: '#1d4f8f' });
    o += '<g data-hide="letterTaken"><g class="hot" data-act="letter" tabindex="0" role="button" aria-label="מכתב"><rect x="' + (x + 12) + '" y="' + (y - 34) + '" width="34" height="18" fill="transparent"/>' + letterArt(x + 29, y - 24, .5) + '</g></g>';
    // תיבת דואר אדומה
    o += A.gshadow(x - 6, y + 4, 10, 3, .3) + '<rect x="' + (x - 16) + '" y="' + (y - 26) + '" width="18" height="26" rx="4" fill="#c0302a"/><rect x="' + (x - 13) + '" y="' + (y - 20) + '" width="12" height="2.4" fill="#2a1a10"/>';
    return o;
  }
  // מכתב בלי כתובת: חלון עגול, חתול על הגג, חמניות
  function letterArt(x, y, s) {
    var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    o += '<rect x="-30" y="-18" width="60" height="36" rx="2" fill="#fbf6ea" stroke="#8a7a5a" stroke-width="1.2"/><path d="M-30 -18L0 4L30 -18" stroke="#c8bca0" stroke-width="1" fill="none"/>';
    o += '<rect x="18" y="-14" width="9" height="11" fill="#c0302a"/><rect x="19.5" y="-12.5" width="6" height="8" fill="#f0c441"/>';
    // חלון עגול
    o += '<circle cx="-18" cy="6" r="6" fill="#cfe3ef" stroke="#2b1d12" stroke-width="1.4"/><path d="M-18 0v12M-24 6h12" stroke="#2b1d12" stroke-width="1"/>';
    // חתול על גג
    o += '<path d="M-6 12l6 -9l6 9z" fill="none" stroke="#2b1d12" stroke-width="1.2"/><path d="M-2 4q-2 -5 1 -7l1 2l1 -2q3 2 1 7z" fill="#2b1d12"/><path d="M1.5 4q4 0 4 -4" stroke="#2b1d12" stroke-width="1" fill="none"/>';
    // חמנייה
    o += '<path d="M18 14v-8" stroke="#3a7a2a" stroke-width="1.4"/><circle cx="18" cy="4" r="4.6" fill="#f0c441"/><circle cx="18" cy="4" r="2" fill="#6a3a10"/>';
    return o + '</g>';
  }
  function kiosk() {
    var x = 1100, y = 1150, o = A.gshadow(x + 30, y + 4, 34, 7, .3);
    o += '<rect x="' + (x - 20) + '" y="' + (y - 40) + '" width="44" height="40" fill="#2f6b3a"/><rect x="' + (x - 16) + '" y="' + (y - 34) + '" width="36" height="18" fill="#efe4c8"/>';
    for (var i = 0; i < 4; i++) o += '<rect x="' + (x - 14 + i * 9) + '" y="' + (y - 32) + '" width="7" height="12" fill="' + ['#c0302a', '#1d4f8f', '#f0c441', '#fff'][i] + '" opacity=".85"/>';
    o += '<path d="M' + (x - 26) + ' ' + (y - 40) + 'h56l-6 -16h-44z" fill="#1f4a2a"/><circle cx="' + (x + 2) + '" cy="' + (y - 62) + '" r="5" fill="#f0c441"/>';
    // בית קפה
    var cx = 1760, cy = 1140;
    o += A.house(cx - 70, cy + 10, 100, 54, { wall: '#efe0d2', roofH: 30, side: 20, chx: .3 }) + A.door(cx - 30, cy + 10, 16, 28, '#6a2a24') + A.window_(cx - 60, cy - 30, 22, 18, 'rect') + A.window_(cx - 6, cy - 30, 22, 18, 'rect');
    [[cx - 90, cy + 48], [cx - 30, cy + 52], [cx + 40, cy + 46]].forEach(function (t, k) {
      o += A.gshadow(t[0] + 10, t[1] + 2, 16, 4, .3) + '<path d="M' + t[0] + ' ' + t[1] + 'v-14" stroke="#3a3a3e" stroke-width="2"/><ellipse cx="' + t[0] + '" cy="' + (t[1] - 14) + '" rx="10" ry="4" fill="#fbf6ea" stroke="#8a7a5a" stroke-width="1"/><circle cx="' + (t[0] + 2) + '" cy="' + (t[1] - 16) + '" r="2" fill="#fff" stroke="#6a4a2a" stroke-width=".8"/>';
      o += '<path d="M' + t[0] + ' ' + (t[1] - 14) + 'v-22" stroke="#6a4a2a" stroke-width="1.4"/><path d="M' + (t[0] - 20) + ' ' + (t[1] - 34) + 'Q' + t[0] + ' ' + (t[1] - 52) + ' ' + (t[0] + 20) + ' ' + (t[1] - 34) + 'Z" fill="' + ['#c0302a', '#1d4f8f', '#2f7a3a'][k] + '"/><path d="M' + (t[0] - 20) + ' ' + (t[1] - 34) + 'Q' + t[0] + ' ' + (t[1] - 52) + ' ' + (t[0] + 20) + ' ' + (t[1] - 34) + '" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="6 6"/>';
    });
    o += A.person(cx - 52, cy + 56, .9, '#8a5a9a') + A.person(cx + 22, cy + 50, .9, '#5a8a6a', { hat: '#3a2a1e' });
    return o;
  }

  // ---------- רחוב הבתים ----------
  function flowers(x, y, kind) {
    var o = '';
    for (var i = 0; i < 4; i++) {
      var fx = x + i * 5;
      o += '<path d="M' + fx + ' ' + y + 'v' + (kind === 'sun' ? -14 : -9) + '" stroke="#3a7a2a" stroke-width="1.2"/>';
      if (kind === 'sun') o += '<circle cx="' + fx + '" cy="' + (y - 15) + '" r="3.6" fill="#f0c441"/><circle cx="' + fx + '" cy="' + (y - 15) + '" r="1.5" fill="#6a3a10"/>';
      else o += '<path d="M' + (fx - 2.2) + ' ' + (y - 13) + 'v3q2.2 2.6 4.4 0v-3l-1.1 1.4l-1.1 -1.8l-1.1 1.8z" fill="' + (i % 2 ? '#d83a5a' : '#c02a2a') + '"/>';
    }
    return o;
  }
  function cat(x, y, col) {
    return '<g><path d="M' + x + ' ' + y + 'q-3 -10 2 -14l1.4 -4l2 3h3l2 -3l1.4 4q4 4 1 14z" fill="' + col + '"/><path d="M' + (x + 12) + ' ' + (y - 2) + 'q8 -2 6 -10" stroke="' + col + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="' + (x + 4) + '" cy="' + (y - 13) + '" r=".9" fill="#ffe070"/><circle cx="' + (x + 8) + '" cy="' + (y - 13) + '" r=".9" fill="#ffe070"/></g>';
  }
  function streetHouse(H, n) {
    var x = H.x, y = H.y, w = 84, h = 58, o = '';
    o += A.house(x, y, w, h, { wall: H.wall, roof: H.roof, roofH: 36, side: 18, chx: .7 });
    // החלון הבולט
    if (H.win === 'round') o += A.window_(x + 12, y - 48, 20, 20, 'round');
    else if (H.win === 'arch') o += A.window_(x + 12, y - 50, 20, 26, 'arch');
    else o += A.window_(x + 12, y - 46, 20, 18, 'rect');
    o += A.door(x + 46, y, 16, 30, ['#6a3a1a', '#2a4a6a', '#5a2a3a', '#2f5a3a', '#7a2a1a', '#3a3a5a'][n]);
    o += '<rect x="' + (x + 50) + '" y="' + (y - 40) + '" width="8" height="6" rx="1" fill="#f4ecd8" stroke="#6a5038" stroke-width=".6"/>' + A.txt(x + 54, y - 35, String(n + 1), 5.6, { fill: '#2b1d12', weight: 800 });
    o += flowers(x + 66, y - 1, H.fl) + flowers(x + 2, y - 1, H.fl);
    if (H.cat) o += cat(x + 30, y - h - 22, ['#2a2a2a', '#c8742a', '#7a7a7a', '#3a3a3a', '#e0a050', '#555'][n]);
    // תיבת הדואר
    var mx = x + 74, my = y + 26;
    o += A.gshadow(mx + 6, my + 1, 8, 2.4, .3) + '<path d="M' + mx + ' ' + my + 'v-16" stroke="#5a3a22" stroke-width="2.4"/>';
    o += '<path d="M' + (mx - 8) + ' ' + (my - 16) + 'h16v-8q0 -6 -8 -6q-8 0 -8 6z" fill="' + ['#2a5a8a', '#3a7a3a', '#8a3a2a', '#c09030', '#5a3a7a', '#3a6a6a'][n] + '" stroke="#1a1a1a" stroke-width=".8"/>';
    o += '<g id="mbFlag' + n + '"></g>';
    o += '<g class="hot" data-act="mailbox" data-i="' + n + '" tabindex="0" role="button" aria-label="תיבת דואר"><rect x="' + (mx - 14) + '" y="' + (my - 36) + '" width="28" height="38" fill="transparent"/></g>';
    o += '<g id="mbLetter' + n + '"></g>';
    if (n === 3) {
      // חלון שנפתח, סבתא ואסימון כוכב
      o += '<g data-show="house4"><rect x="' + (x + 12) + '" y="' + (y - 48) + '" width="20" height="20" fill="#3a2a1e"/>' + A.person(x + 22, y - 30, .7, '#9a4a7a', { hair: '#d8d8d8' }) + '<path d="M' + (x + 12) + ' ' + (y - 48) + 'l-7 3v18l7 -1z" fill="#cfe3ef" stroke="#6a5038" stroke-width="1"/><rect x="' + (x + 8) + '" y="' + (y - 28) + '" width="28" height="4" fill="#d8c8a8"/></g>';
      o += '<g data-show="house4" data-hide="starTaken"><g class="hot" data-act="star" tabindex="0" role="button" aria-label="אסימון"><circle cx="' + (x + 30) + '" cy="' + (y - 31) + '" r="9" fill="transparent"/>' + starToken(x + 30, y - 31, .45) + '</g></g>';
    }
    return o;
  }
  function starToken(x, y, s) {
    var p = '';
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 13; p += (i ? 'L' : 'M') + f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r); }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="' + p + 'Z" fill="url(#gBrass)" stroke="#7a5516" stroke-width="1.2"/><circle r="3" fill="none" stroke="#7a5516" stroke-width="1"/></g>';
  }
  function mbState(S, n) {
    var flagUp = (n === 3 && S.house4);
    var mx = HOUSES[n].x + 74, my = HOUSES[n].y + 26;
    return flagUp ? '<path d="M' + (mx + 8) + ' ' + (my - 22) + 'v-14h8v5h-8" fill="#c0302a" stroke="#c0302a" stroke-width="1.6"/>' : '<path d="M' + (mx + 8) + ' ' + (my - 20) + 'h12v-4h-12" fill="#c0302a" stroke="#c0302a" stroke-width="1.6"/>';
  }
  function laundry() {
    var o = '<path d="M1990 930v-40M2150 930v-40" stroke="#6a4a2a" stroke-width="3"/><path d="M1990 892Q2070 906 2150 892" stroke="#ddd" stroke-width="1" fill="none"/>';
    var cols = ['#c0302a', '#fff', '#1d4f8f', '#f0c441', '#2f7a3a', '#fff'];
    for (var i = 0; i < 6; i++) {
      var x = 2004 + i * 24, y = 896 + Math.sin(i / 5 * Math.PI) * 6;
      o += '<g class="flap" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:' + (-i * .3) + 's"><path d="M' + x + ' ' + y + 'h14l8 18q-10 4 -16 0z" fill="' + cols[i] + '" stroke="#8a8a8a" stroke-width=".6"/></g>';
    }
    return o;
  }
  function dogBike() {
    var x = 2240, y = 1200, o = '';
    o += A.gshadow(x + 8, y + 1, 10, 2.4, .3) + '<path d="M' + (x - 6) + ' ' + y + 'v-6M' + (x + 6) + ' ' + y + 'v-6" stroke="#8a5a2a" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y - 8) + '" rx="9" ry="4.4" fill="#c8843a"/><circle cx="' + (x + 9) + '" cy="' + (y - 13) + '" r="3.6" fill="#c8843a"/><path d="M' + (x + 8) + ' ' + (y - 16) + 'l-1 -4" stroke="#6a3a1a" stroke-width="2"/><path d="M' + (x - 9) + ' ' + (y - 9) + 'q-5 -4 -3 -8" stroke="#c8843a" stroke-width="2" fill="none"/>';
    var bx = 2130, by = 1196;
    o += '<circle cx="' + (bx - 12) + '" cy="' + (by - 8) + '" r="8" fill="none" stroke="#2a2a2a" stroke-width="1.6"/><circle cx="' + (bx + 12) + '" cy="' + (by - 8) + '" r="8" fill="none" stroke="#2a2a2a" stroke-width="1.6"/><path d="M' + (bx - 12) + ' ' + (by - 8) + 'l8 -12h12l4 12M' + (bx - 4) + ' ' + (by - 20) + 'l6 12l6 -12M' + (bx + 8) + ' ' + (by - 20) + 'l2 -5h4M' + (bx - 6) + ' ' + (by - 22) + 'h-5" stroke="#c0302a" stroke-width="1.8" fill="none"/>';
    return o;
  }

  function squareBuild() {
    return plaza() + bakery() + postOffice() + kiosk() + fountain();
  }
  function streetBuild() {
    var o = '';
    // גדרות וגינות
    o += '<rect x="1950" y="640" width="350" height="140" fill="url(#pMeadow)" opacity=".5"/><rect x="1950" y="950" width="350" height="140" fill="url(#pMeadow)" opacity=".5"/>';
    o += laundry();
    HOUSES.forEach(function (H, n) { if (n < 3) o += streetHouse(H, n); });
    HOUSES.forEach(function (H, n) { if (n >= 3) o += streetHouse(H, n); });
    o += dogBike();
    [[1956, 1180], [2296, 1180], [2296, 860]].forEach(function (t, k) { o += A.bush(t[0], t[1], 1, 1300 + k, '#e8a7c8'); });
    return o;
  }
  return { squareBuild: squareBuild, streetBuild: streetBuild, tower: tower, clockHands: clockHands, bellArt: bellArt, towerIcon: towerIcon, letterArt: letterArt, cloverKey: cloverKey, starToken: starToken, mbState: mbState, HOUSES: HOUSES, CT: CT, KEY: KEY, lamp: lamp };
})();
