/* ==========================================================================
   script.js — behaviour. Content lives in data.js.
   Sections: helpers · cursor · header · reveal · counters · typewriter
             hackathon · projects · modal · chat demo
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Asset version from this script's own URL (set in index.html), so files
     loaded later, like the GeoAI demo, are fetched fresh after a deploy. */
  var assetVersion = (function () {
    var m = document.currentScript && /[?&]v=([^&]+)/.exec(document.currentScript.src);
    return m ? '?v=' + m[1] : '';
  }());

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer  = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---- helpers --------------------------------------------------------- */

  /* Escapes anything that came from a person typing into the page. */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Renders a string from data.js. Anything written as "EDIT: …" comes back
     wrapped in a visible placeholder marker so it cannot ship unnoticed. */
  function txt(s) {
    if (s == null) return '';
    s = String(s);
    var m = s.match(/^\s*EDIT:\s*(.*)$/s);
    if (m) return '<mark class="todo">' + esc(m[1]) + '</mark>';
    return s;
  }

  /* True when a field is still a placeholder — used to hide empty rows. */
  function isTodo(s) { return typeof s === 'string' && /^\s*EDIT:/.test(s); }

  /* Minimal markdown for chat answers: paragraphs, **bold**, bullet lines. */
  function md(s) {
    return String(s).split('\n\n').map(function (para) {
      var lines = para.split('\n').map(function (line) {
        var safe = esc(line).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        return /^\s*[•\d]/.test(line) ? '<span class="li">' + safe + '</span>' : safe;
      });
      return '<p>' + lines.join('<br>') + '</p>';
    }).join('');
  }

  /* A row of official organisation marks. Each is linked to that
     organisation's own site and carries its name as alt text. */
  /* Intrinsic sizes of the bundled marks. With width/height attributes the
     browser reserves each logo's box before the (lazy) image arrives, so the
     row does not re-flow as they load. */
  var LOGO_SIZE = {
    'absher-conference.png': [183, 96], 'absher-tuwaiq.jpeg': [96, 96], 'elm.png': [244, 96],
    'garage.png': [214, 96], 'moi.png': [96, 96], 'psau.svg': [862, 374],
    'sdaia.jpeg': [206, 96], 'tuwaiq.png': [175, 96], 'ys-wordmark.png': [189, 120]
  };

  function logoStrip(list) {
    if (!list || !list.length) return '';
    return '<div class="logo-strip">' + list.map(function (l) {
      var size = LOGO_SIZE[l.src.split('/').pop()];
      var img = '<img src="' + l.src + '" alt="' + esc(L(l.alt)) + '"' +
                (size ? ' width="' + size[0] + '" height="' + size[1] + '"' : '') +
                (l.light ? ' class="on-light"' : '') +
                ' loading="lazy" decoding="async">';
      return l.href
        ? '<a href="' + l.href + '" target="_blank" rel="noopener noreferrer" ' +
          'title="' + esc(L(l.label)) + '">' + img + '</a>'
        : img;
    }).join('') + '</div>';
  }

  /* Unfilled "EDIT:" content is never rendered. The data stays in data.js as
     a reminder, but the page shows only what is real: a story beat, a stack
     entry or a decision that is still a placeholder is dropped, and the block
     around it disappears too if nothing real is left. */
  function real(list, pick) {
    return (list || []).filter(function (x) { return !isTodo(pick ? pick(x) : x); });
  }

  function icon(id, cls) {
    return '<svg aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '><use href="#' + id + '"/></svg>';
  }

  /* ---- language: switcher, direction, persistence ----------------------- */
  /* i18n.js owns the language state and every interface string; data.js holds
     content as { en, ar } pairs. Each renderer below re-runs on I18n.onChange,
     so a switch updates the whole page in place, with no reload. */
  var t = I18n.t;
  var L = I18n.pick;

  (function language() {
    function syncSwitch() {
      // Both copies of the switcher (header and mobile menu) stay in sync.
      $$('.lang-btn').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.lang === I18n.lang));
      });
      var toggle = $('#navToggle');
      if (toggle) {
        toggle.setAttribute('aria-label',
          t(toggle.getAttribute('aria-expanded') === 'true' ? 'menu.close' : 'menu.open'));
      }
    }

    syncSwitch();
    I18n.onChange(syncSwitch);

    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.lang-btn');
      if (!btn || btn.dataset.lang === I18n.lang) return;
      I18n.set(btn.dataset.lang, true);
      settle();
    });

    /* The language changes synchronously above; this only eases the already
       translated page in. Web Animations API, so no class juggling and no
       forced reflow; browsers without it, and reduced motion, skip it. */
    function settle() {
      if (reduceMotion || !Element.prototype.animate) return;
      ['main', '.site-footer', '#navLinks'].forEach(function (sel) {
        var el = $(sel);
        if (el) el.animate([{ opacity: 0.3 }, { opacity: 1 }],
                           { duration: 340, easing: 'cubic-bezier(.16,1,.3,1)' });
      });
    }
  }());

  /* ---- hero name: letter-by-letter entrance ---------------------------- */
  /* The name is rebuilt per language as:
       <span class="sr-only">full name</span>      ← what assistive tech reads
       <span aria-hidden="true">units…</span>      ← what animates
     Latin names split per letter (words kept unbreakable, so it still wraps
     only between words). Arabic splits per word only: letters inside a word
     stay in one run, so contextual shaping and joins are untouched.
     Each unit carries the heading's gradient, sized to the whole heading and
     offset to its own position, so the settled name reads as one fill. */
  (function heroName() {
    var h1 = $('#heroName');
    if (!h1) return;
    var units = [];

    /* Loop settings. After the entrance, every unit repeats a cycle: dip to a
       dimmed, smaller state (never invisible, so the name stays readable),
       zoom back through the same crest, blur and glow as the entrance, then
       hold fully settled. Units keep the entrance stagger, so each cycle runs
       across the name as a wave, and the whole name rests settled for
       `pause` ms between waves. Change the values here; the keyframe offsets
       are derived from them. */
    var LOOP = {
      pause: 1500,       // ms the complete name rests, settled, between cycles
      dip: 220,          // ms to ease each unit down before it zooms back
      dipOpacity: 0.3,   // floor while dipped — the name never disappears
      lead: 200,         // the entrance's initial delay (matches style.css)
      latin:  { zoom: 580, stagger: 55,  crest: 1.08 },   // matches name-zoom
      arabic: { zoom: 720, stagger: 140, crest: 1.03 }    // matches name-zoom-word
    };
    var ZOOM_EASE = 'cubic-bezier(.22, .9, .3, 1)';
    var DIP_EASE = 'cubic-bezier(.55, 0, .75, .25)';
    var loops = [];          // animations of the current step only
    var loopToken = 0;       // bumps on every stop: stale chains end themselves
    var heroOnScreen = true;

    function track(anim) {
      loops.push(anim);
      if (!heroOnScreen) anim.pause();
      return anim;
    }

    function stopLoop() {
      loopToken++;
      loops.forEach(function (a) { a.cancel(); });
      loops = [];
    }

    /* The loop is a chain of finite steps, not an infinite animation: an
       animation that stays attached keeps each letter on its own compositor
       layer, which shifts Doto's pixel squares by a sub-pixel even while it
       holds still. Here each wave ends and detaches, so during the rest the
       letters carry no animation at all and render as plain static text.
       The rest itself is an empty animation on the heading (it animates no
       property): no timers, and pausing it pauses the whole chain. */
    function startLoop(afterEntrance) {
      stopLoop();
      if (reduceMotion || !units.length || !units[0].animate) return;
      var token = loopToken;
      var cfg = I18n.lang === 'ar' ? LOOP.arabic : LOOP.latin;
      var n = units.length;
      var active = LOOP.dip + cfg.zoom;                       // one unit's motion
      var frames = [
        { offset: 0, opacity: 1, transform: 'none', filter: 'none', easing: DIP_EASE },
        { offset: LOOP.dip / active, opacity: LOOP.dipOpacity,
          transform: 'translateY(12px) scale(.65)',
          filter: 'blur(3px) drop-shadow(0 0 0 rgba(2, 255, 158, 0))', easing: ZOOM_EASE },
        { offset: (LOOP.dip + cfg.zoom * 0.62) / active, opacity: 1,
          transform: 'translateY(0) scale(' + cfg.crest + ')',
          filter: 'blur(0px) drop-shadow(0 0 14px rgba(2, 255, 158, .45))', easing: ZOOM_EASE },
        { offset: 1, opacity: 1, transform: 'none', filter: 'none' }
      ];

      function rest(ms) {
        loops = [];
        return track(h1.animate([], { duration: ms })).finished;
      }
      function wave() {
        if (token !== loopToken) return Promise.reject();
        loops = [];
        var anims = units.map(function (u, i) {
          return track(u.animate(frames, { duration: active, delay: i * cfg.stagger }));
        });
        return anims[anims.length - 1].finished;           // last to start, last to end
      }
      function cycle() {
        if (token !== loopToken) return;
        rest(LOOP.pause).then(wave).then(cycle, function () { /* cancelled */ });
      }

      // First rest: let the entrance finish (if it is playing), then pause.
      var first = (afterEntrance ? LOOP.lead + (n - 1) * cfg.stagger + cfg.zoom : 0) + LOOP.pause;
      rest(first).then(wave).then(cycle, function () { /* cancelled */ });
    }

    function layoutGradient() {
      h1.style.setProperty('--nw', h1.clientWidth + 'px');
      h1.style.setProperty('--nh', h1.clientHeight + 'px');
      units.forEach(function (u) {
        // offsetLeft/Top are layout positions, unaffected by the animation's
        // transforms; the h1 is the offset parent (position: relative).
        u.style.setProperty('--nx', -u.offsetLeft + 'px');
        u.style.setProperty('--ny', -u.offsetTop + 'px');
      });
    }

    function render(animate) {
      var name = t('hero.name');
      var perWord = I18n.lang === 'ar';
      var i = 0;
      var html = name.split(' ').map(function (word) {
        if (perWord) return '<span class="name-unit" style="--i:' + (i++) + '">' + esc(word) + '</span>';
        return '<span class="name-word">' + Array.from(word).map(function (ch) {
          return '<span class="name-unit" style="--i:' + (i++) + '">' + esc(ch) + '</span>';
        }).join('') + '</span>';
      }).join(' ');

      h1.innerHTML = '<span class="sr-only">' + esc(name) + '</span>' +
                     '<span class="name-units" aria-hidden="true">' + html + '</span>';
      h1.classList.add('is-split');
      h1.classList.toggle('is-word', perWord);
      h1.classList.toggle('is-static', !animate);
      units = $$('.name-unit', h1);
      layoutGradient();
    }

    render(true);
    var loopStarted = false;
    function beginLoop() { if (!loopStarted) { loopStarted = true; startLoop(true); } }

    // First load only: hold the entrance (letters invisible, paused on frame
    // 0) until the face this heading actually uses is in — Doto for the Latin
    // name, Plex Arabic for the Arabic one — so letters never zoom in as a
    // fallback face and then swap. fonts.load() with the heading's own font
    // and text waits for just that face, not every font on the page. Capped
    // at 1s so a slow font can never keep the name hidden for long.
    if (document.fonts && document.fonts.load) {
      h1.classList.add('is-waiting');
      // The loop is scheduled from the moment the entrance really starts, so
      // the first rest is as long as every later one.
      var go = function () { h1.classList.remove('is-waiting'); beginLoop(); };
      document.fonts.load(getComputedStyle(h1).font, t('hero.name')).then(go, go);
      setTimeout(go, 1000);
    } else {
      beginLoop();
    }

    // Re-render on a language switch: replay only while the hero is on
    // screen; otherwise the new name simply appears settled. The old units
    // are replaced wholesale, so nothing accumulates across switches.
    I18n.onChange(function () {
      var r = h1.getBoundingClientRect();
      var visible = r.bottom > 0 && r.top < window.innerHeight;
      stopLoop();                 // cancel the old language's loop first
      render(visible);
      loopStarted = true;
      startLoop(visible);
    });

    // An infinite loop has no business running where nobody can see it:
    // pause it while the hero is off-screen, resume when it returns.
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        heroOnScreen = entries[0].isIntersecting;
        loops.forEach(function (a) { heroOnScreen ? a.play() : a.pause(); });
      }).observe(h1);
    }

    // Wrapping and glyph metrics change with width and once fonts arrive.
    if (window.ResizeObserver) new ResizeObserver(layoutGradient).observe(h1);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutGradient);
  }());

  /* ---- custom cursor --------------------------------------------------- */
  (function cursor() {
    if (!finePointer || reduceMotion) return;

    var ring = $('.cursor');
    var dot  = $('.cursor-dot');
    if (!ring || !dot) return;

    var x = window.innerWidth / 2, y = window.innerHeight / 2;
    var rx = x, ry = y, raf = null;

    function loop() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      dot.style.transform  = 'translate3d(' + x + 'px,' + y + 'px,0)';
      raf = requestAnimationFrame(loop);
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      ring.classList.remove('is-hidden');
      dot.classList.remove('is-hidden');
      if (raf === null) loop();
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      ring.classList.add('is-hidden');
      dot.classList.add('is-hidden');
    });

    /* Grow the ring over anything interactive, including nodes added later. */
    var interactive = 'a, button, summary, input, .card, .chip, .filter';
    document.addEventListener('pointerover', function (e) {
      if (e.target.closest && e.target.closest(interactive)) ring.classList.add('is-hover');
    });
    document.addEventListener('pointerout', function (e) {
      if (e.target.closest && e.target.closest(interactive)) ring.classList.remove('is-hover');
    });
  }());

  /* ---- header: sticky state, progress bar, scroll spy, mobile menu ------ */
  (function header() {
    var head     = $('#header');
    var progress = $('#progress');
    var toggle   = $('#navToggle');
    var mobile   = $('#navMobile');
    var links    = $$('#navLinks a').concat($$('#navMobile a'));
    var sections = $$('main section[id]');
    var ticking  = false;
    var lastActive = null;

    var indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    $('#navLinks').parentNode.appendChild(indicator);

    function onScroll() {
      var y = window.scrollY;
      head.classList.toggle('is-stuck', y > 20);
      // Once the visitor scrolls, the scroll cue has done its job and fades.
      document.documentElement.classList.toggle('is-scrolled', y > 60);

      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';

      /* Active section = the last one whose top has passed the nav line. At the
         very bottom the last section can never reach that line, so pin it. */
      var line = y + (parseInt(getComputedStyle(document.documentElement)
                     .getPropertyValue('--nav-h'), 10) || 68) + 40;
      var current = sections[0];
      sections.forEach(function (s) { if (s.offsetTop <= line) current = s; });
      if (max > 0 && y >= max - 4) current = sections[sections.length - 1];

      var changed = !lastActive || lastActive !== (current && current.id);
      links.forEach(function (a) {
        a.classList.toggle('is-active', current && a.getAttribute('href') === '#' + current.id);
      });
      lastActive = current && current.id;
      if (changed) moveIndicator();
      ticking = false;
    }

    /* One decorative pill behind the active desktop link. It is measured only
       when the active section changes (or on resize, font load and language
       switch, which change link widths), never per frame. offsetLeft is
       physical, so the same maths serves LTR and RTL. */
    function moveIndicator() {
      var a = $('#navLinks a.is-active');
      if (!a || !a.offsetWidth) { indicator.style.opacity = '0'; return; }
      indicator.style.opacity = '1';
      indicator.style.width = a.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    }

    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', function () { onScroll(); moveIndicator(); }, { passive: true });
    onScroll();
    I18n.onChange(function () { requestAnimationFrame(moveIndicator); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
    // Place it once without sliding in from the edge, then enable motion.
    requestAnimationFrame(function () {
      moveIndicator();
      requestAnimationFrame(function () { indicator.classList.add('is-ready'); });
    });

    /* Mobile menu. `hidden` is removed on first open so the panel can animate. */
    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', t('menu.open'));
      mobile.classList.remove('is-open');
    }

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) { closeMenu(); return; }
      mobile.hidden = false;
      mobile.classList.add('is-mounted');
      requestAnimationFrame(function () { mobile.classList.add('is-open'); });
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', t('menu.close'));
    });

    $$('#navMobile a').forEach(function (a) { a.addEventListener('click', closeMenu); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(); toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    }, { passive: true });
  }());

  /* ---- reveal on scroll ------------------------------------------------ */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  function observeReveals(root) {
    $$('.reveal:not(.is-in)', root).forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---- animated counters ----------------------------------------------- */
  (function counters() {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el     = entry.target;
        var target = +el.dataset.target;
        var suffix = el.dataset.suffix || '';
        obs.unobserve(el);

        if (reduceMotion) { el.textContent = target + suffix; return; }

        var start = performance.now();
        var dur   = 1100;
        (function step(now) {
          var t = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.5 });

    $$('.stat-number').forEach(function (el) { obs.observe(el); });
  }());

  /* ---- hero typewriter ------------------------------------------------- */
  (function typewriter() {
    var el = $('#typed');
    if (!el) return;

    function roles() { return t('hero.roles'); }

    if (reduceMotion) {
      var still = function () { var r = roles(); el.textContent = r[r.length - 1]; };
      still();
      I18n.onChange(still);
      return;
    }

    var i = 0, j = 0, deleting = false;
    // A switch restarts the cycle so a half-typed word never mixes languages.
    I18n.onChange(function () { i = 0; j = 0; deleting = false; el.textContent = ''; });

    (function tick() {
      var list = roles();
      var word = list[i % list.length];
      j += deleting ? -1 : 1;
      el.textContent = word.slice(0, j);

      var wait = deleting ? 34 : 62;
      if (!deleting && j === word.length) { deleting = true; wait = 1900; }
      else if (deleting && j <= 0) { j = 0; deleting = false; i = (i + 1) % list.length; wait = 320; }

      setTimeout(tick, wait);
    }());
  }());

  /* ---- card preview graphics (inline SVG, no downloads) ---------------- */
  /* Built per render so their labels follow the current language. */
  function previews() { return {
    chat:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" role="img" ' +
           'aria-label="' + esc(t('pv.chat')) + '">' +
        '<g fill="none" stroke="rgba(255,255,255,.06)"><path d="M0 96h320M0 140h320"/></g>' +
        '<g class="pv">' +
          '<rect x="24" y="56" width="148" height="30" rx="12" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.1)"/>' +
          '<rect x="40" y="67" width="96" height="7" rx="3.5" fill="rgba(255,255,255,.34)"/>' +
          '<rect x="148" y="100" width="148" height="30" rx="12" fill="rgba(2,255,158,.14)" stroke="rgba(2,255,158,.3)"/>' +
          '<rect x="164" y="111" width="110" height="7" rx="3.5" fill="rgba(2,255,158,.6)"/>' +
          '<rect x="24" y="144" width="172" height="40" rx="12" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.1)"/>' +
          '<rect x="40" y="155" width="128" height="7" rx="3.5" fill="rgba(255,255,255,.3)"/>' +
          '<rect x="40" y="168" width="84" height="7" rx="3.5" fill="rgba(255,255,255,.18)"/>' +
        '</g>' +
        '<g class="pv-dots" fill="#02ff9e">' +
          '<circle cx="224" cy="164" r="4"/><circle cx="240" cy="164" r="4"/><circle cx="256" cy="164" r="4"/>' +
        '</g>' +
      '</svg>',

    forecast:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" role="img" ' +
           'aria-label="' + esc(t('pv.forecast')) + '">' +
        '<g stroke="rgba(255,255,255,.06)"><path d="M0 96h320M0 136h320M0 176h320"/></g>' +
        '<path d="M162 60v130" stroke="rgba(255,255,255,.13)" stroke-dasharray="3 5"/>' +
        '<path class="pv-line" d="M14 180C42 172 64 158 90 138S130 100 162 86" ' +
              'fill="none" stroke="#02ff9e" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path class="pv-line pv-line--2" d="M162 86c26 10 44 20 64 40s28 36 44 52" ' +
              'fill="none" stroke="#4d9dff" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round"/>' +
        '<circle class="pv-peak" cx="162" cy="86" r="5" fill="#05070a" stroke="#02ff9e" stroke-width="2.4"/>' +
        '<text x="170" y="72" fill="rgba(255,255,255,.45)" font-size="11" ' +
              'font-family="ui-monospace,Menlo,\'IBM Plex Sans Arabic\',monospace">' + esc(t('pv.peak')) + '</text>' +
      '</svg>',

    systems:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" role="img" ' +
           'aria-label="' + esc(t('pv.systems')) + '">' +
        '<g class="pv">' +
          '<rect x="24" y="56" width="272" height="38" rx="10" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.1)"/>' +
          '<circle cx="46" cy="75" r="10" fill="rgba(255,255,255,.14)"/>' +
          '<rect x="66" y="67" width="94" height="7" rx="3.5" fill="rgba(255,255,255,.32)"/>' +
          '<rect x="66" y="80" width="58" height="6" rx="3" fill="rgba(255,255,255,.16)"/>' +
          '<rect x="238" y="70" width="44" height="10" rx="5" fill="rgba(255,255,255,.12)"/>' +
          '<rect x="24" y="104" width="272" height="38" rx="10" fill="rgba(2,255,158,.1)" stroke="rgba(2,255,158,.3)"/>' +
          '<circle cx="46" cy="123" r="10" fill="rgba(2,255,158,.4)"/>' +
          '<rect x="66" y="115" width="112" height="7" rx="3.5" fill="rgba(2,255,158,.6)"/>' +
          '<rect x="66" y="128" width="72" height="6" rx="3" fill="rgba(2,255,158,.3)"/>' +
          '<rect x="238" y="118" width="44" height="10" rx="5" fill="rgba(2,255,158,.35)"/>' +
          '<rect x="24" y="152" width="272" height="38" rx="10" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.1)"/>' +
          '<circle cx="46" cy="171" r="10" fill="rgba(255,255,255,.14)"/>' +
          '<rect x="66" y="163" width="80" height="7" rx="3.5" fill="rgba(255,255,255,.32)"/>' +
          '<rect x="66" y="176" width="50" height="6" rx="3" fill="rgba(255,255,255,.16)"/>' +
          '<rect x="238" y="166" width="44" height="10" rx="5" fill="rgba(255,255,255,.12)"/>' +
        '</g>' +
      '</svg>',

    sentiment:
      '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" role="img" ' +
           'aria-label="' + esc(t('pv.sentiment')) + '">' +
        '<g class="pv-bars">' +
          '<rect x="30" y="66" width="112" height="20" rx="10" fill="rgba(2,255,158,.55)"/>' +
          '<rect x="30" y="116" width="206" height="20" rx="10" fill="rgba(255,95,86,.6)"/>' +
          '<rect x="30" y="166" width="70" height="20" rx="10" fill="rgba(255,255,255,.22)"/>' +
        '</g>' +
        '<g fill="rgba(255,255,255,.42)" font-size="10.5" font-family="ui-monospace,Menlo,\'IBM Plex Sans Arabic\',monospace">' +
          '<text x="30" y="58">' + esc(t('pv.positive')) + '</text>' +
          '<text x="30" y="108">' + esc(t('pv.negative')) + '</text>' +
          '<text x="30" y="158">' + esc(t('pv.neutral')) + '</text>' +
        '</g>' +
      '</svg>'
  }; }

  /* ---- hackathon section ----------------------------------------------- */
  (function hackathon() {
    var mount = $('#hackathonPanel');
    if (!mount || typeof HACKATHON === 'undefined') return;
    var h = HACKATHON;

    /* A row of official organisation marks, under its own heading. */
    function logoBlock(key, list) {
      return list && list.length
        ? '<div class="aside-block"><h4>' + t(key) + '</h4>' + logoStrip(list) + '</div>'
        : '';
    }

    /* Mission timeline. Every stage label is a real button (aria-expanded,
       aria-controls), so the story stays fully reachable while only the
       stages a reader opens take up room. Which stages are open survives a
       language re-render. The first stage starts open. */
    var openStages = h.story.map(function (b, i) { return i === 0; });

    function timelineHTML() {
      var all = openStages.every(Boolean);
      return '<div class="mission">' +
        '<div class="mission-head">' +
          '<p class="mission-title">' + t('hack.story') + '</p>' +
          '<button type="button" class="mission-all" aria-pressed="' + all + '">' +
            t(all ? 'hack.collapseAll' : 'hack.expandAll') +
          '</button>' +
        '</div>' +
        '<ol class="mission-list">' +
          h.story.map(function (b, i) {
            var open = openStages[i];
            return '<li class="stage' + (open ? ' is-open' : '') + '">' +
              '<h4 class="stage-head">' +
                '<button type="button" class="stage-btn" id="stage-btn-' + i + '" ' +
                        'aria-expanded="' + open + '" aria-controls="stage-' + i + '" data-stage="' + i + '">' +
                  '<span class="stage-no" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
                  '<span class="stage-label">' + esc(L(b.label)) + '</span>' +
                  icon('i-chevron', 'stage-chev') +
                '</button>' +
              '</h4>' +
              '<div class="stage-body" id="stage-' + i + '" role="region" aria-labelledby="stage-btn-' + i + '">' +
                '<div class="stage-inner"><p>' + txt(L(b.text)) + '</p></div>' +
              '</div>' +
            '</li>';
          }).join('') +
        '</ol>' +
      '</div>';
    }

    function setStage(i, open) {
      openStages[i] = open;
      var li = mount.querySelectorAll('.stage')[i];
      li.classList.toggle('is-open', open);
      li.querySelector('.stage-btn').setAttribute('aria-expanded', String(open));
      syncAll();
    }

    function syncAll() {
      var all = openStages.every(Boolean);
      var btn = mount.querySelector('.mission-all');
      btn.setAttribute('aria-pressed', String(all));
      btn.textContent = t(all ? 'hack.collapseAll' : 'hack.expandAll');
    }

    function render() {
      var caption = L(h.video.caption);
      var facts = [
        [t('hack.event'),    L(h.event)],
        [t('hack.location'), L(h.location)],
        [t('hack.when'),     L(h.date)],
        // Team name and code are Latin proper names: isolate them so the
        // separator does not reorder inside an Arabic line.
        [t('hack.team'),     '<bdi>' + esc(L(h.team)) + (h.teamCode ? ' · ' + esc(h.teamCode) : '') + '</bdi>'],
        [t('hack.scale'),    L(h.scale)]
      ];

      mount.innerHTML =
        '<div class="hack-panel">' +

          '<div class="hack-head">' +
            '<span class="badge badge--gold">' + icon('i-trophy') + ' ' + txt(L(h.name)) + '</span> ' +
            '<p class="hack-place" style="margin-top:16px">' + txt(L(h.placement)) + '</p>' +
            '<h3 class="hack-title">' + txt(L(h.projectName)) + '</h3>' +
            '<p class="hack-tagline">' + txt(L(h.tagline)) + '</p>' +
          '</div>' +

          '<div class="hack-stage">' +
            '<div class="video-frame" id="videoFrame">' +
              '<video id="hackVideo" preload="none" playsinline controls ' +
                     'poster="' + h.video.poster + '" ' +
                     'aria-label="' + esc(t('hack.videoLabel', { caption: caption })) + '">' +
                '<source src="' + h.video.src + '" type="video/mp4">' +
                esc(t('hack.videoFallback')) +
              '</video>' +
              '<button class="video-cover" id="videoCover" type="button" ' +
                      'aria-label="' + esc(t('hack.play')) + '">' +
                '<img src="' + h.video.poster + '" alt="" loading="lazy" decoding="async" width="1280" height="590">' +
                '<span class="play-btn">' + icon('i-play') + '</span>' +
                '<span class="video-meta">' +
                  '<span class="video-chip">' + esc(h.video.duration) + '</span>' +
                  '<span class="video-caption">' + esc(caption) + '</span>' +
                '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<dl class="hack-facts">' +
            facts.map(function (f) {
              return '<div class="fact"><dt>' + f[0] + '</dt><dd>' + txt(f[1]) + '</dd></div>';
            }).join('') +
          '</dl>' +

          '<div class="hack-body">' +
            '<div>' +
              '<div class="aside-block" style="margin-bottom:24px">' +
                '<h4>' + t('hack.contribution') + '</h4>' +
                '<p style="color:var(--muted)">' + txt(L(h.role)) + '</p>' +
              '</div>' +
              timelineHTML() +
            '</div>' +

            '<aside class="hack-aside">' +
              '<div class="aside-block">' +
                '<h4>' + t('hack.builtWith') + '</h4>' +
                '<div class="tag-row">' +
                  h.tech.map(function (x) {
                    x = L(x);
                    return isTodo(x) ? '<span class="tag">' + txt(x) + '</span>'
                                     : '<span class="tag">' + esc(x) + '</span>';
                  }).join('') +
                '</div>' +
              '</div>' +
              logoBlock('hack.organisedBy', h.orgLogos) +
              logoBlock('hack.eventLogos', h.eventLogos) +
              logoBlock('hack.partner', h.partnerLogos) +
              logoBlock('hack.sponsor', h.sponsorLogos) +
              '<div class="aside-block">' +
                '<h4>' + t('hack.award') + '</h4>' +
                '<div class="award-card">' +
                  '<p>' + txt(L(h.award)) + '</p>' +
                  (h.awardLogos && h.awardLogos.length
                    ? '<div style="margin-top:14px">' + logoStrip(h.awardLogos) + '</div>'
                    : '') +
                '</div>' +
              '</div>' +
              '<figure class="hack-photo">' +
                '<img src="' + h.photo.src + '" alt="' + esc(L(h.photo.alt)) + '" ' +
                     'loading="lazy" decoding="async" width="800" height="1422">' +
                '<figcaption>' + esc(L(h.photo.caption)) + '</figcaption>' +
              '</figure>' +
            '</aside>' +
          '</div>' +

          '<div class="hack-foot">' +
            (h.links || []).map(function (l) {
              return '<a class="btn btn--primary" href="' + l.href + '" target="_blank" rel="noopener noreferrer">' +
                     esc(L(l.label)) + icon('i-external') + '</a>';
            }).join('') +
            '<a class="btn btn--ghost" href="#projects">' + t('hack.seeProjects') + ' ' + icon('i-arrow-right') + '</a>' +
            '<a class="btn btn--ghost" href="#contact">' + t('hack.ask') + ' ' + icon('i-mail') + '</a>' +
          '</div>' +

        '</div>';
    }

    render();
    I18n.onChange(render);

    /* Timeline: click to toggle a stage; "expand all" opens or closes every
       stage; arrow keys, Home and End move between the stage buttons. */
    mount.addEventListener('click', function (e) {
      var stage = e.target.closest('.stage-btn');
      if (stage) { var i = +stage.dataset.stage; setStage(i, !openStages[i]); return; }
      if (e.target.closest('.mission-all')) {
        var target = !openStages.every(Boolean);
        openStages.forEach(function (_, j) { setStage(j, target); });
      }
    });

    mount.addEventListener('keydown', function (e) {
      var btn = e.target.closest && e.target.closest('.stage-btn');
      if (!btn) return;
      var btns = $$('.stage-btn', mount), k = btns.indexOf(btn), next = null;
      if (e.key === 'ArrowDown') next = btns[(k + 1) % btns.length];
      else if (e.key === 'ArrowUp') next = btns[(k - 1 + btns.length) % btns.length];
      else if (e.key === 'Home') next = btns[0];
      else if (e.key === 'End') next = btns[btns.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    });

    /* Video: the poster button is the control; the <video> takes over on play.
       Delegated, so the bindings survive a language re-render. */
    mount.addEventListener('click', function (e) {
      if (!e.target.closest('#videoCover')) return;
      var video = $('#hackVideo');
      $('#videoFrame').classList.add('is-playing');
      video.play().catch(function () { /* autoplay blocked — controls are visible */ });
      video.focus();
    });

    mount.addEventListener('ended', function (e) {
      if (e.target.id === 'hackVideo') $('#videoFrame').classList.remove('is-playing');
    }, true);   // media events do not bubble; capture them on the way down
  }());

  /* ---- projects: cards, filters, modal --------------------------------- */
  (function projects() {
    var grid    = $('#projectGrid');
    var filters = $('#filters');
    var empty   = $('#filterEmpty');
    if (!grid || typeof PROJECTS === 'undefined') return;

    var activeKind = 'All';
    var openId = null;

    /* Card markup -------------------------------------------------------- */
    function cardHTML(p, i) {
      var badgeClass = { AI: '', 'Web App': ' badge--blue', Data: ' badge--blue',
                        ML: ' badge--gold', Academic: ' badge--blue', Professional: ' badge--gold' };
      var name = L(p.name);
      return '' +
        '<article class="card reveal" style="--d:' + (i * 50) + 'ms" data-id="' + p.id + '" ' +
                 'data-kinds="' + esc(p.kinds.join('|')) + '">' +
          // Logo and year sit in their own row above the visual, sharing one
          // flex container so they stay on a single baseline. Card-only: the
          // detail renderer never touches p.logo.
          '<div class="card-header">' +
            (p.logo
              ? '<span class="card-logo">' +
                  // Names the organisation, which the card does not say
                  // anywhere else, so this alt carries real information.
                  '<img src="' + p.logo.src + '" alt="' + esc(L(p.logo.alt)) + '" ' +
                       (LOGO_SIZE[p.logo.src.split('/').pop()]
                         ? 'width="' + LOGO_SIZE[p.logo.src.split('/').pop()][0] + '" height="' + LOGO_SIZE[p.logo.src.split('/').pop()][1] + '" '
                         : '') +
                       'loading="lazy" decoding="async">' +
                '</span>'
              : '<span></span>') +
            '<span class="card-year">' + esc(p.year) + '</span>' +
          '</div>' +

          '<div class="card-preview">' +
            (previews()[p.preview] || '') +
            '<div class="card-kinds">' +
              p.kinds.map(function (k) {
                return '<span class="badge' + (badgeClass[k] || '') + '">' + esc(t('kind.' + k)) + '</span>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="card-body">' +
            '<h3 class="card-title">' + esc(name) + '</h3>' +
            '<p class="card-summary">' + esc(L(p.summary)) + '</p>' +

            '<div class="card-more"><div>' +
              '<p class="card-blurb">' + esc(L(p.blurb)) + '</p>' +
            '</div></div>' +

            // Stack line, beneath the description. Omitted when no verified
            // technology is on record for the project.
            (function () {
              var tech = real(p.tech);
              if (!tech.length) return '';
              // <bdi> keeps "A · B · +3" in order inside an Arabic card
              // while the line itself still aligns to the inline start.
              return '<p class="card-stack"><bdi>' +
                       tech.slice(0, 3).map(esc).join(' · ') +
                       (tech.length > 3 ? ' · +' + (tech.length - 3) : '') +
                     '</bdi></p>';
            }()) +

            '<div class="card-actions">' +
              '<button class="btn btn--sm card-open" type="button" data-id="' + p.id + '">' +
                t('proj.details') + icon('i-arrow-right') +
              '</button>' +
              (p.repo
                ? '<a class="btn btn--sm btn--ghost" href="' + p.repo + '" target="_blank" rel="noopener noreferrer" ' +
                     'aria-label="' + esc(t('proj.onGithub', { name: name })) + '">' + icon('i-github') + t('proj.code') + '</a>'
                : '') +
              (p.demo
                ? '<a class="btn btn--sm btn--ghost" href="' + p.demo + '">' +
                    esc(p.demoLabel ? L(p.demoLabel) : t('proj.demo')) + '</a>'
                : '') +
            '</div>' +
          '</div>' +
        '</article>';
    }

    /* Filters ------------------------------------------------------------ */
    var kinds = ['All'];
    PROJECTS.forEach(function (p) {
      p.kinds.forEach(function (k) { if (kinds.indexOf(k) === -1) kinds.push(k); });
    });

    function applyFilter() {
      var shown = 0;
      $$('.card', grid).forEach(function (card) {
        var match = activeKind === 'All' || card.dataset.kinds.split('|').indexOf(activeKind) !== -1;
        card.classList.toggle('is-hidden', !match);
        if (match) shown++;
      });
      empty.hidden = shown > 0;
    }

    /* Kinds are stable keys; only their labels are translated, so the active
       filter survives a language switch. */
    function render(isSwitch) {
      grid.innerHTML = PROJECTS.map(cardHTML).join('');
      filters.innerHTML = kinds.map(function (k) {
        return '<button class="filter" type="button" data-kind="' + esc(k) + '" ' +
               'aria-pressed="' + (k === activeKind) + '">' + esc(t('kind.' + k)) + '</button>';
      }).join('');
      applyFilter();
      // Cards already revealed once should not replay their entrance.
      if (isSwitch) $$('.card', grid).forEach(function (c) { c.classList.add('is-in'); });
    }

    render(false);

    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      activeKind = btn.dataset.kind;
      $$('.filter', filters).forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      applyFilter();
      // State change, not decoration: the result set eases in so the
      // visitor sees what the filter did. Fast, 40ms apart, interruptible
      // (a new click cancels the running ones).
      if (!reduceMotion && Element.prototype.animate) {
        $$('.card:not(.is-hidden)', grid).forEach(function (c, k) {
          c.getAnimations().forEach(function (a) { if (a.id === 'filter-in') a.cancel(); });
          var a = c.animate([{ opacity: 0, transform: 'translateY(10px) scale(.985)' },
                             { opacity: 1, transform: 'none' }],
                            { duration: 320, delay: k * 40, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
          a.id = 'filter-in';
        });
      }
    });

    /* Spotlight ---------------------------------------------------------- */
    /* Mouse-type pointers only. The grid element outlives every re-render, so
       this single listener never multiplies. Under reduced motion the glow
       stays fixed instead of following the cursor. */
    if (finePointer && !reduceMotion) {
      var spotFrame = null, spotEvent = null;
      grid.addEventListener('pointermove', function (e) {
        spotEvent = e;
        if (spotFrame) return;
        spotFrame = requestAnimationFrame(function () {
          spotFrame = null;
          var card = spotEvent.target.closest && spotEvent.target.closest('.card');
          if (!card) return;
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (spotEvent.clientX - r.left) + 'px');
          card.style.setProperty('--my', (spotEvent.clientY - r.top) + 'px');
        });
      }, { passive: true });
    }

    /* Opening a card ------------------------------------------------------ */
    grid.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;              // let real links behave
      var card = e.target.closest('.card');
      if (card) openModal(card.dataset.id);
    });

    /* ---- modal --------------------------------------------------------- */
    var modal    = $('#modal');
    var panel    = $('#modalPanel');
    var lastFocus = null;

    function panelHTML(p) {
      return '' +
        '<div class="modal-head">' +
          '<div class="tag-row">' +
            p.kinds.map(function (k) { return '<span class="badge">' + esc(t('kind.' + k)) + '</span>'; }).join('') +
            '<span class="badge badge--gold">' + esc(p.year) + '</span>' +
            (p.context ? '<span class="tag">' + esc(L(p.context)) + '</span>' : '') +
          '</div>' +
          '<h2 class="modal-title" id="modalTitle">' + esc(L(p.name)) + '</h2>' +
          '<p class="modal-lede">' + esc(L(p.blurb)) + '</p>' +
          '<button class="modal-close" type="button" id="modalClose" aria-label="' + esc(t('proj.close')) + '">' +
            icon('i-close') +
          '</button>' +
        '</div>' +

        '<div class="modal-scroll">' +
          (p.metrics
            ? '<div class="modal-block"><h3>' + t('proj.results') + '</h3><div class="metric-row">' +
                p.metrics.map(function (m) {
                  return '<div class="metric"><b><bdi>' + esc(m.value) + '</bdi></b><span>' + esc(L(m.label)) + '</span></div>';
                }).join('') +
              '</div></div>'
            : '') +

          (function () {
            var beats = real(p.story, function (b) { return L(b.text); });
            if (!beats.length) return '';
            return '<div class="modal-block"><h3>' + t('proj.story') + '</h3><div class="story">' +
              beats.map(function (b) {
                return '<div class="beat"><h4>' + esc(L(b.label)) + '</h4><p>' + L(b.text) + '</p></div>';
              }).join('') +
            '</div></div>';
          }()) +

          (function () {
            var d = real(p.decisions, L);
            if (!d.length) return '';
            return '<div class="modal-block"><h3>' + t('proj.decisions') + '</h3><ul class="bullets">' +
              d.map(function (x) { return '<li>' + L(x) + '</li>'; }).join('') +
            '</ul></div>';
          }()) +

          (function () {
            var tech = real(p.tech);
            if (!tech.length) return '';
            return '<div class="modal-block"><h3>' + t('proj.stack') + '</h3><div class="tag-row">' +
              tech.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') +
            '</div></div>';
          }()) +

          (p.note
            ? '<div class="notice">' + icon('i-shield') + '<span>' + esc(L(p.note)) + '</span></div>'
            : '') +
        '</div>' +

        '<div class="modal-foot">' +
          (p.repo
            ? '<a class="btn btn--primary" href="' + p.repo + '" target="_blank" rel="noopener noreferrer">' +
                icon('i-github') + t('proj.viewGithub') + '</a>'
            : '') +
          (p.demo
            ? '<a class="btn btn--ghost" href="' + p.demo + '" data-close="1">' +
                esc(p.demoLabel ? L(p.demoLabel) : t('proj.openDemo')) + icon('i-arrow-right') + '</a>'
            : '') +
        '</div>';
    }

    function byId(id) { return PROJECTS.filter(function (x) { return x.id === id; })[0]; }

    function openModal(id) {
      var p = byId(id);
      if (!p) return;

      openId = id;
      lastFocus = document.activeElement;
      panel.innerHTML = panelHTML(p);
      modal.hidden = false;
      document.body.classList.add('is-locked');
      $('#main').setAttribute('aria-hidden', 'true');
      $('#header').setAttribute('aria-hidden', 'true');

      requestAnimationFrame(function () {
        modal.classList.add('is-open');
        // The dialog can be dismissed before this second frame runs (a fast
        // Escape, or another card opened), which clears the panel and leaves
        // nothing to focus. Guard rather than throw.
        requestAnimationFrame(function () {
          var close = $('#modalClose');
          if (close) close.focus();
        });
      });
    }

    function closeModal() {
      if (modal.hidden) return;
      openId = null;
      modal.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      $('#main').removeAttribute('aria-hidden');
      $('#header').removeAttribute('aria-hidden');

      var done = function () {
        modal.hidden = true;
        panel.innerHTML = '';
        // Focus returns to the card that opened the dialog; after a language
        // switch that node was replaced, so fall back to its successor.
        if (lastFocus && !document.contains(lastFocus) && lastFocus.dataset && lastFocus.dataset.id) {
          lastFocus = $('.card[data-id="' + lastFocus.dataset.id + '"]', grid);
        }
        if (lastFocus) lastFocus.focus();
      };
      reduceMotion ? done() : setTimeout(done, 240);
    }

    I18n.onChange(function () {
      render(true);
      if (openId && !modal.hidden) {
        panel.innerHTML = panelHTML(byId(openId));
        var close = $('#modalClose');
        if (close) close.focus();
      }
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) { closeModal(); return; }
      if (e.target.closest('#modalClose')) { closeModal(); return; }
      /* In-page links inside the modal (e.g. "open the demo") close it first. */
      if (e.target.closest('[data-close]')) closeModal();
    });

    /* Esc to close, Tab kept inside the panel. */
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;

      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key !== 'Tab') return;

      var focusables = $$('a[href], button, [tabindex]:not([tabindex="-1"])', panel)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;

      var first = focusables[0];
      var last  = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    observeReveals(grid);
  }());

  /* ---- GeoAI interface demo -------------------------------------------- */
  /* Leaflet and the demo module are fetched only when the demo is first
     opened, so the portfolio's initial load is unaffected. Everything is
     served from assets/: no external host, no API, no credentials. */
  (function geoaiDemo() {
    var overlay = $('#geoaiDemo');
    var stage   = $('#geoaiDemoStage');
    if (!overlay || !stage) return;

    var loading = null, lastFocus = null;

    function loadOnce() {
      if (loading) return loading;
      loading = new Promise(function (resolve, reject) {
        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'assets/vendor/leaflet.css' + assetVersion;
        document.head.appendChild(css);

        var lib = document.createElement('script');
        lib.src = 'assets/vendor/leaflet.js' + assetVersion;
        lib.onload = function () {
          var demo = document.createElement('script');
          demo.src = 'assets/geoai-demo.js' + assetVersion;
          demo.onload = resolve;
          demo.onerror = reject;
          document.body.appendChild(demo);
        };
        lib.onerror = reject;
        document.body.appendChild(lib);
      });
      return loading;
    }

    function open() {
      lastFocus = document.activeElement;
      overlay.hidden = false;
      document.body.classList.add('is-locked');
      $('#main').setAttribute('aria-hidden', 'true');
      $('#header').setAttribute('aria-hidden', 'true');
      requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        var c = $('#geoaiDemoClose');
        if (c) c.focus();
      });
      if (!window.GeoaiDemo) {
        stage.innerHTML = '<div class="gd-loading" role="status">' +
          '<span class="gd-spinner" aria-hidden="true"></span>' + esc(t('gdm.loading')) + '</div>';
      }
      loadOnce().then(function () {
        if (window.GeoaiDemo && !overlay.hidden) window.GeoaiDemo.mount(stage);
      }).catch(function () {
        stage.innerHTML = '<p class="gd-empty">' + esc(t('gdm.error')) + '</p>';
      });
    }

    function close() {
      if (overlay.hidden) return;
      overlay.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      $('#main').removeAttribute('aria-hidden');
      $('#header').removeAttribute('aria-hidden');
      var done = function () {
        overlay.hidden = true;
        if (window.GeoaiDemo) window.GeoaiDemo.destroy();
        if (lastFocus) lastFocus.focus();
      };
      reduceMotion ? done() : setTimeout(done, 240);
    }

    // Any link pointing at the demo opens it, from the card or the dialog.
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest && e.target.closest('a[href="#geoai-demo"]');
      if (trigger) { e.preventDefault(); open(); return; }
      if (e.target.closest && e.target.closest('#geoaiDemoClose')) close();
      else if (e.target === overlay) close();
    });

    document.addEventListener('keydown', function (e) {
      if (overlay.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('a[href], button, [tabindex]:not([tabindex="-1"])', overlay)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }());

  /* ---- university chatbot demo ----------------------------------------- */
  (function chatDemo() {
    var log   = $('#chatLog');
    var chips = $('#chatChips');
    var form  = $('#chatForm');
    var input = $('#chatInput');
    var send  = $('#chatSend');
    var reset = $('#chatReset');
    if (!log || typeof DEMO_KB === 'undefined') return;

    var busy = false;
    var timers = [];

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function scrollDown() { log.scrollTop = log.scrollHeight; }

    function addMessage(role, html) {
      var wrap = document.createElement('div');
      wrap.className = 'msg msg--' + role;
      wrap.innerHTML =
        '<div class="msg-avatar" aria-hidden="true">' +
          (role === 'bot' ? '<svg><use href="#i-bot"/></svg>' : esc(t('chat.you'))) +
        '</div>' +
        // A visitor may type in either language, whatever the page is set to.
        '<div class="bubble"' + (role === 'user' ? ' dir="auto"' : '') + '>' + html + '</div>';
      log.appendChild(wrap);
      scrollDown();
      return wrap;
    }

    function showTyping() {
      var wrap = document.createElement('div');
      wrap.className = 'msg msg--bot';
      wrap.id = 'typingIndicator';
      wrap.innerHTML =
        '<div class="msg-avatar" aria-hidden="true"><svg><use href="#i-bot"/></svg></div>' +
        '<div class="bubble"><span class="typing" role="status" aria-label="' + esc(t('chat.typing')) + '">' +
          '<i></i><i></i><i></i></span></div>';
      log.appendChild(wrap);
      scrollDown();
      return wrap;
    }

    function renderChips(list) {
      chips.innerHTML = (list || []).map(function (q) {
        return '<button class="chip" type="button">' + esc(L(q)) + '</button>';
      }).join('');
    }

    /* Folds the spellings people actually type into one form: Arabic
       diacritics and tatweel dropped, alef/yaa/taa-marbuta variants merged. */
    function normalise(s) {
      return s.toLowerCase()
        .replace(/[ً-ْٰـ]/g, '')
        .replace(/[آأإ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه');
    }

    /* Scores each entry by how many of its keywords appear in the question.
       Longer keywords count for more, so "office hours" beats a bare "hours". */
    function findAnswer(q) {
      var norm = ' ' + normalise(q).replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ') + ' ';
      var best = null, bestScore = 0;

      DEMO_KB.forEach(function (item) {
        var score = 0;
        item.k.forEach(function (kw) {
          kw = normalise(kw);
          if (norm.indexOf(' ' + kw + ' ') !== -1) score += kw.length * 2 + 4;   // whole word
          else if (norm.indexOf(kw) !== -1) score += kw.length;                  // substring
        });
        if (score > bestScore) { bestScore = score; best = item; }
      });

      return bestScore >= 6 ? best : null;
    }

    function respond(question) {
      var typingEl = showTyping();
      var hit = findAnswer(question);
      var text = L(hit ? hit.a : DEMO_FALLBACK);

      /* A short, length-scaled pause so the demo feels like it is thinking. */
      var delay = reduceMotion ? 120 : Math.min(420 + text.length * 2.2, 1250);

      timers.push(setTimeout(function () {
        typingEl.remove();
        addMessage('bot', md(text));
        renderChips(hit && hit.chips ? hit.chips : DEMO_SUGGESTIONS.slice(0, 3));
        busy = false;
        send.disabled = !input.value.trim();
        input.focus({ preventScroll: true });
      }, delay));
    }

    function ask(question) {
      if (busy) return;
      busy = true;
      send.disabled = true;
      chips.innerHTML = '';

      var emptyState = $('.chat-empty', log);
      if (emptyState) emptyState.remove();

      addMessage('user', esc(question));
      respond(question);
    }

    function start() {
      clearTimers();
      busy = false;
      log.innerHTML =
        '<div class="chat-empty">' +
          '<div class="mark"><svg aria-hidden="true"><use href="#i-bot"/></svg></div>' +
          '<h4>' + esc(t('chat.name')) + '</h4>' +
          '<p>' + esc(t('chat.emptyP')) + '</p>' +
        '</div>';
      renderChips(DEMO_SUGGESTIONS);
      input.value = '';
      send.disabled = true;
    }

    function greet() {
      var emptyState = $('.chat-empty', log);
      if (emptyState) emptyState.remove();
      addMessage('bot', md(L(DEMO_GREETING)));
      renderChips(DEMO_SUGGESTIONS);
    }

    /* Greet once the demo scrolls into view, so it is alive when first seen. */
    var greeted = false;
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || greeted) return;
        greeted = true;
        obs.disconnect();
        timers.push(setTimeout(greet, reduceMotion ? 0 : 500));
      });
    }, { threshold: 0.2 }).observe($('.chat'));

    /* A language switch starts the conversation over in the new language,
       rather than leaving a transcript that mixes the two. */
    I18n.onChange(function () {
      start();
      if (greeted) greet();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = '';
      send.disabled = true;
      ask(q);
    });

    input.addEventListener('input', function () {
      send.disabled = busy || !input.value.trim();
    });

    chips.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) ask(chip.textContent);
    });

    reset.addEventListener('click', function () {
      start();
      greeted = true;                       // a reset should not re-trigger the greeting
      input.focus({ preventScroll: true });
    });

    start();
  }());

  /* ---- contact: copy the address ------------------------------------- */
  /* Clipboard API first; then the legacy copy command; if both are refused,
     the address is selected so a keyboard copy finishes the job, and the
     status line says so. Feedback is announced politely and re-translated
     if the language changes while it is showing. */
  (function emailCopy() {
    var btn = $('#emailCopy'), status = $('#copyStatus');
    if (!btn || !status) return;
    var clearTimer = null, flashTimer = null;

    function say(state) {
      status.dataset.state = state;
      status.textContent = t(state === 'ok' ? 'contact.copied' : 'contact.copyFail');
      clearTimeout(clearTimer);
      clearTimer = setTimeout(function () { status.textContent = ''; delete status.dataset.state; }, 5000);
    }
    function legacyCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;opacity:0;pointer-events:none';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { /* refused */ }
      ta.remove();
      return ok;
    }
    function selectAddress() {
      var range = document.createRange();
      range.selectNodeContents(btn.querySelector('.email-address'));
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    }
    function copied() {
      say('ok');
      btn.classList.add('is-copied');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { btn.classList.remove('is-copied'); }, 1800);
    }
    function fallback() {
      if (legacyCopy(btn.dataset.email)) { copied(); return; }
      selectAddress();
      say('fail');
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(btn.dataset.email).then(copied, fallback);
      } else {
        fallback();
      }
    });

    I18n.onChange(function () { if (status.dataset.state) say(status.dataset.state); });
  }());

  /* ---- footer year + first reveal pass --------------------------------- */
  $('#year').textContent = new Date().getFullYear();
  observeReveals(document);

  /* Everything is now rendered in the chosen language: show the page. */
  document.documentElement.classList.remove('i18n-pending');
}());
