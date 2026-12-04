/* הזהבית – שולחן העבודה של סבא, לוח הבקרה וצלמיות החפצים */
var BENCH = (function () {
  var A = ART, f1 = A.f1;
  var DRAWER = { x: 940, y: 1660, w: 400, h: 120 };
  var PANEL = { x: 2440, y: 1636, w: 520, h: 330 };
  var NOTE_TEXT = ['ארבעים שנה בניתי את העיירה הזאת.', 'הזהבית מחכה במוסך.', 'מי שישלח אותה לסיבוב של הכרטיס שלה', 'ויחזיר אותה לתחנה,', 'העיירה שלו.', 'סבא יוסף'];
  var PARTS = {
    rail_s6: [1010, 1718], rail_c4: [1100, 1718], rail_c6: [1190, 1718], rail_c8: [1280, 1718],
    hand_black: [1030, 1812], hand_brass: [1140, 1812]
  };
  var NAMES = {
    flashlight: 'פנס כיס', screwdriver: 'מברג', magnet: 'מגנט פרסה', clover: 'מפתח תלתן', rail_s6: 'קטע מסילה ישר', rail_c4: 'קטע מסילה מעוקל', rail_c6: 'קטע מסילה מעוקל', rail_c8: 'קטע מסילה מעוקל',
    hand_black: 'מחוג שחור', hand_brass: 'מחוג פליז', swan: 'ברבור', ring: 'טבעת זהב', letter: 'מכתב', star: 'אסימון כוכב', ticket: 'כרטיס נסיעה', key: 'מפתח עם ראש קטר'
  };

  function table() {
    var o = '';
    o += '<rect x="0" y="1590" width="3000" height="410" fill="url(#pWood)"/>';
    o += '<rect x="0" y="1590" width="3000" height="410" fill="#2a1408" opacity=".18"/>';
    // שפת הדיורמה: מסגרת עץ
    o += '<rect x="0" y="1586" width="3000" height="26" fill="#4a2a14"/><rect x="0" y="1586" width="3000" height="5" fill="#7a4a24"/><rect x="0" y="1612" width="3000" height="12" fill="#000" opacity=".3" filter="url(#soft2)"/>';
    return o;
  }
  function note() {
    var x = 70, y = 1650, o = '';
    o += '<g transform="rotate(-3 ' + (x + 140) + ' ' + (y + 90) + ')">';
    o += '<rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="280" height="190" fill="#000" opacity=".3" filter="url(#soft2)"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="280" height="190" fill="#f6ecd2"/><path d="M' + x + ' ' + (y + 95) + 'h280" stroke="#d8c8a0" stroke-width="1.2"/>';
    for (var i = 0; i < 7; i++) o += '<path d="M' + (x + 16) + ' ' + (y + 34 + i * 24) + 'h248" stroke="#b8c8d8" stroke-width=".7"/>';
    NOTE_TEXT.forEach(function (t, i) { o += A.txt(x + 264, y + 30 + i * 24 + (i === 5 ? 6 : 0), t, i === 5 ? 22 : 19, { font: 'hand', anchor: 'start', fill: '#2a3a6a', extra: ' direction="rtl"' }); });
    return o + '</g>';
  }
  function photoFrame() {
    var x = 380, y = 1660, o = '<g transform="rotate(4 ' + (x + 50) + ' ' + (y + 60) + ')">';
    o += '<rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="100" height="124" fill="#000" opacity=".35" filter="url(#soft2)"/><rect x="' + x + '" y="' + y + '" width="100" height="124" fill="url(#gBrass)"/><rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="82" height="106" fill="#d8c8a8"/>';
    o += '<rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="82" height="60" fill="#c8b898"/><path d="M' + (x + 14) + ' ' + (y + 66) + 'v-30l20 -12l20 12v30z" fill="#8a6a4a"/>';
    o += A.person(x + 60, y + 104, 1.6, '#4a3a2a', { hat: '#2a2a2a', skin: '#d8b898', legs: '#3a3020' }) + A.person(x + 78, y + 104, 1.45, '#6a4a5a', { skin: '#d8b898', hair: '#5a4a3a', legs: '#6a4a5a' });
    o += '<rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="82" height="106" fill="#a88a5a" opacity=".25"/>';
    return o + '</g>';
  }
  function teacup() {
    var x = 520, y = 1920, o = '<ellipse cx="' + (x + 8) + '" cy="' + (y + 10) + '" rx="46" ry="16" fill="#000" opacity=".3" filter="url(#soft2)"/><ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="15" fill="#f4f0e6" stroke="#c8b898" stroke-width="1.4"/>';
    o += '<path d="M' + (x - 24) + ' ' + (y - 40) + 'q0 36 24 38q24 -2 24 -38z" fill="#fbf8f0" stroke="#c8b898" stroke-width="1.4"/><ellipse cx="' + x + '" cy="' + (y - 40) + '" rx="24" ry="8" fill="#8a4a1a" stroke="#c8b898" stroke-width="1.4"/><path d="M' + (x + 22) + ' ' + (y - 30) + 'q16 0 14 12q-2 10 -16 6" stroke="#fbf8f0" stroke-width="4" fill="none"/>';
    o += '<g class="steam">' + [0, 1, 2].map(function (k) { return '<path d="M' + (x - 8 + k * 8) + ' ' + (y - 50) + 'q-6 -12 2 -22q6 -10 -2 -22" stroke="#fff" stroke-width="3" fill="none" opacity=".35" style="animation-delay:' + (-k * .7) + 's"/>'; }).join('') + '</g>';
    o += '<circle cx="' + (x + 70) + '" cy="' + (y + 4) + '" r="16" fill="#c8944a"/><circle cx="' + (x + 70) + '" cy="' + (y + 4) + '" r="16" fill="url(#pDirt)" opacity=".4"/><circle cx="' + (x + 96) + '" cy="' + (y - 6) + '" r="14" fill="#d0a058"/><circle cx="' + (x + 92) + '" cy="' + (y - 9) + '" r="2" fill="#4a2a10"/><circle cx="' + (x + 66) + '" cy="' + y + '" r="2" fill="#4a2a10"/>';
    return o;
  }

  // ---------- מגש הכלים ----------
  function toolTray() {
    var x = 610, y = 1690, o = '';
    o += '<rect x="' + (x + 8) + '" y="' + (y + 10) + '" width="300" height="150" rx="10" fill="#000" opacity=".35" filter="url(#soft2)"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="300" height="150" rx="10" fill="#8a5a30"/><rect x="' + (x + 10) + '" y="' + (y + 10) + '" width="280" height="130" rx="6" fill="#5a3a1e"/><rect x="' + (x + 10) + '" y="' + (y + 10) + '" width="280" height="130" rx="6" fill="url(#pWood)" opacity=".5"/>';
    o += '<g data-hide="t_flashlight"><g class="hot" data-act="take" data-i="flashlight" tabindex="0" role="button" aria-label="פנס כיס"><rect x="' + (x + 18) + '" y="' + (y + 18) + '" width="80" height="114" fill="transparent"/><g transform="translate(' + (x + 58) + ' ' + (y + 76) + ') rotate(-70) scale(2.1)">' + icon('flashlight', true) + '</g></g></g>';
    o += '<g data-hide="t_screwdriver"><g class="hot" data-act="take" data-i="screwdriver" tabindex="0" role="button" aria-label="מברג"><rect x="' + (x + 108) + '" y="' + (y + 18) + '" width="80" height="114" fill="transparent"/><g transform="translate(' + (x + 148) + ' ' + (y + 76) + ') rotate(-80) scale(2.2)">' + icon('screwdriver', true) + '</g></g></g>';
    o += '<g data-hide="t_magnet"><g class="hot" data-act="take" data-i="magnet" tabindex="0" role="button" aria-label="מגנט"><rect x="' + (x + 198) + '" y="' + (y + 18) + '" width="86" height="114" fill="transparent"/><g transform="translate(' + (x + 242) + ' ' + (y + 78) + ') scale(2.1)">' + icon('magnet', true) + '</g></g></g>';
    o += '<g class="hot" data-act="trayBack" tabindex="-1"><rect x="' + x + '" y="' + y + '" width="300" height="150" fill="transparent" pointer-events="none"/></g>';
    return o;
  }

  // ---------- מגירת החלקים ----------
  function drawerStatic() {
    var d = DRAWER, o = '';
    o += '<rect x="' + (d.x + 10) + '" y="' + (d.y + 12) + '" width="' + d.w + '" height="' + d.h + '" fill="#000" opacity=".35" filter="url(#soft2)"/>';
    o += '<rect x="' + d.x + '" y="' + (d.y - 40) + '" width="' + d.w + '" height="' + (d.h + 40) + '" rx="4" fill="#5a3418"/><rect x="' + d.x + '" y="' + (d.y - 40) + '" width="' + d.w + '" height="' + (d.h + 40) + '" rx="4" fill="url(#pWood)" opacity=".6"/>';
    o += '<rect x="' + d.x + '" y="' + (d.y - 40) + '" width="' + d.w + '" height="10" fill="#7a4a24"/>';
    o += '<g id="drawer"></g>';
    return o;
  }
  function drawer(S) {
    var d = DRAWER, o = '';
    if (!S.drawerOpen) {
      o += '<rect x="' + (d.x + 14) + '" y="' + (d.y - 22) + '" width="' + (d.w - 28) + '" height="' + (d.h + 6) + '" rx="3" fill="#6a3e1c" stroke="#3a2210" stroke-width="2"/><rect x="' + (d.x + 14) + '" y="' + (d.y - 22) + '" width="' + (d.w - 28) + '" height="' + (d.h + 6) + '" rx="3" fill="url(#pWood)" opacity=".5"/>';
      o += lockPlate(d.x + d.w / 2, d.y + 40);
      o += '<rect x="' + (d.x + d.w / 2 - 60) + '" y="' + (d.y + 74) + '" width="120" height="12" rx="6" fill="url(#gBrass)"/>';
      o += '<g class="hot" data-act="drawer" tabindex="0" role="button" aria-label="מגירה"><rect x="' + (d.x + 14) + '" y="' + (d.y - 22) + '" width="' + (d.w - 28) + '" height="' + (d.h + 6) + '" fill="transparent"/></g>';
      return o;
    }
    // מגירה שלופה כלפי הצופה
    o += '<rect x="' + (d.x + 14) + '" y="' + (d.y - 22) + '" width="' + (d.w - 28) + '" height="20" fill="#1a0e06"/>';
    o += '<rect x="' + (d.x + 4) + '" y="' + (d.y - 4) + '' + '" width="' + (d.w - 8) + '" height="210" rx="3" fill="#7a4a24"/><rect x="' + (d.x + 16) + '" y="' + (d.y + 6) + '" width="' + (d.w - 32) + '" height="186" fill="#3a2414"/><rect x="' + (d.x + 16) + '" y="' + (d.y + 6) + '" width="' + (d.w - 32) + '" height="186" fill="url(#pWood)" opacity=".35"/>';
    o += '<path d="M' + (d.x + 16) + ' ' + (d.y + 100) + 'h' + (d.w - 32) + '" stroke="#2a1608" stroke-width="3"/>';
    o += '<rect x="' + (d.x + 4) + '" y="' + (d.y + 196) + '" width="' + (d.w - 8) + '" height="26" rx="3" fill="#6a3e1c"/>' + lockPlate(d.x + d.w / 2, d.y + 209, true);
    // צנצנת ברגים וגלגלי שיניים
    o += '<g transform="translate(' + (d.x + 330) + ' ' + (d.y + 150) + ')"><rect x="-22" y="-40" width="44" height="54" rx="6" fill="#cfe3ef" opacity=".45" stroke="#8aa" stroke-width="1"/><rect x="-24" y="-46" width="48" height="8" rx="2" fill="#8a9299"/>';
    for (var g = 0; g < 7; g++) o += '<circle cx="' + (-12 + (g % 3) * 12) + '" cy="' + (8 - Math.floor(g / 3) * 12) + '" r="5" fill="none" stroke="#b8a060" stroke-width="2" stroke-dasharray="2 1.4"/>';
    o += '</g>';
    // חלקי הגשר והמחוגים
    Object.keys(PARTS).forEach(function (k) {
      if (S.inv.indexOf(k) >= 0 || (k === 'rail_c6' && S.bridgeFixed) || (k === 'hand_black' && S.handOn)) return;
      var p = PARTS[k];
      o += '<g class="hot" data-act="take" data-i="' + k + '" tabindex="0" role="button" aria-label="' + NAMES[k] + '"><rect x="' + (p[0] - 40) + '" y="' + (p[1] - 34) + '" width="80" height="' + (k.indexOf('hand') === 0 ? 44 : 64) + '" fill="transparent"/><g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + (k.indexOf('hand') === 0 ? 1.7 : 1.9) + ')">' + icon(k, true) + '</g></g>';
    });
    return o;
  }
  function lockPlate(x, y, small) {
    var s = small ? .5 : 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-26 -22h52v44h-52z" fill="url(#gBrass)" stroke="#7a5516" stroke-width="1.4"/><circle cx="-21" cy="-17" r="2" fill="#7a5516"/><circle cx="21" cy="-17" r="2" fill="#7a5516"/><circle cx="-21" cy="17" r="2" fill="#7a5516"/><circle cx="21" cy="17" r="2" fill="#7a5516"/>' +
      '<g fill="#1a120c"><circle cx="0" cy="-7" r="5"/><circle cx="-6" cy="-1" r="5"/><circle cx="6" cy="-1" r="5"/><path d="M-2 2h4l1.5 12h-7z"/></g></g>';
  }

  // ---------- מחברת סבא ----------
  function notebook() {
    var x = 1400, y = 1650, o = '';
    o += '<rect x="' + (x + 8) + '" y="' + (y + 14) + '" width="540" height="300" rx="8" fill="#000" opacity=".35" filter="url(#soft2)"/>';
    o += '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="552" height="312" rx="10" fill="#5a2e18"/><rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="552" height="312" rx="10" fill="url(#pDirt)" opacity=".2"/>';
    o += '<path d="M' + (x + 540) + ' ' + (y + 130) + 'h40v40h-40z" fill="#4a2410"/><rect x="' + (x + 566) + '" y="' + (y + 138) + '" width="16" height="24" rx="2" fill="none" stroke="url(#gBrass)" stroke-width="3"/>';
    o += '<g id="nbPages"></g>';
    return o;
  }
  function pages(S) {
    var x = 1400, y = 1650, w = 270, h = 300, o = '', sp = S.nbPage || 0;
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#f6eed8"/><rect x="' + (x + w) + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#f3ead2"/>';
    o += '<rect x="' + (x + w - 14) + '" y="' + y + '" width="28" height="' + h + '" fill="url(#gSpine)"/>';
    for (var i = 0; i < 12; i++) { o += '<path d="M' + (x + 14) + ' ' + (y + 26 + i * 23) + 'h' + (w - 34) + 'M' + (x + w + 20) + ' ' + (y + 26 + i * 23) + 'h' + (w - 34) + '" stroke="#c8d4e0" stroke-width=".7"/>'; }
    var ink = '#2a3a6a';
    if (sp === 0) {
      // שמאל: סקיצת טחנה, הרוח מגיעה מול הכנפיים
      var cx = x + 150, cy = y + 160;
      o += A.txt(x + w / 2, y + 36, 'הטחנה', 24, { font: 'hand', fill: ink });
      o += '<path d="M' + (cx + 20) + ' ' + (cy + 90) + 'L' + (cx + 30) + ' ' + (cy - 10) + 'L' + (cx + 60) + ' ' + (cy - 10) + 'L' + (cx + 70) + ' ' + (cy + 90) + 'Z" fill="none" stroke="' + ink + '" stroke-width="2.2"/>';
      o += '<path d="M' + (cx + 26) + ' ' + (cy - 10) + 'q19 -26 38 0" fill="none" stroke="' + ink + '" stroke-width="2.2"/>';
      o += '<path d="M' + (cx + 12) + ' ' + (cy - 70) + 'L' + (cx + 12) + ' ' + (cy + 46) + '" stroke="' + ink + '" stroke-width="5"/><path d="M' + (cx + 12) + ' ' + (cy - 70) + 'l-6 10h6zM' + (cx + 12) + ' ' + (cy + 46) + 'l-6 -10h6z" fill="' + ink + '"/>';
      o += '<path d="M' + (cx + 14) + ' ' + (cy - 12) + 'h16" stroke="' + ink + '" stroke-width="3"/><path d="M' + (cx + 58) + ' ' + (cy - 14) + 'L' + (cx + 118) + ' ' + (cy + 90) + '" stroke="' + ink + '" stroke-width="2.4"/><circle cx="' + (cx + 118) + '" cy="' + (cy + 92) + '" r="6" fill="none" stroke="' + ink + '" stroke-width="2"/>';
      for (var a = 0; a < 3; a++) { var ay = cy - 50 + a * 40; o += '<path d="M' + (cx - 110) + ' ' + ay + 'q30 -8 60 0q20 6 46 0" stroke="' + ink + '" stroke-width="2" fill="none"/><path d="M' + (cx - 10) + ' ' + ay + 'l-10 -6M' + (cx - 10) + ' ' + ay + 'l-10 6" stroke="' + ink + '" stroke-width="2"/>'; }
      o += A.txt(cx - 80, cy - 70, 'רוח', 22, { font: 'hand', fill: ink });
      o += A.txt(cx + 56, cy + 128, 'הכנפיים מול הרוח', 20, { font: 'hand', fill: ink });
      // ימין: תמונה מודבקת של סבא ליד הזהבית
      var px = x + w + 40, py = y + 46;
      o += '<g transform="rotate(-3 ' + (px + 95) + ' ' + (py + 80) + ')"><rect x="' + px + '" y="' + py + '" width="190" height="150" fill="#fbf8f0" stroke="#d8d0c0"/><rect x="' + (px + 10) + '" y="' + (py + 10) + '" width="170" height="112" fill="#a8c0c8"/><rect x="' + (px + 10) + '" y="' + (py + 92) + '" width="170" height="30" fill="#8a7a5a"/>';
      o += '<g transform="translate(' + (px + 110) + ' ' + (py + 112) + ') scale(2.4)">' + bigGold() + '</g>';
      o += A.person(px + 36, py + 120, 2.1, '#4a3a2a', { hat: '#2a2a2a', skin: '#e0b890', legs: '#3a3020' });
      o += '<rect x="' + (px + 70) + '" y="' + (py - 8) + '" width="50" height="16" fill="#e8e0b0" opacity=".7" transform="rotate(4 ' + (px + 95) + ' ' + py + ')"/></g>';
      o += A.txt(px + 95, py + 210, 'אני והזהבית, יום הפתיחה', 20, { font: 'hand', fill: ink });
    } else {
      // שמאל: סקיצת הקרוסלה עם שמונה חיות
      o += A.txt(x + w / 2, y + 36, 'הקרוסלה', 24, { font: 'hand', fill: ink });
      var ccx = x + w / 2, ccy = y + 170;
      o += '<ellipse cx="' + ccx + '" cy="' + ccy + '" rx="110" ry="44" fill="none" stroke="' + ink + '" stroke-width="2"/><path d="M' + (ccx - 110) + ' ' + (ccy - 80) + 'L' + ccx + ' ' + (ccy - 130) + 'L' + (ccx + 110) + ' ' + (ccy - 80) + 'Z" fill="none" stroke="' + ink + '" stroke-width="2"/>';
      var an = ['horse', 'swan', 'lion', 'rooster', 'deer', 'pig', 'zebra', 'seahorse'];
      for (var k = 0; k < 8; k++) {
        var t = k / 8 * 2 * Math.PI + .2, ax = ccx + Math.cos(t) * 88, ay2 = ccy + Math.sin(t) * 34;
        o += '<path d="M' + f1(ax) + ' ' + f1(ay2) + 'V' + f1(ay2 - 70) + '" stroke="' + ink + '" stroke-width="1" opacity=".5"/>';
        o += '<g opacity=".85" style="filter:grayscale(1) sepia(.4)">' + FAIR.animal(an[k], ax, ay2 - 26, 1.05) + '</g>';
      }
      o += A.txt(ccx, y + 270, 'שמונה חיות, כולן עם אוכף', 20, { font: 'hand', fill: ink });
      // ימין: תוכנית המסוטים
      o += A.txt(x + w * 1.5, y + 36, 'ארבעה מסוטים', 24, { font: 'hand', fill: ink });
      o += '<rect x="' + (x + w + 50) + '" y="' + (y + 70) + '" width="180" height="150" rx="40" fill="none" stroke="' + ink + '" stroke-width="2.4"/>';
      [[x + w + 50, y + 145], [x + w + 140, y + 70], [x + w + 230, y + 145], [x + w + 140, y + 220]].forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#f3ead2" stroke="' + ink + '" stroke-width="2"/>'; });
      o += A.txt(x + w * 1.5, y + 270, 'הכרטיס יודע לאן', 20, { font: 'hand', fill: ink });
    }
    // פינת דפדוף
    var fx = sp === 0 ? x + 2 * w : x;
    o += '<g class="hot" data-act="nbFlip" tabindex="0" role="button" aria-label="דפדוף"><rect x="' + (sp === 0 ? fx - 70 : fx) + '" y="' + (y + h - 70) + '" width="70" height="70" fill="transparent"/><path d="' + (sp === 0 ? 'M' + fx + ' ' + (y + h - 40) + 'L' + (fx - 40) + ' ' + (y + h) + 'L' + fx + ' ' + (y + h) + 'Z' : 'M' + fx + ' ' + (y + h - 40) + 'L' + (fx + 40) + ' ' + (y + h) + 'L' + fx + ' ' + (y + h) + 'Z') + '" fill="#e0d4b4" stroke="#b8a888"/></g>';
    return o;
  }
  function bigGold() {
    return '<g><rect x="-34" y="-20" width="16" height="16" fill="#f0c441" stroke="#8a5c0c" stroke-width=".6"/><rect x="-36" y="-22" width="20" height="3" fill="#3a2a1a"/><rect x="-18" y="-15" width="36" height="11" rx="5.5" fill="#f0c441" stroke="#8a5c0c" stroke-width=".6"/><rect x="10" y="-25" width="5" height="11" fill="#3a2a1a"/><rect x="9" y="-27" width="7" height="3" fill="#3a2a1a"/><circle cx="-4" cy="-17" r="3" fill="#ffe08a" stroke="#8a5c0c" stroke-width=".5"/><path d="M21 -10l1.2 2.4 2.6.4-1.9 1.8.5 2.6L21 -4l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" fill="#fff6c2" stroke="#8a5c0c" stroke-width=".4"/>' +
      '<circle cx="-26" cy="0" r="4" fill="#3a2a1a"/><circle cx="-12" cy="0" r="5" fill="#3a2a1a"/><circle cx="2" cy="0" r="5" fill="#3a2a1a"/><circle cx="14" cy="0" r="4" fill="#3a2a1a"/><path d="M-12 0H14" stroke="#c99a3e" stroke-width="1.2"/></g>';
  }
  function lampPaint() {
    var o = '', x = 2060, y = 1900;
    o += '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="14" fill="#2a2a2e"/><path d="M' + x + ' ' + (y - 6) + 'L' + (x - 30) + ' ' + (y - 140) + 'L' + (x + 30) + ' ' + (y - 220) + '" stroke="#3a3a3e" stroke-width="6" fill="none"/>';
    o += '<g class="hot" data-act="atm" data-i="lamp" tabindex="0" role="button" aria-label="מנורה"><path d="M' + (x + 8) + ' ' + (y - 236) + 'l60 0l-14 -46h-32z" fill="#2f5d4a"/><ellipse cx="' + (x + 38) + '" cy="' + (y - 236) + '" rx="30" ry="6" fill="#1a2a24"/><rect x="' + (x - 10) + '" y="' + (y - 300) + '" width="90" height="300" fill="transparent"/></g>';
    o += '<g data-show="a_lamp"><ellipse cx="' + (x + 38) + '" cy="' + (y - 234) + '" rx="24" ry="5" fill="#fff6c8"/><path d="M' + (x + 14) + ' ' + (y - 234) + 'L' + (x - 60) + ' ' + (y + 60) + 'H' + (x + 160) + 'L' + (x + 62) + ' ' + (y - 234) + 'Z" fill="#fff3c0" opacity=".14"/></g>';
    // צנצנות צבע ומכחולים
    var cols = ['#c0302a', '#2f5d7c', '#f0c441', '#2f7a3a', '#f4f0e6'];
    cols.forEach(function (c, i) { var jx = 2200 + i * 42, jy = 1880 + (i % 2) * 30; o += '<ellipse cx="' + (jx + 4) + '" cy="' + (jy + 6) + '" rx="18" ry="6" fill="#000" opacity=".3"/><rect x="' + (jx - 16) + '" y="' + (jy - 26) + '" width="32" height="30" rx="4" fill="#dfe8ec" opacity=".7"/><rect x="' + (jx - 14) + '" y="' + (jy - 14) + '" width="28" height="16" rx="3" fill="' + c + '"/><ellipse cx="' + jx + '" cy="' + (jy - 14) + '" rx="14" ry="4" fill="' + c + '"/>'; });
    o += '<path d="M2230 1960l90 -40" stroke="#c49a5a" stroke-width="5" stroke-linecap="round"/><path d="M2320 1920l12 -5" stroke="#2a2a2a" stroke-width="7" stroke-linecap="round"/><path d="M2250 1975l100 -26" stroke="#c49a5a" stroke-width="4" stroke-linecap="round"/><path d="M2350 1949l10 -3" stroke="#c0302a" stroke-width="6" stroke-linecap="round"/>';
    return o;
  }

  // ---------- לוח הבקרה ----------
  function panelStatic() {
    var p = PANEL, o = '';
    o += '<rect x="' + (p.x + 12) + '" y="' + (p.y + 16) + '" width="' + p.w + '" height="' + p.h + '" rx="14" fill="#000" opacity=".4" filter="url(#soft2)"/>';
    o += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="14" fill="#3a2010"/><rect x="' + (p.x + 14) + '" y="' + (p.y + 14) + '" width="' + (p.w - 28) + '" height="' + (p.h - 28) + '" rx="8" fill="#1f2a24"/><rect x="' + (p.x + 14) + '" y="' + (p.y + 14) + '" width="' + (p.w - 28) + '" height="' + (p.h - 28) + '" rx="8" fill="url(#gTower)" opacity=".25"/>';
    [[p.x + 26, p.y + 26], [p.x + p.w - 26, p.y + 26], [p.x + 26, p.y + p.h - 26], [p.x + p.w - 26, p.y + p.h - 26]].forEach(function (r) { o += '<circle cx="' + r[0] + '" cy="' + r[1] + '" r="5" fill="url(#gBrass)"/>'; });
    o += '<rect x="' + (p.x + 170) + '" y="' + (p.y + 26) + '" width="180" height="30" rx="4" fill="url(#gBrass)"/>' + A.txt(p.x + 260, p.y + 48, 'לוח הבקרה', 18, { fill: '#3a2208', weight: 800 });
    o += '<g id="panelDyn"></g>';
    return o;
  }
  function panel(S) {
    var p = PANEL, o = '';
    // נורת מתח
    var lx = p.x + 90, ly = p.y + 120, on = S.keyTurned;
    o += '<circle cx="' + lx + '" cy="' + ly + '" r="26" fill="url(#gBrass)"/>' + (on ? '<circle cx="' + lx + '" cy="' + ly + '" r="44" fill="url(#gGlowG)"/>' : '') + '<circle cx="' + lx + '" cy="' + ly + '" r="19" fill="' + (on ? '#7dff8a' : '#2a3a2e') + '"/><circle cx="' + (lx - 6) + '" cy="' + (ly - 6) + '" r="5" fill="#fff" opacity="' + (on ? .8 : .25) + '"/>';
    // מד קיטור
    var gx = p.x + 260, gy = p.y + 150, ga = on ? 50 : -60;
    o += '<circle cx="' + gx + '" cy="' + gy + '" r="64" fill="url(#gBrass)"/><circle cx="' + gx + '" cy="' + gy + '" r="54" fill="#fbf6e8"/>';
    for (var t = 0; t <= 10; t++) { var a = (-120 + t * 24) * Math.PI / 180; o += '<path d="M' + f1(gx + Math.sin(a) * 46) + ' ' + f1(gy - Math.cos(a) * 46) + 'L' + f1(gx + Math.sin(a) * 52) + ' ' + f1(gy - Math.cos(a) * 52) + '" stroke="' + (t > 7 ? '#c0302a' : '#2b1d12') + '" stroke-width="2"/>'; }
    o += '<path d="M' + f1(gx + Math.sin(80 * Math.PI / 180) * 49) + ' ' + f1(gy - Math.cos(80 * Math.PI / 180) * 49) + 'A49 49 0 0 1 ' + f1(gx + Math.sin(120 * Math.PI / 180) * 49) + ' ' + f1(gy - Math.cos(120 * Math.PI / 180) * 49) + '" stroke="#c0302a" stroke-width="5" fill="none"/>';
    o += '<g style="transform-origin:' + gx + 'px ' + gy + 'px;transform:rotate(' + ga + 'deg);transition:transform 2.4s cubic-bezier(.3,1.4,.5,1)"><path d="M' + gx + ' ' + (gy + 10) + 'L' + (gx - 3) + ' ' + gy + 'L' + gx + ' ' + (gy - 46) + 'L' + (gx + 3) + ' ' + gy + 'Z" fill="#1a1a1a"/></g><circle cx="' + gx + '" cy="' + gy + '" r="6" fill="url(#gBrass)"/>';
    // שקע המפתח מתחת ללוחית
    var kx = p.x + 90, ky = p.y + 240;
    o += '<rect x="' + (kx - 44) + '" y="' + (ky - 34) + '" width="88" height="68" rx="6" fill="#141a16"/>';
    o += '<g transform="translate(' + kx + ' ' + ky + ') scale(1.6)"><rect x="-14" y="-8" width="9" height="9" fill="#050505"/><rect x="-5" y="-5" width="16" height="6" rx="3" fill="#050505"/><rect x="5" y="-10" width="3" height="6" fill="#050505"/><circle cx="-9" cy="3" r="3" fill="#050505"/><circle cx="5" cy="3" r="3" fill="#050505"/></g>';
    if (S.keyIn) o += '<g style="transform-origin:' + kx + 'px ' + ky + 'px;transform:rotate(' + (S.keyTurned ? 90 : 0) + 'deg);transition:transform .6s">' + STATION.mainKey(kx + 2, ky - 2, 1.6) + '</g>';
    o += '<g class="hot" data-act="keyhole" tabindex="0" role="button" aria-label="שקע"><rect x="' + (kx - 46) + '" y="' + (ky - 36) + '" width="92" height="72" fill="transparent"/></g>';
    if (!S.panelOpen) {
      o += '<rect x="' + (kx - 50) + '" y="' + (ky - 40) + '" width="100" height="80" rx="4" fill="url(#gBrass)" stroke="#7a5516" stroke-width="2"/><path d="M' + (kx - 40) + ' ' + (ky - 26) + 'h80M' + (kx - 40) + ' ' + (ky + 26) + 'h80" stroke="#f6df98" stroke-width="1.4" opacity=".6"/>';
      [[-40, -30], [40, -30], [-40, 30], [40, 30]].forEach(function (s) { o += '<circle cx="' + (kx + s[0]) + '" cy="' + (ky + s[1]) + '" r="5" fill="#c8ccd0" stroke="#5a5f66" stroke-width="1"/><path d="M' + (kx + s[0] - 3.4) + ' ' + (ky + s[1] - 2.4) + 'l6.8 4.8" stroke="#5a5f66" stroke-width="1.4"/>'; });
      o += '<g class="hot" data-act="plate" tabindex="0" role="button" aria-label="לוחית מוברגת"><rect x="' + (kx - 52) + '" y="' + (ky - 42) + '" width="104" height="84" fill="transparent"/></g>';
    } else o += '<path d="M' + (kx + 56) + ' ' + (ky + 46) + 'l96 -6l4 70l-96 6z" fill="url(#gBrass)" stroke="#7a5516" stroke-width="2" opacity=".95"/>';
    // כפתור היציאה
    var bx = p.x + 420, by = p.y + 180;
    o += '<circle cx="' + bx + '" cy="' + (by + 6) + '" r="58" fill="#1a1a1a" opacity=".5"/><circle cx="' + bx + '" cy="' + by + '" r="56" fill="url(#gBrass)"/><circle cx="' + bx + '" cy="' + (by - 4) + '" r="42" fill="url(#gRed)" id="goBtn"/><ellipse cx="' + (bx - 12) + '" cy="' + (by - 22) + '" rx="16" ry="8" fill="#fff" opacity=".3"/>';
    o += '<g class="hot" data-act="go" tabindex="0" role="button" aria-label="כפתור גדול"><circle cx="' + bx + '" cy="' + by + '" r="58" fill="transparent"/></g>';
    return o;
  }

  // ---------- צלמיות החפצים (viewBox -34..34) ----------
  function icon(k, onBoard) {
    switch (k) {
      case 'flashlight': return '<g><rect x="-6" y="-22" width="12" height="34" rx="3" fill="url(#gSteel)" stroke="#3a3e44" stroke-width="1"/><path d="M-9 12h18l-2 12h-14z" fill="url(#gSteel)" stroke="#3a3e44" stroke-width="1"/><ellipse cx="0" cy="24" rx="7" ry="2.4" fill="#fff6c0"/><rect x="-3" y="-8" width="6" height="8" rx="1.5" fill="#c0302a"/><path d="M-6 -16h12M-6 -12h12" stroke="#3a3e44" stroke-width=".8"/></g>';
      case 'screwdriver': return '<g><rect x="-6" y="-26" width="12" height="24" rx="5" fill="#b8742a" stroke="#6a3a10" stroke-width="1"/><path d="M-3 -24v20M2 -24v20" stroke="#8a5018" stroke-width="1"/><rect x="-2" y="-2" width="4" height="22" fill="url(#gSteel)"/><path d="M-3 20h6l-1 6h-4z" fill="#8a9299"/></g>';
      case 'magnet': return '<g><path d="M-14 12V-4a14 14 0 0 1 28 0V12h-9V-4a5 5 0 0 0 -10 0V12z" fill="#c0302a" stroke="#6a1010" stroke-width="1.2"/><rect x="-14" y="8" width="9" height="8" fill="#d8dde2" stroke="#5a5f66" stroke-width="1"/><rect x="5" y="8" width="9" height="8" fill="#d8dde2" stroke="#5a5f66" stroke-width="1"/><path d="M0 -18q6 -8 2 -14" stroke="#8a7a5a" stroke-width="1.4" fill="none"/></g>';
      case 'clover': return TOWN.cloverKey(-8, 0, 1.6, 0);
      case 'rail_s6': return railPiece(0, 6);
      case 'rail_c4': return railPiece(.18, 4);
      case 'rail_c6': return railPiece(.18, 6);
      case 'rail_c8': return railPiece(.18, 8);
      case 'hand_black': return '<g><path d="M-26 0Q-24 -3 0 -3H18L24 0L18 3H0Q-24 3 -26 0Z" fill="#1a1a1a"/><rect x="-21" y="-3.6" width="7.2" height="7.2" fill="#d8c8a8" stroke="#1a1a1a" stroke-width="1"/></g>';
      case 'hand_brass': return '<g><path d="M-26 0Q-24 -3 0 -3H18L24 0L18 3H0Q-24 3 -26 0Z" fill="#c99a3e" stroke="#7a5516" stroke-width=".8"/><circle cx="-17.5" cy="0" r="3.6" fill="#d8c8a8" stroke="#7a5516" stroke-width="1"/></g>';
      case 'swan': return LAKE.swanArt(4, 16, .95, true);
      case 'ring': return FAIR.ringArt(0, 0, 2.4);
      case 'letter': return TOWN.letterArt(0, 0, .95);
      case 'star': return TOWN.starToken(0, 0, 1.9);
      case 'ticket': return STATION.ticketArt(0, 0, .38, 0, 0);
      case 'key': return STATION.mainKey(4, 0, 1.6);
    }
    return '';
  }
  // קטע מסילה: עקמומיות ומספר אדנים
  function railPiece(curve, n) {
    var pts = [], L = 50, o = '';
    for (var i = 0; i <= 20; i++) { var t = i / 20 - .5, x = t * L; pts.push([x, -curve * (L * L / 4 - x * x) / 14 + (curve ? 4 : 0)]); }
    var sl = '';
    for (var k = 0; k < n; k++) {
      var t2 = (k + .5) / n, idx = t2 * 20, j = Math.floor(idx), f = idx - j, a = pts[j], b = pts[Math.min(20, j + 1)], px = a[0] + (b[0] - a[0]) * f, py = a[1] + (b[1] - a[1]) * f, dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy); dx /= Ln; dy /= Ln;
      sl += 'M' + f1(px - dy * 9) + ' ' + f1(py + dx * 9) + 'L' + f1(px + dy * 9) + ' ' + f1(py - dx * 9);
    }
    o += '<path d="' + sl + '" stroke="#5a3a22" stroke-width="3.6"/>';
    o += '<path d="' + A.poly(A.offset(pts, 5)) + A.poly(A.offset(pts, -5)) + '" stroke="#3a3836" stroke-width="2.4" fill="none"/><path d="' + A.poly(A.offset(pts, 5)) + A.poly(A.offset(pts, -5)) + '" stroke="#c9ced2" stroke-width="1" fill="none" transform="translate(-.4,-.6)"/>';
    return '<g>' + o + '</g>';
  }
  function defs() {
    return '<defs><linearGradient id="gSpine" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><radialGradient id="gGlowG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b0ffb8" stop-opacity=".9"/><stop offset="1" stop-color="#40ff60" stop-opacity="0"/></radialGradient></defs>';
  }
  function build() {
    return defs() + table() + note() + photoFrame() + teacup() + toolTray() + drawerStatic() + notebook() + lampPaint() + panelStatic();
  }
  return { build: build, drawer: drawer, pages: pages, panel: panel, icon: icon, NAMES: NAMES, DRAWER: DRAWER, PANEL: PANEL, railPiece: railPiece };
})();
