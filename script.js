const navHamburger = document.querySelector('.nav_hamburger');
const navMenu = document.querySelector('.nav_menu');

navHamburger.addEventListener('click', () => {
  navMenu.classList.toggle('is-open');
});