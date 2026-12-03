/* ==========================================================================
   Vidhya Clothing Store — Production Interactive Behaviors
   Plain, dependency-free JavaScript loaded with `defer`
   ========================================================================== */

(() => {
  'use strict';

  /* ========================================================================
     STORE CONFIGURATION — REPLACE PLACEHOLDERS BEFORE GOING LIVE
     Never store private API secrets or passwords in client-side JavaScript.
     ======================================================================== */
  const STORE_CONFIG = {
    storeName: 'Vidhya Clothing Store',

    // PLACEHOLDER: WhatsApp Business number in international format, digits only (e.g. '919876543210')
    whatsappNumber: '',

    // PLACEHOLDER: Official store enquiry email address (e.g. 'hello@yourdomain.com')
    contactEmail: '',

    // PLACEHOLDER: Display phone number with country code (e.g. '+91 98765 43210')
    contactPhone: '',

    // PLACEHOLDER: Form backend mode: '' (not connected), 'formspree', or 'netlify'
    formProvider: '',

    // PLACEHOLDER: Required when formProvider is 'formspree' (e.g. 'https://formspree.io/f/yourFormId')
    formEndpoint: '',
  };

  // Expose read-only config snapshot for diagnostics without allowing accidental mutation
  Object.freeze(STORE_CONFIG);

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
        const hasOption = Array.from(serviceSelect.options).some((opt) => opt.value === selectedService);
        if (hasOption) {
          serviceSelect.value = selectedService;
        }
      }
      if (nameInput) {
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
      dot.setAttribute('aria-pressed', String(isSelected));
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

  /* -------------------- 7. Shared Validation & Sanitization Helpers -------------------- */
  const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  const phoneAllowedChars = /^[+\d\s().-]+$/;
  const controlCharsPattern = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

  function sanitizeText(value) {
    return String(value || '').replace(controlCharsPattern, '').trim();
  }

  function isValidEmail(value) {
    const cleaned = sanitizeText(value);
    if (!cleaned || cleaned.length > 254) return false;
    if (cleaned.includes('..')) return false;
    return emailPattern.test(cleaned);
  }

  function isValidPhone(value) {
    const cleaned = sanitizeText(value);
    if (!cleaned) return true; // Optional field
    if (cleaned.length > 25 || !phoneAllowedChars.test(cleaned)) return false;
    const digits = cleaned.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  function normalizeWhatsAppDigits(rawNumber) {
    const digits = String(rawNumber || '').replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) return '';
    return digits;
  }

  function buildWhatsAppEnquiryUrl(digits, details) {
    const lines = [
      `Hello ${STORE_CONFIG.storeName},`,
      'I would like to make an enquiry.',
    ];

    if (details.service) {
      lines.push(`Service: ${details.service}`);
    }
    if (details.name) {
      lines.push(`Name: ${details.name}`);
    }
    if (details.phone) {
      lines.push(`Phone: ${details.phone}`);
    }
    if (details.email) {
      lines.push(`Email: ${details.email}`);
    }
    if (details.message) {
      lines.push(`Message: ${details.message}`);
    }

    const encodedText = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${digits}?text=${encodedText}`;
  }

  function buildMailtoUrl(emailAddress, subject, body) {
    const params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (body) params.set('body', body);
    const query = params.toString().replace(/\+/g, '%20');
    return `mailto:${emailAddress}${query ? `?${query}` : ''}`;
  }

  /* -------------------- 8. Contact Channels (Phone, WhatsApp, Email) -------------------- */
  const phoneLink = document.getElementById('contact-phone-link');
  const whatsappDirectLink = document.getElementById('whatsapp-direct-link');
  const emailLink = document.getElementById('contact-email-link');
  const channelStatus = document.getElementById('contact-channel-status');

  function setChannelStatus(message, isError = false) {
    if (!channelStatus) return;
    channelStatus.textContent = message;
    channelStatus.className = isError ? 'channel-status is-error' : 'channel-status';
  }

  // Phone link setup
  if (phoneLink) {
    const cleanPhoneDisplay = sanitizeText(STORE_CONFIG.contactPhone);
    const phoneDigits = cleanPhoneDisplay.replace(/[^\d+]/g, '');
    if (cleanPhoneDisplay && phoneDigits.replace(/\D/g, '').length >= 7) {
      phoneLink.textContent = cleanPhoneDisplay;
      phoneLink.setAttribute('href', `tel:${phoneDigits}`);
    } else {
      phoneLink.addEventListener('click', (event) => {
        event.preventDefault();
        setChannelStatus('Store phone number is not configured yet. Please update STORE_CONFIG.contactPhone in script.js.');
      });
    }
  }

  // Email link setup (supports index.html and legal pages)
  const configuredEmail = isValidEmail(STORE_CONFIG.contactEmail) ? sanitizeText(STORE_CONFIG.contactEmail) : '';
  document.querySelectorAll('[data-legal-email]').forEach((el) => {
    if (configuredEmail) {
      el.textContent = configuredEmail;
      if (el.tagName === 'A') {
        el.setAttribute('href', buildMailtoUrl(configuredEmail, `Enquiry — ${STORE_CONFIG.storeName}`, ''));
      }
    }
  });

  if (emailLink) {
    if (configuredEmail) {
      emailLink.textContent = configuredEmail;
      emailLink.setAttribute(
        'href',
        buildMailtoUrl(
          configuredEmail,
          `Boutique Enquiry — ${STORE_CONFIG.storeName}`,
          `Hello ${STORE_CONFIG.storeName},\n\nI would like to enquire about:\n`
        )
      );
    } else {
      emailLink.addEventListener('click', (event) => {
        event.preventDefault();
        setChannelStatus('Store email address is not configured yet. Please update STORE_CONFIG.contactEmail in script.js.');
      });
    }
  }

  // WhatsApp direct link setup
  const configuredWhatsAppDigits = normalizeWhatsAppDigits(STORE_CONFIG.whatsappNumber);
  if (whatsappDirectLink) {
    if (configuredWhatsAppDigits) {
      const url = buildWhatsAppEnquiryUrl(configuredWhatsAppDigits, {
        service: 'Boutique Appointment / General Enquiry',
      });
      whatsappDirectLink.setAttribute('href', url);
      whatsappDirectLink.setAttribute('target', '_blank');
      whatsappDirectLink.setAttribute('rel', 'noopener noreferrer');
    } else {
      whatsappDirectLink.addEventListener('click', (event) => {
        event.preventDefault();
        setChannelStatus('WhatsApp Business number is not configured yet. Please update STORE_CONFIG.whatsappNumber in script.js.');
      });
    }
  }

  /* -------------------- 9. Contact Form Validation, Spam Protection & Submission -------------------- */
  const contactForm = document.getElementById('contact-form');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const messageInput = document.getElementById('message');
  const honeypotInput = document.getElementById('website-hp');
  const submitBtn = document.getElementById('contact-submit-btn');
  const whatsappFormBtn = document.getElementById('whatsapp-form-btn');
  const formStatus = document.getElementById('form-status');

  const formLoadedAt = Date.now();
  const SUBMISSION_COOLDOWN_MS = 30000;
  const SUBMISSION_STORAGE_KEY = 'vidhya_last_submission';
  let isSubmitting = false;
  let lastSubmissionMemory = null;

  function setFormStatus(message, state = '') {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = state ? `form-status is-${state}` : 'form-status';
  }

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

  function validateField(input) {
    if (!input) return true;
    const id = input.id;

    if (id === 'name') {
      const val = sanitizeText(input.value);
      if (val.length < 2) {
        setFieldError(input, 'name-error', 'Please enter your full name (at least 2 characters).');
        return false;
      }
      if (val.length > 100) {
        setFieldError(input, 'name-error', 'Name must be 100 characters or fewer.');
        return false;
      }
      setFieldError(input, 'name-error', '');
      return true;
    }

    if (id === 'email') {
      const val = sanitizeText(input.value);
      if (!isValidEmail(val)) {
        setFieldError(input, 'email-error', 'Please enter a valid email address.');
        return false;
      }
      setFieldError(input, 'email-error', '');
      return true;
    }

    if (id === 'phone') {
      const val = sanitizeText(input.value);
      if (!isValidPhone(val)) {
        setFieldError(input, 'phone-error', 'Please enter a valid phone number (7–15 digits) or leave this blank.');
        return false;
      }
      setFieldError(input, 'phone-error', '');
      return true;
    }

    if (id === 'message') {
      const val = sanitizeText(input.value);
      if (val.length < 10) {
        setFieldError(input, 'message-error', 'Please share a brief note (at least 10 characters).');
        return false;
      }
      if (val.length > 2000) {
        setFieldError(input, 'message-error', 'Message must be 2000 characters or fewer.');
        return false;
      }
      setFieldError(input, 'message-error', '');
      return true;
    }

    return true;
  }

  function validateForm() {
    const nameValid = validateField(nameInput);
    const emailValid = validateField(emailInput);
    const phoneValid = validateField(phoneInput);
    const messageValid = validateField(messageInput);
    return nameValid && emailValid && phoneValid && messageValid;
  }

  function getLastSubmissionRecord() {
    try {
      const raw = window.sessionStorage.getItem(SUBMISSION_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
    return lastSubmissionMemory;
  }

  function setLastSubmissionRecord(record) {
    lastSubmissionMemory = record;
    try {
      window.sessionStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage failures gracefully
    }
  }

  function getPayloadFingerprint(data) {
    return `${data.email.toLowerCase()}|${data.service}|${data.message}`;
  }

  function resolveFormBackend() {
    const provider = STORE_CONFIG.formProvider;
    const configuredEndpoint = sanitizeText(STORE_CONFIG.formEndpoint);
    const htmlAction = contactForm ? sanitizeText(contactForm.getAttribute('action')) : '';
    const candidateEndpoint = configuredEndpoint || htmlAction;

    if (provider === 'netlify') {
      return { mode: 'netlify', url: '/' };
    }

    if (provider === 'formspree' || (!provider && candidateEndpoint)) {
      const isPlaceholder =
        !candidateEndpoint ||
        candidateEndpoint.includes('.example') ||
        candidateEndpoint.includes('your-id') ||
        candidateEndpoint.includes('yourFormId');

      if (!isPlaceholder && candidateEndpoint.startsWith('https://')) {
        return { mode: 'formspree', url: candidateEndpoint };
      }
    }

    return { mode: 'unconfigured', url: '' };
  }

  async function submitToBackend(backend, payload) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      if (backend.mode === 'netlify') {
        const body = new URLSearchParams({
          'form-name': 'contact',
          _gotcha: '',
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          service: payload.service,
          message: payload.message,
        });

        const response = await fetch(backend.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}.`);
        }
        return;
      }

      if (backend.mode === 'formspree') {
        const response = await fetch(backend.url, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            service: payload.service,
            message: payload.message,
            _subject: `New Enquiry (${payload.service}) — ${STORE_CONFIG.storeName}`,
            _gotcha: '',
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          let errorDetail = `Submission failed (HTTP ${response.status}).`;
          try {
            const data = await response.json();
            if (Array.isArray(data?.errors) && data.errors.length > 0) {
              errorDetail = data.errors
                .map((err) => sanitizeText(err?.message))
                .filter(Boolean)
                .join(' ');
            }
          } catch {
            // Keep default HTTP status message if response is not JSON
          }
          throw new Error(errorDetail);
        }
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (contactForm) {
    [
      [nameInput, 'name-error'],
      [emailInput, 'email-error'],
      [phoneInput, 'phone-error'],
      [messageInput, 'message-error'],
    ].forEach(([input, errorId]) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(input, errorId, '');
        }
      });
      input.addEventListener('blur', () => {
        if (sanitizeText(input.value).length > 0 || input.hasAttribute('required')) {
          validateField(input);
        }
      });
    });

    // WhatsApp enquiry from form fields
    if (whatsappFormBtn) {
      whatsappFormBtn.addEventListener('click', () => {
        if (!configuredWhatsAppDigits) {
          setFormStatus(
            'WhatsApp enquiries are not configured yet. Please add STORE_CONFIG.whatsappNumber in script.js before going live.',
            'error'
          );
          return;
        }

        const nameVal = sanitizeText(nameInput?.value);
        const emailVal = sanitizeText(emailInput?.value);
        const phoneVal = sanitizeText(phoneInput?.value);
        const serviceVal = sanitizeText(serviceSelect?.value) || 'General Inquiry';
        const messageVal = sanitizeText(messageInput?.value);

        if (phoneVal && !isValidPhone(phoneVal)) {
          setFieldError(phoneInput, 'phone-error', 'Please enter a valid phone number (7–15 digits) or leave this blank.');
          phoneInput?.focus();
          return;
        }

        const waUrl = buildWhatsAppEnquiryUrl(configuredWhatsAppDigits, {
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          service: serviceVal,
          message: messageVal,
        });

        const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          window.location.href = waUrl;
        }
        setFormStatus('Opening WhatsApp with your prefilled enquiry details.', 'success');
      });
    }

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      setFormStatus('');

      // Honeypot check: silently ignore automated bot submissions
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        setFormStatus('Unable to process this submission.', 'error');
        return;
      }

      // Minimum interaction time spam check
      if (Date.now() - formLoadedAt < 1500) {
        setFormStatus('Please wait a moment and try submitting the form again.', 'error');
        return;
      }

      if (!validateForm()) {
        setFormStatus('Please review the highlighted fields above.', 'error');
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }

      const selectedService = sanitizeText(serviceSelect?.value);
      const allowedServices = serviceSelect
        ? Array.from(serviceSelect.options).map((opt) => opt.value)
        : [];
      const safeService = allowedServices.includes(selectedService) ? selectedService : 'General Inquiry';

      const payload = {
        name: sanitizeText(nameInput?.value),
        email: sanitizeText(emailInput?.value),
        phone: sanitizeText(phoneInput?.value),
        service: safeService,
        message: sanitizeText(messageInput?.value),
      };

      // Prevent duplicate or rapid repeat submissions
      const now = Date.now();
      const fingerprint = getPayloadFingerprint(payload);
      const lastRecord = getLastSubmissionRecord();
      if (lastRecord) {
        if (lastRecord.fingerprint === fingerprint) {
          setFormStatus('This enquiry has already been submitted. Please modify your message if you need to send another request.', 'error');
          return;
        }
        if (now - lastRecord.timestamp < SUBMISSION_COOLDOWN_MS) {
          const waitSeconds = Math.ceil((SUBMISSION_COOLDOWN_MS - (now - lastRecord.timestamp)) / 1000);
          setFormStatus(`Please wait ${waitSeconds} seconds before sending another enquiry.`, 'error');
          return;
        }
      }

      const backend = resolveFormBackend();
      if (backend.mode === 'unconfigured') {
        setFormStatus(
          'No form backend is connected yet, so your message was not sent. Connect Formspree or Netlify Forms in STORE_CONFIG (script.js) before launch.',
          'error'
        );
        return;
      }

      isSubmitting = true;
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Request Appointment';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Request...';
      }
      contactForm.setAttribute('aria-busy', 'true');
      setFormStatus('Sending your enquiry, please wait...', 'loading');

      try {
        await submitToBackend(backend, payload);
        setLastSubmissionRecord({ fingerprint, timestamp: Date.now() });
        contactForm.reset();
        setFormStatus(
          `Thank you, ${payload.name}. Your enquiry regarding "${payload.service}" has been sent.`,
          'success'
        );
      } catch (error) {
        const isAbort = error && error.name === 'AbortError';
        const errorMessage = isAbort
          ? 'The request timed out. Please check your internet connection and try again.'
          : error?.message || 'Unable to send your enquiry right now. Please try again shortly.';
        setFormStatus(errorMessage, 'error');
      } finally {
        isSubmitting = false;
        contactForm.removeAttribute('aria-busy');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
})();
