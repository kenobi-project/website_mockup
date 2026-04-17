// Boutons [data-booking]
document.querySelectorAll('[data-booking]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    window.open('https://acasabiancaporticcio.thais-hotel.com/direct-booking/calendar', '_blank');
  });
});

// Navbar scroll
const navbar = document.getElementById('navbar');
if (navbar && !navbar.classList.contains('solid')) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Hamburger menu
const toggle   = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Lucide icons
if (window.lucide) lucide.createIcons();
