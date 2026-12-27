import { test, expect } from '@playwright/test';
for (const lang of ['zh-CN', 'en']) {
  test(
    'SC-N1 traverse catalog in ' + lang,
    async ({ page, isMobile }, info) => {
      test.setTimeout(150000);
      await page.goto('/' + lang + '/showcase/');
      const links = page.locator('.case-tile');
      const urls = await links.evaluateAll((items) =>
        items.map((a) => a.getAttribute('href')!),
      );
      expect(urls.length).toBeGreaterThan(1);
      await links.first().click();
      const nav = page.locator('[data-showcase-pager]');
      const prev = nav.locator('[rel=prev]'),
        next = nav.locator('[rel=next]');
      for (const [index, path] of urls.entries()) {
        await expect(page).toHaveURL((url) => url.pathname === path);
        await expect(nav).toBeVisible();
        await expect(prev).toHaveAccessibleName(
          lang === 'en' ? /Previous/ : /上一个/,
        );
        await expect(next).toHaveAccessibleName(
          lang === 'en' ? /Next/ : /下一个/,
        );
        if (index === 0) {
          await expect(prev).toHaveAttribute('aria-disabled', 'true');
          await page.keyboard.press('ArrowLeft');
          await expect(page).toHaveURL((url) => url.pathname === path);
        } else await expect(prev).toHaveAttribute('href', urls[index - 1]);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
        ).toBeLessThanOrEqual(1);
        if (index === 1) {
          await page.screenshot({
            path: info.outputPath(lang + '-' + info.project.name + '.png'),
            scale: 'css',
          });
          await prev.focus();
          await expect(prev).toBeFocused();
          await prev.press('Enter');
          await expect(page).toHaveURL(
            (url) => url.pathname === urls[index - 1],
          );
          await page.goBack({ waitUntil: 'domcontentloaded' });
          await expect(page).toHaveURL((url) => url.pathname === path);
        }
        if (index === urls.length - 1) {
          await expect(next).toHaveAttribute('aria-disabled', 'true');
          await page.keyboard.press('ArrowRight');
          await expect(page).toHaveURL((url) => url.pathname === path);
          await page.keyboard.press('ArrowLeft');
          await expect(page).toHaveURL(
            (url) => url.pathname === urls[index - 1],
          );
        } else {
          await expect(next).toHaveAttribute('href', urls[index + 1]);
          if (isMobile) await next.tap();
          else await page.keyboard.press('ArrowRight');
        }
      }
    },
  );
}
test('SC-N2 controls keep their own keys', async ({ page, isMobile }) => {
  test.setTimeout(90000);
  if (isMobile) await page.setViewportSize({ width: 320, height: 720 });
  for (const [id, selector] of [
    [7, '#graph'],
    [8, '#fx'],
    [4, 'video'],
    [2, '#case-feedback'],
  ] as const) {
    const path = '/en/showcase/case' + id + '/';
    await page.goto(path);
    const target = page.locator(selector).first();
    await target.focus();
    await expect(target).toBeFocused();
    await target.press('ArrowRight');
    await page.waitForTimeout(200);
    await expect(page).toHaveURL((url) => url.pathname === path);
    if (isMobile)
      expect(
        await page.evaluate(() => {
          const pager = document.querySelector('[data-showcase-pager]')!;
          return (
            pager.getBoundingClientRect().bottom <=
            document.querySelector('.cases')!.getBoundingClientRect().top + 1
          );
        }),
      ).toBe(true);
  }
});
test('SC-N3 native navigation without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/zh-CN/showcase/');
  const links = await page
    .locator('.case-tile')
    .evaluateAll((items) => items.map((a) => a.getAttribute('href')!));
  await page.locator('.case-tile').first().click();
  await page.locator('[data-showcase-pager] [rel=next]').click();
  await expect(page).toHaveURL((url) => url.pathname === links[1]);
  await context.close();
});
