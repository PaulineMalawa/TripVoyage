//console.log("Hello JavaScript!");
// Smooth scroll when "Get Started" button is clicked
document.querySelector('.cta-btn').addEventListener('click', () => {
  window.scrollTo({
    top: document.querySelector('.destinations').offsetTop,
    behavior: 'smooth'
  });
});

// Animate sections on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach(el => observer.observe(el));

// Responsive navbar toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show-menu');
});nod