/* =====================================================================
 * Swastik Food Zone — site behaviour (vanilla JS, no dependencies)
 * Content comes from js/config.js (window.SFZ_CONFIG).
 * ===================================================================== */
(function () {
  'use strict';

  var CFG = window.SFZ_CONFIG || {};
  var B = CFG.business || {};
  var doc = document;
  var $ = function (sel, root) { return (root || doc).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); };
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Helpers ---------------- */
  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isDirectSrc(name) { return /[\/.]/.test(name); }

  /** <picture> markup for an optimised image name, or a plain <img> for direct URLs. */
  function picture(name, alt, sizes, opts) {
    opts = opts || {};
    var cls = opts.cls || 'h-full w-full object-cover';
    var loading = opts.eager ? '' : ' loading="lazy"';
    var w = opts.width || 1280, h = opts.height || 960;
    if (isDirectSrc(name)) {
      return '<img src="' + esc(name) + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" class="' + cls + '"' + loading + ' decoding="async" />';
    }
    var base = 'assets/images/' + name;
    return '<picture>' +
      '<source type="image/avif" srcset="' + base + '-640.avif 640w, ' + base + '-1280.avif 1280w" sizes="' + sizes + '" />' +
      '<source type="image/webp" srcset="' + base + '-640.webp 640w, ' + base + '-1280.webp 1280w" sizes="' + sizes + '" />' +
      '<img src="' + base + '-1280.webp" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" class="' + cls + '"' + loading + ' decoding="async" />' +
      '</picture>';
  }
  function largeSrc(name) { return isDirectSrc(name) ? name : 'assets/images/' + name + '-1280.webp'; }

  function waLink(message) {
    return 'https://wa.me/' + (B.whatsapp || '') + '?text=' + encodeURIComponent(message || B.whatsappMessage || '');
  }
  function directionsLink() {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(B.mapsQuery || B.name || '');
  }
  function formatTime(hhmm) {
    if (!hhmm) return '';
    var p = hhmm.split(':'), h = parseInt(p[0], 10), m = p[1] || '00';
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m + ' ' + ampm;
  }
  function categoryName(id) {
    var c = (CFG.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
  }

  /* ---------------- Business details → page ---------------- */
  function bindBusiness() {
    var a = B.address || {};
    var hours = B.hours || {};
    var text = {
      phoneDisplay: B.phoneDisplay,
      igHandle: B.instagram && B.instagram.handle,
      openTime: formatTime(hours.open),
      hoursDays: hours.days,
      hoursRange: hours.close ? formatTime(hours.open) + ' – ' + formatTime(hours.close) : 'Opens at ' + formatTime(hours.open),
      addressShort: [a.line1, a.line2, a.city].filter(Boolean).join(', '),
    };
    $$('[data-text]').forEach(function (el) {
      var key = el.getAttribute('data-text');
      if (key === 'addressFull') {
        var multi = el.tagName === 'SPAN';
        var parts = [esc(a.line1) + ',', esc(a.line2) + ',', esc(a.city) + ', ' + esc(a.state) + ' – ' + esc(a.postalCode) + ', ' + esc(a.country)];
        el.innerHTML = parts.join(multi ? '<br />' : ' ');
      } else if (text[key]) {
        el.textContent = text[key];
      }
    });
    var links = {
      tel: 'tel:' + B.phone,
      whatsapp: waLink(),
      directions: directionsLink(),
      instagram: B.instagram && B.instagram.url,
    };
    $$('[data-link]').forEach(function (el) {
      var href = links[el.getAttribute('data-link')];
      if (href) el.setAttribute('href', href);
    });

    var map = $('#map-frame');
    if (map && B.mapsQuery) {
      var src = 'https://www.google.com/maps?q=' + encodeURIComponent(B.mapsQuery) + '&output=embed';
      if (map.getAttribute('src') !== src) map.setAttribute('src', src);
    }

    // Opening hours / live status (Indian Standard Time)
    var note = $('#hours-note'), status = $('#open-status');
    if (hours.close) {
      if (note) note.hidden = true;
      if (status) {
        var now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
        var toMin = function (t) { var p = t.split(':'); return (+p[0]) * 60 + (+p[1]); };
        var n = toMin(now), o = toMin(hours.open), c = toMin(hours.close);
        var open = c > o ? (n >= o && n < c) : (n >= o || n < c); // supports past-midnight closing
        status.textContent = open ? '● Open now' : '● Closed now';
        status.className = 'rounded-full px-3 py-1.5 text-xs font-semibold ' + (open ? 'bg-[#E7F6EC] text-[#0F7A33]' : 'bg-ink/[.06] text-body/70');
      }
    }
    var year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------------- Categories (specialties) ---------------- */
  function renderCategories() {
    var grid = $('#category-grid');
    if (!grid) return;
    var cats = CFG.categories || [];
    grid.innerHTML = cats.map(function (c, i) {
      var feature = i === 0;
      var wide = i >= 5;
      var size = feature ? 'md:col-span-2 md:h-[380px] lg:row-span-2 lg:h-auto' : (wide ? 'lg:col-span-2' : '');
      return '<a href="#menu" data-category="' + esc(c.id) + '" class="cat-card zoom-img reveal group relative flex h-[340px] w-[78%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[28px] bg-ink text-white min-[480px]:w-[60%] md:h-[280px] md:w-auto lg:h-auto ' + size + '" style="--d:' + (i * 70) + '" aria-label="' + esc(c.name) + ' — view on menu">' +
        '<div class="absolute inset-0">' + picture(c.image, '', feature ? '(min-width: 1024px) 50vw, (min-width: 768px) 100vw, 80vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 80vw') + '</div>' +
        '<div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/0"></div>' +
        '<div class="relative flex items-end justify-between gap-4 p-6 sm:p-7">' +
          '<div>' +
            '<span class="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">0' + (i + 1) + '</span>' +
            '<h3 class="mt-2 font-semibold tracking-tight ' + (feature ? 'text-3xl sm:text-4xl' : 'text-2xl') + '">' + esc(c.name) + '</h3>' +
            '<p class="cat-desc mt-2 max-w-xs text-sm leading-relaxed text-white/75">' + esc(c.description) + '</p>' +
          '</div>' +
          '<span class="cat-arrow flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur" aria-hidden="true"><span class="icon h-5 w-5" data-icon="arrow-right"></span></span>' +
        '</div>' +
      '</a>';
    }).join('');

    var foot = $('#footer-categories');
    if (foot) {
      foot.innerHTML = cats.map(function (c) {
        return '<li><a class="footer-link" href="#menu" data-category="' + esc(c.id) + '">' + esc(c.name) + '</a></li>';
      }).join('');
    }
  }

  /* ---------------- Menu ---------------- */
  var currentFilter = 'all';

  function renderMenu() {
    var filters = $('#menu-filters'), grid = $('#menu-grid');
    if (!filters || !grid) return;
    var items = CFG.menu || [];
    var cats = [{ id: 'all', name: 'All' }].concat(CFG.categories || []);

    filters.innerHTML = cats.map(function (c) {
      var count = c.id === 'all' ? items.length : items.filter(function (m) { return m.category === c.id; }).length;
      return '<button type="button" class="chip" data-filter="' + esc(c.id) + '" aria-pressed="' + (c.id === 'all') + '">' + esc(c.name) + ' <span class="chip-count">' + count + '</span></button>';
    }).join('');

    grid.innerHTML = items.map(function (m) {
      var hasPrice = m.price !== null && m.price !== undefined && m.price !== '';
      var price = hasPrice
        ? '<span class="text-xl font-semibold tracking-tight">' + esc(CFG.currency || '₹') + esc(m.price) + '</span>'
        : '<span class="text-sm text-body/50">Price on request</span>';
      var badge = m.badge
        ? '<span class="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink shadow-soft"><span class="icon h-3.5 w-3.5" data-icon="star"></span>' + esc(m.badge) + '</span>'
        : '';
      var veg = m.veg !== false
        ? '<span class="veg-mark" role="img" aria-label="Vegetarian"></span>'
        : '';
      return '<article class="menu-card is-entering group flex flex-col overflow-hidden rounded-[24px] bg-white shadow-soft ring-1 ring-ink/[.04]" data-category="' + esc(m.category) + '">' +
        '<div class="zoom-img relative aspect-[4/3] overflow-hidden bg-paper">' +
          picture(m.image, m.name, '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw') + badge +
        '</div>' +
        '<div class="flex flex-1 flex-col p-6 sm:p-7">' +
          '<div class="flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-body/45">' + veg + esc(categoryName(m.category)) + '</div>' +
          '<h3 class="mt-3 text-xl font-semibold leading-snug tracking-tight">' + esc(m.name) + '</h3>' +
          '<p class="mb-6 mt-2 text-[0.95rem] leading-relaxed text-body/60">' + esc(m.description) + '</p>' +
          '<div class="mt-auto flex items-center justify-between gap-3 border-t border-ink/[.07] pt-4">' + price +
            '<a href="' + esc(waLink('Hello Swastik Food Zone! I would like to know more about the ' + m.name + '.')) + '" target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-1 text-sm font-semibold text-ink transition-colors hover:text-gold-deep" aria-label="Ask about ' + esc(m.name) + ' on WhatsApp">Ask us <span class="icon h-4 w-4" data-icon="arrow-up-right"></span></a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (btn) setFilter(btn.getAttribute('data-filter'));
    });

    // First reveal: stagger cards in when the grid scrolls into view.
    onVisible(grid, function () { showCards(visibleCards(), true); }, '0px 0px -10% 0px');
  }

  function visibleCards() { return $$('#menu-grid .menu-card').filter(function (c) { return !c.hidden; }); }

  function showCards(cards, stagger) {
    cards.forEach(function (card, i) {
      card.style.transitionDelay = stagger && !reducedMotion.matches ? Math.min(i, 8) * 70 + 'ms' : '0ms';
      card.classList.remove('is-entering');
    });
    setTimeout(function () { cards.forEach(function (c) { c.style.transitionDelay = ''; }); }, 1400);
  }

  function setFilter(id) {
    var grid = $('#menu-grid');
    if (!grid) return;
    if (!(CFG.categories || []).some(function (c) { return c.id === id; })) id = 'all';
    $$('#menu-filters [data-filter]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === id));
    });
    var active = $('#menu-filters [aria-pressed="true"]');
    if (active && active.scrollIntoView && window.innerWidth < 768) {
      var bar = $('#menu-filters');
      bar.scrollTo({ left: active.offsetLeft - bar.clientWidth / 2 + active.clientWidth / 2, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
    if (id === currentFilter) return;
    currentFilter = id;

    var cards = $$('.menu-card', grid);
    var leaving = cards.filter(function (c) { return !c.hidden; });
    leaving.forEach(function (c) { c.classList.add('is-leaving'); });

    setTimeout(function () {
      var shown = [];
      cards.forEach(function (c) {
        var match = id === 'all' || c.getAttribute('data-category') === id;
        c.classList.remove('is-leaving');
        c.hidden = !match;
        if (match) { c.classList.add('is-entering'); shown.push(c); }
      });
      void grid.offsetHeight; // reflow so the entering state is painted
      requestAnimationFrame(function () { showCards(shown, true); });
      var status = $('#menu-status');
      if (status) status.textContent = 'Showing ' + shown.length + ' ' + (id === 'all' ? 'dishes' : categoryName(id) + ' dishes');
    }, reducedMotion.matches ? 0 : 280);
  }

  // Any link with data-category (category cards, footer) filters the menu.
  doc.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-category]');
    if (link) setFilter(link.getAttribute('data-category'));
  });

  /* ---------------- Gallery + lightbox ---------------- */
  var gallery = CFG.gallery || [];
  var lbIndex = 0, lbReturnFocus = null;

  function renderGallery() {
    var grid = $('#gallery-grid');
    if (!grid) return;
    // Bento grid tiles: large = 2×2, tall = 1×2, wide = 2×1, square = 1×1
    var span = { large: 'col-span-2 row-span-2', tall: 'row-span-2', wide: 'col-span-2', square: '' };
    grid.innerHTML = gallery.map(function (g, i) {
      var big = g.shape === 'large' || g.shape === 'wide';
      return '<button type="button" class="gallery-item zoom-img reveal group relative block h-full w-full overflow-hidden rounded-2xl bg-paper sm:rounded-3xl ' + (span[g.shape] || '') + '" data-index="' + i + '" style="--d:' + (i % 4) * 80 + '" aria-label="Open photo: ' + esc(g.alt) + '">' +
        picture(g.image, g.alt, big ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw') +
        '<span class="g-overlay absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-sm font-medium text-white">' +
          '<span class="hidden sm:inline">' + esc(g.alt) + '</span>' +
          '<span class="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink"><span class="icon h-4 w-4" data-icon="zoom-in"></span></span>' +
        '</span>' +
      '</button>';
    }).join('');
    grid.addEventListener('click', function (e) {
      var item = e.target.closest('.gallery-item');
      if (item) openLightbox(+item.getAttribute('data-index'), item);
    });
  }

  function lbShow(i) {
    var lb = $('#lightbox');
    lbIndex = (i + gallery.length) % gallery.length;
    var g = gallery[lbIndex];
    var img = $('.lb-img', lb);
    img.style.opacity = '0';
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      img.src = pre.src;
      img.alt = g.alt;
      img.style.opacity = '1';
    };
    pre.src = largeSrc(g.image);
    $('.lb-caption', lb).textContent = g.alt + '  ·  ' + (lbIndex + 1) + ' / ' + gallery.length;
  }
  function openLightbox(i, trigger) {
    var lb = $('#lightbox');
    lbReturnFocus = trigger || doc.activeElement;
    lbShow(i);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    doc.body.style.overflow = 'hidden';
    setTimeout(function () { $('.lb-close', lb).focus(); }, 50);
  }
  function closeLightbox() {
    var lb = $('#lightbox');
    if (!lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = '';
    if (lbReturnFocus) lbReturnFocus.focus({ preventScroll: true });
  }
  function initLightbox() {
    var lb = $('#lightbox');
    if (!lb) return;
    $('.lb-close', lb).addEventListener('click', closeLightbox);
    $('.lb-prev', lb).addEventListener('click', function () { lbShow(lbIndex - 1); });
    $('.lb-next', lb).addEventListener('click', function () { lbShow(lbIndex + 1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lb-figure')) closeLightbox();
    });
    doc.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      else if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      else if (e.key === 'Tab') trapFocus(e, lb);
    });
    var startX = null;
    lb.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  function trapFocus(e, container) {
    var f = $$('a[href], button:not([disabled])', container).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- Instagram ---------------- */
  function renderInstagram() {
    var box = $('#instagram-feed');
    if (!box) return;
    var ig = CFG.instagram || {};
    var posts = (ig.posts || []).filter(function (p) { return p && /^https:\/\/(www\.)?instagram\.com\//.test(p.url); }).slice(0, 5);
    var profile = (B.instagram && B.instagram.url) || 'https://www.instagram.com/';
    var handle = (B.instagram && B.instagram.handle) || '';

    if (!posts.length) {
      box.innerHTML =
        '<div class="reveal relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-14">' +
          '<div class="hero-glow pointer-events-none absolute -right-24 -top-24 h-96 w-96"></div>' +
          '<div class="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">' +
            '<div class="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">' +
              '<span class="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white p-2 ring-2 ring-gold ring-offset-4 ring-offset-ink"><img src="assets/brand/logo.png" alt="" width="274" height="112" class="w-full" loading="lazy" /></span>' +
              '<div class="min-w-0"><p class="break-words text-xl font-semibold tracking-tight sm:text-2xl">@' + esc(handle) + '</p>' +
              '<p class="mt-1 text-white/60">Fresh plates, new favourites and everyday moments — straight from our kitchen to your feed.</p></div>' +
            '</div>' +
            '<a href="' + esc(profile) + '" target="_blank" rel="noopener" class="btn-gold shrink-0"><span class="icon h-5 w-5" data-icon="instagram"></span> See Our Latest Posts</a>' +
          '</div>' +
        '</div>';
      return;
    }

    if (ig.mode === 'manual') {
      box.innerHTML = '<div class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">' + posts.map(function (p, i) {
        return '<a href="' + esc(p.url) + '" target="_blank" rel="noopener" class="zoom-img reveal group relative aspect-square overflow-hidden rounded-2xl bg-ink" style="--d:' + i * 80 + '" aria-label="View Instagram post' + (p.alt ? ': ' + esc(p.alt) : '') + '">' +
          picture(p.image, p.alt || 'Instagram post by Swastik Food Zone', '(min-width: 1024px) 20vw, 48vw') +
          '<span class="absolute inset-0 flex items-center justify-center bg-ink/45 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"><span class="icon h-8 w-8" data-icon="instagram"></span></span>' +
        '</a>';
      }).join('') + '</div>';
      return;
    }

    // Official Instagram embeds (loaded lazily when the section approaches).
    box.innerHTML = '<div class="grid justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-3">' + posts.map(function (p) {
      return '<blockquote class="instagram-media w-full" data-instgrm-permalink="' + esc(p.url) + '" data-instgrm-version="14" style="background:#fff;border:0;border-radius:24px;margin:0;max-width:540px;min-width:280px;width:100%;box-shadow:0 12px 32px -12px rgba(8,8,8,.12)">' +
        '<a href="' + esc(p.url) + '" target="_blank" rel="noopener" class="flex min-h-[320px] items-center justify-center gap-2 p-6 text-sm font-medium text-ink">View this post on Instagram</a>' +
      '</blockquote>';
    }).join('') + '</div>';
    onVisible(box, function () {
      var s = doc.createElement('script');
      s.src = 'https://www.instagram.com/embed.js';
      s.async = true;
      doc.body.appendChild(s);
    }, '400px 0px');
  }

  /* ---------------- Header, nav, mobile menu ---------------- */
  function initHeader() {
    var header = $('#site-header');
    var toTop = $('#back-to-top');
    var ticking = false;
    function update() {
      var y = window.scrollY;
      header.classList.toggle('is-solid', y > 40);
      if (toTop) toTop.classList.toggle('is-visible', y > window.innerHeight * 0.9);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    if (toTop) toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      var logo = $('#site-header a');
      if (logo) logo.focus({ preventScroll: true });
    });

    // Active section highlighting
    var links = $$('#site-header .nav-link');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id === 'specialties' ? 'about' : (en.target.id === 'why' || en.target.id === 'instagram' ? null : en.target.id);
          if (!id) return;
          links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(function (s) { io.observe(s); });
    }
  }

  function initMobileMenu() {
    var btn = $('.menu-toggle'), panel = $('#mobile-menu');
    if (!btn || !panel) return;
    var outside = [$('#main'), $('footer'), $('#whatsapp-fab'), $('#back-to-top')];
    function setOpen(open) {
      doc.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      outside.forEach(function (el) { if (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
      if (open) setTimeout(function () { var first = $('a', panel); if (first) first.focus(); }, 80);
    }
    btn.addEventListener('click', function () { setOpen(!doc.body.classList.contains('menu-open')); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    doc.addEventListener('keydown', function (e) {
      if (!doc.body.classList.contains('menu-open')) return;
      if (e.key === 'Escape') { setOpen(false); btn.focus(); }
      if (e.key === 'Tab') {
        var f = [btn].concat($$('a[href]', panel));
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && doc.body.classList.contains('menu-open')) setOpen(false); });
  }

  /* ---------------- Scroll reveal ---------------- */
  function onVisible(el, cb, margin) {
    if (!('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); cb(); }
    }, { rootMargin: margin || '0px' });
    io.observe(el);
  }

  function initReveal() {
    var els = $$('.reveal, .reveal-img');
    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Subtle parallax (desktop/tablet only) ---------------- */
  function initParallax() {
    var els = $$('[data-parallax]');
    if (!els.length) return;
    var active = false, ticking = false;
    function enabled() { return !reducedMotion.matches && window.innerWidth >= 768; }
    function frame() {
      var vh = window.innerHeight;
      els.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-parallax'));
        el.style.transform = 'translate3d(0,' + (-offset).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    function onScroll() { if (active && !ticking) { ticking = true; requestAnimationFrame(frame); } }
    function check() {
      active = enabled();
      if (!active) els.forEach(function (el) { el.style.transform = ''; });
      else frame();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', check);
    check();
  }

  /* ---------------- Boot ---------------- */
  bindBusiness();
  renderCategories();
  renderMenu();
  renderGallery();
  renderInstagram();
  if (window.SFZIcons) window.SFZIcons.render();
  initHeader();
  initMobileMenu();
  initLightbox();
  initReveal();
  initParallax();
  requestAnimationFrame(function () { doc.body.classList.add('is-loaded'); });
})();
