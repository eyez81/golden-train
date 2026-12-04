/* הזהבית – מסילות, מסוטים, שלטי ציור והקטר */
var TRACK = (function () {
  var A = ART, f1 = A.f1, L = LAYOUT;
  var SP = {}; // נקודות דגומות לכל קטע
  Object.keys(L.PATHS).forEach(function (k) { SP[k] = A.sample(L.PATHS[k], 5); });

  function inGap(p) { return p[1] > 1150 && p[1] < 1260 && p[0] >= L.GAP[0] && p[0] <= L.GAP[1]; }
  function onBridge(p) { return p[1] > 1150 && p[1] < 1260 && p[0] >= 334 && p[0] <= 712; }

  // מפצל רשימת נקודות לפי פרדיקט
  function runs(pts, pred) {
    var out = [], cur = null;
    pts.forEach(function (p) { var v = pred(p); if (!cur || cur.v !== v) { if (cur) cur.p.push(p); cur = { v: v, p: [] }; out.push(cur); } cur.p.push(p); });
    return out;
  }

  function rails() {
    var o = '';
    ['spur', 'home', 's1b', 'mid12', 's2a', 's2aOut', 's2b', 'mid23', 's3a', 's3b', 'mid34', 's4a', 's4b', 'back'].forEach(function (k) {
      o += '<g data-k="' + k + '">' + A.track(SP[k]) + '</g>';
    });
    // לולאת הגשר: יבשה עם חצץ, הגשר בלי חצץ, הפער בלי כלום
    runs(SP.s1a, function (p) { return inGap(p) ? 'gap' : onBridge(p) ? 'br' : 'land'; }).forEach(function (r) {
      if (r.v === 'land') o += A.track(r.p);
      else if (r.v === 'br') o += A.track(r.p, { noBallast: true });
    });
    return o;
  }

  // הקטע החסר, כשהוא מונח בגשר
  function bridgePiece() { var P = SP.s1a.filter(inGap); return A.track(P, { noBallast: true }); }


  // ---------- קטרים וקרונות: תוכנית מלמעלה + הגבהה אנכית ----------
  var LOCO = {
    green: { c: '#2f6b3a', d: '#1c4426', kind: 'steam', L: 52 },
    red: { c: '#b8352c', d: '#7a1d18', kind: 'diesel', L: 50 },
    blue: { c: '#2d5fa8', d: '#1a3a6e', kind: 'electric', L: 50 },
    black: { c: '#2b2b2e', d: '#141416', kind: 'shunter', L: 36 },
    gold: { c: 'url(#gGoldBody)', d: '#8a5c0c', kind: 'steam', L: 56, gold: true },
    tender: { c: '#2b2b2e', d: '#141416', kind: 'tender', L: 30 },
    coach: { c: '#7a2a24', d: '#4a1612', kind: 'coach', L: 60 }
  };
  function topPlan(t) {
    var k = LOCO[t], h = k.L / 2, o = '';
    if (k.kind === 'steam') {
      o += '<rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="2" fill="' + k.d + '"/>';
      o += '<rect x="' + (-h + 18) + '" y="-6.4" width="' + (k.L - 22) + '" height="12.8" rx="6" fill="' + k.c + '"/>';
      o += '<rect x="' + (-h + 18) + '" y="-6.4" width="' + (k.L - 22) + '" height="12.8" rx="6" fill="url(#gCyl)"/>';
      o += '<rect x="' + (h - 7) + '" y="-6" width="5" height="12" rx="2" fill="#262626"/>';
      o += '<circle cx="' + (h - 11) + '" cy="0" r="3.6" fill="#1c1c1c" stroke="#555" stroke-width="1"/>';
      o += '<circle cx="' + (h - 24) + '" cy="0" r="3.2" fill="url(#gBrass)"/>';
      o += '<rect x="' + (-h) + '" y="-8" width="18" height="16" rx="1.5" fill="' + k.c + '"/><rect x="' + (-h + 2) + '" y="-6.5" width="14" height="13" rx="1.5" fill="#000" opacity=".22"/>';
      o += '<path d="M' + (h - 2) + ' -7v14" stroke="#c0302a" stroke-width="2.4"/>';
      if (k.gold) {
        o += '<circle cx="' + (h - 31) + '" cy="0" r="2.8" fill="#ffe08a" stroke="#8a5c0c" stroke-width=".8"/>';
        o += '<path d="M' + (h - 1) + ' 0l2.2 1 -.4-2.4 1.8-1.7-2.4-.3L' + (h + 1.2) + ' -5.6 0.1 -3.4-2.4 -3.1l1.8 1.7z" fill="#fff6c2" stroke="#8a5c0c" stroke-width=".4" transform="translate(1,2)"/>';
        o += '<path d="M' + (-h + 22) + ' -6.4h' + (k.L - 30) + '" stroke="#fff8d0" stroke-width="1" opacity=".8"/>';
      }
    } else if (k.kind === 'diesel') {
      o += '<rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="3" fill="' + k.c + '"/><rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="3" fill="url(#gCyl)" opacity=".6"/>';
      for (var i = 0; i < 6; i++) o += '<rect x="' + (-h + 12 + i * 4.6) + '" y="-4" width="2.6" height="8" fill="#5a1410" opacity=".7"/>';
      o += '<rect x="' + (h - 9) + '" y="-6" width="6" height="12" fill="#e8d8b0" opacity=".8"/><rect x="' + (-h + 3) + '" y="-6" width="6" height="12" fill="#e8d8b0" opacity=".8"/>';
      o += '<path d="M' + (-h) + ' -8.5h' + k.L + '" stroke="#f0c441" stroke-width="1.4"/>';
    } else if (k.kind === 'electric') {
      o += '<rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="2" fill="' + k.c + '"/><rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="2" fill="url(#gCyl)" opacity=".55"/>';
      o += '<path d="M-14 -5L-6 5L2 -5L10 5" stroke="#d8dde2" stroke-width="1.6" fill="none"/><path d="M-16 0H12" stroke="#8a9299" stroke-width="1"/>';
      o += '<rect x="' + (h - 8) + '" y="-6" width="5" height="12" fill="#cfe3ef"/><rect x="' + (-h + 3) + '" y="-6" width="5" height="12" fill="#cfe3ef"/>';
    } else if (k.kind === 'shunter') {
      o += '<rect x="' + (-h) + '" y="-7" width="' + k.L + '" height="14" rx="2" fill="#3a3a3e"/><rect x="' + (-h + 12) + '" y="-5" width="' + (k.L - 14) + '" height="10" rx="2" fill="#4a4a50"/>';
      o += '<rect x="' + (-h) + '" y="-7.5" width="12" height="15" fill="#222"/><rect x="' + (-h + 2) + '" y="-5.5" width="8" height="11" fill="#e0c060" opacity=".5"/>';
      o += '<path d="M' + (h - 1) + ' -6v12" stroke="#e0b030" stroke-width="2" stroke-dasharray="2 2"/>';
    } else if (k.kind === 'tender') {
      o += '<rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="1.5" fill="#2b2b2e"/><rect x="' + (-h + 2) + '" y="-6" width="' + (k.L - 4) + '" height="12" rx="2" fill="url(#pCoal)"/>';
      o += '<path d="M' + (-h) + ' -8.4h' + k.L + '" stroke="#c99a3e" stroke-width="1.2"/>';
    } else if (k.kind === 'coach') {
      o += '<rect x="' + (-h) + '" y="-8" width="' + k.L + '" height="16" rx="2.5" fill="#6a2620"/><rect x="' + (-h + 1) + '" y="-6" width="' + (k.L - 2) + '" height="12" rx="5" fill="#8d8a84"/><rect x="' + (-h + 1) + '" y="-6" width="' + (k.L - 2) + '" height="12" rx="5" fill="url(#gCyl)"/>';
      for (var j = 0; j < 4; j++) o += '<rect x="' + (-h + 8 + j * 13) + '" y="-2" width="5" height="4" rx="1" fill="#55524c"/>';
    }
    return o;
  }
  function sidePlan(t) { var k = LOCO[t]; return '<rect x="' + (-k.L / 2) + '" y="-8" width="' + k.L + '" height="16" rx="2" fill="' + k.d + '"/>'; }
  // כלי רכב על הקרקע: x,y מרכז, ang במעלות (במישור הלוח)
  function vehicle(t, x, y, ang, H) {
    H = H || 10;
    var r = 'rotate(' + f1(ang) + ')', o = '<g transform="translate(' + f1(x) + ' ' + f1(y) + ')">';
    o += '<g transform="translate(5 4) ' + r + '" opacity=".35">' + sidePlan(t).replace(/fill="[^"]+"/, 'fill="#0a1204"') + '</g>';
    for (var z = 0; z < H; z += 2) o += '<g transform="translate(0 ' + (-z) + ') ' + r + '">' + sidePlan(t) + '</g>';
    o += '<g transform="translate(0 ' + (-H) + ') ' + r + '">' + topPlan(t) + '</g>';
    return o + '</g>';
  }
  // חזית קטר במבט מלפנים (בפתח תא במוסך)
  function face(t, x, y, s) {
    var k = LOCO[t], o = '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + s + ')">';
    if (k.kind === 'steam') {
      o += '<rect x="-9" y="-6" width="18" height="6" fill="#1c1c1c"/><circle cx="0" cy="-12" r="8" fill="' + k.c + '"/><circle cx="0" cy="-12" r="8" fill="url(#gCyl)" opacity=".5"/><circle cx="0" cy="-12" r="5" fill="#262626"/><rect x="-2" y="-27" width="4" height="8" fill="#1c1c1c"/>';
      o += '<circle cx="-5.5" cy="-3" r="1.5" fill="#ffe9a8"/><circle cx="5.5" cy="-3" r="1.5" fill="#ffe9a8"/><rect x="-10" y="-1" width="20" height="2" fill="#b8302a"/>';
      if (k.gold) o += '<path d="M0 -15.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6L0 -9.5l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" fill="#fff6c2"/><circle cx="7" cy="-21" r="2.4" fill="#ffe08a" stroke="#8a5c0c" stroke-width=".6"/>';
    } else if (k.kind === 'shunter') {
      o += '<rect x="-8" y="-16" width="16" height="16" rx="2" fill="#3a3a3e"/><rect x="-5" y="-13" width="10" height="5" fill="#e0c060" opacity=".6"/><path d="M-9 -1h18" stroke="#e0b030" stroke-width="2" stroke-dasharray="2 2"/>';
    } else {
      o += '<rect x="-10" y="-22" width="20" height="22" rx="3" fill="' + k.c + '"/><rect x="-7" y="-18" width="6" height="5" fill="#cfe3ef"/><rect x="1" y="-18" width="6" height="5" fill="#cfe3ef"/><circle cx="-5" cy="-5" r="1.6" fill="#ffe9a8"/><circle cx="5" cy="-5" r="1.6" fill="#ffe9a8"/>';
      if (k.kind === 'electric') o += '<path d="M-6 -22L0 -30L6 -22M-8 -31h16" stroke="#cfd5da" stroke-width="1.4" fill="none"/>';
      else o += '<path d="M-10 -9h20" stroke="#f0c441" stroke-width="1.4"/>';
    }
    return o + '</g>';
  }
  function defs() {
    return '<defs><linearGradient id="gCyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>' +
      '<linearGradient id="gGoldBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".4" stop-color="#f2c84a"/><stop offset="1" stop-color="#a8740f"/></linearGradient>' +
      '<pattern id="pCoal" patternUnits="userSpaceOnUse" width="8" height="8"><rect width="8" height="8" fill="#151515"/><path d="M1 2l2-1 1 2-2 1zM5 5l2-1 1 2-2 1zM5 1l1 0 1 1-1 1z" fill="#3a3a3a"/></pattern></defs>';
  }

  // ---------- מסוטים ----------
  var BR = [['s1a', 's1b'], ['s2a', 's2b'], ['s3a', 's3b'], ['s4a', 's4b']];
  function headOf(k, from, to) { var P = SP[k], o = [], acc = 0; for (var i = 1; i < P.length; i++) { acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc >= from && acc <= to) o.push(P[i]); } return o; }
  function switches(sw) {
    var o = '';
    L.SW.forEach(function (w, i) {
      var off = BR[i][sw[i] ? 0 : 1]; // הענף הלא פעיל: הפסים נקטעים ליד המסוט
      var P = headOf(off, 6, 44);
      if (P.length > 1) {
        o += '<path d="' + A.poly(P) + '" stroke="url(#pBallast)" stroke-width="27" fill="none"/>';
        o += '<path d="' + A.poly(P) + '" stroke="#6e655a" stroke-width="27" fill="none" opacity=".35"/>';
        var sl = ''; P.forEach(function (p, k) { if (k % 2 === 0 && k < P.length - 1) { var q = P[k + 1], dx = q[0] - p[0], dy = q[1] - p[1], Ln = Math.hypot(dx, dy) || 1; dx /= Ln; dy /= Ln; sl += 'M' + f1(p[0] - dy * 12) + ' ' + f1(p[1] + dx * 12) + 'L' + f1(p[0] + dy * 12) + ' ' + f1(p[1] - dx * 12); } });
        o += '<path d="' + sl + '" stroke="#4a3322" stroke-width="5"/>';
        // מחסום אדום־לבן על הענף הסגור
        var m = Math.min(P.length - 2, Math.max(0, Math.floor(P.length / 2))), a = P[m], b = P[m + 1] || P[m], bx = b[0] - a[0], by = b[1] - a[1], bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl;
        var x1 = a[0] - by * 17, y1 = a[1] + bx * 17, x2 = a[0] + by * 17, y2 = a[1] - bx * 17;
        o += '<path d="M' + f1(x1 + 3) + ' ' + f1(y1 + 3) + 'L' + f1(x2 + 3) + ' ' + f1(y2 + 3) + '" stroke="#000" stroke-width="7" opacity=".25" stroke-linecap="round"/>';
        o += '<path d="M' + f1(x1) + ' ' + f1(y1 - 6) + 'L' + f1(x2) + ' ' + f1(y2 - 6) + '" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M' + f1(x1) + ' ' + f1(y1 - 6) + 'L' + f1(x2) + ' ' + f1(y2 - 6) + '" stroke="#c0392b" stroke-width="7" stroke-dasharray="5 5"/>';
        o += '<path d="M' + f1(x1) + ' ' + f1(y1) + 'v-7M' + f1(x2) + ' ' + f1(y2) + 'v-7" stroke="#3a3a3e" stroke-width="2.4"/>';
      }
      // ידית המסוט: נוטה לכיוון הענף הפעיל
      var lx = w.lever[0], ly = w.lever[1], on = BR[i][sw[i] ? 1 : 0], tgt = headOf(on, 30, 40)[0] || w.at;
      var dx = tgt[0] - w.at[0], dy = tgt[1] - w.at[1], Ln = Math.hypot(dx, dy) || 1;
      o += A.gshadow(lx + 6, ly + 2, 12, 3, .35) + '<rect x="' + (lx - 9) + '" y="' + (ly - 8) + '" width="18" height="10" rx="2" fill="#3a3a3e"/><rect x="' + (lx - 9) + '" y="' + (ly - 8) + '" width="18" height="3" fill="#5a5a60"/>';
      o += '<path d="M' + lx + ' ' + (ly - 6) + 'l' + f1(dx / Ln * 12) + ' ' + f1(dy / Ln * 8 - 14) + '" stroke="#2a2a2e" stroke-width="2.6"/><circle cx="' + f1(lx + dx / Ln * 12) + '" cy="' + f1(ly - 20 + dy / Ln * 8) + '" r="3.6" fill="#f4ecd8" stroke="#2a2a2e" stroke-width="1.2"/>';
      // חץ על הידית: לאן הרכבת תפנה
      var sg = sw[i] ? w.signB : w.signA, ax = lx, ay = ly - 36, sx = sg[0] - ax, sy = sg[1] - 34 - ay, sL = Math.hypot(sx, sy) || 1, ux = sx / sL, uy = sy / sL;
      o += '<circle cx="' + ax + '" cy="' + ay + '" r="11" fill="#f4ecd8" stroke="#2a2a2e" stroke-width="1.6"/><path d="M' + f1(ax - ux * 7) + ' ' + f1(ay - uy * 7) + 'L' + f1(ax + ux * 5) + ' ' + f1(ay + uy * 5) + '" stroke="#1d4f8f" stroke-width="3" stroke-linecap="round"/><path d="M' + f1(ax + ux * 8) + ' ' + f1(ay + uy * 8) + 'L' + f1(ax + ux * 1 - uy * 5) + ' ' + f1(ay + uy * 1 + ux * 5) + 'L' + f1(ax + ux * 1 + uy * 5) + ' ' + f1(ay + uy * 1 - ux * 5) + 'z" fill="#1d4f8f"/>';
      o += '<g class="hot" data-act="switch" data-i="' + i + '" tabindex="0" role="button" aria-label="ידית מסוט"><rect x="' + (lx - 22) + '" y="' + (ly - 50) + '" width="44" height="58" fill="transparent"/></g>';
    });
    return o;
  }
  function signs() {
    var o = '';
    L.SW.forEach(function (w) {
      [[w.signA, w.a], [w.signB, w.b]].forEach(function (s) {
        var x = s[0][0], y = s[0][1];
        o += A.gshadow(x + 8, y + 1, 10, 2.6, .3) + '<path d="M' + x + ' ' + y + 'v-22" stroke="#5a3a22" stroke-width="2.4"/><rect x="' + (x - 13) + '" y="' + (y - 46) + '" width="26" height="24" rx="2" fill="#fbf6ea" stroke="#5a3a22" stroke-width="1.6"/>' + STATION.pic(s[1], x, y - 34, .72);
      });
    });
    return o;
  }
  // ---------- מסלול הנסיעה ----------
  var PLACE = { s1a: 'bridge', s1b: 'shore', s2a: 'tunnel', s2b: 'pass', s3a: 'windmill', s3b: 'forest', s4a: 'fair', s4b: 'street' };
  function route(sw, fromExit) {
    var segs = [fromExit ? 'spur' : 'home', sw[0] ? 's1b' : 's1a', 'mid12'];
    if (sw[1]) segs.push('s2b'); else segs.push('s2a', 's2aIn', 's2aOut');
    segs.push('mid23', sw[2] ? 's3b' : 's3a', 'mid34', sw[3] ? 's4b' : 's4a', 'back');
    var pts = [], tags = [];
    segs.forEach(function (k) { var P = SP[k]; P.forEach(function (p, i) { if (pts.length && i === 0) return; pts.push(p); tags.push(k); }); });
    var cum = [0]; for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var places = []; segs.forEach(function (k) { if (PLACE[k]) places.push(PLACE[k]); });
    return { pts: pts, tags: tags, cum: cum, len: cum[cum.length - 1], places: places };
  }
  function at(R, d) {
    d = Math.max(0, Math.min(R.len, d));
    var lo = 0, hi = R.cum.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (R.cum[m] <= d) lo = m; else hi = m; }
    var a = R.pts[lo], b = R.pts[hi], t = (d - R.cum[lo]) / ((R.cum[hi] - R.cum[lo]) || 1);
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, tag: R.tags[hi] };
  }
  function train(R, d) {
    var o = '', cars = [['coach', -84], ['tender', -38], ['gold', 0]];
    cars.forEach(function (c) { var p = at(R, d + c[1]); if (p.tag === 's2aIn') return; o += vehicle(c[0], p.x, p.y, p.ang, c[0] === 'coach' ? 12 : 10); });
    var h = at(R, d);
    if (h.tag !== 's2aIn') o += '<g class="puff">' + [0, 1, 2].map(function (k) { return '<circle cx="' + f1(h.x + 8) + '" cy="' + f1(h.y - 22 - k * 9) + '" r="' + (5 + k * 3) + '" fill="#f4f2ee" opacity="' + (.7 - k * .2) + '" filter="url(#soft2)"/>'; }).join('') + '</g>';
    return o;
  }
  // הקטע החסר בזמן ניסיון שגוי
  function wrongPiece(kind) {
    var P = SP.s1a.filter(inGap), c = P[Math.floor(P.length / 2)];
    if (kind === 'rail_s6') return '<g transform="translate(' + f1(c[0]) + ' ' + f1(c[1] - 10) + ') rotate(-8) scale(1.6)">' + BENCH.railPiece(0, 6) + '</g>';
    if (kind === 'rail_c4') return '<g transform="translate(' + f1(c[0] + 10) + ' ' + f1(c[1]) + ') scale(1.05)">' + BENCH.railPiece(.18, 4) + '</g>';
    return '<g transform="translate(' + f1(c[0]) + ' ' + f1(c[1] - 18) + ') rotate(6) scale(1.8)">' + BENCH.railPiece(.18, 8) + '</g>';
  }

  return { switches: switches, signs: signs, route: route, at: at, train: train, wrongPiece: wrongPiece, PLACE: PLACE, rails: rails, SP: SP, bridgePiece: bridgePiece, inGap: inGap, vehicle: vehicle, face: face, defs: defs, LOCO: LOCO };
})();
