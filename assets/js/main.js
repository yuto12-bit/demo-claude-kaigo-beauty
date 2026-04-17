/* ==========================================
   彩灯り (Irodori Care) - main.js
   Lightweight JS: loading, header, menu, fade-up, hero parallax
   ========================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------
     0. Loading screen
  ------------------------------------------ */
  var loader = document.getElementById('site-loading');

  if (loader) {
    // Bar animation takes 1.4s (delay 0.5s + duration 1.4s = 1.9s total)
    // Wait at least that long before hiding
    var MIN_DISPLAY = 1900;
    var startTime = Date.now();

    function hideLoader() {
      var elapsed = Date.now() - startTime;
      var wait = Math.max(0, MIN_DISPLAY - elapsed);
      setTimeout(function () {
        loader.classList.add('is-hidden');
        // Remove from DOM after fade-out transition (0.7s)
        setTimeout(function () {
          if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 750);
      }, wait);
    }

    // Hide after all resources (images) are loaded
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }

    // Hard fallback: never block the user more than 5s
    setTimeout(function () {
      loader.classList.add('is-hidden');
    }, 5000);
  }

  /* ------------------------------------------
     1. Header scroll state
  ------------------------------------------ */
  const header = document.querySelector('.site-header');

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 72) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // run on load

  /* ------------------------------------------
     2. Mobile navigation drawer
  ------------------------------------------ */
  const menuBtn = document.querySelector('.menu-circle');
  const navDrawer = document.querySelector('.nav-drawer');

  if (menuBtn && navDrawer) {
    menuBtn.addEventListener('click', function () {
      const isOpen = navDrawer.classList.toggle('is-open');
      menuBtn.classList.toggle('is-active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close when a nav link is clicked
    navDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navDrawer.classList.remove('is-open');
        menuBtn.classList.remove('is-active');
        document.body.style.overflow = '';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navDrawer.classList.contains('is-open')) {
        navDrawer.classList.remove('is-open');
        menuBtn.classList.remove('is-active');
        document.body.style.overflow = '';
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------
     3. Fade-up on scroll (IntersectionObserver)
  ------------------------------------------ */
  if (!prefersReducedMotion) {
    const fadeEls = document.querySelectorAll('.fade-up');

    if (fadeEls.length && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -32px 0px'
        }
      );

      fadeEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback: make all visible immediately
      fadeEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  /* ------------------------------------------
     4. Hero parallax (very subtle, index only)
  ------------------------------------------ */
  if (!prefersReducedMotion) {
    const heroBg = document.querySelector('.hero__bg');

    if (heroBg) {
      var ticking = false;

      function applyParallax() {
        var scrollY = window.scrollY;
        var viewH = window.innerHeight;
        if (scrollY < viewH) {
          heroBg.style.transform = 'translateY(' + (scrollY * 0.12) + 'px)';
        }
        ticking = false;
      }

      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(applyParallax);
          ticking = true;
        }
      }, { passive: true });
    }
  }

  /* ------------------------------------------
     5. Service card thumbnail color placeholders
        (fallback: ensure aria labels are set)
  ------------------------------------------ */
  document.querySelectorAll('.service-card__media').forEach(function (el) {
    el.setAttribute('role', 'img');
    if (!el.getAttribute('aria-label')) {
      var card = el.closest('.service-card');
      var title = card && card.querySelector('.service-card__title');
      if (title) el.setAttribute('aria-label', title.textContent.trim() + 'のイメージ');
    }
  });

  /* ------------------------------------------
     6. Smooth scroll for anchor links
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
