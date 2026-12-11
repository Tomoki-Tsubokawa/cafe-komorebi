const { test, expect } = require('@playwright/test');

test('外部への通信がなく、コンソールにエラーがない', async ({ page }) => {
  const external = [], errors = [];
  page.on('request', r => {
    const u = r.url();
    if (u.startsWith('data:')) return;
    if (!u.startsWith('http://127.0.0.1:4173')) external.push(u);
  });
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('本文の文字が小さすぎない（スマホ）', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  const sizes = await page.$$eval('main p, main li', a => a.map(e => parseFloat(getComputedStyle(e).fontSize)));
  expect(sizes.length).toBeGreaterThan(0);
  for (const s of sizes) expect(s).toBeGreaterThanOrEqual(14);
});
