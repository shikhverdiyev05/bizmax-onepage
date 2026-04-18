/**
 * Mobil header: overlay menü + iç accordion alt menüler
 */
(function () {
  var BREAKPOINT_LG = 1024;

  var root = document.getElementById('mobile-nav');
  var toggle = document.getElementById('mobile-menu-toggle');
  if (!root || !toggle) return;

  var closeEls = root.querySelectorAll('[data-mobile-nav-close]');
  var triggers = root.querySelectorAll('.mobile-nav__trigger');
  var scrollNav = root.querySelector('.mobile-nav__scroll');

  function isLargeViewport() {
    return window.matchMedia('(min-width: ' + BREAKPOINT_LG + 'px)').matches;
  }

  function closeSubmenus() {
    root.querySelectorAll('.mobile-nav__item.is-sub-open').forEach(function (item) {
      item.classList.remove('is-sub-open');
      var sub = item.querySelector('.mobile-nav__sub');
      var btn = item.querySelector('.mobile-nav__trigger');
      if (sub) sub.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function openNav() {
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('mobile-nav-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeNav() {
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('mobile-nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    closeSubmenus();
  }

  function toggleNav() {
    if (root.classList.contains('is-open')) {
      closeNav();
    } else {
      openNav();
    }
  }

  toggle.addEventListener('click', function () {
    if (isLargeViewport()) return;
    toggleNav();
  });

  closeEls.forEach(function (el) {
    el.addEventListener('click', function () {
      closeNav();
    });
  });

  if (scrollNav) {
    scrollNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      closeNav();
      toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (isLargeViewport() && root.classList.contains('is-open')) {
      closeNav();
    }
  });

  triggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.mobile-nav__item');
      if (!item) return;

      var sub = item.querySelector('.mobile-nav__sub');
      var expanded = btn.getAttribute('aria-expanded') === 'true';

      root.querySelectorAll('.mobile-nav__item.is-sub-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-sub-open');
        var oSub = other.querySelector('.mobile-nav__sub');
        var oBtn = other.querySelector('.mobile-nav__trigger');
        if (oSub) oSub.classList.add('hidden');
        if (oBtn) oBtn.setAttribute('aria-expanded', 'false');
      });

      if (expanded) {
        item.classList.remove('is-sub-open');
        if (sub) sub.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-sub-open');
        if (sub) sub.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
