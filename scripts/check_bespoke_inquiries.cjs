// Run with Playwright available on NODE_PATH. No inquiry is sent.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.host !== 'preview.test') return route.abort();
      const name = url.pathname === '/bespoke' ? 'bespoke' : 'contact';
      const html = fs.readFileSync(path.join(__dirname, '../pages', name + '.html'), 'utf8');
      await route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style>' + html });
    });
    const cases = {
      luxury: 'Private journey', 'ultra-luxe': 'Private journey',
      honeymoons: 'Couples or honeymoon', family: 'Family travel',
      groups: 'Group travel', custom: 'Private journey', 'destinations-expertise': 'Private journey'
    };
    for (const [id, expected] of Object.entries(cases)) {
      await page.goto('https://preview.test/bespoke');
      const service = page.locator('details#' + id);
      if (await service.getAttribute('open') === null) await service.locator('summary').press('Enter');
      await service.getByRole('link').press('Enter');
      assert.equal(await page.locator('[name=trip_type]').inputValue(), expected, id);
    }
    for (const query of ['', '?topic=unknown', '?topic=constructor']) {
      await page.goto('https://preview.test/contact' + query);
      assert.equal(await page.locator('[name=trip_type]').inputValue(), '');
    }
    console.log('Seven journey links and default inquiry states passed.');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
