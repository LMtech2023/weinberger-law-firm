(function () {
  'use strict';

  var NAV_BREAKPOINT = 1200;
  var menuToggle = document.querySelector('.header__menu-toggle');
  var navPanel = document.querySelector('.header__nav-panel');
  var navPanelClose = document.querySelector('.header__nav-panel-close');
  var overlay = document.querySelector('.header__overlay');
  var chromeElements = document.querySelectorAll('[data-site-chrome]');
  var panelLinks = document.querySelectorAll('.header__nav-panel-link, .header__nav-extras a');
  var body = document.body;

  function isDesktop() {
    return window.innerWidth > NAV_BREAKPOINT;
  }

  function setChromeHeight() {
    var total = 0;
    chromeElements.forEach(function (el) {
      total += el.getBoundingClientRect().height;
    });
    document.documentElement.style.setProperty('--site-chrome-height', total + 'px');
  }

  function openMenu() {
    body.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    navPanel.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    navPanel.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function toggleMenu() {
    if (body.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (menuToggle && navPanel && overlay) {
    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);

    if (navPanelClose) {
      navPanelClose.addEventListener('click', closeMenu);
    }

    panelLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && body.classList.contains('menu-open')) {
        closeMenu();
      }
    });

    window.addEventListener('resize', function () {
      if (isDesktop() && body.classList.contains('menu-open')) {
        closeMenu();
      }
    });
  }

  if (chromeElements.length) {
    var observer = new ResizeObserver(setChromeHeight);
    chromeElements.forEach(function (el) {
      observer.observe(el);
    });

    window.addEventListener('resize', setChromeHeight);
    window.addEventListener('load', setChromeHeight);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setChromeHeight);
    }
  }
})();
