
(() => {
    const grid = document.querySelector('#gioi-thieu .about-grid');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');

    if (!grid || motion.matches || !('IntersectionObserver' in window)) {
        return;
    }

    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;

        if (!motion.matches) {
            grid.querySelectorAll('[data-about-reveal]').forEach(element => {
                element.classList.add('about-enter');
            });
        }

        observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(grid);
})();