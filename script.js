// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Reveal sections on scroll
const sections = document.querySelectorAll('section');
const revealSection = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  threshold: 0.15
});

sections.forEach(section => {
  section.classList.add('hidden');
  sectionObserver.observe(section);
});

// Add CSS for .hidden and .visible in style.css:
// .hidden { opacity: 0; transform: translateY(40px); transition: opacity 0.7s, transform 0.7s; }
// .visible { opacity: 1; transform: none; } 