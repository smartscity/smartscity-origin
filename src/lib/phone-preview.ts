type MediaCopy = {
  title: string;
  hook: string;
  tags: string;
  caption: string;
  user: string;
  audio: string;
  cta: string;
  scenes: string[];
};
/** Actual local MP4 playback; social interactions remain local simulations. */
export function mountPhonePreviews() {
  const page = document.querySelector<HTMLElement>('[data-case-demo]');
  const language = document.querySelector<HTMLElement>('[data-video-language]');
  if (!page || !language) return;
  const copy = JSON.parse(language.dataset.copy!) as Record<string, MediaCopy>;
  const videos = Array.from(
    page.querySelectorAll<HTMLVideoElement>('[data-phone-video]'),
  );
  const stamp = (time: number) =>
    `${String(Math.floor(time / 60)).padStart(2, '0')}:${String(Math.floor(time % 60)).padStart(2, '0')}`;
  page.querySelectorAll<HTMLElement>('[data-phone]').forEach((root) => {
    const find = <T extends HTMLElement>(s: string) =>
      root.querySelector<T>(s)!;
    const video = find<HTMLVideoElement>('[data-phone-video]');
    const play = find<HTMLButtonElement>('[data-phone-play]');
    const sound = find<HTMLButtonElement>('[data-phone-sound]');
    const sheet = find<HTMLElement>('[data-phone-sheet]');
    const render = () => {
      const playing = !video.paused && !video.ended;
      root.dataset.playing = String(playing);
      play.setAttribute(
        'aria-label',
        playing ? root.dataset.pause! : root.dataset.play!,
      );
      find('[data-play-icon]').hidden = playing;
      find('[data-pause-icon]').hidden = !playing;
      find('[data-phone-time]').textContent =
        `${stamp(video.currentTime)} / ${Number.isFinite(video.duration) ? stamp(video.duration) : '--:--'}`;
      const value = Number.isFinite(video.duration)
        ? (video.currentTime / video.duration) * 100
        : 0;
      const progress = find('[data-phone-progress]');
      progress.setAttribute('aria-valuenow', String(Math.round(value)));
      progress.style.setProperty('--played', `${value}%`);
      sound.setAttribute(
        'aria-label',
        video.muted ? sound.dataset.unmute! : sound.dataset.mute!,
      );
      sound.setAttribute('aria-pressed', String(!video.muted));
      sound.textContent = video.muted ? '♪̸' : '♫';
    };
    const pause = () => video.pause();
    root
      .querySelectorAll<HTMLButtonElement>('button')
      .forEach((b) => (b.disabled = false));
    play.addEventListener('click', async () => {
      if (!video.paused) {
        pause();
        return;
      }
      videos.forEach((other) => {
        if (other !== video) other.pause();
      });
      find('[data-phone-error]').hidden = true;
      try {
        await video.play();
      } catch {
        find('[data-phone-error]').hidden = false;
      }
    });
    sound.addEventListener('click', () => {
      video.muted = !video.muted;
      render();
    });
    [
      'play',
      'pause',
      'ended',
      'timeupdate',
      'loadedmetadata',
      'volumechange',
      'emptied',
    ].forEach((event) => video.addEventListener(event, render));
    video.addEventListener('error', () => {
      find('[data-phone-error]').hidden = false;
    });
    root
      .querySelectorAll<HTMLButtonElement>('[data-phone-toggle]')
      .forEach((button) =>
        button.addEventListener('click', () => {
          const pressed = button.getAttribute('aria-pressed') !== 'true';
          button.setAttribute('aria-pressed', String(pressed));
          const plus = button.querySelector('i');
          if (plus) plus.textContent = pressed ? '✓' : '+';
        }),
      );
    let opener: HTMLButtonElement | undefined;
    const close = () => {
      sheet.hidden = true;
      opener?.focus();
    };
    root
      .querySelectorAll<HTMLButtonElement>('[data-phone-panel]')
      .forEach((button) =>
        button.addEventListener('click', () => {
          pause();
          opener = button;
          sheet.hidden = false;
          find('[data-sheet-comments]').hidden =
            button.dataset.phonePanel !== 'comments';
          find('[data-sheet-share]').hidden =
            button.dataset.phonePanel !== 'share';
          sheet.setAttribute('aria-label', button.getAttribute('aria-label')!);
          find<HTMLButtonElement>('[data-phone-close]').focus();
        }),
      );
    find('[data-phone-close]').addEventListener('click', close);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sheet.hidden) close();
    });
    new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) pause();
    }).observe(root);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
    });
    window.addEventListener('pagehide', pause);
    render();
  });
  let current = '';
  const select = (lang: string, notify = true) => {
    if (lang === current) return;
    current = lang;
    const text = copy[lang];
    videos.forEach((video) => {
      video.pause();
      video.src = `/videos/showcase/${lang}.mp4`;
      video.poster = `/videos/showcase/${lang}-poster.jpg`;
      const track = video.querySelector('track')!;
      track.src = `/videos/showcase/${lang}.vtt`;
      track.srclang = lang === 'zh' ? 'zh-CN' : 'en';
      track.label = lang === 'zh' ? '中文' : 'English';
      video.load();
    });
    language
      .querySelectorAll<HTMLElement>('[data-video-lang]')
      .forEach((button) =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.videoLang === lang),
        ),
      );
    language.querySelector<HTMLAnchorElement>('[data-video-download]')!.href =
      `/videos/showcase/${lang}.mp4`;
    page.querySelectorAll<HTMLElement>('[data-preview]').forEach((panel) => {
      const set = (selector: string, value: string) => {
        const el = panel.querySelector<HTMLElement>(selector);
        if (el) {
          el.textContent = value;
          el.lang = lang === 'zh' ? 'zh-CN' : 'en';
        }
      };
      set('[data-media-title]', text.title);
      set('[data-hook]', text.hook);
      set('[data-media-tags]', text.tags);
      set('[data-media-cta]', text.cta);
      set('[data-phone-user]', text.user);
      set('[data-phone-caption]', text.caption);
      set('[data-phone-tags]', text.tags);
      set('[data-phone-audio]', `♫ ${text.audio}`);
      panel.querySelectorAll('[data-media-scenes] li').forEach((el, i) => {
        el.textContent = text.scenes[i];
      });
    });
    if (notify) page.dispatchEvent(new Event('case-media-change'));
  };
  language.hidden = false;
  language
    .querySelectorAll<HTMLButtonElement>('[data-video-lang]')
    .forEach((button) =>
      button.addEventListener('click', () => select(button.dataset.videoLang!)),
    );
  page.addEventListener('case-platform-change', (event) => {
    videos.forEach((video) => video.pause());
    select((event as CustomEvent<number>).detail === 2 ? 'en' : 'zh');
  });
  select('zh', false);
}
