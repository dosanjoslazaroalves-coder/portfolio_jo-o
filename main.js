/**
 * Portfólio Pessoal — João Araújo
 * Interações: navegação responsiva, vidro ao rolar, scroll reveal alternado,
 * parallax discreto (Hero e capturas de projetos) e destaque de seção ativa.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = mobileNav ? Array.from(mobileNav.querySelectorAll('a')) : [];
  const desktopLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const heroImage = document.querySelector('.hero-image img');
  const projectMediaBlocks = Array.from(document.querySelectorAll('[data-parallax-media]'));
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const trackedSections = Array.from(document.querySelectorAll('main section[id]'));

  const currentYearEl = document.getElementById('currentYear');

  /* ========== ANO AUTOMÁTICO NO RODAPÉ ========== */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ========== MENU MOBILE ACESSÍVEL ========== */
  function setMobileMenuOpen(isOpen) {
    if (!hamburger || !mobileNav) return;

    hamburger.classList.toggle('active', isOpen);
    mobileNav.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen && mobileLinks.length > 0) {
      mobileLinks[0].focus();
    }
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = !mobileNav.classList.contains('active');
      setMobileMenuOpen(isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('active')) {
        setMobileMenuOpen(false);
        hamburger.focus();
      }
    });
  }

  /* ========== DESTAQUE DA SEÇÃO ATIVA NO MENU ========== */
  function setActiveNavLink(sectionId) {
    const targetHash = `#${sectionId}`;
    [...desktopLinks, ...mobileLinks].forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === targetHash);
    });
  }

  function updateActiveSection(scrollY) {
    if (trackedSections.length === 0) return;

    const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      setActiveNavLink(trackedSections[trackedSections.length - 1].id);
      return;
    }

    const probeY = scrollY + window.innerHeight * 0.35;
    let activeSection = trackedSections[0];
    trackedSections.forEach((section) => {
      if (section.offsetTop <= probeY) {
        activeSection = section;
      }
    });

    setActiveNavLink(activeSection.id);
  }

  /* ========== PARALLAX DISCRETO NA HERO E NOS PROJETOS ========== */
  function updateParallax(scrollY) {
    if (prefersReducedMotion.matches) {
      if (heroImage) heroImage.style.transform = '';
      projectMediaBlocks.forEach((block) => {
        const inner = block.querySelector('.project-parallax');
        if (inner) inner.style.transform = '';
      });
      return;
    }

    if (heroImage && scrollY <= window.innerHeight) {
      const heroOffset = Math.round(scrollY * 0.15 * 10) / 10;
      heroImage.style.transform = `translate3d(0, ${heroOffset}px, 0)`;
    }

    const viewportCenter = window.innerHeight * 0.5;
    projectMediaBlocks.forEach((block) => {
      const inner = block.querySelector('.project-parallax');
      if (!inner) return;

      const rect = block.getBoundingClientRect();
      if (rect.bottom < -60 || rect.top > window.innerHeight + 60) return;

      const blockCenter = rect.top + rect.height * 0.5;
      const distanceRatio = (viewportCenter - blockCenter) / window.innerHeight;
      const clampedOffset = Math.max(-16, Math.min(16, Math.round(distanceRatio * 22 * 10) / 10));
      inner.style.transform = `translate3d(0, ${clampedOffset}px, 0)`;
    });
  }

  /* ========== NAVBAR SCROLL & ATUALIZAÇÃO POR FRAME ========== */
  let scrollTicking = false;

  function updateOnScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;

    if (nav) {
      nav.classList.toggle('scrolled', scrollY > 80);
    }

    updateActiveSection(scrollY);
    updateParallax(scrollY);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  prefersReducedMotion.addEventListener('change', updateOnScroll);
  updateOnScroll();

  /* ========== SCROLL REVEAL (INTERSECTION OBSERVER) ========== */
  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========== SMOOTH SCROLL PARA ÂNCORAS INTERNAS ========== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start',
      });

      if (history.pushState) {
        history.pushState(null, '', href);
      }
    });
  });
})();
