// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Typing effect in hero ----------
const roleText = 'CSE student  •  software developer  •  web developer and AI';
const typeTarget = document.getElementById('typeTarget');
let charIndex = 0;

function typeOnce(){
  if(charIndex <= roleText.length){
    typeTarget.textContent = roleText.slice(0, charIndex);
    charIndex++;
    setTimeout(typeOnce, 65);
  }
}
typeOnce();

// ---------- Highlight active nav link on scroll ----------
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

function onScroll(){
  const scrollPos = window.scrollY + 120;
  let currentId = '';

  sections.forEach(section => {
    if(section.offsetTop <= scrollPos){
      currentId = section.id;
    }
  });

  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${currentId}` ? 'var(--color-primary)' : '';
  });
}
window.addEventListener('scroll', onScroll);
onScroll();

// ---------- Back to top button ----------
const topBtn = document.getElementById('topBtn');
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
