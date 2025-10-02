// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Toggle menu on hamburger click
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('open'); 
    });

    // Close menu when a nav link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('open');
        });
    });
    const closeMenu = document.getElementById('close-menu');

closeMenu.addEventListener('click', () => {
    navLinks.classList.remove('active');
});

});

