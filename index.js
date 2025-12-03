const hamburger = document.querySelector('.icon-hamburger');
const closeIcon = document.querySelector('.icon-close');
const navList = document.querySelector('.navList');

hamburger.addEventListener('click', () => {
  navList.classList.add('show');
  hamburger.style.display = 'none';
  closeIcon.style.display = 'block';
});

closeIcon.addEventListener('click', () => {
  navList.classList.remove('show');
  hamburger.style.display = 'block';
  closeIcon.style.display = 'none';
});








const sliderTrack = document.querySelector('.slider-track');
const dots = document.querySelectorAll('.slider-dots .dot');
let currentSlide = 0;

function showSlide(index) {
  sliderTrack.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  currentSlide = index;
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => showSlide(i));
});

// Optional: Auto-slide every 5 seconds
// setInterval(() => {
//   let next = (currentSlide + 1) % dots.length;
//   showSlide(next);
// }, 5000);

// Initialize
// showSlide(0);