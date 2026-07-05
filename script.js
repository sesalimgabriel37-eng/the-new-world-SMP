document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.button');
    const title = document.querySelector('h1');
    const credits = document.querySelectorAll('.credits span');

    if (button) {
        button.addEventListener('click', (event) => {
            const redirectUrl = button.getAttribute('data-redirect');

            if (!redirectUrl) return;

            event.preventDefault();
            button.classList.add('loading');
            button.textContent = 'Opening Discord...';

            setTimeout(() => {
                window.location.href = redirectUrl;
            }, 600);
        });
    }

    if (title) {
        title.addEventListener('click', () => {
            title.classList.toggle('glow');
        });
    }

    credits.forEach((item) => {
        item.addEventListener('mouseenter', () => item.classList.add('hovered'));
        item.addEventListener('mouseleave', () => item.classList.remove('hovered'));
        item.addEventListener('click', () => {
            const link = item.getAttribute('data-link');
            if (link) {
                window.location.href = link;
            }
        });
    });
});
