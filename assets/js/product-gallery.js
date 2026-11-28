(() => {
  const gallery = document.querySelector('[data-product-gallery]');
  if (!gallery) return;

  const stage = gallery.querySelector('.gallery-stage');
  const mainImage = gallery.querySelector('[data-gallery-main]');
  const count = gallery.querySelector('[data-gallery-count]');
  const thumbs = [...gallery.querySelectorAll('[data-gallery-src]')];
  let current = 0;
  let touchStartX = 0;

  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    const thumb = thumbs[current];
    stage.classList.add('changing');
    mainImage.src = thumb.dataset.gallerySrc;
    mainImage.alt = thumb.dataset.galleryAlt;
    count.textContent = `${current + 1} / ${thumbs.length}`;
    thumbs.forEach((item, itemIndex) => {
      const active = itemIndex === current;
      item.classList.toggle('active', active);
      item.setAttribute('aria-current', active ? 'true' : 'false');
    });
    window.setTimeout(() => stage.classList.remove('changing'), 180);
  }

  gallery.querySelector('[data-gallery-prev]').addEventListener('click', () => show(current - 1));
  gallery.querySelector('[data-gallery-next]').addEventListener('click', () => show(current + 1));
  thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => show(index)));
  stage.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive:true });
  stage.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) show(current + (distance < 0 ? 1 : -1));
  }, { passive:true });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
