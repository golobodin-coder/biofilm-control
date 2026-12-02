/* ==========================================================================
   Foodborne Biofilm Control — interaction layer
   Deliberately small: scroll progress, reveal on scroll, library filter,
   active nav link, back-to-top. No dependencies, all reads batched into a
   single requestAnimationFrame tick so scrolling stays smooth on a phone.
   ========================================================================== */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var progressBar = document.getElementById('progressBar');
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');

  /* ---------------------------------------------------------------- reveal */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;

        // Stagger siblings inside the same grid so cards cascade in.
        var index = 0;
        var parent = el.parentElement;
        if (parent) {
          var kids = parent.children;
          for (var i = 0; i < kids.length; i++) {
            var kid = kids[i];
            if (kid.classList && kid.classList.contains('reveal')) {
              if (kid === el) break;
              index++;
            }
          }
        }
        var delay = Math.min(index, 5) * 60;
        el.style.transitionDelay = delay + 'ms';

        el.classList.add('is-in');
        revealObserver.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------- scroll plumbing */

  var ticking = false;
  var docHeight = 1;

  function measure() {
    docHeight = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
  }

  function onScrollFrame() {
    ticking = false;

    var y = window.pageYOffset || document.documentElement.scrollTop;

    if (progressBar) {
      var pct = Math.min(100, Math.max(0, (y / docHeight) * 100));
      progressBar.style.width = pct.toFixed(2) + '%';
    }

    if (nav) {
      nav.classList.toggle('is-scrolled', y > 24);
    }

    if (toTop) {
      toTop.classList.toggle('is-visible', y > window.innerHeight * 0.85);
    }

    updateActiveLink(y);
  }

  function requestTick() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', function () {
    measure();
    requestTick();
  }, { passive: true });

  window.addEventListener('load', function () {
    measure();
    requestTick();
  });

  /* -------------------------------------------------------- active section */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute('href');
      if (!id || id.charAt(0) !== '#') return null;
      var el = document.getElementById(id.slice(1));
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  function updateActiveLink(y) {
    if (!sections.length) return;

    var probe = y + window.innerHeight * 0.34;
    var current = null;

    sections.forEach(function (s) {
      if (s.el.offsetTop <= probe) current = s;
    });

    sections.forEach(function (s) {
      s.link.classList.toggle('is-current', s === current);
    });
  }

  /* ------------------------------------------------------------- back to top */

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ---------------------------------------------------------- library filter */

  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var refs = Array.prototype.slice.call(document.querySelectorAll('.ref'));
  var countEl = document.getElementById('filterCount');

  function applyFilter(filter) {
    var shown = 0;

    refs.forEach(function (ref) {
      var tags = (ref.getAttribute('data-tags') || '').split(/\s+/);
      var match = filter === 'all' || tags.indexOf(filter) !== -1;
      ref.classList.toggle('is-hidden', !match);
      if (match) shown++;
    });

    if (countEl) {
      countEl.textContent = filter === 'all'
        ? 'Showing all ' + shown + ' papers'
        : 'Showing ' + shown + ' of ' + refs.length + ' papers';
    }

    measure();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      applyFilter(chip.getAttribute('data-filter') || 'all');
    });
  });

  if (refs.length) {
    measure();
    applyFilter('all');
  }

  /* ------------------------------------------------------- initial paint */

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  measure();
  onScrollFrame();
})();
