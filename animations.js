/* ============================================================
   SUPERIOR CONNECT — ANIMATIONS.JS
   All UI animations, scroll effects, parallax, tilt, counters
   ============================================================ */

'use strict';

// ── Intersection Observer for Scroll Animations ───────────
function initScrollAnimations() {
  var elements = document.querySelectorAll(
    '.feature-card, .cat-card, .trust-card, .stat-card, .dash-cat-card'
  );

  if (elements.length === 0) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(function(el, i) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ' + (i * 0.08) + 's';
    observer.observe(el);
  });
}

// ── Navbar Scroll Effect ──────────────────────────────────
function initNavbarScroll() {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ── Hero Counter Animation ────────────────────────────────
function initHeroCounters() {
  var counters = document.querySelectorAll('.stat-num[data-target]');
  if (counters.length === 0) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target, 1500);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(c) {
    observer.observe(c);
  });
}

// ── Parallax Orbs (mouse movement) ───────────────────────
function initParallaxOrbs() {
  var orbs = document.querySelectorAll('.orb');
  if (orbs.length === 0) return;

  var mouseX = 0;
  var mouseY = 0;
  var rafId = null;

  document.addEventListener('mousemove', function(e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

    if (!rafId) {
      rafId = requestAnimationFrame(function() {
        orbs.forEach(function(orb, i) {
          var speed = (i + 1) * 8;
          var x = mouseX * speed;
          var y = mouseY * speed;
          orb.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
        });
        rafId = null;
      });
    }
  }, { passive: true });
}

// ── Card 3D Tilt Effect ───────────────────────────────────
function initCardTilt() {
  var cards = document.querySelectorAll('.feature-card, .cat-card, .floating-card');

  cards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var cx = rect.width / 2;
      var cy = rect.height / 2;

      var rotateX = ((y - cy) / cy) * -5;
      var rotateY = ((x - cx) / cx) * 5;

      card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function() {
      card.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.transform = '';
    });
  });
}

// ── Glow Cursor on Glass Cards ────────────────────────────
function initGlowCursor() {
  var glowCards = document.querySelectorAll('.glass-card');

  glowCards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty('--glow-x', x + 'px');
      card.style.setProperty('--glow-y', y + 'px');
    });
  });
}

// ── Mobile Navigation Toggle ──────────────────────────────
function initMobileNav() {
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function() {
    navLinks.classList.toggle('open');
    toggle.classList.toggle('active');

    var spans = toggle.querySelectorAll('span');
    if (toggle.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    }
  });

  // Close nav when a link is clicked
  var links = navLinks.querySelectorAll('.nav-link, .nav-cta');
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      var spans = toggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    });
  });
}

// ── Smooth Scroll for Anchor Links ────────────────────────
function initSmoothScroll() {
  var anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = anchor.getAttribute('href');
      if (href === '#' || href === '') return;

      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var offset = 80;
        var position = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: position, behavior: 'smooth' });
      }
    });
  });
}

// ── Page Load Fade In ─────────────────────────────────────
function initPageLoadAnimation() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';

  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.body.style.opacity = '1';
    });
  });
}

// ── Floating Card Hover Glow ──────────────────────────────
function initFloatingCardGlow() {
  var floatingCards = document.querySelectorAll('.floating-card');
  floatingCards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      card.style.boxShadow = '0 10px 40px rgba(59,130,246,0.2), 0 0 20px rgba(59,130,246,0.1)';
      card.style.borderColor = 'rgba(59,130,246,0.3)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.boxShadow = '';
      card.style.borderColor = '';
    });
  });
}

// ── Button Ripple Effect ──────────────────────────────────
function initButtonRipple() {
  var buttons = document.querySelectorAll('.btn-primary, .btn-glow');

  buttons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      ripple.style.cssText = 'position:absolute;border-radius:50%;background:rgba(255,255,255,0.3);' +
        'width:0;height:0;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);' +
        'animation:rippleAnim 0.6s ease-out forwards;pointer-events:none;';

      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);

      setTimeout(function() {
        ripple.remove();
      }, 700);
    });
  });

  // Add ripple keyframe if not present
  if (!document.getElementById('rippleStyle')) {
    var style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = '@keyframes rippleAnim { to { width: 300px; height: 300px; opacity: 0; } }';
    document.head.appendChild(style);
  }
}

// ── Stagger Children Animation ────────────────────────────
function staggerChildren(parentSelector, delay) {
  delay = delay || 0.1;
  var parent = document.querySelector(parentSelector);
  if (!parent) return;

  var children = parent.children;
  for (var i = 0; i < children.length; i++) {
    children[i].style.opacity = '0';
    children[i].style.transform = 'translateY(20px)';
    children[i].style.transition = 'all 0.5s ease ' + (i * delay) + 's';

    (function(child) {
      setTimeout(function() {
        child.style.opacity = '1';
        child.style.transform = 'translateY(0)';
      }, 100);
    })(children[i]);
  }
}

// ── Master Initializer ────────────────────────────────────
function initAllAnimations() {
  initPageLoadAnimation();
  initScrollAnimations();
  initNavbarScroll();
  initHeroCounters();
  initParallaxOrbs();
  initCardTilt();
  initGlowCursor();
  initMobileNav();
  initSmoothScroll();
  initFloatingCardGlow();
  initButtonRipple();
}

// ── Auto-Initialize Based on Page Type ────────────────────
document.addEventListener('DOMContentLoaded', function() {
  if (document.body.classList.contains('landing-page')) {
    initAllAnimations();
  } else if (document.body.classList.contains('app-page')) {
    initPageLoadAnimation();
    initGlowCursor();
    initButtonRipple();
  }
});