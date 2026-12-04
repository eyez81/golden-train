/* הזהבית – מנוע המשחק */
(function () {
  var A = ART, L = LAYOUT, BW = 3000, BH = 2000;
  var SAFE_OK = [6, 5, 8, 2], WEST = 6, CLOCK_OK = 15; // 3:45 = 3*4+3
  var TOOLS = ['flashlight', 'screwdriver', 'magnet'];

  function defaults() {
    return {
      v: 1, inv: [], intro: false,
      st: ['green', 'red', 'blue', 'black', 'gold'], tt: 2, bridgeLoco: null, outLoco: null,
      clock: 8, safe: [0, 0, 0, 0], lev: [0, 1, 0], mill: 2, nbPage: 0, sw: [1, 1, 1, 1],
      trainAt: 'exit', lastRoute: null, letterAt: -1
    };
  }
  var S = defaults(), held = null, busy = false;
  function load() {
    try { var t = localStorage.getItem(GAME_CONFIG.STORAGE_KEY); if (t) { var o = JSON.parse(t); if (o && o.v === 1) { S = o; return true; } } } catch (e) { }
    return false;
  }
  function save() { try { localStorage.setItem(GAME_CONFIG.STORAGE_KEY, JSON.stringify(S)); } catch (e) { } }

  // ---------- בניית הלוח ----------
  var vp = document.getElementById('viewport'), world = document.getElementById('world'), svg = document.getElementById('board');
  var trayEl = document.getElementById('tray'), handEl = document.getElementById('hand');
  var showEls = [], $ = function (id) { return document.getElementById(id); };
  function build() {
    var o = A.defs() + TRACK.defs() + NORTH.defs();
    o += LAKE.ground();
    o += MOUNT.build();
    o += LAKE.build();
    o += TOWN.squareBuild();
    o += FAIR.build();
    o += YARD.staticArt();
    o += LAKE.bridge();
    o += TRACK.rails();
    o += '<g id="gapG"></g>';
    // פנסי הגשר
    o += '<g id="bridgeLamps">' + TOWN.lamp(640, 1196).replace('data-show="won"', 'data-show="bridgeLamps"') + TOWN.lamp(410, 1196).replace('data-show="won"', 'data-show="bridgeLamps"') + '</g>';
    o += '<g class="hot" data-act="gap" tabindex="0" role="button" aria-label="פער בגשר"><rect x="' + (L.GAP[0] - 8) + '" y="1180" width="' + (L.GAP[1] - L.GAP[0] + 16) + '" height="50" fill="transparent"/></g>';
    o += NORTH.forestBuild() + NORTH.farmBuild() + '<g id="millG"></g>';
    o += TOWN.streetBuild() + TOWN.tower() + '<g id="switchG"></g>' + TRACK.signs() + STATION.build();
    o += '<g id="yardG"></g>' + YARD.controls();
    o += LAKE.trees();
    o += '<g id="trainG"></g><g id="fxG"></g>';
    o += '<g id="evening" opacity="0"><rect x="0" y="0" width="3000" height="1590" fill="#0c1430" opacity=".5"/><g id="glows"></g><g id="fireworks"></g></g>';
    o += BENCH.build();
    o += '<g id="certG"></g>';
    svg.innerHTML = o;
    showEls = Array.prototype.slice.call(svg.querySelectorAll('[data-show],[data-hide]'));
    A.textures(svg);
    glows();
  }
  function glows() {
    var o = '', pts = [];
    TOWN.HOUSES.forEach(function (h) { pts.push([h.x + 22, h.y - 38], [h.x + 54, h.y - 15]); });
    [[1060, 780], [1120, 780], [1730, 770], [1782, 770], [1440, 700], [1590, 1350], [1640, 1350], [1690, 1350], [1293, 1360], [1240, 300], [2730, 530], [2780, 530], [1740, 420], [1862, 130]].forEach(function (p) { pts.push(p); });
    pts.forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="url(#gGlow)"/>'; });
    $('glows').innerHTML = o;
    var f = '', cols = ['#ffd257', '#ff7a7a', '#8ad8ff', '#b8ff8a', '#ff9af0'];
    [[420, 640], [600, 560], [300, 560], [520, 480]].forEach(function (c, k) {
      f += '<g class="fw" style="animation-delay:' + (k * .45) + 's">';
      for (var i = 0; i < 14; i++) { var a = i / 14 * 6.28; f += '<path d="M' + c[0] + ' ' + c[1] + 'l' + (Math.cos(a) * 60).toFixed(1) + ' ' + (Math.sin(a) * 60).toFixed(1) + '" stroke="' + cols[(i + k) % 5] + '" stroke-width="3" stroke-linecap="round"/>'; }
      f += '</g>';
    });
    $('fireworks').innerHTML = f;
  }

  // ---------- מצב ותצוגה ----------
  function val(k) { var m = k.split('='); if (m.length === 2) return String(S[m[0]]) === m[1]; return !!S[k]; }
  function expr(e) { return e.split('|').some(function (or) { return or.split('&').every(function (t) { t = t.trim(); return t[0] === '!' ? !val(t.slice(1)) : val(t); }); }); }
  var millPhase = 0, carPhase = .2, carSpin = 0, millWobble = 0;
  function applyShow(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-show],[data-hide]'), function (el) {
      var s = el.getAttribute('data-show'), h = el.getAttribute('data-hide'), on = true;
      if (s && !expr(s)) on = false;
      if (h && expr(h)) on = false;
      el.style.display = on ? '' : 'none';
    });
  }
  function render() {
    $('gapG').innerHTML = S.bridgeFixed ? TRACK.bridgePiece() : LAKE.gap();
    $('switchG').innerHTML = TRACK.switches(S.sw);
    $('yardG').innerHTML = YARD.render(S);
    $('leverBox').innerHTML = MOUNT.leverBox(S);
    $('junctions').innerHTML = MOUNT.junctions(S.lev);
    $('crate').innerHTML = MOUNT.crateArt(!!S.crateOpen);
    $('clockHands').innerHTML = TOWN.clockHands(S);
    $('bell').innerHTML = S.bellOpen ? TOWN.bellArt(S, false) : '';
    for (var n = 0; n < 6; n++) {
      $('mbFlag' + n).innerHTML = TOWN.mbState(S, n);
      var H = TOWN.HOUSES[n];
      $('mbLetter' + n).innerHTML = S.letterAt === n ? '<g class="hot" data-act="mbLetter" data-i="' + n + '" tabindex="0" role="button" aria-label="מכתב">' + TOWN.letterArt(H.x + 74, H.y - 6, .38) + '</g>' : '';
    }
    $('office').innerHTML = STATION.office(S);
    $('tmachine').innerHTML = STATION.ticketMachine(S);
    $('ticketOnMap').innerHTML = STATION.ticketOnMap(S);
    $('mapBulbs').innerHTML = STATION.bulbs(S.lastRoute);
    $('ringArm').innerHTML = FAIR.ringArm(S);
    $('drawer').innerHTML = BENCH.drawer(S);
    $('nbPages').innerHTML = BENCH.pages(S);
    $('panelDyn').innerHTML = BENCH.panel(S);
    drawMill(); drawCarousel(); drawTrain(); drawCart();
    $('evening').setAttribute('opacity', S.won ? 1 : 0);
    $('certG').innerHTML = S.won ? certificate() : '';
    applyShow(svg);
    renderTray();
    save();
  }
  function drawMill() {
    var c = NORTH.millCap(S.mill, millPhase + millWobble);
    $('millG').innerHTML = c.back + NORTH.millTower() + NORTH.millDoor() + c.cap + c.front;
    applyShow($('millG'));
  }
  function drawCarousel() { $('carousel').innerHTML = FAIR.carousel(S, carPhase); }
  var trainD = null, trainR = null;
  function currentRoute() { return TRACK.route(S.sw, S.trainAt === 'exit'); }
  function drawTrain() {
    if (!S.goldOut) { $('trainG').innerHTML = ''; return; }
    if (trainR) { $('trainG').innerHTML = TRACK.train(trainR, trainD); return; }
    // במנוחה: ביציאה מהמוסך או ברציף
    var R = currentRoute(), d = S.trainAt === 'exit' ? 150 : 0;
    if (S.trainAt !== 'exit') { R = TRACK.route(S.sw, false); }
    $('trainG').innerHTML = TRACK.train(R, S.trainAt === 'exit' ? d : 6);
  }
  var cartPos = null;
  function drawCart() {
    var p = cartPos || (S.cartAway ? null : MOUNT.NODES.E);
    $('cart').innerHTML = cartPos ? MOUNT.cartArt(cartPos[0], cartPos[1], true) : '';
    $('cartGlow').innerHTML = cartPos && !S.mineLit ? MOUNT.cartArt(cartPos[0], cartPos[1], true) : '';
  }
  function certificate() {
    var x = 1290, y = 1020, o = '<g>';
    o += '<rect x="' + (x + 10) + '" y="' + (y + 12) + '" width="400" height="250" fill="#000" opacity=".4" filter="url(#soft2)"/><rect x="' + x + '" y="' + y + '" width="400" height="250" fill="#fbf3dc" stroke="url(#gGold)" stroke-width="10"/>';
    o += '<rect x="' + (x + 16) + '" y="' + (y + 16) + '" width="368" height="218" fill="none" stroke="#c99a3e" stroke-width="2"/>';
    o += A.txt(x + 200, y + 62, 'תעודה', 30, { fill: '#7a5516', weight: 800 });
    o += A.txt(x + 200, y + 118, 'מנהלי התחנה החדשים', 34, { fill: '#2b1d12', weight: 800 });
    o += A.txt(x + 200, y + 158, 'של עיירת יוסף', 22, { fill: '#2b1d12' });
    o += A.txt(x + 300, y + 214, 'סבא יוסף', 28, { font: 'hand', fill: '#2a3a6a' });
    o += '<g transform="translate(' + (x + 90) + ' ' + (y + 208) + ') scale(1.3)">' + BENCH.icon('key') + '</g>';
    return o + '</g>';
  }

  // ---------- מגש החפצים ----------
  function renderTray() {
    var o = '';
    S.inv.forEach(function (it) {
      var name = BENCH.NAMES[it];
      o += '<button class="item' + (held === it ? ' held' : '') + '" data-item="' + it + '" aria-pressed="' + (held === it) + '" aria-label="' + name + '" title="' + name + '"><svg viewBox="-34 -34 68 68" aria-hidden="true">' + BENCH.icon(it) + '</svg></button>';
    });
    trayEl.innerHTML = o;
    trayEl.classList.toggle('empty', !S.inv.length);
    if (held) handEl.innerHTML = '<svg viewBox="-34 -34 68 68">' + BENCH.icon(held) + '</svg>';
    document.body.classList.toggle('holding', !!held);
    var hn = $('heldName'); hn.textContent = held ? 'ביד: ' + BENCH.NAMES[held] : ''; hn.hidden = !held;
  }
  function addInv(it) { if (S.inv.indexOf(it) < 0) S.inv.push(it); setTimeout(function () { var b = trayEl.querySelector('[data-item="' + it + '"]'); if (b) { b.classList.add('new'); setTimeout(function () { b.classList.remove('new'); }, 900); } }, 30); var tn = $('tookName'); tn.textContent = BENCH.NAMES[it]; tn.classList.remove('show'); void tn.offsetWidth; tn.classList.add('show'); }
  function remInv(it) { var k = S.inv.indexOf(it); if (k >= 0) S.inv.splice(k, 1); if (held === it) held = null; }
  function setHeld(it) { held = (held === it) ? null : it; render(); }

  // ---------- תגובות ----------
  function nudge(el) { if (!el) return; var t = el.closest ? (el.closest('g') || el) : el; t.classList.remove('nudge'); void t.getBoundingClientRect(); t.classList.add('nudge'); setTimeout(function () { t.classList.remove('nudge'); }, 500); }
  function fx(p, kind) {
    var g = $('fxG'), o = '';
    if (kind === 'flashlight') o = '<circle class="fx-fade" cx="' + p.x + '" cy="' + p.y + '" r="46" fill="url(#gGlow)"/>';
    else if (kind === 'ripple') o = '<g class="fx-pop"><ellipse cx="' + p.x + '" cy="' + p.y + '" rx="16" ry="6" fill="none" stroke="#e8f6f0" stroke-width="2"/></g>';
    else if (kind) o = '<g class="fx-fade nudge" transform="translate(' + p.x + ' ' + (p.y - 14) + ') scale(.7)">' + BENCH.icon(kind) + '</g>';
    var el = document.createElementNS('http://www.w3.org/2000/svg', 'g'); el.innerHTML = o; g.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1500);
  }
  function flash(html, ms) { var el = document.createElementNS('http://www.w3.org/2000/svg', 'g'); el.innerHTML = html; $('fxG').appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 1200); }

  // ---------- פעולות בלי חפץ ----------
  function act(name, i, p, el) {
    switch (name) {
      case 'take':
        if (TOOLS.indexOf(i) >= 0) S['t_' + i] = true;
        addInv(i); break;
      case 'drawer': return nudge(el);
      case 'fountain': case 'fkey': case 'coin': fx(p, 'ripple'); return;
      case 'swan': fx(p, 'ripple'); return nudge(el);
      case 'carousel': return nudge(el);
      case 'fairLever': return fairLever(el);
      case 'ring': S.ringTaken = true; addInv('ring'); break;
      case 'gate': if (S.ringOn && !S.gateOpen) S.gateOpen = true; else return nudge(el); break;
      case 'ttWheel': if (busy) return; S.tt = (S.tt + 1) % 6; spinEl('ttWheelRot', 60); break;
      case 'ttLever': return ttLever(i, el);
      case 'letter': S.letterTaken = true; addInv('letter'); break;
      case 'mbLetter': S.letterAt = -1; addInv('letter'); break;
      case 'mailbox': if (S.letterAt === i) { S.letterAt = -1; addInv('letter'); break; } return nudge(el);
      case 'star': S.starTaken = true; addInv('star'); break;
      case 'tmSlot': return nudge(el);
      case 'tmCrank': spinEl('tmCrankArm', 360); if (S.starIn && !S.ticketOut) { setTimeout(function () { S.ticketOut = true; render(); }, 500); } return;
      case 'ticketTake': S.ticketTaken = true; addInv('ticket'); break;
      case 'ticketMap': S.ticketRight = !S.ticketRight; break;
      case 'lineMap': return;
      case 'boathouse': case 'cutaway': case 'portal': return;
      case 'officeDoor': S.officeOpen = true; break;
      case 'officeRoom': return;
      case 'safeWheel': if (S.safeOpen) return; S.safe[i] = (S.safe[i] + 1) % 10; if (S.safe.join() === SAFE_OK.join()) setTimeout(function () { S.safeOpen = true; render(); }, 450); break;
      case 'mainKey': S.keyMainTaken = true; addInv('key'); break;
      case 'leverBox': return nudge(el);
      case 'lever': if (cartPos) return; S.lev[i] = S.lev[i] ? 0 : 1; break;
      case 'release': return releaseCart(el);
      case 'millTail': return turnMill();
      case 'millDoor': if (S.millDone) S.millDoor = true; else { nudge($('millBolt')); return; } break;
      case 'clock': return nudge(el);
      case 'crank': return crank();
      case 'gap': return;
      case 'plate': return nudge(el);
      case 'keyhole': if (S.keyIn) { S.keyTurned = !S.keyTurned; break; } return;
      case 'go': return go();
      case 'nbFlip': S.nbPage = S.nbPage ? 0 : 1; break;
      case 'switch': if (trainR) return; S.sw[i] = S.sw[i] ? 0 : 1; break;
      case 'atm': return atm(i, el, p);
      default: return;
    }
    render();
  }
  function atm(k, el, p) {
    switch (k) {
      case 'fisher': S.a_fisher = !S.a_fisher; break;
      case 'lamp': S.a_lamp = !S.a_lamp; break;
      case 'ferris': var g = $('ferrisRot').parentNode; g.classList.remove('ferris-spin'); void g.getBoundingClientRect(); g.classList.add('ferris-spin'); setTimeout(function () { g.classList.remove('ferris-spin'); }, 4100); return;
      case 'platBell': var b = $('platBell'); b.classList.remove('swing'); void b.getBoundingClientRect(); b.classList.add('swing'); return;
      default: return nudge(el);
    }
    render();
  }
  function spinEl(id, deg) { var e = $(id); if (!e) return; var cur = +(e.getAttribute('data-r') || 0) + deg; e.setAttribute('data-r', cur); e.style.transform = 'rotate(' + cur + 'deg)'; }

  // ---------- שימוש בחפץ ----------
  function use(it, name, i, p, el) {
    var ok = false;
    switch (it) {
      case 'magnet':
        if (name === 'fkey' && !S.keyTaken) { S.keyTaken = true; addInv('clover'); ok = true; }
        else if (name === 'swan' && !S.swanTaken) { S.swanTaken = true; addInv('swan'); ok = true; }
        break;
      case 'flashlight':
        if (name === 'boathouse') { S.flagsLit = true; ok = true; }
        else if (name === 'cutaway') { S.mineLit = true; ok = true; }
        else if (name === 'officeRoom') { S.officeLit = true; ok = true; }
        else if (name === 'portal') { S.a_bats = true; ok = true; setTimeout(function () { S.a_bats = false; render(); }, 2500); }
        break;
      case 'screwdriver':
        if (name === 'leverBox') { S.boxOpen = true; ok = true; }
        else if (name === 'plate') { S.panelOpen = true; ok = true; }
        break;
      case 'clover':
        if (name === 'drawer') { S.drawerOpen = true; remInv('clover'); ok = true; }
        break;
      case 'rail_c6':
        if (name === 'gap') { S.bridgeFixed = true; remInv(it); ok = true; }
        else if (name === 'drawer' && S.drawerOpen) { remInv(it); ok = true; }
        break;
      case 'rail_s6': case 'rail_c4': case 'rail_c8':
        if (name === 'gap') { flash(TRACK.wrongPiece(it), 1300); render(); return; }
        if (name === 'drawer' && S.drawerOpen) { remInv(it); ok = true; }
        break;
      case 'hand_black':
        if (name === 'clock') { S.handOn = true; remInv(it); ok = true; checkClock(); }
        else if (name === 'drawer' && S.drawerOpen) { remInv(it); ok = true; }
        break;
      case 'hand_brass':
        if (name === 'clock') { var c = TOWN.CT; flash('<g class="fx-fade"><g transform="rotate(130 ' + c.x + ' ' + c.cy + ')"><path d="M' + c.x + ' ' + (c.cy + 4) + 'V' + (c.cy - 24) + '" stroke="#c99a3e" stroke-width="2.4"/></g></g>', 1300); nudge(el); return; }
        if (name === 'drawer' && S.drawerOpen) { remInv(it); ok = true; }
        break;
      case 'swan':
        if (name === 'carousel') { S.swanOn = true; remInv('swan'); ok = true; }
        break;
      case 'ring':
        if (name === 'gate' && !S.ringOn) { S.ringOn = true; remInv('ring'); ok = true; }
        break;
      case 'letter':
        if (name === 'mailbox') {
          remInv('letter'); ok = true;
          if (i === 3) S.house4 = true;
          else { S.letterAt = i; }
        }
        break;
      case 'star':
        if (name === 'tmSlot') { S.starIn = true; remInv('star'); ok = true; }
        break;
      case 'ticket':
        if (name === 'lineMap' || STATION.placeAt(p)) { S.ticketOn = true; S.ticketRight = false; remInv('ticket'); ok = true; }
        break;
      case 'key':
        if (name === 'keyhole' && S.panelOpen) { S.keyIn = true; remInv('key'); ok = true; }
        break;
    }
    if (!ok) {
      // תגובה טבעית לניסיון לא מתאים
      if (name === 'take' || name === 'nbFlip' || name === 'switch' || name === 'ttWheel' || name === 'ttLever' || name === 'safeWheel' || name === 'lever' || name === 'release' || name === 'millTail' || name === 'crank' || name === 'atm' || name === 'ring' || name === 'mainKey' || name === 'letter' || name === 'star' || name === 'ticketTake' || name === 'ticketMap' || name === 'officeDoor' || name === 'gate' && it !== 'ring' || name === 'millDoor' || name === 'fairLever' || name === 'tmCrank' || name === 'go' || name === 'keyhole' && S.keyIn || name === 'mbLetter') { held = null; act(name, i, p, el); return; }
      if (it === 'flashlight') fx(p, 'flashlight');
      else if (name === 'fountain' || name === 'coin' || name === 'swan') fx(p, 'ripple');
      fx(p, it === 'flashlight' ? null : it);
      if (el) nudge(el);
      return;
    }
    render();
  }

  // ---------- מנגנונים ----------
  function fairLever(el) {
    spinEl('fairLeverArm', 0); var arm = $('fairLeverArm'); arm.style.transform = 'rotate(-40deg)'; setTimeout(function () { arm.style.transform = ''; }, 500);
    if (!S.swanOn) { nudge($('carousel')); return; }
    if (carSpin) return;
    carSpin = 1; var t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 4200); carPhase += .06 * Math.sin(k * Math.PI) + .004; drawCarousel();
      if (k < 1) requestAnimationFrame(step); else { carSpin = 0; if (!S.ringDown) { S.ringDown = true; render(); } }
    })(t0);
  }
  function ttLever(dir, el) {
    if (busy) return;
    var ok = false;
    if (dir === 'b') {
      if (!S.bridgeLoco) {
        if (S.tt < 5 && S.st[S.tt] && (S.tt !== 4 || S.gateOpen)) { S.bridgeLoco = S.st[S.tt]; S.st[S.tt] = null; ok = true; }
        else if (S.tt === 5 && S.outLoco) { S.bridgeLoco = S.outLoco; S.outLoco = null; ok = true; }
      }
    } else {
      if (S.bridgeLoco) {
        if (S.tt === 5 && !S.outLoco && !S.goldOut) {
          if (S.bridgeLoco === 'gold') { S.goldOut = true; S.trainAt = 'exit'; } else S.outLoco = S.bridgeLoco;
          S.bridgeLoco = null; ok = true;
        } else if (S.tt < 5 && !S.st[S.tt] && (S.tt !== 4 || S.gateOpen)) { S.st[S.tt] = S.bridgeLoco; S.bridgeLoco = null; ok = true; }
      }
    }
    var lv = $('ttLever'); if (lv) { lv.style.transformOrigin = '318px 1560px'; lv.style.transition = 'transform .3s'; lv.style.transform = 'rotate(' + (dir === 'b' ? -30 : 30) + 'deg)'; setTimeout(function () { lv.style.transform = ''; }, 400); }
    if (!ok) { nudge($('yardG')); return; }
    render();
  }
  function crank() {
    S.clock = (S.clock + 1) % 48; spinEl('crankArm', 90); checkClock(); render();
  }
  function checkClock() {
    if (S.handOn && S.clock === CLOCK_OK && !S.bellOpen) {
      S.bellOpen = true; render();
      $('bell').innerHTML = TOWN.bellArt(S, true);
    }
  }
  function turnMill() {
    S.mill = (S.mill + 1) % 8;
    if (S.mill === WEST) S.millDone = true;
    render();
    if (S.mill !== WEST) { var t0 = performance.now(); (function w(t) { var k = (t - t0) / 700; millWobble = Math.sin(k * 12) * .12 * (1 - k); drawMill(); if (k < 1) requestAnimationFrame(w); else { millWobble = 0; drawMill(); } })(t0); }
  }
  // הכנפיים מסתובבות כל עוד הטחנה פונה מערבה
  function loop() {
    var spin = S.mill === WEST || millBoost > 0;
    if (spin) { millPhase += millBoost > 0 ? .06 : .025; drawMill(); }
    if (millBoost > 0) millBoost--;
    if (carBoost > 0 && !carSpin) { carPhase += .05; carBoost--; drawCarousel(); }
    requestAnimationFrame(loop);
  }
  var millBoost = 0, carBoost = 0;
  function releaseCart(el) {
    if (cartPos || S.crateOpen) return nudge(el);
    var rl = $('relLever'); if (rl) { rl.style.transformOrigin = '881px 568px'; rl.style.transition = 'transform .2s'; rl.style.transform = 'rotate(-30deg)'; setTimeout(function () { rl.style.transform = ''; }, 500); }
    var R = MOUNT.route(S.lev), pts = A.sample(R.pts, 3), i = 0;
    S.cartAway = true;
    function fwd() {
      i += 1; cartPos = pts[Math.min(i, pts.length - 1)]; drawCart();
      if (i < pts.length - 1) return setTimeout(fwd, 22);
      if (R.end === 'box') { S.crateOpen = true; cartPos = null; render(); return; }
      if (R.end === 'water') flash('<g class="fx-pop"><ellipse cx="404" cy="490" rx="20" ry="8" fill="none" stroke="#a8d8e0" stroke-width="3"/></g>', 1000);
      if (R.end === 'bats') flash('<g class="fx-fade">' + [0, 1, 2].map(function (k) { return '<path d="M' + (150 + k * 16) + ' ' + (300 - k * 8) + 'q4 -5 8 0q4 -5 8 0q-4 2 -8 4q-4 -2 -8 -4z" fill="#1a1410"/>'; }).join('') + '</g>', 1200);
      setTimeout(back, 900);
    }
    function back() { i -= 2; cartPos = pts[Math.max(i, 0)]; drawCart(); if (i > 0) return setTimeout(back, 16); cartPos = null; S.cartAway = false; render(); }
    render(); fwd();
  }

  // ---------- השיגור ----------
  function go() {
    var b = $('goBtn'); if (b) { b.style.transformOrigin = 'center'; b.style.transformBox = 'fill-box'; b.style.transition = 'transform .15s'; b.style.transform = 'scale(.92)'; setTimeout(function () { b.style.transform = ''; }, 200); }
    if (!S.keyTurned || trainR) return;
    if (!S.goldOut) { flash('<g class="fx-fade">' + NORTH.smoke(520, 1380, .8) + '</g>', 1500); nudge($('yardG')); return; }
    var R = currentRoute(); trainR = R; trainD = S.trainAt === 'exit' ? 150 : 6;
    var broken = !S.bridgeFixed && !S.sw[0], stopAt = R.len;
    if (broken) { for (var k = 0; k < R.pts.length; k++) if (R.tags[k] === 's1a' && R.pts[k][1] > 1150 && R.pts[k][0] < L.GAP[1] + 24) { stopAt = R.cum[k]; break; } }
    var start = trainD, last = performance.now(), speed = 260, phase = 'go';
    fit(true);
    function step(t) {
      var dt = Math.min(.05, (t - last) / 1000); last = t;
      if (phase === 'go') {
        trainD += speed * dt;
        var h = TRACK.at(R, trainD);
        if (h.tag === 's1a' && h.y > 1150) S.bridgeLamps = S.bridgeFixed;
        if (h.tag === 's3a') millBoost = 120;
        if (h.tag === 's4a') carBoost = 160;
        if (trainD >= stopAt - (broken ? 0 : 0)) {
          if (broken) { phase = 'wait'; trainD = stopAt; flash('<g class="fx-pop"><text class="f-print" x="' + h.x + '" y="' + (h.y - 30) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">טוּט!</text></g>', 1200); setTimeout(function () { phase = 'back'; }, 1300); }
          else { phase = 'done'; }
        }
      } else if (phase === 'back') {
        trainD -= speed * .5 * dt;
        if (trainD <= start) { trainD = start; phase = 'abort'; }
      }
      drawTrain();
      if (phase === 'go' || phase === 'back' || phase === 'wait') return requestAnimationFrame(step);
      trainR = null;
      if (phase === 'done') {
        S.trainAt = 'station'; S.lastRoute = R.places;
        var right = R.places.join() === 'bridge,tunnel,windmill,fair';
        if (right) win();
      }
      render();
    }
    requestAnimationFrame(step);
  }
  function win() {
    S.won = true; S.bridgeLamps = true; millBoost = 400; carBoost = 400;
    var b = $('platBell'); if (b) b.classList.add('swing');
    setTimeout(function () { flyTo(1490, 1140, Math.max(fitScale() * 2.2, Math.min(vp.clientWidth / 520, vp.clientHeight / 360))); }, 2600);
  }

  // ---------- מצלמה ----------
  var cam = { x: 0, y: 0, s: .3 }, idleT = null;
  function fitScale() { return Math.min(vp.clientWidth / BW, vp.clientHeight / BH) * .97; }
  function minS() { return fitScale() * .85; }
  function maxS() { return Math.max(5, fitScale() * 16); }
  function clampCam() {
    var vw = vp.clientWidth, vh = vp.clientHeight, w = BW * cam.s, h = BH * cam.s, m = 80;
    if (w < vw) cam.x = (vw - w) / 2; else cam.x = Math.min(m, Math.max(vw - w - m, cam.x));
    if (h < vh) cam.y = (vh - h) / 2; else cam.y = Math.min(m, Math.max(vh - h - m, cam.y));
  }
  function applyCam(anim) {
    clampCam();
    world.style.transition = anim ? 'transform .55s cubic-bezier(.3,.7,.2,1)' : 'none';
    world.style.transform = 'translate(' + cam.x + 'px,' + cam.y + 'px) scale(' + cam.s + ')';
    world.style.willChange = 'transform';
    clearTimeout(idleT); idleT = setTimeout(function () { world.style.willChange = 'auto'; }, anim ? 700 : 220);
    mini();
  }
  function zoomAt(sx, sy, ns, anim) { ns = Math.max(minS(), Math.min(maxS(), ns)); var bx = (sx - cam.x) / cam.s, by = (sy - cam.y) / cam.s; cam.s = ns; cam.x = sx - bx * ns; cam.y = sy - by * ns; applyCam(anim); }
  function flyTo(bx, by, s) { cam.s = Math.max(minS(), Math.min(maxS(), s)); cam.x = vp.clientWidth / 2 - bx * cam.s; cam.y = vp.clientHeight / 2 - by * cam.s; applyCam(true); }
  function fit(anim) { flyTo(BW / 2, BH / 2, fitScale()); if (!anim) applyCam(false); }
  function toBoard(cx, cy) { var r = vp.getBoundingClientRect(); return { x: (cx - r.left - cam.x) / cam.s, y: (cy - r.top - cam.y) / cam.s }; }

  // ---------- קלט ----------
  var ptrs = {}, gest = null;
  vp.addEventListener('pointerdown', function (e) {
    if (e.button && e.button !== 0) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(ptrs);
    if (ids.length === 1) gest = { mode: 'tap', sx: e.clientX, sy: e.clientY, cx: cam.x, cy: cam.y, target: e.target };
    else if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; gest = { mode: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), s: cam.s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, cx: cam.x, cy: cam.y }; }
    try { vp.setPointerCapture(e.pointerId); } catch (er) { }
  });
  vp.addEventListener('pointermove', function (e) {
    if (held && e.pointerType === 'mouse') handEl.style.transform = 'translate(' + (e.clientX + 14) + 'px,' + (e.clientY + 10) + 'px)';
    if (!ptrs[e.pointerId]) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (!gest) return;
    if (gest.mode === 'pinch') {
      var ids = Object.keys(ptrs); if (ids.length < 2) return;
      var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = vp.getBoundingClientRect();
      var ns = Math.max(minS(), Math.min(maxS(), gest.s * d / gest.d)), mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      var bx = (gest.mx - r.left - gest.cx) / gest.s, by = (gest.my - r.top - gest.cy) / gest.s;
      cam.s = ns; cam.x = mx - bx * ns; cam.y = my - by * ns; applyCam(false); return;
    }
    var dx = e.clientX - gest.sx, dy = e.clientY - gest.sy;
    if (gest.mode === 'tap' && Math.hypot(dx, dy) > 7) gest.mode = 'pan';
    if (gest.mode === 'pan') { cam.x = gest.cx + dx; cam.y = gest.cy + dy; applyCam(false); }
  });
  function endPtr(e) {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId];
    if (!gest) return;
    if (gest.mode === 'pinch') { gest = Object.keys(ptrs).length ? { mode: 'none' } : null; return; }
    if (gest.mode === 'tap' && e.type === 'pointerup') tap(e.clientX, e.clientY, gest.target, false);
    gest = null;
  }
  vp.addEventListener('pointerup', endPtr);
  vp.addEventListener('pointercancel', endPtr);
  vp.addEventListener('wheel', function (e) { e.preventDefault(); var r = vp.getBoundingClientRect(), k = Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0018)); zoomAt(e.clientX - r.left, e.clientY - r.top, cam.s * k, false); }, { passive: false });
  function tap(cx, cy, target, fromTray) {
    var p = toBoard(cx, cy);
    if (p.x < 0 || p.y < 0 || p.x > BW || p.y > BH) return;
    var h = target && target.closest ? target.closest('.hot') : null;
    if (!fromTray && !held && cam.s < fitScale() * 1.35) { var r = vp.getBoundingClientRect(); zoomAt(cx - r.left, cy - r.top, Math.max(fitScale() * 3.2, Math.min(.8, fitScale() * 6)), true); return; }
    var name = h ? h.getAttribute('data-act') : null;
    var iv = h ? h.getAttribute('data-i') : null; if (iv !== null && /^-?\d+$/.test(iv)) iv = +iv;
    if (held) use(held, name, iv, p, h);
    else if (name) act(name, iv, p, h);
  }
  svg.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var h = e.target.closest('.hot'); if (!h) return;
    e.preventDefault();
    var r = h.getBoundingClientRect(), p = toBoard(r.left + r.width / 2, r.top + r.height / 2);
    var name = h.getAttribute('data-act'), iv = h.getAttribute('data-i'); if (iv !== null && /^-?\d+$/.test(iv)) iv = +iv;
    if (held) use(held, name, iv, p, h); else act(name, iv, p, h);
  });
  svg.addEventListener('focusin', function (e) {
    var h = e.target.closest && e.target.closest('.hot'); if (!h) return;
    var r = h.getBoundingClientRect(), v = vp.getBoundingClientRect();
    if (r.left < v.left || r.right > v.right || r.top < v.top || r.bottom > v.bottom || cam.s < fitScale() * 1.6) { var p = toBoard(r.left + r.width / 2, r.top + r.height / 2); flyTo(p.x, p.y, Math.max(cam.s, fitScale() * 3)); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,dialog')) return;
    var st = 80;
    if (e.key === '+' || e.key === '=') zoomAt(vp.clientWidth / 2, vp.clientHeight / 2, cam.s * 1.3, true);
    else if (e.key === '-') zoomAt(vp.clientWidth / 2, vp.clientHeight / 2, cam.s / 1.3, true);
    else if (e.key === 'Escape') { held = null; render(); }
    else if (!e.target.closest('.hot')) {
      if (e.key === 'ArrowLeft') { cam.x += st; applyCam(false); } else if (e.key === 'ArrowRight') { cam.x -= st; applyCam(false); }
      else if (e.key === 'ArrowUp') { cam.y += st; applyCam(false); } else if (e.key === 'ArrowDown') { cam.y -= st; applyCam(false); }
    }
  });
  // מגש: בחירה או גרירה
  var tdrag = null;
  trayEl.addEventListener('pointerdown', function (e) { var b = e.target.closest('.item'); if (!b) return; tdrag = { it: b.getAttribute('data-item'), sx: e.clientX, sy: e.clientY, moved: false }; try { trayEl.setPointerCapture(e.pointerId); } catch (er) { } });
  trayEl.addEventListener('pointermove', function (e) {
    if (!tdrag) return;
    if (!tdrag.moved && Math.hypot(e.clientX - tdrag.sx, e.clientY - tdrag.sy) > 10) { tdrag.moved = true; held = tdrag.it; renderTray(); document.body.classList.add('dragging'); }
    if (tdrag.moved) handEl.style.transform = 'translate(' + (e.clientX - 30) + 'px,' + (e.clientY - 30) + 'px)';
  });
  trayEl.addEventListener('pointerup', function (e) {
    if (!tdrag) return;
    var t = tdrag; tdrag = null; document.body.classList.remove('dragging');
    if (!t.moved) { setHeld(t.it); return; }
    var el = document.elementFromPoint(e.clientX, e.clientY);
    if (el && vp.contains(el)) tap(e.clientX, e.clientY, el, true); else render();
  });
  trayEl.addEventListener('pointercancel', function () { tdrag = null; document.body.classList.remove('dragging'); });
  // ---------- כפתורים ----------
  $('zin').onclick = function () { zoomAt(vp.clientWidth / 2, vp.clientHeight / 2, cam.s * 1.5, true); };
  $('zout').onclick = function () { zoomAt(vp.clientWidth / 2, vp.clientHeight / 2, cam.s / 1.5, true); };
  $('zfit').onclick = function () { fit(true); };
  $('fs').onclick = function () { try { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); } catch (e) { } };
  // ---------- מפה קטנה ----------
  var miniSvg = $('mini');
  miniSvg.innerHTML = '<rect x="0" y="0" width="3000" height="1590" fill="#5f8a32"/><path d="' + A.smooth([[20, 700], [450, 30], [1090, 140], [880, 560], [600, 702]], true) + '" fill="#8d8476"/><path d="' + A.smooth(LAKE.SHORE, true) + '" fill="#3f8a92"/><rect x="1480" y="40" width="800" height="200" fill="#c9a548"/><rect x="1000" y="800" width="900" height="380" fill="#9a9082"/><rect x="1060" y="1290" width="720" height="120" fill="#b0573c"/><rect x="0" y="1590" width="3000" height="410" fill="#6b4325"/>' +
    '<path d="' + A.poly(TRACK.SP.s1b.concat(TRACK.SP.s2b, TRACK.SP.s3b, TRACK.SP.mid34, TRACK.SP.s4b, TRACK.SP.back)) + '" stroke="#3a3026" stroke-width="16" fill="none"/>' +
    '<rect id="miniView" x="0" y="0" width="100" height="100" fill="none" stroke="#fff" stroke-width="30"/>';
  function mini() { var v = $('miniView'); if (!v) return; v.setAttribute('x', -cam.x / cam.s); v.setAttribute('y', -cam.y / cam.s); v.setAttribute('width', vp.clientWidth / cam.s); v.setAttribute('height', vp.clientHeight / cam.s); }
  miniSvg.addEventListener('click', function (e) { var r = miniSvg.getBoundingClientRect(); flyTo((e.clientX - r.left) / r.width * BW, (e.clientY - r.top) / r.height * BH, Math.max(cam.s, fitScale() * 2.5)); });

  // ---------- מצב מורה ----------
  var dlg = $('teacher');
  $('teacherBtn').onclick = function () { $('tcode').value = ''; $('tLock').hidden = false; $('tBody').hidden = true; dlg.showModal(); };
  $('tClose').onclick = function () { dlg.close(); };
  $('tForm').onsubmit = function (e) {
    e.preventDefault();
    if ($('tcode').value.trim() === GAME_CONFIG.TEACHER_CODE) { $('tLock').hidden = true; $('tBody').hidden = false; teacherList(); }
    else { var f = $('tcode'); f.value = ''; f.placeholder = 'קוד שגוי'; }
  };
  function teacherList() {
    var solved = PUZZLES.filter(function (p) { return S[p.done]; }).length;
    var o = '<p class="tsum">נפתרו ' + solved + ' מתוך ' + PUZZLES.length + ' חידות.</p><ol class="plist">';
    PUZZLES.forEach(function (p, k) {
      var ok = !!S[p.done];
      o += '<li class="' + (ok ? 'ok' : '') + '"><div class="ph"><span class="st" aria-label="' + (ok ? 'נפתרה' : 'עוד לא') + '">' + (ok ? '✓' : '○') + '</span><b>' + p.id + '</b> ' + p.name + ' <small>' + p.area + '</small></div><div class="pb">';
      for (var h = 0; h < 3; h++) o += '<button type="button" data-k="' + k + '" data-h="' + h + '">רמז ' + (h + 1) + '</button>';
      o += '<button type="button" class="sol" data-k="' + k + '" data-h="s">פתרון</button></div><div class="pt" id="pt' + k + '"></div></li>';
    });
    $('tList').innerHTML = o + '</ol>';
  }
  $('tList').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = +b.getAttribute('data-k'), h = b.getAttribute('data-h'), p = PUZZLES[k], box = $('pt' + k);
    if (h === 's') { if (b.getAttribute('data-c') !== '1') { b.setAttribute('data-c', '1'); b.textContent = 'להציג פתרון מלא?'; return; } box.textContent = p.sol; b.textContent = 'פתרון'; b.removeAttribute('data-c'); }
    else box.textContent = 'רמז ' + (+h + 1) + ': ' + p.hints[+h];
  });
  var resetBtn = $('tReset');
  resetBtn.onclick = function () {
    if (resetBtn.getAttribute('data-c') !== '1') { resetBtn.setAttribute('data-c', '1'); resetBtn.textContent = 'בטוחים? לחצו שוב כדי לאפס'; return; }
    resetBtn.removeAttribute('data-c'); resetBtn.textContent = 'איפוס המשחק';
    S = defaults(); S.intro = true; held = null; trainR = null; cartPos = null;
    render(); teacherList(); fit(true);
  };

  // ---------- התחלה ----------
  build();
  load();
  render();
  fit(false);
  requestAnimationFrame(loop);
  window.addEventListener('resize', function () { applyCam(false); });
  if (!S.intro) { S.intro = true; save(); setTimeout(function () { flyTo(200, 1745, Math.min(vp.clientWidth * .8 / 300, vp.clientHeight * .5 / 220, 3)); }, 1400); }
  window.__game = { S: function () { return S; }, render: render, act: act, use: use, setHeld: function (h) { held = h; render(); }, cam: cam, flyTo: flyTo, fit: fit, toBoard: toBoard, go: go, busy: function () { return !!trainR || !!cartPos || !!carSpin; } };
})();
