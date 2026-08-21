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
  const sections = ['work', 'process', 'about', 'contact'];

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

    // Show featured projects first, then others
    const sortedProjects = [...data.projects].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });

    sortedProjects.forEach((project, i) => {

      const card = document.createElement('article');
      card.className = 'project-card reveal';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View case study: ${project.title}`);
      card.id = `project-${project.id}`;

      const tagsHTML = project.tags
        .map(t => `<span class="project-card__tag">${t}</span>`)
        .join('');

      const visualHTML = project.hasImage && project.image
        ? `<img
            class="project-card__img"
            src="${project.image}"
            alt="${project.title} — project screenshot"
            loading="${i < 2 ? 'eager' : 'lazy'}"
            decoding="async"
          />`
        : `<div class="project-card__placeholder${project.status ? ' project-card__placeholder--coming' : ''}">
            <span class="project-card__placeholder-text">${project.status || 'Visual Coming Soon'}</span>
            ${project.status ? `<span class="project-card__placeholder-domain">${project.domain || ''}</span>` : ''}
          </div>`;

      // Build enriched info section
      const problemHTML = project.problemShort
        ? `<p class="project-card__problem">${project.problemShort}</p>`
        : '';

      const roleHTML = `<span class="project-card__role">${project.role}</span>`;

      const statusClass = project.status ? ' project-card--coming-soon' : '';

      card.innerHTML = `
        <div class="project-card__visual" aria-hidden="true">
          ${visualHTML}
        </div>
        <div class="project-card__info">
          <div class="project-card__meta">
            <span class="project-card__index">${project.index}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              ${project.status
                ? `<span class="project-card__status-chip project-card__status-chip--coming">${project.status}</span>`
                : project.statusLabel
                  ? `<span class="project-card__status-chip">${project.statusLabel}</span>`
                  : ''}
              <span class="project-card__year">${project.year}</span>
            </div>
          </div>
          <div class="project-card__body">
            <div>
              <p class="project-card__category">${project.category}</p>
              <h3 class="project-card__title">${project.title}</h3>
              ${problemHTML}
            </div>
            <div class="project-card__detail-row">
              ${roleHTML}
              <div class="project-card__tags">${tagsHTML}</div>
            </div>
          </div>
          <div class="project-card__cta">
            <span>${project.status ? project.status : 'View Case Study'}</span>
            ${!project.status ? `<svg class="project-card__arrow" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M3 9H15M15 9L9 3M15 9L9 15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>` : ''}
          </div>
        </div>
      `;

      if (!project.status && project.caseStudy) {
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

  function buildInsightsList(insights) {
    if (!insights || !insights.length) return '';
    return `
      <ul class="cs-insights-list">
        ${insights.map(i => `<li class="cs-insight-item">${i}</li>`).join('')}
      </ul>
    `;
  }

  function buildGoalsList(goals) {
    if (!goals || !goals.length) return '';
    return `
      <div class="cs-goals-grid">
        ${goals.map((g, i) => `
          <div class="cs-goal-item">
            <span class="cs-goal-num">${String(i + 1).padStart(2, '0')}</span>
            <p class="cs-goal-text">${g}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildDecisionsList(decisions) {
    if (!decisions || !decisions.length) return '';
    return `
      <ul class="cs-decisions-list">
        ${decisions.map(d => `<li class="cs-decision-item">${d}</li>`).join('')}
      </ul>
    `;
  }

  function openCaseStudy(project) {
    if (!overlay || !overlayContent) return;

    const cs = project.caseStudy;
    if (!cs) return;

    const researchMethods = cs.research && cs.research.methods
      ? cs.research.methods.map(m => `<span class="cs-process-step">${m}</span>`).join('')
      : '';

    const screensHTML = buildScreens(cs.screens);
    const insightsHTML = cs.research && cs.research.insights ? buildInsightsList(cs.research.insights) : '';
    const goalsHTML = cs.goals ? buildGoalsList(cs.goals) : '';
    const decisionsHTML = cs.designDecisions ? buildDecisionsList(cs.designDecisions) : '';

    // Count sections for dynamic numbering
    let sectionNum = 0;
    function nextNum() {
      sectionNum++;
      return String(sectionNum).padStart(2, '0');
    }

    let html = `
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
          ${project.domain ? `<div class="cs-meta-item">
            <span class="cs-meta-label">Domain</span>
            <span class="cs-meta-value">${project.domain}</span>
          </div>` : ''}
        </div>
      </div>

      <!-- Challenge -->
      <div class="cs-section">
        <span class="cs-section-num">${nextNum()} — The Challenge</span>
        <h3 class="cs-section-title">Problem</h3>
        <p class="cs-section-body">${cs.challenge}</p>
      </div>
    `;

    // Goals
    if (cs.goals && cs.goals.length) {
      html += `
        <div class="cs-section">
          <span class="cs-section-num">${nextNum()} — Goals</span>
          <h3 class="cs-section-title">What we aimed to achieve</h3>
          ${goalsHTML}
        </div>
      `;
    }

    // Research
    if (cs.research) {
      html += `
        <div class="cs-section">
          <span class="cs-section-num">${nextNum()} — Research</span>
          <h3 class="cs-section-title">Methods & insights</h3>
          <p class="cs-section-body">${cs.research.description}</p>
          <div class="cs-process-flow" style="margin-top:var(--space-6);">
            ${researchMethods}
          </div>
          ${insightsHTML}
        </div>
      `;
    }

    // Design Process
    html += `
      <div class="cs-section">
        <span class="cs-section-num">${nextNum()} — UX Process</span>
        <h3 class="cs-section-title">Design flow</h3>
        <div class="cs-process-flow">
          ${buildProcessFlow(cs.process)}
        </div>
      </div>
    `;

    // Design Decisions
    if (cs.designDecisions && cs.designDecisions.length) {
      html += `
        <div class="cs-section">
          <span class="cs-section-num">${nextNum()} — Design Decisions</span>
          <h3 class="cs-section-title">Why I made these choices</h3>
          ${decisionsHTML}
        </div>
      `;
    }

    // Interface Design
    html += `
      <div class="cs-section">
        <span class="cs-section-num">${nextNum()} — Interface Design</span>
        <h3 class="cs-section-title">Selected screens</h3>
        ${screensHTML || `<div class="cs-placeholder-img"><span>Visuals available on Behance &rarr;</span></div>`}
      </div>
    `;

    // Outcome
    html += `
      <div class="cs-section">
        <span class="cs-section-num">${nextNum()} — Outcome</span>
        <h3 class="cs-section-title">Result</h3>
        <p class="cs-section-body">${cs.outcome}</p>

        <a href="${project.behanceUrl}" class="cs-behance-link" target="_blank" rel="noopener noreferrer" aria-label="View full project on Behance">
          View full project on Behance
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    `;

    // Next project navigation
    const currentIndex = data.projects.findIndex(p => p.id === project.id);
    const nextProject = data.projects.find((p, idx) => idx > currentIndex && p.caseStudy && !p.status);
    if (nextProject) {
      html += `
        <div class="cs-next-project" role="button" tabindex="0" data-next-project="${nextProject.id}">
          <span class="cs-next-label">Next Project</span>
          <span class="cs-next-title">${nextProject.title}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      `;
    }

    overlayContent.innerHTML = html;

    // Bind next project click
    const nextBtn = overlayContent.querySelector('[data-next-project]');
    if (nextBtn) {
      const handler = function () {
        const np = data.projects.find(p => p.id === nextBtn.dataset.nextProject);
        if (np) {
          overlay.scrollTop = 0;
          openCaseStudy(np);
        }
      };
      nextBtn.addEventListener('click', handler);
      nextBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
      });
    }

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

  // Close overlay on backdrop click
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeCaseStudy();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) {
      closeCaseStudy();
    }
  });

  /* ───────────────────────────────────────
     CONTACT FORM — mailto fallback
  ─────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = contactForm.querySelector('#name')?.value    || '';
      const email   = contactForm.querySelector('#email')?.value   || '';
      const message = contactForm.querySelector('#message')?.value || '';

      const subject = encodeURIComponent('Portfolio enquiry from ' + name);
      const body    = encodeURIComponent(
        'Hi Anas,\n\n' + message + '\n\n---\nFrom: ' + name + '\nReply to: ' + email
      );

      window.location.href = `mailto:benyahiaanass20@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ───────────────────────────────────────
     FOOTER YEAR — Auto-update
  ─────────────────────────────────────── */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.textContent = `\u00a9 ${year} Anas Ben Yahia`;
  }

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
