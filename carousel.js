const track = document.getElementById('carouselTrack');
const images = Array.from(track.getElementsByTagName('img'));
let currentIndex = 0;

function updateCarousel() {
  const total = images.length;
  const prev = (currentIndex - 1 + total) % total;
  const next = (currentIndex + 1) % total;

  images.forEach((img, i) => {
    img.classList.remove('center', 'side');
    img.style.display = 'none';
  });

  images[prev].classList.add('side');
  images[prev].style.display = 'block';

  images[currentIndex].classList.add('center');
  images[currentIndex].style.display = 'block';

  images[next].classList.add('side');
  images[next].style.display = 'block';
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel();
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
}

function openFullscreen(img) {
  if (img.requestFullscreen) {
    img.requestFullscreen();
  } else if (img.webkitRequestFullscreen) {
    img.webkitRequestFullscreen();
  } else if (img.msRequestFullscreen) {
    img.msRequestFullscreen();
  }
}

images.forEach((img, i) => {
  img.addEventListener('click', () => {
    if (i === currentIndex) {
      openFullscreen(img);
    }
  });
});

document.getElementById('prevArrow').addEventListener('click', prevSlide);
document.getElementById('nextArrow').addEventListener('click', nextSlide);

updateCarousel();
