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
      if (!['/bespoke', '/contact'].includes(url.pathname)) return route.fulfill({ status: 404, body: 'Unknown page' });
      const name = url.pathname === '/bespoke' ? 'bespoke' : 'contact';
      const html = fs.readFileSync(path.join(__dirname, '../pages', name + '.html'), 'utf8');
      await route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style>' + html });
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
      await Promise.all([
        page.waitForURL(url => url.pathname === '/contact', { waitUntil: 'load' }),
        service.getByRole('link').press('Enter')
      ]);
      assert.equal(await page.locator('[name=trip_type]').inputValue(), expected, id);
    }
    for (const query of ['', '?topic=unknown', '?topic=constructor']) {
      await page.goto('https://preview.test/contact' + query);
      assert.equal(await page.locator('[name=trip_type]').inputValue(), '');
    }
    let submission;
    await page.route('https://api.web3forms.com/submit', async route => {
      submission = route.request().postDataJSON();
      await route.fulfill({ json: { success: true } });
    });
    for (const [query, override, expectedType, specialty] of [
      ['?topic=Ultra-Luxe%20Travel', '', 'Private journey', 'Ultra-Luxe Travel'],
      ['?topic=Luxury%20Travel', 'Family travel', 'Family travel', undefined],
      ['?topic=unknown', '', '', undefined]
    ]) {
      await page.goto('https://preview.test/contact' + query);
      const form = page.locator('#tlact-form');
      await form.locator('[name=name]').fill('Preview Traveler');
      await form.locator('[name=email]').fill('preview@example.com');
      await form.locator('[name=destination]').fill('Los Cabos');
      if (override) await form.locator('[name=trip_type]').selectOption(override);
      submission = undefined;
      await form.getByRole('button', { name: /send/i }).click();
      await page.getByText(/Thank you — Andy will be in touch/).waitFor();
      assert.equal(submission.trip_type, expectedType);
      assert.equal(submission.bespoke_specialty, specialty);
    }
    console.log('Seven journey links, default states and simulated inquiry submissions passed.');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
