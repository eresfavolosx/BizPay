const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs');

async function localPage(t, folder) {
  const root = path.resolve(folder);
  const browser = await chromium.launch({ channel: process.env.SMOKE_CHANNEL || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage({ serviceWorkers: 'block' });
  page.setDefaultTimeout(5000);
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'https://demo.test') return route.abort();
    const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
    return route.fulfill({ path: file });
  });
  return page;
}

test('navigation and help dialogs work across the four prototype pages', async t => {
  const page = await localPage(t, 'BizPay');
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const file of ['index.html','Pages/Payments.html','Pages/Payroll.html','Pages/Fulltime-details.html']) {
    const response = await page.goto('https://demo.test/' + file);
    assert.equal(response.status(), 200);
    const links = await page.locator('a[href$=".html"]').evaluateAll(items => items.map(a => a.href));
    assert.ok(links.length > 0);
    for (const url of links) {
      const code = await page.evaluate(async href => (await fetch(href)).status, url);
      assert.equal(code, 200, url);
    }
    assert.deepEqual(errors, [], file);
    const help = page.getByRole('button', {name: 'Open BizPay help'});
    await help.focus();
    await page.keyboard.press('Enter');
    await page.getByRole('dialog', { name: 'We are still getting there!' }).waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog[open]').count(), 0);
    assert.ok(await help.evaluate(el => document.activeElement === el));
    await page.locator('[data-open-help]').click();
    await page.locator('dialog[open] .close').click();
    assert.equal(await page.locator('dialog[open]').count(), 0);
    assert.deepEqual(errors, [], file);
  }
});
