const navbar =document.getElementById('navbar')
const burger =document.getElementById('burger')
const menue = document.getElementById('menue')
const bars = document.querySelector('.fa-bars')
const logo = document.getElementById('logo')
document.addEventListener('scroll',()=> {
    if (window.scrollY >0) {
        navbar.classList.add('navbar-styling')
    } else {
        navbar.classList.remove('navbar-styling')
    }
})

burger.addEventListener('click', () => {
    menue.classList.toggle('translate-x-0')
    bars.classList.toggle('fa-xmark')
    bars.classList.toggle('fa-bars')
    logo.classList.toggle('text-yellow-500')
})

var typed = new Typed('#typing', {
      strings: ['Ali Amir Ali','Web Developer'],
    typeSpeed: 60,
    backSpeed: 20,
    backDelay:2000,
    loop:true
    });