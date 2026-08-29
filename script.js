const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project-card');

menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

filters.forEach((filter) => {
    filter.addEventListener('click', () => {
        filters.forEach((button) => button.classList.remove('active'));
        filter.classList.add('active');
        const category = filter.dataset.filter;
        projects.forEach((project) => project.classList.toggle('hidden', category !== 'all' && project.dataset.category !== category));
    });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));