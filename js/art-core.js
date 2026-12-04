/* הזהבית – עזרי ציור משותפים: צבעים, צורות, עצים, בתים, מסילות */
var ART = (function () {
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // Catmull-Rom → מסלול בזייה חלק
  function smooth(pts, closed) {
    var n = pts.length, d = 'M' + f1(pts[0][0]) + ' ' + f1(pts[0][1]);
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
      d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f1(p2[0]) + ' ' + f1(p2[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  // דגימה צפופה של קו Catmull-Rom פתוח (לרכבת ולמסילות)
  function sample(pts, step) {
    var out = [], n = pts.length;
    for (var i = 0; i < n - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
      var len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), k = Math.max(2, Math.ceil(len / (step || 6)));
      for (var j = 0; j < k; j++) {
        var t = j / k, t2 = t * t, t3 = t2 * t;
        out.push([
          .5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          .5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
        ]);
      }
    }
    out.push(pts[n - 1].slice());
    return out;
  }
  function poly(p) { var d = ''; for (var i = 0; i < p.length; i++) d += (i ? 'L' : 'M') + f1(p[i][0]) + ' ' + f1(p[i][1]); return d; }
  function offset(p, o) {
    var r = [];
    for (var i = 0; i < p.length; i++) {
      var a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      r.push([p[i][0] - dy / L * o, p[i][1] + dx / L * o]);
    }
    return r;
  }
  function lengthOf(p) { var s = 0; for (var i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }

  function txt(x, y, s, size, opt) {
    opt = opt || {};
    return '<text class="' + (opt.font === 'hand' ? 'f-hand' : 'f-print') + '" x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="' + (opt.anchor || 'middle') + '" fill="' + (opt.fill || '#2b1d12') + '"' + (opt.weight ? ' font-weight="' + opt.weight + '"' : '') + (opt.rot ? ' transform="rotate(' + opt.rot + ' ' + x + ' ' + y + ')"' : '') + (opt.extra || '') + '>' + esc(s) + '</text>';
  }

  // ---------- צבעים ----------
  function hsl(h, s, l, a) { return 'hsl(' + f1(h) + ' ' + f1(s) + '% ' + f1(l) + '%' + (a !== undefined ? ' / ' + a : '') + ')'; }

  // ---------- הגדרות SVG משותפות ----------
  function defs() {
    var d = '<defs>';
    // דוגמאות מרקם (התמונות נוצרות בדפדפן)
    [['Grass', 256], ['Meadow', 256], ['Dirt', 256], ['Ballast', 128], ['Water', 512], ['Stone', 256], ['Wood', 600], ['Rock', 256], ['Field', 256], ['Cobble', 128], ['Foliage', 160], ['FoliageL', 160], ['FoliageW', 160], ['Needles', 128]].forEach(function (t) {
      d += '<pattern id="p' + t[0] + '" patternUnits="userSpaceOnUse" width="' + t[1] + '" height="' + t[1] + '"><image class="tex" data-tex="' + t[0] + '" width="' + t[1] + '" height="' + t[1] + '" href=""/></pattern>';
    });
    d += '<pattern id="pTiles" patternUnits="userSpaceOnUse" width="16" height="11"><rect width="16" height="11" fill="#a8452f"/><path d="M0 10.5H16M8 0V5.5M0 5.5H16M4 5.5V11M12 5.5V11" stroke="#6e2a1c" stroke-width="1" opacity=".65"/><path d="M0 1H16M0 6.5H16" stroke="#d27a5c" stroke-width=".8" opacity=".55"/></pattern>';
    d += '<pattern id="pTilesG" patternUnits="userSpaceOnUse" width="14" height="10"><rect width="14" height="10" fill="#5d6670"/><path d="M0 9.5H14M7 0V5M0 5H14M3.5 5V10M10.5 5V10" stroke="#3a4048" stroke-width="1" opacity=".7"/><path d="M0 1H14M0 6H14" stroke="#8a949e" stroke-width=".7" opacity=".5"/></pattern>';
    d += '<pattern id="pBrick" patternUnits="userSpaceOnUse" width="18" height="10"><rect width="18" height="10" fill="#b0573c"/><path d="M0 4.5H18M0 9.5H18M9 0V4.5M0 4.5V9.5M18 4.5V9.5" stroke="#e7d3b8" stroke-width="1.1" opacity=".75"/><rect x="1" y="1" width="6" height="3" fill="#c46b4c" opacity=".5"/><rect x="11" y="6" width="5" height="3" fill="#8e4330" opacity=".45"/></pattern>';
    d += '<pattern id="pPlaster" patternUnits="userSpaceOnUse" width="40" height="40"><rect width="40" height="40" fill="#efe3c9"/><circle cx="7" cy="9" r="3" fill="#e2d3b3" opacity=".6"/><circle cx="28" cy="26" r="4" fill="#f7eedc" opacity=".7"/><circle cx="31" cy="6" r="2" fill="#dccaa6" opacity=".5"/></pattern>';
    d += '<pattern id="pPlanks" patternUnits="userSpaceOnUse" width="40" height="9"><rect width="40" height="9" fill="#8a5a36"/><path d="M0 8.5H40" stroke="#4e2f18" stroke-width="1.2"/><path d="M3 3Q15 2 26 4T40 3" stroke="#a87448" stroke-width=".8" fill="none" opacity=".7"/><path d="M22 0V9" stroke="#4e2f18" stroke-width=".8" opacity=".6"/></pattern>';
    d += '<pattern id="pVPlanks" patternUnits="userSpaceOnUse" width="10" height="40"><rect width="10" height="40" fill="#7e5030"/><path d="M9.5 0V40" stroke="#4a2a14" stroke-width="1.2"/><path d="M3 0Q2 14 4 26T3 40" stroke="#9c6a42" stroke-width=".8" fill="none" opacity=".7"/></pattern>';
    // מעברי צבע
    d += '<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe6ee"/><stop offset=".45" stop-color="#7fa6b8"/><stop offset="1" stop-color="#3e5f72"/></linearGradient>';
    d += '<linearGradient id="gGlassWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f3b44c"/></linearGradient>';
    d += '<radialGradient id="gLake" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#2d6f7f"/><stop offset=".6" stop-color="#3f8a92"/><stop offset=".9" stop-color="#6aa9a2"/><stop offset="1" stop-color="#93c0ae"/></radialGradient>';
    d += '<linearGradient id="gTrunk" x1="0" x2="1"><stop offset="0" stop-color="#6b4a2e"/><stop offset=".5" stop-color="#4a3220"/><stop offset="1" stop-color="#2e1f13"/></linearGradient>';
    d += '<linearGradient id="gBirch" x1="0" x2="1"><stop offset="0" stop-color="#f6f2e8"/><stop offset=".6" stop-color="#d9d3c4"/><stop offset="1" stop-color="#a9a291"/></linearGradient>';
    d += '<linearGradient id="gBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6df98"/><stop offset=".45" stop-color="#c99a3e"/><stop offset="1" stop-color="#7a5516"/></linearGradient>';
    d += '<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".35" stop-color="#f0c441"/><stop offset=".7" stop-color="#c58f17"/><stop offset="1" stop-color="#8a5c0c"/></linearGradient>';
    d += '<linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4e8"/><stop offset=".5" stop-color="#8d969e"/><stop offset="1" stop-color="#4c545b"/></linearGradient>';
    d += '<linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2574c"/><stop offset="1" stop-color="#8e1f1a"/></linearGradient>';
    d += '<radialGradient id="gDark" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#1c1712"/><stop offset="1" stop-color="#050403"/></radialGradient>';
    d += '<radialGradient id="gBeam" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6" stop-opacity=".0"/><stop offset=".7" stop-color="#fff2c0" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".0"/></radialGradient>';
    d += '<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd257" stop-opacity=".35"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></radialGradient>';
    d += '<radialGradient id="gSky" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#2b2f55"/><stop offset="1" stop-color="#0d1024"/></radialGradient>';
    d += '<radialGradient id="gBall" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#f2ffb0" stop-opacity=".22"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#061200" stop-opacity=".18"/><stop offset="1" stop-color="#061200" stop-opacity=".55"/></radialGradient>';
    d += '<linearGradient id="gTier" x1="0" x2="1"><stop offset="0" stop-color="#e8ffd0" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#020a04" stop-opacity=".5"/></linearGradient>';
    d += '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>';
    d += '<filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>';
    d += '<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>';
    return d + '</defs>';
  }

  // ---------- מרקמים מצוירים בקנבס ----------
  function textures(root) {
    var R = rng(11);
    function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
    function tile(g, w, fn) { // ציור עם עטיפה כדי שהאריח יהיה רציף
      for (var ox = -w; ox <= w; ox += w) for (var oy = -w; oy <= w; oy += w) { g.save(); g.translate(ox, oy); fn(g); g.restore(); }
    }
    var out = {};
    // דשא
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#5f8a32'; g.fillRect(0, 0, 256, 256);
      var r = rng(5), blades = [];
      for (var i = 0; i < 2600; i++) blades.push([r() * 256, r() * 256, 2 + r() * 6, (r() - .5) * 1.2, r()]);
      tile(g, 256, function (g) {
        for (var i = 0; i < 40; i++) { var x = (i * 53) % 256, y = (i * 97) % 256; var gr = g.createRadialGradient(x, y, 0, x, y, 50); gr.addColorStop(0, i % 2 ? 'rgba(120,160,60,.25)' : 'rgba(40,70,20,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 50, y - 50, 100, 100); }
        blades.forEach(function (b) {
          var l = 28 + b[4] * 30; g.strokeStyle = 'hsl(' + (78 + b[4] * 30) + ',' + (40 + b[4] * 20) + '%,' + l + '%)'; g.lineWidth = .9;
          g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] + b[3] * b[2], b[1] - b[2]); g.stroke();
        });
      });
      out.Grass = c.toDataURL('image/png');
    })();
    // אחו בהיר יותר עם פרחים
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#7d9c3e'; g.fillRect(0, 0, 256, 256);
      var r = rng(8);
      tile(g, 256, function (g) {
        for (var i = 0; i < 1800; i++) { var x = r() * 256, y = r() * 256, h = 2 + r() * 5; g.strokeStyle = 'hsl(' + (70 + r() * 25) + ',45%,' + (32 + r() * 28) + '%)'; g.lineWidth = .9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 2, y - h); g.stroke(); }
      });
      r = rng(9);
      for (var j = 0; j < 70; j++) { var fx = r() * 256, fy = r() * 256; g.fillStyle = ['#fff6e0', '#f5d84a', '#e8a7c8', '#ffffff', '#c9b6f0'][j % 5]; g.beginPath(); g.arc(fx, fy, 1.1 + r(), 0, 7); g.fill(); }
      out.Meadow = c.toDataURL('image/png');
    })();
    // שדה חיטה
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#c9a548'; g.fillRect(0, 0, 256, 256);
      var r = rng(21);
      tile(g, 256, function (g) {
        for (var i = 0; i < 2200; i++) { var x = r() * 256, y = r() * 256, h = 5 + r() * 6; g.strokeStyle = 'hsl(' + (40 + r() * 10) + ',' + (55 + r() * 20) + '%,' + (45 + r() * 30) + '%)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - h * .6, x + 4.5, y - h); g.stroke(); }
      });
      out.Field = c.toDataURL('image/png');
    })();
    // עפר
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#a3835a'; g.fillRect(0, 0, 256, 256);
      var im = g.getImageData(0, 0, 256, 256), r = rng(3);
      for (var i = 0; i < im.data.length; i += 4) { var v = (r() - .5) * 34; im.data[i] += v; im.data[i + 1] += v * .9; im.data[i + 2] += v * .7; }
      g.putImageData(im, 0, 0);
      tile(g, 256, function (g) { for (var k = 0; k < 160; k++) { var x = r() * 256, y = r() * 256, s = 1 + r() * 2.6; g.fillStyle = r() > .5 ? 'rgba(80,60,40,.5)' : 'rgba(210,190,160,.5)'; g.beginPath(); g.ellipse(x, y, s, s * .7, r() * 3, 0, 7); g.fill(); } });
      out.Dirt = c.toDataURL('image/png');
    })();
    // חצץ מסילה
    (function () {
      var a = cv(128, 128), c = a[0], g = a[1]; g.fillStyle = '#8a837a'; g.fillRect(0, 0, 128, 128);
      var r = rng(4);
      tile(g, 128, function (g) { for (var k = 0; k < 520; k++) { var x = r() * 128, y = r() * 128, s = 1.2 + r() * 2.2, l = 35 + r() * 35; g.fillStyle = 'hsl(30,6%,' + l + '%)'; g.beginPath(); g.ellipse(x, y, s, s * .75, r() * 3, 0, 7); g.fill(); } });
      out.Ballast = c.toDataURL('image/png');
    })();
    // אבנים מסותתות
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#b3a48c'; g.fillRect(0, 0, 256, 256);
      var im = g.getImageData(0, 0, 256, 256), r = rng(7);
      for (var i = 0; i < im.data.length; i += 4) { var v = (r() - .5) * 26; im.data[i] += v; im.data[i + 1] += v; im.data[i + 2] += v * .9; }
      g.putImageData(im, 0, 0);
      tile(g, 256, function (g) { for (var k = 0; k < 60; k++) { g.fillStyle = 'rgba(90,110,60,' + (r() * .18) + ')'; g.beginPath(); g.ellipse(r() * 256, r() * 256, 6 + r() * 14, 3 + r() * 6, r() * 3, 0, 7); g.fill(); } });
      out.Stone = c.toDataURL('image/png');
    })();
    // סלע ההר: רעש עם שכבות וסדקים
    (function () {
      var a = cv(256, 256), c = a[0], g = a[1]; g.fillStyle = '#8d8476'; g.fillRect(0, 0, 256, 256);
      var im = g.getImageData(0, 0, 256, 256), r = rng(13);
      for (var i = 0; i < im.data.length; i += 4) { var v = (r() - .5) * 30; im.data[i] += v; im.data[i + 1] += v * .95; im.data[i + 2] += v * .85; }
      g.putImageData(im, 0, 0);
      tile(g, 256, function (g) {
        for (var k = 0; k < 140; k++) { var x = r() * 256, y = r() * 256, w = 14 + r() * 40; g.strokeStyle = r() > .5 ? 'rgba(50,40,30,.28)' : 'rgba(230,220,200,.22)'; g.lineWidth = .8 + r() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y + (r() - .5) * 8, x + w, y + (r() - .3) * 10); g.stroke(); }
        for (var k2 = 0; k2 < 60; k2++) { var x2 = r() * 256, y2 = r() * 256; g.fillStyle = 'rgba(70,90,50,' + (r() * .25) + ')'; g.beginPath(); g.ellipse(x2, y2, 3 + r() * 8, 2 + r() * 4, 0, 0, 7); g.fill(); }
      });
      out.Rock = c.toDataURL('image/png');
    })();
    // מים: אדוות
    (function () {
      var a = cv(512, 512), c = a[0], g = a[1]; g.clearRect(0, 0, 512, 512);
      var r = rng(17);
      tile(g, 512, function (g) {
        for (var k = 0; k < 260; k++) { var x = r() * 512, y = r() * 512, w = 10 + r() * 34; g.strokeStyle = r() > .4 ? 'rgba(220,245,240,' + (.15 + r() * .3) + ')' : 'rgba(10,40,50,' + (.12 + r() * .2) + ')'; g.lineWidth = .8 + r() * 1.2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 3, x + w, y); g.stroke(); }
      });
      out.Water = c.toDataURL('image/png');
    })();
    // אבני ריצוף
    (function () {
      var a = cv(128, 128), c = a[0], g = a[1]; g.fillStyle = '#7f776c'; g.fillRect(0, 0, 128, 128);
      var r = rng(31);
      for (var row = 0; row < 8; row++) for (var col = 0; col < 9; col++) {
        var x = col * 16 - (row % 2) * 8, y = row * 16; g.fillStyle = 'hsl(35,' + (8 + r() * 10) + '%,' + (52 + r() * 16) + '%)';
        g.beginPath(); g.ellipse(x + 8, y + 8, 7, 6.4, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(x + 6.5, y + 6.5, 4, 3.4, 5); g.stroke();
      }
      out.Cobble = c.toDataURL('image/png');
    })();
    // עץ שולחן אגוז
    (function () {
      var a = cv(600, 600), c = a[0], g = a[1]; g.fillStyle = '#6b4325'; g.fillRect(0, 0, 600, 600);
      var r = rng(2);
      for (var p = 0; p < 700; p++) {
        var y = r() * 600, x = -100, al = .05 + r() * .12; g.strokeStyle = r() > .5 ? 'rgba(40,20,8,' + al + ')' : 'rgba(160,110,70,' + al + ')'; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y);
        for (var s = 0; s < 12; s++) g.lineTo(x + 70 * (s + 1), y + Math.sin((y + s * 50) / 70) * 4 + (r() - .5) * 2); g.stroke();
      }
      for (var k = 0; k < 5; k++) { var kx = r() * 600, ky = r() * 600; g.strokeStyle = 'rgba(30,15,5,.2)'; for (var q = 0; q < 7; q++) { g.beginPath(); g.ellipse(kx, ky, 9 + q * 9, 3 + q * 3.4, 0, 0, 7); g.stroke(); } }
      out.Wood = c.toDataURL('image/jpeg', .86);
    })();
    // עלווה: מאות עלים קטנים בגוונים
    function foliage(name, base, hue, sat, l0, l1, seed, size) {
      var a = cv(160, 160), c = a[0], g = a[1]; g.fillStyle = base; g.fillRect(0, 0, 160, 160);
      var r = rng(seed);
      tile(g, 160, function (g) {
        for (var k = 0; k < 2600; k++) {
          var x = r() * 160, y = r() * 160, l = l0 + r() * (l1 - l0), w = size * (.6 + r() * .8);
          g.fillStyle = 'hsl(' + (hue + (r() - .5) * 16) + ',' + sat + '%,' + l + '%)';
          g.beginPath(); g.ellipse(x, y, w, w * .55, r() * 3.14, 0, 7); g.fill();
        }
      });
      out[name] = c.toDataURL('image/png');
    }
    foliage('Foliage', '#1c3510', 96, 48, 14, 46, 61, 1.9);
    foliage('FoliageL', '#38561a', 80, 52, 24, 58, 62, 1.6);
    foliage('FoliageW', '#36561e', 86, 42, 22, 50, 63, 1.5);
    (function () {
      var a = cv(128, 128), c = a[0], g = a[1]; g.fillStyle = '#12301d'; g.fillRect(0, 0, 128, 128);
      var r = rng(64);
      tile(g, 128, function (g) { for (var k = 0; k < 900; k++) { var x = r() * 128, y = r() * 128, l = 12 + r() * 26; g.strokeStyle = 'hsl(' + (140 + r() * 20) + ',35%,' + l + '%)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 + r() * 3, y + 2 + r() * 2); g.stroke(); } });
      out.Needles = c.toDataURL('image/png');
    })();
    var imgs = (root || document).querySelectorAll('image.tex');
    for (var i = 0; i < imgs.length; i++) { var k = imgs[i].getAttribute('data-tex'); if (out[k]) imgs[i].setAttribute('href', out[k]); }
    return out;
  }

  // ---------- צל על הקרקע (האור מצפון־מערב) ----------
  function gshadow(x, y, rx, ry, op) { return '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="#142208" opacity="' + (op || .32) + '"/>'; }

  // ---------- עצים ----------
  // x,y = בסיס הגזע על הקרקע; s = קנה מידה (1 ≈ עץ בגובה 90)
  // אשכול עלווה: מרקם עלים + הצללה כדורית (אור מצפון־מערב)
  function blob(cx, cy, r, pat, op) {
    return '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="url(#p' + pat + ')"/><circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="url(#gBall)"' + (op ? ' opacity="' + op + '"' : '') + '/>';
  }
  function canopy(cx, cy, R, n, r, pat, flat) {
    var o = '', list = [];
    for (var i = 0; i < n; i++) {
      var a = r() * 6.28, d = Math.sqrt(r()) * R * .62, rr = R * (.3 + r() * .22);
      list.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d * (flat || .8), rr]);
    }
    list.sort(function (p, q) { return (p[1] + p[0] * .3) - (q[1] + q[0] * .3); });
    // מסה כהה מאחור
    o += '<ellipse cx="' + f1(cx + R * .08) + '" cy="' + f1(cy + R * .1) + '" rx="' + f1(R * .8) + '" ry="' + f1(R * .72 * (flat ? flat / .8 : 1)) + '" fill="#1a3410"/>';
    list.forEach(function (p) { o += blob(p[0], p[1], p[2], pat); });
    return o;
  }
  function oak(x, y, s, seed, hue) {
    var r = rng(seed || 1), o = '';
    o += '<ellipse cx="' + f1(x + 30 * s) + '" cy="' + f1(y + 4 * s) + '" rx="' + f1(46 * s) + '" ry="' + f1(15 * s) + '" fill="#0e1c06" opacity=".34" filter="url(#soft2)"/>';
    o += '<path d="M' + f1(x - 6 * s) + ' ' + f1(y + 1) + 'C' + f1(x - 4 * s) + ' ' + f1(y - 14 * s) + ' ' + f1(x - 6 * s) + ' ' + f1(y - 26 * s) + ' ' + f1(x - 13 * s) + ' ' + f1(y - 40 * s) + 'L' + f1(x - 8 * s) + ' ' + f1(y - 42 * s) + 'C' + f1(x - 2 * s) + ' ' + f1(y - 32 * s) + ' ' + f1(x + 2 * s) + ' ' + f1(y - 32 * s) + ' ' + f1(x + 10 * s) + ' ' + f1(y - 44 * s) + 'L' + f1(x + 13 * s) + ' ' + f1(y - 41 * s) + 'C' + f1(x + 6 * s) + ' ' + f1(y - 28 * s) + ' ' + f1(x + 5 * s) + ' ' + f1(y - 14 * s) + ' ' + f1(x + 7 * s) + ' ' + f1(y + 1) + 'Z" fill="url(#gTrunk)"/>';
    o += '<path d="M' + f1(x - 3 * s) + ' ' + f1(y - 3 * s) + 'l' + f1(-1 * s) + ' ' + f1(-12 * s) + 'M' + f1(x + 2 * s) + ' ' + f1(y - 8 * s) + 'l' + f1(1 * s) + ' ' + f1(-10 * s) + 'M' + f1(x - 1 * s) + ' ' + f1(y - 20 * s) + 'l' + f1(-.5 * s) + ' ' + f1(-8 * s) + '" stroke="#21150b" stroke-width="' + f1(1.1 * s) + '" opacity=".7"/>';
    o += '<path d="M' + f1(x - 7 * s) + ' ' + f1(y + 1) + 'q' + f1(-6 * s) + ' 1 ' + f1(-9 * s) + ' ' + f1(3 * s) + 'M' + f1(x + 6 * s) + ' ' + f1(y + 1) + 'q' + f1(6 * s) + ' 1 ' + f1(9 * s) + ' ' + f1(3 * s) + '" stroke="#3a2818" stroke-width="' + f1(2.2 * s) + '" fill="none" stroke-linecap="round"/>';
    o += canopy(x, y - 62 * s, 40 * s, 15, r, 'Foliage' + (hue === 'L' ? 'L' : ''));
    return '<g>' + o + '</g>';
  }
  function pine(x, y, s, seed, snow) {
    var r = rng(seed || 2), o = '';
    o += '<ellipse cx="' + f1(x + 34 * s) + '" cy="' + f1(y + 3 * s) + '" rx="' + f1(44 * s) + '" ry="' + f1(10 * s) + '" fill="#0e1c06" opacity=".32" filter="url(#soft2)"/>';
    o += '<rect x="' + f1(x - 3 * s) + '" y="' + f1(y - 16 * s) + '" width="' + f1(6 * s) + '" height="' + f1(16 * s) + '" fill="url(#gTrunk)"/>';
    var tiers = 6;
    for (var t = 0; t < tiers; t++) {
      var w = (30 - t * 4.3) * s, hgt = 30 * s, base = y - 10 * s - t * 15.5 * s, apex = base - hgt;
      var pts = [], n = 9;
      for (var i = 0; i <= n; i++) { var u = i / n, px = x - w + u * 2 * w, jag = (i % 2 ? 6 : 0) * s; pts.push(f1(px) + ' ' + f1(base - jag + (r() - .3) * 3 * s + Math.sin(u * 3.14) * 3 * s)); }
      var d = 'M' + pts.join('L') + 'L' + f1(x + 1 * s) + ' ' + f1(apex) + 'Z';
      o += '<path d="' + d + '" fill="url(#pNeedles)"/><path d="' + d + '" fill="url(#gTier)"/>';
      o += '<path d="M' + f1(x - w) + ' ' + f1(base) + 'Q' + f1(x) + ' ' + f1(base + 4 * s) + ' ' + f1(x + w) + ' ' + f1(base) + '" stroke="#06140a" stroke-width="' + f1(2 * s) + '" fill="none" opacity=".5"/>';
      if (snow) o += '<path d="M' + f1(x - w * .85) + ' ' + f1(base - 3 * s) + 'Q' + f1(x - w * .3) + ' ' + f1(base - 9 * s) + ' ' + f1(x + 1 * s) + ' ' + f1(apex + 3 * s) + 'L' + f1(x + w * .1) + ' ' + f1(apex + 8 * s) + 'Q' + f1(x - w * .2) + ' ' + f1(base - 6 * s) + ' ' + f1(x - w * .1) + ' ' + f1(base - 5 * s) + 'Z" fill="#f4f7fa" opacity=".92"/>';
    }
    return '<g>' + o + '</g>';
  }
  function birch(x, y, s, seed) {
    var r = rng(seed || 3), o = '';
    o += '<ellipse cx="' + f1(x + 24 * s) + '" cy="' + f1(y + 3 * s) + '" rx="' + f1(32 * s) + '" ry="' + f1(10 * s) + '" fill="#0e1c06" opacity=".3" filter="url(#soft2)"/>';
    o += '<path d="M' + f1(x - 3 * s) + ' ' + f1(y) + 'L' + f1(x - 2 * s) + ' ' + f1(y - 72 * s) + 'L' + f1(x + 2 * s) + ' ' + f1(y - 72 * s) + 'L' + f1(x + 3 * s) + ' ' + f1(y) + 'Z" fill="url(#gBirch)"/>';
    for (var i = 0; i < 8; i++) { var yy = y - 5 * s - i * 8 * s; o += '<path d="M' + f1(x - 3 * s) + ' ' + f1(yy) + 'h' + f1((1.5 + r() * 3) * s) + '" stroke="#2b2620" stroke-width="' + f1(1.2 * s) + '"/>'; }
    o += '<path d="M' + f1(x) + ' ' + f1(y - 50 * s) + 'l' + f1(-10 * s) + ' ' + f1(-12 * s) + 'M' + f1(x) + ' ' + f1(y - 56 * s) + 'l' + f1(9 * s) + ' ' + f1(-10 * s) + '" stroke="#cfc8b8" stroke-width="' + f1(1.6 * s) + '"/>';
    o += canopy(x, y - 70 * s, 24 * s, 11, r, 'FoliageL', 1.1);
    return '<g>' + o + '</g>';
  }
  function poplar(x, y, s, seed) {
    var r = rng(seed || 4), o = '';
    o += '<ellipse cx="' + f1(x + 40 * s) + '" cy="' + f1(y + 3 * s) + '" rx="' + f1(46 * s) + '" ry="' + f1(8 * s) + '" fill="#0e1c06" opacity=".3" filter="url(#soft2)"/>';
    o += '<rect x="' + f1(x - 2.5 * s) + '" y="' + f1(y - 18 * s) + '" width="' + f1(5 * s) + '" height="' + f1(18 * s) + '" fill="url(#gTrunk)"/>';
    var body = 'M' + f1(x) + ' ' + f1(y - 122 * s) + 'C' + f1(x + 14 * s) + ' ' + f1(y - 100 * s) + ' ' + f1(x + 17 * s) + ' ' + f1(y - 40 * s) + ' ' + f1(x + 6 * s) + ' ' + f1(y - 14 * s) + 'L' + f1(x - 6 * s) + ' ' + f1(y - 14 * s) + 'C' + f1(x - 17 * s) + ' ' + f1(y - 40 * s) + ' ' + f1(x - 14 * s) + ' ' + f1(y - 100 * s) + ' ' + f1(x) + ' ' + f1(y - 122 * s) + 'Z';
    o += '<path d="' + body + '" fill="url(#pFoliage)"/><path d="' + body + '" fill="url(#gTier)"/>';
    for (var i = 0; i < 9; i++) { var yy = y - 24 * s - i * 11 * s, w = (14 - Math.abs(i - 3) * 1.4) * s; o += blob(x - w * .25 + (r() - .5) * 4 * s, yy, w * .55, 'Foliage', .8); }
    return '<g>' + o + '</g>';
  }
  function bush(x, y, s, seed, flowers) {
    var r = rng(seed || 5), o = gshadow(x + 10 * s, y + 2 * s, 22 * s, 6 * s, .3);
    for (var i = 0; i < 6; i++) o += blob(x + (r() - .5) * 24 * s, y - 8 * s - r() * 8 * s, (6 + r() * 5) * s, 'Foliage');
    if (flowers) for (var k = 0; k < 9; k++) o += '<circle cx="' + f1(x + (r() - .5) * 24 * s) + '" cy="' + f1(y - 6 * s - r() * 16 * s) + '" r="' + f1(1.6 * s) + '" fill="' + flowers + '"/>';
    return o;
  }
  function rock(x, y, s, seed) {
    var r = rng(seed || 6), w = 14 * s, h = 9 * s;
    return gshadow(x + 6 * s, y + 1, w, h * .4, .3) + '<path d="M' + f1(x - w) + ' ' + f1(y) + 'Q' + f1(x - w * .9) + ' ' + f1(y - h) + ' ' + f1(x - w * .1) + ' ' + f1(y - h * 1.1) + 'Q' + f1(x + w * .9) + ' ' + f1(y - h * .9) + ' ' + f1(x + w) + ' ' + f1(y) + 'Z" fill="hsl(35 8% ' + f1(48 + r() * 10) + '%)"/><path d="M' + f1(x - w * .8) + ' ' + f1(y - h * .5) + 'Q' + f1(x - w * .5) + ' ' + f1(y - h) + ' ' + f1(x) + ' ' + f1(y - h * 1.05) + '" stroke="#e8e2d6" stroke-width="' + f1(1.6 * s) + '" fill="none" opacity=".6"/>';
  }
  function grassTuft(x, y, s, col) {
    var o = '<path d="'; for (var i = -2; i <= 2; i++) o += 'M' + f1(x + i * 1.6 * s) + ' ' + f1(y) + 'q' + f1(i * 1.2 * s) + ' ' + f1(-5 * s) + ' ' + f1(i * 2.4 * s) + ' ' + f1(-9 * s + Math.abs(i) * 1.5 * s);
    return o + '" stroke="' + (col || '#3f6a23') + '" stroke-width="' + f1(1.1 * s) + '" fill="none"/>';
  }

  // ---------- דמויות קטנות ----------
  function person(x, y, s, shirt, opt) {
    opt = opt || {};
    var o = gshadow(x + 5 * s, y, 7 * s, 2.5 * s, .35);
    o += '<path d="M' + f1(x - 3 * s) + ' ' + f1(y) + 'L' + f1(x - 2.5 * s) + ' ' + f1(y - 10 * s) + 'M' + f1(x + 3 * s) + ' ' + f1(y) + 'L' + f1(x + 2.5 * s) + ' ' + f1(y - 10 * s) + '" stroke="' + (opt.legs || '#2f3a4f') + '" stroke-width="' + f1(2.6 * s) + '" stroke-linecap="round"/>';
    o += '<path d="M' + f1(x - 5 * s) + ' ' + f1(y - 9 * s) + 'Q' + f1(x) + ' ' + f1(y - 23 * s) + ' ' + f1(x + 5 * s) + ' ' + f1(y - 9 * s) + 'Z" fill="' + shirt + '"/>';
    o += '<circle cx="' + f1(x) + '" cy="' + f1(y - 23 * s) + '" r="' + f1(3.6 * s) + '" fill="' + (opt.skin || '#e2b48e') + '"/>';
    if (opt.hat) o += '<path d="M' + f1(x - 5 * s) + ' ' + f1(y - 24.5 * s) + 'h' + f1(10 * s) + 'M' + f1(x - 3 * s) + ' ' + f1(y - 25 * s) + 'v' + f1(-3 * s) + 'h' + f1(6 * s) + 'v' + f1(3 * s) + '" stroke="' + opt.hat + '" stroke-width="' + f1(1.6 * s) + '" fill="' + opt.hat + '"/>';
    else o += '<path d="M' + f1(x - 3.6 * s) + ' ' + f1(y - 24 * s) + 'Q' + f1(x) + ' ' + f1(y - 29 * s) + ' ' + f1(x + 3.6 * s) + ' ' + f1(y - 24 * s) + '" fill="' + (opt.hair || '#4a3020') + '"/>';
    return o;
  }

  // ---------- בית במבט אלכסוני ----------
  // x = קצה שמאלי של החזית, y = קו הקרקע, w רוחב, h גובה הקיר
  function house(x, y, w, h, o) {
    o = o || {};
    var roofH = o.roofH || h * .7, side = o.side === undefined ? w * .22 : o.side, rf = o.roof || 'url(#pTiles)', wall = o.wall || 'url(#pPlaster)', out = '';
    out += '<path d="M' + f1(x + w) + ' ' + f1(y) + 'L' + f1(x + w + side + 30) + ' ' + f1(y + 6) + 'L' + f1(x + w + side + 50) + ' ' + f1(y - h * .3) + 'L' + f1(x + w + side) + ' ' + f1(y - h - side * .5) + 'Z" fill="#142208" opacity=".28"/>';
    // קיר צד (מזרח) מוצל
    out += '<path d="M' + f1(x + w) + ' ' + f1(y) + 'l' + f1(side) + ' ' + f1(-side * .55) + 'v' + f1(-h) + 'l' + f1(-side) + ' ' + f1(side * .55) + 'Z" fill="' + wall + '"/><path d="M' + f1(x + w) + ' ' + f1(y) + 'l' + f1(side) + ' ' + f1(-side * .55) + 'v' + f1(-h) + 'l' + f1(-side) + ' ' + f1(side * .55) + 'Z" fill="#000" opacity=".28"/>';
    // חזית
    out += '<rect x="' + f1(x) + '" y="' + f1(y - h) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + wall + '"/>';
    out += '<rect x="' + f1(x) + '" y="' + f1(y - 4) + '" width="' + f1(w) + '" height="4" fill="#000" opacity=".18"/>';
    // גג: מדרון קדמי
    var ov = 6;
    out += '<path d="M' + f1(x - ov) + ' ' + f1(y - h + 2) + 'L' + f1(x + w + ov) + ' ' + f1(y - h + 2) + 'L' + f1(x + w + side + ov * .4) + ' ' + f1(y - h - side * .55 - roofH) + 'L' + f1(x + side * .4) + ' ' + f1(y - h - side * .55 - roofH) + 'Z" fill="' + rf + '"/>';
    out += '<path d="M' + f1(x - ov) + ' ' + f1(y - h + 2) + 'L' + f1(x + w + ov) + ' ' + f1(y - h + 2) + '" stroke="#3a1a10" stroke-width="2.4"/>';
    out += '<path d="M' + f1(x + w + ov) + ' ' + f1(y - h + 2) + 'L' + f1(x + w + side + ov * .4) + ' ' + f1(y - h - side * .55 - roofH) + 'l' + f1(4) + ' 2L' + f1(x + w + ov + 4) + ' ' + f1(y - h + 4) + 'Z" fill="#000" opacity=".3"/>';
    out += '<path d="M' + f1(x + side * .4) + ' ' + f1(y - h - side * .55 - roofH) + 'L' + f1(x + w + side + ov * .4) + ' ' + f1(y - h - side * .55 - roofH) + '" stroke="#5a2618" stroke-width="3"/>';
    out += '<path d="M' + f1(x - ov) + ' ' + f1(y - h + 2) + 'L' + f1(x + side * .4) + ' ' + f1(y - h - side * .55 - roofH) + '" stroke="#fff" stroke-width="1.5" opacity=".25"/>';
    if (o.chimney !== false) {
      var chx = x + w * (o.chx || .72);
      out += '<rect x="' + f1(chx) + '" y="' + f1(y - h - roofH - 8) + '" width="9" height="' + f1(roofH * .55 + 8) + '" fill="url(#pBrick)"/><rect x="' + f1(chx + 6) + '" y="' + f1(y - h - roofH - 8) + '" width="3" height="' + f1(roofH * .55 + 8) + '" fill="#000" opacity=".3"/><rect x="' + f1(chx - 1.5) + '" y="' + f1(y - h - roofH - 11) + '" width="12" height="4" fill="#6a3424"/>';
    }
    return out;
  }
  function window_(x, y, w, h, shape, lit) {
    var fill = lit ? 'url(#gGlassWarm)' : 'url(#gGlass)', o = '';
    if (shape === 'round') {
      var r = w / 2;
      o += '<circle cx="' + f1(x + r) + '" cy="' + f1(y + r) + '" r="' + f1(r + 2) + '" fill="#f4ecdc" stroke="#6a5038" stroke-width="1.2"/><circle cx="' + f1(x + r) + '" cy="' + f1(y + r) + '" r="' + f1(r - 1) + '" fill="' + fill + '"/><path d="M' + f1(x + r) + ' ' + f1(y) + 'v' + f1(w) + 'M' + f1(x) + ' ' + f1(y + r) + 'h' + f1(w) + '" stroke="#f4ecdc" stroke-width="1.6"/>';
    } else if (shape === 'arch') {
      o += '<path d="M' + f1(x - 2) + ' ' + f1(y + h + 2) + 'V' + f1(y + w / 2) + 'A' + f1(w / 2 + 2) + ' ' + f1(w / 2 + 2) + ' 0 0 1 ' + f1(x + w + 2) + ' ' + f1(y + w / 2) + 'V' + f1(y + h + 2) + 'Z" fill="#f4ecdc" stroke="#6a5038" stroke-width="1.2"/><path d="M' + f1(x) + ' ' + f1(y + h) + 'V' + f1(y + w / 2) + 'A' + f1(w / 2) + ' ' + f1(w / 2) + ' 0 0 1 ' + f1(x + w) + ' ' + f1(y + w / 2) + 'V' + f1(y + h) + 'Z" fill="' + fill + '"/><path d="M' + f1(x + w / 2) + ' ' + f1(y + 1) + 'V' + f1(y + h) + 'M' + f1(x) + ' ' + f1(y + h * .55) + 'h' + f1(w) + '" stroke="#f4ecdc" stroke-width="1.5"/>';
    } else {
      o += '<rect x="' + f1(x - 2) + '" y="' + f1(y - 2) + '" width="' + f1(w + 4) + '" height="' + f1(h + 4) + '" fill="#f4ecdc" stroke="#6a5038" stroke-width="1.2"/><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + fill + '"/><path d="M' + f1(x + w / 2) + ' ' + f1(y) + 'v' + f1(h) + 'M' + f1(x) + ' ' + f1(y + h / 2) + 'h' + f1(w) + '" stroke="#f4ecdc" stroke-width="1.5"/>';
      if (!lit) o += '<path d="M' + f1(x + 2) + ' ' + f1(y + h - 3) + 'L' + f1(x + w * .45) + ' ' + f1(y + 2) + '" stroke="#fff" stroke-width="1.2" opacity=".45"/>';
    }
    return o;
  }
  function door(x, y, w, h, col) {
    return '<rect x="' + f1(x - 2) + '" y="' + f1(y - h - 2) + '" width="' + f1(w + 4) + '" height="' + f1(h + 2) + '" fill="#e8dcc4"/><rect x="' + f1(x) + '" y="' + f1(y - h) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + (col || '#5a3a24') + '"/><rect x="' + f1(x + 2) + '" y="' + f1(y - h + 3) + '" width="' + f1(w / 2 - 3) + '" height="' + f1(h * .4) + '" fill="#000" opacity=".15"/><rect x="' + f1(x + w / 2 + 1) + '" y="' + f1(y - h + 3) + '" width="' + f1(w / 2 - 3) + '" height="' + f1(h * .4) + '" fill="#000" opacity=".15"/><circle cx="' + f1(x + w - 3.5) + '" cy="' + f1(y - h / 2) + '" r="1.4" fill="#e0c060"/>';
  }

  // ---------- מסילה: חצץ, אדנים, פסים ----------
  function track(pts, opt) {
    opt = opt || {};
    var d = poly(pts), o = '';
    if (!opt.noBallast) {
      o += '<path d="' + d + '" stroke="#3b3026" stroke-width="34" fill="none" stroke-linejoin="round" opacity=".35" transform="translate(3,4)"/>';
      o += '<path d="' + d + '" stroke="url(#pBallast)" stroke-width="30" fill="none" stroke-linejoin="round"/>';
      o += '<path d="' + d + '" stroke="#5e554b" stroke-width="30" fill="none" stroke-linejoin="round" opacity=".2"/>';
    }
    // אדנים
    var sl = '', acc = 0, step = opt.sleeper || 13;
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L;
      var t = step - acc;
      while (t <= L) { var px = a[0] + dx * t, py = a[1] + dy * t; sl += 'M' + f1(px - dy * 12) + ' ' + f1(py + dx * 12) + 'L' + f1(px + dy * 12) + ' ' + f1(py - dx * 12); t += step; }
      acc = (acc + L) % step;
    }
    o += '<path d="' + sl + '" stroke="#4a3322" stroke-width="5.2" stroke-linecap="butt"/><path d="' + sl + '" stroke="#6e4e34" stroke-width="2.4" opacity=".7" transform="translate(-.6,-.8)"/>';
    var l1 = poly(offset(pts, 6.5)), l2 = poly(offset(pts, -6.5));
    o += '<path d="' + l1 + l2.replace(/^M/, 'M') + '" stroke="#3a3836" stroke-width="3" fill="none"/>';
    o += '<path d="' + l1 + l2 + '" stroke="#c9ced2" stroke-width="1.2" fill="none" transform="translate(-.5,-.8)"/>';
    return o;
  }

  return {
    rng: rng, f1: f1, esc: esc, smooth: smooth, sample: sample, poly: poly, offset: offset, lengthOf: lengthOf, txt: txt, hsl: hsl,
    defs: defs, textures: textures, gshadow: gshadow, oak: oak, pine: pine, birch: birch, poplar: poplar, bush: bush, rock: rock, grassTuft: grassTuft,
    person: person, blob: blob, canopy: canopy, house: house, window_: window_, door: door, track: track
  };
})();
