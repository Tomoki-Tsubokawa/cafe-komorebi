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

test('「メニューを見る」ボタンが表示され、#menu へ移動する', async ({ page }) => {
  await page.goto('/');
  const btn = page.locator('#top a.btn');
  await expect(btn).toBeVisible();
  await expect(btn).toHaveText('メニューを見る');
  await expect(btn).toHaveAttribute('href', '#menu');
});

for (const width of [320, 375]) {
  test(`見出しが単語の途中で折り返さない（${width}px）`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const counts = await page.$$eval('#top h1 span', a => a.map(e => e.getClientRects().length));
    expect(counts).toEqual([1, 1]);
    const heights = await page.$$eval('#top h1 span', a => a.map(e => e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
    for (const h of heights) expect(h).toBeLessThan(1.5);
  });
}

test('altテキストが写真の内容に合っている', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('img[src$="gallery-counter.jpg"]')).toHaveAttribute('alt', '窓際のカウンター席');
  await expect(page.locator('img[src$="about.jpg"]')).toHaveAttribute('alt', 'ドリップバッグにお湯を注いでいるところ');
});

for (const width of [375, 1280]) {
  test(`架空サンプルのラベルが表示される（${width}px）`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const label = page.locator('.sample-label');
    await expect(label).toBeVisible();
    await expect(label).toContainText('架空');
  });
}
test('robots メタが noindex', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});
