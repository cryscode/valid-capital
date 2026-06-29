/* ═══════════════════════════════════════════════
   VALID CAPITAL SOLUTION LTD | Main JavaScript
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Mobile nav toggle ── */
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('mobileMenu');
  let menuOpen = false;

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menuOpen = !menuOpen;
      menu.style.display = menuOpen ? 'flex' : 'none';
    });
    toggle.addEventListener('keydown', e => { if (e.key === 'Enter') toggle.click(); });
    document.querySelectorAll('.mobile-link').forEach(l => {
      l.addEventListener('click', () => { menuOpen = false; menu.style.display = 'none'; });
    });
    document.addEventListener('click', e => {
      if (menuOpen && !toggle.contains(e.target) && !menu.contains(e.target)) {
        menuOpen = false; menu.style.display = 'none';
      }
    });
  }

  /* ── Active nav link on scroll (index page only) ── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  if (sections.length && navLinks.length) {
    const sectionObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(l => { l.style.color = ''; l.classList.remove('scroll-active'); });
          const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
          if (active && !active.classList.contains('nav-cta')) active.classList.add('scroll-active');
        }
      });
    }, { threshold: 0.35 });
    sections.forEach(s => sectionObs.observe(s));
  }

  /* ── Highlight active page link (multi-page) ── */
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === currentPage) link.classList.add('active');
  });

  /* ── Scroll-to-top button ── */
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('show', window.scrollY > 500);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Contact form validation ── */
  const formSubmit = document.getElementById('formSubmit');
  if (formSubmit) {
    formSubmit.addEventListener('click', () => {
      const name  = document.getElementById('f-name').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const msg   = document.getElementById('f-msg').value.trim();
      if (!name || !email || !msg) {
        alert('Please fill in the required fields (Name, Email, Message).');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      document.getElementById('contactForm').style.display  = 'none';
      document.getElementById('formSuccess').style.display  = 'block';
    });
  }

  /* ── Service tab switching (services.html) ── */
  const serviceTabs = document.querySelectorAll('.service-tab');
  if (serviceTabs.length) {
    serviceTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active from all tabs
        serviceTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Scroll the matching panel into view smoothly
        const panelId = 'panel-' + tab.dataset.panel;
        const panel = document.getElementById(panelId);
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          // Briefly highlight the panel
          panel.style.borderColor = 'var(--blue-light)';
          setTimeout(() => { panel.style.borderColor = ''; }, 800);
        }
      });
    });
  }

  /* ── Fade-in on scroll ── */
  const fadeEls = document.querySelectorAll(
    '.commodity-card, .market-card, .comp-card, .chain-card, .service-panel'
  );
  if (fadeEls.length) {
    const fadeObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity   = '1';
          e.target.style.transform = 'translateY(0)';
          fadeObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => {
      el.style.opacity    = '0';
      el.style.transform  = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      fadeObs.observe(el);
    });
  }

});
