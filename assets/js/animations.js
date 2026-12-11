/* ============================================================
   AHS – animations.js
   Enhanced scroll + entrance transitions powered by GSAP +
   ScrollTrigger. Transform-only (no opacity on text) so
   contrast is preserved. Fully disabled for reduced motion.
   ============================================================ */
(function () {
  'use strict';

  if (!window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Release the lightweight built-in reveal classes; GSAP takes over.
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.remove('reveal');
      el.classList.add('is-visible');
    });

    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      /* ---------- Hero entrance ---------- */
      var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo('.hero-eyebrow', { y: 24 }, { y: 0, duration: .7 })
        .fromTo('.hero-title', { y: 32 }, { y: 0, duration: .9 }, '-=.45')
        .fromTo('.hero-lead', { y: 24 }, { y: 0, duration: .8 }, '-=.55')
        .fromTo('.hero-actions .btn', { y: 24, scale: .96 }, { y: 0, scale: 1, duration: .65, stagger: .1 }, '-=.45');

      /* ---------- Section headings ---------- */
      gsap.utils.toArray('.section-heading').forEach(function (el) {
        gsap.fromTo(el, { y: 26 }, {
          y: 0, duration: .8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%' }
        });
      });

      gsap.utils.toArray('.section-title').forEach(function (el) {
        if (el.closest('.section-heading')) return;
        gsap.fromTo(el, { y: 26 }, {
          y: 0, duration: .8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      /* ---------- About ---------- */
      gsap.utils.toArray('#about .body-copy, #about .about-points li, #about .btn').forEach(function (el, i) {
        gsap.fromTo(el, { y: 22 }, {
          y: 0, duration: .7, ease: 'power2.out', delay: (i % 3) * .06,
          scrollTrigger: { trigger: el, start: 'top 90%' }
        });
      });

      /* ---------- Services (staggered cards) ---------- */
      var services = gsap.utils.toArray('#servicesGrid .service-card');
      if (services.length) {
        gsap.fromTo(services, { y: 30, scale: .97 }, {
          y: 0, scale: 1, clearProps: 'transform', duration: .7, stagger: .08, ease: 'power2.out',
          scrollTrigger: { trigger: '#servicesGrid', start: 'top 82%' }
        });
      }

      /* ---------- Why choose us ---------- */
      var whys = gsap.utils.toArray('.why-item');
      if (whys.length) {
        gsap.fromTo(whys, { y: 24, scale: .98 }, {
          y: 0, scale: 1, duration: .6, stagger: .07, ease: 'power2.out',
          scrollTrigger: { trigger: '.why-grid', start: 'top 84%' }
        });
      }

      /* ---------- Before / after cards ---------- */
      var baCards = gsap.utils.toArray('.ba-card');
      if (baCards.length) {
        gsap.fromTo(baCards, { y: 28 }, {
          y: 0, duration: .7, stagger: .12, ease: 'power2.out',
          scrollTrigger: { trigger: '#baList', start: 'top 84%' }
        });
      }

      /* ---------- Gallery items (staggered, re-filter safe) ---------- */
      var galleryItems = gsap.utils.toArray('.gallery-item');
      if (galleryItems.length) {
        gsap.fromTo(galleryItems, { y: 24, scale: .96 }, {
          y: 0, scale: 1, duration: .55, stagger: { amount: .5, from: 'start' }, ease: 'power2.out',
          scrollTrigger: { trigger: '#galleryGrid', start: 'top 88%' }
        });
      }
      document.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        });
      });

      /* ---------- Clients + reviews + hours + contact + findus + footer ---------- */
      ['.client-panel', '.review-panel', '.hours-card', '.contact-form', '.findus-panel', '.prefooter'].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (!el) return;
        gsap.fromTo(el, { y: 28 }, {
          y: 0, duration: .8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      /* ---------- Contact list + map ---------- */
      gsap.utils.toArray('.contact-list li').forEach(function (el, i) {
        gsap.fromTo(el, { y: 18 }, {
          y: 0, duration: .5, ease: 'power2.out', delay: i * .05,
          scrollTrigger: { trigger: '.contact-list', start: 'top 88%' }
        });
      });
    });
  });
})();
