const { test, expect } = require('@playwright/test');

test('最初はドリンクだけが見える', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#tab-drink')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-drink')).toBeVisible();
  await expect(page.locator('#panel-food')).toBeHidden();
  await expect(page.locator('#panel-sweets')).toBeHidden();
});

test('クリックで切り替わる', async ({ page }) => {
  await page.goto('/');
  await page.locator('#tab-sweets').click();
  await expect(page.locator('#tab-sweets')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#tab-drink')).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('#panel-sweets')).toBeVisible();
  await expect(page.locator('#panel-drink')).toBeHidden();
});

test('矢印キーで隣のタブへ移る（端は反対側へ回る）', async ({ page }) => {
  await page.goto('/');
  await page.locator('#tab-drink').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#tab-food')).toBeFocused();
  await expect(page.locator('#panel-food')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#tab-sweets')).toBeFocused();
});

test('各パネルに品名と価格がある', async ({ page }) => {
  await page.goto('/');
  for (const id of ['drink', 'food', 'sweets']) {
    const items = page.locator(`#panel-${id} .menu-item`);
    expect(await items.count()).toBeGreaterThanOrEqual(3);
    for (const p of await page.locator(`#panel-${id} .menu-price`).allTextContents())
      expect(p).toMatch(/^[\d,]+円$/);
  }
});

test.describe('JavaScript なし', () => {
  test.use({ javaScriptEnabled: false });
  test('全パネルが見える', async ({ page }) => {
    await page.goto('/');
    for (const id of ['drink', 'food', 'sweets']) await expect(page.locator(`#panel-${id}`)).toBeVisible();
    await expect(page.locator('[role=tablist]')).toBeHidden();
  });
});
