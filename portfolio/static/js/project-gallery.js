(() => {
    const gallery = document.querySelector('[data-gallery]');
    if (!gallery) return;

    const image = gallery.querySelector('[data-current-image]');
    const title = gallery.querySelector('[data-current-title]');
    const caption = gallery.querySelector('[data-current-caption]');
    const group = gallery.querySelector('[data-current-group]');
    const zoomLinks = [...gallery.querySelectorAll('[data-zoom]')];
    const buttons = [...gallery.querySelectorAll('[data-shot]')];
    const shots = buttons.map(button => button.dataset);
    const previous = gallery.querySelector('[data-prev]');
    const next = gallery.querySelector('[data-next]');
    const dialog = gallery.querySelector('[data-dialog]');
    const dialogImage = gallery.querySelector('[data-dialog-image]');
    const dialogTitle = gallery.querySelector('[data-dialog-title]');

    let current = 0;
    let opener;

    function showShot(index) {
        current = (index + shots.length) % shots.length;
        const shot = shots[current];

        image.src = shot.image;
        image.alt = shot.alt;
        title.textContent = shot.title;
        caption.textContent = shot.caption;
        group.textContent = shot.group;

        zoomLinks.forEach(link => { link.href = shot.image; });
        buttons.forEach((button, position) => {
            button.setAttribute('aria-pressed', String(position === current));
        });
    }

    if (shots.length > 1) {
        gallery.querySelector('[data-thumbs]').hidden = false;
        previous.hidden = false;
        next.hidden = false;

        buttons.forEach((button, index) => {
            button.addEventListener('click', () => showShot(index));
        });

        previous.addEventListener('click', () => showShot(current - 1));
        next.addEventListener('click', () => showShot(current + 1));
    }

    if (typeof dialog.showModal === 'function') {
        zoomLinks.forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();
                opener = link;
                dialogImage.src = link.href;
                dialogImage.alt = image.alt;
                dialogTitle.textContent = title.textContent;
                dialog.showModal();
            });
        });

        dialog.addEventListener('close', () => opener?.focus());
    }
})();