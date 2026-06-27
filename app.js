// ═══════════════════════════════════════════════════════════════
//  SWAY — Complete JavaScript (All-in-One)
//  Updated: Better UI, Animations & Icon-only (No Emoji)
// ═══════════════════════════════════════════════════════════════

console.log('🚀 Sway app starting...');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  1. FIREBASE CONFIG & INIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const firebaseConfig = {
  apiKey: "AIzaSyBFeKobyhI2vFrsA3lNDACpzd3cbQFTdrA",
  authDomain: "sway-2f5c4.firebaseapp.com",
  databaseURL: "https://sway-2f5c4-default-rtdb.firebaseio.com",
  projectId: "sway-2f5c4",
  storageBucket: "sway-2f5c4.firebasestorage.app",
  messagingSenderId: "205629438311",
  appId: "1:205629438311:web:bb2b5fbdd930fa51c797c2",
  measurementId: "G-SM63CQCSCH"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

console.log('✅ Firebase initialized');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  2. TOAST SYSTEM (Improved Animation)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Toast = {
  container: document.getElementById('toast-container'),
  
  show(message, type = 'info', duration = 3000) {
    const icons = { 
      success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17L4 12" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6L18 18" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01" stroke-linecap="round"/></svg>',
      warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 9v4M12 17h.01" stroke-linecap="round"/><path d="M12 3L3 21h18L12 3z"/></svg>'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type} toast-enter`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-msg">${message}</span>
    `;
    this.container.appendChild(toast);
    
    requestAnimationFrame(() => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-visible');
    });
    
    const remove = () => {
      toast.classList.remove('toast-visible');
      toast.classList.add('toast-exit');
      setTimeout(() => toast.remove(), 300);
    };
    
    const timer = setTimeout(remove, duration);
    toast.addEventListener('click', () => { clearTimeout(timer); remove(); });
  },
  
  success: (msg, dur) => Toast.show(msg, 'success', dur),
  error: (msg, dur) => Toast.show(msg, 'error', dur),
  info: (msg, dur) => Toast.show(msg, 'info', dur),
  warning: (msg, dur) => Toast.show(msg, 'warning', dur)
};

console.log('✅ Toast loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  3. SKELETON LOADER (Smoother Animation)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Skeleton = {
  show(containerId, type = 'list', count = 5) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    el.style.opacity = '0';
    
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div');
      s.style.animationDelay = `${i * 60}ms`;
      
      switch (type) {
        case 'list':
          s.className = 'app-card-list skeleton-item';
          s.innerHTML = `
            <div class="skeleton" style="width:58px;height:58px;border-radius:var(--r-md);flex-shrink:0"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:8px">
              <div class="skeleton" style="height:14px;width:60%;border-radius:var(--r-sm)"></div>
              <div class="skeleton" style="height:11px;width:40%;border-radius:var(--r-sm)"></div>
              <div class="skeleton" style="height:10px;width:50%;border-radius:var(--r-sm)"></div>
            </div>
          `;
          break;
        case 'small':
          s.className = 'app-card-small skeleton-item';
          s.innerHTML = `
            <div class="skeleton" style="width:100%;aspect-ratio:1;border-radius:var(--r-lg)"></div>
            <div class="skeleton" style="height:11px;width:70%;margin:0 auto;border-radius:var(--r-sm)"></div>
            <div class="skeleton" style="height:9px;width:45%;margin:0 auto;border-radius:var(--r-sm)"></div>
          `;
          break;
        case 'grid':
          s.className = 'app-card-grid skeleton-item';
          s.innerHTML = `
            <div class="skeleton" style="width:100%;aspect-ratio:1;border-radius:var(--r-lg)"></div>
            <div class="skeleton" style="height:11px;width:70%;margin:0 auto;border-radius:var(--r-sm)"></div>
          `;
          break;
        case 'featured':
          s.className = 'featured-card skeleton-item';
          s.innerHTML = `<div class="skeleton" style="width:100%;height:100%;border-radius:var(--r-xl)"></div>`;
          break;
        default:
          s.className = 'app-card-list skeleton-item';
          s.innerHTML = `<div class="skeleton" style="height:50px;border-radius:var(--r-sm)"></div>`;
      }
      el.appendChild(s);
    }
    
    setTimeout(() => { el.style.opacity = '1'; }, 50);
  },
  
  hide(containerId) {
    const el = document.getElementById(containerId);
    if (el) {
      el.style.opacity = '0';
      setTimeout(() => { el.innerHTML = ''; }, 300);
    }
  }
};

console.log('✅ Skeleton loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  4. CARD BUILDER (With Icons)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Card = {
  formatDownloads(n) {
    if (!n && n !== 0) return '—';
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  },
  
  starHtml(rating) {
    const r = parseFloat(rating) || 0;
    return `<svg width="11" height="11" viewBox="0 0 24 24" fill="#FFB800"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg> ${r.toFixed(1)}`;
  },
  
  lazyLoad(container) {
    container.querySelectorAll('img.lazy').forEach(img => {
      if (img.src) {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.addEventListener('error', () => img.classList.add('loaded'), { once: true });
      }
    });
  },
  
  featured(app) {
    const card = document.createElement('div');
    card.className = 'featured-card card-enter';
    card.dataset.appId = app.id;
    card.innerHTML = `
      <img class="featured-card-banner lazy" src="${app.bannerUrl || app.logoUrl || ''}" alt="${app.name}" loading="lazy" />
      <div class="featured-card-overlay">
        <img class="featured-card-logo lazy" src="${app.logoUrl || ''}" alt="${app.name}" loading="lazy" />
        <div class="featured-card-name">${app.name}</div>
        <div class="featured-card-desc">${app.shortDesc || app.category || ''}</div>
      </div>
      ${app.badge ? `<span class="featured-card-badge">${app.badge}</span>` : ''}
    `;
    card.addEventListener('click', () => Router.go('detail', { appId: app.id }));
    this.lazyLoad(card);
    setTimeout(() => card.classList.remove('card-enter'), 100);
    return card;
  },
  
  small(app) {
    const card = document.createElement('div');
    card.className = 'app-card-small card-enter';
    card.dataset.appId = app.id;
    card.innerHTML = `
      <img class="app-card-small-logo lazy" src="${app.logoUrl || ''}" alt="${app.name}" loading="lazy" />
      <div class="app-card-small-name">${app.name}</div>
      <div class="app-card-small-sub">${app.category || ''}</div>
    `;
    card.addEventListener('click', () => Router.go('detail', { appId: app.id }));
    this.lazyLoad(card);
    setTimeout(() => card.classList.remove('card-enter'), 100);
    return card;
  },
  
  list(app, rank) {
    const card = document.createElement('div');
    card.className = 'app-card-list card-enter';
    card.dataset.appId = app.id;
    card.innerHTML = `
      ${rank ? `<div class="app-card-list-rank">${rank}</div>` : ''}
      <img class="app-card-list-logo lazy" src="${app.logoUrl || ''}" alt="${app.name}" loading="lazy" />
      <div class="app-card-list-info">
        <div class="app-card-list-name">${app.name}</div>
        <div class="app-card-list-dev">${app.developer || ''}</div>
        <div class="app-card-list-meta">
          <span class="rating-badge">${this.starHtml(app.rating)}</span>
          <span style="font-size:0.7rem;color:var(--c-muted)">${this.formatDownloads(app.downloads)} downloads</span>
        </div>
      </div>
      <svg class="app-card-list-action" width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M9 18L15 12L9 6" stroke="var(--c-muted)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
    card.addEventListener('click', () => Router.go('detail', { appId: app.id }));
    this.lazyLoad(card);
    setTimeout(() => card.classList.remove('card-enter'), 100);
    return card;
  },
  
  grid(app) {
    const card = document.createElement('div');
    card.className = 'app-card-grid card-enter';
    card.dataset.appId = app.id;
    card.innerHTML = `
      <img class="app-card-grid-logo lazy" src="${app.logoUrl || ''}" alt="${app.name}" loading="lazy" />
      <div class="app-card-grid-name">${app.name}</div>
      <div class="app-card-grid-sub">${app.category || ''}</div>
    `;
    card.addEventListener('click', () => Router.go('detail', { appId: app.id }));
    this.lazyLoad(card);
    setTimeout(() => card.classList.remove('card-enter'), 100);
    return card;
  }
};

console.log('✅ Card builder loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  5. CATEGORY ICONS (No Emoji)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const CATEGORY_ICONS = {
  Games: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="10" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>`,
  Social: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>`,
  Tools: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
  Education: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6l8-4 8 4M4 6v8M22 10v6"/><path d="M4 14v4l8 4 8-4v-4"/><path d="M12 14v4"/></svg>`,
  Finance: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>`,
  Health: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9-4-18-3 9H2"/></svg>`,
  Music: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  Photography: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="16" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M16 4l-2-2h-4L8 4"/></svg>`,
  News: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h6M8 16h4"/></svg>`,
  Travel: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  6. BOTTOM SHEET (Improved Animation)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const BottomSheet = {
  overlay: document.getElementById('bottom-sheet-overlay'),
  sheet: document.getElementById('bottom-sheet'),
  closeBtn: document.getElementById('bottom-sheet-close'),
  titleEl: document.getElementById('bottom-sheet-title'),
  bodyEl: document.getElementById('bottom-sheet-body'),
  onCloseCallback: null,
  
  open(title, bodyHTML, onClose) {
    this.titleEl.textContent = title || 'Details';
    this.bodyEl.innerHTML = bodyHTML || '<p style="color:var(--c-muted)">No content</p>';
    this.onCloseCallback = onClose || null;
    
    this.overlay.classList.remove('hidden');
    this.sheet.classList.remove('hidden');
    void this.sheet.offsetHeight;
    this.overlay.classList.add('visible');
    this.sheet.classList.add('open');
    document.body.style.overflow = 'hidden';
  },
  
  close() {
    this.overlay.classList.remove('visible');
    this.sheet.classList.remove('open');
    setTimeout(() => {
      this.overlay.classList.add('hidden');
      this.sheet.classList.add('hidden');
      document.body.style.overflow = '';
      if (typeof this.onCloseCallback === 'function') {
        this.onCloseCallback();
        this.onCloseCallback = null;
      }
    }, 400);
  },
  
  init() {
    this.overlay.addEventListener('click', () => this.close());
    this.closeBtn.addEventListener('click', () => this.close());
    
    let startY = 0;
    this.sheet.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
    }, { passive: true });
    
    this.sheet.addEventListener('touchmove', (e) => {
      const dy = e.touches[0].clientY - startY;
      if (dy > 60 && this.sheet.scrollTop === 0) {
        this.close();
      }
    }, { passive: true });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.sheet.classList.contains('hidden')) {
        this.close();
      }
    });
  }
};

BottomSheet.init();
console.log('✅ BottomSheet loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  7. ROUTER (Smooth Transitions)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Router = {
  currentPage: 'home',
  currentParams: {},
  history: [],
  isTransitioning: false,
  
  pages: {
    home: document.getElementById('page-home'),
    search: document.getElementById('page-search'),
    category: document.getElementById('page-category'),
    detail: document.getElementById('page-detail'),
  },
  
  pageContainer: document.getElementById('page-container'),
  backBtn: document.getElementById('back-btn'),
  logoLink: document.getElementById('logo-link'),
  navItems: document.querySelectorAll('.nav-item'),
  
  go(page, params = {}) {
    if (this.isTransitioning) return;
    if (!this.pages[page]) return;
    
    this.isTransitioning = true;
    
    if (page !== 'home') {
      this.history.push({ page: this.currentPage, params: this.currentParams });
    } else {
      this.history.length = 0;
    }
    
    const oldPage = this.currentPage;
    this.currentPage = page;
    this.currentParams = params;
    
    // Fade out current page
    if (this.pages[oldPage]) {
      this.pages[oldPage].style.opacity = '0';
      this.pages[oldPage].style.transform = 'translateY(-10px)';
    }
    
    setTimeout(() => {
      // Hide all pages
      Object.values(this.pages).forEach(p => {
        if (p) {
          p.classList.remove('active');
          p.style.opacity = '0';
          p.style.transform = 'translateY(10px)';
        }
      });
      
      // Show target page
      if (this.pages[page]) {
        this.pages[page].classList.add('active');
        this.pages[page].style.opacity = '0';
        this.pages[page].style.transform = 'translateY(10px)';
        
        requestAnimationFrame(() => {
          this.pages[page].style.opacity = '1';
          this.pages[page].style.transform = 'translateY(0)';
        });
      }
      
      if (this.pageContainer) {
        this.pageContainer.scrollTo({ top: 0, behavior: 'instant' });
      }
      
      this.backBtn.classList.toggle('hidden', page === 'home');
      this.logoLink.classList.toggle('hidden', page !== 'home');
      
      this.navItems.forEach(item => {
        const isActive = item.dataset.page === page;
        item.classList.toggle('active', isActive);
      });
      
      // Page-specific init
      if (page === 'detail' && params.appId) DetailPage.load(params.appId);
      if (page === 'category' && params.category) CategoryPage.load(params.category);
      if (page === 'search') SearchPage.focus();
      
      this.isTransitioning = false;
    }, 200);
  },
  
  back() {
    if (this.history.length) {
      const prev = this.history.pop();
      this.go(prev.page, prev.params);
    } else {
      this.go('home');
    }
  },
  
  getCurrent() {
    return { page: this.currentPage, params: this.currentParams };
  },
  
  init() {
    this.backBtn.addEventListener('click', () => this.back());
    this.logoLink.addEventListener('click', (e) => {
      e.preventDefault();
      this.go('home');
    });
    
    this.navItems.forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        const category = btn.dataset.category;
        this.go(page, category ? { category } : {});
      });
    });
    
    document.querySelectorAll('[data-page]').forEach(el => {
      if (el.tagName === 'A') {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          this.go(el.dataset.page, el.dataset.category ? { category: el.dataset.category } : {});
        });
      }
    });
    
    // Set initial page
    Object.values(this.pages).forEach(p => {
      if (p) {
        p.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      }
    });
    
    this.go('home');
  }
};

console.log('✅ Router loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  8. HOME PAGE (With Icons)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const HomePage = {
  CATEGORIES: [
    { name: 'Games', slug: 'Games' },
    { name: 'Social', slug: 'Social' },
    { name: 'Tools', slug: 'Tools' },
    { name: 'Education', slug: 'Education' },
    { name: 'Finance', slug: 'Finance' },
    { name: 'Health', slug: 'Health' },
    { name: 'Music', slug: 'Music' },
    { name: 'Photography', slug: 'Photography' },
    { name: 'News', slug: 'News' },
    { name: 'Travel', slug: 'Travel' },
  ],
  
  async fetchApps(queryFn) {
    try {
      const snap = await queryFn();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('Firestore fetch error:', e);
      return [];
    }
  },
  
  initCarouselDots(carousel, dotsEl) {
    const cards = carousel.querySelectorAll('.featured-card');
    dotsEl.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => {
        cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      });
      dotsEl.appendChild(dot);
    });
    
    let scrollTimer;
    carousel.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const w = carousel.offsetWidth;
        const idx = Math.round(carousel.scrollLeft / w);
        dotsEl.querySelectorAll('.carousel-dot').forEach((d, i) => {
          d.classList.toggle('active', i === idx);
        });
      }, 80);
    }, { passive: true });
  },
  
  buildCategoryChips() {
    const row = document.getElementById('categories-row');
    if (!row) return;
    row.innerHTML = '';
    this.CATEGORIES.forEach((cat, index) => {
      const chip = document.createElement('div');
      chip.className = 'category-chip';
      chip.style.animationDelay = `${index * 40}ms`;
      chip.innerHTML = `
        <div class="category-chip-icon">${CATEGORY_ICONS[cat.slug] || CATEGORY_ICONS.Tools}</div>
        <span class="category-chip-name">${cat.name}</span>
      `;
      chip.addEventListener('click', () => Router.go('category', { category: cat.slug }));
      row.appendChild(chip);
    });
  },
  
  async loadFeatured() {
    Skeleton.show('featured-carousel', 'featured', 3);
    const apps = await this.fetchApps(() =>
      db.collection('apps').where('featured', '==', true).orderBy('createdAt', 'desc').limit(6).get()
    );
    const carousel = document.getElementById('featured-carousel');
    const dotsEl = document.getElementById('carousel-dots');
    if (!carousel) return;
    carousel.innerHTML = '';
    if (!apps.length) {
      carousel.innerHTML = `<div style="padding:var(--sp-lg);color:var(--c-muted);font-size:.85rem">No featured apps yet.</div>`;
      return;
    }
    apps.forEach(app => carousel.appendChild(Card.featured(app)));
    this.initCarouselDots(carousel, dotsEl);
  },
  
  async loadTrending() {
    Skeleton.show('trending-row', 'small', 5);
    const apps = await this.fetchApps(() =>
      db.collection('apps').orderBy('downloads', 'desc').limit(10).get()
    );
    const row = document.getElementById('trending-row');
    if (!row) return;
    row.innerHTML = '';
    apps.forEach(app => row.appendChild(Card.small(app)));
  },
  
  async loadTopDownloads() {
    Skeleton.show('top-downloads-list', 'list', 5);
    const apps = await this.fetchApps(() =>
      db.collection('apps').orderBy('downloads', 'desc').limit(8).get()
    );
    const list = document.getElementById('top-downloads-list');
    if (!list) return;
    list.innerHTML = '';
    apps.forEach((app, i) => list.appendChild(Card.list(app, i + 1)));
  },
  
  async loadRecentlyUpdated() {
    Skeleton.show('updated-row', 'small', 5);
    const apps = await this.fetchApps(() =>
      db.collection('apps').orderBy('updatedAt', 'desc').limit(10).get()
    );
    const row = document.getElementById('updated-row');
    if (!row) return;
    row.innerHTML = '';
    apps.forEach(app => row.appendChild(Card.small(app)));
  },
  
  async loadLatest() {
    const apps = await this.fetchApps(() =>
      db.collection('apps').orderBy('createdAt', 'desc').limit(12).get()
    );
    const grid = document.getElementById('latest-grid');
    if (!grid) return;
    grid.innerHTML = '';
    apps.forEach(app => grid.appendChild(Card.list(app)));
  },
  
  async init() {
    this.buildCategoryChips();
    await Promise.all([
      this.loadFeatured(),
      this.loadTrending(),
      this.loadTopDownloads(),
      this.loadRecentlyUpdated(),
      this.loadLatest(),
    ]);
  }
};

console.log('✅ HomePage loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  9. SEARCH PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const SearchPage = {
  currentFilter: 'all',
  currentQuery: '',
  searchTimeout: null,
  
  input: document.getElementById('search-input'),
  filters: document.getElementById('search-filters'),
  resultsList: document.getElementById('search-results-list'),
  emptyState: document.getElementById('search-empty'),
  
  matchesApp(app, query, filter) {
    const q = query.toLowerCase().trim();
    if (!q) return false;
    switch (filter) {
      case 'name': return (app.name || '').toLowerCase().includes(q);
      case 'developer': return (app.developer || '').toLowerCase().includes(q);
      case 'category': return (app.category || '').toLowerCase().includes(q);
      default:
        return (app.name || '').toLowerCase().includes(q) ||
               (app.developer || '').toLowerCase().includes(q) ||
               (app.category || '').toLowerCase().includes(q);
    }
  },
  
  getRelevanceScore(app, query) {
    let score = 0;
    const name = (app.name || '').toLowerCase();
    const dev = (app.developer || '').toLowerCase();
    const cat = (app.category || '').toLowerCase();
    if (name === query) score += 100;
    else if (name.startsWith(query)) score += 50;
    else if (name.includes(query)) score += 30;
    if (dev === query) score += 60;
    else if (dev.startsWith(query)) score += 30;
    else if (dev.includes(query)) score += 15;
    if (cat === query) score += 40;
    else if (cat.startsWith(query)) score += 20;
    else if (cat.includes(query)) score += 10;
    return score;
  },
  
  renderResults(apps) {
    if (!apps || !apps.length) {
      this.resultsList.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--c-muted)" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.35-4.35" stroke-linecap="round"/></svg>
          </div>
          <div class="no-results-title">No apps found</div>
          <div class="no-results-sub">Try a different search term</div>
        </div>
      `;
      return;
    }
    this.resultsList.innerHTML = '';
    apps.forEach(app => this.resultsList.appendChild(Card.list(app)));
  },
  
  async performSearch(query, filter) {
    if (!query || !query.trim()) {
      this.resultsList.innerHTML = '';
      this.emptyState.classList.remove('hidden');
      return [];
    }
    this.emptyState.classList.add('hidden');
    try {
      const snap = await db.collection('apps').limit(100).get();
      let apps = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      const filtered = apps.filter(app => this.matchesApp(app, query, filter));
      const q = query.toLowerCase().trim();
      filtered.sort((a, b) => this.getRelevanceScore(b, q) - this.getRelevanceScore(a, q));
      this.renderResults(filtered);
      return filtered;
    } catch (e) {
      console.error('Search error:', e);
      Toast.error('Search failed. Please try again.');
      return [];
    }
  },
  
  async query(q, filter = 'all') {
    if (!q) return [];
    return this.performSearch(q, filter);
  },
  
  focus() {
    setTimeout(() => this.input.focus(), 100);
  },
  
  init() {
    this.filters.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      this.filters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      this.currentFilter = chip.dataset.filter;
      const query = this.input.value.trim();
      if (query) this.performSearch(query, this.currentFilter);
    });
    
    this.input.addEventListener('input', (e) => {
      const query = e.target.value;
      this.currentQuery = query;
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        this.performSearch(query, this.currentFilter);
      }, 300);
    });
    
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = this.input.value.trim();
        if (query) {
          this.performSearch(query, this.currentFilter);
          this.input.blur();
        }
      }
    });
  }
};

SearchPage.init();
console.log('✅ SearchPage loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  10. CATEGORY PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const CategoryPage = {
  grid: document.getElementById('category-grid'),
  
  TITLES: {
    featured: 'Featured Apps',
    trending: 'Trending Now',
    top: 'Top Downloads',
    updated: 'Recently Updated',
    Games: 'Games',
    Social: 'Social Apps',
    Tools: 'Tools & Utilities',
    Education: 'Education',
    Finance: 'Finance',
    Health: 'Health & Fitness',
    Music: 'Music & Audio',
    Photography: 'Photography',
    News: 'News & Magazines',
    Travel: 'Travel & Local',
  },
  
  render(apps) {
    this.grid.innerHTML = '';
    if (!apps || !apps.length) {
      this.grid.innerHTML = `
        <div style="grid-column:1/-1;padding:var(--sp-2xl);text-align:center">
          <div style="font-size:3rem;margin-bottom:var(--sp-md);opacity:0.3">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--c-muted)" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M8 8h8M8 12h6M8 16h4"/></svg>
          </div>
          <h3 style="font-family:var(--font-display);font-weight:700;font-size:1.1rem">No apps found</h3>
          <p style="color:var(--c-muted);font-size:0.85rem">Check back later for new additions</p>
        </div>
      `;
      return;
    }
    apps.forEach(app => this.grid.appendChild(Card.grid(app)));
  },
  
  async load(category) {
    if (!category) {
      Toast.error('No category specified');
      Router.go('home');
      return;
    }
    
    const titleEl = document.querySelector('#page-category .section-title');
    if (titleEl) titleEl.textContent = this.TITLES[category] || category;
    
    Skeleton.show('category-grid', 'grid', 9);
    let apps = [];
    
    try {
      let query = db.collection('apps');
      if (category === 'featured') query = query.where('featured', '==', true);
      else if (category === 'trending') query = query.orderBy('downloads', 'desc');
      else if (category === 'top') query = query.orderBy('downloads', 'desc');
      else if (category === 'updated') query = query.orderBy('updatedAt', 'desc');
      else query = query.where('category', '==', category);
      
      const snap = await query.limit(50).get();
      apps = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('Category fetch error:', e);
      Toast.error('Failed to load category');
    }
    this.render(apps);
  }
};

console.log('✅ CategoryPage loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  11. DETAIL PAGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const DetailPage = {
  currentAppId: null,
  currentApp: null,
  
  els: {},
  
  getElements() {
    const $ = (id) => document.getElementById(id);
    this.els = {
      heroBlur: $('detail-hero-blur'),
      logo: $('detail-logo'),
      name: $('detail-app-name'),
      shortDesc: $('detail-short-desc'),
      developer: $('detail-developer'),
      ratingVal: $('detail-rating-val'),
      downloadsVal: $('detail-downloads-val'),
      sizeVal: $('detail-size-val'),
      descText: $('detail-desc-text'),
      whatsNew: $('detail-whats-new'),
      screenshots: $('screenshots-slider'),
      infoTable: $('info-table'),
      relatedRow: $('related-row'),
      downloadBtn: $('detail-download-btn'),
      versionsBtn: $('detail-versions-btn'),
      readMoreBtn: $('read-more-btn'),
      descContainer: document.querySelector('.detail-description'),
    };
  },
  
  formatDownloads(n) {
    if (!n && n !== 0) return '—';
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  },
  
  formatDate(ts) {
    if (!ts) return '—';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  },
  
  renderStars(rating) {
    const full = Math.round(rating || 0);
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="review-star ${i < full ? 'filled' : ''}">★</span>`
    ).join('');
  },
  
  async fetchApp(appId) {
    try {
      const doc = await db.collection('apps').doc(appId).get();
      if (!doc.exists) return null;
      return { id: doc.id, ...doc.data() };
    } catch (e) {
      console.error('Fetch app error:', e);
      return null;
    }
  },
  
  async fetchRelated(category, excludeId) {
    try {
      const snap = await db.collection('apps').where('category', '==', category).limit(10).get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(a => a.id !== excludeId);
    } catch (e) {
      console.error('Fetch related error:', e);
      return [];
    }
  },
  
  render(app) {
    if (!app) {
      Toast.error('App not found');
      Router.go('home');
      return;
    }
    
    this.currentApp = app;
    const els = this.els;
    
    els.heroBlur.style.backgroundImage = `url(${app.bannerUrl || app.logoUrl || ''})`;
    els.logo.src = app.logoUrl || '';
    els.logo.alt = app.name;
    els.name.textContent = app.name || 'Untitled';
    els.shortDesc.textContent = app.shortDesc || '';
    els.developer.textContent = app.developer || 'Unknown developer';
    els.ratingVal.textContent = app.rating ? app.rating.toFixed(1) : '—';
    els.downloadsVal.textContent = this.formatDownloads(app.downloads);
    els.sizeVal.textContent = app.size || '—';
    
    els.descText.textContent = app.description || 'No description available.';
    els.descContainer.classList.remove('expanded');
    els.readMoreBtn.textContent = 'Read more';
    
    els.whatsNew.textContent = app.whatsNew || 'No update notes available.';
    document.getElementById('whats-new-section').style.display = app.whatsNew ? 'block' : 'none';
    
    this.renderScreenshots(app.screenshots || []);
    this.renderInfoTable(app);
    this.renderRelated(app.category, app.id);
    this.loadReviews(app.id);
    
    els.downloadBtn.onclick = () => {
      if (app.downloadUrl) {
        window.open(app.downloadUrl, '_blank');
        Toast.success(`Downloading ${app.name}...`);
      } else {
        Toast.warning('Download URL not available');
      }
    };
    
    els.versionsBtn.onclick = () => {
      Versions.show(app.id, app.name);
    };
    
    els.readMoreBtn.onclick = () => {
      const isExpanded = els.descContainer.classList.toggle('expanded');
      els.readMoreBtn.textContent = isExpanded ? 'Read less' : 'Read more';
    };
  },
  
  renderScreenshots(screenshots) {
    const slider = this.els.screenshots;
    slider.innerHTML = '';
    if (!screenshots || !screenshots.length) {
      slider.innerHTML = '<p style="color:var(--c-muted);font-size:0.85rem">No screenshots available.</p>';
      return;
    }
    screenshots.forEach((url, index) => {
      const img = document.createElement('img');
      img.className = 'screenshot-thumb lazy';
      img.style.animationDelay = `${index * 80}ms`;
      img.src = url;
      img.alt = 'Screenshot';
      img.loading = 'lazy';
      img.addEventListener('click', () => {
        const lightbox = document.getElementById('lightbox');
        const imgEl = document.getElementById('lightbox-img');
        imgEl.src = url;
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
      slider.appendChild(img);
    });
  },
  
  renderInfoTable(app) {
    const table = this.els.infoTable;
    const fields = [
      { label: 'Version', value: app.version || '—' },
      { label: 'Updated', value: this.formatDate(app.updatedAt) },
      { label: 'Released', value: this.formatDate(app.createdAt) },
      { label: 'Size', value: app.size || '—' },
      { label: 'Category', value: app.category || '—' },
      { label: 'Rating', value: app.rating ? app.rating.toFixed(1) + ' ★' : '—' },
    ];
    table.innerHTML = fields.map(f => `
      <div class="info-row">
        <span class="info-row-label">${f.label}</span>
        <span class="info-row-value">${f.value}</span>
      </div>
    `).join('');
  },
  
  async renderRelated(category, excludeId) {
    const row = this.els.relatedRow;
    if (!category) {
      row.innerHTML = '<p style="color:var(--c-muted);font-size:0.85rem">No related apps.</p>';
      return;
    }
    Skeleton.show('related-row', 'small', 4);
    const apps = await this.fetchRelated(category, excludeId);
    if (!apps.length) {
      row.innerHTML = '<p style="color:var(--c-muted);font-size:0.85rem">No related apps found.</p>';
      return;
    }
    row.innerHTML = '';
    apps.forEach(app => row.appendChild(Card.small(app)));
  },
  
  async loadReviews(appId) {
    const container = document.getElementById('reviews-container');
    try {
      const snap = await db.collection('apps').doc(appId).collection('reviews')
        .orderBy('createdAt', 'desc').limit(30).get();
      const reviews = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      
      if (!reviews || !reviews.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:var(--sp-lg) 0;color:var(--c-muted)">
            <div style="font-size:2rem;margin-bottom:var(--sp-sm);opacity:0.3">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            </div>
            <p style="font-size:0.85rem">No reviews yet. Be the first!</p>
          </div>
        `;
        return;
      }
      
      container.innerHTML = `
        <div class="reviews-list">
          ${reviews.map(r => `
            <div class="review-card card-enter">
              <div class="review-card-header">
                <span class="review-author">${r.author || 'Anonymous'}</span>
                <span class="review-date">${this.formatDate(r.createdAt)}</span>
              </div>
              <div class="review-stars">${this.renderStars(r.rating)}</div>
              ${r.text ? `<p class="review-text">${r.text}</p>` : ''}
            </div>
          `).join('')}
        </div>
      `;
      
      // Trigger card-enter animation
      setTimeout(() => {
        container.querySelectorAll('.review-card').forEach(c => c.classList.remove('card-enter'));
      }, 100);
    } catch (e) {
      console.error('Load reviews error:', e);
    }
  },
  
  async load(appId) {
    if (!appId) {
      Toast.error('No app ID provided');
      Router.go('home');
      return;
    }
    this.currentAppId = appId;
    this.getElements();
    const app = await this.fetchApp(appId);
    if (!app) {
      Toast.error('App not found');
      Router.go('home');
      return;
    }
    this.render(app);
  },
  
  getCurrentApp() {
    return this.currentApp;
  }
};

// Lightbox init
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const backdrop = document.getElementById('lightbox-backdrop');
  const close = document.getElementById('lightbox-close');
  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }
  backdrop.addEventListener('click', closeLightbox);
  close.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox();
  });
})();

console.log('✅ DetailPage loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  12. VERSIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Versions = {
  formatDate(ts) {
    if (!ts) return '—';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  },
  
  formatSize(bytes) {
    if (!bytes) return '—';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    if (bytes < 1073741824) return (bytes / 1048576).toFixed(1) + ' MB';
    return (bytes / 1073741824).toFixed(2) + ' GB';
  },
  
  async fetchVersions(appId) {
    try {
      const snap = await db.collection('apps').doc(appId).collection('versions')
        .orderBy('versionCode', 'desc').limit(20).get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('Fetch versions error:', e);
      return [];
    }
  },
  
  async show(appId, appName) {
    const versions = await this.fetchVersions(appId);
    if (!versions.length) {
      BottomSheet.open('Previous Versions',
        `<p style="color:var(--c-muted);text-align:center;padding:var(--sp-xl) 0">No previous versions available.</p>`
      );
      return;
    }
    
    const html = versions.map((v, i) => `
      <div class="version-card card-enter" style="animation-delay:${i * 40}ms">
        <div class="version-card-header">
          <span class="version-tag">v${v.version || '—'}</span>
          <span class="version-date">${this.formatDate(v.releasedAt || v.createdAt)}</span>
        </div>
        ${v.changelog ? `<p style="font-size:0.82rem;color:var(--c-text-2);white-space:pre-line">${v.changelog}</p>` : ''}
        <div class="version-meta">
          ${v.size ? `<span class="version-meta-item">📦 ${this.formatSize(v.size)}</span>` : ''}
          ${v.minSdk ? `<span class="version-meta-item">📱 Android ${v.minSdk}+</span>` : ''}
          ${v.downloads ? `<span class="version-meta-item">⬇️ ${v.downloads}</span>` : ''}
        </div>
        ${v.downloadUrl ? `
          <button class="version-download-btn" data-url="${v.downloadUrl}" data-version="${v.version}">
            ⬇️ Download v${v.version || ''}
          </button>
        ` : ''}
      </div>
    `).join('');
    
    BottomSheet.open(`Versions — ${appName || 'App'}`, html);
    
    setTimeout(() => {
      document.querySelectorAll('.version-card').forEach(c => c.classList.remove('card-enter'));
      document.querySelectorAll('.version-download-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const url = btn.dataset.url;
          const version = btn.dataset.version;
          if (url) {
            window.open(url, '_blank');
            Toast.success(`Downloading version ${version}...`);
          } else {
            Toast.warning('Download URL not available');
          }
        });
      });
    }, 150);
  }
};

console.log('✅ Versions loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  13. REVIEW SUBMIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const ReviewSubmit = {
  starInput: document.getElementById('star-input'),
  nameInput: document.getElementById('review-name'),
  textInput: document.getElementById('review-text'),
  submitBtn: document.getElementById('review-submit-btn'),
  selectedRating: 0,
  
  async submitReview(appId) {
    if (!this.selectedRating) {
      Toast.warning('Please select a rating');
      return;
    }
    const name = this.nameInput.value.trim() || 'Anonymous';
    const text = this.textInput.value.trim();
    if (!text) {
      Toast.warning('Please write a review');
      return;
    }
    
    this.submitBtn.disabled = true;
    this.submitBtn.textContent = 'Submitting…';
    
    try {
      await db.collection('apps').doc(appId).collection('reviews').add({
        author: name,
        rating: this.selectedRating,
        text: text,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      
      // Update app rating
      const snap = await db.collection('apps').doc(appId).collection('reviews').get();
      const ratings = snap.docs.map(d => d.data().rating || 0).filter(r => r > 0);
      if (ratings.length) {
        const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
        await db.collection('apps').doc(appId).update({
          rating: Math.round(avg * 10) / 10,
          reviewCount: ratings.length,
        });
      }
      
      Toast.success('Review submitted! Thank you 🎉');
      this.selectedRating = 0;
      this.starInput.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
      this.nameInput.value = '';
      this.textInput.value = '';
      
      // Reload reviews
      const currentApp = DetailPage.getCurrentApp();
      if (currentApp) DetailPage.loadReviews(currentApp.id);
      
    } catch (e) {
      console.error('Submit review error:', e);
      Toast.error('Failed to submit review. Please try again.');
    }
    
    this.submitBtn.disabled = false;
    this.submitBtn.textContent = 'Submit Review';
  },
  
  init() {
    this.starInput.addEventListener('click', (e) => {
      const btn = e.target.closest('.star-btn');
      if (!btn) return;
      const val = parseInt(btn.dataset.val);
      this.selectedRating = val;
      this.starInput.querySelectorAll('.star-btn').forEach(b => {
        b.classList.toggle('active', parseInt(b.dataset.val) <= val);
      });
    });
    
    this.starInput.addEventListener('mouseover', (e) => {
      const btn = e.target.closest('.star-btn');
      if (!btn) return;
      const val = parseInt(btn.dataset.val);
      this.starInput.querySelectorAll('.star-btn').forEach(b => {
        b.style.color = parseInt(b.dataset.val) <= val ? 'var(--c-star)' : '';
      });
    });
    
    this.starInput.addEventListener('mouseout', () => {
      this.starInput.querySelectorAll('.star-btn').forEach(b => {
        b.style.color = '';
      });
    });
    
    this.submitBtn.addEventListener('click', () => {
      const currentApp = DetailPage.getCurrentApp();
      if (currentApp) {
        this.submitReview(currentApp.id);
      } else {
        Toast.warning('No app selected');
      }
    });
    
    this.textInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        this.submitBtn.click();
      }
    });
  }
};

ReviewSubmit.init();
console.log('✅ ReviewSubmit loaded');

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  14. SEARCH TOGGLE & HEADER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

(function initSearchToggle() {
  const toggleBtn = document.getElementById('search-toggle-btn');
  const wrapper = document.getElementById('search-bar-wrapper');
  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const suggestions = document.getElementById('search-suggestions');
  let searchTimer;
  
  toggleBtn.addEventListener('click', () => {
    const isOpen = wrapper.classList.toggle('open');
    if (isOpen) {
      setTimeout(() => input.focus(), 300);
      Router.go('search');
    } else {
      input.value = '';
      clearBtn.classList.add('hidden');
      suggestions.classList.add('hidden');
      suggestions.innerHTML = '';
    }
  });
  
  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.classList.add('hidden');
    suggestions.classList.add('hidden');
    suggestions.innerHTML = '';
    input.focus();
  });
  
  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearBtn.classList.toggle('hidden', !q);
    clearTimeout(searchTimer);
    if (!q) {
      suggestions.classList.add('hidden');
      suggestions.innerHTML = '';
      return;
    }
    searchTimer = setTimeout(async () => {
      const results = await SearchPage.query(q, 'all');
      if (!results.length) {
        suggestions.classList.add('hidden');
        return;
      }
      suggestions.innerHTML = results.slice(0, 5).map(app => `
        <div class="suggestion-item" data-app-id="${app.id}">
          <img src="${app.logoUrl || ''}" alt="${app.name}" loading="lazy"
               onerror="this.style.background='var(--c-surface-2)'" />
          <div class="suggestion-item-info">
            <div class="suggestion-item-name">${app.name}</div>
            <div class="suggestion-item-sub">${app.developer || app.category || ''}</div>
          </div>
        </div>
      `).join('');
      suggestions.classList.remove('hidden');
      suggestions.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
          suggestions.classList.add('hidden');
          wrapper.classList.remove('open');
          input.value = '';
          Router.go('detail', { appId: item.dataset.appId });
        });
      });
    }, 250);
  });
  
  document.addEventListener('click', e => {
    if (!wrapper.contains(e.target) && e.target !== toggleBtn) {
      suggestions.classList.add('hidden');
    }
  });
})();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  15. HEADER SCROLL SHADOW
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

(function initHeaderScroll() {
  const container = document.getElementById('page-container');
  const topBar = document.getElementById('top-bar');
  container.addEventListener('scroll', () => {
    topBar.classList.toggle('scrolled', container.scrollTop > 4);
  }, { passive: true });
})();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  16. BOOT - LOADING SCREEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

(async function boot() {
  const loadingScreen = document.getElementById('loading-screen');
  const appShell = document.getElementById('app');
  const minLoadTime = 1200;
  const startTime = Date.now();
  
  try {
    await HomePage.init();
  } catch (e) {
    console.error('Boot error:', e);
  }
  
  Router.init();
  
  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, minLoadTime - elapsed);
  await new Promise(r => setTimeout(r, remaining));
  
  loadingScreen.classList.add('fade-out');
  loadingScreen.addEventListener('transitionend', () => {
    loadingScreen.style.display = 'none';
  }, { once: true });
  
  appShell.classList.remove('hidden');
  console.log('✅ Sway app ready!');
})();

console.log('🎉 All modules loaded successfully!');