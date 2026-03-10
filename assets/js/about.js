/* =============================================
   Emerald — ABOUT PAGE JAVASCRIPT
   ============================================= */

'use strict';

// =============================================
// ABOUT TEAM CAROUSEL
// =============================================
const aboutTeamGrid = document.getElementById('aboutTeamGrid');
const aboutTeamPrev = document.getElementById('aboutTeamPrev');
const aboutTeamNext = document.getElementById('aboutTeamNext');
const aboutTeamCards = aboutTeamGrid ? aboutTeamGrid.querySelectorAll('.team-card') : [];
let aboutTeamOffset = 0;

function getAboutCardsVisible() {
    return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
}

function updateAboutTeamCarousel() {
    if (!aboutTeamGrid || aboutTeamCards.length === 0) return;
    const cardW = aboutTeamCards[0].offsetWidth + 20;
    const maxOff = Math.max(0, aboutTeamCards.length - getAboutCardsVisible());
    aboutTeamOffset = Math.min(aboutTeamOffset, maxOff);
    aboutTeamGrid.style.transform = `translateX(${-aboutTeamOffset * cardW}px)`;
}

if (aboutTeamNext) {
    aboutTeamNext.addEventListener('click', () => {
        const max = Math.max(0, aboutTeamCards.length - getAboutCardsVisible());
        if (aboutTeamOffset < max) { aboutTeamOffset++; updateAboutTeamCarousel(); }
    });
}

if (aboutTeamPrev) {
    aboutTeamPrev.addEventListener('click', () => {
        if (aboutTeamOffset > 0) { aboutTeamOffset--; updateAboutTeamCarousel(); }
    });
}

window.addEventListener('resize', updateAboutTeamCarousel);

// =============================================
// NEWSLETTER FORM
// =============================================
function handleNewsletter(event) {
    event.preventDefault();

    const btn = event.target.querySelector('.newsletter-btn');
    const email = document.getElementById('newsletterEmail').value;

    btn.textContent = '✓ Sent!';
    btn.style.background = '#2d8a4e';
    btn.style.color = '#fff';

    setTimeout(() => {
        btn.textContent = 'Send';
        btn.style.background = '';
        btn.style.color = '';
        event.target.reset();
    }, 3000);

    console.log('Newsletter sign up:', email);
}

// =============================================
// COUNTER (re-init for about page since it shares main.js)
// =============================================
const aboutCounters = document.querySelectorAll('.counter');

const aboutCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            const duration = 1800;
            const steps = 60;
            const stepDuration = duration / steps;
            let current = 0;
            const increment = target / steps;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) { clearInterval(timer); entry.target.textContent = target; }
                else { entry.target.textContent = Math.floor(current); }
            }, stepDuration);
        }
    });
}, { threshold: 0.5 });

aboutCounters.forEach(c => aboutCounterObserver.observe(c));

// =============================================
// SCROLL REVEAL (re-apply for about page elements)
// =============================================
const aboutReveals = document.querySelectorAll(
    '.about-intro-inner, .about-intro-bottom, .about-stats-card, ' +
    '.innovators-inner, .about-team-header, .about-team-grid, .about-cta-card'
);

const aboutRevealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

aboutReveals.forEach(el => {
    el.classList.add('reveal');
    aboutRevealObs.observe(el);
});

// =============================================
// SERVICE CARD 3D HOVER (reuse for about team cards)
// =============================================
document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        card.style.transform = `perspective(800px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
        card.style.transition = 'none';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        card.style.transition = 'transform 0.5s ease';
    });
});

console.log('%c🌙 Emerald About — Loaded', 'font-size:14px; color:#c8a84b;');
