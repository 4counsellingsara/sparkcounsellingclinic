
// Spark Counselling Clinic — accessible navigation
(() => {
  'use strict';

  function init() {
    const header = document.querySelector('.site-header');
    const nav = header?.querySelector('.nav-links');
    const toggle = header?.querySelector('.menu-toggle');

    if (!nav || !toggle) return;

    const groups = [...nav.querySelectorAll('.nav-disclosure')];

    const closeGroups = except => groups.forEach(g => {
      if (g !== except) g.open = false;
    });

    function setOpen(open) {
      nav.classList.toggle('open', open);

      toggle.setAttribute(
        'aria-expanded',
        String(open)
      );

      toggle.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );

      (toggle.querySelector('span') || toggle).textContent =
        open ? '✕' : '☰';

      if (!open) closeGroups();
    }

    setOpen(false);

    toggle.addEventListener('click', () =>
      setOpen(!nav.classList.contains('open'))
    );

    groups.forEach(g =>
      g.addEventListener('toggle', () => {
        if (g.open) closeGroups(g);
      })
    );

    nav.addEventListener('click', e => {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('click', e => {
      if (!header.contains(e.target)) {
        setOpen(false);
      } else {
        groups.forEach(g => {
          if (!g.contains(e.target)) g.open = false;
        });
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;

      const g = groups.find(g => g.open);

      if (g) {
        g.open = false;
        g.querySelector('summary').focus();
      } else if (nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    const desktop = matchMedia('(min-width: 1101px)');

    if (desktop.addEventListener) {
      desktop.addEventListener('change', () => setOpen(false));
    } else {
      desktop.addListener(() => setOpen(false));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      init,
      { once: true }
    );
  } else {
    init();
  }
})();
