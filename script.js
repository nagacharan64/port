// Typed.js
var typed = new Typed(".typing", {
  strings: ["a Developer.", "a Coder.", "a Designer.", "a Problem Solver."],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});

// ScrollReveal
ScrollReveal().reveal('.section-title', {
  origin: 'top',
  distance: '50px',
  duration: 1000,
  delay: 200,
  reset: true
});
ScrollReveal().reveal('.card', {
  origin: 'bottom',
  distance: '50px',
  duration: 800,
  interval: 200,
  reset: true
});

// Form Handler
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("msg").innerText = "Thanks! Message sent ✅";
  this.reset();
});
