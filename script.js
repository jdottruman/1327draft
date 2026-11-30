const navHamburger = document.querySelector('.nav_hamburger');
const navMenu = document.querySelector('.nav_menu');
const links = document.querySelectorAll('.nav_menu_link');

navHamburger.addEventListener('click', () => {
  navMenu.classList.toggle('is-open');
  navHamburger.classList.toggle('is-open');

    document.body.classList.toggle('menu-open', navMenu.classList.contains('is-open'));
  
});

links.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navHamburger.classList.remove('is-open');

        document.body.classList.remove('menu-open');

  });
});
