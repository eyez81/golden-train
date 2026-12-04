/* הזהבית – ההר, המנהרה והמכרה */
var MOUNT = (function () {
  var A = ART, f1 = A.f1, L = LAYOUT;
  var SIL = [[20, 700], [40, 560], [70, 430], [130, 300], [210, 190], [300, 110], [380, 62], [450, 30], [520, 58], [600, 98], [690, 128], [790, 146], [880, 126], [960, 96], [1040, 88], [1092, 140], [1108, 240], [1088, 318], [1044, 368], [984, 418], [928, 448], [890, 500], [878, 566], [846, 622], [790, 658], [720, 688], [600, 702], [400, 708], [200, 708]];
  // חתך המכרה
  var CUT = [[128, 300], [210, 284], [330, 292], [470, 280], [486, 380], [480, 500], [470, 600], [340, 612], [210, 604], [126, 596], [118, 450]];
  var NODES = {
    E: [478, 318], J1: [398, 318], J2: [236, 318], J3: [236, 448],
    WATER: [404, 488], BATS: [156, 330], COLLAPSE: [168, 560], BOX: [372, 568]
  };
  // מסלולי הקרון לפי מצב הידיות: [עיגול, משולש, ריבוע], 1 = ימינה
  var SEG = {
    e_j1: [[478, 318], [398, 318]],
    j1_water: [[398, 318], [400, 380], [404, 452]],
    j1_j2: [[398, 318], [320, 318], [236, 318]],
    j2_bats: [[236, 318], [190, 320], [168, 326]],
    j2_j3: [[236, 318], [236, 380], [236, 448]],
    j3_col: [[236, 448], [206, 500], [178, 540]],
    j3_box: [[236, 448], [290, 500], [340, 548], [356, 560]]
  };
  function route(lev) {
    var r = SEG.e_j1.slice(), end;
    if (!lev[0]) { r = r.concat(SEG.j1_water.slice(1)); end = 'water'; }
    else {
      r = r.concat(SEG.j1_j2.slice(1));
      if (lev[1]) { r = r.concat(SEG.j2_bats.slice(1)); end = 'bats'; }
      else {
        r = r.concat(SEG.j2_j3.slice(1));
        if (lev[2]) { r = r.concat(SEG.j3_box.slice(1)); end = 'box'; } else { r = r.concat(SEG.j3_col.slice(1)); end = 'collapse'; }
      }
    }
    return { pts: r, end: end };
  }

  function mountain() {
    var d = A.smooth(SIL, true), o = '';
    o += '<path d="' + d + '" fill="#1a2a10" opacity=".35" transform="translate(30 20)" filter="url(#soft)"/>';
    o += '<path d="' + d + '" fill="url(#pRock)"/>';
    o += '<linearGradient id="gMount" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff4e0" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>';
    o += '<linearGradient id="gMountV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8a96" stop-opacity=".25"/><stop offset=".55" stop-color="#6a5a44" stop-opacity="0"/><stop offset="1" stop-color="#4f6a2a" stop-opacity=".55"/></linearGradient>';
    o += '<path d="' + d + '" fill="url(#gMount)"/><path d="' + d + '" fill="url(#gMountV)"/>';
    o += '<linearGradient id="gSnow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#c9d6e6" stop-opacity=".2"/><stop offset="1" stop-color="#8ea2bb" stop-opacity=".5"/></linearGradient>';
    o += '<clipPath id="cMount"><path d="' + d + '"/></clipPath><g clip-path="url(#cMount)">';
    // רכסים: צד מערבי מואר, צד מזרחי מוצל
    var ridges = [
      [[450, 30], [400, 120], [330, 200], [250, 300], [150, 420], [60, 600], [30, 720]],
      [[450, 30], [470, 140], [500, 240], [520, 340], [540, 470], [560, 600], [570, 740]],
      [[690, 128], [700, 220], [690, 320], [670, 440], [660, 560], [650, 740]],
      [[880, 126], [860, 220], [830, 320], [800, 420], [770, 540], [760, 740]],
      [[1040, 88], [1010, 180], [980, 260], [950, 340], [910, 440], [880, 600]],
      [[300, 110], [260, 200], [200, 300]]
    ];
    ridges.forEach(function (r, k) {
      var east = r.map(function (p, i) { var t = i / (r.length - 1); return [p[0] + 30 + t * 110, p[1] + 10 + t * 20]; });
      var west = r.map(function (p, i) { var t = i / (r.length - 1); return [p[0] - 20 - t * 70, p[1] + 6]; });
      o += '<path d="' + A.poly(r.concat(east.slice().reverse())) + 'Z" fill="#1e1810" opacity=".42" filter="url(#soft)"/>';
      o += '<path d="' + A.poly(west.concat(r.slice().reverse())) + 'Z" fill="#fff6e4" opacity=".2" filter="url(#soft)"/>';
      o += '<path d="' + A.smooth(r) + '" stroke="#f8f0e0" stroke-width="1.4" fill="none" opacity=".3"/>';
      o += '<path d="' + A.smooth(r) + '" stroke="#2a2018" stroke-width="2" fill="none" opacity=".35" transform="translate(4 1)"/>';
    });
    // ערוצים בין הרכסים
    [[[560, 110], [600, 240], [610, 380], [620, 520]], [[780, 150], [780, 260], [740, 380], [720, 520]], [[960, 100], [930, 220], [880, 330], [850, 440]], [[380, 70], [330, 250], [280, 400]]].forEach(function (g) {
      o += '<path d="' + A.smooth(g) + '" stroke="#2a2018" stroke-width="10" fill="none" opacity=".28" filter="url(#soft2)"/>';
    });
    // מורדות ירוקים למטה
    o += '<linearGradient id="gFoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>';
    o += '<mask id="mFoot" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="760"><rect x="0" y="0" width="1200" height="760" fill="url(#gFoot)"/></mask>';
    o += '<rect x="0" y="0" width="1200" height="760" fill="url(#pGrass)" mask="url(#mFoot)"/>';
    o += '</g>';
    // שלג בפסגה
    var snow = [[300, 112], [340, 90], [380, 64], [450, 30], [520, 58], [600, 98], [640, 112], [610, 150], [580, 138], [552, 172], [520, 156], [494, 198], [470, 172], [446, 222], [420, 180], [390, 210], [370, 170], [340, 196], [326, 150]];
    o += '<path d="' + A.smooth(snow, true) + '" fill="#f6f9fc"/>';
    o += '<path d="' + A.smooth(snow, true) + '" fill="url(#gSnow)"/>';
    o += '<path d="M450 30L470 140L500 200L560 160L600 98Z" fill="#9fb2c8" opacity=".45" filter="url(#soft2)"/>';
    var snow2 = [[900, 116], [960, 96], [1040, 88], [1076, 118], [1050, 150], [1020, 136], [990, 168], [960, 140], [930, 160]];
    o += '<path d="' + A.smooth(snow2, true) + '" fill="#f6f9fc"/><path d="' + A.smooth(snow2, true) + '" fill="url(#gSnow)"/><path d="M1040 88L1010 160L1060 130Z" fill="#9fb2c8" opacity=".45"/>';
    // סלעים בולטים
    var r = A.rng(91);
    for (var i = 0; i < 26; i++) {
      var x = 120 + r() * 900, y = 220 + r() * 440;
      if (x > 110 && x < 500 && y > 270 && y < 620) continue;
      if (!inside([x, y + 12])) continue;
      o += A.rock(x, y, .9 + r() * 1.4, 300 + i);
    }
    return o;
  }
  function inside(p) {
    var c = false, P = SIL;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
    return c;
  }
  function forest() {
    var r = A.rng(55), o = '', list = [];
    for (var i = 0; i < 90; i++) {
      var x = 60 + r() * 1040, y = 160 + r() * 540;
      if (!inside([x, y]) || !inside([x, y - 60])) continue;
      if (x > 100 && x < 506 && y > 262 && y < 640) continue; // חתך
      if (Math.hypot(x - 820, y - 560) < 70 || Math.hypot(x - 770, y - 650) < 60 || Math.hypot(x - 1060, y - 340) < 60) continue;
      list.push([x, y, y < 300]);
    }
    list.sort(function (a, b) { return a[1] - b[1]; });
    list.forEach(function (t, k) { o += A.pine(t[0], t[1], .45 + (t[1] - 160) / 540 * .4, 700 + k, t[2]); });
    return o;
  }
  function portal(x, y, ang) {
    var o = '<g transform="translate(' + x + ' ' + y + ')">';
    o += '<path d="M-30 4V-26Q-30 -54 0 -54Q30 -54 30 -26V4Z" fill="url(#pStone)"/><path d="M-30 4V-26Q-30 -54 0 -54Q30 -54 30 -26V4Z" fill="#4a4036" opacity=".35"/>';
    for (var k = 0; k <= 8; k++) { var t = Math.PI + k / 8 * Math.PI; o += '<path d="M' + f1(Math.cos(t) * 20) + ' ' + f1(-26 + Math.sin(t) * 22) + 'L' + f1(Math.cos(t) * 30) + ' ' + f1(-26 + Math.sin(t) * 30) + '" stroke="#3a3026" stroke-width="1.2"/>'; }
    o += '<path d="M-20 4V-24Q-20 -46 0 -46Q20 -46 20 -24V4Z" fill="url(#gDark)"/>';
    return o + '</g>';
  }
  function cutaway() {
    var d = A.smooth(CUT, true), o = '';
    o += '<clipPath id="cCut"><path d="' + d + '"/></clipPath>';
    o += '<path d="' + d + '" fill="#3e2e20" stroke="#2a1e14" stroke-width="16" stroke-linejoin="round"/>';
    o += '<g clip-path="url(#cCut)">';
    o += '<rect x="100" y="270" width="400" height="360" fill="#5c4330"/>';
    var r = A.rng(17);
    for (var i = 0; i < 12; i++) { var y = 290 + i * 28 + r() * 8; o += '<path d="M100 ' + f1(y) + 'Q300 ' + f1(y + (r() - .5) * 20) + ' 500 ' + f1(y + (r() - .5) * 12) + '" stroke="' + (i % 2 ? '#4a3524' : '#6e5038') + '" stroke-width="' + f1(4 + r() * 8) + '" fill="none" opacity=".7"/>'; }
    for (var j = 0; j < 40; j++) o += '<ellipse cx="' + f1(110 + r() * 380) + '" cy="' + f1(290 + r() * 320) + '" rx="' + f1(2 + r() * 5) + '" ry="' + f1(1.5 + r() * 3) + '" fill="#2e2218" opacity=".6"/>';
    // מנהרות
    var tun = '';
    Object.keys(SEG).forEach(function (k) { tun += A.poly(SEG[k]); });
    o += '<path d="' + tun + '" stroke="#2a1d12" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    o += '<path d="' + tun + '" stroke="#9a7650" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    o += '<path d="' + tun + '" stroke="#b8946a" stroke-width="8" fill="none" stroke-linecap="round" opacity=".5" transform="translate(-2 -4)"/>';
    // חדרי קצה
    [['WATER', 34, 26], ['BATS', 30, 24], ['COLLAPSE', 32, 26], ['BOX', 38, 28]].forEach(function (q) { var n = NODES[q[0]]; o += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="' + (q[1] + 4) + '" ry="' + (q[2] + 4) + '" fill="#2a1d12"/><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="' + q[1] + '" ry="' + q[2] + '" fill="#9a7650"/>'; });
    // מים
    o += '<ellipse cx="404" cy="498" rx="28" ry="12" fill="#2d5a68"/><path d="M386 496h12M404 502h14" stroke="#a8d8e0" stroke-width="1.2"/>';
    // עטלפים
    [[140, 314], [156, 310], [170, 316]].forEach(function (b, k) { o += '<path d="M' + b[0] + ' ' + b[1] + 'q3 6 6 0q-3 2 -6 0zM' + (b[0] + 3) + ' ' + (b[1] - 1) + 'v-4" stroke="#1a1410" stroke-width="1" fill="#1a1410"/>'; });
    // מפולת
    for (var m = 0; m < 9; m++) o += '<path d="M' + (150 + m * 6) + ' ' + (572 - (m % 3) * 6) + 'l6 -10l8 4l-2 8z" fill="hsl(30 10% ' + (36 + m * 3) + '%)" stroke="#2a1e14" stroke-width=".6"/>';
    // מסילה צרה
    var rails = '';
    Object.keys(SEG).forEach(function (k) { var p = SEG[k]; rails += A.poly(A.offset(A.sample(p, 4), 3)) + A.poly(A.offset(A.sample(p, 4), -3)); });
    o += '<path d="' + rails + '" stroke="#5a5048" stroke-width="1.4" fill="none"/>';
    // קורות תמיכה
    [[440, 318], [350, 318], [280, 318], [236, 360], [236, 410], [400, 360], [404, 420], [300, 510], [206, 500]].forEach(function (b) { o += '<path d="M' + (b[0] - 10) + ' ' + (b[1] + 9) + 'v-18h20v18" stroke="#6a4424" stroke-width="2.6" fill="none"/>'; });
    // צורות בצמתים
    o += '<circle cx="398" cy="290" r="7" fill="none" stroke="#f2e6c6" stroke-width="2.6"/>';
    o += '<path d="M236 282l8 13h-16z" fill="none" stroke="#f2e6c6" stroke-width="2.6" stroke-linejoin="round"/>';
    o += '<rect x="198" y="424" width="13" height="13" fill="none" stroke="#f2e6c6" stroke-width="2.6"/>';
    // הארגז
    o += '<g id="crate"></g>';
    o += '<g id="junctions"></g><g id="cart"></g>';
    // חושך
    o += '<g data-hide="mineLit"><path d="' + d + '" fill="#050403" opacity=".96"/></g>';
    o += '<g id="cartGlow"></g>';
    o += '</g>';
    o += '<path d="' + d + '" fill="none" stroke="#7a6a58" stroke-width="3" opacity=".7" transform="translate(-2 -2)"/>';
    o += '<g class="hot" data-act="cutaway" tabindex="0" role="button" aria-label="חלון בצלע ההר"><path d="' + d + '" fill="transparent"/></g>';
    return o;
  }
  function crateArt(open) {
    var x = 372, y = 572, o = '';
    o += '<rect x="' + (x - 14) + '" y="' + (y - 18) + '" width="28" height="20" fill="#8a5a30" stroke="#4a2e18" stroke-width="1.4"/><path d="M' + (x - 14) + ' ' + (y - 8) + 'h28M' + (x - 4) + ' ' + (y - 18) + 'v20" stroke="#5a3a20" stroke-width="1"/>';
    if (!open) o += '<path d="M' + (x - 16) + ' ' + (y - 18) + 'h32l-3 -6h-26z" fill="#9a6a3a" stroke="#4a2e18" stroke-width="1.2"/>';
    else {
      o += '<path d="M' + (x + 16) + ' ' + (y + 2) + 'l20 -2l2 6l-20 2z" fill="#9a6a3a" stroke="#4a2e18" stroke-width="1.2"/>';
      o += '<rect x="' + (x - 12) + '" y="' + (y - 28) + '" width="24" height="16" fill="#efe4c8" stroke="#4a2e18" stroke-width=".8"/>';
      o += cartIcon(x - 6, y - 20, .5, '#7a1d18') + '<text class="f-print" x="' + (x + 6) + '" y="' + (y - 15) + '" font-size="12" font-weight="800" text-anchor="middle" fill="#7a1d18">8</text>';
    }
    return o;
  }
  function cartIcon(x, y, s, col) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 -6h18l-3 9h-12z" fill="' + col + '"/><circle cx="-5" cy="5" r="2.6" fill="' + col + '"/><circle cx="5" cy="5" r="2.6" fill="' + col + '"/><path d="M-6 -6q6 -6 12 0" fill="' + col + '" opacity=".7"/></g>';
  }
  function cartArt(x, y, lamp) {
    var o = '<g transform="translate(' + f1(x) + ' ' + f1(y) + ')">';
    if (lamp) o += '<circle cx="0" cy="-4" r="26" fill="url(#gGlow)" opacity=".8"/>';
    o += '<path d="M-9 -9h18l-2 9h-14z" fill="#6a6e74" stroke="#2e3034" stroke-width="1"/><path d="M-8 -9q4 -7 8 -3q4 -5 8 3z" fill="#7a5a3a"/><circle cx="-5" cy="1" r="2.4" fill="#222"/><circle cx="5" cy="1" r="2.4" fill="#222"/>';
    if (lamp) o += '<circle cx="9" cy="-6" r="2" fill="#fff3b0"/>';
    return o + '</g>';
  }
  // להבי המסוטים בצמתים לפי הידיות
  function junctions(lev) {
    var o = '';
    function blade(a, b, on) { return '<path d="M' + a[0] + ' ' + a[1] + 'L' + f1(a[0] + (b[0] - a[0]) * .5) + ' ' + f1(a[1] + (b[1] - a[1]) * .5) + '" stroke="' + (on ? '#e8e2d0' : '#3a2e22') + '" stroke-width="' + (on ? 3 : 2) + '" stroke-linecap="round"/>'; }
    o += blade([398, 318], [398, 350], !lev[0]) + blade([398, 318], [360, 318], !!lev[0]);
    o += blade([236, 318], [205, 320], !!lev[1]) + blade([236, 318], [236, 350], !lev[1]);
    o += blade([236, 448], [212, 480], !lev[2]) + blade([236, 448], [262, 474], !!lev[2]);
    return o;
  }

  // כניסת המכרה, תיבת הידיות, ידית השחרור, כורה
  function entrance() {
    var o = '', x = 832, y = 548;
    o += '<path d="M' + (x - 34) + ' ' + (y + 4) + 'Q' + (x - 36) + ' ' + (y - 44) + ' ' + x + ' ' + (y - 48) + 'Q' + (x + 36) + ' ' + (y - 44) + ' ' + (x + 34) + ' ' + (y + 4) + 'Z" fill="#3a2e22"/>';
    o += '<path d="M' + (x - 22) + ' ' + (y + 4) + 'V' + (y - 30) + 'H' + (x + 22) + 'V' + (y + 4) + '" fill="url(#gDark)"/>';
    o += '<path d="M' + (x - 24) + ' ' + (y + 4) + 'V' + (y - 34) + 'M' + (x + 24) + ' ' + (y + 4) + 'V' + (y - 34) + '" stroke="#7a5030" stroke-width="5"/><path d="M' + (x - 28) + ' ' + (y - 34) + 'H' + (x + 28) + '" stroke="#6a4424" stroke-width="7"/>';
    o += '<path d="M' + (x - 6) + ' ' + (y + 4) + 'L' + (x + 30) + ' ' + (y + 30) + 'M' + (x + 6) + ' ' + (y + 4) + 'L' + (x + 42) + ' ' + (y + 30) + '" stroke="#5a5048" stroke-width="1.8"/>';
    for (var k = 0; k < 6; k++) o += '<path d="M' + (x - 8 + k * 7) + ' ' + (y + 8 + k * 4.4) + 'l12 0" stroke="#5a3a22" stroke-width="2.2"/>';
    // קרון מלא עפרה ממתין
    o += '<g data-hide="cartAway">' + cartArt(x + 26, y + 26, false) + '</g>';
    // ידית השחרור (קפיץ)
    o += '<g class="hot" data-act="release" tabindex="0" role="button" aria-label="ידית עם קפיץ"><rect x="' + (x + 36) + '" y="' + (y - 4) + '" width="26" height="40" fill="transparent"/>';
    o += '<rect x="' + (x + 44) + '" y="' + (y + 18) + '" width="10" height="8" fill="#3a3a3e"/><g id="relLever"><path d="M' + (x + 49) + ' ' + (y + 20) + 'L' + (x + 54) + ' ' + (y) + '" stroke="#2a2a2a" stroke-width="3"/><circle cx="' + (x + 54) + '" cy="' + y + '" r="3.6" fill="#c0302a"/></g>';
    o += '<path d="M' + (x + 46) + ' ' + (y + 14) + 'q3 -2 0 -4q-3 -2 0 -4q3 -2 0 -4" stroke="#aab" stroke-width="1.2" fill="none"/></g>';
    // תיבת הידיות על עמוד
    var bx = 782, by = 590;
    o += A.gshadow(bx + 16, by + 2, 22, 5, .3) + '<rect x="' + (bx - 2) + '" y="' + (by - 20) + '" width="4" height="20" fill="#4a3020"/>';
    o += '<g id="leverBox"></g>';
    // כורה
    o += '<g class="hot" data-act="atm" data-i="miner" tabindex="0" role="button" aria-label="כורה"><rect x="868" y="600" width="24" height="34" fill="transparent"/><g id="miner">' + A.person(880, 630, .95, '#5a4a3a', { hat: '#f0c441', legs: '#2a2a33' }) + '</g></g>';
    return o;
  }
  function leverBox(S) {
    var bx = 782, by = 590, o = '';
    o += '<rect x="' + (bx - 22) + '" y="' + (by - 52) + '" width="44" height="34" rx="2" fill="#5a5f66" stroke="#2e3034" stroke-width="1.4"/>';
    if (!S.boxOpen) {
      o += '<rect x="' + (bx - 20) + '" y="' + (by - 50) + '" width="40" height="30" rx="1.5" fill="url(#gSteel)"/>';
      [[-16, -46], [16, -46], [-16, -24], [16, -24]].forEach(function (s) { o += '<circle cx="' + (bx + s[0]) + '" cy="' + (by + s[1]) + '" r="2.2" fill="#c8ccd0" stroke="#4a4e54" stroke-width=".6"/><path d="M' + (bx + s[0] - 1.6) + ' ' + (by + s[1] - 1.2) + 'l3.2 2.4" stroke="#4a4e54" stroke-width=".8"/>'; });
      o += '<g class="hot" data-act="leverBox" tabindex="0" role="button" aria-label="תיבה מוברגת"><rect x="' + (bx - 24) + '" y="' + (by - 56) + '" width="48" height="40" fill="transparent"/></g>';
    } else {
      o += '<rect x="' + (bx - 20) + '" y="' + (by - 50) + '" width="40" height="30" fill="#2e3034"/>';
      o += '<path d="M' + (bx + 22) + ' ' + (by - 50) + 'l10 6v30l-10 -6z" fill="url(#gSteel)"/>';
      var heads = ['circle', 'tri', 'square'];
      for (var i = 0; i < 3; i++) {
        var lx = bx - 13 + i * 13, ly = by - 24, on = S.lev[i], tx = lx + (on ? 6 : -6), ty = ly - 20;
        o += '<g class="hot" data-act="lever" data-i="' + i + '" tabindex="0" role="button" aria-label="ידית ' + (i + 1) + '"><rect x="' + (lx - 6.5) + '" y="' + (by - 52) + '" width="13" height="34" fill="transparent"/>';
        o += '<path d="M' + lx + ' ' + ly + 'L' + tx + ' ' + ty + '" stroke="#c9ced2" stroke-width="2.4"/>';
        if (heads[i] === 'circle') o += '<circle cx="' + tx + '" cy="' + ty + '" r="4" fill="#d8b04a" stroke="#5a3a10" stroke-width=".8"/>';
        if (heads[i] === 'tri') o += '<path d="M' + tx + ' ' + (ty - 5) + 'l5 8h-10z" fill="#d8b04a" stroke="#5a3a10" stroke-width=".8"/>';
        if (heads[i] === 'square') o += '<rect x="' + (tx - 4) + '" y="' + (ty - 4) + '" width="8" height="8" fill="#d8b04a" stroke="#5a3a10" stroke-width=".8"/>';
        o += '</g>';
      }
    }
    return o;
  }

  function build() {
    var o = mountain() + cutaway() + portal(L.PORTAL_A[0], L.PORTAL_A[1]) + portal(L.PORTAL_B[0], L.PORTAL_B[1]);
    o += '<g class="hot" data-act="portal" tabindex="0" role="button" aria-label="פתח המנהרה"><rect x="' + (L.PORTAL_A[0] - 22) + '" y="' + (L.PORTAL_A[1] - 48) + '" width="44" height="50" fill="transparent"/></g>';
    o += '<g id="bats" data-show="a_bats">' + [[0, 0], [14, -6], [26, 2]].map(function (b) { return '<path d="M' + (L.PORTAL_A[0] - 14 + b[0]) + ' ' + (L.PORTAL_A[1] - 30 + b[1]) + 'q4 -5 8 0q4 -5 8 0q-4 2 -8 4q-4 -2 -8 -4z" fill="#1a1410"/>'; }).join('') + '</g>';
    o += forest() + entrance();
    return o;
  }
  return { build: build, leverBox: leverBox, junctions: junctions, cartArt: cartArt, crateArt: crateArt, cartIcon: cartIcon, route: route, NODES: NODES, inside: inside };
})();
