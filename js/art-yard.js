/* הזהבית – מוסך הקטרים ומשטח הסיבוב */
var YARD = (function () {
  var A = ART, f1 = A.f1, L = LAYOUT, T = L.TT, WALL = 46, HALF = 16.5;
  function pt(r, a) { var t = a * Math.PI / 180; return [T[0] + r * Math.cos(t), T[1] + r * Math.sin(t)]; }
  function up(p, h) { return [p[0], p[1] - h]; }
  function P(list) { return A.poly(list) + 'Z'; }
  function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  var COLORS = ['green', 'red', 'blue', 'black', 'gold'];

  function staticArt() {
    var o = '';
    // חצר חצץ
    o += '<ellipse cx="' + (T[0] - 20) + '" cy="' + (T[1] - 30) + '" rx="215" ry="150" fill="url(#pDirt)"/>';
    o += '<ellipse cx="' + (T[0] - 20) + '" cy="' + (T[1] - 30) + '" rx="215" ry="150" fill="none" stroke="#6f8a3a" stroke-width="18" opacity=".5" filter="url(#soft2)"/>';
    // פסים רדיאליים לתאים וליציאה
    L.STALL_A.forEach(function (a) { o += A.track([pt(L.TT_R - 2, a), pt(L.STALL_R0 + 10, a)], { noBallast: true }); });
    o += A.track([pt(L.TT_R - 2, 0), [560, 1494]], {});
    // בור משטח הסיבוב
    o += '<circle cx="' + T[0] + '" cy="' + T[1] + '" r="' + (L.TT_R + 6) + '" fill="#8e8270" stroke="#6a5f50" stroke-width="2"/>';
    o += '<circle cx="' + T[0] + '" cy="' + T[1] + '" r="' + L.TT_R + '" fill="#3c362e"/>';
    o += '<circle cx="' + T[0] + '" cy="' + (T[1] + 5) + '" r="' + (L.TT_R - 4) + '" fill="url(#pBallast)" opacity=".55"/>';
    o += '<circle cx="' + T[0] + '" cy="' + T[1] + '" r="' + (L.TT_R - 8) + '" fill="none" stroke="#9aa0a6" stroke-width="2.2"/>';
    o += '<path d="M' + (T[0] - L.TT_R) + ' ' + T[1] + 'A' + L.TT_R + ' ' + L.TT_R + ' 0 0 1 ' + (T[0] + L.TT_R) + ' ' + T[1] + '" fill="none" stroke="#000" stroke-width="10" opacity=".25"/>';
    // ערימת פחם ומכל מים
    o += '<path d="M196 1566q18 -30 42 -26q22 -14 38 12q10 8 8 14z" fill="url(#pCoal)"/><path d="M196 1566q18 -30 42 -26q22 -14 38 12" stroke="#555" stroke-width="1.2" fill="none" opacity=".6"/>';
    o += waterTank(190, 1440);
    return o;
  }
  function waterTank(x, y) {
    var o = A.gshadow(x + 30, y + 4, 40, 10, .3);
    [[-22, 0], [22, 0], [-14, -8], [14, -8]].forEach(function (l) { o += '<path d="M' + (x + l[0]) + ' ' + (y + l[1]) + 'L' + (x + l[0] * .7) + ' ' + (y - 46) + '" stroke="#4a3020" stroke-width="4"/>'; });
    o += '<path d="M' + (x - 26) + ' ' + (y - 46) + 'h52v-38h-52z" fill="url(#pVPlanks)"/><path d="M' + (x + 10) + ' ' + (y - 46) + 'h16v-38h-16z" fill="#000" opacity=".25"/>';
    o += '<ellipse cx="' + x + '" cy="' + (y - 84) + '" rx="26" ry="7" fill="#5a3a22"/><path d="M' + (x - 28) + ' ' + (y - 84) + 'L' + x + ' ' + (y - 100) + 'L' + (x + 28) + ' ' + (y - 84) + 'Z" fill="url(#pTilesG)"/>';
    [-60, -72].forEach(function (b) { o += '<path d="M' + (x - 26) + ' ' + (y + b) + 'h52" stroke="#2a2a2a" stroke-width="2"/>'; });
    o += '<path d="M' + (x + 26) + ' ' + (y - 60) + 'q22 0 24 20" stroke="#3a3a3a" stroke-width="4" fill="none"/><path d="M' + (x + 50) + ' ' + (y - 40) + 'v6" stroke="#2a2a2a" stroke-width="2"/>';
    return o;
  }

  // תא אחד במוסך: קירות, גג, פתח
  function stall(i, S) {
    var a = L.STALL_A[i], r0 = L.STALL_R0, r1 = L.STALL_R1, o = '';
    var fl = pt(r0, a - HALF), fr = pt(r0, a + HALF), bl = pt(r1, a - HALF), br = pt(r1, a + HALF);
    // קירות צד בקצוות
    if (i === 0) o += '<path d="' + P([fl, bl, up(bl, WALL), up(fl, WALL)]) + '" fill="url(#pBrick)"/><path d="' + P([fl, bl, up(bl, WALL), up(fl, WALL)]) + '" fill="#000" opacity=".12"/>';
    if (i === 4) {
      o += '<path d="' + P([fr, br, up(br, WALL), up(fr, WALL)]) + '" fill="url(#pBrick)"/><path d="' + P([fr, br, up(br, WALL), up(fr, WALL)]) + '" fill="#000" opacity=".3"/>';
      // החלון המאובק
      var w0 = lerp(fr, br, .35), w1 = lerp(fr, br, .7);
      var win = [up(w0, 16), up(w1, 16), up(w1, 36), up(w0, 36)];
      o += '<path d="' + P(win) + '" fill="#e8dcc0" stroke="#5a3a22" stroke-width="1.5"/>';
      o += '<path d="' + P([up(lerp(w0, w1, .08), 18), up(lerp(w0, w1, .92), 18), up(lerp(w0, w1, .92), 34), up(lerp(w0, w1, .08), 34)]) + '" fill="#3a3226"/>';
      o += '<g class="hot" data-act="atm" data-i="window" tabindex="0" role="button" aria-label="חלון מאובק"><path d="' + P(win) + '" fill="transparent"/>';
      var c = up(lerp(w0, w1, .55), 26);
      o += '<g id="glint" data-hide="gateOpen"><ellipse cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" rx="7" ry="4" fill="#f2c84a" opacity=".75"/><path d="M' + f1(c[0] - 5) + ' ' + f1(c[1]) + 'h10M' + f1(c[0]) + ' ' + f1(c[1] - 4) + 'v8" stroke="#fff6c8" stroke-width="1.2"/></g>';
      o += '<path d="' + P([up(lerp(w0, w1, .08), 18), up(lerp(w0, w1, .92), 18), up(lerp(w0, w1, .92), 34), up(lerp(w0, w1, .08), 34)]) + '" fill="#c9bfa8" opacity=".55"/>';
      o += '<path d="M' + f1(up(w0, 30)[0] + 3) + ' ' + f1(up(w0, 30)[1]) + 'q6 -4 12 2" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/></g>';
      o += '<path d="M' + f1(up(w0, 16)[0]) + ' ' + f1(up(w0, 16)[1]) + 'L' + f1(up(w1, 36)[0]) + ' ' + f1(up(w1, 36)[1]) + '" stroke="#5a3a22" stroke-width="1"/>';
    }
    // קיר חזית
    var face = [fl, fr, up(fr, WALL), up(fl, WALL)];
    o += '<path d="' + P(face) + '" fill="url(#pBrick)"/>';
    var shade = Math.max(0, Math.min(.35, (Math.cos((a + 90) * Math.PI / 180) < 0 ? .1 : 0) + Math.abs(a + 100) / 400));
    o += '<path d="' + P(face) + '" fill="#000" opacity="' + f1(shade) + '"/>';
    // פתח
    var d0 = lerp(fl, fr, .16), d1 = lerp(fl, fr, .84), door = [d0, d1, up(d1, WALL - 9), up(d0, WALL - 9)];
    o += '<path d="' + P(door) + '" fill="#161210"/>';
    // קשת אבן מעל הפתח
    o += '<path d="M' + f1(up(d0, WALL - 9)[0]) + ' ' + f1(up(d0, WALL - 9)[1]) + 'L' + f1(up(d1, WALL - 9)[0]) + ' ' + f1(up(d1, WALL - 9)[1]) + '" stroke="#d8c9a8" stroke-width="3"/>';
    // הקטר שבתא (חזית)
    var loco = S.st[i], mid = lerp(d0, d1, .5);
    var visible = i !== 4 || S.gateOpen;
    if (loco && visible) o += TRACK.face(loco, mid[0], mid[1] - 2, .95);
    // שער התא הזהוב
    if (i === 4) {
      if (!S.gateOpen) {
        o += '<path d="' + P(door) + '" fill="url(#pVPlanks)"/>';
        var m0 = lerp(d0, d1, .5);
        o += '<path d="M' + f1(m0[0]) + ' ' + f1(m0[1]) + 'L' + f1(up(m0, WALL - 9)[0]) + ' ' + f1(up(m0, WALL - 9)[1]) + '" stroke="#2a1a0e" stroke-width="1.6"/>';
        [.3, .75].forEach(function (t) { var a0 = up(d0, (WALL - 9) * t), a1 = up(d1, (WALL - 9) * t); o += '<path d="M' + f1(a0[0]) + ' ' + f1(a0[1]) + 'L' + f1(a1[0]) + ' ' + f1(a1[1]) + '" stroke="#2e2e30" stroke-width="2.2"/>'; });
        var br_ = up(lerp(d0, d1, .5), 20);
        // סימן החלודה העגול ותושבת הברזל
        o += '<circle cx="' + f1(br_[0] + 4) + '" cy="' + f1(br_[1]) + '" r="5.4" fill="none" stroke="#9a4a1e" stroke-width="2.4" opacity=".75"/><circle cx="' + f1(br_[0] + 4) + '" cy="' + f1(br_[1]) + '" r="5.4" fill="none" stroke="#c46a2a" stroke-width=".8" opacity=".6"/>';
        o += '<rect x="' + f1(br_[0] + 1.5) + '" y="' + f1(br_[1] - 8.5) + '" width="5" height="4" rx="1" fill="#3a3a3e"/>';
        o += '<g data-show="ringOn"><circle cx="' + f1(br_[0] + 4) + '" cy="' + f1(br_[1]) + '" r="5.4" fill="none" stroke="url(#gGold)" stroke-width="2.6"/></g>';
      } else {
        // דלתות פתוחות לצדדים
        var e0 = lerp(fl, fr, .16), e1 = lerp(fl, fr, .84), o0 = [e0[0] - 14, e0[1] + 12], o1 = [e1[0] + 8, e1[1] + 16];
        o += '<path d="' + P([e0, o0, up(o0, WALL - 9), up(e0, WALL - 9)]) + '" fill="url(#pVPlanks)"/><path d="' + P([e1, o1, up(o1, WALL - 9), up(e1, WALL - 9)]) + '" fill="url(#pVPlanks)"/><path d="' + P([e1, o1, up(o1, WALL - 9), up(e1, WALL - 9)]) + '" fill="#000" opacity=".25"/>';
        var rg = up(o1, 20); o += '<circle cx="' + f1(rg[0] - 3) + '" cy="' + f1(rg[1]) + '" r="5" fill="none" stroke="url(#gGold)" stroke-width="2.4"/>';
      }
      o += '<g class="hot" data-act="gate" tabindex="0" role="button" aria-label="שער התא"><path d="' + P([lerp(fl, fr, -.7), lerp(fl, fr, 1.7), up(lerp(fl, fr, 1.7), WALL + 10), up(lerp(fl, fr, -.7), WALL + 10)]) + '" fill="transparent"/></g>';
    }
    // גג
    var roof = [up(fl, WALL), up(fr, WALL), up(br, WALL), up(bl, WALL)];
    o += '<path d="' + P(roof) + '" fill="url(#pTilesG)"/>';
    o += '<path d="' + P(roof) + '" fill="#000" opacity=".12"/>';
    o += '<path d="M' + f1(up(fl, WALL)[0]) + ' ' + f1(up(fl, WALL)[1]) + 'L' + f1(up(fr, WALL)[0]) + ' ' + f1(up(fr, WALL)[1]) + '" stroke="#2a2a2e" stroke-width="3"/>';
    // צוהר עשן
    var sm = up(lerp(lerp(fl, fr, .5), lerp(bl, br, .5), .6), WALL + 6);
    o += '<rect x="' + f1(sm[0] - 5) + '" y="' + f1(sm[1] - 6) + '" width="10" height="8" fill="#3a3a3e"/><rect x="' + f1(sm[0] - 7) + '" y="' + f1(sm[1] - 8) + '" width="14" height="3" fill="#222"/>';
    return o;
  }

  // מצב דינמי: תאים, גשר מסתובב, קטר ביציאה
  function render(S) {
    var o = '';
    // הגשר המסתובב
    var ang = S.tt < 5 ? L.STALL_A[S.tt] : 0, rad = ang * Math.PI / 180, c = Math.cos(rad), s = Math.sin(rad), R = L.TT_R - 2;
    var g = '<g transform="translate(' + T[0] + ' ' + T[1] + ') rotate(' + ang + ')">';
    g += '<rect x="' + (-R) + '" y="-12" width="' + (2 * R) + '" height="24" fill="#2b2b2e" opacity=".35" transform="translate(4 5)"/>';
    g += '<rect x="' + (-R) + '" y="-11" width="' + (2 * R) + '" height="22" fill="#5d4a36"/><rect x="' + (-R) + '" y="-11" width="' + (2 * R) + '" height="22" fill="url(#pPlanks)" opacity=".6"/>';
    g += '<path d="M' + (-R) + ' -11H' + R + 'M' + (-R) + ' 11H' + R + '" stroke="#3a3a3e" stroke-width="3"/>';
    g += '<path d="M' + (-R) + ' -6.5H' + R + 'M' + (-R) + ' 6.5H' + R + '" stroke="#c9ced2" stroke-width="1.6"/>';
    g += '<circle cx="0" cy="0" r="4" fill="#3a3a3e"/>';
    g += '</g>';
    o += g;
    if (S.bridgeLoco) o += TRACK.vehicle(S.bridgeLoco, T[0] + c * 4, T[1] + s * 4, ang, 9);
    if (S.outLoco) o += TRACK.vehicle(S.outLoco, 578, 1494, 0, 9);
    // תאים: מהרחוק לקרוב
    var order = [2, 1, 3, 0, 4];
    order.forEach(function (i) { o += stall(i, S); });
    return o;
  }

  // ביתן המפעיל: ידית קדימה/אחורה, וגלגל־יד
  function controls() {
    var o = '', bx = 318, by = 1572;
    o += A.gshadow(bx + 26, by + 2, 34, 8, .3);
    o += '<path d="M' + (bx - 22) + ' ' + by + 'h44v-44h-44z" fill="url(#pVPlanks)"/><path d="M' + (bx + 22) + ' ' + by + 'l10 -6v-44l-10 6z" fill="#4a2e18"/>';
    o += '<path d="M' + (bx - 26) + ' ' + (by - 42) + 'h52l10 -8h-52z" fill="#3a3a3e"/><path d="M' + (bx - 26) + ' ' + (by - 42) + 'h52v-4h-52z" fill="#5a5a60"/>';
    o += '<rect x="' + (bx - 16) + '" y="' + (by - 36) + '" width="32" height="14" fill="#2a2016"/>';
    // הידית
    o += '<g id="ttLever"><path d="M' + bx + ' ' + (by - 12) + 'l0 -16" stroke="#222" stroke-width="3"/><circle cx="' + bx + '" cy="' + (by - 30) + '" r="3.4" fill="#c0302a"/></g>';
    o += '<text class="f-print" x="' + (bx + 12) + '" y="' + (by - 4) + '" font-size="7" text-anchor="middle" fill="#fff8e4">קדימה</text><path d="M' + (bx + 6) + ' ' + (by - 14) + 'h12l-3 -3M' + (bx + 18) + ' ' + (by - 14) + 'l-3 3" stroke="#fff8e4" stroke-width="1.2" fill="none"/>';
    o += '<text class="f-print" x="' + (bx - 12) + '" y="' + (by - 4) + '" font-size="7" text-anchor="middle" fill="#fff8e4">אחורה</text><path d="M' + (bx - 6) + ' ' + (by - 14) + 'h-12l3 -3M' + (bx - 18) + ' ' + (by - 14) + 'l3 3" stroke="#fff8e4" stroke-width="1.2" fill="none"/>';
    o += '<g class="hot" data-act="ttLever" data-i="f" tabindex="0" role="button" aria-label="קדימה"><rect x="' + bx + '" y="' + (by - 40) + '" width="24" height="40" fill="transparent"/></g>';
    o += '<g class="hot" data-act="ttLever" data-i="b" tabindex="0" role="button" aria-label="אחורה"><rect x="' + (bx - 24) + '" y="' + (by - 40) + '" width="24" height="40" fill="transparent"/></g>';
    // גלגל־יד על עמוד
    var wx = 540, wy = 1566;
    o += A.gshadow(wx + 10, wy + 2, 14, 4, .3) + '<rect x="' + (wx - 3) + '" y="' + (wy - 24) + '" width="6" height="24" fill="#3a3a3e"/>';
    o += '<g id="ttWheel" class="hot" data-act="ttWheel" tabindex="0" role="button" aria-label="גלגל־יד"><circle cx="' + wx + '" cy="' + (wy - 30) + '" r="16" fill="transparent"/><g id="ttWheelRot" style="transform-origin:' + wx + 'px ' + (wy - 30) + 'px;transition:transform .5s"><circle cx="' + wx + '" cy="' + (wy - 30) + '" r="11" fill="none" stroke="#b8302a" stroke-width="3"/>';
    for (var k = 0; k < 6; k++) { var t = k * Math.PI / 3; o += '<path d="M' + wx + ' ' + (wy - 30) + 'l' + f1(Math.cos(t) * 11) + ' ' + f1(Math.sin(t) * 11) + '" stroke="#8a1f1a" stroke-width="1.8"/>'; }
    o += '<circle cx="' + wx + '" cy="' + (wy - 30) + '" r="2.4" fill="#d9a83a"/><circle cx="' + f1(wx + 11) + '" cy="' + (wy - 30) + '" r="2" fill="#2a1a10"/></g></g>';
    return o;
  }

  return { staticArt: staticArt, render: render, controls: controls, COLORS: COLORS };
})();
