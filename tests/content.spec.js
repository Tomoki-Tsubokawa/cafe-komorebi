const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('全画像に alt・width・height があり、読み込める', async ({ page }) => {
  await page.goto('/');
  const imgs = await page.$$eval('img', a => a.map(i => ({ alt: i.getAttribute('alt'), w: i.getAttribute('width'), h: i.getAttribute('height'), src: i.getAttribute('src') })));
  expect(imgs.length).toBeGreaterThanOrEqual(8);
  for (const i of imgs) { expect(i.alt?.trim()).toBeTruthy(); expect(i.w).toBeTruthy(); expect(i.h).toBeTruthy(); }
  // タブで隠れているパネルの画像は表示できないので、同じ src を別に読み込んで確認する
  for (const loc of await page.locator('img').all()) {
    if (await loc.isVisible()) {
      await loc.scrollIntoViewIfNeeded();
      await expect.poll(() => loc.evaluate(i => i.complete && i.naturalWidth > 0)).toBe(true);
    } else {
      const ok = await loc.evaluate(i => new Promise(r => { const m = new Image(); m.onload = () => r(m.naturalWidth > 0); m.onerror = () => r(false); m.src = i.src; }));
      expect(ok).toBe(true);
    }
  }
});
test('使っている画像が全部 CREDITS.md に載っている', async ({ page }) => {
  await page.goto('/');
  const credits = fs.readFileSync('CREDITS.md', 'utf8');
  for (const src of await page.$$eval('img', a => a.map(i => i.getAttribute('src')))) expect(credits).toContain(src);
});
test('画像ファイルは 300KB 以下', () => {
  for (const f of fs.readdirSync('images')) expect(fs.statSync(`images/${f}`).size).toBeLessThanOrEqual(300 * 1024);
});
test('アクセス欄に架空の住所・営業時間・定休日・席数がある', async ({ page }) => {
  await page.goto('/');
  const t = page.locator('#access');
  for (const s of ['架空市', '営業', '定休', '席']) await expect(t).toContainText(s);
  await expect(page.locator('#access iframe')).toHaveCount(0);
});
test('お知らせが2件以上', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('#news li').count()).toBeGreaterThanOrEqual(2);
});
test('ギャラリーは4枚、トップ以外は lazy でトップ画像は lazy でない', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#gallery img')).toHaveCount(4);
  await expect(page.locator('#top img')).toHaveCount(1);
  expect(await page.locator('#top img').getAttribute('loading')).toBeNull();
  const lazy = await page.$$eval('img', a => a.filter(i => !i.closest('#top')).map(i => i.getAttribute('loading')));
  for (const l of lazy) expect(l).toBe('lazy');
});
test('ギャラリーはスマホ2列・PC4列', async ({ page }) => {
  const cols = async () => page.$eval('#gallery .gallery-grid', e => getComputedStyle(e).gridTemplateColumns.split(' ').length);
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  expect(await cols()).toBe(2);
  await page.setViewportSize({ width: 1280, height: 800 });
  expect(await cols()).toBe(4);
});
test('地図風の図は SVG で「地図はイメージです」と添えてある', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#access svg')).toHaveCount(1);
  await expect(page.locator('#access')).toContainText('地図はイメージです');
  await expect(page.locator('#access')).toContainText('駐車場');
  await expect(page.locator('#access')).toContainText('18');
});
