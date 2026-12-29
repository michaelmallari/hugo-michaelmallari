/*
 * Lazy loading for post card images (.post-thumb). The card's inline
 * background-image is held back by CSS until it is near the screen and has
 * downloaded; a Material circular progress indicator shows meanwhile.
 */
(() => {
  'use strict';

  const thumbs = document.querySelectorAll<HTMLElement>('.posts-list .post-thumb');

  function load(thumb: HTMLElement): void {
    const done = (): void => {
      thumb.classList.add('lazy-loaded');
      thumb.querySelector('md-circular-progress')?.remove();
    };
    const url = thumb.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
    if (!url) return done();
    const image = new Image();
    image.onload = image.onerror = done;
    image.src = url;
  }

  if (!('IntersectionObserver' in window)) {
    thumbs.forEach(load);
    return;
  }
  // Start a little before the card scrolls into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      load(entry.target as HTMLElement);
    });
  }, { rootMargin: '200px' });
  thumbs.forEach((thumb) => observer.observe(thumb));
})();
