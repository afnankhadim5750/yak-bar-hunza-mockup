(function () {
  'use strict';

  /* ---- mobile menu: instant toggle, no transition ---- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.hasAttribute('hidden');
      if (open) {
        menu.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
      } else {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---- nav highlight while scrolling ---- */
  var navLinks = document.querySelectorAll('.site-nav a');
  var sections = Array.prototype.slice.call(navLinks).map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = '#' + e.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  /* ---- lightbox ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var box = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  var cap = document.getElementById('lightbox-caption');
  var idx = 0;
  function show(i) {
    idx = (i + items.length) % items.length;
    var it = items[idx];
    img.src = it.getAttribute('data-full');
    img.alt = it.querySelector('img').alt;
    cap.textContent = it.getAttribute('data-caption');
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
  }
  items.forEach(function (it, i) {
    it.addEventListener('click', function () { show(i); });
  });
  document.getElementById('lightbox-close').addEventListener('click', close);
  document.getElementById('lightbox-prev').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('lightbox-next').addEventListener('click', function () { show(idx + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  /* ---- WhatsApp enquiry form ---- */
  var form = document.getElementById('wa-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('wa-name').value.trim();
      var when = document.getElementById('wa-when').value.trim();
      var party = document.getElementById('wa-party').value.trim();
      var msg = document.getElementById('wa-msg').value.trim();
      var lines = ['Hello Yak Bar Hunza,', ''];
      if (name) lines.push('My name is ' + name + '.');
      if (when) lines.push('We plan to come: ' + when + '.');
      if (party) lines.push('Party size: ' + party + '.');
      if (msg) lines.push('', msg);
      lines.push('', 'Could you confirm your opening hours and whether the yak burger is available? Thank you.');
      window.open('https://wa.me/923405747911?text=' + encodeURIComponent(lines.join('\n')), '_blank');
    });
  }

  /* ---- reveal on scroll (subtle; respects reduced motion) ---- */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    var revealEls = document.querySelectorAll('.burger-split, .burger-cards, .counter-card, .fort-split, .why-card, .valley-card, .gallery-item, .know-card, .acc-item, .visit-grid, .why-photo');
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    var robs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); robs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { robs.observe(el); });
  }
})();
