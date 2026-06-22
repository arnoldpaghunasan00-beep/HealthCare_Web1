document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });
    }

    // Dynamic Counter Animation for statistics
    const stats = document.querySelectorAll('.stat-item h3');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let count = 0;
        const speed = target / 50; 

        const updateCount = () => {
            if(count < target) {
                count += Math.ceil(speed);
                stat.innerText = count + (stat.innerText.includes('+') ? '+' : '%');
                setTimeout(updateCount, 20);
            } else {
                stat.innerText = target + (stat.innerText.includes('%') ? '%' : '+');
            }
        };
        updateCount();
    });
});