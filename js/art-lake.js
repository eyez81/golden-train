/* הזהבית – קרקע הדיורמה, האגם, הגשר ובית הסירות */
var LAKE = (function () {
  var A = ART, f1 = A.f1, L = LAYOUT;

  // קו החוף (סגור)
  var SHORE = [[262, 806], [400, 778], [560, 782], [700, 792], [800, 818], [838, 880], [826, 980], [796, 1062], [740, 1120], [700, 1178], [690, 1250], [650, 1312], [560, 1338], [468, 1322], [402, 1282], [372, 1222], [334, 1176], [272, 1140], [236, 1076], [222, 982], [230, 884]];
  var SWAN = [468, 1166];
  var BOATS = [
    { x: 392, y: 905, sail: 'stripes', flag: 6, s: 1.05, seed: 3 },
    { x: 604, y: 968, sail: 'triangle', flag: 4, s: .95, seed: 5 },
    { x: 330, y: 1062, sail: 'plain', flag: 7, s: .9, seed: 9 }
  ];

  // ---------- קרקע כללית ----------
  function ground() {
    var o = '';
    o += '<rect x="0" y="0" width="3000" height="' + L.DIO_H + '" fill="url(#pGrass)"/>';
    // כתמי גוון: אור וצל על הדשא
    var r = A.rng(77);
    for (var i = 0; i < 70; i++) {
      var x = r() * 3000, y = r() * L.DIO_H, rx = 80 + r() * 220, ry = rx * (.4 + r() * .3);
      o += '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="' + (r() > .5 ? '#9bbb52' : '#2f4a17') + '" opacity="' + f1(.08 + r() * .12) + '" filter="url(#soft)"/>';
    }
    o += '<rect x="0" y="0" width="3000" height="' + L.DIO_H + '" fill="url(#pMeadow)" opacity=".28"/>';
    return o;
  }

  function shorePath() { return A.smooth(SHORE, true); }

  // ---------- האגם ----------
  function lake() {
    var d = shorePath(), o = '';
    o += '<clipPath id="cLake"><path d="' + d + '"/></clipPath>';
    // חוף בוצי וחלוקים
    o += '<path d="' + d + '" fill="#8c7a55" stroke="#a48d62" stroke-width="30" stroke-linejoin="round"/>';
    o += '<path d="' + d + '" fill="none" stroke="#6e6040" stroke-width="12" stroke-linejoin="round" opacity=".7"/>';
    var r = A.rng(41);
    var pts = A.sample(SHORE.concat([SHORE[0]]), 9);
    pts.forEach(function (p, i) {
      if (r() < .45) o += '<ellipse cx="' + f1(p[0] + (r() - .5) * 18) + '" cy="' + f1(p[1] + (r() - .5) * 14) + '" rx="' + f1(2 + r() * 4) + '" ry="' + f1(1.5 + r() * 2.5) + '" fill="hsl(35 8% ' + f1(55 + r() * 25) + '%)"/>';
    });
    // מים: עומק
    o += '<g clip-path="url(#cLake)">';
    o += '<path d="' + d + '" fill="url(#gLake)"/>';
    o += '<path d="' + d + '" fill="none" stroke="#9cc7b3" stroke-width="34" opacity=".45" filter="url(#soft)" transform="translate(-6,-8)"/>';
    o += '<path d="' + d + '" fill="none" stroke="#c8e0c8" stroke-width="8" opacity=".5" filter="url(#soft2)"/>';
    // צל החוף הצפוני והמערבי על המים (האור מצפון־מערב)
    o += '<path d="' + d + '" fill="none" stroke="#0f2a24" stroke-width="40" opacity=".35" filter="url(#soft)" transform="translate(10,14)" clip-path="url(#cLake)"/>';
    o += '<rect x="200" y="760" width="680" height="600" fill="url(#pWater)" opacity=".9"/>';
    // ברק השמש
    o += '<ellipse cx="520" cy="930" rx="160" ry="60" fill="#fff" opacity=".07" filter="url(#soft)"/>';
    for (var j = 0; j < 40; j++) { var x = 300 + r() * 440, y = 840 + r() * 320; o += '<path d="M' + f1(x) + ' ' + f1(y) + 'h' + f1(6 + r() * 14) + '" stroke="#f4fbf6" stroke-width="1.3" opacity="' + f1(.3 + r() * .5) + '" stroke-linecap="round"/>'; }
    // עלי נופר
    [[300, 1120], [312, 1130], [290, 1108], [760, 1090], [772, 1102], [700, 1140], [255, 960], [266, 948]].forEach(function (q, i) {
      o += '<path d="M' + q[0] + ' ' + q[1] + 'm-7 0a7 4.5 0 1 0 14 0l-7 0z" fill="hsl(' + (95 + i * 4) + ' 45% ' + (30 + (i % 3) * 5) + '%)" stroke="#20401a" stroke-width=".6"/>' + (i % 3 === 0 ? '<circle cx="' + (q[0] + 2) + '" cy="' + (q[1] - 2) + '" r="2.4" fill="#f6dbe6"/><circle cx="' + (q[0] + 2) + '" cy="' + (q[1] - 2.6) + '" r="1" fill="#f5d84a"/>' : '');
    });
    o += '</g>';
    return o;
  }

  // ---------- קנים ----------
  function reeds(x, y, n, seed) {
    var r = A.rng(seed), o = '';
    for (var i = 0; i < n; i++) {
      var bx = x + (r() - .5) * 40, by = y + (r() - .5) * 12, h = 16 + r() * 20, lean = 3 + r() * 5; // נוטים מזרחה ברוח
      o += '<path d="M' + f1(bx) + ' ' + f1(by) + 'q' + f1(lean * .4) + ' ' + f1(-h * .6) + ' ' + f1(lean) + ' ' + f1(-h) + '" stroke="hsl(' + f1(70 + r() * 25) + ' 40% ' + f1(26 + r() * 18) + '%)" stroke-width="1.3" fill="none"/>';
      if (r() < .3) o += '<ellipse cx="' + f1(bx + lean * .9) + '" cy="' + f1(by - h * .85) + '" rx="1.6" ry="4.5" fill="#5a3a1e" transform="rotate(' + f1(lean * 2) + ' ' + f1(bx + lean) + ' ' + f1(by - h * .85) + ')"/>';
    }
    return o;
  }

  // ---------- גשר האבן ----------
  function bridgePts() {
    var all = A.sample(L.PATHS.s1a, 4), out = [];
    all.forEach(function (p) { if (p[0] <= 712 && p[0] >= 334 && p[1] > 1150) out.push(p); });
    return out;
  }
  function bridge() {
    var P = bridgePts(), o = '', N = offset(P, -21), S_ = offset(P, 21), H = 74;
    function offset(p, k) { return A.offset(p, k); }
    // צל הגשר על המים
    var sh = S_.map(function (p) { return [p[0] + 26, p[1] + H + 14]; });
    o += '<path d="' + A.poly(S_.concat(sh.slice().reverse())) + 'Z" fill="#0d2a2a" opacity=".35" filter="url(#soft2)"/>';
    // חזית דרומית
    var face = S_.concat(S_.slice().reverse().map(function (p) { return [p[0], p[1] + H]; }));
    o += '<clipPath id="cBridgeFace"><path d="' + A.poly(face) + 'Z"/></clipPath>';
    o += '<g clip-path="url(#cBridgeFace)">';
    o += '<path d="' + A.poly(face) + 'Z" fill="url(#pStone)"/>';
    o += '<path d="' + A.poly(face) + 'Z" fill="#6b5a44" opacity=".22"/>';
    // שורות אבן
    var courses = '', r = A.rng(23);
    for (var c = 1; c < 7; c++) {
      var row = S_.map(function (p) { return [p[0], p[1] + c * (H / 7)]; });
      courses += 'M' + A.poly(row).slice(1);
      for (var k = 0; k < row.length - 1; k += 3 + (c % 2)) { var q = row[k]; courses += 'M' + f1(q[0]) + ' ' + f1(q[1]) + 'v' + f1(-H / 7); }
    }
    o += '<path d="' + courses + '" stroke="#5a4c3a" stroke-width="1.1" fill="none" opacity=".55"/>';
    o += '<path d="' + courses + '" stroke="#efe4cf" stroke-width=".7" fill="none" opacity=".35" transform="translate(0,1.2)"/>';
    // קשתות
    var arches = [[628, 44], [520, 48], [414, 44]];
    arches.forEach(function (a) {
      var top = yAt(S_, a[0]), cx = a[0], w = a[1], base = top + H + 2, rise = H * .78;
      var arch = 'M' + f1(cx - w) + ' ' + f1(base) + 'V' + f1(base - rise * .45) + 'C' + f1(cx - w) + ' ' + f1(base - rise * 1.05) + ' ' + f1(cx + w) + ' ' + f1(base - rise * 1.05) + ' ' + f1(cx + w) + ' ' + f1(base - rise * .45) + 'V' + f1(base) + 'Z';
      // אבני קשת
      var vs = '';
      for (var t = 0; t <= 12; t++) {
        var ang = Math.PI + t / 12 * Math.PI, ix = cx + Math.cos(ang) * w, iy = base - rise * .45 + Math.sin(ang) * rise * .58;
        vs += 'M' + f1(ix) + ' ' + f1(iy) + 'L' + f1(cx + Math.cos(ang) * (w + 9)) + ' ' + f1(base - rise * .45 + Math.sin(ang) * (rise * .58 + 9));
      }
      o += '<path d="M' + f1(cx - w - 9) + ' ' + f1(base) + 'V' + f1(base - rise * .45) + 'C' + f1(cx - w - 9) + ' ' + f1(base - rise * 1.05 - 12) + ' ' + f1(cx + w + 9) + ' ' + f1(base - rise * 1.05 - 12) + ' ' + f1(cx + w + 9) + ' ' + f1(base - rise * .45) + 'V' + f1(base) + 'Z" fill="#c4b393"/>';
      o += '<path d="' + vs + '" stroke="#5f503d" stroke-width="1.2"/>';
      o += '<path d="' + arch + '" fill="url(#gArch)"/>';
      o += '<path d="M' + f1(cx - w * .6) + ' ' + f1(base - 4) + 'h' + f1(w * .5) + 'M' + f1(cx + w * .1) + ' ' + f1(base - 8) + 'h' + f1(w * .35) + '" stroke="#bfe3da" stroke-width="1.2" opacity=".6"/>';
      // אזוב ורטיבות בבסיס
      o += '<rect x="' + f1(cx - w - 12) + '" y="' + f1(base - 7) + '" width="' + f1(2 * w + 24) + '" height="9" fill="#3d5a2a" opacity=".45" filter="url(#soft2)"/>';
    });
    // אור עליון וצל תחתון של החזית
    o += '<path d="' + A.poly(S_) + '" stroke="#f3ead8" stroke-width="3" fill="none" opacity=".5"/>';
    o += '</g>';
    // רגלי הגשר במים: השתקפות
    arches.forEach(function (a, i) {
      var top = yAt(S_, a[0]);
      o += '<path d="M' + f1(a[0] - a[1]) + ' ' + f1(top + H + 3) + 'Q' + f1(a[0]) + ' ' + f1(top + H + 30) + ' ' + f1(a[0] + a[1]) + ' ' + f1(top + H + 3) + '" fill="#0f2626" opacity=".3"/>';
    });
    // משטח עליון
    var deck = N.concat(S_.slice().reverse());
    o += '<path d="' + A.poly(deck) + 'Z" fill="url(#pStone)"/>';
    o += '<path d="' + A.poly(deck) + 'Z" fill="#8f8068" opacity=".35"/>';
    // מעקות (קירות נמוכים)
    o += parapet(offset(P, -19), 7, true) + '';
    return o + '<g id="bridgeParapetFront">' + parapet(offset(P, 19), 7, false) + '</g>';
  }
  function parapet(p, h, back) {
    var top = p.map(function (q) { return [q[0], q[1] - h]; }), o = '';
    o += '<path d="' + A.poly(p.concat(top.slice().reverse())) + 'Z" fill="' + (back ? '#a8987c' : '#c9b99a') + '"/>';
    o += '<path d="' + A.poly(top) + '" stroke="#e9dfca" stroke-width="3.2" fill="none"/>';
    o += '<path d="' + A.poly(top) + '" stroke="#7a6a52" stroke-width="1" fill="none" transform="translate(0,2)"/>';
    var j = ''; for (var i = 0; i < p.length; i += 4) j += 'M' + f1(p[i][0]) + ' ' + f1(p[i][1]) + 'V' + f1(p[i][1] - h);
    return o + '<path d="' + j + '" stroke="#6a5b45" stroke-width=".9" opacity=".6"/>';
  }
  function yAt(P, x) { var best = P[0]; P.forEach(function (p) { if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; }); return best[1]; }

  // פער המסילה: אבק וטביעות 6 אדנים בקשת
  function gapPts() { var P = A.sample(L.PATHS.s1a, 2); return P.filter(function (p) { return p[1] > 1150 && p[0] >= L.GAP[0] && p[0] <= L.GAP[1]; }); }
  function gap() {
    var P = gapPts(), o = '';
    var N = A.offset(P, -16), S_ = A.offset(P, 16);
    // אבק בהיר על אבני הגשר
    o += '<path d="' + A.poly(N.concat(S_.slice().reverse())) + 'Z" fill="#cdbf9f"/>';
    o += '<path d="' + A.poly(N.concat(S_.slice().reverse())) + 'Z" fill="url(#pDirt)" opacity=".25"/>';
    // שש טביעות אדנים לאורך הקשת
    var len = A.lengthOf(P), step = len / 6, acc = 0, k = 0, imp = '';
    for (var i = 1; i < P.length && k < 6; i++) {
      var a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (acc + l >= step * (k + .5) && k < 6) {
        var t = (step * (k + .5) - acc) / l, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l;
        var q = [[x - dy * 12 - dx * 2.6, y + dx * 12 - dy * 2.6], [x + dy * 12 - dx * 2.6, y - dx * 12 - dy * 2.6], [x + dy * 12 + dx * 2.6, y - dx * 12 + dy * 2.6], [x - dy * 12 + dx * 2.6, y + dx * 12 + dy * 2.6]];
        imp += '<path d="' + A.poly(q) + 'Z" fill="#6e5c44" opacity=".85"/>';
        imp += '<path d="M' + f1(q[0][0]) + ' ' + f1(q[0][1]) + 'L' + f1(q[1][0]) + ' ' + f1(q[1][1]) + '" stroke="#5e4f3a" stroke-width="1.2" opacity=".8"/>';
        imp += '<path d="M' + f1(q[3][0]) + ' ' + f1(q[3][1]) + 'L' + f1(q[2][0]) + ' ' + f1(q[2][1]) + '" stroke="#f4ead2" stroke-width="1" opacity=".8"/>';
        k++;
      }
      acc += l;
    }
    o += imp;
    // קצוות הפסים הקטועים
    [P[0], P[P.length - 1]].forEach(function (e, j) {
      var q = j ? P[P.length - 2] : P[1], dx = q[0] - e[0], dy = q[1] - e[1], L2 = Math.hypot(dx, dy); dx /= L2; dy /= L2;
      [6.5, -6.5].forEach(function (off) { o += '<rect x="' + f1(e[0] - dy * off - 1.6) + '" y="' + f1(e[1] + dx * off - 1.6) + '" width="3.2" height="3.2" fill="#9aa2a8" stroke="#3a3836" stroke-width=".6"/>'; });
    });
    return o;
  }
  // סוללות עפר בקצות הגשר
  function abutments() {
    var o = '';
    [[690, 1232, 1], [352, 1222, -1]].forEach(function (e) {
      var x = e[0], y = e[1], d = e[2];
      o += '<path d="M' + (x - d * 4) + ' ' + (y + 18) + 'L' + (x + d * 40) + ' ' + (y + 22) + 'L' + (x + d * 34) + ' ' + (y + 96) + 'Q' + (x + d * 6) + ' ' + (y + 104) + ' ' + (x - d * 6) + ' ' + (y + 92) + 'Z" fill="#6f8a3a"/>';
      o += '<path d="M' + (x - d * 4) + ' ' + (y + 18) + 'L' + (x + d * 40) + ' ' + (y + 22) + 'L' + (x + d * 34) + ' ' + (y + 96) + 'Q' + (x + d * 6) + ' ' + (y + 104) + ' ' + (x - d * 6) + ' ' + (y + 92) + 'Z" fill="url(#pGrass)" opacity=".8"/>';
      o += '<path d="M' + (x - d * 4) + ' ' + (y + 18) + 'L' + (x - d * 6) + ' ' + (y + 92) + '" stroke="#2a3a14" stroke-width="5" opacity=".35"/>';
    });
    return o;
  }
  // ---------- בית הסירות ----------
  var BH = { x: 728, y: 852, w: 146, d: 84, h: 64 }; // y = קו אחורי, הקדמי = y+d
  function boathouse() {
    var b = BH, o = '', fy = b.y + b.d, ey = fy - b.h; // קו הקרקע הקדמי וקו המרזב
    o += '<path d="M' + (b.x + b.w) + ' ' + fy + 'l60 10l20 -70l-60 -20z" fill="#142208" opacity=".25" filter="url(#soft2)"/>';
    // רצפת קרשים ומים בפנים
    o += '<rect x="' + b.x + '" y="' + (ey) + '" width="' + b.w + '" height="' + (b.h) + '" fill="#2a2016"/>';
    // קיר אחורי פנימי (רואים אותו מתחת לגגון)
    o += '<rect x="' + (b.x + 4) + '" y="' + (ey) + '" width="' + (b.w - 8) + '" height="' + (b.h - 16) + '" fill="url(#pVPlanks)"/>';
    o += '<rect x="' + (b.x + 4) + '" y="' + (ey) + '" width="' + (b.w - 8) + '" height="' + (b.h - 16) + '" fill="#000" opacity=".25"/>';
    // מתלה משוטים וחבל
    o += '<path d="M' + (b.x + 12) + ' ' + (ey + 8) + 'l6 40M' + (b.x + 20) + ' ' + (ey + 6) + 'l4 42" stroke="#c49a5a" stroke-width="2.4"/><ellipse cx="' + (b.x + 16) + '" cy="' + (ey + 46) + '" rx="4" ry="7" fill="#c49a5a"/>';
    o += '<circle cx="' + (b.x + b.w - 18) + '" cy="' + (ey + 20) + '" r="8" fill="none" stroke="#c8b27a" stroke-width="2.4"/><circle cx="' + (b.x + b.w - 18) + '" cy="' + (ey + 20) + '" r="5" fill="none" stroke="#a88c52" stroke-width="1.5"/>';
    // לוח דגלי המועדון על הקיר הפנימי
    o += flagChart(b.x + 34, ey + 4, 84, 42);
    // מים בתעלת הסירות
    o += '<rect x="' + b.x + '" y="' + (fy - 16) + '" width="' + (b.w * .6) + '" height="16" fill="#1f4a4c"/>';
    o += '<rect x="' + (b.x + b.w * .6) + '" y="' + (fy - 16) + '" width="' + (b.w * .4) + '" height="16" fill="url(#pPlanks)"/>';
    // החושך מתחת לגגון: נעלם כשמאירים בפנס
    o += '<g data-hide="flagsLit" id="bhDark"><rect x="' + b.x + '" y="' + ey + '" width="' + b.w + '" height="' + b.h + '" fill="#07090a" opacity=".93"/><rect x="' + b.x + '" y="' + (fy - 12) + '" width="' + b.w + '" height="12" fill="#1a2a28" opacity=".6"/></g>';
    o += '<g data-show="flagsLit"><rect x="' + b.x + '" y="' + ey + '" width="' + b.w + '" height="' + b.h + '" fill="#ffd98a" opacity=".07"/></g>';
    // עמודים קדמיים
    [0, .33, .66, 1].forEach(function (t) { var x = b.x + t * (b.w - 6); o += '<rect x="' + f1(x) + '" y="' + ey + '" width="6" height="' + (b.h + 8) + '" fill="#6d4628"/><rect x="' + f1(x + 4) + '" y="' + ey + '" width="2" height="' + (b.h + 8) + '" fill="#3a2414"/>'; });
    // גג עמוק
    var rh = 50, ov = 14;
    o += '<path d="M' + (b.x - ov) + ' ' + (ey + 4) + 'L' + (b.x + b.w + ov) + ' ' + (ey + 4) + 'L' + (b.x + b.w + 4) + ' ' + (ey - rh) + 'L' + (b.x - 4) + ' ' + (ey - rh) + 'Z" fill="#5a4636"/>';
    o += '<path d="M' + (b.x - ov) + ' ' + (ey + 4) + 'L' + (b.x + b.w + ov) + ' ' + (ey + 4) + 'L' + (b.x + b.w + 4) + ' ' + (ey - rh) + 'L' + (b.x - 4) + ' ' + (ey - rh) + 'Z" fill="url(#pTilesG)" opacity=".85"/>';
    o += '<path d="M' + (b.x - ov) + ' ' + (ey + 4) + 'H' + (b.x + b.w + ov) + '" stroke="#2a1e14" stroke-width="3"/>';
    o += '<path d="M' + (b.x - 4) + ' ' + (ey - rh) + 'H' + (b.x + b.w + 4) + '" stroke="#3a2c20" stroke-width="3"/>';
    // קצה הגמלון המערבי
    o += '<path d="M' + (b.x - ov) + ' ' + (ey + 4) + 'L' + (b.x - 4) + ' ' + (ey - rh) + 'L' + (b.x - 4 - 10) + ' ' + (ey - rh + 4) + 'L' + (b.x - ov - 8) + ' ' + (ey + 6) + 'Z" fill="#3a2c20"/>';
    // דגלון על הגג
    o += '<path d="M' + (b.x + b.w * .5) + ' ' + (ey - rh) + 'v-34" stroke="#ddd" stroke-width="1.6"/>' + windFlag(b.x + b.w * .5, ey - rh - 34, 18, '#2a6db3', 2);
    // רציף עץ מול בית הסירות
    o += '<path d="M' + (b.x - 50) + ' ' + (fy - 6) + 'h52v12h-52z" fill="url(#pPlanks)"/><path d="M' + (b.x - 50) + ' ' + (fy + 6) + 'h52" stroke="#3a2414" stroke-width="2"/>';
    o += '<g class="hot" data-act="boathouse" tabindex="0" role="button" aria-label="בית הסירות"><rect x="' + (b.x - 6) + '" y="' + (ey - 6) + '" width="' + (b.w + 12) + '" height="' + (b.h + 12) + '" fill="transparent"/></g>';
    return o;
  }
  // 10 דגלי המועדון בשתי שורות, ליד כל אחד ספרה
  function flag(kind, x, y, w, h) {
    var o = '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + w + '" height="' + h + '" fill="#fbf6ea" stroke="#1d2a3a" stroke-width=".8"/>', c = '#1d4f8f', cx = x + w / 2, cy = y + h / 2;
    switch (kind) {
      case 0: o += '<rect x="' + f1(x + 1.6) + '" y="' + f1(y + 1.6) + '" width="' + f1(w - 3.2) + '" height="' + f1(h - 3.2) + '" fill="none" stroke="' + c + '" stroke-width="1.3"/>'; break;
      case 1: o += '<rect x="' + f1(cx - w * .14) + '" y="' + f1(y) + '" width="' + f1(w * .28) + '" height="' + h + '" fill="' + c + '"/>'; break;
      case 2: o += '<rect x="' + f1(x) + '" y="' + f1(y + h * .18) + '" width="' + w + '" height="' + f1(h * .2) + '" fill="' + c + '"/><rect x="' + f1(x) + '" y="' + f1(y + h * .62) + '" width="' + w + '" height="' + f1(h * .2) + '" fill="' + c + '"/>'; break;
      case 3: o += '<path d="M' + f1(x) + ' ' + f1(y) + 'L' + f1(x + w * .6) + ' ' + f1(cy) + 'L' + f1(x) + ' ' + f1(y + h) + 'Z" fill="' + c + '"/>'; break;
      case 4: o += '<rect x="' + f1(cx - w * .1) + '" y="' + f1(y) + '" width="' + f1(w * .2) + '" height="' + h + '" fill="#b8302a"/><rect x="' + f1(x) + '" y="' + f1(cy - h * .13) + '" width="' + w + '" height="' + f1(h * .26) + '" fill="#b8302a"/>'; break;
      case 5: o += '<path d="M' + f1(x) + ' ' + f1(y + h) + 'L' + f1(x) + ' ' + f1(y + h * .7) + 'L' + f1(x + w * .78) + ' ' + f1(y) + 'L' + f1(x + w) + ' ' + f1(y) + 'L' + f1(x + w) + ' ' + f1(y + h * .3) + 'L' + f1(x + w * .22) + ' ' + f1(y + h) + 'Z" fill="' + c + '"/>'; break;
      case 6: o += '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(h * .3) + '" fill="#b8302a"/>'; break;
      case 7: for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) if ((i + j) % 2 === 0) o += '<rect x="' + f1(x + i * w / 4) + '" y="' + f1(y + j * h / 3) + '" width="' + f1(w / 4) + '" height="' + f1(h / 3) + '" fill="' + c + '"/>'; break;
      case 8: o += '<rect x="' + f1(x + w * .18) + '" y="' + f1(y + h * .18) + '" width="' + f1(w * .64) + '" height="' + f1(h * .64) + '" fill="' + c + '"/><rect x="' + f1(x + w * .34) + '" y="' + f1(y + h * .34) + '" width="' + f1(w * .32) + '" height="' + f1(h * .32) + '" fill="#fbf6ea"/>'; break;
      case 9: o += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + w + '" height="' + f1(h / 2) + '" fill="#1d2a3a"/>'; break;
    }
    return o;
  }
  function flagChart(x, y, w, h) {
    var o = '<g id="flagChart">';
    o += '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (w + 4) + '" height="' + (h + 4) + '" rx="1.5" fill="#5b3c22"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#efe4c8"/>';
    var cw = w / 5, ch = h / 2;
    for (var n = 0; n < 10; n++) {
      var col = n % 5, row = Math.floor(n / 5), fx = x + col * cw + 2.4, fy = y + row * ch + 2.2, fw = cw - 4.8, fh = fw * .66;
      o += flag(n, fx, fy, f1(fw), f1(fh));
      o += '<text class="f-print" x="' + f1(fx + fw / 2) + '" y="' + f1(fy + fh + 8.2) + '" font-size="7.4" font-weight="800" text-anchor="middle" fill="#2b1d12">' + n + '</text>';
    }
    return o + '</g>';
  }
  // דגל מתנופף מזרחה (הרוח ממערב)
  function windFlag(x, y, w, col, kind) {
    var h = w * .62;
    return '<g class="wind"><path d="M' + f1(x) + ' ' + f1(y) + 'q' + f1(w * .5) + ' ' + f1(-3) + ' ' + f1(w) + ' ' + f1(1.5) + 'l0 ' + f1(h) + 'q' + f1(-w * .5) + ' ' + f1(-3) + ' ' + f1(-w) + ' ' + f1(-1.5) + 'z" fill="' + col + '"/>' + (kind === 2 ? '<path d="M' + f1(x) + ' ' + f1(y + h * .5) + 'q' + f1(w * .5) + ' -3 ' + f1(w) + ' 1.5" stroke="#fff" stroke-width="2" fill="none"/>' : '') + '</g>';
  }

  // ---------- מפרשית ----------
  function boat(B) {
    var x = B.x, y = B.y, s = B.s, o = '', r = A.rng(B.seed);
    // השתקפות
    o += '<g opacity=".28" transform="translate(' + f1(x) + ' ' + f1(y + 8 * s) + ') scale(1 -.55) translate(' + f1(-x) + ' ' + f1(-y) + ')" filter="url(#soft2)">' + sailShape(B, true) + '</g>';
    // אדווה סביב הגוף
    o += '<ellipse cx="' + f1(x + 2) + '" cy="' + f1(y + 4 * s) + '" rx="' + f1(40 * s) + '" ry="' + f1(8 * s) + '" fill="none" stroke="#dff2ea" stroke-width="1.5" opacity=".55"/>';
    o += '<path d="M' + f1(x - 46 * s) + ' ' + f1(y + 3 * s) + 'q-12 2 -26 0" stroke="#dff2ea" stroke-width="1.4" opacity=".5" fill="none"/>';
    // גוף: צד דרומי לבן, סיפון עץ
    o += '<path d="M' + f1(x - 36 * s) + ' ' + f1(y - 6 * s) + 'Q' + f1(x - 30 * s) + ' ' + f1(y + 6 * s) + ' ' + f1(x - 8 * s) + ' ' + f1(y + 7 * s) + 'L' + f1(x + 26 * s) + ' ' + f1(y + 6 * s) + 'Q' + f1(x + 38 * s) + ' ' + f1(y + 2 * s) + ' ' + f1(x + 42 * s) + ' ' + f1(y - 6 * s) + 'Z" fill="#f4f1ea"/>';
    o += '<path d="M' + f1(x - 36 * s) + ' ' + f1(y - 6 * s) + 'Q' + f1(x - 30 * s) + ' ' + f1(y + 6 * s) + ' ' + f1(x - 8 * s) + ' ' + f1(y + 7 * s) + 'L' + f1(x + 26 * s) + ' ' + f1(y + 6 * s) + 'Q' + f1(x + 38 * s) + ' ' + f1(y + 2 * s) + ' ' + f1(x + 42 * s) + ' ' + f1(y - 6 * s) + '" fill="none" stroke="#1f3d5c" stroke-width="' + f1(2.2 * s) + '"/>';
    o += '<path d="M' + f1(x - 34 * s) + ' ' + f1(y - 2 * s) + 'L' + f1(x + 38 * s) + ' ' + f1(y - 2 * s) + '" stroke="#b6b0a2" stroke-width="' + f1(1.2 * s) + '"/>';
    o += '<path d="M' + f1(x - 36 * s) + ' ' + f1(y - 6 * s) + 'Q' + f1(x) + ' ' + f1(y - 16 * s) + ' ' + f1(x + 42 * s) + ' ' + f1(y - 6 * s) + 'Q' + f1(x) + ' ' + f1(y - 1 * s) + ' ' + f1(x - 36 * s) + ' ' + f1(y - 6 * s) + 'Z" fill="#c8955a"/>';
    o += '<path d="M' + f1(x - 30 * s) + ' ' + f1(y - 7 * s) + 'Q' + f1(x) + ' ' + f1(y - 13 * s) + ' ' + f1(x + 36 * s) + ' ' + f1(y - 7 * s) + '" stroke="#8d6034" stroke-width=".8" fill="none"/>';
    o += sailShape(B, false);
    return '<g class="boat">' + o + '</g>';
  }
  function sailShape(B, refl) {
    var x = B.x, y = B.y, s = B.s, o = '', mx = x - 6 * s, top = y - 92 * s, foot = y - 12 * s;
    o += '<path d="M' + f1(mx) + ' ' + f1(y - 8 * s) + 'V' + f1(top) + '" stroke="#5a3a22" stroke-width="' + f1(2.4 * s) + '"/>';
    // מפרש ראשי מתנפח מזרחה (הרוח ממערב)
    var sail = 'M' + f1(mx + 2 * s) + ' ' + f1(top + 4 * s) + 'Q' + f1(mx + 34 * s) + ' ' + f1(top + 40 * s) + ' ' + f1(mx + 40 * s) + ' ' + f1(foot) + 'L' + f1(mx + 2 * s) + ' ' + f1(foot) + 'Z';
    var jib = 'M' + f1(mx - 2 * s) + ' ' + f1(top + 12 * s) + 'Q' + f1(mx - 16 * s) + ' ' + f1(top + 48 * s) + ' ' + f1(mx - 30 * s) + ' ' + f1(foot + 2 * s) + 'L' + f1(mx - 2 * s) + ' ' + f1(foot) + 'Z';
    o += '<path d="' + jib + '" fill="#efe9dc"/><path d="' + jib + '" fill="#000" opacity=".1"/>';
    var cid = 'cs' + B.seed + (refl ? 'r' : '');
    o += '<clipPath id="' + cid + '"><path d="' + sail + '"/></clipPath>';
    o += '<path d="' + sail + '" fill="#fbf8f0"/>';
    o += '<g clip-path="url(#' + cid + ')">';
    if (B.sail === 'stripes') { var hh = (foot - top) / 10; for (var i = 0; i < 5; i++) o += '<rect x="' + f1(mx - 10) + '" y="' + f1(top + (2 * i + 1) * hh) + '" width="' + f1(60 * s) + '" height="' + f1(hh) + '" fill="#c0392b"/>'; }
    if (B.sail === 'triangle') o += '<path d="M' + f1(mx + 8 * s) + ' ' + f1(foot - 30 * s) + 'l' + f1(10 * s) + ' ' + f1(-20 * s) + 'l' + f1(10 * s) + ' ' + f1(20 * s) + 'z" fill="#1d4f8f"/>';
    o += '<path d="' + sail + '" fill="url(#gSailShade)"/>';
    o += '</g>';
    o += '<path d="M' + f1(mx + 2 * s) + ' ' + f1(foot) + 'H' + f1(mx + 42 * s) + '" stroke="#5a3a22" stroke-width="' + f1(2 * s) + '"/>';
    // דגל בראש התורן
    if (!refl) o += '<g transform="translate(' + f1(mx) + ' ' + f1(top - 1) + ')"><path d="M0 0q' + f1(8 * s) + ' -2 ' + f1(16 * s) + ' 1v' + f1(10.5 * s) + 'q' + f1(-8 * s) + ' -2 ' + f1(-16 * s) + ' -1z" fill="#fbf6ea" stroke="#1d2a3a" stroke-width=".7"/><svg x="0" y="0" width="' + f1(16 * s) + '" height="' + f1(10.5 * s) + '" viewBox="0 0 16 10.5" overflow="hidden">' + flag(B.flag, 0, 0, 16, 10.5) + '</svg></g>';
    return o;
  }

  // ---------- ברבור וברווזים ----------
  function swanArt(x, y, s, still) {
    s = s || 1;
    var o = '';
    if (!still) o += '<ellipse cx="' + f1(x + 2) + '" cy="' + f1(y + 3 * s) + '" rx="' + f1(22 * s) + '" ry="' + f1(5 * s) + '" fill="none" stroke="#e8f6f0" stroke-width="1.4" opacity=".7"/>';
    // בסיס עמוד ברזל (כמו בחיות הקרוסלה)
    o += '<rect x="' + f1(x - 3 * s) + '" y="' + f1(y - 2 * s) + '" width="' + f1(6 * s) + '" height="' + f1(6 * s) + '" fill="#4b4f55"/><rect x="' + f1(x - 5 * s) + '" y="' + f1(y + 2 * s) + '" width="' + f1(10 * s) + '" height="' + f1(2.6 * s) + '" fill="#2e3136"/>';
    // גוף
    o += '<path d="M' + f1(x - 18 * s) + ' ' + f1(y - 8 * s) + 'Q' + f1(x - 22 * s) + ' ' + f1(y + 1 * s) + ' ' + f1(x - 8 * s) + ' ' + f1(y + 1 * s) + 'L' + f1(x + 12 * s) + ' ' + f1(y + 1 * s) + 'Q' + f1(x + 22 * s) + ' ' + f1(y - 2 * s) + ' ' + f1(x + 16 * s) + ' ' + f1(y - 12 * s) + 'Q' + f1(x + 4 * s) + ' ' + f1(y - 18 * s) + ' ' + f1(x - 18 * s) + ' ' + f1(y - 8 * s) + 'Z" fill="#fbfaf6"/>';
    o += '<path d="M' + f1(x - 14 * s) + ' ' + f1(y - 2 * s) + 'Q' + f1(x) + ' ' + f1(y + 1 * s) + ' ' + f1(x + 14 * s) + ' ' + f1(y - 3 * s) + '" stroke="#c9cdd2" stroke-width="' + f1(2 * s) + '" fill="none"/>';
    // אוכף אדום־זהב
    o += '<path d="M' + f1(x - 9 * s) + ' ' + f1(y - 13 * s) + 'Q' + f1(x - 1 * s) + ' ' + f1(y - 19 * s) + ' ' + f1(x + 8 * s) + ' ' + f1(y - 14 * s) + 'L' + f1(x + 9 * s) + ' ' + f1(y - 7 * s) + 'Q' + f1(x) + ' ' + f1(y - 4 * s) + ' ' + f1(x - 9 * s) + ' ' + f1(y - 7 * s) + 'Z" fill="#b8282a"/>';
    o += '<path d="M' + f1(x - 9 * s) + ' ' + f1(y - 7 * s) + 'Q' + f1(x) + ' ' + f1(y - 4 * s) + ' ' + f1(x + 9 * s) + ' ' + f1(y - 7 * s) + '" stroke="#f0c441" stroke-width="' + f1(1.6 * s) + '" fill="none"/>';
    o += '<path d="M' + f1(x - 7 * s) + ' ' + f1(y - 14 * s) + 'Q' + f1(x) + ' ' + f1(y - 18 * s) + ' ' + f1(x + 6 * s) + ' ' + f1(y - 15 * s) + '" stroke="#f0c441" stroke-width="' + f1(1.2 * s) + '" fill="none"/>';
    // צוואר וראש
    o += '<path d="M' + f1(x - 14 * s) + ' ' + f1(y - 9 * s) + 'C' + f1(x - 24 * s) + ' ' + f1(y - 16 * s) + ' ' + f1(x - 22 * s) + ' ' + f1(y - 34 * s) + ' ' + f1(x - 14 * s) + ' ' + f1(y - 34 * s) + '" stroke="#fbfaf6" stroke-width="' + f1(5 * s) + '" fill="none" stroke-linecap="round"/>';
    o += '<path d="M' + f1(x - 14 * s) + ' ' + f1(y - 9 * s) + 'C' + f1(x - 24 * s) + ' ' + f1(y - 16 * s) + ' ' + f1(x - 22 * s) + ' ' + f1(y - 34 * s) + ' ' + f1(x - 14 * s) + ' ' + f1(y - 34 * s) + '" stroke="#d8dce0" stroke-width="' + f1(1.2 * s) + '" fill="none" transform="translate(' + f1(1.6 * s) + ',0)"/>';
    o += '<ellipse cx="' + f1(x - 13 * s) + '" cy="' + f1(y - 34 * s) + '" rx="' + f1(4 * s) + '" ry="' + f1(3.2 * s) + '" fill="#fbfaf6"/>';
    o += '<path d="M' + f1(x - 10 * s) + ' ' + f1(y - 35 * s) + 'l' + f1(6 * s) + ' ' + f1(2 * s) + 'l' + f1(-6 * s) + ' ' + f1(1.6 * s) + 'z" fill="#e8762a"/><circle cx="' + f1(x - 12.5 * s) + '" cy="' + f1(y - 35 * s) + '" r="' + f1(.9 * s) + '" fill="#111"/>';
    return o;
  }
  function duck(x, y, s, male) {
    var o = '<ellipse cx="' + f1(x + 1) + '" cy="' + f1(y + 2 * s) + '" rx="' + f1(9 * s) + '" ry="' + f1(2.4 * s) + '" fill="none" stroke="#e8f6f0" stroke-width="1" opacity=".6"/>';
    o += '<path d="M' + f1(x - 7 * s) + ' ' + f1(y - 3 * s) + 'Q' + f1(x - 8 * s) + ' ' + f1(y + 1.5 * s) + ' ' + f1(x - 2 * s) + ' ' + f1(y + 1.5 * s) + 'L' + f1(x + 5 * s) + ' ' + f1(y + 1.5 * s) + 'Q' + f1(x + 9 * s) + ' ' + f1(y) + ' ' + f1(x + 7 * s) + ' ' + f1(y - 4 * s) + 'Q' + f1(x) + ' ' + f1(y - 7 * s) + ' ' + f1(x - 7 * s) + ' ' + f1(y - 3 * s) + 'Z" fill="' + (male ? '#8a8378' : '#9a7650') + '"/>';
    o += '<circle cx="' + f1(x - 6 * s) + '" cy="' + f1(y - 6 * s) + '" r="' + f1(2.6 * s) + '" fill="' + (male ? '#1f6a3a' : '#8a6644') + '"/><path d="M' + f1(x - 8.5 * s) + ' ' + f1(y - 6 * s) + 'l' + f1(-2.8 * s) + ' ' + f1(.8 * s) + 'l' + f1(2.6 * s) + ' ' + f1(.6 * s) + 'z" fill="#e0a52a"/>';
    if (male) o += '<path d="M' + f1(x - 5 * s) + ' ' + f1(y - 3.4 * s) + 'h' + f1(2 * s) + '" stroke="#fff" stroke-width="' + f1(.8 * s) + '"/>';
    return o;
  }
  function rowboat(x, y, s, col) {
    return '<ellipse cx="' + f1(x + 3) + '" cy="' + f1(y + 4 * s) + '" rx="' + f1(18 * s) + '" ry="' + f1(4 * s) + '" fill="#0f2a2a" opacity=".3"/>' +
      '<path d="M' + f1(x - 18 * s) + ' ' + f1(y - 2 * s) + 'Q' + f1(x - 16 * s) + ' ' + f1(y + 5 * s) + ' ' + f1(x) + ' ' + f1(y + 5 * s) + 'Q' + f1(x + 16 * s) + ' ' + f1(y + 5 * s) + ' ' + f1(x + 20 * s) + ' ' + f1(y - 3 * s) + 'Z" fill="' + col + '"/>' +
      '<path d="M' + f1(x - 18 * s) + ' ' + f1(y - 2 * s) + 'Q' + f1(x) + ' ' + f1(y - 9 * s) + ' ' + f1(x + 20 * s) + ' ' + f1(y - 3 * s) + 'Q' + f1(x) + ' ' + f1(y + 1 * s) + ' ' + f1(x - 18 * s) + ' ' + f1(y - 2 * s) + 'Z" fill="#9a6a3e"/>' +
      '<path d="M' + f1(x - 4 * s) + ' ' + f1(y - 5 * s) + 'v5M' + f1(x + 6 * s) + ' ' + f1(y - 5 * s) + 'v5" stroke="#6a4424" stroke-width="' + f1(2 * s) + '"/>';
  }

  // ---------- דייג על רציף ----------
  function dock() {
    var o = '';
    o += '<path d="M228 1086l82 8l-2 16l-82 -8z" fill="url(#pPlanks)"/><path d="M226 1102l82 8" stroke="#3a2414" stroke-width="2.4"/>';
    [[236, 1100], [262, 1103], [290, 1106], [306, 1108]].forEach(function (p) { o += '<rect x="' + (p[0] - 2) + '" y="' + p[1] + '" width="4" height="12" fill="#4a2e18"/>'; });
    o += '<g id="fisher" class="hot" data-act="atm" data-i="fisher" tabindex="0" role="button" aria-label="דייג">';
    o += '<rect x="270" y="1060" width="60" height="48" fill="transparent"/>';
    o += A.person(282, 1094, 1.05, '#4c6a3a', { hat: '#7a5a2a', legs: '#3a3a44' });
    o += '<path d="M287 1076L336 1040" stroke="#5a3a22" stroke-width="1.6"/><path d="M336 1040Q342 1080 340 1112" stroke="#ddd" stroke-width=".6" fill="none"/>';
    o += '<g id="boot" data-show="a_fisher"><path d="M334 1100h8v8h5v5h-13z" fill="#2a2a2a"/><path d="M338 1100c-2 -4 2 -4 1 -8" stroke="#3a7a8a" stroke-width="1" fill="none"/></g>';
    o += '</g>';
    return o;
  }

  // ---------- עצים סביב האגם ----------
  function trees() {
    var o = '', list = [];
    // מערב (מחוץ ללולאת המסילה)
    for (var i = 0; i < 9; i++) list.push(['oak', 52 + (i % 2) * 58, 760 + i * 62, .85 + (i % 3) * .12, 100 + i]);
    list.push(['birch', 128, 1300, 1, 31], ['birch', 150, 1240, .9, 32], ['poplar', 64, 1330, 1.1, 33]);
    // בין האגם לקצה המסילה
    list.push(['birch', 250, 1215, .7, 41], ['bush', 236, 1180, .9, 42], ['willow', 286, 1190, .9, 43]);
    // צפון האגם
    list.push(['poplar', 300, 770, .8, 51], ['poplar', 360, 760, .78, 52], ['oak', 650, 778, .6, 53], ['birch', 720, 775, .7, 54], ['bush', 520, 770, .8, 55], ['bush', 456, 774, .7, 56]);
    // מזרח, בין האגם למסילה
    list.push(['oak', 846, 1020, .62, 61], ['birch', 852, 1100, .7, 62], ['bush', 830, 1180, .9, 63], ['willow', 742, 1206, .8, 64], ['oak', 860, 1240, .6, 65]);
    list.sort(function (a, b) { return a[2] - b[2]; });
    list.forEach(function (t) {
      if (t[0] === 'oak') o += A.oak(t[1], t[2], t[3], t[4]);
      else if (t[0] === 'birch') o += A.birch(t[1], t[2], t[3], t[4]);
      else if (t[0] === 'poplar') o += A.poplar(t[1], t[2], t[3], t[4]);
      else if (t[0] === 'willow') o += willow(t[1], t[2], t[3], t[4]);
      else o += A.bush(t[1], t[2], t[3], t[4]);
    });
    return o;
  }
  function willow(x, y, s, seed) {
    var r = A.rng(seed), o = A.gshadow(x + 26 * s, y + 3, 42 * s, 12 * s, .3);
    o += '<path d="M' + f1(x - 4 * s) + ' ' + f1(y) + 'Q' + f1(x - 2 * s) + ' ' + f1(y - 30 * s) + ' ' + f1(x - 8 * s) + ' ' + f1(y - 50 * s) + 'L' + f1(x + 4 * s) + ' ' + f1(y - 50 * s) + 'Q' + f1(x + 3 * s) + ' ' + f1(y - 28 * s) + ' ' + f1(x + 5 * s) + ' ' + f1(y) + 'Z" fill="url(#gTrunk)"/>';
    for (var i = 0; i < 46; i++) {
      var a = -Math.PI + r() * Math.PI, rx = Math.cos(a) * 34 * s, sx = x + rx, sy = y - 62 * s + Math.sin(a) * 20 * s, len = (26 + r() * 24) * s;
      o += '<path d="M' + f1(sx) + ' ' + f1(sy) + 'q' + f1(rx * .15 + 3) + ' ' + f1(len * .5) + ' ' + f1(rx * .1 + 5 * s) + ' ' + f1(len) + '" stroke="' + A.hsl(80 + r() * 20, 45, 26 + r() * 20) + '" stroke-width="' + f1((2.2 + r() * 2) * s) + '" fill="none" stroke-linecap="round"/>';
    }
    for (var j = 0; j < 14; j++) o += '<circle cx="' + f1(x + (r() - .6) * 50 * s) + '" cy="' + f1(y - 66 * s + (r() - .5) * 22 * s) + '" r="' + f1((6 + r() * 6) * s) + '" fill="' + A.hsl(84, 42, 28 + r() * 16) + '"/>';
    return o;
  }

  function build() {
    var o = lake();
    o += '<defs><linearGradient id="gArch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1412"/><stop offset=".55" stop-color="#1d3836"/><stop offset="1" stop-color="#3f7d7c"/></linearGradient><linearGradient id="gSailShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>';
    o += reeds(250, 1135, 26, 1) + reeds(240, 900, 14, 2) + reeds(440, 1300, 30, 3) + reeds(660, 1300, 22, 4) + reeds(805, 1060, 16, 5) + reeds(600, 790, 10, 6);
    o += dock();
    // ברווזים וסירות משוטים
    o += '<g class="hot" data-act="atm" data-i="ducks" tabindex="0" role="button" aria-label="ברווזים"><rect x="560" y="1050" width="110" height="50" fill="transparent"/><g id="ducks">' + duck(580, 1080, 1.1, true) + duck(604, 1088, 1, false) + duck(624, 1074, .9, false) + duck(650, 1084, .8, false) + '</g></g>';
    o += duck(300, 990, 1, true) + duck(318, 996, .9, false);
    o += rowboat(700, 952, 1.1, '#2f5d7c') + rowboat(690, 980, 1, '#7c2f2f');
    BOATS.forEach(function (b, i) { o += boat(b); });
    // הברבור (נלקח במגנט)
    o += '<g id="swanLake" data-hide="swanTaken" class="hot" data-act="swan" tabindex="0" role="button" aria-label="ברבור"><circle cx="' + SWAN[0] + '" cy="' + (SWAN[1] - 14) + '" r="30" fill="transparent"/>' + swanArt(SWAN[0], SWAN[1], 1.15) + '</g>';
    o += boathouse();
    return o;
  }
  function buildBridge() { return bridge(); }

  return { build: build, ground: ground, bridge: buildBridge, gap: gap, trees: trees, swanArt: swanArt, flag: flag, windFlag: windFlag, reeds: reeds, willow: willow, SHORE: SHORE, SWAN: SWAN, BH: BH, gapPts: gapPts, bridgePts: bridgePts };
})();
