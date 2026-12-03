/* ==========================================================================
   Vidhya Clothing Store — Interactive Behaviors
   Plain, dependency-free JavaScript loaded with `defer`
   ========================================================================== */

(() => {
  'use strict';

  // Enable progressive enhancement hooks in CSS
  document.documentElement.classList.add('js-enabled');

  /* -------------------- 1. Dynamic Footer Year -------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------- 2. Mobile Navigation Drawer -------------------- */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!primaryNav.classList.contains('is-open')) return;
      if (header && !header.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && primaryNav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  /* -------------------- 3. Header Scroll State & Active Nav -------------------- */
  if (header) {
    const toggleHeaderScrolled = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    toggleHeaderScrolled();
    window.addEventListener('scroll', toggleHeaderScrolled, { passive: true });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* -------------------- 4. Subtle Scroll-Reveal Animation -------------------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else if (revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12,
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------- 5. Service-to-Form Prefill -------------------- */
  const serviceSelect = document.getElementById('service');
  const nameInput = document.getElementById('name');
  const serviceLinks = Array.from(document.querySelectorAll('.service-link[data-service]'));

  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const selectedService = link.getAttribute('data-service');
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
      if (nameInput) {
        // Delay focus slightly so smooth scrolling settles cleanly
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  /* -------------------- 6. Testimonials Carousel Controls -------------------- */
  const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
  const dotButtons = Array.from(document.querySelectorAll('#testimonial-dots .dot'));
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let activeTestimonialIndex = 0;

  function showTestimonial(index) {
    if (testimonialCards.length === 0) return;
    const total = testimonialCards.length;
    activeTestimonialIndex = ((index % total) + total) % total;

    testimonialCards.forEach((card, i) => {
      card.classList.toggle('is-active', i === activeTestimonialIndex);
    });

    dotButtons.forEach((dot, i) => {
      const isSelected = i === activeTestimonialIndex;
      dot.classList.toggle('is-active', isSelected);
      dot.setAttribute('aria-selected', String(isSelected));
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => showTestimonial(activeTestimonialIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => showTestimonial(activeTestimonialIndex + 1));
  }

  dotButtons.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.getAttribute('data-index'));
      if (!Number.isNaN(index)) {
        showTestimonial(index);
      }
    });

    dot.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const nextIndex = (activeTestimonialIndex + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
        dotButtons[nextIndex]?.focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prevIndex = (activeTestimonialIndex - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prevIndex);
        dotButtons[prevIndex]?.focus();
      }
    });
  });

  /* -------------------- 7. Contact Form Validation -------------------- */
  const contactForm = document.getElementById('contact-form');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('form-status');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function validateForm() {
    let isValid = true;

    const nameValue = nameInput ? nameInput.value.trim() : '';
    if (nameValue.length < 2) {
      setFieldError(nameInput, 'name-error', 'Please enter your full name.');
      isValid = false;
    } else {
      setFieldError(nameInput, 'name-error', '');
    }

    const emailValue = emailInput ? emailInput.value.trim() : '';
    if (!emailPattern.test(emailValue)) {
      setFieldError(emailInput, 'email-error', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError(emailInput, 'email-error', '');
    }

    const messageValue = messageInput ? messageInput.value.trim() : '';
    if (messageValue.length < 10) {
      setFieldError(messageInput, 'message-error', 'Please share a brief note (at least 10 characters).');
      isValid = false;
    } else {
      setFieldError(messageInput, 'message-error', '');
    }

    return isValid;
  }

  if (contactForm) {
    [
      [nameInput, 'name-error'],
      [emailInput, 'email-error'],
      [messageInput, 'message-error'],
    ].forEach(([input, errorId]) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(input, errorId, '');
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }

      if (!validateForm()) {
        if (formStatus) {
          formStatus.textContent = 'Please review the highlighted fields above.';
          formStatus.classList.add('is-error');
        }
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      // Static-site confirmation state (connect Formspree/Netlify or backend endpoint via form action when deploying)
      const chosenService = serviceSelect ? serviceSelect.value : 'your inquiry';
      const visitorName = nameInput ? nameInput.value.trim() : 'Friend';

      contactForm.reset();
      if (formStatus) {
        formStatus.textContent = `Thank you, ${visitorName}. Your request regarding "${chosenService}" has been recorded (placeholder preview mode — connect a form endpoint before going live).`;
        formStatus.classList.add('is-success');
      }
    });
  }
})();
