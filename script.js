document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.1, // Trigger when 10% is visible
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Log CTA Clicks for analytics (can be wired up later)
    const ctaButtons = document.querySelectorAll('[id$="-cta"]');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            console.log(`Botão de CTA [${btn.id}] clicado.`);
        });
    });
});
