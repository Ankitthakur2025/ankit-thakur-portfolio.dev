const menuButton = document.querySelector('#menu');
const navbar = document.querySelector('.navbar');
const scrollTopLink = document.querySelector('#scroll-top');
function setMenu(open) {
    navbar.classList.toggle('nav-toggle', open);
    menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!navbar.classList.contains('nav-toggle')));
navbar.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navbar.classList.contains('nav-toggle')) {
        setMenu(false);
        menuButton.focus();
    }
});
function updateScrollLink() {
    scrollTopLink?.classList.toggle('active', window.scrollY > 60);
}
window.addEventListener('scroll', updateScrollLink, { passive: true });
updateScrollLink();
