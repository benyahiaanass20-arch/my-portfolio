/* ═══════════════════════════════════════════
   MAIN — Navigation, Projects, Case Studies, Mobile Menu
═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ───────────────────────────────────────
     NAVIGATION — Sticky scroll behavior
  ─────────────────────────────────────── */
  const nav = document.getElementById('nav');

  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
    }, { passive: true });
  }

  /* ───────────────────────────────────────
     MOBILE MENU
  ─────────────────────────────────────── */
  const burger    = document.getElementById('navBurger');
  const mobileNav = document.getElementById('navMobile');

  if (burger && mobileNav) {
    let isOpen = false;

    function openMenu() {
      isOpen = true;
      burger.setAttribute('aria-expanded', 'true');
      mobileNav.setAttribute('aria-hidden', 'false');
      mobileNav.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      isOpen = false;
      burger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      mobileNav.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', function () {
      isOpen ? closeMenu() : openMenu();
    });

    // Close on link click
    mobileNav.querySelectorAll('[data-close-menu]').forEach(el => {
      el.addEventListener('click', closeMenu);
    });

    // Close on escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) closeMenu();
    });
  }

  /* ───────────────────────────────────────
     ACTIVE NAV LINK — Scroll tracking
  ─────────────────────────────────────── */
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = ['services', 'work', 'about', 'contact'];

  function updateActiveNav() {
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) current = id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('is-active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('is-active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ───────────────────────────────────────
     PROJECT CARDS — Dynamic Generation
  ─────────────────────────────────────── */
  const grid = document.getElementById('projectsGrid');
  const data = window.PORTFOLIO_DATA;

  if (grid && data) {

    data.projects.forEach((project, i) => {

      const card = document.createElement('article');
      card.className = 'project-card reveal' + (i > 0 ? '' : '');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View case study: ${project.title}`);

      const tagsHTML = project.tags
        .map(t => `<span class="project-card__tag">${t}</span>`)
        .join('');

      const visualHTML = project.hasImage && project.image
        ? `<img
            class="project-card__img"
            src="${project.image}"
            alt="${project.title} — project screenshot"
            loading="lazy"
            decoding="async"
          />`
        : `<div class="project-card__placeholder">
            <span class="project-card__placeholder-text">Visual Coming Soon</span>
           </div>`;

      card.innerHTML = `
        <div class="project-card__visual" aria-hidden="true">
          ${visualHTML}
        </div>
        <div class="project-card__info">
          <div class="project-card__meta">
            <span class="project-card__index">${project.index}</span>
            <span class="project-card__year">${project.year}</span>
          </div>
          <div class="project-card__body">
            <div>
              <p class="project-card__category">${project.category}</p>
              <h3 class="project-card__title">${project.title}</h3>
            </div>
            <p class="project-card__desc">${project.description}</p>
            <div class="project-card__tags">${tagsHTML}</div>
          </div>
          <div class="project-card__cta">
            <span>${project.status ? project.status : 'View Case Study'}</span>
            ${!project.status ? `<svg class="project-card__arrow" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 9H15M15 9L9 3M15 9L9 15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>` : ''}
          </div>
        </div>
      `;

      if (!project.status) {
        card.addEventListener('click', function () {
          openCaseStudy(project);
        });

        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openCaseStudy(project);
          }
        });
      } else {
        card.style.cursor = 'default';
        card.removeAttribute('role');
        card.removeAttribute('tabindex');
      }

      grid.appendChild(card);
    });

    // Reinitialize scroll reveals for dynamically added cards
    initRevealForNew();
  }

  /* ───────────────────────────────────────
     CASE STUDY OVERLAY
  ─────────────────────────────────────── */
  const overlay     = document.getElementById('caseStudyOverlay');
  const closeBtn    = document.getElementById('caseStudyClose');
  const overlayContent = document.getElementById('caseStudyContent');

  function buildProcessFlow(steps) {
    return steps.map((step, i) => {
      const isLast = i === steps.length - 1;
      return `<span class="cs-process-step">${step}</span>${!isLast ? '<span class="cs-process-arrow" aria-hidden="true">→</span>' : ''}`;
    }).join('');
  }

  function buildScreens(screens) {
    if (!screens || !screens.length) return '';

    return `
      <div class="cs-img-grid">
        ${screens.map(s => `
          <figure>
            <img src="${s.src}" alt="${s.alt}" loading="lazy" decoding="async" />
            ${s.caption ? `<figcaption style="font-size:11px;color:var(--c-text-ghost);margin-top:8px;letter-spacing:0.1em;text-transform:uppercase;">${s.caption}</figcaption>` : ''}
          </figure>
        `).join('')}
      </div>
    `;
  }

  function openCaseStudy(project) {
    if (!overlay || !overlayContent) return;

    const cs = project.caseStudy;
    const researchMethods = cs.research.methods
      .map(m => `<span class="cs-process-step">${m}</span>`)
      .join('');

    const screensHTML = buildScreens(cs.screens);

    overlayContent.innerHTML = `
      <div class="cs-hero">
        <span class="cs-category">${project.category}</span>
        <h2 class="cs-title">${project.title}</h2>
        <p class="cs-intro">${cs.intro}</p>

        <div class="cs-meta-grid">
          <div class="cs-meta-item">
            <span class="cs-meta-label">Role</span>
            <span class="cs-meta-value">${project.role}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Year</span>
            <span class="cs-meta-value">${project.year}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Platform</span>
            <span class="cs-meta-value">${project.platform}</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Tools</span>
            <span class="cs-meta-value">${project.tools.join(', ')}</span>
          </div>
        </div>
      </div>

      <!-- 01 — Challenge -->
      <div class="cs-section">
        <span class="cs-section-num">01 — The Challenge</span>
        <h3 class="cs-section-title">Problem</h3>
        <p class="cs-section-body">${cs.challenge}</p>
      </div>

      <!-- 02 — Research -->
      <div class="cs-section">
        <span class="cs-section-num">02 — Research</span>
        <h3 class="cs-section-title">Methods used</h3>
        <p class="cs-section-body">${cs.research.description}</p>
        <div class="cs-process-flow" style="margin-top:var(--space-6);">
          ${researchMethods}
        </div>
      </div>

      <!-- 03 — Design Process -->
      <div class="cs-section">
        <span class="cs-section-num">03 — UX Process</span>
        <h3 class="cs-section-title">Design flow</h3>
        <div class="cs-process-flow">
          ${buildProcessFlow(cs.process)}
        </div>
      </div>

      <!-- 04 — Interface Design -->
      <div class="cs-section">
        <span class="cs-section-num">04 — Interface Design</span>
        <h3 class="cs-section-title">Selected screens</h3>
        ${screensHTML || `<div class="cs-placeholder-img"><span>Screens — Add your Figma exports here</span></div>`}
      </div>

      <!-- 05 — Outcome -->
      <div class="cs-section">
        <span class="cs-section-num">05 — Outcome</span>
        <h3 class="cs-section-title">Result</h3>
        <p class="cs-section-body">${cs.outcome}</p>

        <a href="${project.behanceUrl}" class="cs-behance-link" target="_blank" rel="noopener noreferrer" aria-label="View full project on Behance">
          View on Behance
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    `;

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    overlay.scrollTop = 0;
    closeBtn && closeBtn.focus();
  }

  function closeCaseStudy() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCaseStudy);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) {
      closeCaseStudy();
    }
  });

  /* ───────────────────────────────────────
     SMOOTH SCROLL — Anchor links
  ─────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ───────────────────────────────────────
     REINIT REVEALS for dynamic content
  ─────────────────────────────────────── */
  function initRevealForNew() {
    const reveals = document.querySelectorAll('.reveal:not(.is-visible):not(.hero .reveal)');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.10,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

})();
