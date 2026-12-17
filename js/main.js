(function () {
  'use strict';
  var S = window.SITE, $ = function (id) { return document.getElementById(id); }, root = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tallQ = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');
  var W, H, DPR, tall;
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ss(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

  /* ---------- content ---------- */
  var c = S.contact;
  $('cWa').href = 'https://wa.me/' + c.whatsapp; $('cMail').href = 'mailto:' + c.email;
  $('cLi').href = c.linkedin; $('cGh').href = c.github; $('cWeb').href = c.website;
  document.querySelectorAll('.arrows').forEach(function (a) { a.innerHTML = '<i></i><i></i><i></i><i></i><i></i><i></i>'; });

  // The wordmark is SVG text measured to its real ink box, then stretched to fill its frame.
  function word(host, ink) {
    var x = document.createElement('canvas').getContext('2d'); x.font = '1000px Anton';
    var cap = x.measureText('H').actualBoundingBoxAscent, m0 = x.measureText(S.name), off = m0.actualBoundingBoxLeft, w = m0.actualBoundingBoxLeft + m0.actualBoundingBoxRight;
    var id = 'ink-' + host.id, s = '<svg viewBox="0 0 ' + w + ' ' + cap + '" preserveAspectRatio="none"><defs><pattern id="' + id + '" patternUnits="userSpaceOnUse" x="-40" y="-40" width="' + (w + 80) + '" height="' + (cap + 80) + '"><image href="' + ink + '" width="' + (w + 80) + '" height="' + (cap + 80) + '" preserveAspectRatio="none"/></pattern></defs>';
    S.name.split('').forEach(function (ch, i) { s += '<text style="--i:' + i + '" font-size="1000" x="' + (off + x.measureText(S.name.slice(0, i)).width) + '" y="' + cap + '" fill="url(#' + id + ')">' + ch + '</text>'; });
    host.innerHTML = s + '</svg>';
  }

  var cubes = S.tools.map(function (t, i) {
    var face = t.icon ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + window.ICONS[t.icon] + '"/></svg>' : '<b aria-hidden="true"' + (t.text.length > 3 ? ' class="long"' : '') + '>' + t.text + '</b>';
    var e = el('div', 'cube', '<i>' + face + '<span>' + t.name + '</span></i><i></i><i></i><i></i><i></i>');
    e.setAttribute('role', 'listitem'); e.style.setProperty('--k', t.s); e.style.setProperty('--c', t.color); $('cubes').appendChild(e);
    return { e: e, t: t, p: i * 1.7 };
  });
  var bits = [];
  for (var b = 0; b < 16; b++) {
    var be = el('div', 'bit', '<i></i><i></i><i></i><i></i>'), r = function (k) { var v = Math.sin(b * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); };
    be.setAttribute('aria-hidden', 'true'); be.style.setProperty('--s', (12 + r(1) * 26) + 'px'); $('cubes').appendChild(be);
    bits.push({ e: be, x: (r(2) - .5) * 2.1, y: (r(3) - .5) * 1.7, z: -200 + r(4) * 420, p: r(5) * 6 });
  }

  var roles = S.roles.map(function (q) {
    var e = el('div', 'role', '<p class="role__w"></p><p class="role__t">' + q.text + (q.stat ? '<b>' + q.stat + '</b>' : '') + '</p>');
    $('roles').appendChild(e); return { e: e, w: e.firstChild, q: q };
  });
  var A0 = S.alongside, trackFrom = S.years.map(function (y) { return y.year; }).indexOf(A0.from);
  $('track').innerHTML = '<b>' + A0.title + '</b><span>' + A0.text + '</span>';

  var years = S.years.map(function (y, i) {
    var e = el('button', 'yr', '<span class="yr__n">' + y.year + '</span><span class="yr__c"><b>' + y.title + '</b>' + y.lines.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</span>');
    e.type = 'button'; e.style.setProperty('--i', i); e.setAttribute('aria-pressed', 'false');
    e.onclick = function () { pick = i; pickY = scrollY; };
    e.onpointerenter = function (ev) { if (ev.pointerType === 'mouse' && !tall) { pick = i; pickY = scrollY; } };
    $('years').appendChild(e); return e;
  });
  var pick = -1, pickY = 0, hand = 0, lastYear = -1, nodes = [];

  var cols = Math.ceil(S.projects.length / 2), STEP = 27, RAD = 960;
  var screens = S.projects.map(function (p, i) {
    var col = i % cols, row = i < cols ? 0 : 1, ang = (col - (cols - 1) / 2) * STEP;
    var e = el('button', 'scr', '<img src="assets/work/' + p.img + '.webp" alt="" loading="lazy" draggable="false"><span>' + p.name + '<small>' + p.kind + '</small></span>');
    e.appendChild(el('em')); e.type = 'button'; e.style.transform = 'rotateY(' + (-ang) + 'deg) translate3d(0,' + (row ? 148 : -148) + 'px,' + (-RAD) + 'px) rotateX(' + (row ? 5 : -5) + 'deg)';
    e.onclick = function () { open(p, e); }; e.dataset.ang = ang; $('spin').appendChild(e);
    return { e: e, ang: ang, dim: e.lastChild };
  });
  var dlg = $('look');
  // the screen you pick grows into the pop-up, where the browser can do that
  function open(p, from) {
    if (still || !document.startViewTransition) return fill(p);
    var im = from.querySelector('img'); im.style.viewTransitionName = 'shot';
    document.startViewTransition(function () { im.style.viewTransitionName = ''; $('lookImg').style.viewTransitionName = 'shot'; fill(p); return $('lookImg').decode().catch(function () {}); })
      .finished.then(function () { $('lookImg').style.viewTransitionName = ''; });
  }
  function fill(p) {
    $('lookImg').src = 'assets/work/' + p.img + '.webp'; $('lookImg').alt = 'Screen from ' + p.name;
    $('lookK').textContent = p.kind; $('lookT').textContent = p.name; $('lookD').textContent = p.text;
    var a = $('lookA'); a.hidden = !p.link; if (p.link) { a.href = p.link; a.textContent = p.label; }
    dlg.showModal();
  }
  $('lookX').onclick = function () { dlg.close(); };
  dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };

  /* ---------- scenes ---------- */
  //            smoke     floor  embers  light    colour              light position
  var MIX = {
    hero:    { fog: .10, flr: 0,  emb: .5, lit: .34, r: .95, g: .10, b: .08, sx: 0,   sy: .05 },
    story:   { fog: .30, flr: 1,  emb: 1,  lit: .46, r: 1,   g: .09, b: .06, sx: 0,   sy: .02 },
    tools:   { fog: .12, flr: 1,  emb: .9, lit: .60, r: 1,   g: .13, b: .08, sx: 0,   sy: .02 },
    journey: { fog: .08, flr: 1,  emb: .5, lit: .48, r: 1,   g: .40, b: .16, sx: .1,  sy: .06 },
    work:    { fog: .07, flr: 1,  emb: .25,lit: .42, r: .88, g: .74, b: .66, sx: 0,   sy: -.04 },
    finale:  { fog: .75, flr: 0,  emb: .7, lit: .95, r: .95, g: .07, b: .05, sx: 0,   sy: .05 }
  };
  var mix = {}; for (var k in MIX.hero) mix[k] = k === 'lit' || k === 'fog' ? 0 : MIX.hero[k];
  var scenes = [].map.call(document.querySelectorAll('.scene'), function (e) { return { e: e, pin: e.querySelector('.pin'), id: e.dataset.scene, p: 0, o: 0 }; });
  // where each menu link should land: the moment the scene has settled
  var LAND = { home: 0, story: .2, tools: .4, journey: .1, work: .5, contact: 1 };
  var navA = [].slice.call(document.querySelectorAll('.hdr__nav a'));

  function range(s) { return s.h - H; }
  function go(id) { var s = scenes.filter(function (q) { return q.e.id === id; })[0]; scrollTo({ top: s.top + range(s) * LAND[id], behavior: 'auto' }); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); menu(false); go(a.getAttribute('href').slice(1)); history.replaceState(null, '', a.getAttribute('href'));
  });
  // keyboard users: focusing something in a scene brings that scene on
  scenes.forEach(function (s) {
    s.e.addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      if (s.o < .9) go(s.e.id);
      if (e.target.dataset.ang) scrollTo(0, s.top + range(s) * angP(+e.target.dataset.ang));
      var yi = years.indexOf(e.target); if (yi > -1) { pick = yi; pickY = s.top + range(s) * LAND.journey; }
    });
  });
  function menu(on) { root.classList.toggle('menu-open', on); $('menuBtn').setAttribute('aria-expanded', on); $('menuBtn').textContent = on ? 'Close' : 'Menu'; }
  $('menuBtn').onclick = function () { menu(!root.classList.contains('menu-open')); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  var moved = false, ptr = { x: 0, y: 0 }, par = { x: 0, y: 0 };
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !still) { moved = true; ptr.x = e.clientX / W * 2 - 1; ptr.y = e.clientY / H * 2 - 1; } }, { passive: true });

  function fitCanvas(cv) { cv.width = W * DPR; cv.height = H * DPR; var g = cv.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); return g; }
  var rib, clk;
  function size() {
    W = root.clientWidth; H = scenes[0].pin.offsetHeight; DPR = Math.min(devicePixelRatio || 1, 2); tall = tallQ.matches;
    AIR.size(); rib = fitCanvas($('ribbon')); clk = fitCanvas($('clock'));
    scenes.forEach(function (s) { s.top = s.e.offsetTop; s.h = s.e.offsetHeight; });
    // each role is a block of type: every line is stretched by size until it fills the same width
    var mx = document.createElement('canvas').getContext('2d'); mx.font = '100px Anton';
    roles.forEach(function (r) {
      var ln = tall ? r.q.lines.join(' ').split(' ') : r.q.lines, full = W * (tall ? .88 : .9), fs = ln.map(function (l) { return full / mx.measureText(l.toUpperCase()).width * 100; });
      var sum = fs.reduce(function (a, b) { return a + b; }, 0) * .93, k = Math.min(1, H * (tall ? .46 : .53) / sum);
      r.e.style.paddingTop = Math.max(84, H * .12) + (H * (tall ? .4 : .53) - sum * k) * .45 * (sum * k < H * .4 ? 1 : 0) + 'px';
      r.w.innerHTML = ln.map(function (l, i) { return '<span style="font-size:' + (fs[i] * k).toFixed(1) + 'px">' + l + '</span>'; }).join(' ');
      r.e.style.width = full * k + 'px'; r.e.style.marginLeft = (tall ? -full * k / 2 : -full / 2) + 'px';
    });
    // timeline: points on one big circle, so the years hang from a real arc
    var n = years.length, R = Math.max(W, H) * 1.3, cx = W * .74, cy = H * .37 - R;
    nodes = years.map(function (e, i) {
      var x = tall ? 0 : lerp(W * .235, W * .895, i / (n - 1)), y = cy + Math.sqrt(R * R - (x - cx) * (x - cx));
      if (tall) { x = W * .5; y = H * .33; } else e.style.transform = 'translate(' + x + 'px,' + (y + 20) + 'px) translateX(-50%)';
      return { x: x, y: y };
    });
    if (tall) years.forEach(function (e) { e.style.transform = ''; });
    $('track').style.top = tall ? '' : Math.max(H * .67, Math.max.apply(0, years.map(function (e, i) { return i < trackFrom ? 0 : nodes[i].y + 20 + e.offsetHeight; })) + 22) + 'px';
    nodes.arc = { R: R, cx: cx, cy: cy };
  }

  var draw = {
    hero: function (p, t) {
      // leaving: the camera pushes past Prasanth and through the name
      var q = still ? 0 : p * p;
      $('heroWord').style.transform = 'translate3d(' + par.x * -10 + 'px,' + par.y * -6 + 'px,0) scale(' + (1 + q * 2.6) + ')'; $('heroWord').style.opacity = 1 - ss(.45, .9, p);
      $('heroMan').style.transform = 'translate3d(' + par.x * 16 + 'px,' + (par.y * 6 + q * H * .5) + 'px,0) scale(' + (1 + q * .9) + ')'; $('heroMan').style.opacity = still ? 1 : 1 - ss(.35, .75, p);
      $('heroBits').style.opacity = 1 - ss(.12, .42, p);
      // a lamp that lights only the ink: it follows the mouse, and drifts by itself otherwise
      var lx = moved ? par.x : Math.sin(t * .55) * .8, ly = moved ? par.y : Math.sin(t * .8) * .25 - .1;
      $('lamp').style.transform = 'translate3d(' + lx * W * .5 + 'px,' + ly * H * .5 + 'px,0)'; $('lamp').style.opacity = still ? 0 : ss(1.8, 3, t) * (1 - ss(.1, .4, p));
    },
    story: function (p) {
      var n = roles.length, c = lerp(-.75, n - .5, p); c -= Math.sin(c * 6.2832) / 6.2832 * .85;      // slows down at every role
      roles.forEach(function (r, i) {
        var d = i - c, o = d > 0 ? 1 - ss(.16, .7, d) : 1 - ss(.1, .42, -d);
        r.e.style.visibility = o > .001 ? 'visible' : 'hidden'; if (o <= .001) return;
        r.e.style.opacity = o;
        r.e.style.transform = still ? 'none' : 'translate3d(' + par.x * -18 * (1 + d) + 'px,' + par.y * -10 * (1 + d) + 'px,' + -d * 1700 + 'px) rotateY(' + par.x * 2.5 + 'deg)';
      });
      $('storyMan').style.transform = 'translate3d(' + par.x * 12 + 'px,' + (still ? 0 : Math.sin(c * 12.566) * 2.5) + 'px,0)';
    },
    tools: function (p, t, dt) {
      var inn = ss(0, .22, p), sp = tall ? .42 : .47, vs = tall ? .37 : .5, k = tall ? clamp(W / 520, .72, 1) : 1, dolly = lerp(-220, 70, p), yaw = still ? 0 : lerp(.3, -.3, p), cs = Math.cos(yaw), sn = Math.sin(yaw);
      cubes.forEach(function (q) {
        var T = q.t, e = 1 - inn, f = still ? 0 : t; q.h = lerp(q.h || 0, q.e.matches(':hover') ? 1 : 0, 1 - Math.exp(-dt * 8));
        var x = T.x * W * sp * (1 + e * .9) , y = (tall && T.my || T.y) * H * vs * (1 + e * .5) + Math.sin(f * .7 + q.p) * 9, z = T.z + dolly - e * 900, x0 = x;
        x = x0 * cs + T.z * sn; z += -x0 * sn + q.h * 110;                    // the whole set turns as you scroll
        q.e.style.transform = 'translate3d(' + (x - par.x * (T.z + 260) * .10) + 'px,' + (y - par.y * (T.z + 260) * .06) + 'px,' + z + 'px) rotateY(' + (T.x * -32 + Math.sin(f * .5 + q.p) * 9 + par.x * 12 + e * 160 - yaw * 40) + 'deg) rotateX(' + (T.y * 22 + Math.cos(f * .43 + q.p) * 7 - par.y * 10) + 'deg) rotateZ(' + (T.x * 7) + 'deg) scale3d(' + k + ',' + k + ',' + k + ')';
        q.e.style.opacity = ss(.1, .6, inn);
      });
      bits.forEach(function (q) {
        var f = still ? 0 : t;
        q.e.style.transform = 'translate3d(' + (q.x * W * .48 - par.x * 30) + 'px,' + (q.y * H * .48 + Math.sin(f * .6 + q.p) * 16) + 'px,' + (q.z + dolly) + 'px) rotateX(' + (f * 14 + q.p * 60) + 'deg) rotateY(' + (f * 18 + q.p * 40) + 'deg)';
        q.e.style.opacity = inn * .9;
      });
      $('toolsMan').style.transform = 'translateX(' + par.x * 10 + 'px) scale(' + lerp(1.12, 1, inn) + ')';
      // a light-painted trail: where a moving point has been over the last few seconds
      rib.clearRect(0, 0, W, H); rib.globalCompositeOperation = 'lighter'; rib.lineCap = 'round';
      var N = 90, px, py, tt = (still ? 6 : t) * .55;
      for (var i = 0; i <= N; i++) {
        var a = tt - (N - i) * .055, x = W / 2 + Math.cos(a) * W * (.36 + .08 * Math.sin(a * .37)) - par.x * 14, y = H * .46 + Math.sin(a * 1.31 + .6) * H * .2 + Math.sin(a * .5) * H * .08, k = i / N;
        if (i) {
          rib.beginPath(); rib.moveTo(px, py); rib.lineTo(x, y);
          rib.strokeStyle = 'rgba(255,30,18,' + k * k * .10 * inn + ')'; rib.lineWidth = 16 * k + 3; rib.stroke();
          rib.strokeStyle = 'rgba(255,' + Math.round(40 + k * k * k * 190) + ',' + Math.round(26 + k * k * k * 170) + ',' + k * k * .9 * inn + ')'; rib.lineWidth = .6 + 2 * k; rib.stroke();
        }
        px = x; py = y;
      }
    },
    journey: function (p, t, dt) {
      var n = years.length, u = ss(0, .08, p), want = clamp((p - .1) / .78, 0, 1) * (n - 1);
      if (pick > -1 && Math.abs(scrollY - pickY) > 60) pick = -1;
      if (pick > -1) want = pick;
      hand = still ? want : lerp(hand, want, 1 - Math.exp(-dt * 5));
      var act = Math.round(want);
      $('track').classList.toggle('on', act >= trackFrom && u > .5);
      if (act !== lastYear) { lastYear = act; years.forEach(function (e, i) { e.setAttribute('aria-pressed', i === act); }); }
      years.forEach(function (e, i) { e.style.opacity = tall ? 1 : ss(i * .012, .05 + i * .012, p); });
      $('journeyMan').style.transform = 'translateX(' + par.x * 12 + 'px)';

      var g = clk, A = nodes.arc, pv = tall ? { x: W * .70, y: H * .185 } : { x: W * .70, y: H * .085 }, dial = tall ? Math.min(W * .36, H * .155) : H * .285;
      g.clearRect(0, 0, W, H); g.save(); g.globalAlpha = u; g.lineCap = 'butt';
      // dial
      [[dial, 2.2, .85], [dial * .955, .8, .35], [dial * .66, .7, .22]].forEach(function (q) { g.beginPath(); g.arc(pv.x, pv.y, q[0], 0, 7); g.lineWidth = q[1]; g.strokeStyle = 'rgba(236,160,96,' + q[2] + ')'; g.stroke(); });
      for (var m = 0; m < 60; m++) {
        var an = m / 60 * 6.2832 + (still ? 0 : t * .01), big = m % 5 === 0, r0 = dial * (big ? .84 : .9), r1 = dial * .94;
        g.beginPath(); g.moveTo(pv.x + Math.cos(an) * r0, pv.y + Math.sin(an) * r0); g.lineTo(pv.x + Math.cos(an) * r1, pv.y + Math.sin(an) * r1); g.lineWidth = big ? 2.4 : .9; g.strokeStyle = 'rgba(246,190,136,' + (big ? .8 : .4) + ')'; g.stroke();
      }
      var i0 = Math.floor(hand), i1 = Math.min(n - 1, i0 + 1), tx, ty;
      if (tall) { var aa = lerp(2.5, .75, hand / (n - 1)); tx = pv.x + Math.cos(aa) * dial * .93; ty = pv.y + Math.sin(aa) * dial * .93; }
      else {
        tx = lerp(nodes[i0].x, nodes[i1].x, hand - i0); ty = A.cy + Math.sqrt(A.R * A.R - (tx - A.cx) * (tx - A.cx));
        g.beginPath(); g.arc(A.cx, A.cy, A.R, 0, 7); g.lineWidth = 7; g.strokeStyle = 'rgba(255,90,40,.12)'; g.stroke(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(248,176,112,.9)'; g.stroke();
      }
      // beam from the pivot onto the year
      var dx = tx - pv.x, dy = ty - pv.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, reach = tall ? 1 : 1.0 + H * .42 / L, half = (tall ? 26 : 78) * reach;
      var ex = pv.x + dx * reach, ey = pv.y + dy * reach, gr = g.createLinearGradient(pv.x, pv.y, ex, ey);
      gr.addColorStop(0, 'rgba(255,60,36,.55)'); gr.addColorStop(1 / reach, 'rgba(255,36,22,.30)'); gr.addColorStop(1, 'rgba(255,20,14,0)');
      g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.beginPath(); g.moveTo(pv.x, pv.y); g.lineTo(ex + nx * half, ey + ny * half); g.lineTo(ex - nx * half, ey - ny * half); g.fill();
      g.globalCompositeOperation = 'source-over';
      function handle(ax, ay, len, wd, col) {
        var l = Math.hypot(ax, ay); ax /= l; ay /= l; g.fillStyle = col; g.beginPath(); g.moveTo(pv.x - ax * len * .12 - ay * wd * .5, pv.y - ay * len * .12 + ax * wd * .5); g.lineTo(pv.x - ax * len * .12 + ay * wd * .5, pv.y - ay * len * .12 - ax * wd * .5); g.lineTo(pv.x + ax * len * .3 + ay * wd, pv.y + ay * len * .3 - ax * wd); g.lineTo(pv.x + ax * len, pv.y + ay * len); g.lineTo(pv.x + ax * len * .3 - ay * wd, pv.y + ay * len * .3 + ax * wd); g.fill();
      }
      var ha = Math.atan2(dy, dx) * .35 - 2.4; handle(Math.cos(ha), Math.sin(ha), dial * .6, 5, '#c98d58');
      handle(dx, dy, tall ? dial * .93 : L, 4.5, '#ffe2c4');
      g.beginPath(); g.arc(pv.x, pv.y, 11, 0, 7); g.fillStyle = '#f0c193'; g.fill(); g.beginPath(); g.arc(pv.x, pv.y, 4, 0, 7); g.fillStyle = '#2a120a'; g.fill();
      if (!tall) nodes.forEach(function (q, i) {
        var near = Math.max(0, 1 - Math.abs(hand - i)), rr = 5 + near * 4, gl = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, 18 + near * 40);
        gl.addColorStop(0, 'rgba(255,' + Math.round(150 - near * 90) + ',60,.8)'); gl.addColorStop(1, 'rgba(255,50,20,0)'); g.fillStyle = gl; g.fillRect(q.x - 60, q.y - 60, 120, 120);
        g.beginPath(); g.arc(q.x, q.y, rr, 0, 7); g.fillStyle = near > .5 ? '#fff0e6' : '#ffc08a'; g.fill();
      });
      g.restore();
    },
    work: function (p) {
      var e = 1 - ss(0, .16, p), fit = tall ? clamp(W / 560, .62, 1) : clamp(Math.min(W / 1440, H / 870), .5, 1.6);
      var yaw = ang(p) + par.x * -3;
      $('spin').style.transform = 'scale(' + fit + ') translate3d(0,' + e * 320 + 'px,' + ((tall ? 600 : 560) - e * 900) + 'px) rotateX(' + (par.y * 1.5 + e * -24) + 'deg) rotateY(' + yaw + 'deg)';
      // whatever faces you is lit; the rest of the wall falls into shadow
      screens.forEach(function (q) { q.dim.style.opacity = clamp((Math.abs(q.ang - yaw) - 8) / 42, 0, .5); });
      $('workMan').style.transform = 'translateX(' + par.x * 14 + 'px)';
    },
    finale: function (p) {
      var a = ss(0, .25, p), f = ss(.45, .85, p);
      $('finWord').style.transform = 'translate3d(' + par.x * -12 + 'px,0,0) scale(' + lerp(1.18, 1, a) + ')';
      $('finMan').style.transform = 'translate3d(' + par.x * 16 + 'px,' + (1 - a) * H * .16 + 'px,0)';
      $('stage1').style.transform = 'translateX(' + f * W * .18 + 'px)'; $('stage1').style.opacity = 1;
      var cut = lerp(-32, 132, f);
      $('frame2').style.visibility = f > 0 ? 'visible' : 'hidden'; $('frame2').style.clipPath = f > .999 ? 'none' : 'polygon(0 0,' + (cut + 30) + '% 0,' + (cut - 30) + '% 100%,0 100%)';
      $('carShot').style.transform = 'scale(' + (still ? 1 : lerp(1.16, 1, ss(.45, 1, p))) + ')';
      root.classList.toggle('wipe', f > .02); root.classList.toggle('on-light', f > .4); root.classList.toggle('said', f > .8);
    }
  };
  // the wall turns with scroll; on phones it turns far enough to bring every column past the centre
  function span() { return tall ? (cols - 1) / 2 * STEP : 15 + (cols - 5) * STEP / 2; }
  function ang(p) { return lerp(-span(), span(), clamp((p - .16) / .72, 0, 1)); }
  function angP(a) { return .16 + .72 * clamp((a + span()) / (2 * span()), 0, 1); }

  var sy = 0, last = 0, t0 = 0, cur = '';
  function frame(ms) {
    var dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; var t = (ms - t0) / 1000;
    var d = scrollY - sy; sy = still || Math.abs(d) > H * 1.5 ? scrollY : sy + d * (1 - Math.exp(-dt * 11));
    var pk = 1 - Math.exp(-dt * 4); par.x = lerp(par.x, ptr.x, pk); par.y = lerp(par.y, ptr.y, pk);
    var best = scenes[0];
    scenes.forEach(function (s, i) {
      s.p = clamp((sy - s.top) / range(s), 0, 1);
      var started = sy >= s.top - 1;
      s.o = (i === 0 ? 1 : started ? ss(0, .05, s.p) : 0) * (i === scenes.length - 1 ? 1 : 1 - ss(.93, 1, s.p));
      s.pin.style.opacity = s.o; s.e.classList.toggle('live', s.o > .5);
      if (started) best = s;
      if (s.o > 0) draw[s.id](s.p, t, dt);
    });
    if (best.id !== 'finale') root.classList.remove('wipe', 'on-light', 'said');
    if (best.id !== cur) { cur = best.id; navA.forEach(function (a) { if (a.hash === '#' + best.e.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
    var M = MIX[best.id], mk = still ? 1 : 1 - Math.exp(-dt * 2.4); for (var k in M) mix[k] = lerp(mix[k], M[k], mk);
    if (!still || d) AIR.draw(still ? 8 : t + 8, mix, par);
    else if (ms - t0 < 1500) AIR.draw(8, mix, par);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', size);
  Promise.race([Promise.all([document.fonts.load('100px Anton'), $('heroMan').decode().catch(function () {})]), new Promise(function (r) { setTimeout(r, 4000); })]).then(function () {
    word($('heroWord'), 'assets/img/ink-red.webp'); word($('finWord'), 'assets/img/ink-pale.webp'); size();
    if (LAND[location.hash.slice(1)]) go(location.hash.slice(1));
    sy = scrollY; root.classList.add('go');
    requestAnimationFrame(function (ms) { t0 = last = ms; frame(ms); });
  });
})();
