// ✅ Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorText = document.querySelector('.cursor-text');
const hoverIcons = document.querySelectorAll('.hover-icon');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorText.style.left = e.clientX + 'px';
  cursorText.style.top = e.clientY + 'px';
});

hoverIcons.forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
    cursorText.style.opacity = 1;
  });
  icon.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
    cursorText.style.opacity = 0;
  });
});

// ✅ Animated counters
const counters = document.querySelectorAll('.stat-number');
function runCounter(el) {
  const target = +el.dataset.target;
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.round(current) + '+';
  }, 30);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));

// ✅ Section fade-in
const sections = document.querySelectorAll('.fade-in');
const observerFade = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.2 });

sections.forEach(sec => observerFade.observe(sec));
