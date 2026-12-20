/** One document-scoped demo owns selection, version and approval. No external writes. */
export function enhanceCase() {
  const root = document.querySelector<HTMLElement>('[data-case-demo]');
  if (!root) return;
  const get = <T extends HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const panels = Array.from(
    root.querySelectorAll<HTMLElement>('[data-preview]'),
  );
  const tabs = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-platform]'),
  );
  const box = get<HTMLElement>('[data-review]');
  const check = get<HTMLInputElement>('[data-confirm]');
  const feedback = get<HTMLTextAreaElement>('#case-feedback');
  const approve = get<HTMLButtonElement>('[data-approve]');
  const reject = get<HTMLButtonElement>('[data-reject]');
  const revise = get<HTMLButtonElement>('[data-revise]');
  const publish = get<HTMLButtonElement>('[data-publish]');
  let selected = 0;
  let version = 1;
  let state: 'pending' | 'approved' | 'rejected' | 'published' = 'pending';
  const status = (key: string) => {
    get('[data-status]').textContent = box.dataset[key] ?? key;
  };
  const render = () => {
    panels.forEach((p, i) => {
      p.hidden = i !== selected;
    });
    tabs.forEach((t, i) =>
      t.setAttribute('aria-pressed', String(i === selected)),
    );
    get('[data-review-platform]').textContent =
      `${tabs[selected].firstChild?.textContent} / V${version}`;
    approve.disabled = !check.checked || state !== 'pending';
    publish.disabled = state !== 'approved';
    revise.hidden = state !== 'rejected';
    check.disabled = state === 'rejected' || state === 'published';
  };
  get('[data-platform-buttons]').hidden = false;
  const download = get<HTMLButtonElement>('[data-download]');
  download.hidden = false;
  feedback.disabled = false;
  reject.disabled = false;
  tabs.forEach((tab, index) =>
    tab.addEventListener('click', () => {
      if (selected === index) return;
      selected = index;
      root.dispatchEvent(
        new CustomEvent('case-platform-change', { detail: index }),
      );
      version = 1;
      state = 'pending';
      check.checked = false;
      feedback.value = '';
      panels.forEach((p) => {
        (p.querySelector('[data-revision-note]') as HTMLElement).hidden = true;
      });
      status('pending');
      render();
    }),
  );
  check.addEventListener('change', () => {
    if (state === 'approved') {
      state = 'pending';
      status('pending');
    }
    render();
  });
  feedback.addEventListener('input', () => {
    if (state === 'approved' || state === 'published') {
      state = 'pending';
      check.checked = false;
      status('pending');
      render();
    }
  });
  approve.addEventListener('click', () => {
    if (!check.checked || state !== 'pending') return;
    state = 'approved';
    status('approved');
    render();
  });
  reject.addEventListener('click', () => {
    if (!feedback.value.trim()) {
      status('required');
      feedback.focus();
      return;
    }
    state = 'rejected';
    check.checked = false;
    status('rejected');
    render();
  });
  revise.addEventListener('click', () => {
    if (state !== 'rejected') return;
    // The revision is explicitly an illustrative edit note, not a claimed AI rewrite.
    const note = panels[selected].querySelector<HTMLElement>(
      '[data-revision-note]',
    )!;
    note.textContent = `${box.dataset.prefix}${feedback.value.trim()}`;
    note.hidden = false;
    version += 1;
    state = 'pending';
    check.checked = false;
    status('revised');
    render();
  });
  publish.addEventListener('click', () => {
    if (state !== 'approved') return;
    state = 'published';
    status('published');
    render();
  });
  root.addEventListener('case-media-change', () => {
    state = 'pending';
    check.checked = false;
    version += 1;
    status('pending');
    render();
  });
  download.addEventListener('click', () => {
    const text = `${get('[data-review-platform]').textContent}\n\n${panels[selected].querySelector('.case-script')!.textContent}\n\n${box.dataset.pending}`;
    const url = URL.createObjectURL(
      new Blob([text], { type: 'text/plain;charset=utf-8' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = `storyboard-${selected + 1}-v${version}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  render();
}
