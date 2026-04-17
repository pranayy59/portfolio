const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('nav a, .btn').forEach(link => {
  link.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%,-50%) scale(1.8)');
  link.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%,-50%) scale(1)');
});

const text = document.querySelector('.hero h1');
let i = 0;
const nameText = "Pranay Singh Jhala";
text.textContent = "";
function typeEffect() {
  if (i < nameText.length) {
    text.textContent += nameText.charAt(i);
    i++;
    setTimeout(typeEffect, 90);
  }
}
typeEffect();