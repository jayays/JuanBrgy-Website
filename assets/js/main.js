// JuanBrgy landing page script

// 1. Render Lucide icons (turns <i data-lucide="..."> into SVG icons)
lucide.createIcons();

const header = document.getElementById('siteHeader');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

// 2. Mobile menu: open/close, and update the button's icon + accessibility label
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navToggle.innerHTML = '<i data-lucide="' + (open ? 'x' : 'menu') + '"></i>';
  lucide.createIcons();
}
navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));

// Close the menu after tapping a link, or when pressing Escape
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// 3. Add a border/shadow to the header after scrolling
function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 4. Highlight the nav link of the section currently on screen
const links = navLinks.querySelectorAll(':scope > a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && observer.observe(s));

// 5. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
