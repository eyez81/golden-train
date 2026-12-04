/* הזהבית – הירייד: קרוסלה, גלגל ענק, זרוע הטבעות */
var FAIR = (function () {
  var A = ART, f1 = A.f1;
  var C = { x: 2585, y: 1090, rx: 98, ry: 36, pr: 78, prY: 27, H: 92 };
  var ANIMALS = ['horse', null, 'lion', 'rooster', 'deer', 'pig', 'zebra', 'seahorse'];
  var ARM = { x: 2716, y: 1170 };
  var FW = { x: 2790, y: 950, r: 88 };

  function saddle(x, y) { return '<path d="M' + (x - 5) + ' ' + (y - 2) + 'q5 -5 10 0v4q-5 3 -10 0z" fill="#b8282a"/><path d="M' + (x - 5) + ' ' + (y + 2) + 'q5 3 10 0" stroke="#f0c441" stroke-width="1.2" fill="none"/>'; }
  function animal(k, x, y, s) {
    var o = '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + s + ')">';
    switch (k) {
      case 'horse': o += '<path d="M-9 -1l-4 7M-5 0l-1 8M5 0l3 7M8 -1l5 5" stroke="#f4efe6" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="0" cy="-4" rx="11" ry="5.6" fill="#f4efe6"/><path d="M6 -6Q9 -14 13 -17" stroke="#f4efe6" stroke-width="5.4" stroke-linecap="round"/><ellipse cx="16" cy="-17" rx="5.4" ry="3" fill="#f4efe6" transform="rotate(25 16 -17)"/><circle cx="16" cy="-18.5" r=".8" fill="#111"/><path d="M7 -9Q9 -16 12 -19" stroke="#8a5a2a" stroke-width="2" fill="none"/><path d="M-11 -5q-6 1 -7 8" stroke="#8a5a2a" stroke-width="2.2" fill="none"/>'; break;
      case 'lion': o += '<ellipse cx="0" cy="-4" rx="11" ry="6" fill="#d8a040"/><circle cx="11" cy="-9" r="7" fill="#a8641e"/><circle cx="12" cy="-9" r="4.2" fill="#e0b050"/><path d="M-8 1v7M-3 1v7M5 1v7M9 1v7" stroke="#d8a040" stroke-width="3"/><path d="M-11 -5q-6 -2 -6 -8" stroke="#d8a040" stroke-width="1.6" fill="none"/>'; break;
      case 'rooster': o += '<ellipse cx="0" cy="-4" rx="9" ry="7" fill="#f4efe6"/><path d="M-9 -6q-8 -10 -4 -14q2 6 6 8z" fill="#2f6b3a"/><circle cx="8" cy="-12" r="4" fill="#f4efe6"/><path d="M7 -17l1 -3l2 2l1 -3l1 3" fill="#c0302a" stroke="#c0302a"/><path d="M12 -12l3 1l-3 1z" fill="#f0c441"/><path d="M-2 3v6M3 3v6" stroke="#f0c441" stroke-width="1.6"/>'; break;
      case 'deer': o += '<ellipse cx="0" cy="-4" rx="11" ry="5.4" fill="#b8783a"/><path d="M9 -6l4 -8" stroke="#b8783a" stroke-width="4"/><ellipse cx="14" cy="-15" rx="4" ry="2.6" fill="#b8783a"/><path d="M13 -17l-2 -6M15 -17l2 -6M12 -21l-2 -1M16 -21l2 -1" stroke="#6a4424" stroke-width="1.1"/><path d="M-8 0v8M-4 0v8M5 0v8M9 0v8" stroke="#b8783a" stroke-width="2.4"/>'; break;
      case 'pig': o += '<ellipse cx="0" cy="-3" rx="12" ry="7" fill="#f0a8b0"/><ellipse cx="12" cy="-4" rx="3" ry="3.6" fill="#e890a0"/><path d="M5 -10l2 -4l2 3" fill="#e890a0"/><path d="M-8 3v5M-3 3v5M4 3v5M8 3v5" stroke="#e890a0" stroke-width="3"/><path d="M-12 -4q-4 -2 -2 -6" stroke="#e890a0" stroke-width="1.4" fill="none"/>'; break;
      case 'zebra': o += '<path d="M-9 -1l-4 7M-5 0l-1 8M5 0l3 7M8 -1l5 5" stroke="#f8f8f8" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="0" cy="-4" rx="11" ry="5.6" fill="#f8f8f8"/><path d="M6 -6Q9 -14 13 -17" stroke="#f8f8f8" stroke-width="5.4" stroke-linecap="round"/><ellipse cx="16" cy="-17" rx="5.4" ry="3" fill="#f8f8f8" transform="rotate(25 16 -17)"/><circle cx="16" cy="-18.5" r=".8" fill="#111"/><path d="M7 -9Q9 -16 12 -19" stroke="#1a1a1a" stroke-width="2" fill="none"/><path d="M-11 -5q-6 1 -7 8" stroke="#1a1a1a" stroke-width="2.2" fill="none"/>' + '<path d="M-7 -9v9M-2 -10v10M3 -9v9M8 -11l3 5M10 -14l3 3" stroke="#1a1a1a" stroke-width="1.6"/>'; break;
      case 'seahorse': o += '<path d="M2 8q-10 -2 -6 -10q4 -6 0 -12q4 -6 10 -2q2 4 -2 4q4 4 2 10q-2 6 -4 10" stroke="#3aa0a0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 -16l7 1" stroke="#3aa0a0" stroke-width="3"/><path d="M-4 -6l-4 -2M-4 0l-4 0" stroke="#2a8080" stroke-width="2"/>'; break;
      case 'swan': o += LAKE.swanArt(0, 6, .62, true); break;
    }
    if (k !== 'swan' && k !== 'seahorse') o += saddle(-1, -9);
    if (k === 'seahorse') o += saddle(-2, -4);
    return o + '</g>';
  }

  function carousel(S, phase) {
    var c = C, o = '', items = [];
    var animals = ANIMALS.slice(); if (S.swanOn) animals[1] = 'swan';
    for (var i = 0; i < 8; i++) {
      var t = phase + i / 8 * 2 * Math.PI, px = c.x + Math.cos(t) * c.pr, py = c.y + Math.sin(t) * c.prY;
      items.push({ i: i, x: px, y: py, s: Math.sin(t), a: animals[i] });
    }
    items.sort(function (a, b) { return a.y - b.y; });
    // במה
    o += '<ellipse cx="' + (c.x + 20) + '" cy="' + (c.y + 12) + '" rx="' + (c.rx + 12) + '" ry="' + (c.ry + 8) + '" fill="#142208" opacity=".3" filter="url(#soft2)"/>';
    o += '<path d="M' + (c.x - c.rx) + ' ' + c.y + 'v8a' + c.rx + ' ' + c.ry + ' 0 0 0 ' + (2 * c.rx) + ' 0v-8z" fill="#7a1d18"/>';
    o += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="' + c.rx + '" ry="' + c.ry + '" fill="#c9a26a"/><ellipse cx="' + c.x + '" cy="' + c.y + '" rx="' + c.rx + '" ry="' + c.ry + '" fill="url(#pPlanks)" opacity=".4"/>';
    o += '<rect x="' + (c.x - 8) + '" y="' + (c.y - c.H) + '" width="16" height="' + c.H + '" fill="#efe0b8"/><rect x="' + (c.x - 8) + '" y="' + (c.y - c.H) + '" width="16" height="' + c.H + '" fill="url(#gCyl)" opacity=".4"/>';
    for (var m = 0; m < 6; m++) o += '<rect x="' + (c.x - 6) + '" y="' + (c.y - c.H + 6 + m * 8) + '" width="12" height="5" fill="' + (m % 2 ? '#c0302a' : '#f0c441') + '" opacity=".7"/>';
    items.forEach(function (it) {
      var top = it.y - c.H, bob = Math.sin(phase * 3 + it.i) * 3;
      o += '<path d="M' + f1(it.x) + ' ' + f1(it.y) + 'V' + f1(top) + '" stroke="#d4a64a" stroke-width="2.6"/><path d="M' + f1(it.x - .6) + ' ' + f1(it.y) + 'V' + f1(top) + '" stroke="#fff3c0" stroke-width=".8"/>';
      if (it.a) o += animal(it.a, it.x, it.y - 30 + bob, 1.3 * (it.s > 0 ? 1 : .9));
      else o += '<rect x="' + f1(it.x - 4) + '" y="' + f1(it.y - 34) + '" width="8" height="5" rx="1" fill="url(#gBrass)" stroke="#7a5516" stroke-width=".8"/><rect x="' + f1(it.x - 2.6) + '" y="' + f1(it.y - 30) + '" width="5.2" height="3" fill="#3a3a3e"/>';
    });
    // גג
    var rt = c.y - c.H;
    for (var k = 0; k < 12; k++) {
      var a0 = k / 12 * Math.PI, a1 = (k + 1) / 12 * Math.PI, x0 = c.x - Math.cos(a0) * (c.rx + 6), x1 = c.x - Math.cos(a1) * (c.rx + 6), y0 = rt + Math.sin(a0) * (c.ry + 4) * .4, y1 = rt + Math.sin(a1) * (c.ry + 4) * .4;
      o += '<path d="M' + f1(x0) + ' ' + f1(y0) + 'L' + c.x + ' ' + (rt - 62) + 'L' + f1(x1) + ' ' + f1(y1) + 'Z" fill="' + (k % 2 ? '#f4ecd8' : '#c0302a') + '"/>';
    }
    o += '<path d="M' + (c.x - c.rx - 6) + ' ' + rt + 'L' + c.x + ' ' + (rt - 62) + 'L' + (c.x + c.rx + 6) + ' ' + rt + '" fill="url(#gTower)" opacity=".5"/>';
    for (var v = 0; v < 13; v++) { var xx = c.x - c.rx - 6 + v * (2 * c.rx + 12) / 12; o += '<path d="M' + f1(xx) + ' ' + rt + 'q' + f1((2 * c.rx + 12) / 24) + ' 9 ' + f1((2 * c.rx + 12) / 12) + ' 0" fill="' + (v % 2 ? '#f0c441' : '#c0302a') + '"/>'; }
    o += '<path d="M' + c.x + ' ' + (rt - 62) + 'v-12" stroke="#c99a3e" stroke-width="2"/><path d="M' + c.x + ' ' + (rt - 74) + 'l12 3l-12 4z" fill="#c0302a"/>';
    o += '<g class="hot" data-act="carousel" tabindex="0" role="button" aria-label="קרוסלה"><ellipse cx="' + c.x + '" cy="' + (c.y - 30) + '" rx="' + (c.rx + 6) + '" ry="' + (c.ry + 40) + '" fill="transparent"/></g>';
    return o;
  }
  function booth() {
    var x = 2470, y = 1176, o = A.gshadow(x + 20, y + 3, 24, 6, .3);
    o += '<rect x="' + (x - 18) + '" y="' + (y - 44) + '" width="36" height="44" fill="#2f5d7c"/><path d="M' + (x - 22) + ' ' + (y - 44) + 'h44l-6 -12h-32z" fill="#f0c441"/><rect x="' + (x - 12) + '" y="' + (y - 38) + '" width="24" height="16" fill="#1a2a3a"/>';
    o += '<g class="hot" data-act="fairLever" tabindex="0" role="button" aria-label="ידית"><rect x="' + (x + 14) + '" y="' + (y - 40) + '" width="24" height="40" fill="transparent"/><rect x="' + (x + 18) + '" y="' + (y - 14) + '" width="10" height="6" fill="#3a3a3e"/><g id="fairLeverArm" style="transform-origin:' + (x + 23) + 'px ' + (y - 11) + 'px;transition:transform .4s"><path d="M' + (x + 23) + ' ' + (y - 11) + 'L' + (x + 28) + ' ' + (y - 32) + '" stroke="#2a2a2e" stroke-width="3"/><circle cx="' + (x + 28) + '" cy="' + (y - 32) + '" r="3.8" fill="#c0302a"/></g></g>';
    o += A.person(x - 2, y - 22, .7, '#c0302a', { hat: '#f4ecd8' });
    return o;
  }
  function ringArm(S) {
    var x = ARM.x, y = ARM.y, o = A.gshadow(x + 12, y + 2, 14, 4, .3);
    o += '<path d="M' + x + ' ' + y + 'V' + (y - 70) + 'H' + (x - 34) + '" stroke="#2a2a2e" stroke-width="3.4" fill="none"/><path d="M' + x + ' ' + (y - 54) + 'L' + (x - 16) + ' ' + (y - 70) + '" stroke="#2a2a2e" stroke-width="1.6"/>';
    o += '<path d="M' + (x - 34) + ' ' + (y - 70) + 'v6" stroke="#2a2a2e" stroke-width="2"/><path d="M' + (x - 38) + ' ' + (y - 64) + 'h8" stroke="#2a2a2e" stroke-width="2"/>';
    if (S.ringDown && !S.ringTaken) o += '<g class="hot" data-act="ring" tabindex="0" role="button" aria-label="טבעת"><circle cx="' + (x - 34) + '" cy="' + (y - 56) + '" r="14" fill="transparent"/>' + ringArt(x - 34, y - 56, 1) + '</g>';
    return o;
  }
  function ringArt(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="7" fill="none" stroke="#7a5516" stroke-width="3.4"/><circle r="7" fill="none" stroke="url(#gGold)" stroke-width="2.4"/><path d="M-4 -5a6 6 0 0 1 6 -2" stroke="#fff8d0" stroke-width="1" fill="none"/></g>'; }
  function ferris() {
    var w = FW, o = '';
    o += '<ellipse cx="' + (w.x + 40) + '" cy="' + (w.y + w.r + 26) + '" rx="70" ry="12" fill="#142208" opacity=".3" filter="url(#soft2)"/>';
    o += '<path d="M' + (w.x - 50) + ' ' + (w.y + w.r + 24) + 'L' + w.x + ' ' + w.y + 'L' + (w.x + 50) + ' ' + (w.y + w.r + 24) + '" stroke="#5a6a7a" stroke-width="5" fill="none"/>';
    o += '<g class="hot" data-act="atm" data-i="ferris" tabindex="0" role="button" aria-label="גלגל ענק"><circle cx="' + w.x + '" cy="' + w.y + '" r="' + (w.r + 12) + '" fill="transparent"/><g id="ferrisRot" style="transform-origin:' + w.x + 'px ' + w.y + 'px">';
    o += '<circle cx="' + w.x + '" cy="' + w.y + '" r="' + w.r + '" fill="none" stroke="#e8eef4" stroke-width="3"/><circle cx="' + w.x + '" cy="' + w.y + '" r="' + (w.r - 10) + '" fill="none" stroke="#c8d0d8" stroke-width="1.4"/>';
    for (var i = 0; i < 16; i++) { var a = i / 16 * 2 * Math.PI; o += '<path d="M' + w.x + ' ' + w.y + 'L' + f1(w.x + Math.cos(a) * w.r) + ' ' + f1(w.y + Math.sin(a) * w.r) + '" stroke="#c8d0d8" stroke-width="1"/>'; }
    o += '</g>';
    for (var g = 0; g < 8; g++) {
      var b = g / 8 * 2 * Math.PI, gx = w.x + Math.cos(b) * w.r, gy = w.y + Math.sin(b) * w.r;
      o += '<g class="gondola" style="transform-origin:' + w.x + 'px ' + w.y + 'px"><path d="M' + f1(gx) + ' ' + f1(gy) + 'v6" stroke="#5a6a7a" stroke-width="1.4"/><path d="M' + f1(gx - 9) + ' ' + f1(gy + 6) + 'h18v10q-9 5 -18 0z" fill="' + ['#c0302a', '#2f5d7c', '#f0c441', '#2f7a3a'][g % 4] + '"/><path d="M' + f1(gx - 10) + ' ' + f1(gy + 6) + 'q10 -6 20 0" fill="#f4ecd8"/></g>';
    }
    o += '<circle cx="' + w.x + '" cy="' + w.y + '" r="7" fill="#3a3a3e"/></g>';
    return o;
  }
  function bunting(x1, y1, x2, y2, n) {
    var o = '<path d="M' + x1 + ' ' + y1 + 'Q' + ((x1 + x2) / 2) + ' ' + (Math.max(y1, y2) + 14) + ' ' + x2 + ' ' + y2 + '" stroke="#5a4a3a" stroke-width="1" fill="none"/>', cols = ['#c0302a', '#f0c441', '#2f5d7c', '#2f7a3a', '#f4ecd8'];
    for (var i = 1; i < n; i++) {
      var t = i / n, x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * ((x1 + x2) / 2) + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * (Math.max(y1, y2) + 14) + t * t * y2;
      o += '<g class="flap" style="transform-origin:' + f1(x) + 'px ' + f1(y) + 'px;animation-delay:' + f1(-i * .2) + 's"><path d="M' + f1(x - 4) + ' ' + f1(y) + 'h8l5 11z" fill="' + cols[i % 5] + '"/></g>';
    }
    return o;
  }
  function stand() {
    var x = 2760, y = 1230, o = A.gshadow(x + 20, y + 3, 26, 6, .3);
    o += '<rect x="' + (x - 22) + '" y="' + (y - 30) + '" width="44" height="30" fill="#f4ecd8"/><path d="M' + (x - 22) + ' ' + (y - 30) + 'h44" stroke="#e890a0" stroke-width="6" stroke-dasharray="6 6"/><path d="M' + (x - 26) + ' ' + (y - 52) + 'h52l-4 14h-44z" fill="#e890a0"/>';
    [[-10, -36], [0, -40], [10, -36]].forEach(function (c) { o += '<path d="M' + (x + c[0]) + ' ' + (y + c[1] + 10) + 'v8" stroke="#d8c8a8" stroke-width="1.4"/><circle cx="' + (x + c[0]) + '" cy="' + (y + c[1] + 6) + '" r="6" fill="#f8c8d8"/>'; });
    [['#c0302a', -30], ['#2f5d7c', -36], ['#f0c441', -26], ['#2f7a3a', -40]].forEach(function (b, k) { var bx = x + 30 + k * 7, by = y - 60 + b[1] / 2; o += '<path d="M' + (x + 28) + ' ' + (y - 4) + 'Q' + (bx + 4) + ' ' + (by + 20) + ' ' + bx + ' ' + (by + 8) + '" stroke="#888" stroke-width=".6" fill="none"/><ellipse cx="' + (bx + 2) + '" cy="' + by + '" rx="6" ry="7.4" fill="' + b[0] + '"/><path d="M' + (bx - 1) + ' ' + (by - 3) + 'q1 -2 3 -2" stroke="#fff" stroke-width="1" opacity=".7"/>'; });
    return o;
  }
  function build() {
    var o = '';
    o += '<ellipse cx="2650" cy="1030" rx="230" ry="210" fill="url(#pDirt)"/><ellipse cx="2650" cy="1030" rx="230" ry="210" fill="none" stroke="#6f8a3a" stroke-width="18" opacity=".45" filter="url(#soft2)"/>';
    o += bunting(2450, 860, 2640, 880, 10) + bunting(2470, 1240, 2650, 1250, 10);
    o += ferris() + '<g id="carousel"></g>' + booth() + '<g id="ringArm"></g>' + stand();
    o += A.person(2650, 1210, .9, '#2f5d7c') + A.person(2668, 1214, .7, '#f0c441') + A.person(2520, 1230, 1, '#8a3a5a', { hat: '#3a2a1e' });
    [[2440, 790], [2870, 1180], [2430, 950]].forEach(function (t, k) { o += A.oak(t[0], t[1], .6, 1500 + k); });
    return o;
  }
  return { build: build, carousel: carousel, ringArm: ringArm, ringArt: ringArt, animal: animal, C: C };
})();
