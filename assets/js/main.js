/**
 * Architecture Firm — Core UI Components, Navigation, Portfolio, Lightbox & Forms
 * Pure Vanilla ES6+ JavaScript (no external frameworks)
 */

(function () {
  'use strict';

  const DATA = window.AF_DATA || {};

  /* ------------------------------------------------------------------------
     SVG Icon Registry (Clean inline architectural icons)
  ------------------------------------------------------------------------ */
  const ICONS = {
    logo: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/></svg>`,
    chevron: `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    whatsapp: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.02c-.24.68-1.41 1.3-1.96 1.38-.5.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z"/></svg>`,
    pin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    building: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="20" x="4" y="2" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    factory: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/></svg>`,
    trees: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/></svg>`,
    sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    compass: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    cube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`
  };

  function getCurrentPage() {
    const path = window.location.pathname.split('/').pop();
    return path || 'index.html';
  }

  /* ------------------------------------------------------------------------
     Shared Header, Mobile Drawer, Footer & Mandatory Floating WhatsApp
  ------------------------------------------------------------------------ */
  function renderHeader() {
    const headerMount = document.getElementById('site-header-mount');
    if (!headerMount) return;

    const current = getCurrentPage();
    const isAboutGroup = ['about.html', 'process.html', 'faq.html'].includes(current);
    const isProjectsGroup = ['projects.html', 'project-details.html'].includes(current);
    const isServicesGroup = [
      'services.html',
      'residential-architecture.html',
      'commercial-architecture.html',
      'industrial-architecture.html',
      'interior-architecture.html'
    ].includes(current);

    headerMount.outerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="Architecture Firm Home">
            <span class="brand-logo__mark">${ICONS.logo}</span>
            <span class="brand-logo__text">
              <span class="brand-logo__name">Architecture Firm</span>
              <span class="brand-logo__sub">India · Architecture &amp; Design</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${current === 'index.html' ? 'is-active' : ''}">Home</a>
            </div>

            <div class="nav-item has-dropdown">
              <a href="about.html" class="nav-link ${isAboutGroup ? 'is-active' : ''}" aria-haspopup="true">
                About ${ICONS.chevron}
              </a>
              <div class="dropdown-menu" role="menu">
                <a href="about.html" class="dropdown-link ${current === 'about.html' ? 'is-active' : ''}" role="menuitem">About Us</a>
                <a href="process.html" class="dropdown-link ${current === 'process.html' ? 'is-active' : ''}" role="menuitem">Our Process</a>
                <a href="faq.html" class="dropdown-link ${current === 'faq.html' ? 'is-active' : ''}" role="menuitem">Frequently Asked Questions</a>
              </div>
            </div>

            <div class="nav-item has-dropdown">
              <a href="projects.html" class="nav-link ${isProjectsGroup ? 'is-active' : ''}" aria-haspopup="true">
                Projects ${ICONS.chevron}
              </a>
              <div class="dropdown-menu" role="menu">
                <a href="projects.html" class="dropdown-link ${current === 'projects.html' ? 'is-active' : ''}" role="menuitem">All Architectural Projects</a>
                <a href="project-details.html?project=veranda-courtyard-villa" class="dropdown-link ${current === 'project-details.html' ? 'is-active' : ''}" role="menuitem">Featured Project Details</a>
                <div class="dropdown-divider"></div>
                <a href="projects.html?category=Modern%20Villas" class="dropdown-link" role="menuitem">Modern Villas</a>
                <a href="projects.html?category=Commercial%20Buildings" class="dropdown-link" role="menuitem">Commercial Buildings</a>
                <a href="projects.html?category=Industrial%20Buildings" class="dropdown-link" role="menuitem">Industrial Buildings</a>
              </div>
            </div>

            <div class="nav-item has-dropdown">
              <a href="services.html" class="nav-link ${isServicesGroup ? 'is-active' : ''}" aria-haspopup="true">
                Services ${ICONS.chevron}
              </a>
              <div class="dropdown-menu" role="menu">
                <a href="services.html" class="dropdown-link ${current === 'services.html' ? 'is-active' : ''}" role="menuitem">All Services Overview</a>
                <div class="dropdown-divider"></div>
                <a href="residential-architecture.html" class="dropdown-link ${current === 'residential-architecture.html' ? 'is-active' : ''}" role="menuitem">Residential Architecture</a>
                <a href="commercial-architecture.html" class="dropdown-link ${current === 'commercial-architecture.html' ? 'is-active' : ''}" role="menuitem">Commercial Architecture</a>
                <a href="industrial-architecture.html" class="dropdown-link ${current === 'industrial-architecture.html' ? 'is-active' : ''}" role="menuitem">Industrial Architecture</a>
                <a href="interior-architecture.html" class="dropdown-link ${current === 'interior-architecture.html' ? 'is-active' : ''}" role="menuitem">Interior Architecture</a>
              </div>
            </div>

            <div class="nav-item">
              <a href="contact.html" class="nav-link ${current === 'contact.html' ? 'is-active' : ''}">Contact</a>
            </div>
          </nav>

          <div class="header-actions">
            <a href="projects.html" class="btn btn--primary btn--sm header-cta-desktop">View Our Projects</a>
            <button type="button" class="mobile-toggle" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-backdrop" id="mobile-backdrop"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation" aria-hidden="true">
        <div class="mobile-drawer__head">
          <a href="index.html" class="brand-logo">
            <span class="brand-logo__mark">${ICONS.logo}</span>
            <span class="brand-logo__text">
              <span class="brand-logo__name">Architecture Firm</span>
            </span>
          </a>
          <button type="button" class="mobile-close" id="mobile-menu-close" aria-label="Close navigation menu">
            ${ICONS.close}
          </button>
        </div>

        <ul class="mobile-nav-list">
          <li>
            <a href="index.html" class="mobile-nav-link ${current === 'index.html' ? 'is-active' : ''}">Home</a>
          </li>
          <li>
            <div class="mobile-nav-row">
              <a href="about.html" class="mobile-nav-link ${isAboutGroup ? 'is-active' : ''}">About</a>
              <button type="button" class="mobile-sub-toggle" data-sub-toggle="mob-about" aria-label="Toggle About submenu" aria-expanded="false">${ICONS.chevron}</button>
            </div>
            <div class="mobile-submenu ${isAboutGroup ? 'is-open' : ''}" id="mob-about">
              <a href="about.html" class="${current === 'about.html' ? 'is-active' : ''}">About Us</a>
              <a href="process.html" class="${current === 'process.html' ? 'is-active' : ''}">Our Process</a>
              <a href="faq.html" class="${current === 'faq.html' ? 'is-active' : ''}">FAQ</a>
            </div>
          </li>
          <li>
            <div class="mobile-nav-row">
              <a href="projects.html" class="mobile-nav-link ${isProjectsGroup ? 'is-active' : ''}">Projects</a>
              <button type="button" class="mobile-sub-toggle" data-sub-toggle="mob-projects" aria-label="Toggle Projects submenu" aria-expanded="false">${ICONS.chevron}</button>
            </div>
            <div class="mobile-submenu ${isProjectsGroup ? 'is-open' : ''}" id="mob-projects">
              <a href="projects.html" class="${current === 'projects.html' ? 'is-active' : ''}">All Projects</a>
              <a href="project-details.html?project=veranda-courtyard-villa" class="${current === 'project-details.html' ? 'is-active' : ''}">Project Details</a>
              <a href="projects.html?category=Modern%20Villas">Modern Villas</a>
              <a href="projects.html?category=Commercial%20Buildings">Commercial Buildings</a>
            </div>
          </li>
          <li>
            <div class="mobile-nav-row">
              <a href="services.html" class="mobile-nav-link ${isServicesGroup ? 'is-active' : ''}">Services</a>
              <button type="button" class="mobile-sub-toggle" data-sub-toggle="mob-services" aria-label="Toggle Services submenu" aria-expanded="false">${ICONS.chevron}</button>
            </div>
            <div class="mobile-submenu ${isServicesGroup ? 'is-open' : ''}" id="mob-services">
              <a href="services.html" class="${current === 'services.html' ? 'is-active' : ''}">All Services</a>
              <a href="residential-architecture.html" class="${current === 'residential-architecture.html' ? 'is-active' : ''}">Residential Architecture</a>
              <a href="commercial-architecture.html" class="${current === 'commercial-architecture.html' ? 'is-active' : ''}">Commercial Architecture</a>
              <a href="industrial-architecture.html" class="${current === 'industrial-architecture.html' ? 'is-active' : ''}">Industrial Architecture</a>
              <a href="interior-architecture.html" class="${current === 'interior-architecture.html' ? 'is-active' : ''}">Interior Architecture</a>
            </div>
          </li>
          <li>
            <a href="contact.html" class="mobile-nav-link ${current === 'contact.html' ? 'is-active' : ''}">Contact</a>
          </li>
        </ul>

        <div class="mobile-drawer__footer">
          <a href="projects.html" class="btn btn--primary">View Our Projects</a>
          <a href="contact.html" class="btn btn--outline">Discuss Your Project</a>
        </div>
      </aside>
    `;

    initHeaderBehavior();
  }

  function initHeaderBehavior() {
    const header = document.getElementById('site-header');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');

    const handleScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    function setDrawer(open) {
      if (!drawer || !backdrop || !openBtn) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    openBtn?.addEventListener('click', () => setDrawer(true));
    closeBtn?.addEventListener('click', () => setDrawer(false));
    backdrop?.addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
        setDrawer(false);
      }
    });

    document.querySelectorAll('[data-sub-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-sub-toggle'));
        if (!target) return;
        const expanded = target.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(expanded));
      });
    });
  }

  function renderFooter() {
    const footerMount = document.getElementById('site-footer-mount');
    if (!footerMount) return;

    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-logo" aria-label="Architecture Firm Home">
                <span class="brand-logo__mark">${ICONS.logo}</span>
                <span class="brand-logo__text">
                  <span class="brand-logo__name" style="color: #FFFFFF;">Architecture Firm</span>
                  <span class="brand-logo__sub" style="color: var(--color-accent);">Warm Concrete &amp; Timber</span>
                </span>
              </a>
              <p>A contemporary architectural consultancy based in India delivering thoughtful residential, commercial, industrial, and interior spaces.</p>
              <div class="footer-socials" aria-label="Social Media Links (Demo)">
                <a href="#social-instagram" class="social-link" aria-label="Instagram (Demo)" title="Instagram (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#social-linkedin" class="social-link" aria-label="LinkedIn (Demo)" title="LinkedIn (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="#social-youtube" class="social-link" aria-label="YouTube (Demo)" title="YouTube (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
                <a href="#social-pinterest" class="social-link" aria-label="Pinterest (Demo)" title="Pinterest (Demo)">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg>
                </a>
              </div>
            </div>

            <div class="footer-col">
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="projects.html">Projects Portfolio</a></li>
                <li><a href="process.html">Our Process</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Services</h3>
              <ul class="footer-links">
                <li><a href="services.html">All Services</a></li>
                <li><a href="residential-architecture.html">Residential Architecture</a></li>
                <li><a href="commercial-architecture.html">Commercial Architecture</a></li>
                <li><a href="industrial-architecture.html">Industrial Architecture</a></li>
                <li><a href="interior-architecture.html">Interior Architecture</a></li>
                <li><a href="services.html#landscape">Landscape &amp; Sustainability</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Project Categories</h3>
              <ul class="footer-links">
                <li><a href="projects.html?category=Modern%20Villas">Modern Villas</a></li>
                <li><a href="projects.html?category=Luxury%20Residences">Luxury Residences</a></li>
                <li><a href="projects.html?category=Commercial%20Buildings">Commercial Buildings</a></li>
                <li><a href="projects.html?category=Office%20Spaces">Office Spaces</a></li>
                <li><a href="projects.html?category=Industrial%20Buildings">Industrial Buildings</a></li>
                <li><a href="projects.html?category=Institutional%20Buildings">Institutional Buildings</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Studio Contact (Demo)</h3>
              <div class="footer-contact">
                <div>
                  <strong style="color: #FFFFFF; display: block; margin-bottom: 2px;">Fictional Studio Address</strong>
                  <span>${DATA.demoAddress}</span>
                </div>
                <div>
                  <strong style="color: #FFFFFF; display: block; margin-bottom: 2px;">Demo Phone</strong>
                  <a href="tel:+910000000000">${DATA.demoPhone} (Demo)</a>
                </div>
                <div>
                  <strong style="color: #FFFFFF; display: block; margin-bottom: 2px;">Demo Email</strong>
                  <a href="mailto:${DATA.demoEmail}">${DATA.demoEmail}</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; 2026 Architecture Firm. All rights reserved. Fictional architectural portfolio demonstration.</p>
            <p>All addresses, statistics, and projects shown are illustrative demo content.</p>
          </div>
        </div>
      </footer>
    `;
  }

  function renderWhatsAppFloat() {
    if (document.getElementById('whatsapp-float-btn')) return;

    const wa = document.createElement('a');
    wa.id = 'whatsapp-float-btn';
    wa.className = 'whatsapp-float';
    wa.href = `https://wa.me/${DATA.demoWhatsapp || '910000000000'}?text=${encodeURIComponent('Hello Architecture Firm, I would like to discuss a fictional demo architectural project.')}`;
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    wa.setAttribute('aria-label', 'Discuss Your Project on WhatsApp (Demo Number)');
    wa.innerHTML = `
      ${ICONS.whatsapp}
      <span class="whatsapp-float__tooltip">Discuss Your Project</span>
    `;
    document.body.appendChild(wa);
  }

  /* ------------------------------------------------------------------------
     Image Placeholder / Missing Fallback Handler
     Guarantees zero broken image icons even if any file is absent.
  ------------------------------------------------------------------------ */
  function attachImageFallbacks(root = document) {
    const imgs = root.querySelectorAll('img');
    imgs.forEach((img) => {
      const frame = img.closest('.media-frame');
      const markMissing = () => {
        if (frame) {
          frame.classList.add('is-missing');
          if (!frame.querySelector('.media-fallback')) {
            const label = img.getAttribute('alt') || 'Architectural Study';
            const fb = document.createElement('div');
            fb.className = 'media-fallback';
            fb.innerHTML = `
              <svg class="media-fallback__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>
              </svg>
              <span class="media-fallback__label">${escapeHtml(label)}</span>
              <span class="media-fallback__sub">Architecture Firm · Visual Placeholder</span>
            `;
            frame.appendChild(fb);
          }
        } else {
          img.style.display = 'none';
        }
      };

      img.addEventListener('error', markMissing);
      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Demo Stat Counters
  ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initStatCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-count-to'), 10);
      const suffix = el.getAttribute('data-count-suffix') || '';
      if (Number.isNaN(target)) return;

      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Render Reusable Homepage / Services / Projects Grids
  ------------------------------------------------------------------------ */
  function renderServicesGrid(containerId, limit = 8) {
    const mount = document.getElementById(containerId);
    if (!mount || !DATA.services) return;

    const list = DATA.services.slice(0, limit);
    mount.innerHTML = list
      .map(
        (srv) => `
      <article class="service-card" data-reveal>
        <div class="media-frame service-card__media">
          <img src="${srv.image}" alt="${escapeHtml(srv.title)}" loading="lazy" />
        </div>
        <div class="service-card__body">
          <div class="service-card__icon">${ICONS[srv.icon] || ICONS.compass}</div>
          <h3 class="service-card__title">${escapeHtml(srv.title)}</h3>
          <p class="service-card__desc">${escapeHtml(srv.shortDesc)}</p>
          <a href="${srv.slug}" class="link-arrow">
            Learn More ${ICONS.arrowRight}
          </a>
        </div>
      </article>
    `
      )
      .join('');

    attachImageFallbacks(mount);
  }

  function createProjectCardMarkup(project) {
    return `
      <article class="project-card" data-category="${escapeHtml(project.category)}" data-reveal>
        <div class="media-frame project-card__media">
          <span class="project-card__tag">${escapeHtml(project.category)}</span>
          <img src="${project.image}" alt="${escapeHtml(project.title)}" loading="lazy" />
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__location">
            ${ICONS.pin}
            <span>${escapeHtml(project.location)}</span>
          </p>
          <p class="project-card__summary">${escapeHtml(project.overview)}</p>
          <div class="project-card__actions">
            <a href="project-details.html?project=${encodeURIComponent(project.id)}" class="btn btn--outline btn--sm">
              View Project
            </a>
            <button type="button" class="link-arrow" data-quick-gallery="${escapeHtml(project.id)}" aria-label="Quick view gallery for ${escapeHtml(project.title)}">
              Gallery ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function initProjectsPortfolio() {
    const grid = document.getElementById('projects-grid-mount');
    if (!grid || !DATA.projects) return;

    const filterBtns = document.querySelectorAll('[data-filter-category]');
    const urlCategory = new URLSearchParams(window.location.search).get('category');

    function render(category = 'All') {
      const filtered =
        category === 'All'
          ? DATA.projects
          : DATA.projects.filter((p) => p.category.toLowerCase() === category.toLowerCase());

      if (!filtered.length) {
        grid.innerHTML = `<p>No projects found for "${escapeHtml(category)}". Showing all projects below.</p>`;
        return;
      }

      grid.innerHTML = filtered.map(createProjectCardMarkup).join('');
      attachImageFallbacks(grid);
      initScrollReveal();

      // Re-bind quick gallery triggers
      grid.querySelectorAll('[data-quick-gallery]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const proj = DATA.projects.find((p) => p.id === btn.getAttribute('data-quick-gallery'));
          if (proj && proj.gallery?.length) {
            openLightbox(proj.gallery, 0);
          }
        });
      });

      const countEl = document.getElementById('projects-count');
      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} fictional architectural ${filtered.length === 1 ? 'project' : 'projects'}${category !== 'All' ? ` in ${category}` : ''}`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter-category');
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render(cat);
      });
    });

    if (urlCategory) {
      const matchingBtn = Array.from(filterBtns).find(
        (b) => b.getAttribute('data-filter-category').toLowerCase() === urlCategory.toLowerCase()
      );
      if (matchingBtn) {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        matchingBtn.classList.add('is-active');
        render(matchingBtn.getAttribute('data-filter-category'));
        return;
      }
    }

    render('All');
  }

  /* ------------------------------------------------------------------------
     Project Details Page Renderer (Dynamic with Prev/Next & Related Projects)
  ------------------------------------------------------------------------ */
  function initProjectDetailsPage() {
    const mount = document.getElementById('project-details-mount');
    if (!mount || !DATA.projects) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('project');
    let idx = DATA.projects.findIndex((p) => p.id === slug);
    if (idx === -1) idx = 0;

    const project = DATA.projects[idx];
    const prevProject = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextProject = DATA.projects[(idx + 1) % DATA.projects.length];
    const related = DATA.projects.filter((p) => p.id !== project.id).slice(0, 3);

    document.title = `${project.title} | Architecture Firm`;

    const bannerTitle = document.getElementById('detail-banner-title');
    const bannerCategory = document.getElementById('detail-banner-category');
    const bannerLocation = document.getElementById('detail-banner-location');
    if (bannerTitle) bannerTitle.textContent = project.title;
    if (bannerCategory) bannerCategory.textContent = project.category;
    if (bannerLocation) bannerLocation.textContent = project.location;

    mount.innerHTML = `
      <div class="project-specs-bar">
        <div class="spec-item">
          <strong>Category</strong>
          <span>${escapeHtml(project.category)}</span>
        </div>
        <div class="spec-item">
          <strong>Location (Fictional)</strong>
          <span>${escapeHtml(project.location)}</span>
        </div>
        <div class="spec-item">
          <strong>Built-Up Area</strong>
          <span>${escapeHtml(project.area)}</span>
        </div>
        <div class="spec-item">
          <strong>Status &amp; Year</strong>
          <span>${escapeHtml(project.status)} · ${escapeHtml(project.year)}</span>
        </div>
      </div>

      <div class="media-frame" style="aspect-ratio: 16 / 9; border-radius: var(--radius-lg); margin-bottom: 44px; box-shadow: var(--shadow-lg);">
        <img src="${project.image}" alt="${escapeHtml(project.title)}" />
      </div>

      <div class="split-grid" style="align-items: start; margin-bottom: 56px;">
        <div>
          <span class="eyebrow">Project Overview</span>
          <h2 style="margin-bottom: 16px;">Spatial Narrative &amp; Brief</h2>
          <p style="margin-bottom: 24px; font-size: 1.03rem;">${escapeHtml(project.overview)}</p>

          <span class="eyebrow">Design Concept</span>
          <h3 style="margin-bottom: 12px;">Architectural Response</h3>
          <p style="font-size: 1rem;">${escapeHtml(project.concept)}</p>
        </div>

        <div style="background: var(--color-white); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 30px;">
          <span class="eyebrow">Key Architectural Features</span>
          <h3 style="margin-bottom: 18px;">Material &amp; Spatial Highlights</h3>
          <ul style="display: flex; flex-direction: column; gap: 14px;">
            ${project.features
              .map(
                (feat) => `
              <li style="display: flex; gap: 12px; align-items: flex-start;">
                <span style="width: 22px; height: 22px; border-radius: 50%; background: var(--color-primary); color: #fff; display: grid; place-items: center; flex-shrink: 0; font-size: 0.75rem; margin-top: 2px;">✓</span>
                <span style="color: var(--color-text-muted); font-size: 0.95rem;">${escapeHtml(feat)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
          <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid var(--color-border);">
            <a href="contact.html" class="btn btn--primary" style="width: 100%;">Enquire About a Similar Project</a>
          </div>
        </div>
      </div>

      <div style="margin-bottom: 20px;">
        <span class="eyebrow">Project Gallery</span>
        <h2 style="margin-bottom: 8px;">Photographic Studies &amp; Details</h2>
        <p style="margin-bottom: 24px;">Click any image below to inspect full-screen in the architectural lightbox.</p>
        <div class="gallery-grid" id="detail-gallery-grid">
          ${project.gallery
            .map(
              (item, gIdx) => `
            <button type="button" class="media-frame gallery-tile" data-lightbox-index="${gIdx}" aria-label="Open image: ${escapeHtml(item.caption)}">
              <img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="lazy" />
              <span class="gallery-tile__overlay">
                <span>${escapeHtml(item.caption)}</span>
                <span style="font-weight: 600;">Expand</span>
              </span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <nav class="project-nav-bar" aria-label="Previous and Next Project">
        <a href="project-details.html?project=${encodeURIComponent(prevProject.id)}" class="project-nav-link">
          <span>&larr; Previous Project</span>
          <strong>${escapeHtml(prevProject.title)}</strong>
        </a>
        <a href="projects.html" class="btn btn--outline btn--sm">All Projects</a>
        <a href="project-details.html?project=${encodeURIComponent(nextProject.id)}" class="project-nav-link project-nav-link--next">
          <span>Next Project &rarr;</span>
          <strong>${escapeHtml(nextProject.title)}</strong>
        </a>
      </nav>
    `;

    attachImageFallbacks(mount);

    mount.querySelectorAll('[data-lightbox-index]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const index = parseInt(tile.getAttribute('data-lightbox-index'), 10) || 0;
        openLightbox(project.gallery, index);
      });
    });

    const relatedMount = document.getElementById('related-projects-mount');
    if (relatedMount) {
      relatedMount.innerHTML = related.map(createProjectCardMarkup).join('');
      attachImageFallbacks(relatedMount);
      relatedMount.querySelectorAll('[data-quick-gallery]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const proj = DATA.projects.find((p) => p.id === btn.getAttribute('data-quick-gallery'));
          if (proj?.gallery?.length) openLightbox(proj.gallery, 0);
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Lightbox Modal (Shared across Projects & Project Details)
  ------------------------------------------------------------------------ */
  let lightboxImages = [];
  let lightboxIndex = 0;

  function ensureLightbox() {
    let lb = document.getElementById('af-lightbox');
    if (lb) return lb;

    lb = document.createElement('div');
    lb.id = 'af-lightbox';
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Project Image Lightbox');
    lb.innerHTML = `
      <button type="button" class="lightbox__close" id="lb-close" aria-label="Close lightbox">${ICONS.close}</button>
      <button type="button" class="lightbox__prev" id="lb-prev" aria-label="Previous image">&larr;</button>
      <div class="lightbox__dialog">
        <div class="lightbox__media">
          <img id="lb-img" src="" alt="" />
        </div>
        <p class="lightbox__caption" id="lb-caption"></p>
      </div>
      <button type="button" class="lightbox__next" id="lb-next" aria-label="Next image">&rarr;</button>
    `;
    document.body.appendChild(lb);

    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lb-next').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    return lb;
  }

  function openLightbox(images, startIndex = 0) {
    if (!images || !images.length) return;
    lightboxImages = images;
    lightboxIndex = startIndex;
    const lb = ensureLightbox();
    updateLightboxView();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('af-lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!lightboxImages.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    const item = lightboxImages[lightboxIndex];
    const img = document.getElementById('lb-img');
    const caption = document.getElementById('lb-caption');
    if (img) {
      img.src = item.src;
      img.alt = item.caption || 'Architectural Project Image';
    }
    if (caption) {
      caption.textContent = `${item.caption || ''} (${lightboxIndex + 1} / ${lightboxImages.length})`;
    }
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
  ------------------------------------------------------------------------ */
  function initFaqAccordions() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });

    const faqCatButtons = document.querySelectorAll('[data-faq-filter]');
    if (faqCatButtons.length) {
      faqCatButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-faq-filter');
          faqCatButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
          document.querySelectorAll('.faq-item[data-faq-cat]').forEach((item) => {
            const match = cat === 'All' || item.getAttribute('data-faq-cat') === cat;
            item.style.display = match ? '' : 'none';
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Client-Side Validation & Demo Submission
  ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('project-enquiry-form');
    if (!form) return;

    const statusBox = document.getElementById('form-status');
    const fields = {
      fullName: {
        el: form.querySelector('#fullName'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).')
      },
      email: {
        el: form.querySelector('#email'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
      },
      phone: {
        el: form.querySelector('#phone'),
        validate: (v) =>
          /^[+\d\s\-()]{8,18}$/.test(v.trim()) ? '' : 'Please enter a valid phone number (8–18 digits).'
      },
      projectType: {
        el: form.querySelector('#projectType'),
        validate: (v) => (v.trim() !== '' ? '' : 'Please select a project type.')
      },
      projectArea: {
        el: form.querySelector('#projectArea'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please provide an approximate project area (e.g., 4,500 sq. ft.).')
      },
      projectLocation: {
        el: form.querySelector('#projectLocation'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter the city or site location.')
      },
      message: {
        el: form.querySelector('#message'),
        validate: (v) => (v.trim().length >= 15 ? '' : 'Please share a brief overview of your requirements (at least 15 characters).')
      }
    };

    function validateField(key) {
      const spec = fields[key];
      if (!spec?.el) return true;
      const errMsg = spec.validate(spec.el.value);
      const errNode = form.querySelector(`[data-error-for="${key}"]`);
      spec.el.classList.toggle('is-invalid', Boolean(errMsg));
      if (errNode) errNode.textContent = errMsg;
      return !errMsg;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].el?.addEventListener('blur', () => validateField(key));
      fields[key].el?.addEventListener('input', () => {
        if (fields[key].el.classList.contains('is-invalid')) validateField(key);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      Object.keys(fields).forEach((key) => {
        if (!validateField(key)) allValid = false;
      });

      if (!allValid) {
        if (statusBox) {
          statusBox.className = 'form-status form-status--error is-visible';
          statusBox.innerHTML = '<strong>Please review the highlighted fields above</strong> before submitting your demo enquiry.';
        }
        return;
      }

      const nameVal = escapeHtml(fields.fullName.el.value.trim());
      const typeVal = escapeHtml(fields.projectType.el.value);
      const locVal = escapeHtml(fields.projectLocation.el.value.trim());
      const refCode = 'AF-' + Math.floor(100000 + Math.random() * 900000);

      if (statusBox) {
        statusBox.className = 'form-status form-status--success is-visible';
        statusBox.innerHTML = `
          <strong style="display:block; margin-bottom:6px;">Demo Enquiry Recorded (Reference: ${refCode})</strong>
          Thank you, ${nameVal}. Your fictional enquiry for a <strong>${typeVal}</strong> project in <strong>${locVal}</strong> has been validated on the client side. This is a demonstration portfolio site — no data was transmitted to an external server.
        `;
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Modal Triggers on Any Page
  ------------------------------------------------------------------------ */
  function initGenericGalleryTriggers() {
    document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-open-lightbox');
        const caption = btn.getAttribute('data-caption') || 'Architectural Visual Study';
        openLightbox([{ src, caption }], 0);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    renderWhatsAppFloat();

    renderServicesGrid('home-services-grid', 8);
    initProjectsPortfolio();
    initProjectDetailsPage();
    initFaqAccordions();
    initContactForm();
    initGenericGalleryTriggers();
    attachImageFallbacks(document);
    initScrollReveal();
    initStatCounters();
  });

  window.AF_UI = { openLightbox };
})();
