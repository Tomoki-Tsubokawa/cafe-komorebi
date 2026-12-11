const { test, expect } = require('@playwright/test');

test.describe('スマホ 375px', () => {
  test.use({ viewport: { width: 375, height: 800 } });
  test('最初は閉じていて、ボタンで開閉できる', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('.nav-toggle');
    await expect(btn).toBeVisible();
    await expect(page.locator('#site-nav')).toBeHidden();
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-nav')).toBeVisible();
    await btn.click();
    await expect(page.locator('#site-nav')).toBeHidden();
  });
  test('リンクを押すとメニューが閉じる', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-toggle').click();
    await page.locator('#site-nav a[href="#menu"]').click();
    await expect(page.locator('.nav-toggle')).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#site-nav')).toBeHidden();
    await expect(page.locator('.nav-toggle')).toHaveAttribute('aria-label', 'メニューを開く');
  });
  test('キーボードで開ける', async ({ page }) => {
    await page.goto('/');
    await page.locator('.nav-toggle').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#site-nav')).toBeVisible();
  });
});
test('パソコン幅ではボタンが出ず、ナビが見える', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('.nav-toggle')).toBeHidden();
  await expect(page.locator('#site-nav')).toBeVisible();
});
for (const width of [320, 375, 768, 1280]) {
  test(`幅${width}pxで横スクロールが出ない`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over).toBeLessThanOrEqual(0);
  });
}
test.describe('JavaScript なし', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
  test('スマホでもナビのリンクが全部見える', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#site-nav a')).toHaveCount(4);
    for (const a of await page.locator('#site-nav a').all()) await expect(a).toBeVisible();
  });
});
