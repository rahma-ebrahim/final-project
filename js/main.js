
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;


if (localStorage.getItem('theme') === 'dark') {
  html.classList.add('dark');
}

themeToggle?.addEventListener('click', () => {
  html.classList.toggle('dark');
  localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});


const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});


mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});


const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.remove('hidden');
    backToTop.classList.add('flex');
  } else {
    backToTop.classList.add('hidden');
    backToTop.classList.remove('flex');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const dotsContainer = document.getElementById('sliderDots');

if (slider) {
  const slides = slider.children;
  const total = slides.length;
  let current = 0;

  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = `w-3 h-3 rounded-full transition ${i === 0 ? 'bg-white' : 'bg-white/50'}`;
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(index) {
    current = (index + total) % total;
    slider.style.transform = `translateX(-${current * 100}%)`;
    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.className = `w-3 h-3 rounded-full transition ${i === current ? 'bg-white' : 'bg-white/50'}`;
    });
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));


  setInterval(() => goTo(current + 1), 4000);
}
