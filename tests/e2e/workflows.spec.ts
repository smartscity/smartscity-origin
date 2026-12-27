import { test, expect } from '@playwright/test';
for (const lang of ['en', 'zh-CN']) {
  test(
    lang + ' interactive workflows and recovery',
    async ({ page, isMobile }) => {
      test.setTimeout(100000);
      const errors: string[] = [];
      const open = (id: number) => '/' + lang + '/showcase/case' + id + '/';
      const activate = async (selector: string) => {
        const target = page.locator(selector);
        if (isMobile) await target.tap({ timeout: 10000 });
        else await target.click({ timeout: 10000 });
      };
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('/' + lang + '/');
      if (isMobile) await activate('.mobile-menu > summary');
      const group = page
        .locator(isMobile ? '#mobile-nav' : '.desktop-nav')
        .locator('.nav-group')
        .filter({ has: page.locator('a[href="' + open(7) + '"]') });
      if (isMobile) await group.locator('summary').tap();
      else await group.locator('summary').press('Enter');
      const link = group.locator('a[href="' + open(7) + '"]');
      if (isMobile) await link.tap();
      else await link.click();
      const verify = async (id: number) => {
        await expect(page).toHaveURL((url) => url.pathname === open(id));
        await expect(page.locator('#studio canvas').first()).toBeVisible();
        await expect(page.locator('.notice')).toContainText(
          /simulat|模拟|合成/i,
        );
        await expect(page.locator('iframe,video,audio,embed')).toHaveCount(0);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
        ).toBeLessThanOrEqual(1);
        expect(
          await page
            .locator('#studio')
            .evaluate((el) => el.scrollWidth - el.clientWidth),
        ).toBeLessThanOrEqual(1);
        await expect(page.locator('.case-back')).toHaveAttribute(
          'href',
          '/' + lang + '/showcase/',
        );
      };
      await verify(7);
      await activate('#pause');
      await activate('#partners [data-role="2"]');
      await expect(page.locator('#skillSelect')).toHaveValue('8');
      await activate('#tree [data-skill="9"]');
      await expect(page.locator('#skillSelect')).toHaveValue('9');
      await page.locator('#graph').press('ArrowRight');
      await expect(page.locator('#skillSelect')).toHaveValue('10');
      await activate('#inject');
      await expect(page.locator('#blockedCard')).toBeVisible();
      await expect(page.locator('#pause')).toBeDisabled();
      await activate('#retry');
      await expect(page.locator('#mRetries')).toHaveText('1');
      await expect(page.locator('#blockedCard')).toBeHidden();
      await activate('.case-back');
      await activate('.case-tile[href="' + open(8) + '"]');
      await verify(8);
      await activate('#playPause');
      await activate('#groups [data-group="2"]');
      await activate('#rows [data-tool="11"]');
      await activate('#faultAction');
      await expect(page.locator('#playPause')).toBeDisabled();
      await expect(page.locator('#stateChip')).toHaveText(
        /WAITING FOR LOCK|等待/,
      );
      await activate('#faultAction');
      await expect(page.locator('#playPause')).toBeEnabled();
      await expect(page.locator('#stateChip')).not.toHaveText(
        /WAITING FOR LOCK|等待/,
      );
      await activate('#reset');
      await expect(page.locator('#count')).toHaveText('00/35');
      await activate('.case-back');
      await expect(page).toHaveURL(
        (url) => url.pathname === '/' + lang + '/showcase/',
      );
      expect(errors).toEqual([]);
    },
  );
}
