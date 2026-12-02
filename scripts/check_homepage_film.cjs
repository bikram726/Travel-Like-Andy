// Run against a private preview with Playwright available on NODE_PATH.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
  const url = process.argv[2];
  assert.ok(url, 'Supply the private preview URL');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const mediaRequests = [];
    page.on('request', request => {
      if (request.resourceType() === 'media') mediaRequests.push(request.url());
    });
    await page.goto(url);
    const film = page.locator('#cinematic-film');
    const play = film.getByRole('button', { name: 'Play film' });
    await play.focus();
    assert.equal(mediaRequests.length, 0, 'The film should wait for the visitor');
    const auditCode = fs.readFileSync(path.join(__dirname, 'audit_browser.js'), 'utf8');
    const audit = await page.evaluate('(' + auditCode + ')()');
    assert.equal(audit.h1Count, 1);
    assert.equal(audit.overflow, 0);
    assert.deepEqual(audit.lowContrast, []);
    await play.press('Enter');
    await page.waitForFunction(() => document.querySelector('#tla-cinema-player').currentTime > 0.1);
    const video = film.locator('video');
    await video.evaluate(player => { player.currentTime = player.duration - 0.4; });
    const replay = film.getByRole('button', { name: 'Replay film' });
    await replay.press('Enter');
    await page.waitForFunction(() => {
      const player = document.querySelector('#tla-cinema-player');
      return !player.paused && player.currentTime > 0.1 && player.currentTime < 3;
    });
    console.log('Homepage structure, contrast, deferred playback and replay passed.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
