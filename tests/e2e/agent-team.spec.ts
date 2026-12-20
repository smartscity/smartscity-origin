import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const lang of ['en', 'zh-CN']) {
  test(`${lang} showcase: narrative, seller notes, metadata and contact`, async ({
    page,
  }, info) => {
    test.setTimeout(90_000); // Includes an accessibility audit and scene captures on busy hosts.
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/${lang}/agent-team/`);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(
      lang === 'en' ? 'One person.' : '一个人，',
    );
    await expect(page.locator('[data-chapter]')).toHaveCount(10);
    await expect(page.locator('[data-employee]')).toHaveCount(5);
    await expect(page.locator('[data-arch-stage]')).toHaveCount(7);
    await expect(page.locator('[data-seller-note]:visible')).toHaveCount(0);
    const seller = page.locator('[data-seller-toggle]');
    await seller.focus();
    await page.keyboard.press('Enter');
    await expect(seller).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(/seller=true/);
    await expect(page.locator('[data-seller-note]:visible')).toHaveCount(11);
    await expect(page.locator('.language-switch')).toHaveAttribute(
      'href',
      /seller=true/,
    );
    await page.reload();
    await expect(seller).toHaveAttribute('aria-pressed', 'true');
    await seller.click();
    await expect(page.locator('[data-seller-note]:visible')).toHaveCount(0);
    await expect(page.locator('.case-acceptance').first()).toContainText(
      lang === 'en' ? 'pending' : '待完成',
    );
    await expect(page.locator('.metrics-large')).toContainText('100');
    await expect(page.locator('.metrics-large')).toContainText('2');
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      /Smartscity Agent Team/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.smartscity.com/${lang}/agent-team/`,
    );
    const data = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(
      data
        .map((text) => JSON.parse(text))
        .find((item) => item['@type'] === 'WebPage').inLanguage,
    ).toBe(lang);
    await expect(page.locator('.at-hero')).not.toHaveClass(/is-animated/);

    const tree = page.locator('.employee-skill-tree');
    await expect(
      tree.locator('[data-employee-tree="architect"]'),
    ).toBeVisible();
    await tree.locator('label[for="skill-employee-cpo"]').click();
    await expect(tree.locator('[data-employee-tree="cpo"]')).toBeVisible();
    await expect(tree.locator('[data-employee-tree="architect"]')).toBeHidden();
    const prd = tree.locator('[data-employee-tree="cpo"] .tree-skill').last();
    await prd.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(prd).toHaveAttribute('open', '');
    await tree.getByRole('radio', { name: 'CPO', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(
      tree.locator('[data-employee-tree="architect"]'),
    ).toBeVisible();
    await expect
      .poll(() =>
        tree
          .locator('[data-employee-tree="architect"] img')
          .evaluate((image) => (image as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    const audit = await new AxeBuilder({ page }).analyze();
    expect(audit.violations).toEqual([]);
    if (lang === 'en')
      expect(await page.locator('body').innerText()).not.toMatch(
        /\p{Script=Han}/u,
      );
    for (const id of [
      'hero',
      'employees',
      'ai-relationship',
      'skills',
      'architecture',
      'result',
      'moat',
    ]) {
      if (id === 'hero') {
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: 'instant' }),
        );
        await page.screenshot({
          path: `test-results/agent-team-${lang}-${info.project.name}-${id}.png`,
          scale: 'css',
          style: '.skip-link { visibility: hidden !important; }',
        });
        continue;
      }
      const scene = page.locator(`#${id}`);
      await scene.scrollIntoViewIfNeeded();
      await scene.screenshot({
        style:
          '.site-header, .showcase-bar, .skip-link { visibility: hidden !important; }',
        scale: 'css',
        path: `test-results/agent-team-${lang}-${info.project.name}-${id}.png`,
      });
    }
    await page.locator('#start .at-button').click();
    await expect(page).toHaveURL(/#employees$/);
    await page.locator('#start .at-text-link').click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/contact/$`));
    expect(errors).toEqual([]);
  });
}

test('short route preserves seller mode and language switching', async ({
  page,
}) => {
  await page.goto('/agent-team?seller=true');
  await expect(page).toHaveURL(/\/en\/agent-team\/\?seller=true/);
  await expect(page.locator('[data-seller-toggle]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.locator('.language-switch').click();
  await expect(page).toHaveURL(/\/zh-CN\/agent-team\/\?seller=true/);
  await expect(page.locator('[data-seller-note]:visible')).toHaveCount(11);
});

test('all target viewports fit; motion responds to preference changes', async ({
  page,
}, info) => {
  test.setTimeout(60_000);
  test.skip(
    info.project.name !== 'desktop',
    'Desktop project exercises the complete viewport matrix.',
  );
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const lang of ['en', 'zh-CN']) {
    await page.goto(`/${lang}/agent-team/`);
    for (const width of [1440, 1280, 1024, 768, 430, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        )
        .toBe(true);
      if (width >= 1024)
        await expect(page.locator('.at-hero')).toHaveClass(/is-animated/);
      else
        await expect(page.locator('.at-hero')).not.toHaveClass(/is-animated/);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/en/agent-team/');
  await page.locator('[data-chapter-link="skills"]').click();
  await expect
    .poll(() =>
      page.locator('#skills').evaluate((el) => {
        const top = el.getBoundingClientRect().top;
        return top >= 0 && top < 250;
      }),
    )
    .toBe(true);
  await page.goto('/en/agent-team/');
  await expect(page.locator('.at-hero')).toHaveClass(/is-animated/);
  const motionAudit = await new AxeBuilder({ page })
    .include('.agent-showcase')
    .analyze();
  expect(motionAudit.violations).toEqual([]);
  await page.screenshot({
    path: 'test-results/agent-team-desktop-hero-initial.png',
  });
  await page.mouse.wheel(0, 500);
  await expect
    .poll(() =>
      page
        .locator('.employee-satellite')
        .first()
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.5);
  await page.screenshot({
    path: 'test-results/agent-team-desktop-hero-team.png',
  });
  await page.locator('#teamwork').scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator('.task-packet')
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .not.toBe('none');
  await page.locator('[data-seller-toggle]').click();
  await expect(page.locator('[data-seller-note]:visible')).toHaveCount(11);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.at-hero')).not.toHaveClass(/is-animated/);
  await expect
    .poll(() =>
      page
        .locator('.task-packet')
        .evaluate((el) => getComputedStyle(el).transform),
    )
    .toBe('none');
  await expect
    .poll(() =>
      page
        .locator('.employee-satellite')
        .first()
        .evaluate((el) => Number(getComputedStyle(el).opacity)),
    )
    .toBe(1);
});

test('static narrative and architecture remain available without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const lang of ['en', 'zh-CN']) {
    await page.goto(`${baseURL}/${lang}/agent-team/`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-seller-toggle]')).toBeHidden();
    await expect(page.locator('[data-arch-stage]')).toHaveCount(7);
    await expect(page.locator('.arch-storage')).toBeVisible();
    await page
      .locator('.employee-skill-tree label[for="skill-employee-cpo"]')
      .click();
    await expect(page.locator('[data-employee-tree="cpo"]')).toBeVisible();
    await page
      .locator('[data-employee-tree="cpo"] .tree-skill')
      .last()
      .locator('summary')
      .click();
    await expect(
      page.locator('[data-employee-tree="cpo"] .tree-skill').last(),
    ).toHaveAttribute('open', '');
    await expect(page.locator('#start .at-text-link')).toHaveAttribute(
      'href',
      `/${lang}/contact/`,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
  }
  await context.close();
});

test('homepage and navigation reuse the Agent Team entry', async ({
  page,
  isMobile,
}) => {
  for (const lang of ['en', 'zh-CN']) {
    await page.goto(`/${lang}/`);
    await expect(
      page.locator('.enterprise-actions a[href$="/agent-team/"]'),
    ).toHaveCount(1);
    await expect(page.locator('.workforce-entry')).toBeVisible();
    if (isMobile) await page.locator('.mobile-menu > summary').click();
    const nav = page.locator(isMobile ? '#mobile-nav' : '.desktop-nav');
    await nav.locator('.nav-group > summary').first().click();
    await expect(nav.locator(`a[href="/${lang}/agent-team/"]`)).toHaveCount(1);
    await page.keyboard.press('Escape');
    await page.locator('.enterprise-actions a[href$="/agent-team/"]').click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/agent-team/$`));
  }
});
