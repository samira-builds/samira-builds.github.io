// Mobile Menu
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {

    menu.classList.toggle('fa-bars');
    menu.classList.toggle('fa-xmark');

    navbar.classList.toggle('active');

};


// Close menu when scrolling
window.onscroll = () => {

    menu.classList.remove('fa-xmark');
    menu.classList.add('fa-bars');

    navbar.classList.remove('active');

};


// Close mobile menu after clicking a navigation link
let navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(link => {

    link.onclick = () => {

        menu.classList.remove('fa-xmark');
        menu.classList.add('fa-bars');

        navbar.classList.remove('active');

    };

});