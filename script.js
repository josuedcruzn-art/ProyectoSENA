//scrol suave para los links internos 

document.querySelectorAll('a[href^="#"]').forEach((link) =>{
    link.addEventListener('click', function (e)  {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

//header efecto al hacer scroll

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)";
    } else {
        header.style.boxShadow = "none";
    }
});

//animacion de aparicion para cards
const cards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});
{
    threshold: 0.2;
}


cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.6s ease";

    observer.observe(card);
});


const menuToggle = document.querySelector(".menu-toggle")
const navMenu = document.querySelector(".nav-menu")

//abrir y cerrar el menu //
menuToggle.addEventListener("click", () => {
navMenu.classList.toggle("active");
});
//cerrar menu al hacer click afuera//
document.addEventListener("click", (e) =>{
    if (
        !menuToggle.contains(e.target) &&
        !navMenu.contains(e.target)
    ) {
        navMenu.classList.remove("active"); 
    }
});