import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
// Full-page accessibility scans, screenshots and voiced playback need a bounded longer test budget.
test.setTimeout(60000);
for (const lang of ['en', 'zh-CN']) {
  test(`showcase review flow ${lang}`, async ({ page }, info) => {
    await page.goto(`/${lang}/showcase/case2/`);
    await expect(page.locator('[data-publish]')).toBeDisabled();
    await page.locator('[data-confirm]').check();
    await page.locator('[data-approve]').click();
    await expect(page.locator('[data-publish]')).toBeEnabled();
    await page.locator('[data-platform="2"]').click();
    await expect(page.locator('[data-publish]')).toBeDisabled();
    await expect(page.locator('[data-preview="2"]')).toBeVisible();
    await page
      .locator('#case-feedback')
      .fill('Explain the project differences.');
    await page.locator('[data-reject]').click();
    await expect(page.locator('[data-confirm]')).toBeDisabled();
    await page.locator('[data-revise]').click();
    await expect(page.locator('[data-review-platform]')).toContainText('V2');
    await expect(page.locator('[data-publish]')).toBeDisabled();
    await page.locator('[data-confirm]').check();
    await page.locator('[data-approve]').click();
    await page.locator('[data-publish]').click();
    await expect(page.locator('[data-publish]')).toBeDisabled();
    const download = page.waitForEvent('download');
    await page.locator('[data-download]').click();
    expect((await download).suggestedFilename()).toBe('storyboard-3-v2.txt');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    await page.screenshot({
      path: info.outputPath(`showcase-${lang}.png`),
      fullPage: true,
    });
  });
}
test('catalog, routes and readable no-JavaScript content', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/showcase/');
  await page.locator('.case-tile[href="/en/showcase/case1/"]').click();
  await expect(page.locator('h1')).toContainText('Less assembling');
  await page.goto('/en/showcase/case2/');
  await expect(page.locator('[data-preview]')).toHaveCount(3);
  for (const p of await page.locator('[data-preview]').all())
    await expect(p).toBeVisible();
  await expect(page.locator('[data-publish]')).toBeDisabled();
  await context.close();
});

test('scroll story projects depth and respects reduced motion', async ({
  page,
}, info) => {
  await page.goto('/zh-CN/showcase/case2/');
  const story = page.locator('[data-scroll-story]');
  if (info.project.name === 'desktop') {
    await expect(story).toHaveClass(/story-enhanced/);
    const scrollToStep = async (index: number) => {
      await page.locator(`[data-story-step="${index}"]`).evaluate((el) => {
        window.scrollTo({
          top:
            window.scrollY +
            el.getBoundingClientRect().top +
            el.getBoundingClientRect().height / 2 -
            window.innerHeight * 0.52,
          behavior: 'instant',
        });
      });
      await expect(story).toHaveAttribute('data-scene', String(index));
    };
    await scrollToStep(0);
    const before = await page
      .locator('.story-source')
      .evaluate((el) => getComputedStyle(el).transform);
    await page.screenshot({ path: info.outputPath('parallax-01.png') });
    await scrollToStep(1);
    expect(
      await page
        .locator('.story-source')
        .evaluate((el) => getComputedStyle(el).transform),
    ).not.toBe(before);
    await page.screenshot({ path: info.outputPath('parallax-02.png') });
    await scrollToStep(2);
    await page.screenshot({ path: info.outputPath('parallax-03.png') });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(story).not.toHaveClass(/story-enhanced/);
    await expect(page.locator('.story-sticky')).toBeHidden();
  } else {
    await expect(story).not.toHaveClass(/story-enhanced/);
    await expect(page.locator('.story-step')).toHaveCount(3);
  }
});

test('phone playback, social controls and contained parallax at review width', async ({
  page,
}, info) => {
  if (info.project.name === 'desktop')
    await page.setViewportSize({ width: 905, height: 903 });
  await page.goto('/zh-CN/showcase/case2/#create');
  const phone = page.locator('[data-phone]').first();
  await expect(phone).toContainText('#印尼 #APEC');
  await phone.locator('[data-phone-play]').click();
  await expect(phone).toHaveAttribute('data-playing', 'true');
  await expect
    .poll(() =>
      phone.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime),
    )
    .toBeGreaterThan(1);
  await phone.locator('[data-phone-play]').click();
  await expect(phone).toHaveAttribute('data-playing', 'false');
  await phone.getByRole('button', { name: /^点赞 / }).click();
  await expect(phone.getByRole('button', { name: /^点赞 / })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await phone.getByRole('button', { name: /^收藏 / }).click();
  await expect(phone.getByRole('button', { name: /^收藏 / })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await phone.getByRole('button', { name: /^评论 / }).click();
  await expect(phone.locator('[data-sheet-comments]')).toBeVisible();
  await phone.getByRole('button', { name: '关闭', exact: true }).click();
  await phone.getByRole('button', { name: /^分享 / }).click();
  await expect(phone.locator('[data-sheet-share]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(phone.locator('[data-phone-sheet]')).toBeHidden();
  await page.locator('#create').evaluate((el) =>
    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top - 125,
      behavior: 'instant',
    }),
  );
  if (info.project.name === 'desktop')
    expect(
      await page
        .locator('.story-sticky')
        .evaluate(
          (el) =>
            el.getBoundingClientRect().bottom <=
            el.closest('.scroll-story')!.getBoundingClientRect().bottom + 1,
        ),
    ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: info.outputPath('phone-preview.png'),
    fullPage: false,
  });
  await phone.screenshot({ path: info.outputPath('phone-detail.png') });
});

test('Chinese and English MP4 switch changes audio, captions and approval', async ({
  page,
}) => {
  await page.goto('/zh-CN/showcase/case2/#create');
  const phone = page.locator('[data-phone]').first();
  const video = phone.locator('video');
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState))
    .toBeGreaterThan(0);
  expect(
    await video.evaluate((v: HTMLVideoElement) => v.duration),
  ).toBeGreaterThan(20);
  await phone.locator('[data-phone-play]').click();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(1);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
  await phone.locator('[data-phone-sound]').click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
  await phone.locator('[data-phone-sound]').click();
  await page.locator('[data-confirm]').check();
  await page.locator('[data-approve]').click();
  await page.getByRole('button', { name: 'English', exact: true }).click();
  await expect(video).toHaveAttribute('src', '/videos/showcase/en.mp4');
  await expect(page.locator('[data-hook]').first()).toContainText(
    'Two claims about Indonesian mining',
  );
  await expect(page.locator('[data-publish]')).toBeDisabled();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await phone.locator('[data-phone-play]').click();
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(1);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
  await page.getByRole('button', { name: '中文', exact: true }).click();
  await expect(video).toHaveAttribute('src', '/videos/showcase/zh.mp4');
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

for (const lang of ['en', 'zh-CN']) {
  test(`showcase navigation and supplied videos ${lang}`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(`/${lang}/about/`);
    const nav = page.locator(isMobile ? '#mobile-nav' : '.desktop-nav');
    if (isMobile) {
      await page.locator('.mobile-menu > summary').tap();
      await nav.locator('.mobile-showcase').tap();
      await expect(page).toHaveURL(new RegExp(`/${lang}/showcase/$`));
      await page.locator('.mobile-menu > summary').tap();
    }
    const group = nav
      .locator('.nav-group')
      .filter({ has: page.locator(`a[href="/${lang}/showcase/case4/"]`) });
    const summary = group.locator('summary');
    if (isMobile) {
      await summary.tap();
      // Touch browsers can blur a focused summary without focusing the next target.
      await summary.evaluate((el) => {
        (el as HTMLElement).focus();
        (el as HTMLElement).blur();
      });
    } else {
      await summary.focus();
      await page.keyboard.press('Enter');
    }
    const catalog = group.locator(`a[href="/${lang}/showcase/"]`);
    await expect(catalog).toBeVisible();
    if (isMobile) await catalog.tap();
    else await catalog.click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/showcase/$`));
    await expect(page.locator('.case-tile')).toHaveCount(5);
    for (const [caseId, count] of [
      [4, 2],
      [5, 1],
    ]) {
      const card = page.locator(
        `.case-tile[href="/${lang}/showcase/case${caseId}/"]`,
      );
      if (isMobile) await card.tap();
      else await card.click();
      await expect(page).toHaveURL(
        new RegExp(`/${lang}/showcase/case${caseId}/$`),
      );
      await expect(page.locator('video')).toHaveCount(count);
      for (const video of await page.locator('video').all()) {
        await expect(video).toHaveAttribute('controls', '');
        await expect(video).toHaveAttribute('playsinline', '');
        await expect
          .poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState), {
            timeout: 15000,
          })
          .toBeGreaterThanOrEqual(1);
        await video.scrollIntoViewIfNeeded();
        await video.evaluate((el: HTMLVideoElement) => el.play());
        await expect
          .poll(
            () => video.evaluate((el: HTMLVideoElement) => el.currentTime),
            { timeout: 15000 },
          )
          .toBeGreaterThan(0.3);
        await video.evaluate((el: HTMLVideoElement) => {
          el.pause();
          el.currentTime = el.duration / 2;
        });
        await expect
          .poll(
            () =>
              video.evaluate(
                (el: HTMLVideoElement) =>
                  !el.seeking && el.currentTime > 10 && !el.error,
              ),
            { timeout: 15000 },
          )
          .toBe(true);
        if (caseId === 5) {
          await video.evaluate((el: HTMLVideoElement) => {
            el.textTracks[0].mode = 'hidden';
          });
          await expect
            .poll(() =>
              video.evaluate(
                (el: HTMLVideoElement) => el.textTracks[0].cues?.length,
              ),
            )
            .toBe(23);
        }
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await page.goto(`/${lang}/showcase/`);
    }
  });
}
