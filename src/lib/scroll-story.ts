/** Visual-only scroll projection; content and review state remain independent. */
export function mountScrollStory() {
  const root = document.querySelector<HTMLElement>('[data-scroll-story]');
  if (!root) return;
  const media = matchMedia(
    '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
  );
  const steps = Array.from(
    root.querySelectorAll<HTMLElement>('[data-story-step]'),
  );
  let frame = 0;
  const paint = () => {
    frame = 0;
    if (!media.matches || document.hidden) return;
    const center = innerHeight * 0.52;
    const positions = steps.map((el) => el.getBoundingClientRect());
    const first = positions[0];
    const last = positions[2];
    if (first.top > innerHeight || last.bottom < 0) return;
    const progress = Math.max(
      0,
      Math.min(2, (center - first.top - first.height / 2) / first.height),
    );
    // Continuous interpolation gives each object its own depth and travel speed.
    root.style.setProperty('--story-progress', String(progress));
    const active = Math.min(2, Math.max(0, Math.round(progress)));
    root.dataset.scene = String(active);
    root.querySelector<HTMLElement>('[data-story-count]')!.textContent =
      `0${active + 1}`;
    root.style.setProperty(
      '--research',
      String(Math.max(0, 1 - Math.abs(progress - 1))),
    );
    root.style.setProperty('--video', String(Math.max(0, progress - 1)));
  };
  const schedule = () => {
    if (!frame && media.matches) frame = requestAnimationFrame(paint);
  };
  const sync = () => {
    root.classList.toggle('story-enhanced', media.matches);
    schedule();
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  media.addEventListener('change', sync);
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    frame = 0;
  });
  window.addEventListener('pageshow', sync);
  // Native details may change section height; recalculate after its layout settles.
  root.addEventListener('toggle', schedule, true);
  sync();
}
