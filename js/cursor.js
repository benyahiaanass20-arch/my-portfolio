/* ═══════════════════════════════════════════
   CUSTOM CURSOR
   Disabled on touch devices automatically
═══════════════════════════════════════════ */

(function () {
  'use strict';

  // Skip on touch devices
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const cursor = document.getElementById('cursor');
  const dot    = document.getElementById('cursorDot');
  const ring   = document.getElementById('cursorRing');

  if (!cursor || !dot || !ring) return;

  let mouseX = -100, mouseY = -100;
  let ringX  = -100, ringY  = -100;
  let isVisible = false;
  let rafId;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function update() {
    // Dot follows exactly
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';

    // Ring follows with lag
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';

    rafId = requestAnimationFrame(update);
  }

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      cursor.style.opacity = '1';
      isVisible = true;
    }
  }, { passive: true });

  document.addEventListener('mouseleave', function () {
    cursor.style.opacity = '0';
    isVisible = false;
  });

  // Hover state on interactive elements
  const hoverSelectors = 'a, button, [role="button"], .project-card, .service-card, .timeline__item, input, textarea, [data-cursor-hover]';

  document.addEventListener('mouseover', function (e) {
    if (e.target.closest(hoverSelectors)) {
      document.body.classList.add('cursor--hover');
    }
  }, { passive: true });

  document.addEventListener('mouseout', function (e) {
    if (e.target.closest(hoverSelectors)) {
      document.body.classList.remove('cursor--hover');
    }
  }, { passive: true });

  // Start loop
  cursor.style.opacity = '0';
  update();

})();
