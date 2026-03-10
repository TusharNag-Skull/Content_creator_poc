document.addEventListener('DOMContentLoaded', () => {

    // Setup smooth carousel scrolling arrows
    const track = document.getElementById('serviceCarouselTrack');
    const leftBtn = document.getElementById('sCarouselLeft');
    const rightBtn = document.getElementById('sCarouselRight');

    if (track && leftBtn && rightBtn) {
        // Calculate scroll amount. Approx one card + gap
        const scrollAmount = 400 + 16;

        leftBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        rightBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // Optional: Staggered animation triggers
    // Reuse existing observer patterns if required, or simple fade-in
    const cards = document.querySelectorAll('.sg-card');
    if ('IntersectionObserver' in window && cards.length > 0) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = entry.target.dataset.originalTransform || 'translateY(0)';
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        cards.forEach((card, index) => {
            // Save original transform to restore after fade in
            const styles = window.getComputedStyle(card);
            const matrix = styles.transform;
            card.dataset.originalTransform = matrix !== 'none' ? matrix : 'translateY(0)';

            // Initial state
            card.style.opacity = 0;
            // Slight slide up from current position
            obs.observe(card);
        });
    }

});

// Reuse existing handleNewsletter function if defined globally in main.js
if (typeof handleNewsletter === 'undefined') {
    window.handleNewsletter = function (e) {
        e.preventDefault();
        const input = document.getElementById('serviceNewsletterEmail');
        if (input && input.value) {
            alert('Thank you for subscribing, ' + input.value + '!');
            input.value = '';
        }
    };
}
