document.addEventListener('DOMContentLoaded', () => {

    const contactForm = document.getElementById('emeraldContactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission for demo

            // Get values
            const name = document.getElementById('fullName').value;
            const company = document.getElementById('companyName').value;

            if (name) {
                // Simple interaction alert
                alert(`Thank you for reaching out, ${name} from ${company}!\nWe will get back to you shortly to help build the future together.`);
                contactForm.reset();
            }
        });
    }

});

// Reuse existing handleNewsletter function if defined globally in main.js
if (typeof handleNewsletter === 'undefined') {
    window.handleNewsletter = function (e) {
        e.preventDefault();
        const input = document.getElementById('contactNewsletterEmail');
        if (input && input.value) {
            alert('Thank you for subscribing, ' + input.value + '!');
            input.value = '';
        }
    };
}
