(function () {
  let currentIndex = 0;
  const images = document.querySelectorAll('.gallery img');
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const closeBtn = document.querySelector('.modal .close');
  const leftBtn = document.querySelector('.modal .nav.left');
  const rightBtn = document.querySelector('.modal .nav.right');

  function openModal(index) {
    currentIndex = index;
    modalImg.src = images[index].src;
    modal.classList.add('show');
  }

  function closeModal() {
    modal.classList.remove('show');
  }

  function changeImage(direction) {
    currentIndex = (currentIndex + direction + images.length) % images.length;
    modalImg.src = images[currentIndex].src;
  }

  images.forEach((img, index) => {
    img.addEventListener('click', () => openModal(index));
  });

  closeBtn.addEventListener('click', closeModal);
  leftBtn.addEventListener('click', () => changeImage(-1));
  rightBtn.addEventListener('click', () => changeImage(1));

  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  // Phone carousel arrows: scroll one image at a time
  const strip = document.getElementById('utopiaGallery');
  function scrollStrip(dir) {
    const step = images[0] ? images[0].getBoundingClientRect().width + 12 : strip.clientWidth;
    strip.scrollBy({ left: dir * step, behavior: 'smooth' });
  }
  document.getElementById('galleryPrev').addEventListener('click', () => scrollStrip(-1));
  document.getElementById('galleryNext').addEventListener('click', () => scrollStrip(1));

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') changeImage(-1);
    if (e.key === 'ArrowRight') changeImage(1);
  });
})();
