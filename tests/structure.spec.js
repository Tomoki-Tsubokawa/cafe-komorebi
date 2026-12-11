const { test, expect } = require('@playwright/test');

test('セクションが決まった順に並ぶ', async ({ page }) => {
  await page.goto('/');
  const ids = await page.$$eval('main > section', s => s.map(e => e.id));
  expect(ids).toEqual(['top', 'about', 'menu', 'news', 'gallery', 'access']);
});
test('ナビの各リンクが実在するセクションを指す', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('#site-nav a', a => a.map(e => e.getAttribute('href')));
  expect(hrefs).toEqual(['#about', '#menu', '#news', '#access']);
  for (const h of hrefs) await expect(page.locator(h)).toHaveCount(1);
});
test('タイトル・言語・キャッチコピー・架空表記', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Café こもれび/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('#top h1')).toHaveText('木のぬくもりと、ゆっくりの一杯を。');
  await expect(page.locator('.site-footer')).toContainText('このサイトは架空の店舗のサンプルです。');
});
test('フォームがない', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('form')).toHaveCount(0);
});
