import { test, expect } from '@playwright/test';
for (const lang of ['en', 'zh-CN']) {
  test(
    'Agent Network from catalog · ' + lang,
    async ({ page, isMobile }, info) => {
      test.setTimeout(180000);
      const route = '/' + lang + '/showcase/case6/';
      const events: string[] = [];
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.route('https://api.kraken.com/**', (r) => {
        events.push(r.request().url());
        return r.abort();
      });
      const tap = async (selector: string) => {
        const el = page.locator(selector);
        if (isMobile) await el.tap({ timeout: 20000 });
        else await el.click();
      };
      await page.goto('/' + lang + '/showcase/');
      await expect(page.locator('.case-tile')).toHaveCount(6);
      await tap('.case-tile[href="' + route + '"]');
      await page.waitForURL((url) => url.pathname === route, {
        waitUntil: 'commit',
        timeout: 30000,
      });
      await expect(page.locator('#coinNav button')).toHaveCount(4, {
        timeout: 30000,
      });
      await expect(page.locator('iframe,object,embed,video,audio')).toHaveCount(
        0,
      );
      const root = page.locator('html');
      await expect(root).toHaveAttribute('data-running', 'true', {
        timeout: 35000,
      });
      await expect(page.locator('#sourceTag')).toContainText('BTC / OFFLINE');
      await expect.poll(() => events.length).toBeGreaterThan(0);
      await expect(page.locator('#market-nav small')).toContainText(
        /Simulated|模拟/,
      );
      await expect(
        page.locator('meta[http-equiv="Content-Security-Policy" i]'),
      ).toHaveAttribute(
        'content',
        /connect-src 'self' https:\/\/api\.kraken\.com wss:\/\/ws\.kraken\.com/,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect
        .poll(async () => Number(await root.getAttribute('data-time')), {
          timeout: 35000,
        })
        .toBeGreaterThan(0.2);
      if (!isMobile && lang === 'en') {
        await expect
          .poll(async () => Number(await root.getAttribute('data-round')), {
            timeout: 50000,
            intervals: [500, 1000],
          })
          .toBeGreaterThan(1);
        await expect
          .poll(async () => Number(await root.getAttribute('data-time')), {
            timeout: 10000,
          })
          .toBeGreaterThan(3);
      }
      await page.screenshot({
        path: info.outputPath('agent-network.png'),
        scale: 'css',
        timeout: 30000,
      });
      const viewport = page.viewportSize()!;
      const boxes = await page
        .locator('#screen, #mesh, #coinNav button, #dock button, #market-nav a')
        .evaluateAll((elements) =>
          elements.map((el) => {
            const { left, right, top, bottom } = el.getBoundingClientRect();
            return { key: el.id || el.textContent, left, right, top, bottom };
          }),
        );
      expect(boxes).toHaveLength(15);
      for (const box of boxes) {
        expect(box.left, box.key || '').toBeGreaterThanOrEqual(-1);
        expect(box.top, box.key || '').toBeGreaterThanOrEqual(-1);
        expect(box.right, box.key || '').toBeLessThanOrEqual(
          viewport.width + 1,
        );
        expect(box.bottom, box.key || '').toBeLessThanOrEqual(
          viewport.height + 1,
        );
      }
      await tap('#play');
      await expect(root).toHaveAttribute('data-running', 'false');
      for (const asset of ['ETH', 'SOL', 'DOGE', 'BTC']) {
        await tap('#coinNav [data-coin="' + asset + '"]');
        await expect(root).toHaveAttribute('data-pair', asset);
        await expect(page.locator('#sourceTag')).toContainText(
          asset + ' / OFFLINE',
        );
        await expect(page.locator('#equity')).toHaveText('$10,000.00');
        await expect(root).toHaveAttribute('data-running', 'false');
      }
      await tap('#play');
      await expect(root).toHaveAttribute('data-running', 'true');
      await tap('#zoom');
      await expect(page.locator('body')).toHaveClass(/zoomed/);
      await tap('#zoom');
      await tap('#help');
      await expect(page.locator('dialog')).toBeVisible();
      await tap('#x');
      expect(errors).toEqual([]);
      await tap('#market-nav a:first-child');
      await page.waitForURL(
        (url) => url.pathname === '/' + lang + '/showcase/',
        { waitUntil: 'commit', timeout: 30000 },
      );
    },
  );
}
