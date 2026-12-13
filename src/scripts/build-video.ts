export function mountBuildVideo(): void {
  const box = document.querySelector<HTMLElement>('[data-build-video]');
  const video = box?.querySelector('video');
  const button = box?.querySelector<HTMLButtonElement>('.loop-pause');
  if (!box || !video || !button) return;
  const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 639px)').matches;
  if (still) {
    video.preload = 'metadata';
    return;
  }
  video.controls = false;
  button.hidden = false;
  const show = () => {
    const playing = !video.paused;
    button.setAttribute('aria-label', (playing ? button.dataset.pause : button.dataset.play) ?? '');
    box.toggleAttribute('data-paused', !playing);
  };
  video.addEventListener('play', show);
  video.addEventListener('pause', show);
  button.addEventListener('click', () => {
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  });
  show();
  const start = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      start.disconnect();
      video.preload = 'auto';
      void video.play().catch(() => {
        video.controls = true;
        button.hidden = true;
      });
    },
    { rootMargin: '100% 0px' },
  );
  start.observe(box);
}
