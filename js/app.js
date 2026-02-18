(() => {
  'use strict';

  /* ================================================================
     Mobile Navigation Toggle
     ================================================================ */

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navMenu.classList.toggle('is-open', !isOpen);
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
      });
    });
  }


  /* ================================================================
     Smooth Scroll for Anchor Links
     ================================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (target.hasAttribute('tabindex') || target.tagName === 'INPUT') {
        target.focus({ preventScroll: true });
      }
    });
  });


  /* ================================================================
     Intersection Observer: Scroll Animations
     ================================================================ */

  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach(el => fadeObserver.observe(el));
  } else {
    fadeElements.forEach(el => el.classList.add('is-visible'));
  }


  /* ================================================================
     Active Nav Link Highlighting on Scroll
     ================================================================ */

  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  const sections = [];

  navLinks.forEach(link => {
    const targetId = link.getAttribute('href');
    const section = document.querySelector(targetId);
    if (section) {
      sections.push({ el: section, link });
    }
  });

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const match = sections.find(s => s.el === entry.target);
          if (match) {
            match.link.classList.toggle('is-active', entry.isIntersecting);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(({ el }) => navObserver.observe(el));
  }
})();
