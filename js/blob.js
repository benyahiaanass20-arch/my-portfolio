/* ═══════════════════════════════════════════
   BLOB CANVAS — Organic Background Form
   Inspired by the portfolio reference: Portfolite
   Monochromatic soft white/grey on pure black
═══════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('blobCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // Blob state
  let time = 0;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let animFrameId;

  // Blob shapes
  const blobs = [
    {
      x: 0.35, y: 0.45,
      rx: 0.55, ry: 0.35,
      speed: 0.00018, phase: 0,
      opacity: 0.22,
      blur: 120,
      color: [220, 215, 205]
    },
    {
      x: 0.65, y: 0.5,
      rx: 0.45, ry: 0.30,
      speed: 0.00013, phase: Math.PI * 0.7,
      opacity: 0.14,
      blur: 100,
      color: [200, 195, 185]
    },
    {
      x: 0.5, y: 0.55,
      rx: 0.30, ry: 0.28,
      speed: 0.00022, phase: Math.PI * 1.4,
      opacity: 0.10,
      blur: 80,
      color: [240, 235, 225]
    }
  ];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function drawBlob(blob, w, h, t) {
    const cx = (blob.x + Math.sin(t * blob.speed + blob.phase) * 0.05 + (targetMouseX - 0.5) * 0.03) * w;
    const cy = (blob.y + Math.cos(t * blob.speed * 0.8 + blob.phase) * 0.04 + (targetMouseY - 0.5) * 0.02) * h;

    const rx = blob.rx * w * (1 + Math.sin(t * blob.speed * 1.2 + blob.phase) * 0.04);
    const ry = blob.ry * h * (1 + Math.cos(t * blob.speed * 0.9 + blob.phase) * 0.04);

    const [r, g, b] = blob.color;

    ctx.save();
    ctx.filter = `blur(${blob.blur}px)`;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
    grad.addColorStop(0,   `rgba(${r},${g},${b},${blob.opacity})`);
    grad.addColorStop(0.5, `rgba(${r},${g},${b},${blob.opacity * 0.5})`);
    grad.addColorStop(1,   `rgba(${r},${g},${b},0)`);

    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, t * blob.speed * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;

    // Smooth mouse lerp
    mouseX = lerp(mouseX, targetMouseX, 0.04);
    mouseY = lerp(mouseY, targetMouseY, 0.04);

    ctx.clearRect(0, 0, w, h);

    blobs.forEach(blob => drawBlob(blob, w, h, time));

    time++;
    animFrameId = requestAnimationFrame(draw);
  }

  function handleMouseMove(e) {
    targetMouseX = e.clientX / window.innerWidth;
    targetMouseY = e.clientY / window.innerHeight;
  }

  function handleScroll() {
    const scrollRatio = window.scrollY / (document.body.offsetHeight - window.innerHeight);
    targetMouseY = Math.min(1, Math.max(0, 0.5 + scrollRatio * 0.3));
  }

  function init() {
    resize();
    draw();

    window.addEventListener('resize', () => {
      resize();
    }, { passive: true });

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // Reduced motion check
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!prefersReducedMotion.matches) {
    init();
  } else {
    // Draw static snapshot only
    resize();
    blobs.forEach(blob => {
      const w = canvas.width;
      const h = canvas.height;
      drawBlob(blob, w, h, 500);
    });
  }

  // Pause when tab is not visible (performance)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animFrameId);
    } else if (!prefersReducedMotion.matches) {
      draw();
    }
  });

})();
