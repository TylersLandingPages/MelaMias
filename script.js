/* ============================================================
   MelaMias Catering & Cleaning — script.js
   ------------------------------------------------------------
   Handles:
     - Sticky header shadow on scroll
     - Mobile menu open/close + close on link click
     - Auto-updating copyright year
     - Contact form front-end validation + success message
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. Sticky header — add .scrolled class once user scrolls
     ---------------------------------------------------------- */
  const header = document.getElementById('siteHeader');

  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 8) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  /* ----------------------------------------------------------
     2. Mobile menu toggle
     ---------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav  = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu whenever a link inside it is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }


  /* ----------------------------------------------------------
     3. Auto-update copyright year
     ---------------------------------------------------------- */
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  /* ----------------------------------------------------------
     4. Contact form — front-end only
     ------------------------------------------------------------
     This handler is for the demo/no-backend state. To wire the
     form to a real service:
       - Set the form's `action` attribute (e.g. Formspree URL)
       - Remove or adjust the e.preventDefault() call below
     ---------------------------------------------------------- */
  const form     = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Reset state
      if (feedback) {
        feedback.textContent = '';
        feedback.classList.remove('success', 'error');
      }

      // Basic required-field check
      const name    = form.querySelector('#name');
      const phone   = form.querySelector('#phone');
      const service = form.querySelector('#service');

      if (!name.value.trim() || !phone.value.trim() || !service.value) {
        showFeedback('Please fill out your name, phone, and the service you need.', 'error');
        return;
      }

      // Simple phone sanity check (at least 7 digits)
      const digitCount = phone.value.replace(/\D/g, '').length;
      if (digitCount < 7) {
        showFeedback('Please enter a valid phone number.', 'error');
        return;
      }

      // Success state. Replace with real submission logic when ready.
      showFeedback('Thanks! Your request was received. We\'ll be in touch within one business day.', 'success');
      form.reset();
    });
  }

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.add(type);
  }

})();
