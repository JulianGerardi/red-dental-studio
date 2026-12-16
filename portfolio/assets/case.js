/* Case studies (cs): motion that follows the scroll.
   site.js already runs the language, counters ([data-count]), the word light-up ([data-words]) and the videos.
   Here: titles that arrive word by word, reveals, the horizontal journey, the three-line statement,
   panels that open, a little depth ([data-speed]) and the chapter pill. */
(function () {
  var main = document.querySelector('main.cs');
  if (!main) return;
  var root = document.documentElement;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = function () { return window.innerWidth < 900; };
  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var dpr = window.devicePixelRatio || 1;
  var snap = function (v) { return Math.round(v * dpr) / dpr; };
  var lang = function () { return root.getAttribute('data-lang') === 'es' ? 'es' : 'en'; };

  /* ---------- titles: one span per word (counted again inside each language) ---------- */
  function split(el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', i++);
            s.textContent = part;
            frag.appendChild(s);
          });
          ch.parentNode.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) {
          if (ch.hasAttribute('lang')) i = 0;
          walk(ch);
        }
      });
    })(el);
  }
  main.querySelectorAll('[data-cs-words]').forEach(split);

  /* ---------- reveals ---------- */
  var ins = main.querySelectorAll('[data-cs-in], [data-cs-words], .cs-versions, .cs-note');
  if (reduced || !('IntersectionObserver' in window)) {
    ins.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    ins.forEach(function (el) { if (!el.closest('.cs-hero') || el.closest('.cs-stats, .cs-meta')) io.observe(el); });
  }

  /* ---------- hero: opens once its first screen is ready ---------- */
  var hero = main.querySelector('.cs-hero');
  if (hero) {
    var done = false;
    var open = function () {
      if (done) return; done = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        hero.classList.add('is-ready');
        hero.querySelectorAll('[data-cs-words]').forEach(function (el) { el.classList.add('is-in'); });
      }); });
    };
    var first = hero.querySelector('img');
    if (reduced || !first) open();
    else {
      if (first.complete) open();
      else { first.addEventListener('load', open); first.addEventListener('error', open); }
      setTimeout(open, 1200);
    }
  }

  /* ---------- the journey: vertical scroll moves the row sideways, the line draws itself ---------- */
  var J = main.querySelector('[data-cs="journey"]');
  var jPin = J && J.querySelector('.cs-journey__pin');
  var jTrack = J && J.querySelector('.cs-journey__track');
  function journeyLayout() {
    if (!J) return;
    var off = reduced || narrow();
    J.classList.toggle('is-static', off);
    if (off) { J.style.height = ''; jTrack.style.transform = ''; J._dist = 0; return; }
    jTrack.style.transform = '';
    J._dist = Math.max(0, jTrack.scrollWidth - jPin.clientWidth);
    J.style.height = Math.round(jPin.offsetHeight + J._dist * 0.9) + 'px';
    J._top = parseFloat(getComputedStyle(jPin).top) || 0;
    // the line: through the middle of every card, as smooth curves
    var svg = jTrack.querySelector('.cs-journey__line');
    var W = jTrack.scrollWidth, H = jTrack.offsetHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var pts = Array.prototype.map.call(jTrack.querySelectorAll('.cs-jcard'), function (c) {
      return [c.offsetLeft + c.offsetWidth / 2, c.offsetTop + c.offsetHeight / 2];
    });
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var k = 1; k < pts.length; k++) {
      var a = pts[k - 1], b = pts[k], mx = (a[0] + b[0]) / 2;
      d += ' C' + mx + ' ' + a[1] + ' ' + mx + ' ' + b[1] + ' ' + b[0] + ' ' + b[1];
    }
    svg.querySelectorAll('path').forEach(function (p) { p.setAttribute('d', d); });
    svg.querySelector('.cs-journey__draw').setAttribute('pathLength', '1');
    J._w = W; J._x0 = pts[0][0]; J._x1 = pts[pts.length - 1][0];
  }
  function journeyTick(vh) {
    if (!J || !J._dist) return;
    var r = J.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) return;
    var span = J.offsetHeight - jPin.offsetHeight;
    var p = span > 0 ? clamp01((J._top - r.top) / span) : 0;
    var x = p * J._dist;
    jTrack.style.transform = 'translate3d(' + snap(-x) + 'px,0,0)';
    var tip = x + jPin.clientWidth * 0.62;
    J.style.setProperty('--draw', clamp01((tip - J._x0) / (J._x1 - J._x0)).toFixed(4));
  }

  /* ---------- the statement: three steps along its height ---------- */
  var S = Array.prototype.slice.call(main.querySelectorAll('[data-cs="say"]'));
  S.forEach(function (s) { if (reduced) s.classList.add('is-static'); });
  function sayTick(vh) {
    if (reduced) return;
    S.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = clamp01(-r.top / Math.max(1, s.offsetHeight - vh));
      var step = p < 0.3 ? 0 : p < 0.64 ? 1 : 2;
      if (s._step !== step) { s._step = step; s.setAttribute('data-step', step); }
    });
  }

  /* ---------- panels that open as they arrive ---------- */
  var E = Array.prototype.slice.call(main.querySelectorAll('[data-cs="expand"]'));
  function expandTick(vh) {
    E.forEach(function (el) {
      if (reduced) { el.style.setProperty('--e', 1); return; }
      var r = el.getBoundingClientRect();
      if (r.top > vh * 1.2 || r.bottom < -vh * 0.2) return;
      var e = easeOut(clamp01((vh - r.top) / (vh * 0.75))).toFixed(3);
      if (el._e !== e) { el._e = e; el.style.setProperty('--e', e); }
    });
  }

  /* ---------- depth: [data-speed] moves with the centre of its box (positive = closer) ---------- */
  var depth = reduced ? [] : Array.prototype.slice.call(main.querySelectorAll('[data-speed]'));
  function depthTick(vh) {
    var k = narrow() ? 0.5 : 1;
    depth.forEach(function (el) {
      var box = el._box || (el._box = el.closest('.cs-panel, [data-cs]') || el.parentElement);
      var r = box.getBoundingClientRect();
      if (r.bottom < -vh * 0.3 || r.top > vh * 1.3) return;
      var c = (r.top + r.height / 2 - vh / 2) / vh;
      var v = snap(c * parseFloat(el.getAttribute('data-speed')) * vh * k);
      if (el._v !== v) { el._v = v; el.style.translate = '0 ' + v + 'px'; }
    });
  }


  /* ---------- the fan: phones open as their panel arrives ---------- */
  var F = Array.prototype.slice.call(main.querySelectorAll('[data-cs="fan"]'));
  function fanTick(vh) {
    F.forEach(function (el) {
      if (reduced) { el.style.setProperty('--e', 1); return; }
      var r = el.getBoundingClientRect();
      if (r.top > vh * 1.2 || r.bottom < -vh * 0.2) return;
      var e = easeOut(clamp01((vh * 0.92 - r.top) / (vh * 0.62))).toFixed(3);
      if (el._e !== e) { el._e = e; el.style.setProperty('--e', e); }
    });
  }

  /* ---------- scrub: long pages scroll inside their windows while the section is pinned ---------- */
  var SC = Array.prototype.slice.call(main.querySelectorAll('[data-cs="scrub"]'));
  SC.forEach(function (s) { if (reduced) s.classList.add('is-static'); });
  function scrubTick(vh) {
    if (reduced) return;
    SC.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
      var pin = s._pin || (s._pin = s.querySelector('.cs-scrub__pin'));
      if (s._top == null) s._top = parseFloat(getComputedStyle(pin).top) || 0;
      var span = s.offsetHeight - pin.offsetHeight;
      var p = span > 0 ? clamp01((s._top - r.top) / span) : 0;
      p = clamp01((p - 0.08) / 0.84);
      var t = p.toFixed(4);
      if (s._p !== t) { s._p = t; s.style.setProperty('--p', t); }
    });
  }

  /* ---------- steps: the section stays pinned and the scroll walks through its steps
     (tabs swap the screen; a flow adds its pieces). A click on a step scrolls to it. ---------- */
  var ST = Array.prototype.slice.call(main.querySelectorAll('[data-cs="steps"]'));
  ST.forEach(function (st) {
    var pin = st.querySelector('.cs-steps__pin');
    var btns = Array.prototype.slice.call(st.querySelectorAll('.cs-tab'));
    var scr = Array.prototype.slice.call(st.querySelectorAll('.cs-tabs__screen'));
    var marks = Array.prototype.slice.call(st.querySelectorAll('[data-at]'));
    var n = btns.length, cur = -1, seen = false, staticMode = reduced;
    if (staticMode) st.classList.add('is-static');
    scr.forEach(function (s) { var v = s.querySelector('video'); if (v && reduced) v.controls = true; });
    function videos() {
      scr.forEach(function (s, i) {
        var v = s.querySelector('video');
        if (!v || reduced) return;
        v.muted = true;
        if (i === cur && seen) { if (v.paused) { try { v.currentTime = 0; } catch (e) {} var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } }
        else if (!v.paused) v.pause();
      });
    }
    function set(i) {
      if (i === cur) return;
      cur = i;
      btns.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
      scr.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      marks.forEach(function (m) { var at = +m.getAttribute('data-at'); m.classList.toggle('is-set', at <= i); m.classList.toggle('is-cur', at === i); });
      st.setAttribute('data-step', i);
      videos();
    }
    function span() { return st.offsetHeight - pin.offsetHeight; }
    function pinTop() { return st._top != null ? st._top : (st._top = parseFloat(getComputedStyle(pin).top) || 0); }
    set(0);
    st._tick = function (vh) {
      var r = st.getBoundingClientRect();
      var on = r.top < vh && r.bottom > 0;
      if (on !== seen) { seen = on; videos(); }
      if (staticMode || !on) return;
      var sp = span();
      var p = sp > 0 ? clamp01((pinTop() - r.top) / sp) : 0;
      var f = p * n, i = Math.min(n - 1, Math.floor(f));
      set(i);
      var q = (i === n - 1 && p >= 1) ? 1 : clamp01(f - i);
      st.style.setProperty('--sp', q.toFixed(3));
    };
    function go(k) {
      if (staticMode) { set(k); return; }
      var y = window.scrollY + st.getBoundingClientRect().top - pinTop() + (k + 0.5) / n * span();
      if (window.__jgLenis) window.__jgLenis.scrollTo(y, { duration: 1.1 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }
    btns.forEach(function (b, k) {
      b.tabIndex = k === 0 ? 0 : -1;
      b.addEventListener('click', function () { go(k); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var k2 = Math.max(0, Math.min(n - 1, cur + d));
        go(k2); btns[k2].focus();
      });
    });
  });
  function stepsTick(vh) { ST.forEach(function (st) { st._tick(vh); }); }

  /* ---------- chapter pill ---------- */
  var pill = document.querySelector('.cs-chapters');
  var chapters = Array.prototype.slice.call(main.querySelectorAll('[data-chapter-en]'));
  var nextSec = main.querySelector('.cs-next');
  function pillTick(vh) {
    if (!pill || !chapters.length) return;
    var cur = -1;
    chapters.forEach(function (c, i) { if (c.getBoundingClientRect().top < vh * 0.5) cur = i; });
    var last = chapters[chapters.length - 1];
    var show = cur >= 0 && hero.getBoundingClientRect().bottom < 0 && last.getBoundingClientRect().bottom > vh * 0.55;
    if (pill.hidden === show) pill.hidden = !show;
    if (cur < 0) return;
    var c = chapters[cur];
    if (pill._cur !== cur || pill._lang !== lang()) {
      pill._cur = cur; pill._lang = lang();
      pill.querySelector('.cs-chapters__n').textContent = (c.querySelector('.cs-label span') || {}).textContent || String(cur + 1);
      pill.querySelector('.cs-chapters__t').textContent = c.getAttribute('data-chapter-' + lang());
    }
    var r = c.getBoundingClientRect();
    var endEl = chapters[cur + 1] || nextSec;
    var end = endEl ? endEl.getBoundingClientRect().top : r.bottom;
    var q = clamp01((vh * 0.5 - r.top) / Math.max(1, end - r.top));
    pill.style.setProperty('--cp', q.toFixed(3));
  }
  document.addEventListener('jg:lang', function () { if (pill) pill._lang = null; tick(); });

  /* ---------- loop ---------- */
  var queued = false;
  function tick() {
    queued = false;
    var vh = window.innerHeight;
    journeyTick(vh); sayTick(vh); expandTick(vh); fanTick(vh); scrubTick(vh); stepsTick(vh); depthTick(vh); pillTick(vh);
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  var rw = 0;
  function onResize() { clearTimeout(rw); rw = setTimeout(function () { dpr = window.devicePixelRatio || 1; ST.forEach(function (st) { st._top = null; }); journeyLayout(); tick(); }, 120); }
  journeyLayout(); tick();
  /* content behind the NDA gate appears later: measure again when it does */
  if ('MutationObserver' in window) {
    new MutationObserver(function () { journeyLayout(); tick(); }).observe(main, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('load', function () { journeyLayout(); tick(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { journeyLayout(); tick(); });
})();
