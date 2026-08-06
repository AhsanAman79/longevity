/* L8ngevity — Interaktionen */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Intro / Preloader ---- */
  (function initIntro() {
    var intro = document.getElementById('intro');
    if (!intro) return;
    // Intro wird bewusst IMMER gezeigt — auch bei prefers-reduced-motion (erzwungen auf Wunsch).
    document.body.classList.add('intro-active');
    var finished = false;
    function endIntro() {
      if (finished) return;
      finished = true;
      document.body.classList.remove('intro-active');
      intro.style.animation = 'none';
      intro.style.transition = 'opacity .45s var(--ease), visibility .45s';
      intro.style.opacity = '0';
      intro.style.visibility = 'hidden';
      setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 500);
    }
    // Sequenz endet per CSS bei ~2.8s → danach aufräumen & Scroll freigeben
    var t = setTimeout(endIntro, 2850);
    // Klick/Tap überspringt das Intro
    intro.addEventListener('click', function () { clearTimeout(t); endIntro(); });
  })();

  /* ---- Lenis Smooth-Scroll (falls geladen) ---- */
  var lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  /* ---- Anker-Links weich scrollen + Mobile-Menü schließen ---- */
  var links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(el, { offset: -80 });
      else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---- Nav: kompakter Zustand beim Scrollen ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('scrolled', y > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile-Menü ---- */
  var burger = document.getElementById('burger');
  var menu = document.querySelector('.nav-links');
  function closeMenu() {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('open', !open);
    });
  }

  /* ---- Reveal-on-Scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Count-up Zähler ---- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString('de-DE') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---- Scroll-Fortschritt ---- */
  var bar = document.getElementById('progress');
  function progress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();

  /* ---- Scroll-to-Top-Button ---- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    function toggleToTop() {
      var y = window.scrollY || document.documentElement.scrollTop;
      toTop.classList.toggle('show', y > 600);
    }
    window.addEventListener('scroll', toggleToTop, { passive: true });
    toggleToTop();
    toTop.addEventListener('click', function () {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---- Cursor-Glow (nur feine Zeiger) ---- */
  var glow = document.getElementById('cursorGlow');
  if (glow && !reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var gx = 0, gy = 0, cx = 0, cy = 0, active = false;
    window.addEventListener('mousemove', function (e) {
      gx = e.clientX; gy = e.clientY;
      if (!active) { active = true; document.body.classList.add('has-cursor'); }
    });
    (function loop() {
      cx += (gx - cx) * 0.15; cy += (gy - cy) * 0.15;
      glow.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---- Jahr im Footer ---- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Kontaktformular ---- */
  (function initForm() {
    var form = document.getElementById('applyForm');
    if (!form) return;
    // Absende-Endpunkt: LEER = E-Mail-Fallback (mailto). Sobald ein Dienst/eigener Handler
    // eingerichtet ist, hier dessen URL eintragen (z. B. Formspree/Web3Forms/eigener Endpoint).
    var CONTACT_ENDPOINT = '';
    var CONTACT_MAILTO = 'kontakt@l8ngevity.de';
    var statusEl = document.getElementById('formStatus');
    function setStatus(msg, state) {
      if (!statusEl) return;
      statusEl.textContent = msg || '';
      statusEl.classList.toggle('ok', state === 'ok');
      statusEl.classList.toggle('err', state === 'err');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = form.querySelector('[name="_gotcha"]');
      if (hp && hp.value) return; // Spam-Bot: still verwerfen
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      // Fallback ohne Backend: vorbefüllte E-Mail öffnen
      if (!CONTACT_ENDPOINT) {
        var tier = data.get('tier') || '';
        var subj = encodeURIComponent('Anfrage Mitgliedschaft' + (tier ? ' · ' + tier : ''));
        var body = encodeURIComponent(
          'Name: ' + (data.get('vorname') || '') + ' ' + (data.get('nachname') || '') + '\n' +
          'E-Mail: ' + (data.get('email') || '') + '\n' +
          'Interesse: ' + tier + '\n\n' +
          (data.get('nachricht') || '')
        );
        window.location.href = 'mailto:' + CONTACT_MAILTO + '?subject=' + subj + '&body=' + body;
        setStatus('Dein E-Mail-Programm öffnet sich mit der Anfrage. Falls nicht, schreibe an ' + CONTACT_MAILTO + '.', 'ok');
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      var label = btn ? btn.innerHTML : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Wird gesendet …'; }
      setStatus('Wird gesendet …');
      fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function () {
          form.reset();
          setStatus('Danke — deine Anfrage ist eingegangen. Wir melden uns persönlich.', 'ok');
        })
        .catch(function () {
          setStatus('Senden fehlgeschlagen. Bitte schreibe direkt an ' + CONTACT_MAILTO + '.', 'err');
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.innerHTML = label; }
        });
    });
  })();
})();
