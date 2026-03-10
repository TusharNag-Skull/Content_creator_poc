/* =============================================
   Emerald — MAIN JAVASCRIPT
   ============================================= */

'use strict';

// =============================================
// 1. CUSTOM CURSOR
// =============================================
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor scale on interactive elements
document.querySelectorAll('a, button, .service-card, .team-card, .portfolio-slide').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.transform = 'translate(-50%, -50%) scale(2.5)';
    cursorRing.style.width = '60px';
    cursorRing.style.height = '60px';
    cursorRing.style.opacity = '0.3';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.opacity = '0.5';
  });
});

// =============================================
// 2. NAVBAR — SCROLL EFFECT & ACTIVE LINK
// =============================================
const navbar = document.getElementById('navbar');
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section[id]');

navItems.forEach(item => {
  item.addEventListener('click', function () {
    navItems.forEach(nav => nav.classList.remove('active'));
    this.classList.add('active');
  });
});

window.addEventListener('scroll', () => {
  // Scrolled class
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Logo tag cycling
  updateLogoTag();
});

// Logo tag text cycles per section
const logoTagMap = {
  home: 'STUDIO',
  about: 'CREATIVE',
  services: 'SOLUTIONS',
  portfolio: 'PORTFOLIO',
  contact: 'CONNECT',
};

function updateLogoTag() {
  const scrollY = window.scrollY;
  let found = 'STUDIO';
  sections.forEach(section => {
    const top = section.offsetTop - 200;
    if (scrollY >= top) found = logoTagMap[section.id] || 'STUDIO';
  });
  const tagEl = document.getElementById('logoTag');
  if (tagEl && tagEl.textContent !== found) {
    tagEl.style.opacity = '0';
    tagEl.style.transform = 'translateY(-6px)';
    setTimeout(() => {
      tagEl.textContent = found;
      tagEl.style.opacity = '1';
      tagEl.style.transform = 'translateY(0)';
    }, 200);
  }
}

// Style the logo tag for transitions
const logoTagEl = document.getElementById('logoTag');
if (logoTagEl) {
  logoTagEl.style.transition = 'opacity 0.2s, transform 0.2s';
}

// =============================================
// 3. SIDEBAR MENU
// =============================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const sidebarMenu = document.getElementById('sidebarMenu');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose = document.getElementById('sidebarClose');
const sidebarLinks = document.querySelectorAll('.sidebar-link');

function openSidebar() {
  sidebarMenu.classList.add('active');
  sidebarOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebarMenu.classList.remove('active');
  sidebarOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

sidebarLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    closeSidebar();
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      }
    }
  });
});

// =============================================
// 4. SCROLL REVEAL
// =============================================
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// Generic section reveal - add reveal class to major sections
document.querySelectorAll(
  '.stats-card, .services-header, .portfolio-header, .events-inner, .cta-banner, ' +
  '.team-header, .team-grid, .testimonials-header, .testimonials-grid, .final-cta-inner'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// =============================================
// 5. COUNTER ANIMATION
// =============================================
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const steps = 60;
  const stepDuration = duration / steps;
  let current = 0;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      clearInterval(timer);
      el.textContent = target;
    } else {
      el.textContent = Math.floor(current);
    }
  }, stepDuration);
}

// =============================================
// 6. PORTFOLIO CAROUSEL
// =============================================
const portfolioCarousel = document.getElementById('portfolioCarousel');
const portfolioSlides = document.querySelectorAll('.portfolio-slide');
const carouselDots = document.querySelectorAll('.dot');

let currentSlide = 1; // start on second (center slide)
let autoSlideTimer;

function goToSlide(index) {
  // Bounds check
  if (index < 0) index = portfolioSlides.length - 1;
  if (index >= portfolioSlides.length) index = 0;
  currentSlide = index;

  portfolioSlides.forEach((slide, i) => {
    slide.classList.toggle('active-slide', i === currentSlide);
  });

  carouselDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

  // Scroll carousel so active is center-ish
  const slideWidth = portfolioSlides[0].offsetWidth + 16;
  const wrapper = portfolioCarousel.parentElement;
  const wrapperW = wrapper.offsetWidth;
  const activeLeft = currentSlide * slideWidth;
  const offset = activeLeft - (wrapperW / 2) + (portfolioSlides[currentSlide].offsetWidth / 2);
  portfolioCarousel.style.transform = `translateX(${-Math.max(0, offset)}px)`;
}

carouselDots.forEach(dot => {
  dot.addEventListener('click', () => {
    goToSlide(parseInt(dot.getAttribute('data-index')));
    resetAutoSlide();
  });
});

// Touch / drag support
let dragStartX = 0;
if (portfolioCarousel) {
  portfolioCarousel.addEventListener('touchstart', e => { dragStartX = e.touches[0].clientX; });
  portfolioCarousel.addEventListener('touchend', e => {
    const delta = dragStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) {
      goToSlide(delta > 0 ? currentSlide + 1 : currentSlide - 1);
      resetAutoSlide();
    }
  });
}

function startAutoSlide() {
  autoSlideTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4000);
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

// Init carousel
if (portfolioCarousel && portfolioSlides.length > 0) {
  goToSlide(currentSlide);
  startAutoSlide();
}

// =============================================
// 7. TEAM CAROUSEL
// =============================================
const teamGrid = document.getElementById('teamGrid');
const teamPrev = document.getElementById('teamPrev');
const teamNext = document.getElementById('teamNext');
const teamCards = teamGrid ? teamGrid.querySelectorAll('.team-card') : [];
let teamOffset = 0;
const cardsVisible = () => window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1;

function updateTeamCarousel() {
  if (!teamGrid || teamCards.length === 0) return;
  const cardW = teamCards[0].offsetWidth + 20; // width + gap
  const maxOff = Math.max(0, teamCards.length - cardsVisible());
  teamOffset = Math.min(teamOffset, maxOff);
  teamGrid.style.transform = `translateX(${-teamOffset * cardW}px)`;
}

if (teamNext) {
  teamNext.addEventListener('click', () => {
    const max = Math.max(0, teamCards.length - cardsVisible());
    if (teamOffset < max) { teamOffset++; updateTeamCarousel(); }
  });
}

if (teamPrev) {
  teamPrev.addEventListener('click', () => {
    if (teamOffset > 0) { teamOffset--; updateTeamCarousel(); }
  });
}

window.addEventListener('resize', updateTeamCarousel);

// =============================================
// 8. SMOOTH ANCHOR SCROLLING (nav links)
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// =============================================
// 9. PARALLAX on Hero BG
// =============================================
const heroBgImg = document.querySelector('.hero-bg-img');
window.addEventListener('scroll', () => {
  if (heroBgImg && window.scrollY < window.innerHeight) {
    heroBgImg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

// =============================================
// 10. SERVICE CARD MICRO INTERACTIONS
// =============================================
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.transform = `perspective(800px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    card.style.transition = 'transform 0.5s ease';
  });
});

// =============================================
// 11. PORTFOLIO SLIDE CLICK
// =============================================
portfolioSlides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    goToSlide(i);
    resetAutoSlide();
  });
});

console.log('%c🌙 Emerald Studio — Loaded', 'font-size:16px; color:#c8a84b; font-weight:bold;');
