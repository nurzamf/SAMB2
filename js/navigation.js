/**
 * SAMB Navigation Controller
 * Handles desktop multi-level dropdowns, mobile expandable drawer, and active page states.
 */
(function () {
  'use strict';

  function initNavigation() {
    highlightActiveLinks();
    initDesktopDropdowns();
    initMobileDrawer();
  }

  function normalizePath(href) {
    if (!href) return '';
    var parts = href.split('#')[0].split('?')[0].split('/');
    return parts[parts.length - 1] || 'index.html';
  }

  function highlightActiveLinks() {
    var currentFile = normalizePath(window.location.pathname);
    if (!currentFile || currentFile === '') {
      currentFile = 'index.html';
    }

    var allLinks = document.querySelectorAll('.nav-menu a, .mobile-drawer-body a, .sidebar-links a');
    allLinks.forEach(function (link) {
      var targetFile = normalizePath(link.getAttribute('href'));
      if (targetFile && targetFile === currentFile) {
        link.classList.add('is-active');
        // Mark parent nav-item link active too
        var parentNavItem = link.closest('.nav-item');
        if (parentNavItem) {
          var topLink = parentNavItem.querySelector(':scope > .nav-link');
          if (topLink) {
            topLink.classList.add('is-active');
          }
        }
      }
    });
  }

  function initDesktopDropdowns() {
    var navItems = document.querySelectorAll('.nav-item');

    function closeAll(except) {
      navItems.forEach(function (item) {
        if (item !== except) {
          item.classList.remove('is-open');
          var trigger = item.querySelector(':scope > .nav-link');
          if (trigger && trigger.hasAttribute('aria-expanded')) {
            trigger.setAttribute('aria-expanded', 'false');
          }
          item.querySelectorAll('.dropdown-item.is-open').forEach(function (sub) {
            sub.classList.remove('is-open');
          });
        }
      });
    }

    navItems.forEach(function (item) {
      var dropdown = item.querySelector(':scope > .dropdown-menu');
      var trigger = item.querySelector(':scope > .nav-link');
      if (!dropdown || !trigger) return;

      // Click toggle for touch devices or explicit click
      trigger.addEventListener('click', function (e) {
        if (trigger.getAttribute('href') === '#') {
          e.preventDefault();
        }
        var isTouchOrNarrow = window.matchMedia('(hover: none)').matches;
        if (isTouchOrNarrow && !item.classList.contains('is-open')) {
          e.preventDefault();
          closeAll(item);
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      item.addEventListener('mouseenter', function () {
        closeAll(item);
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      });

      item.addEventListener('mouseleave', function () {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      });

      // Keyboard support
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          closeAll(item);
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          var firstSub = dropdown.querySelector('a');
          if (firstSub) firstSub.focus();
        } else if (e.key === 'Escape') {
          closeAll(null);
          trigger.focus();
        }
      });
    });

    // Level 2 submenus
    var subParents = document.querySelectorAll('.dropdown-item');
    subParents.forEach(function (subItem) {
      var submenu = subItem.querySelector(':scope > .dropdown-submenu');
      var link = subItem.querySelector(':scope > .dropdown-link');
      if (!submenu || !link) return;

      link.addEventListener('click', function (e) {
        if (window.matchMedia('(hover: none)').matches && !subItem.classList.contains('is-open')) {
          e.preventDefault();
          subItem.classList.add('is-open');
        }
      });

      link.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          subItem.classList.add('is-open');
          var firstChild = submenu.querySelector('a');
          if (firstChild) firstChild.focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'Escape') {
          subItem.classList.remove('is-open');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.main-nav-box')) {
        closeAll(null);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAll(null);
      }
    });
  }

  function initMobileDrawer() {
    var openBtn = document.getElementById('mobileMenuOpen');
    var closeBtn = document.getElementById('mobileMenuClose');
    var drawer = document.getElementById('mobileNavDrawer');
    var backdrop = document.getElementById('mobileNavBackdrop');
    if (!openBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    // Expandable nested navigation inside drawer
    var expandBtns = drawer.querySelectorAll('.mobile-expand-btn');
    expandBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('aria-controls');
        var list = document.getElementById(targetId);
        if (!list) return;
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        list.classList.toggle('is-open', !expanded);
      });
    });
  }

  window.SAMBNavigation = { init: initNavigation };
})();
