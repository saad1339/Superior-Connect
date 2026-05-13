/* ============================================================
   SUPERIOR CONNECT — MAIN.JS
   Main initialization, routing, global features
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function() {
  // Initialize database
  DB.init();

  // Detect and initialize correct page
  var page = detectCurrentPage();

  switch (page) {
    case 'landing':
      initLandingPage();
      break;
    case 'dashboard':
      // Handled by dashboard.js
      break;
    case 'category':
      // Handled by category.js
      break;
    case 'admin':
      // Handled by admin.js
      break;
    default:
      initLandingPage();
      break;
  }
});

// ── Page Detection ────────────────────────────────────────
function detectCurrentPage() {
  var path = window.location.pathname.toLowerCase();
  var href = window.location.href.toLowerCase();

  if (path.includes('dashboard') || href.includes('dashboard')) return 'dashboard';
  if (path.includes('category') || href.includes('category')) return 'category';
  if (path.includes('admin') || href.includes('admin')) return 'admin';
  return 'landing';
}

// ── Landing Page Initialization ───────────────────────────
function initLandingPage() {
  // Redirect logged-in users
  redirectIfLoggedIn();

  // Initialize auth system
  initAuthPage();

  // Landing-specific features
  initLandingExtras();
}

// ── Landing Page Extra Features ───────────────────────────
function initLandingExtras() {
  // Scroll progress indicator
  createScrollProgressBar();

  // Active nav highlighting on scroll
  initNavScrollHighlight();

  // Category card click handlers
  initCatCardLinks();

  // Animate hero elements sequentially
  animateHeroSequence();
}

// ── Scroll Progress Bar ───────────────────────────────────
function createScrollProgressBar() {
  var existing = document.getElementById('scrollProgress');
  if (existing) return;

  var bar = document.createElement('div');
  bar.id = 'scrollProgress';
  bar.style.cssText = [
    'position:fixed',
    'top:0',
    'left:0',
    'height:2px',
    'width:0%',
    'background:linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)',
    'z-index:9999',
    'transition:width 0.1s ease',
    'pointer-events:none'
  ].join(';');

  document.body.appendChild(bar);

  window.addEventListener('scroll', function() {
    var scrolled = window.pageYOffset;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var percent = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    bar.style.width = percent + '%';
  }, { passive: true });
}

// ── Nav Section Highlight on Scroll ───────────────────────
function initNavScrollHighlight() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function(link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--blue-light)';
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px'
  });

  sections.forEach(function(section) {
    observer.observe(section);
  });
}

// ── Category Card Links on Landing Page ───────────────────
function initCatCardLinks() {
  var catCards = document.querySelectorAll('.cat-card');

  var catMap = {
    'cat-hospital': 'Hospital',
    'cat-it': 'IT Companies',
    'cat-law': 'Law & Courts',
    'cat-police': 'Police',
    'cat-edu': 'Education'
  };

  catCards.forEach(function(card) {
    card.addEventListener('click', function() {
      var cat = '';
      var classes = card.className;

      Object.keys(catMap).forEach(function(cls) {
        if (classes.includes(cls)) {
          cat = catMap[cls];
        }
      });

      if (cat && Session.isLoggedIn()) {
        window.location.href = 'category.html?cat=' + encodeURIComponent(cat);
      } else if (cat) {
        // Scroll to auth section if not logged in
        var authSection = document.getElementById('auth-section');
        if (authSection) {
          authSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          Toast.info('Please login or sign up to browse categories');
        }
      }
    });
  });
}

// ── Hero Sequence Animation ───────────────────────────────
function animateHeroSequence() {
  var heroElements = [
    { selector: '.hero-badge', delay: 200 },
    { selector: '.hero-title', delay: 400 },
    { selector: '.hero-desc', delay: 600 },
    { selector: '.hero-actions', delay: 800 },
    { selector: '.hero-stats', delay: 1000 }
  ];

  heroElements.forEach(function(item) {
    var el = document.querySelector(item.selector);
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(function() {
        el.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, item.delay);
    }
  });
}

// ── Global Keyboard Shortcuts ─────────────────────────────
document.addEventListener('keydown', function(e) {
  // ESC to close any open modal
  if (e.key === 'Escape') {
    var modals = document.querySelectorAll('.modal-overlay.active');
    modals.forEach(function(m) {
      m.classList.remove('active');
    });
    document.body.style.overflow = '';
  }

  // Ctrl+K / Cmd+K for search focus
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    var searchInput = document.getElementById('memberSearch') ||
                      document.getElementById('allUsersSearch') ||
                      document.getElementById('pendingSearch');
    if (searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  }
});

// ── Prevent Double Form Submission ────────────────────────
document.addEventListener('submit', function(e) {
  var form = e.target;
  var btn = form.querySelector('button[type="submit"]');
  if (btn && btn.disabled) {
    e.preventDefault();
    return false;
  }
});

// ── Global Error Handler ──────────────────────────────────
window.addEventListener('error', function(e) {
  console.error('[Superior Connect] Error:', e.message, 'at', e.filename, ':', e.lineno);
});

// ── Online/Offline Detection ──────────────────────────────
window.addEventListener('online', function() {
  Toast.success('Connection restored! 🌐');
});

window.addEventListener('offline', function() {
  Toast.warning('You are currently offline. Some features may not work.');
});

// ── Console Branding ──────────────────────────────────────
(function() {
  console.log(
    '%c🔗 Superior Connect %c v1.0.0 ',
    'background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 8px 16px; border-radius: 6px 0 0 6px; font-weight: bold; font-size: 14px;',
    'background: #1e293b; color: #94a3b8; padding: 8px 12px; border-radius: 0 6px 6px 0; font-size: 12px;'
  );
  console.log(
    '%c⚡ Superior University Professional Networking Platform',
    'color: #64748b; font-size: 11px; padding-left: 4px;'
  );
  console.log(
    '%c👤 Admin Login: ADMIN-001 / admin123',
    'color: #f59e0b; font-size: 10px; padding-left: 4px;'
  );
})();
