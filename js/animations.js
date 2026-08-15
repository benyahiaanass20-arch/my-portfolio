/* ═══════════════════════════════════════════
   ANIMATIONS — Scroll Reveal
   Uses IntersectionObserver for scroll-triggered reveals
═══════════════════════════════════════════ */

(function () {
  'use strict';

  // Hero reveals fire immediately
  function triggerHeroReveals() {
    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach(el => {
      // Small stagger based on existing delay class
      setTimeout(() => {
        el.classList.add('is-visible');
      }, 100);
    });
  }

  // Scroll reveals for everything else
  function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal:not(.hero .reveal)');

    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      triggerHeroReveals();
      initScrollReveals();
    });
  } else {
    triggerHeroReveals();
    initScrollReveals();
  }

})();
