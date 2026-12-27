import { test, expect } from '@playwright/test';
for (const id of [7, 8]) {
  test(
    'SC78-T' + id + ' theme switch preserves paused workflow',
    async ({ page, isMobile }, info) => {
      const lang = isMobile ? 'zh-CN' : 'en';
      await page.goto('/' + lang + '/showcase/');
      const tile = page.locator(
        '.case-tile[href="/' + lang + '/showcase/case' + id + '/"]',
      );
      await tile.click();
      await page.locator(id === 7 ? '#pause' : '#playPause').click();
      const step = page.locator(id === 7 ? '#stepNo' : '#count');
      const initial = await step.innerText();
      const canvas = page.locator(id === 7 ? '#graph' : '#fx');
      const frame = () =>
        canvas.evaluate((el) => (el as HTMLCanvasElement).toDataURL());
      const current = () => page.locator('html').getAttribute('data-theme');
      for (let i = 0; i < 2; i++) {
        const before = await frame();
        const old = await current();
        await page.locator('.theme-toggle').click();
        await expect.poll(current).not.toBe(old);
        await expect.poll(async () => (await frame()) !== before).toBe(true);
        const theme = await current();
        await expect(page.locator('#studio')).toHaveCSS(
          'background-color',
          theme === 'dark' ? 'rgb(8, 29, 22)' : 'rgb(255, 255, 255)',
        );
        await expect(page.locator(id === 7 ? '.page' : '.shell')).toHaveCSS(
          'color',
          theme === 'dark' ? 'rgb(242, 245, 237)' : 'rgb(25, 55, 40)',
        );
        await expect(step).toHaveText(initial);
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: 'instant' }),
        );
        await page.screenshot({
          path: info.outputPath(lang + '-' + id + '-' + theme + '.png'),
          scale: 'css',
          fullPage: true,
        });
      }
    },
  );
}
