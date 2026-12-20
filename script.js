// Saurabh Ahire | Filmmaker Portfolio Interactions

document.addEventListener('DOMContentLoaded', () => {
    console.log("Cinematic Portfolio successfully initialized!");

    // 1. Navbar Smooth Scrolling
    const navLinks = document.querySelectorAll('header nav a, .btn');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 2. Make the whole poster clickable (opens its YouTube link)
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        const poster = card.querySelector('.project-poster');
        const link = card.querySelector('.watch-link');

        if (poster && link && link.getAttribute('href')) {
            poster.style.cursor = 'pointer';
            poster.addEventListener('click', () => {
                window.open(link.href, '_blank', 'noopener,noreferrer');
            });
        }
    });

    // 3. Placeholder configuration for future BTS Image Gallery updates
    const btsSection = document.getElementById('bts');
    if (btsSection) {
        console.log("BTS section is armed and ready for future photography updates.");
    }
});
