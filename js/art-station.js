/* הזהבית – התחנה: לוח היציאות, מפת הקווים, מכונת הכרטיסים, חדר מנהל התחנה והכספת */
var STATION = (function () {
  var A = ART, f1 = A.f1;
  var B = { x: 1100, y: 1405, w: 680, h: 112 };
  var MAP = { x: 1352, y: 1292, w: 184, h: 104 }; // מסגרת מפת הקווים
  var GRID = { x: MAP.x + 12, y: MAP.y + 16, w: 160, h: 72 }; // אזור הציורים (בגודל הכרטיס)
  var PLACES = [['bridge', 'station', 'tunnel', 'windmill', 'street'], ['fair', 'forest', 'pass', 'roundhouse', 'shore']];
  var HOLES = [[0, 0], [0, 2], [0, 3], [1, 0]];
  var DOOR = { x: 1676, y: 1405, w: 58, h: 74 };
  var TM = { x: 1612, y: 1452 }; // מכונת הכרטיסים
  var BOARD = { x: 1118, y: 1296, w: 124, h: 100 };

  // ציורי מקומות קטנים (משמשים במפה, בשלטי המסוטים ובכרטיס)
  function pic(kind, cx, cy, s) {
    var o = '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + s + ')">', ink = '#2b1d12';
    switch (kind) {
      case 'bridge': o += '<path d="M-14 4H14V-4H-14Z" fill="#c9b99a" stroke="' + ink + '" stroke-width="1"/><path d="M-10 4q4 -6 8 0M2 4q4 -6 8 0" fill="#4a7a8a" stroke="' + ink + '" stroke-width="1"/><path d="M-16 8h32" stroke="#4a8a9a" stroke-width="2"/><path d="M-14 -6h28" stroke="' + ink + '" stroke-width="1.2" stroke-dasharray="2 1.5"/>'; break;
      case 'station': o += '<path d="M-12 8V-4L0 -11L12 -4V8Z" fill="#c46a4c" stroke="' + ink + '" stroke-width="1"/><rect x="-3" y="1" width="6" height="7" fill="' + ink + '"/><circle cx="0" cy="-4" r="2" fill="#fbf6e8" stroke="' + ink + '" stroke-width=".6"/>'; break;
      case 'tunnel': o += '<path d="M-15 8L-4 -10L4 -4L15 8Z" fill="#8d8476" stroke="' + ink + '" stroke-width="1"/><path d="M-4 -10l3 4l3 -2z" fill="#fff"/><path d="M-6 8v-6q6 -7 12 0v6z" fill="' + ink + '"/>'; break;
      case 'windmill': o += '<path d="M-4 9L-2 -3H2L4 9Z" fill="#efe6d2" stroke="' + ink + '" stroke-width="1"/><path d="M0 -4L-10 -12M0 -4L10 -12M0 -4L-10 4M0 -4L10 4" stroke="' + ink + '" stroke-width="2.2"/>'; break;
      case 'street': o += '<path d="M-14 8V-1L-9 -6L-4 -1V8ZM-3 8V-3L2 -8L7 -3V8ZM8 8V0L11 -3L14 0V8Z" fill="#e9d8b8" stroke="' + ink + '" stroke-width="1"/><path d="M-14 -1L-9 -6L-4 -1M-3 -3L2 -8L7 -3" stroke="#a8452f" stroke-width="1.6" fill="none"/>'; break;
      case 'fair': o += '<path d="M-12 -2L0 -11L12 -2Z" fill="#c0302a" stroke="' + ink + '" stroke-width="1"/><path d="M-10 -2V7M-3 -2V7M4 -2V7M10 -2V7" stroke="#c99a3e" stroke-width="1.2"/><path d="M-12 8h24" stroke="' + ink + '" stroke-width="1.6"/><path d="M-5 3q2 -3 4 0" stroke="' + ink + '" stroke-width="1.6" fill="none"/>'; break;
      case 'forest': o += '<path d="M-10 8V3M4 8V3" stroke="#5a3a22" stroke-width="1.6"/><path d="M-10 4L-15 4L-10 -10L-5 4ZM4 4L-2 4L4 -12L10 4Z" fill="#2f6b3a" stroke="' + ink + '" stroke-width=".8"/><circle cx="12" cy="4" r="4" fill="none" stroke="' + ink + '" stroke-width="1"/><path d="M12 0v8M8 4h8" stroke="' + ink + '" stroke-width=".6"/>'; break;
      case 'pass': o += '<path d="M-15 8L-4 -10L4 -4L15 8Z" fill="#8d8476" stroke="' + ink + '" stroke-width="1"/><path d="M-4 -10l3 4l3 -2z" fill="#fff"/><path d="M-15 9h30" stroke="' + ink + '" stroke-width="1.2" stroke-dasharray="2 1.5"/><path d="M6 4h7l-1 3h-5z" fill="' + ink + '"/>'; break;
      case 'roundhouse': o += '<path d="M-14 8V-2Q0 -12 14 -2V8Z" fill="#c46a4c" stroke="' + ink + '" stroke-width="1"/><path d="M-9 8v-6h5v6M-2 8v-7h5v7M5 8v-6h5v6" fill="' + ink + '"/>'; break;
      case 'shore': o += '<path d="M-14 6Q0 2 14 6V9H-14Z" fill="#4a8a9a"/><path d="M-8 2V-6h14V2Z" fill="#8a5a36" stroke="' + ink + '" stroke-width="1"/><path d="M-10 -6L-1 -11L8 -6Z" fill="#5d6670" stroke="' + ink + '" stroke-width="1"/><path d="M11 4V-10" stroke="' + ink + '" stroke-width="1.2" stroke-dasharray="2 1.5"/>'; break;
    }
    return o + '</g>';
  }
  function cellC(r, c) { return [GRID.x + (c + .5) * GRID.w / 5, GRID.y + (r + .5) * GRID.h / 2]; }

  function building() {
    var b = B, o = '';
    // רציף
    o += '<rect x="' + (b.x - 40) + '" y="' + (b.y - 4) + '" width="' + (b.w + 160) + '" height="52" fill="#b9ad98"/><rect x="' + (b.x - 40) + '" y="' + (b.y - 4) + '" width="' + (b.w + 160) + '" height="52" fill="url(#pCobble)" opacity=".35"/>';
    o += '<rect x="' + (b.x - 40) + '" y="' + (b.y + 44) + '" width="' + (b.w + 160) + '" height="6" fill="#e8dcc0"/><rect x="' + (b.x - 40) + '" y="' + (b.y + 42) + '" width="' + (b.w + 160) + '" height="3" fill="#f0c441" opacity=".8"/>';
    o += A.house(b.x, b.y, b.w, b.h, { wall: 'url(#pBrick)', roof: 'url(#pTiles)', roofH: 60, side: 40, chimney: true, chx: .15 });
    o += '<rect x="' + b.x + '" y="' + (b.y - b.h) + '" width="' + b.w + '" height="12" fill="#e8dcc0"/><rect x="' + b.x + '" y="' + (b.y - 14) + '" width="' + b.w + '" height="14" fill="#d8c9a8"/>';
    // שלט
    o += '<rect x="' + (b.x + 250) + '" y="' + (b.y - b.h - 46) + '" width="180" height="30" rx="4" fill="#1f3a2a" stroke="url(#gBrass)" stroke-width="3"/>' + A.txt(b.x + 340, b.y - b.h - 24, 'עיירת יוסף', 19, { fill: '#f6e6b0', weight: 800 });
    // שעון קטן על הגג
    o += '<circle cx="' + (b.x + 340) + '" cy="' + (b.y - b.h - 70) + '" r="13" fill="#fbf6e8" stroke="url(#gBrass)" stroke-width="3"/><path d="M' + (b.x + 340) + ' ' + (b.y - b.h - 70) + 'v-9M' + (b.x + 340) + ' ' + (b.y - b.h - 70) + 'l6 3" stroke="#111" stroke-width="1.6"/>';
    // כניסה ראשית
    o += '<rect x="' + (b.x + 166) + '" y="' + (b.y - 80) + '" width="54" height="80" fill="#e8dcc0"/><path d="M' + (b.x + 170) + ' ' + b.y + 'V' + (b.y - 60) + 'Q' + (b.x + 193) + ' ' + (b.y - 82) + ' ' + (b.x + 216) + ' ' + (b.y - 60) + 'V' + b.y + 'Z" fill="#4a2e18"/><path d="M' + (b.x + 193) + ' ' + (b.y - 72) + 'V' + b.y + '" stroke="#2a1a0e" stroke-width="2"/>';
    o += '<path d="M' + (b.x + 156) + ' ' + (b.y - 86) + 'h74l-8 -10h-58z" fill="#1f3a2a"/>';
    // חלונות קשתיים
    [470, 520, 570].forEach(function (dx) { o += A.window_(b.x + dx, b.y - 88, 26, 56, 'arch'); });
    o += A.window_(b.x + 270, b.y - 32, 14, 14, 'rect');
    return o;
  }
  // לוח היציאות: ציור קטר ושעון לכל שורה
  function depBoard() {
    var x = BOARD.x, y = BOARD.y, o = '';
    o += '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (BOARD.w + 8) + '" height="' + (BOARD.h + 8) + '" rx="3" fill="#2a1a10"/><rect x="' + x + '" y="' + y + '" width="' + BOARD.w + '" height="' + BOARD.h + '" fill="#1d2a24"/>';
    var rows = [['green', [9, 30]], ['red', [6, 0]], ['gold', [3, 45]], ['blue', [11, 15]]];
    rows.forEach(function (r, i) {
      var ry = y + 5 + i * 24;
      o += '<rect x="' + (x + 4) + '" y="' + ry + '" width="' + (BOARD.w - 8) + '" height="21" rx="2" fill="#26362e" stroke="#4a5a52" stroke-width=".6"/>';
      o += boardLoco(r[0], x + 40, ry + 16);
      o += miniClock(x + BOARD.w - 18, ry + 10.5, 8.6, r[1][0], r[1][1]);
    });
    return o;
  }
  function boardLoco(t, x, y) {
    var o = '<g transform="translate(' + x + ' ' + y + ')">', K = TRACK.LOCO[t], c = t === 'gold' ? '#f0c441' : K.c;
    o += '<circle cx="-18" cy="0" r="3" fill="#111"/><circle cx="-8" cy="0" r="3" fill="#111"/><circle cx="4" cy="0" r="3" fill="#111"/><circle cx="14" cy="0" r="3" fill="#111"/>';
    if (K.kind === 'steam') {
      o += '<rect x="-24" y="-12" width="12" height="11" fill="' + c + '"/><rect x="-25" y="-14" width="14" height="3" fill="#222"/><rect x="-12" y="-9" width="30" height="8" rx="4" fill="' + c + '"/><rect x="12" y="-16" width="4" height="8" fill="#222"/>';
      if (t === 'gold') o += '<circle cx="3" cy="-12" r="2.6" fill="#ffe08a" stroke="#8a5c0c" stroke-width=".6"/><path d="M20.5 -5.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#fff6c2" stroke="#8a5c0c" stroke-width=".4"/>';
      else o += '<rect x="12" y="-20" width="4" height="4" fill="#222"/>';
    } else if (K.kind === 'diesel') o += '<rect x="-24" y="-13" width="44" height="12" rx="2" fill="' + c + '"/><rect x="-21" y="-11" width="5" height="4" fill="#cfe3ef"/><rect x="13" y="-11" width="5" height="4" fill="#cfe3ef"/><path d="M-24 -6h44" stroke="#f0c441" stroke-width="1.2"/>';
    else o += '<rect x="-24" y="-13" width="44" height="12" rx="2" fill="' + c + '"/><rect x="-21" y="-11" width="5" height="4" fill="#cfe3ef"/><rect x="13" y="-11" width="5" height="4" fill="#cfe3ef"/><path d="M-8 -13l5 -6l5 6M-10 -19h14" stroke="#cfd5da" stroke-width="1.2" fill="none"/>';
    return o + '</g>';
  }
  function miniClock(x, y, r, h, m) {
    var o = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf6e8" stroke="#c99a3e" stroke-width="1.2"/>';
    for (var k = 0; k < 12; k++) { var a = k / 12 * 2 * Math.PI; o += '<path d="M' + f1(x + Math.sin(a) * r * .78) + ' ' + f1(y - Math.cos(a) * r * .78) + 'L' + f1(x + Math.sin(a) * r * .95) + ' ' + f1(y - Math.cos(a) * r * .95) + '" stroke="#2b1d12" stroke-width="' + (k % 3 ? .5 : 1.1) + '"/>'; }
    var ha = (h % 12 + m / 60) / 12 * 2 * Math.PI, ma = m / 60 * 2 * Math.PI;
    o += '<path d="M' + x + ' ' + y + 'L' + f1(x + Math.sin(ha) * r * .5) + ' ' + f1(y - Math.cos(ha) * r * .5) + '" stroke="#111" stroke-width="1.5" stroke-linecap="round"/>';
    o += '<path d="M' + x + ' ' + y + 'L' + f1(x + Math.sin(ma) * r * .8) + ' ' + f1(y - Math.cos(ma) * r * .8) + '" stroke="#111" stroke-width="1" stroke-linecap="round"/>';
    return o;
  }
  // מפת הקווים
  function lineMap() {
    var m = MAP, g = GRID, o = '', cut = 16;
    var frame = [[m.x + cut, m.y], [m.x + m.w, m.y], [m.x + m.w, m.y + m.h], [m.x, m.y + m.h], [m.x, m.y + cut]];
    o += '<path d="' + A.poly(frame) + 'Z" fill="#5a3a22" stroke="#2a1a0e" stroke-width="1.4"/>';
    o += '<path d="' + A.poly([[m.x + cut + 3, m.y + 4], [m.x + m.w - 4, m.y + 4], [m.x + m.w - 4, m.y + m.h - 4], [m.x + 4, m.y + m.h - 4], [m.x + 4, m.y + cut + 3]]) + 'Z" fill="#f2e8cf"/>';
    // הקווים בין הציורים
    o += '<path d="M' + cellC(0, 0)[0] + ' ' + cellC(0, 0)[1] + 'H' + cellC(0, 4)[0] + 'M' + cellC(1, 0)[0] + ' ' + cellC(1, 0)[1] + 'H' + cellC(1, 4)[0] + 'M' + cellC(0, 0)[0] + ' ' + cellC(0, 0)[1] + 'V' + cellC(1, 0)[1] + 'M' + cellC(0, 4)[0] + ' ' + cellC(0, 4)[1] + 'V' + cellC(1, 4)[1] + '" stroke="#b8302a" stroke-width="2" opacity=".5"/>';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) {
      var p = cellC(r, c);
      o += '<rect x="' + f1(p[0] - 14) + '" y="' + f1(p[1] - 14) + '" width="28" height="28" rx="3" fill="#fbf6ea" stroke="#8a7a5a" stroke-width=".8"/>' + pic(PLACES[r][c], p[0], p[1], .8);
    }
    // נורות
    o += '<g id="mapBulbs"></g>';
    o += '<g class="hot" data-act="lineMap" tabindex="0" role="button" aria-label="מפת הקווים"><rect x="' + m.x + '" y="' + m.y + '" width="' + m.w + '" height="' + m.h + '" fill="transparent"/></g>';
    o += '<g id="ticketOnMap"></g>';
    return o;
  }
  function bulbPos(r, c) { var p = cellC(r, c); return [p[0], r === 0 ? GRID.y - 7 : GRID.y + GRID.h + 7]; }
  function bulbs(lit) {
    var o = '';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) {
      var b = bulbPos(r, c), on = lit && lit.indexOf(PLACES[r][c]) >= 0;
      if (on) o += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="9" fill="url(#gGlow)"/>';
      o += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.2" fill="' + (on ? '#fff3a0' : '#8a8478') + '" stroke="#3a3026" stroke-width=".8"/>';
    }
    return o;
  }
  // הכרטיס המנוקב: correct = מונח בכיוון הנכון
  function ticketArt(cx, cy, s, rot, askew) {
    var g = GRID, w = g.w, h = g.h, cut = 14, o = '';
    var id = 'mT' + Math.round(cx) + Math.round(cy);
    o += '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="' + (-w) + '" y="' + (-h) + '" width="' + (2 * w) + '" height="' + (2 * h) + '"><rect x="' + (-w) + '" y="' + (-h) + '" width="' + (2 * w) + '" height="' + (2 * h) + '" fill="#fff"/>';
    HOLES.forEach(function (q) { o += '<circle cx="' + f1((q[1] + .5) * w / 5 - w / 2) + '" cy="' + f1((q[0] + .5) * h / 2 - h / 2) + '" r="11" fill="#000"/>'; });
    o += '</mask>';
    var shape = A.poly([[-w / 2 + cut, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2 + cut]]) + 'Z';
    o += '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') rotate(' + (rot + (askew || 0)) + ') scale(' + s + ')">';
    o += '<path d="' + shape + '" fill="#000" opacity=".25" transform="translate(2 3)" mask="url(#' + id + ')"/>';
    o += '<path d="' + shape + '" fill="#efe2bf" stroke="#8a6a3a" stroke-width="1" mask="url(#' + id + ')"/>';
    o += '<path d="M' + (-w / 2 + 6) + ' ' + (h / 2 - 8) + 'H' + (w / 2 - 6) + '" stroke="#b8302a" stroke-width="1.4" stroke-dasharray="3 3" mask="url(#' + id + ')"/>';
    o += '<g mask="url(#' + id + ')" transform="translate(' + f1(w / 2 - 22) + ' ' + f1(-h / 2 + 10) + ') scale(.5)">' + '<path d="M-14 0h28" stroke="#5a3a22" stroke-width="3"/><circle cx="-8" cy="4" r="3" fill="#5a3a22"/><circle cx="8" cy="4" r="3" fill="#5a3a22"/><rect x="-14" y="-12" width="14" height="10" fill="#5a3a22"/><rect x="0" y="-8" width="14" height="7" rx="3" fill="#5a3a22"/></g>';
    HOLES.forEach(function (q) { o += '<circle cx="' + f1((q[1] + .5) * w / 5 - w / 2) + '" cy="' + f1((q[0] + .5) * h / 2 - h / 2) + '" r="11" fill="none" stroke="#8a6a3a" stroke-width="1"/>'; });
    return o + '</g>';
  }
  function ticketOnMap(S) {
    if (!S.ticketOn) return '';
    var c = [GRID.x + GRID.w / 2, GRID.y + GRID.h / 2];
    if (S.ticketRight) return ticketArt(c[0], c[1], 1, 0, 0) + '<g class="hot" data-act="ticketMap" tabindex="0" role="button" aria-label="כרטיס"><rect x="' + GRID.x + '" y="' + GRID.y + '" width="' + GRID.w + '" height="' + GRID.h + '" fill="transparent"/></g>';
    return ticketArt(c[0] + 3, c[1] - 4, 1, 180, 3) + '<g class="hot" data-act="ticketMap" tabindex="0" role="button" aria-label="כרטיס"><rect x="' + GRID.x + '" y="' + GRID.y + '" width="' + GRID.w + '" height="' + GRID.h + '" fill="transparent"/></g>';
  }

  // מכונת הכרטיסים
  function ticketMachine(S) {
    var x = TM.x, y = TM.y, o = A.gshadow(x + 16, y + 2, 26, 6, .3);
    o += '<rect x="' + (x - 20) + '" y="' + (y - 70) + '" width="40" height="70" rx="4" fill="#7a1d18"/><rect x="' + (x - 20) + '" y="' + (y - 70) + '" width="40" height="70" rx="4" fill="url(#gTower)" opacity=".6"/>';
    o += '<path d="M' + (x - 22) + ' ' + (y - 70) + 'q22 -16 44 0z" fill="url(#gBrass)"/>';
    o += '<rect x="' + (x - 14) + '" y="' + (y - 60) + '" width="28" height="22" rx="2" fill="#f2e8cf" stroke="#c99a3e" stroke-width="1.2"/>';
    // חריץ בצורת כוכב
    var sp = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3 : 6.4; sp += (i ? 'L' : 'M') + f1(x + Math.cos(a) * r) + ' ' + f1(y - 49 + Math.sin(a) * r); }
    o += '<path d="' + sp + 'Z" fill="#1a120c" stroke="#7a5516" stroke-width="1"/>';
    if (S.starIn) o += TOWN.starToken(x, y - 49, .48);
    o += '<g class="hot" data-act="tmSlot" tabindex="0" role="button" aria-label="חריץ"><rect x="' + (x - 15) + '" y="' + (y - 62) + '" width="30" height="26" fill="transparent"/></g>';
    // פתח יציאה
    o += '<rect x="' + (x - 12) + '" y="' + (y - 22) + '" width="24" height="5" rx="1" fill="#1a120c"/>';
    if (S.ticketOut && !S.ticketTaken) o += '<g class="hot" data-act="ticketTake" tabindex="0" role="button" aria-label="כרטיס"><rect x="' + (x - 18) + '" y="' + (y - 22) + '" width="36" height="24" fill="transparent"/><path d="M' + (x - 10) + ' ' + (y - 20) + 'h20v14h-14l-6 -5z" fill="#efe2bf" stroke="#8a6a3a" stroke-width=".8"/><circle cx="' + (x - 2) + '" cy="' + (y - 14) + '" r="2" fill="#1a120c"/></g>';
    // ידית סיבוב
    o += '<g class="hot" data-act="tmCrank" tabindex="0" role="button" aria-label="ידית"><rect x="' + (x + 16) + '" y="' + (y - 52) + '" width="26" height="30" fill="transparent"/><circle cx="' + (x + 22) + '" cy="' + (y - 36) + '" r="4" fill="#3a3a3e"/><g id="tmCrankArm" style="transform-origin:' + (x + 22) + 'px ' + (y - 36) + 'px;transition:transform .5s"><path d="M' + (x + 22) + ' ' + (y - 36) + 'v-12" stroke="#2a2a2e" stroke-width="3"/><rect x="' + (x + 22) + '" y="' + (y - 51) + '" width="9" height="5" rx="2" fill="#7a4a24"/></g></g>';
    return o;
  }

  // חדר מנהל התחנה והכספת
  var SAFE = { x: DOOR.x + DOOR.w / 2, y: DOOR.y - 14, w: 50, h: 46 };
  function symbolIcon(k, x, y, s, col) {
    if (k === 'boat') return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + col + '"><path d="M-8 4h16l-3 4h-10z"/><path d="M-1 3V-10l7 12z" fill="none" stroke="' + col + '" stroke-width="1"/><path d="M0 -10l7 11h-7z" fill="#fbf6e8" stroke="' + col + '" stroke-width=".6"/><path d="M0.4 -6.5h2.6M0.4 -2.8h5M0.4 0.2h6.4" stroke="#c0392b" stroke-width="1.5"/></g>';
    if (k === 'tower') return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * .7) + ')">' + TOWN.towerIcon(col) + '</g>';
    if (k === 'cart') return MOUNT.cartIcon(x, y, s * .8, col);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * .55) + ')">' + NORTH.millIcon(col) + '</g>';
  }
  function office(S) {
    var d = DOOR, o = '', x = d.x, y = d.y;
    o += '<rect x="' + (x - 6) + '" y="' + (y - d.h - 6) + '" width="' + (d.w + 12) + '" height="' + (d.h + 6) + '" fill="#e8dcc0"/>';
    o += '<rect x="' + (x + 6) + '" y="' + (y - d.h - 22) + '" width="' + (d.w - 12) + '" height="12" rx="2" fill="#1f3a2a"/><g transform="translate(' + (x + d.w / 2) + ' ' + (y - d.h - 16) + ')"><path d="M-7 2h14v-3q-7 -5 -14 0z" fill="#f6e6b0"/><path d="M-8 2h16" stroke="#f6e6b0" stroke-width="1.4"/></g>';
    if (!S.officeOpen) {
      o += '<rect x="' + x + '" y="' + (y - d.h) + '" width="' + d.w + '" height="' + d.h + '" fill="#4a2e18"/><rect x="' + (x + 6) + '" y="' + (y - d.h + 6) + '" width="' + (d.w - 12) + '" height="24" fill="url(#gGlass)" opacity=".7"/><rect x="' + (x + 6) + '" y="' + (y - 38) + '" width="' + (d.w - 12) + '" height="30" fill="#000" opacity=".15"/>';
      o += '<circle cx="' + (x + d.w - 8) + '" cy="' + (y - 34) + '" r="2.6" fill="url(#gBrass)"/>';
      o += '<g class="hot" data-act="officeDoor" tabindex="0" role="button" aria-label="דלת"><rect x="' + x + '" y="' + (y - d.h) + '" width="' + d.w + '" height="' + d.h + '" fill="transparent"/></g>';
      return o;
    }
    // פנים החדר
    o += '<rect x="' + x + '" y="' + (y - d.h) + '" width="' + d.w + '" height="' + d.h + '" fill="#6a5440"/><rect x="' + x + '" y="' + (y - 12) + '" width="' + d.w + '" height="12" fill="#4a3424"/>';
    o += '<rect x="' + (x + 2) + '" y="' + (y - d.h + 4) + '" width="10" height="14" fill="#efe4c8"/><path d="M' + (x + 4) + ' ' + (y - d.h + 8) + 'h6M' + (x + 4) + ' ' + (y - d.h + 11) + 'h6" stroke="#8a7a5a" stroke-width=".8"/>';
    o += safe(S);
    o += '<g data-hide="officeLit"><rect x="' + x + '" y="' + (y - d.h) + '" width="' + d.w + '" height="' + d.h + '" fill="#050403" opacity=".95"/></g>';
    if (!S.officeLit) o += '<g class="hot" data-act="officeRoom" tabindex="0" role="button" aria-label="החדר"><rect x="' + x + '" y="' + (y - d.h) + '" width="' + d.w + '" height="' + (d.h - 52) + '" fill="transparent"/></g>';
    // דלת פתוחה
    o += '<path d="M' + (x + d.w) + ' ' + y + 'l14 8v' + (-d.h) + 'l-14 -8z" fill="#4a2e18"/><path d="M' + (x + d.w + 3) + ' ' + (y - d.h + 8) + 'l8 4v20l-8 -4z" fill="url(#gGlass)" opacity=".6"/>';
    return o;
  }
  function safe(S) {
    var s = SAFE, x = s.x - s.w / 2, y = s.y - s.h, o = '';
    o += '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (s.w + 4) + '" height="' + (s.h + 4) + '" rx="3" fill="#1e2226"/><rect x="' + x + '" y="' + y + '" width="' + s.w + '" height="' + s.h + '" rx="2" fill="url(#gSteel)"/>';
    var syms = ['boat', 'tower', 'cart', 'mill'], cols = ['#1d4f8f', '#7a1d18', '#2f6b3a', '#7a5516'];
    if (S.safeOpen) {
      o += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (s.w - 8) + '" height="' + (s.h - 8) + '" fill="#1a1a1c"/>';
      if (!S.keyMainTaken) o += '<g class="hot" data-act="mainKey" tabindex="0" role="button" aria-label="מפתח"><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (s.w - 8) + '" height="' + (s.h - 8) + '" fill="transparent"/>' + mainKey(s.x, y + s.h / 2 + 2, .75) + '</g>';
      o += '<path d="M' + (x + s.w) + ' ' + y + 'l16 6v' + s.h + 'l-16 -6z" fill="url(#gSteel)"/><path d="M' + (x + s.w) + ' ' + y + 'l16 6v' + s.h + 'l-16 -6z" fill="#000" opacity=".2"/>';
      return o;
    }
    for (var i = 0; i < 4; i++) {
      var cx = x + 7 + i * 12;
      o += '<circle cx="' + cx + '" cy="' + (y + 10) + '" r="5.2" fill="#fbf6e8" stroke="#c99a3e" stroke-width="1.1"/>' + symbolIcon(syms[i], cx, y + 10.5, .42, cols[i]);
      o += '<rect x="' + (cx - 4.6) + '" y="' + (y + 19) + '" width="9.2" height="16" rx="1.5" fill="#2a2a2e"/><rect x="' + (cx - 3.6) + '" y="' + (y + 20.5) + '" width="7.2" height="13" fill="#ece6d6"/>';
      o += '<text class="f-print" x="' + cx + '" y="' + (y + 31) + '" font-size="10" font-weight="800" text-anchor="middle" fill="#1a1a1a">' + S.safe[i] + '</text>';
      o += '<g class="hot" data-act="safeWheel" data-i="' + i + '" tabindex="0" role="button" aria-label="גלגל ספרות ' + (i + 1) + '"><rect x="' + (cx - 6) + '" y="' + (y + 16) + '" width="12" height="22" fill="transparent"/></g>';
    }
    o += '<circle cx="' + s.x + '" cy="' + (y + s.h - 5) + '" r="2.6" fill="#8a9299" stroke="#3a3a3e" stroke-width=".6"/>';
    return o;
  }
  function mainKey(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-2 0H20M14 0v5M18 0v4" stroke="url(#gBrass)" stroke-width="3" stroke-linecap="round"/><g transform="translate(-12 2)"><rect x="-10" y="-10" width="8" height="8" fill="#c99a3e"/><rect x="-2" y="-7" width="12" height="6" rx="3" fill="#e0b04a"/><rect x="5" y="-12" width="3" height="5" fill="#c99a3e"/><circle cx="-6" cy="0" r="2.4" fill="#7a5516"/><circle cx="4" cy="0" r="2.4" fill="#7a5516"/></g></g>';
  }

  function extras() {
    var o = '';
    // מגדל המים
    var wx = 1900, wy = 1420;
    o += A.gshadow(wx + 30, wy + 4, 40, 9, .3);
    [[-18, 0], [18, 0]].forEach(function (l) { o += '<path d="M' + (wx + l[0]) + ' ' + wy + 'L' + (wx + l[0] * .7) + ' ' + (wy - 60) + '" stroke="#3a3a3e" stroke-width="4"/>'; });
    o += '<path d="M' + (wx - 18) + ' ' + (wy - 20) + 'L' + (wx + 12) + ' ' + (wy - 50) + 'M' + (wx + 18) + ' ' + (wy - 20) + 'L' + (wx - 12) + ' ' + (wy - 50) + '" stroke="#3a3a3e" stroke-width="1.6"/>';
    o += '<path d="M' + (wx - 24) + ' ' + (wy - 60) + 'h48v-36h-48z" fill="url(#pVPlanks)"/><path d="M' + (wx + 10) + ' ' + (wy - 60) + 'h14v-36h-14z" fill="#000" opacity=".25"/><path d="M' + (wx - 24) + ' ' + (wy - 70) + 'h48M' + (wx - 24) + ' ' + (wy - 86) + 'h48" stroke="#2a2a2e" stroke-width="2"/>';
    o += '<path d="M' + (wx - 28) + ' ' + (wy - 96) + 'L' + wx + ' ' + (wy - 114) + 'L' + (wx + 28) + ' ' + (wy - 96) + 'Z" fill="url(#pTilesG)"/>';
    o += '<path d="M' + (wx - 24) + ' ' + (wy - 70) + 'q-22 0 -24 26" stroke="#3a3a3e" stroke-width="4" fill="none"/><path d="M' + (wx - 48) + ' ' + (wy - 44) + 'v4" stroke="#2a2a2e" stroke-width="2"/><path d="M' + (wx - 10) + ' ' + (wy - 70) + 'v30" stroke="#888" stroke-width="1"/><circle cx="' + (wx - 10) + '" cy="' + (wy - 38) + '" r="2" fill="#888"/>';
    // עגלת מזוודות
    var lx = 1290, ly = 1446;
    o += A.gshadow(lx + 14, ly + 2, 24, 5, .3) + '<rect x="' + (lx - 20) + '" y="' + (ly - 8) + '" width="44" height="5" fill="#5a3a22"/><circle cx="' + (lx - 14) + '" cy="' + ly + '" r="4" fill="#2a2a2a"/><circle cx="' + (lx + 18) + '" cy="' + ly + '" r="4" fill="#2a2a2a"/><path d="M' + (lx + 24) + ' ' + (ly - 6) + 'l12 -10" stroke="#2a2a2a" stroke-width="2"/>';
    o += '<rect x="' + (lx - 18) + '" y="' + (ly - 24) + '" width="22" height="16" rx="2" fill="#7a4a24"/><circle cx="' + (lx - 10) + '" cy="' + (ly - 18) + '" r="3" fill="#f0c441"/><rect x="' + (lx + 4) + '" y="' + (ly - 20) + '" width="18" height="12" rx="2" fill="#2a5a7a"/><rect x="' + (lx + 8) + '" y="' + (ly - 18) + '" width="6" height="4" fill="#fff" opacity=".8"/><rect x="' + (lx - 12) + '" y="' + (ly - 34) + '" width="18" height="10" rx="2" fill="#8a2a2a"/><path d="M' + (lx - 6) + ' ' + (ly - 34) + 'q3 -4 6 0" stroke="#3a1a10" stroke-width="1.2" fill="none"/>';
    // ספסלים ונוסעים
    [[1560, 1440], [1450, 1442]].forEach(function (bnc, k) {
      o += '<rect x="' + (bnc[0] - 22) + '" y="' + (bnc[1] - 12) + '" width="44" height="5" fill="#7a5030"/><rect x="' + (bnc[0] - 22) + '" y="' + (bnc[1] - 22) + '" width="44" height="4" fill="#6a4424"/><path d="M' + (bnc[0] - 18) + ' ' + bnc[1] + 'v-8M' + (bnc[0] + 18) + ' ' + bnc[1] + 'v-8" stroke="#2a2a2e" stroke-width="2"/>';
    });
    o += A.person(1440, 1448, 1, '#5a7a9a', { hat: '#3a2a1e' }) + A.person(1462, 1446, .8, '#e0a050') + A.person(1570, 1448, 1, '#8a3a5a', { hair: '#2a1a10' }) + A.person(1726, 1448, 1, '#3a5a3a');
    // פעמון הרציף
    var bx = 1790, by = 1440;
    o += '<path d="M' + bx + ' ' + by + 'V' + (by - 54) + 'h14" stroke="#2a2a2e" stroke-width="3"/>';
    o += '<g class="hot" data-act="atm" data-i="platBell" tabindex="0" role="button" aria-label="פעמון"><rect x="' + (bx - 2) + '" y="' + (by - 60) + '" width="26" height="30" fill="transparent"/><g id="platBell" style="transform-origin:' + (bx + 12) + 'px ' + (by - 54) + 'px"><path d="M' + (bx + 4) + ' ' + (by - 36) + 'Q' + (bx + 5) + ' ' + (by - 52) + ' ' + (bx + 12) + ' ' + (by - 52) + 'Q' + (bx + 19) + ' ' + (by - 52) + ' ' + (bx + 20) + ' ' + (by - 36) + 'Z" fill="url(#gBrass)"/><circle cx="' + (bx + 12) + '" cy="' + (by - 34) + '" r="2" fill="#7a5516"/></g></g>';
    return o;
  }

  function build() {
    return building() + depBoard() + lineMap() + '<g id="tmachine"></g><g id="office"></g>' + extras();
  }
  function placeAt(p) { var g = GRID; return p.x > MAP.x - 20 && p.x < MAP.x + MAP.w + 20 && p.y > MAP.y - 20 && p.y < MAP.y + MAP.h + 20; }
  return { build: build, office: office, ticketMachine: ticketMachine, ticketOnMap: ticketOnMap, bulbs: bulbs, ticketArt: ticketArt, pic: pic, mainKey: mainKey, symbolIcon: symbolIcon, miniClock: miniClock, PLACES: PLACES, placeAt: placeAt, MAP: MAP, DOOR: DOOR, SAFE: SAFE };
})();
