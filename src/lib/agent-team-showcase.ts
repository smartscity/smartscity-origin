/** Document-scoped enhancement; all content exists before this adapter starts. */
export function enhanceShowcase() {
  const root = document.querySelector<HTMLElement>('[data-showcase]');
  if (!root) return;
  const toggle = root.querySelector<HTMLButtonElement>('[data-seller-toggle]')!;
  const notes = root.querySelectorAll<HTMLElement>('[data-seller-note]');
  const languageLinks = document.querySelectorAll<HTMLAnchorElement>(
    '.language-switch, .footer-links a[lang]',
  );
  let refreshMotion: (() => void) | undefined;
  const syncSeller = () => {
    const enabled =
      new URL(window.location.href).searchParams.get('seller') === 'true';
    toggle.setAttribute('aria-pressed', String(enabled));
    notes.forEach((note) => {
      note.hidden = !enabled;
    });
    languageLinks.forEach((link) => {
      const url = new URL(link.href);
      if (enabled) url.searchParams.set('seller', 'true');
      else url.searchParams.delete('seller');
      link.href = url.href;
    });
    refreshMotion?.();
  };
  root.addEventListener('change', (event) => {
    if ((event.target as HTMLElement).matches('[data-employee-choice]'))
      refreshMotion?.();
  });
  root.addEventListener(
    'toggle',
    (event) => {
      if ((event.target as HTMLElement).matches('.tree-skill'))
        refreshMotion?.();
    },
    true,
  );
  toggle.hidden = false;
  syncSeller();
  toggle.addEventListener('click', () => {
    const url = new URL(window.location.href);
    if (toggle.getAttribute('aria-pressed') === 'true')
      url.searchParams.delete('seller');
    else url.searchParams.set('seller', 'true');
    window.history.replaceState(null, '', url);
    syncSeller();
  });
  window.addEventListener('popstate', syncSeller);
  const links = root.querySelectorAll<HTMLAnchorElement>('[data-chapter-link]');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((link) => {
          if (link.dataset.chapterLink === entry.target.id)
            link.setAttribute('aria-current', 'step');
          else link.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
  );
  root
    .querySelectorAll('[data-chapter]')
    .forEach((section) => observer.observe(section));
  const media = window.matchMedia(
    '(min-width: 1000px) and (prefers-reduced-motion: no-preference)',
  );
  let cleanup: (() => void) | undefined;
  let cancelPendingMotion: (() => void) | undefined;
  let generation = 0;
  const hero = root.querySelector<HTMLElement>('.at-hero')!;
  const configureMotion = () => {
    const current = ++generation;
    cancelPendingMotion?.();
    cancelPendingMotion = undefined;
    cleanup?.();
    cleanup = undefined;
    refreshMotion = undefined;
    hero.classList.remove('is-animated', 'awaiting-motion');
    if (!media.matches) return;
    hero.classList.add('is-animated', 'awaiting-motion');
    const startMotion = async () => {
      window.removeEventListener('scroll', startMotion);
      cancelPendingMotion = undefined;
      try {
        const { animateShowcase } = await import('./agent-team-motion');
        if (current !== generation || !media.matches) return;
        const animation = animateShowcase(root);
        cleanup = animation.dispose;
        refreshMotion = animation.refresh;
        hero.classList.remove('awaiting-motion');
      } catch {
        if (current === generation)
          hero.classList.remove('is-animated', 'awaiting-motion');
        // A failed optional chunk leaves the entire static presentation readable.
      }
    };
    if (window.scrollY > 0) void startMotion();
    else {
      window.addEventListener('scroll', startMotion, {
        once: true,
        passive: true,
      });
      cancelPendingMotion = () =>
        window.removeEventListener('scroll', startMotion);
    }
  };
  media.addEventListener('change', configureMotion);
  void configureMotion();
  window.addEventListener('pagehide', () => {
    ++generation;
    cancelPendingMotion?.();
    cancelPendingMotion = undefined;
    cleanup?.();
    hero.classList.remove('is-animated', 'awaiting-motion');
    cleanup = undefined;
    refreshMotion = undefined;
    observer.disconnect();
    media.removeEventListener('change', configureMotion);
    window.removeEventListener('popstate', syncSeller);
  });
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    root
      .querySelectorAll('[data-chapter]')
      .forEach((section) => observer.observe(section));
    media.addEventListener('change', configureMotion);
    window.addEventListener('popstate', syncSeller);
    syncSeller();
    void configureMotion();
  });
}
