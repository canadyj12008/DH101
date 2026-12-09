(() => {
  const track = document.querySelector('.nav-track');
  const previous = document.querySelector('.nav-arrow--previous');
  const next = document.querySelector('.nav-arrow--next');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateArrows() {
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
    ));
  }

  function scrollGallery(direction) {
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: motion.matches ? 'instant' : 'smooth'
    });
  }

  previous.hidden = false;
  next.hidden = false;
  previous.addEventListener('click', () => {
    if (previous.getAttribute('aria-disabled') === 'false') scrollGallery(-1);
  });
  next.addEventListener('click', () => {
    if (next.getAttribute('aria-disabled') === 'false') scrollGallery(1);
  });
  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);

  track.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const selector = event.key === 'ArrowLeft' ? 'previousElementSibling' : 'nextElementSibling';
    event.preventDefault();
    event.target[selector]?.focus();
  });

  const current = track.querySelector('[aria-current="page"]');
  const trackBounds = track.getBoundingClientRect();
  const currentBounds = current.getBoundingClientRect();
  if (currentBounds.right > trackBounds.right) {
    track.scrollLeft += currentBounds.left - trackBounds.left -
      (track.clientWidth - currentBounds.width) / 2;
  }
  updateArrows();

  const preview = track.querySelector('video');
  const previewCard = preview.closest('.nav-card');
  function playPreview() {
    if (motion.matches) return;
    preview.currentTime = 0;
    preview.play().catch(() => {});
  }

  function pausePreview() {
    preview.pause();
  }

  previewCard.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') playPreview();
  });
  previewCard.addEventListener('pointerleave', pausePreview);
  previewCard.addEventListener('focus', playPreview);
  previewCard.addEventListener('blur', pausePreview);
  motion.addEventListener('change', pausePreview);
})();

