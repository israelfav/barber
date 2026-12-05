// Animate On Scroll (AOS) Init
AOS.init({
  duration: 800,
  offset: 100,
  easing: 'ease-in-out-quad',
  once: true
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Form submission demo
document.querySelector('.booking-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Booking request sent! We\'ll call you soon.');
  this.reset();
});
