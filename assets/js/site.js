(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!navToggle || !nav) return;

  const closeNav = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  navToggle.addEventListener('click', () => {
    const willOpen = navToggle.getAttribute('aria-expanded') !== 'true';
    navToggle.setAttribute('aria-expanded', String(willOpen));
    nav.classList.toggle('is-open', willOpen);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-inner')) closeNav();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });
})();

(() => {
  const triggers = document.querySelectorAll('[data-lightbox-src]');
  if (!triggers.length || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Screenshot preview');
  dialog.innerHTML = `
    <div class="lightbox__frame">
      <button class="lightbox__close" type="button" aria-label="Close screenshot preview">Close</button>
      <img class="lightbox__image" alt="">
      <p class="lightbox__caption"></p>
    </div>`;
  document.body.append(dialog);

  const image = dialog.querySelector('.lightbox__image');
  const caption = dialog.querySelector('.lightbox__caption');
  const closeButton = dialog.querySelector('.lightbox__close');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeTrigger = null;
  let isClosing = false;

  const geometry = (from, to) => ({
    x: from.left + from.width / 2 - (to.left + to.width / 2),
    y: from.top + from.height / 2 - (to.top + to.height / 2),
    scaleX: from.width / to.width,
    scaleY: from.height / to.height,
  });

  const closeLightbox = async () => {
    if (!dialog.open || isClosing) return;
    isClosing = true;
    dialog.classList.remove('is-open');
    dialog.classList.add('is-closing');

    if (!reducedMotion.matches && activeTrigger) {
      const end = geometry(activeTrigger.getBoundingClientRect(), image.getBoundingClientRect());
      const animation = image.animate([
        { transform: 'translate(0, 0) scale(1, 1)', opacity: 1 },
        { transform: `translate(${end.x}px, ${end.y}px) scale(${end.scaleX}, ${end.scaleY})`, opacity: .35 },
      ], { duration: 280, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
      await animation.finished.catch(() => {});
    } else {
      await new Promise((resolve) => setTimeout(resolve, 180));
    }
    dialog.close();
  };

  triggers.forEach((trigger) => trigger.addEventListener('click', async () => {
    activeTrigger = trigger;
    image.src = trigger.dataset.lightboxSrc;
    image.alt = trigger.dataset.lightboxCaption || 'Screenshot';
    caption.textContent = trigger.dataset.lightboxCaption || '';
    document.body.classList.add('has-lightbox');
    dialog.showModal();
    await image.decode().catch(() => {});
    requestAnimationFrame(() => dialog.classList.add('is-open'));

    if (!reducedMotion.matches) {
      const start = geometry(trigger.getBoundingClientRect(), image.getBoundingClientRect());
      image.animate([
        { transform: `translate(${start.x}px, ${start.y}px) scale(${start.scaleX}, ${start.scaleY})`, opacity: .35 },
        { transform: 'translate(0, 0) scale(1, 1)', opacity: 1 },
      ], { duration: 440, easing: 'cubic-bezier(.16, 1, .3, 1)' });
    }
  }));

  closeButton.addEventListener('click', closeLightbox);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeLightbox();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('has-lightbox');
    dialog.classList.remove('is-open', 'is-closing');
    image.removeAttribute('src');
    activeTrigger = null;
    isClosing = false;
  });
})();
