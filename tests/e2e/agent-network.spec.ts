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
      await expect(page.locator('.case-tile')).toHaveCount(8);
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
      await expect(page.locator('.site-header .brand')).toBeVisible();
      await expect(page.locator('.site-footer')).toBeVisible();
      await expect(
        page.locator('.site-header .language-switch'),
      ).toHaveAttribute(
        'href',
        '/' + (lang === 'en' ? 'zh-CN' : 'en') + '/showcase/case6/',
      );
      await expect(page.locator('#market-nav .credit a')).toHaveAttribute(
        'href',
        'https://www.tradingview.com/',
      );
      await expect(page.locator('#coinNav svg')).toHaveCount(3);
      await expect(
        page.locator(
          "#coinNav image, #coinNav use, #coinNav img:not([src='/images/dogecoin-2.png'])",
        ),
      ).toHaveCount(0);
      await expect(page.locator('#feedMode')).toHaveText('REPLAY');
      await expect(
        page.locator('.case-intro, #screen').first(),
      ).not.toContainText(/demo|演示/i);
      await expect(page.locator('#screen')).not.toContainText(/demo|演示/i);

      await expect(root).toHaveAttribute('data-running', 'true', {
        timeout: 35000,
      });
      await expect(page.locator('#sourceTag')).toContainText('BTC / OFFLINE');
      await expect.poll(() => events.length).toBeGreaterThan(0);
      await expect(
        page.locator('#market-nav small:not(.credit)'),
      ).toContainText(/Simulated|模拟/);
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
        .locator(
          '#screen, #mesh, #coinNav button, #dock > button, #dock summary, .case-back, .site-header .language-switch',
        )
        .evaluateAll((elements) =>
          elements.map((el) => {
            const { left, right, top, bottom } = el.getBoundingClientRect();
            return { key: el.id || el.textContent, left, right, top, bottom };
          }),
        );
      expect(boxes).toHaveLength(12);
      for (const box of boxes) {
        expect(box.left, box.key || '').toBeGreaterThanOrEqual(-1);
        expect(box.top, box.key || '').toBeGreaterThanOrEqual(-1);
        expect(box.right, box.key || '').toBeLessThanOrEqual(
          viewport.width + 1,
        );
        expect(box.bottom, box.key || '').toBeLessThanOrEqual(
          isMobile
            ? await page
                .locator('#main')
                .evaluate((el) => el.getBoundingClientRect().bottom)
            : viewport.height + 1,
        );
      }
      await tap('#play');
      await expect(root).toHaveAttribute('data-running', 'false');
      await expect(page.locator('#coinNav img')).toHaveCount(1);
      await expect
        .poll(() =>
          page
            .locator('#coinNav img')
            .evaluate((el) => (el as HTMLImageElement).naturalWidth),
        )
        .toBe(200);
      await tap('#options summary');
      await tap('#reduce');
      await expect(page.locator('#reduce')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      await tap('#reduce');
      await tap('#options summary');
      await page.locator('#coinNav').scrollIntoViewIfNeeded();
      for (const asset of ['ETH', 'SOL', 'DOGE', 'BTC']) {
        const coin = page.locator('#coinNav [data-coin="' + asset + '"]');
        await expect(coin).toHaveAccessibleName(
          (lang === 'en' ? 'Select ' : '切换 ') + asset + '/USD',
        );
        await expect(coin.locator('svg,img')).toBeVisible();
        const hit = await coin.locator('svg,img').evaluate((el) => {
          const box = el.getBoundingClientRect();
          return document
            .elementFromPoint(
              box.left + box.width / 2,
              box.top + box.height / 2,
            )
            ?.closest('button')?.dataset.coin;
        });
        expect(hit).toBe(asset);
        await tap('#coinNav [data-coin="' + asset + '"]');
        if (asset === 'DOGE') {
          for (let pass = 0; pass < 2; pass++) {
            await tap('.theme-toggle');
            await expect(root).toHaveAttribute('data-running', 'false');
            const dark = (await root.getAttribute('data-theme')) === 'dark';
            await expect(page.locator('#terminal')).toHaveCSS(
              'background-color',
              dark ? 'rgb(8, 29, 22)' : 'rgb(255, 255, 255)',
            );
            await page.screenshot({
              path: info.outputPath(
                lang +
                  '-' +
                  info.project.name +
                  '-' +
                  (dark ? 'dark' : 'light') +
                  '.png',
              ),
              scale: 'css',
            });
          }
          await page.locator('#coinNav').scrollIntoViewIfNeeded();
        }
        await expect(coin).toHaveAttribute('aria-pressed', 'true');
        await expect(
          page.locator('#coinNav [aria-pressed="true"]'),
        ).toHaveCount(1);
        await expect(page.locator('#feedMode')).toHaveText('REPLAY');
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
      await expect(page.locator('#terminal')).toHaveClass(/zoomed/);
      await tap('#zoom');
      await expect(page.locator('#help, #about')).toHaveCount(0);
      await tap('#detail');
      await expect(page.locator('dialog')).toBeVisible();
      await tap('#x');
      expect(errors).toEqual([]);
      await tap('.case-back');
      await page.waitForURL(
        (url) => url.pathname === '/' + lang + '/showcase/',
        { waitUntil: 'commit', timeout: 30000 },
      );
    },
  );
}
