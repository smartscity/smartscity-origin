import { test, expect } from '@playwright/test';
for (const lang of ['en', 'zh-CN']) {
  test(`${lang} strict CSP blocks injected scripts while contact keeps text intact`, async ({
    page,
  }) => {
    const payload =
      '<img src=x onerror="window.securityPwned=1">中文 " quotation';
    await page.goto(
      `/${lang}/contact/?title=${encodeURIComponent(payload)}&source=/${lang}/blog/enterprise-agent-teams/`,
    );
    const csp = await page
      .locator('meta[http-equiv="Content-Security-Policy" i]')
      .getAttribute('content');
    expect(csp).toContain('sha256-');
    expect(csp?.match(/script-src[^;]*/)?.[0]).not.toContain('unsafe-inline');
    await page.evaluate(() => {
      const script = document.createElement('script');
      script.textContent = 'window.securityPwned=1';
      document.head.append(script);
      const image = document.createElement('img');
      image.setAttribute('onerror', 'window.securityPwned=1');
      image.src = '/missing-security-image';
      document.body.append(image);
    });
    const form = page.locator('[data-contact-form]');
    await form.locator('[name=name]').fill('安全测试');
    await form.locator('[name=message]').fill(payload);
    await form.locator('[data-copy-draft]').click();
    await expect(form.locator('[data-draft-text]')).toHaveValue(
      new RegExp('中文'),
    );
    expect(
      await page.evaluate(
        () => (window as Window & { securityPwned?: number }).securityPwned,
      ),
    ).toBeUndefined();
    await page.goto(`/${lang}/agent-team/`);
    await expect(page.locator('h1')).toBeVisible();
  });
}
