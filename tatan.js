const menuToggle = document.querySelector('.menu.toggle');
const navbar = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});


document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navbar.contains(e.target)) {
        navbar.classList.remove('active');
    }
});