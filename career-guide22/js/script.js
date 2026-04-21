/* ═══════════════════════════════════════════════════════════
   CAREER GUIDE SYSTEM — script.js
   Main JS: DOM manipulation, events, animations, UI logic
   Requires: ajax.js (loaded first)
═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   MODULE: Utility Helpers
────────────────────────────────────────────*/
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const formatINR = n => '₹' + n.toLocaleString('en-IN');
const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

/* ──────────────────────────────────────────
   MODULE: Preloader
────────────────────────────────────────────*/
const Preloader = {
  el: null,
  init() {
    this.el = $('#preloader');
    document.body.classList.add('loading');
    // Hide after page load + animation time
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.el.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 1800);
    });
  }
};

/* ──────────────────────────────────────────
   MODULE: Navbar
────────────────────────────────────────────*/
const Navbar = {
  el: null,
  hamburger: null,
  mobileMenu: null,
  links: null,

  init() {
    this.el = $('#navbar');
    this.hamburger = $('#hamburger');
    this.mobileMenu = $('#mobileMenu');
    this.links = $$('.nav-link');

    // Scroll behaviour
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });

    // Hamburger toggle
    this.hamburger.addEventListener('click', () => this.toggleMobile());

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
      if (!this.el.contains(e.target)) this.closeMobile();
    });

    // Active link on scroll
    window.addEventListener('scroll', debounce(() => this.updateActiveLink(), 100), { passive: true });
  },

  onScroll() {
    const scrolled = window.scrollY > 20;
    this.el.classList.toggle('scrolled', scrolled);
    BackToTop.toggle(window.scrollY > 400);
  },

  toggleMobile() {
    const isOpen = this.mobileMenu.classList.toggle('open');
    this.hamburger.classList.toggle('open', isOpen);
    this.hamburger.setAttribute('aria-expanded', isOpen);
    this.mobileMenu.setAttribute('aria-hidden', !isOpen);
  },

  closeMobile() {
    this.mobileMenu.classList.remove('open');
    this.hamburger.classList.remove('open');
    this.hamburger.setAttribute('aria-expanded', false);
    this.mobileMenu.setAttribute('aria-hidden', true);
  },

  updateActiveLink() {
    const sections = $$('section[id]');
    const scrollY = window.scrollY + 100;
    let current = '';
    sections.forEach(s => { if (scrollY >= s.offsetTop) current = s.id; });
    this.links.forEach(a => {
      const href = a.getAttribute('href')?.slice(1);
      a.classList.toggle('active', href === current);
    });
  }
};

// Global helper for inline onclick usage
function closeMobileMenu() { Navbar.closeMobile(); }

/* ──────────────────────────────────────────
   MODULE: Dark Mode
────────────────────────────────────────────*/
const ThemeToggle = {
  btn: null,
  icon: null,
  DARK: 'dark',
  LIGHT: 'light',
  KEY: 'cgs-theme',

  init() {
    this.btn  = $('#themeToggle');
    this.icon = $('#themeIcon');
    // Load saved preference (or system preference)
    const saved = localStorage.getItem(this.KEY);
    const prefer = window.matchMedia('(prefers-color-scheme: dark)').matches ? this.DARK : this.LIGHT;
    this.apply(saved || prefer);
    this.btn.addEventListener('click', () => this.toggle());
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    this.apply(current === this.DARK ? this.LIGHT : this.DARK);
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.KEY, theme);
    // Swap icon
    this.icon.className = theme === this.DARK ? 'fas fa-sun' : 'fas fa-moon';
    this.btn.title = theme === this.DARK ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
};

/* ──────────────────────────────────────────
   MODULE: Back To Top
────────────────────────────────────────────*/
const BackToTop = {
  btn: null,
  init() {
    this.btn = $('#backToTop');
    this.btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  },
  toggle(show) {
    this.btn.classList.toggle('visible', show);
  }
};

/* ──────────────────────────────────────────
   MODULE: Ripple Button Effect
────────────────────────────────────────────*/
const Ripple = {
  init() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.ripple');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.left = (e.clientX - rect.left - 5) + 'px';
      wave.style.top  = (e.clientY - rect.top  - 5) + 'px';
      btn.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove());
    });
  }
};

/* ──────────────────────────────────────────
   MODULE: Scroll Reveal Animations
────────────────────────────────────────────*/
const ScrollReveal = {
  observer: null,
  init() {
    const options = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          this.observer.unobserve(e.target);
        }
      });
    }, options);
    $$('.reveal-up, .reveal-left, .reveal-right').forEach(el => this.observer.observe(el));
  },

  // Re-observe new elements (used after dynamic content injection)
  observe(el) {
    if (el) this.observer.observe(el);
  }
};

/* ──────────────────────────────────────────
   MODULE: Hero Counter Animation
────────────────────────────────────────────*/
const CounterAnim = {
  init() {
    const counters = $$('.stat-num');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        this.animate(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
  },

  animate(el) {
    const target = +el.dataset.target;
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = Math.round(ease * target).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
};

/* ──────────────────────────────────────────
   MODULE: Smooth Scroll Navigation
────────────────────────────────────────────*/
const SmoothScroll = {
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }
};

/* ──────────────────────────────────────────
   MODULE: Courses Section
────────────────────────────────────────────*/
const CoursesModule = {
  grid: null,
  tabs: null,
  currentCat: 'all',

  init() {
    this.grid = $('#coursesGrid');
    this.tabs = $$('.tab-btn');

    // Tab click
    this.tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        this.tabs.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', false); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', true);
        this.currentCat = btn.dataset.cat;
        this.loadCourses(this.currentCat);
      });
    });

    // Initial load
    this.loadCourses('all');
  },

  async loadCourses(category) {
    // Show loader
    this.grid.innerHTML = '<div class="grid-loader"><i class="fas fa-spinner fa-spin"></i></div>';

    try {
      const courses = await ajaxGetCourses(category);
      this.render(courses);
    } catch (err) {
      this.grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px;">Failed to load courses. Please try again.</p>';
    }
  },

  render(courses) {
    if (!courses.length) {
      this.grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px;grid-column:1/-1;">No courses found in this category.</p>';
      return;
    }

    this.grid.innerHTML = courses.map((c, i) => `
      <article class="course-card" style="animation-delay:${i * 0.07}s" role="listitem">
        <div class="card-header">
          <div class="card-icon ${c.iconClass}"><i class="fas ${c.icon}"></i></div>
          <div>
            <h3 class="card-title">${c.name}</h3>
            <p class="card-desc">${c.shortDesc}</p>
          </div>
          ${c.badge ? `<span class="card-badge ${c.badgeClass}">${c.badge}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-meta-item"><i class="fas fa-clock"></i> ${c.duration}</span>
            <span class="card-meta-item"><i class="fas fa-tag"></i> ${this.catLabel(c.category)}</span>
          </div>
          <div class="card-fee">
            ${formatINR(c.feesMin)}<span> – ${formatINR(c.feesMax)} / year</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary btn-sm ripple" onclick="CourseModal.open('${c.id}')" aria-label="View details for ${c.name}">
            <i class="fas fa-arrow-right"></i> View Details
          </button>
        </div>
      </article>
    `).join('');
  },

  catLabel(cat) {
    const map = { engineering: 'Engineering', medical: 'Medical', it: 'IT & Software', government: 'Govt Jobs', business: 'Business' };
    return map[cat] || cat;
  }
};

/* ──────────────────────────────────────────
   MODULE: Course Detail Modal (AJAX-powered)
────────────────────────────────────────────*/
const CourseModal = {
  overlay: null,
  content: null,
  closeBtn: null,

  init() {
    this.overlay  = $('#courseModal');
    this.content  = $('#modalContent');
    this.closeBtn = $('#modalClose');

    this.closeBtn.addEventListener('click', () => this.close());
    this.overlay.addEventListener('click', (e) => { if (e.target === this.overlay) this.close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
  },

  async open(id) {
    // Show modal with spinner
    this.content.innerHTML = '<div class="modal-spinner"><i class="fas fa-spinner fa-spin"></i></div>';
    this.overlay.classList.add('open');
    this.overlay.setAttribute('aria-hidden', false);
    document.body.style.overflow = 'hidden';

    try {
      // AJAX call to get full course details
      const course = await ajaxGetCourseById(id);
      this.render(course);
    } catch {
      this.content.innerHTML = '<p style="padding:32px;text-align:center;color:var(--text-muted);">Course details could not be loaded. Please try again.</p>';
    }
  },

  close() {
    this.overlay.classList.remove('open');
    this.overlay.setAttribute('aria-hidden', true);
    document.body.style.overflow = '';
  },

  render(c) {
    const catColorMap = { engineering: 'bg-eng', medical: 'bg-med', it: 'bg-it', government: 'bg-gov', business: 'bg-biz' };
    const catClass = catColorMap[c.category] || 'bg-eng';

    this.content.innerHTML = `
      <!-- Modal Header -->
      <div class="modal-header">
        <div class="modal-icon ${catClass}"><i class="fas ${c.icon}"></i></div>
        <div>
          <h2 class="modal-title" id="modalTitle">${c.name}</h2>
          <p class="modal-cat"><i class="fas fa-tag"></i> ${CoursesModule.catLabel(c.category)} &nbsp;|&nbsp; <i class="fas fa-clock"></i> ${c.duration}</p>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">

        <!-- Full Description -->
        <div class="modal-section">
          <h4><i class="fas fa-info-circle"></i> About This Course</h4>
          <p>${c.fullDesc}</p>
        </div>

        <!-- Eligibility -->
        <div class="modal-section">
          <h4><i class="fas fa-check-circle"></i> Eligibility Criteria</h4>
          <ul>
            ${c.eligibility.map(e => `<li>${e}</li>`).join('')}
          </ul>
        </div>

        <!-- Career Opportunities -->
        <div class="modal-section">
          <h4><i class="fas fa-rocket"></i> Career Opportunities</h4>
          <div class="modal-tags">
            ${c.careers.map(career => `<span class="modal-tag">${career}</span>`).join('')}
          </div>
        </div>

        <!-- Fee Structure -->
        <div class="modal-section">
          <h4><i class="fas fa-rupee-sign"></i> Fee Structure</h4>
          <div class="modal-fee-box">
            <div class="fee-amount">${formatINR(c.feesMin)} – ${formatINR(c.feesMax)}</div>
            <div class="fee-note">Per year (approx.) &nbsp;•&nbsp; ${c.feeStructure}</div>
          </div>
        </div>

        <!-- Top Institutes -->
        <div class="modal-section">
          <h4><i class="fas fa-university"></i> Top Institutes</h4>
          <ul>
            ${c.institutes.map(inst => `<li>${inst}</li>`).join('')}
          </ul>
        </div>

        <!-- Actions -->
        <div class="modal-actions">
          <button class="btn btn-primary ripple" onclick="CourseModal.enroll('${c.name}')">
            <i class="fas fa-paper-plane"></i> Enquire / Enroll
          </button>
          <button class="btn btn-outline ripple" onclick="CourseModal.close()">
            <i class="fas fa-times"></i> Close
          </button>
        </div>
      </div>
    `;
  },

  enroll(courseName) {
    this.close();
    // Pre-fill contact form with course name
    const msgEl = $('#contactMessage');
    if (msgEl) msgEl.value = `I am interested in enrolling for: ${courseName}. Please provide more details.`;
    // Scroll to contact
    setTimeout(() => {
      const contact = document.querySelector('#contact');
      const top = contact.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
      // Focus first field
      setTimeout(() => $('#contactName')?.focus(), 600);
    }, 300);
  }
};

/* ──────────────────────────────────────────
   MODULE: Guidance Section
────────────────────────────────────────────*/
const GuidanceModule = {
  stageBtns: null,
  roadmapContainer: null,
  tipsGrid: null,
  currentStage: 'tenth',

  init() {
    this.stageBtns       = $$('.stage-btn');
    this.roadmapContainer = $('#roadmapContainer');
    this.tipsGrid         = $('#tipsGrid');

    this.stageBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.stageBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentStage = btn.dataset.stage;
        this.render(this.currentStage);
      });
    });

    // FAQ
    this.renderFAQ();

    // Initial render
    this.render('tenth');
  },

  render(stage) {
    const data = CareerData.guidance[stage];
    this.renderRoadmap(data.roadmap);
    this.renderTips(data.tips);
  },

  renderRoadmap(steps) {
    this.roadmapContainer.innerHTML = steps.map((s, i) => `
      <div class="roadmap-step ${i === steps.length - 1 ? 'step-last' : ''}">
        <div class="step-wrap">
          <div class="step-dot">
            <i class="fas ${s.icon}"></i>
            <span>${s.num}</span>
          </div>
          ${i < steps.length - 1 ? '<div class="step-line"></div>' : ''}
        </div>
        <p>${s.label}</p>
      </div>
    `).join('');
  },

  renderTips(tips) {
    this.tipsGrid.innerHTML = tips.map((t, i) => `
      <div class="tip-card" style="animation-delay:${i * 0.1}s">
        <div class="tip-icon"><i class="fas ${t.icon}"></i></div>
        <div>
          <h4>${t.title}</h4>
          <p>${t.text}</p>
        </div>
      </div>
    `).join('');
  },

  renderFAQ() {
    const list = $('#faqList');
    list.innerHTML = CareerData.faqs.map((f, i) => `
      <div class="faq-item" role="listitem">
        <div class="faq-q" onclick="GuidanceModule.toggleFAQ(this)" role="button" tabindex="0"
             aria-expanded="false" aria-controls="faq-a-${i}">
          ${f.q}
          <span class="faq-chevron"><i class="fas fa-chevron-down"></i></span>
        </div>
        <div class="faq-a" id="faq-a-${i}">${f.a}</div>
      </div>
    `).join('');

    // Keyboard support for FAQ
    $$('.faq-q').forEach(q => {
      q.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); GuidanceModule.toggleFAQ(q); }
      });
    });
  },

  toggleFAQ(qEl) {
    const item = qEl.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    // Close all
    $$('.faq-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-q').setAttribute('aria-expanded', false);
    });
    // Open clicked (unless was already open)
    if (!wasOpen) {
      item.classList.add('open');
      qEl.setAttribute('aria-expanded', true);
    }
  }
};

/* ──────────────────────────────────────────
   MODULE: Pricing Section
────────────────────────────────────────────*/
const PricingModule = {
  filterEl: null,
  sortEl: null,
  tbody: null,
  data: [],

  catColors: {
    engineering: { bg: '#e0e7ff', color: '#4338ca' },
    medical:     { bg: '#fee2e2', color: '#ef4444' },
    it:          { bg: '#d1fae5', color: '#10b981' },
    government:  { bg: '#fef3c7', color: '#f59e0b' },
    business:    { bg: '#ede9fe', color: '#7c3aed' }
  },

  init() {
    this.filterEl = $('#pricingFilter');
    this.sortEl   = $('#pricingSort');
    this.tbody    = $('#pricingBody');
    this.data     = CareerData.courses;

    this.filterEl.addEventListener('change', () => this.render());
    this.sortEl.addEventListener('change', () => this.render());
    this.render();
  },

  render() {
    const cat  = this.filterEl.value;
    const sort = this.sortEl.value;
    let data = cat === 'all' ? [...this.data] : this.data.filter(c => c.category === cat);

    // Sort
    if (sort === 'low-high')  data.sort((a, b) => a.feesMin - b.feesMin);
    if (sort === 'high-low')  data.sort((a, b) => b.feesMin - a.feesMin);
    if (sort === 'duration')  data.sort((a, b) => a.duration.localeCompare(b.duration));

    if (!data.length) {
      this.tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-muted);">No courses in this category.</td></tr>`;
      return;
    }

    this.tbody.innerHTML = data.map((c, i) => {
      const clr = this.catColors[c.category] || this.catColors.engineering;
      return `
        <tr style="animation: fadeInCard 0.4s ${i * 0.05}s both;">
          <td><strong>${c.name}</strong></td>
          <td>
            <span class="pt-cat-badge" style="background:${clr.bg};color:${clr.color}">
              ${CoursesModule.catLabel(c.category)}
            </span>
          </td>
          <td>${c.duration}</td>
          <td class="pt-fee">${formatINR(c.feesMin)} – ${formatINR(c.feesMax)}</td>
          <td>
            <button class="btn btn-sm btn-primary ripple" onclick="CourseModal.open('${c.id}')">
              Details
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }
};

/* ──────────────────────────────────────────
   MODULE: Contact Form (AJAX submit + validation)
────────────────────────────────────────────*/
const ContactForm = {
  form: null,
  submitBtn: null,
  feedback: null,

  init() {
    this.form      = $('#contactForm');
    this.submitBtn = $('#submitBtn');
    this.feedback  = $('#formFeedback');

    if (!this.form) return;

    // Real-time validation
    ['contactName', 'contactEmail', 'contactPhone', 'contactMessage'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('blur', () => this.validateField(el));
      if (el) el.addEventListener('input', () => this.clearError(el));
    });

    // Submit
    this.form.addEventListener('submit', (e) => { e.preventDefault(); this.handleSubmit(); });
  },

  validateField(el) {
    const id = el.id;
    const val = el.value.trim();
    let error = '';

    if (id === 'contactName') {
      if (!val) error = 'Name is required.';
      else if (val.length < 2) error = 'Name must be at least 2 characters.';
      else if (!/^[a-zA-Z\s'-]+$/.test(val)) error = 'Name can only contain letters and spaces.';
    }
    else if (id === 'contactEmail') {
      if (!val) error = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) error = 'Please enter a valid email address.';
    }
    else if (id === 'contactPhone') {
      if (!val) error = 'Phone number is required.';
      else if (!/^[+\d\s()-]{7,15}$/.test(val)) error = 'Enter a valid phone number.';
    }
    else if (id === 'contactMessage') {
      if (!val) error = 'Message is required.';
      else if (val.length < 10) error = 'Message must be at least 10 characters.';
    }

    const errorEl = document.getElementById(id.replace('contact', '').toLowerCase() + 'Error');
    const wrap    = el.closest('.input-wrap');

    if (error) {
      if (errorEl) errorEl.textContent = error;
      wrap?.classList.add('error');
      wrap?.classList.remove('success');
      return false;
    } else {
      if (errorEl) errorEl.textContent = '';
      wrap?.classList.remove('error');
      wrap?.classList.add('success');
      return true;
    }
  },

  clearError(el) {
    const wrap = el.closest('.input-wrap');
    if (el.value.trim()) {
      wrap?.classList.remove('error');
    }
  },

  validateAll() {
    const fields = ['contactName', 'contactEmail', 'contactPhone', 'contactMessage'];
    return fields.map(id => this.validateField(document.getElementById(id))).every(Boolean);
  },

  async handleSubmit() {
    this.feedback.className = 'form-feedback';
    this.feedback.style.display = 'none';

    if (!this.validateAll()) return;

    // Set loading state
    this.submitBtn.disabled = true;
    this.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    const data = {
      name:    $('#contactName').value.trim(),
      email:   $('#contactEmail').value.trim(),
      phone:   $('#contactPhone').value.trim(),
      message: $('#contactMessage').value.trim()
    };

    try {
      // AJAX submit
      const result = await ajaxSubmitContact(data);
      this.feedback.textContent = result.message;
      this.feedback.className   = 'form-feedback success-msg';
      this.form.reset();
      // Remove success borders
      $$('.input-wrap', this.form).forEach(w => w.classList.remove('success', 'error'));
    } catch (err) {
      this.feedback.textContent = err.message || 'Something went wrong. Please try again.';
      this.feedback.className   = 'form-feedback error-msg';
    } finally {
      this.submitBtn.disabled = false;
      this.submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }
  }
};

/* ──────────────────────────────────────────
   MODULE: Search Bar
────────────────────────────────────────────*/
const SearchModule = {
  input: null,
  dropdown: null,
  btn: null,

  catColors: {
    engineering: '#4338ca', medical: '#ef4444',
    it: '#10b981', government: '#f59e0b', business: '#7c3aed'
  },

  init() {
    this.input    = $('#searchInput');
    this.dropdown = $('#searchResults');
    this.btn      = $('#searchBtn');

    if (!this.input) return;

    this.input.addEventListener('input', debounce(() => this.search(), 250));
    this.input.addEventListener('focus', () => { if (this.input.value.trim()) this.open(); });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#searchWrapper')) this.close();
    });

    // Keyboard nav in dropdown
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowDown') {
        const first = this.dropdown.querySelector('.search-result-item');
        if (first) first.focus();
      }
    });
  },

  async search() {
    const q = this.input.value.trim();
    if (!q) { this.close(); return; }

    try {
      const results = await ajaxSearchCourses(q);
      this.render(results, q);
      this.open();
    } catch { this.close(); }
  },

  render(results, query) {
    if (!results.length) {
      this.dropdown.innerHTML = `<p class="search-no-results">No courses found for "<strong>${query}</strong>"</p>`;
      return;
    }
    this.dropdown.innerHTML = results.map(c => {
      const color = this.catColors[c.category] || '#4338ca';
      return `
        <div class="search-result-item" role="option" tabindex="0"
             onclick="SearchModule.select('${c.id}')"
             onkeydown="if(event.key==='Enter') SearchModule.select('${c.id}')">
          <div class="sri-icon" style="background:${color}20;color:${color}">
            <i class="fas ${c.icon}"></i>
          </div>
          <div>
            <div class="sri-name">${c.name}</div>
            <div class="sri-cat">${CoursesModule.catLabel(c.category)} &bull; ${c.duration}</div>
          </div>
        </div>
      `;
    }).join('');
  },

  select(id) {
    this.close();
    this.input.value = '';
    CourseModal.open(id);
  },

  open() { this.dropdown.classList.add('open'); },
  close() { this.dropdown.classList.remove('open'); }
};

/* ──────────────────────────────────────────
   MODULE: Active Section Highlight on Scroll
────────────────────────────────────────────*/
const SectionObserver = {
  init() {
    // Reveal on scroll
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          $$('.reveal-up, .reveal-left, .reveal-right', e.target).forEach(el => el.classList.add('visible'));
        }
      });
    }, { threshold: 0.05 });

    $$('section').forEach(s => obs.observe(s));
  }
};

/* ──────────────────────────────────────────
   INIT — Bootstrap all modules
────────────────────────────────────────────*/
document.addEventListener('DOMContentLoaded', () => {
  // Core
  Preloader.init();
  Navbar.init();
  ThemeToggle.init();
  BackToTop.init();
  Ripple.init();
  ScrollReveal.init();
  CounterAnim.init();
  SmoothScroll.init();
  SectionObserver.init();

  // Sections
  CoursesModule.init();
  CourseModal.init();
  GuidanceModule.init();
  PricingModule.init();
  ContactForm.init();
  SearchModule.init();

  console.log('%c🎓 Career Guide System Loaded', 'color:#4338ca;font-weight:bold;font-size:14px;');
});

/* ──────────────────────────────────────────
   GLOBAL EXPORTS (for inline handlers)
────────────────────────────────────────────*/
window.CourseModal      = CourseModal;
window.GuidanceModule   = GuidanceModule;
window.SearchModule     = SearchModule;
window.CoursesModule    = CoursesModule;
window.closeMobileMenu  = closeMobileMenu;
