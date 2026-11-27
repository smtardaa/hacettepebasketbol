/* Hacettepe Basketbol Kulübü – etkileşimler
   Site JS olmadan da tamamen kullanılabilir; bu dosya yalnızca deneyimi iyileştirir. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Mobil menü ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var toggleLabel = toggle && toggle.querySelector('.visually-hidden');

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (toggleLabel) toggleLabel.textContent = open ? 'Menüyü kapat' : 'Menüyü aç';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setMenu(false);
    });
    window.matchMedia('(min-width: 801px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Aktif menü bağlantısı ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Kaydırınca beliren kartlar ---------- */
  var revealItems = document.querySelectorAll('.section-head, .value-card, .team-card, .coach-card, .contact-card');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-visible');
          revealer.unobserve(el);
          // Animasyon bitince sınıfları kaldır; kartların kendi hover efektleri çalışsın
          el.addEventListener('transitionend', function done(ev) {
            if (ev.target !== el || ev.propertyName !== 'opacity') return;
            el.classList.remove('reveal', 'is-visible');
            el.removeEventListener('transitionend', done);
          });
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach(function (el) {
      el.classList.add('reveal');
      revealer.observe(el);
    });
  }

  /* ---------- Fotoğraf görüntüleyici ---------- */
  var dialog = document.getElementById('lightbox');
  var photos = Array.prototype.slice.call(document.querySelectorAll('.team-photo'));

  if (dialog && typeof dialog.showModal === 'function' && photos.length) {
    var lbImg = dialog.querySelector('img');
    var lbCap = dialog.querySelector('figcaption');
    var current = 0;
    var lastTrigger = null;

    var show = function (index) {
      current = (index + photos.length) % photos.length;
      var btn = photos[current];
      var thumb = btn.querySelector('img');
      var card = btn.closest('.team-card');
      var title = card.querySelector('h3').textContent;
      var meta = card.querySelector('.team-meta');
      lbImg.src = btn.getAttribute('data-full');
      lbImg.alt = thumb.alt;
      lbImg.width = thumb.naturalWidth || thumb.width;
      lbImg.height = thumb.naturalHeight || thumb.height;
      lbCap.textContent = title + (meta ? ' · ' + meta.textContent : '') + '  (' + (current + 1) + '/' + photos.length + ')';
    };

    photos.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        lastTrigger = btn;
        show(i);
        dialog.showModal();
      });
    });

    dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('.lightbox-prev').addEventListener('click', function () { show(current - 1); });
    dialog.querySelector('.lightbox-next').addEventListener('click', function () { show(current + 1); });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    });
    // Arka plana tıklayınca kapat
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      // Odağı en son görüntülenen fotoğrafın butonuna geri ver
      (photos[current] || lastTrigger).focus();
    });
  } else {
    // <dialog> desteklenmiyorsa fotoğrafı yeni sekmede aç
    photos.forEach(function (btn) {
      btn.addEventListener('click', function () { window.open(btn.getAttribute('data-full'), '_blank', 'noopener'); });
    });
  }

  /* ---------- Telif yılı ---------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
