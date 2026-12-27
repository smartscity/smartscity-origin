(() => {
  const pager = document.querySelector('[data-showcase-pager]');
  if (!pager) return;
  // Reserve plain page arrows before global demo shortcuts. Focused widgets,
  // including shadow DOM controls, retain their own keyboard handling.
  window.addEventListener(
    'keydown',
    (event) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      const direction =
        event.key === 'ArrowLeft'
          ? 'prev'
          : event.key === 'ArrowRight'
            ? 'next'
            : null;
      if (
        !direction ||
        document.fullscreenElement ||
        document.querySelector('dialog[open], .zoomed') ||
        !window.getSelection()?.isCollapsed
      )
        return;
      const target = event.composedPath()[0];
      if (
        target !== document.body &&
        target !== document.documentElement &&
        !pager.contains(target)
      )
        return;
      if (target.isContentEditable) return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat)
        pager.querySelector('a[rel="' + direction + '"][href]')?.click();
    },
    true,
  );
})();
