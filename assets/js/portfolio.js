$(document).ready(function () {
    /**
     * Initialize Water Ripple Effect on Hero Section
     * Utilizing jquery.ripples plugin.
     * Note: This requires the element to have a background image.
     */
    try {
        $('#rippleHero').ripples({
            resolution: 512,
            dropRadius: 20, // Customize the ripple radius
            perturbance: 0.04, // Amount of distortion
        });

        // Automatically trigger a couple of drops on load for visual feedback
        setTimeout(function () {
            var $el = $('#rippleHero');
            var x = $el.outerWidth() / 2;
            var y = $el.outerHeight() / 2;
            $el.ripples('drop', x, y, 30, 0.05);
        }, 1000);

    } catch (e) {
        console.warn("Ripple effect initialization failed. Falling back to static background. Check if jQuery and jquery.ripples are loaded correctly.");
    }

    /**
     * Portfolio Grid Filtering Logic
     */
    $('.filter-btn').on('click', function () {
        // Handle Active State
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        // Handle Filtering
        const filterValue = $(this).attr('data-filter');

        if (filterValue === 'all') {
            $('.portfolio-item').show(300); // Simple show animation
        } else {
            $('.portfolio-item').hide(300);
            $(`.portfolio-item[data-category="${filterValue}"]`).show(300);
        }
    });
});

// Reuse global newsletter handler safely
if (typeof handleNewsletter === 'undefined') {
    window.handleNewsletter = function (e) {
        e.preventDefault();
        const input = document.getElementById('portfolioNewsletterEmail');
        if (input && input.value) {
            alert('Thank you for subscribing, ' + input.value + '!');
            input.value = '';
        }
    };
}
