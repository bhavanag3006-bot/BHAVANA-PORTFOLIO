/**
 * Bhavana Portfolio — Interactive Scripts
 * Handles navigation, theme switching, skill filters, project modals,
 * scroll animations, resume feedback, and contact form validation.
 */

(() => {
  'use strict';

  const PROJECT_DATA = {
    shopora: {
      category: 'E-Commerce Web Application',
      title: 'Shopora E-commerce Website',
      description:
        'A full-featured, responsive online storefront engineered to deliver smooth product discovery, dynamic shopping cart workflows, and clean database-backed inventory organization.',
      features: [
        'Responsive product catalog with category filtering, search, and price sorting.',
        'Interactive shopping cart drawer with live quantity updates and subtotal calculation.',
        'Structured checkout flow with client-side validation and order summary.',
        'Modular React.js components backed by clean SQL relational schema design.'
      ],
      tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'SQL']
    },
    attendance: {
      category: 'Operations & Analytics Dashboard',
      title: 'Trainer Attendance Dashboard',
      description:
        'A centralized attendance tracking and reporting web dashboard designed to streamline daily trainer check-ins, batch schedules, and attendance analytics.',
      features: [
        'Daily attendance logging with status filters (Present, Absent, Late, On Leave).',
        'Visual summary metrics and session insights for quick administrative review.',
        'Python-powered backend validation and structured SQL record persistence.',
        'Clean, responsive dashboard layout tailored for desktop and tablet screens.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'SQL']
    },
    career: {
      category: 'AI-Driven Career Guidance',
      title: 'AI Career Path Personalizer',
      description:
        'An intelligent career recommendation application that maps student interests, academic strengths, and current technical skills to personalized learning roadmaps.',
      features: [
        'Interactive skill & interest assessment workflow built with React.js.',
        'Python-based recommendation engine generating tailored career tracks and milestones.',
        'Skill-gap breakdown highlighting suggested technologies and project ideas.',
        'SQL storage for user profiles, career pathways, and curated learning resources.'
      ],
      tags: ['React.js', 'Python', 'JavaScript', 'SQL']
    }
  };

  /* ------------------------------------------------------------------------
     DOM Elements
  ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const roleRotator = document.getElementById('roleRotator');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  const projectDetailBtns = document.querySelectorAll('.project-detail-btn');
  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalContactBtn = document.getElementById('modalContactBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTags = document.getElementById('modalTags');
  const copyButtons = document.querySelectorAll('.copy-btn');
  const resumeLinks = document.querySelectorAll('[data-resume-download]');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const backToTop = document.getElementById('backToTop');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('currentYear');

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Toast Notification Helper
  ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.setAttribute('aria-hidden', 'false');
    toastEl.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark / Light)
  ------------------------------------------------------------------------ */
  function initTheme() {
    const savedTheme = localStorage.getItem('bhavana-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      htmlEl.setAttribute('data-theme', savedTheme);
    }

    themeToggle?.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('bhavana-theme', next);
      showToast(`Switched to ${next} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress & Header State
  ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 20);
    }
  }

  /* ------------------------------------------------------------------------
     Active Navigation Highlighting
  ------------------------------------------------------------------------ */
  function initSectionObserver() {
    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');

          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
          mobileNavLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.toggle('open', isOpen);
    mobileBackdrop.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileBackdrop.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function initMobileMenu() {
    menuToggle?.addEventListener('click', () => setDrawerOpen(true));
    drawerClose?.addEventListener('click', () => setDrawerOpen(false));
    mobileBackdrop?.addEventListener('click', () => setDrawerOpen(false));
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     Hero Role Rotator
  ------------------------------------------------------------------------ */
  function initRoleRotator() {
    if (!roleRotator) return;
    const roles = [
      'Full Stack Web Architecture',
      'React.js & Modern UI Design',
      'Python & SQL Backend Systems',
      'Generative AI Web Integrations'
    ];
    let index = 0;

    setInterval(() => {
      roleRotator.style.opacity = '0';
      roleRotator.style.transform = 'translateY(4px)';

      setTimeout(() => {
        index = (index + 1) % roles.length;
        roleRotator.textContent = roles[index];
        roleRotator.style.opacity = '1';
        roleRotator.style.transform = 'translateY(0)';
      }, 240);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Skill Filter Tabs
  ------------------------------------------------------------------------ */
  function initSkillFilters() {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterBtns.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('active', active);
          item.setAttribute('aria-selected', String(active));
        });

        skillCards.forEach((card) => {
          const matches = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !matches);
          if (matches) {
            card.classList.add('visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Case Study Modal
  ------------------------------------------------------------------------ */
  function openProjectModal(projectId) {
    const project = PROJECT_DATA[projectId];
    if (!project || !projectModal) return;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;

    modalFeatures.innerHTML = '';
    project.features.forEach((feature) => {
      const li = document.createElement('li');
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initProjectModal() {
    projectDetailBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.dataset.projectId);
      });
    });

    modalClose?.addEventListener('click', closeProjectModal);
    modalDismissBtn?.addEventListener('click', closeProjectModal);
    modalContactBtn?.addEventListener('click', closeProjectModal);

    projectModal?.addEventListener('click', (event) => {
      if (event.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Copy Email & Resume Download Feedback
  ------------------------------------------------------------------------ */
  function initUtilityActions() {
    copyButtons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          btn.textContent = 'Copied!';
          showToast('Email copied to clipboard');
          setTimeout(() => {
            btn.textContent = 'Copy';
          }, 2000);
        } catch {
          showToast(`Email: ${value}`);
        }
      });
    });

    resumeLinks.forEach((link) => {
      link.addEventListener('click', () => {
        showToast('Downloading Bhavana_Resume.pdf...');
      });
    });

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission
  ------------------------------------------------------------------------ */
  function setFieldError(inputEl, errorId, message) {
    const group = inputEl?.closest('.form-group');
    const errorEl = document.getElementById(errorId);
    if (group) group.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function initContactForm() {
    if (!contactForm) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'nameError', 'Please enter your name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError(nameInput, 'nameError', '');
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, 'emailError', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, 'emailError', '');
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, 'subjectError', 'Please provide a brief subject.');
        valid = false;
      } else {
        setFieldError(subjectInput, 'subjectError', '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, 'messageError', 'Message should be at least 10 characters.');
        valid = false;
      } else {
        setFieldError(messageInput, 'messageError', '');
      }

      if (!valid) return;

      const submitBtn = document.getElementById('submitBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.querySelector('span').textContent = 'Send Message';
        }
        contactForm.reset();
        if (formStatus) {
          formStatus.textContent = `Thank you, ${nameVal}! Your message has been received.`;
          formStatus.classList.add('success');
        }
        showToast('Message sent successfully!');
      }, 600);
    });
  }

  /* ------------------------------------------------------------------------
     Global Keyboard Shortcuts
  ------------------------------------------------------------------------ */
  function initKeyboardSupport() {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (projectModal?.classList.contains('open')) {
          closeProjectModal();
        }
        if (mobileDrawer?.classList.contains('open')) {
          setDrawerOpen(false);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
  ------------------------------------------------------------------------ */
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  initTheme();
  initSectionObserver();
  initMobileMenu();
  initRoleRotator();
  initSkillFilters();
  initProjectModal();
  initScrollReveal();
  initUtilityActions();
  initContactForm();
  initKeyboardSupport();
})();
