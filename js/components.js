/**
 * SAMB Interactive Components
 * Handles FAQ accordion, hero quick panel, sitewide search, accessibility controls,
 * language toggle, gallery lightbox, filters, form validation, and back-to-top.
 */
(function () {
  'use strict';

  var SITE_INDEX = [
    { title: 'Laman Utama', cat: 'Utama', url: 'index.html', keywords: 'utama samb beranda home' },
    { title: 'Pembayaran Bil', cat: 'Perkhidmatan · Bil & Pembayaran', url: 'pages/pembayaran-bil.html', keywords: 'bayar bil jompay fpx e-billing bank islam cimb maybank2u' },
    { title: 'Semakan Bil', cat: 'Perkhidmatan · Bil & Pembayaran', url: 'pages/semakan-bil.html', keywords: 'semak bil akaun 10 digit penyata baki' },
    { title: 'Kadar Tarif Air Negeri Melaka', cat: 'Perkhidmatan · Bil & Pembayaran', url: 'pages/kadar-tarif-air.html', keywords: 'tarif kadar domestik komersial harga air' },
    { title: 'Info Gangguan Air', cat: 'Perkhidmatan · Operasi', url: 'pages/info-gangguan-air.html', keywords: 'gangguan air berjadual notis ayer keroh bukit katil' },
    { title: 'Permohonan Bekalan Air Baru', cat: 'Perkhidmatan · Sambungan & Meter', url: 'pages/permohonan-bekalan-air-baru.html', keywords: 'mohon bekalan baru meter tukar nama dokumen' },
    { title: 'Penyambungan Semula', cat: 'Perkhidmatan · Sambungan & Meter', url: 'pages/penyambungan-semula.html', keywords: 'sambung semula tunggakan bayaran bil' },
    { title: 'Pemotongan Bekalan Air', cat: 'Perkhidmatan · Sambungan & Meter', url: 'pages/pemotongan-bekalan-air.html', keywords: 'potong bekalan penamatan akaun' },
    { title: 'Ujian Meter', cat: 'Perkhidmatan · Sambungan & Meter', url: 'pages/ujian-meter.html', keywords: 'uji meter bacaan tinggi rosak' },
    { title: 'Senarai Tukang Paip', cat: 'Perkhidmatan · Sokongan & Komitmen', url: 'pages/senarai-tukang-paip.html', keywords: 'tukang paip berdaftar berlesen span' },
    { title: 'Piagam Pelanggan', cat: 'Perkhidmatan · Sokongan & Komitmen', url: 'pages/piagam-pelanggan.html', keywords: 'piagam pelanggan komitmen masa perkhidmatan' },
    { title: 'Aduan Awam (e-Aduan & Talian 15800)', cat: 'Aduan', url: 'pages/aduan-awam.html', keywords: 'aduan awam paip bocor tekanan rendah 15800 whatsapp' },
    { title: 'Tentang SAMB', cat: 'Info Korporat', url: 'pages/tentang-samb.html', keywords: 'tentang samb profil korporat' },
    { title: 'Latar Belakang SAMB', cat: 'Info Korporat · Tentang SAMB', url: 'pages/latar-belakang-samb.html', keywords: 'sejarah lembaga air melaka 1971 2006 pengkorporatan' },
    { title: 'Visi & Misi SAMB', cat: 'Info Korporat · Tentang SAMB', url: 'pages/visi-misi-samb.html', keywords: 'visi misi objektif nilai teras' },
    { title: 'Carta Organisasi SAMB', cat: 'Info Korporat · Tentang SAMB', url: 'pages/carta-organisasi-samb.html', keywords: 'carta organisasi struktur jabatan' },
    { title: 'Pengurusan SAMB', cat: 'Info Korporat · Tentang SAMB', url: 'pages/pengurusan-samb.html', keywords: 'pengurusan kanan lembaga pengarah ceo' },
    { title: 'Polisi SAMB', cat: 'Info Korporat · Tentang SAMB', url: 'pages/polisi-samb.html', keywords: 'polisi kualiti alam sekitar keselamatan kkm' },
    { title: 'Berita & Pengumuman', cat: 'Info Korporat · Media', url: 'pages/berita-pengumuman.html', keywords: 'berita pengumuman terkini merlimau ayer keroh durian tunggal' },
    { title: 'Buletin SAMB', cat: 'Info Korporat · Media', url: 'pages/buletin.html', keywords: 'buletin penerbitan majalah laporan' },
    { title: 'Galeri Foto', cat: 'Info Korporat · Media', url: 'pages/galeri.html', keywords: 'galeri gambar foto loji empangan' },
    { title: 'Video Korporat', cat: 'Info Korporat · Media', url: 'pages/video.html', keywords: 'video kempen kesedaran' },
    { title: 'Tender / Sebut Harga', cat: 'Peluang', url: 'pages/tender-sebut-harga.html', keywords: 'tender sebut harga perolehan kontraktor' },
    { title: 'Kerjaya di SAMB', cat: 'Peluang', url: 'pages/kerjaya.html', keywords: 'kerjaya jawatan kosong kerja' },
    { title: 'Aduan Integriti & Whistleblowing', cat: 'Integriti · Lapor', url: 'pages/aduan-integriti.html', keywords: 'whistleblowing rasuah salah laku integriti' },
    { title: 'Polisi Integriti & Anti Rasuah SAMB', cat: 'Integriti · Polisi & Etika', url: 'pages/polisi-integriti.html', keywords: 'abms iso 37001 anti rasuah integriti' },
    { title: 'Kod Etika Rakan Niaga SAMB', cat: 'Integriti · Polisi & Etika', url: 'pages/kod-etika-rakan-niaga.html', keywords: 'kod etika pembekal rakan niaga' },
    { title: 'Pekeliling Integriti', cat: 'Integriti · Polisi & Etika', url: 'pages/pekeliling-integriti.html', keywords: 'pekeliling integriti garis panduan' },
    { title: 'Info Integriti', cat: 'Integriti · Sumber', url: 'pages/info-integriti.html', keywords: 'info integriti unit integriti' },
    { title: 'Muat Turun Borang', cat: 'Integriti · Sumber', url: 'pages/muat-turun-borang.html', keywords: 'borang muat turun permohonan pdf' },
    { title: 'Galeri Integriti', cat: 'Integriti · Sumber', url: 'pages/galeri-integriti.html', keywords: 'galeri aktiviti integriti ikrar' },
    { title: 'Hubungi Kami', cat: 'Hubungi Kami', url: 'pages/hubungi-kami.html', keywords: 'hubungi wisma air jalan hang tuah 15800 whatsapp email' },
    { title: 'Soalan Lazim (FAQ)', cat: 'Pusat Bantuan', url: 'pages/soalan-lazim.html', keywords: 'soalan lazim faq bantuan pertanyaan' },
    { title: 'Peta Laman', cat: 'Utiliti', url: 'pages/peta-laman.html', keywords: 'peta laman sitemap senarai halaman' },
    { title: 'Dasar Privasi & Keselamatan', cat: 'Perundangan', url: 'pages/dasar-privasi.html', keywords: 'dasar privasi keselamatan pdpa' },
    { title: 'Portal Warga SAMB', cat: 'Dalaman', url: 'pages/warga-samb.html', keywords: 'warga samb kakitangan staf emel intranet' }
  ];

  function getBasePrefix() {
    return document.body.getAttribute('data-base') || '';
  }

  function initComponents() {
    initFaqAccordion();
    initHeroQuickPanel();
    initSearchModal();
    initAccessibilityPanel();
    initLanguageToggle();
    initFilters();
    initLightbox();
    initForms();
    initBackToTop();
  }

  function initFaqAccordion() {
    var accordions = document.querySelectorAll('.faq-accordion');
    accordions.forEach(function (acc) {
      var triggers = acc.querySelectorAll('.faq-trigger');
      triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('.faq-item');
          var isOpen = item.classList.contains('is-open');

          // Close siblings
          acc.querySelectorAll('.faq-item').forEach(function (other) {
            other.classList.remove('is-open');
            var btn = other.querySelector('.faq-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
            var icon = other.querySelector('.faq-toggle-circle');
            if (icon) icon.innerHTML = getPlusSvg();
          });

          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            var circle = item.querySelector('.faq-toggle-circle');
            if (circle) circle.innerHTML = getMinusSvg();
          }
        });
      });
    });
  }

  function getPlusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
  }

  function getMinusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
  }

  function initHeroQuickPanel() {
    var panel = document.getElementById('heroQuickPanel');
    var toggle = document.getElementById('heroPanelToggle');
    if (!panel || !toggle) return;

    toggle.addEventListener('click', function () {
      var collapsed = panel.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.textContent = collapsed ? '+' : '×';
      toggle.setAttribute('aria-label', collapsed ? 'Buka panel pautan pantas' : 'Tutup panel pautan pantas');
    });
  }

  function initSearchModal() {
    var openBtn = document.getElementById('searchOpenBtn');
    var modal = document.getElementById('searchModal');
    var closeBtn = document.getElementById('searchCloseBtn');
    var input = document.getElementById('siteSearchInput');
    var resultsEl = document.getElementById('siteSearchResults');
    if (!openBtn || !modal || !input || !resultsEl) return;

    var base = getBasePrefix();

    function renderResults(query) {
      var q = (query || '').trim().toLowerCase();
      var matches = SITE_INDEX.filter(function (item) {
        if (!q) return true;
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.cat.toLowerCase().indexOf(q) !== -1 ||
          item.keywords.toLowerCase().indexOf(q) !== -1
        );
      }).slice(0, 10);

      if (matches.length === 0) {
        resultsEl.innerHTML = '<p style="font-size:14px;color:#64748B;padding:12px 4px;">Tiada padanan ditemui untuk "' + escapeHtml(query) + '". Cuba kata kunci seperti "bil", "aduan", "tarif", atau "tender".</p>';
        return;
      }

      resultsEl.innerHTML = matches.map(function (item) {
        return (
          '<a class="search-result-item" href="' + base + item.url + '">' +
            '<div>' +
              '<div class="search-result-title">' + escapeHtml(item.title) + '</div>' +
              '<div class="search-result-cat">' + escapeHtml(item.cat) + '</div>' +
            '</div>' +
            '<span style="color:#004E9A;font-weight:700;font-size:13px;">Buka &rarr;</span>' +
          '</a>'
        );
      }).join('');
    }

    function openSearch() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      renderResults(input.value);
      setTimeout(function () { input.focus(); }, 40);
    }

    function closeSearch() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      openBtn.focus();
    }

    openBtn.addEventListener('click', openSearch);
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeSearch();
    });
    input.addEventListener('input', function () {
      renderResults(input.value);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeSearch();
      }
    });
  }

  function initAccessibilityPanel() {
    var openBtn = document.getElementById('a11yOpenBtn');
    var modal = document.getElementById('a11yModal');
    var closeBtn = document.getElementById('a11yCloseBtn');
    if (!openBtn || !modal) return;

    var STORAGE_KEY = 'samb_a11y_prefs';
    var prefs = { fontSize: 'normal', highContrast: false, grayscale: false, underline: false };

    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved) prefs = Object.assign(prefs, saved);
    } catch (e) { /* ignore storage restrictions */ }

    function applyPrefs() {
      var root = document.documentElement;
      root.classList.remove('a11y-font-lg', 'a11y-font-xl', 'a11y-high-contrast', 'a11y-grayscale', 'a11y-underline');
      if (prefs.fontSize === 'lg') root.classList.add('a11y-font-lg');
      if (prefs.fontSize === 'xl') root.classList.add('a11y-font-xl');
      if (prefs.highContrast) root.classList.add('a11y-high-contrast');
      if (prefs.grayscale) root.classList.add('a11y-grayscale');
      if (prefs.underline) root.classList.add('a11y-underline');

      modal.querySelectorAll('[data-a11y-action]').forEach(function (btn) {
        var act = btn.getAttribute('data-a11y-action');
        var active = false;
        if (act === 'font-lg') active = prefs.fontSize === 'lg';
        if (act === 'font-xl') active = prefs.fontSize === 'xl';
        if (act === 'contrast') active = prefs.highContrast;
        if (act === 'grayscale') active = prefs.grayscale;
        if (act === 'underline') active = prefs.underline;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch (e) { /* ignore */ }
    }

    applyPrefs();

    modal.querySelectorAll('[data-a11y-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-a11y-action');
        if (act === 'font-lg') prefs.fontSize = prefs.fontSize === 'lg' ? 'normal' : 'lg';
        if (act === 'font-xl') prefs.fontSize = prefs.fontSize === 'xl' ? 'normal' : 'xl';
        if (act === 'contrast') prefs.highContrast = !prefs.highContrast;
        if (act === 'grayscale') prefs.grayscale = !prefs.grayscale;
        if (act === 'underline') prefs.underline = !prefs.underline;
        if (act === 'reset') prefs = { fontSize: 'normal', highContrast: false, grayscale: false, underline: false };
        applyPrefs();
      });
    });

    openBtn.addEventListener('click', function () {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });

    function closeA11y() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      openBtn.focus();
    }

    if (closeBtn) closeBtn.addEventListener('click', closeA11y);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeA11y();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeA11y();
      }
    });
  }

  function initLanguageToggle() {
    var btns = document.querySelectorAll('.lang-btn[data-lang]');
    if (!btns.length) return;

    var DICT_EN = {
      'hotline_label': '24-Hour Hotline',
      'email_label': 'Official Email',
      'nav_home': 'Home',
      'nav_corp': 'Corporate Info',
      'nav_services': 'Services',
      'nav_complaints': 'Complaints',
      'nav_opportunities': 'Opportunities',
      'nav_integrity': 'Integrity',
      'nav_contact': 'Contact Us',
      'nav_staff': 'SAMB Staff',
      'hero_title': 'Clean Water Supply, Sustainable Future for Melaka.',
      'hero_sub': 'Syarikat Air Melaka Berhad’s continuous commitment to ensuring efficient, quality, and reliable water resource management for the people of Melaka.',
      'svc_1_title': 'e-Bill & Payment',
      'svc_1_desc': 'Check and pay your water bill online',
      'svc_2_title': 'Water Disruption Info',
      'svc_2_desc': 'Supply status and scheduled disruption timetable',
      'svc_3_title': 'Supply Application',
      'svc_3_desc': 'New account registration and name transfer',
      'svc_4_title': 'e-Complaint & 15800 Line',
      'svc_4_desc': '24-hour complaint channel and customer support',
      'about_kicker': 'ABOUT SAMB',
      'about_heading': 'Melaka Water Management Legacy Since 1971',
      'about_cta': 'Explore Background',
      'news_kicker': 'MEDIA & ANNOUNCEMENTS',
      'news_heading': 'Latest News & Announcements',
      'news_all': 'View All News',
      'faq_kicker': 'HELP CENTRE',
      'faq_heading': 'Frequently Asked Questions (FAQ)',
      'faq_help_title': 'Still Need Assistance?',
      'faq_help_cta': 'Call Hotline 15800'
    };

    var originals = {};
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      originals[el.getAttribute('data-i18n')] = el.textContent;
    });

    function setLanguage(lang) {
      document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'ms');
      btns.forEach(function (b) {
        var active = b.getAttribute('data-lang') === lang;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (lang === 'en' && DICT_EN[key]) {
          el.textContent = DICT_EN[key];
        } else if (originals[key]) {
          el.textContent = originals[key];
        }
      });
      try {
        localStorage.setItem('samb_lang', lang);
      } catch (e) { /* ignore */ }
    }

    var savedLang = 'ms';
    try {
      savedLang = localStorage.getItem('samb_lang') || 'ms';
    } catch (e) { /* ignore */ }
    if (savedLang === 'en') setLanguage('en');

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  function initFilters() {
    var filterGroups = document.querySelectorAll('[data-filter-group]');
    filterGroups.forEach(function (group) {
      var groupName = group.getAttribute('data-filter-group');
      var targetGrid = document.querySelector('[data-filter-target="' + groupName + '"]');
      if (!targetGrid) return;

      var tabs = group.querySelectorAll('.filter-tab[data-filter]');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var val = tab.getAttribute('data-filter');
          tabs.forEach(function (t) { t.classList.remove('is-active'); });
          tab.classList.add('is-active');

          targetGrid.querySelectorAll('[data-category]').forEach(function (card) {
            var cat = card.getAttribute('data-category');
            card.style.display = (val === 'all' || cat === val) ? '' : 'none';
          });
        });
      });
    });
  }

  function initLightbox() {
    var items = document.querySelectorAll('.gallery-item[data-full]');
    var lightbox = document.getElementById('galleryLightbox');
    if (!items.length || !lightbox) return;

    var imgEl = document.getElementById('lightboxImg');
    var capEl = document.getElementById('lightboxCaption');
    var closeBtn = document.getElementById('lightboxClose');

    items.forEach(function (btn) {
      btn.addEventListener('click', function () {
        imgEl.src = btn.getAttribute('data-full');
        imgEl.alt = btn.getAttribute('data-caption') || '';
        capEl.textContent = btn.getAttribute('data-caption') || '';
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        if (closeBtn) closeBtn.focus();
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  function initForms() {
    var forms = document.querySelectorAll('.samb-form[data-validate="true"]');
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;

        form.querySelectorAll('[required]').forEach(function (field) {
          var errorEl = form.querySelector('[data-error-for="' + field.id + '"]');
          var val = (field.value || '').trim();
          var isFieldValid = val.length > 0;

          if (isFieldValid && field.type === 'email') {
            isFieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          }

          if (isFieldValid && field.getAttribute('data-pattern') === 'account') {
            isFieldValid = /^[0-9]{10}$/.test(val.replace(/[\s-]/g, ''));
          }

          field.classList.toggle('is-invalid', !isFieldValid);
          if (errorEl) errorEl.classList.toggle('is-visible', !isFieldValid);
          if (!isFieldValid) valid = false;
        });

        var feedback = form.querySelector('.form-feedback');
        if (valid && feedback) {
          feedback.classList.add('is-visible');
          feedback.focus();
        }
      });
    });
  }

  function initBackToTop() {
    var btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    function toggleBtn() {
      btn.classList.toggle('is-visible', window.scrollY > 360);
    }

    window.addEventListener('scroll', toggleBtn, { passive: true });
    toggleBtn();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.SAMBComponents = { init: initComponents };
})();
