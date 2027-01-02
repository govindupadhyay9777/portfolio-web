const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

(async () => {
  const options = { headless: true };
  if (process.env.CHROMIUM_MODULE) {
    const { default: binary } = await import(process.env.CHROMIUM_MODULE);
    options.executablePath = await binary.executablePath();
    options.args = binary.args;
  } else if (process.env.BROWSER_PATH) {
    options.executablePath = process.env.BROWSER_PATH;
  }
  const browser = await chromium.launch(options);
  const url = process.env.BASE_URL || 'http://127.0.0.1:8000';
  const screenshots = process.env.SCREENSHOT_DIR;
  if (screenshots) await fs.mkdir(screenshots, { recursive: true });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').count(), 1);
    assert.match(await page.title(), /Govind Upadhyay/);
    const brokenAnchors = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash));
    assert.deepEqual(brokenAnchors, []);
    const ids = await page.locator('[id]').evaluateAll(els => els.map(e => e.id));
    assert.equal(new Set(ids).size, ids.length, 'IDs must be unique');
    for (const width of [320, 375, 390, 600, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Page overflows at ${width}px`);
      const overflows = await page.locator('h1,h2,h3,p,.nav,.profile-board,.case-art,.case-copy,.lab,button,input').evaluateAll(els => els.filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1 || (!el.classList.contains('profile-board') && el.scrollWidth > el.clientWidth + 2));
      }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent.slice(0, 30) })));
      assert.deepEqual(overflows, [], `Content overflows at ${width}px`);
      if (screenshots && [390, 1440].includes(width)) await page.screenshot({ path: path.join(screenshots, `portfolio-${width}.png`), fullPage: true });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    const toggle=page.locator('.menu-toggle');
    assert(await toggle.isVisible());
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await toggle.click();
    await page.locator('#primary-navigation a[href="#projects"]').click();
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await page.setViewportSize({ width: 1280, height: 800 });
    assert(await page.locator('.hero-actions .button').first().evaluate(el => el.getBoundingClientRect().bottom < 800), 'Hero action should be above the desktop fold');
    await page.locator('[data-profile="tools"]').click();
    assert.equal(await page.locator('[data-profile="tools"]').getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('.profile-description').textContent(), /Python, Java/);
    await page.locator('[data-profile="next"]').click();
    assert.match(await page.locator('.profile-description').textContent(), /Grow into/);
    await page.locator('[data-profile="intro"]').click();
    assert.equal(await page.locator('#theme').count(), 0, 'Portfolio stays light-only');
    await page.locator('[data-profile="tools"]').click();
    assert.match(await page.locator('#profile-code').textContent(), /const toolbox/);
    assert.match(await page.locator('#profile-code .code-string').first().textContent(), /Python/);
    await page.locator('[data-profile="intro"]').click();
    assert.match(await page.locator('#profile-code').textContent(), /Govind Upadhyay/);
    assert.equal(await page.locator('.case-card').count(),5);
    assert.equal(await page.locator('.case-card a[href*="github.com"]').count(),5);
    const first = () => page.locator('#stack-list li span').first().textContent();
    assert.equal(await first(), '30');
    await page.locator('#stack-value').fill('42');
    await page.locator('#push-stack').click();
    assert.equal(await first(), '42');
    await page.locator('#pop-stack').click();
    assert.equal(await first(), '30');
    await page.locator('[data-mode="queue"]').click();
    assert.equal(await first(), '10');
    await page.locator('#stack-value').fill('42');
    await page.locator('#push-stack').click();
    await page.locator('#pop-stack').click();
    assert.equal(await first(), '20');
    await page.locator('#clear-stack').click();
    for (const value of ['40', '50', '60']) {
      await page.locator('#stack-value').fill(value);
      await page.locator('#push-stack').click();
    }
    assert(await page.locator('#push-stack').isDisabled(), 'Full queue must disable insertion');
    for (let i = 0; i < 6; i++) await page.locator('#pop-stack').click();
    assert(await page.locator('#pop-stack').isDisabled(), 'Empty queue must disable removal');
    assert.match(await page.locator('#stack-feedback').textContent(), /empty/);
    await page.locator('#stack-value').fill('   ');
    await page.locator('#push-stack').click();
    assert.match(await page.locator('#stack-feedback').textContent(), /spaces alone/);
    await page.locator('#stack-value').fill('<b>x</b>');
    await page.locator('#push-stack').click();
    assert.equal(await first(), '<b>x</b>');
    assert.equal(await page.locator('#stack-list b').count(), 0, 'Values must be literal text');
    await page.locator('#clear-stack').click();
    assert.equal(await page.locator('#stack-count').textContent(), '3');
    await page.locator('[data-mode="stack"]').click();
    assert.equal(await first(), '30');
    await page.goto(url);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.className), 'skip-link');
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'none');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
    assert.deepEqual(errors, [], 'No browser script errors');
    const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: {width:390,height:844} });
    const plain = await noJS.newPage();
    await plain.goto(url);
    assert(await plain.locator('h1').isVisible());
    assert.equal(await plain.locator('.case-card').count(), 5);
    assert(await plain.locator('.case-card').first().isVisible());
    const blocked = await browser.newContext();
    await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('Blocked storage'); } }));
    const privatePage = await blocked.newPage();
    await privatePage.goto(url);
    console.log('PASS: 9 viewport widths; anchors; profile selection; code tabs; light-only theme; details; stack/queue ordering; capacity; empty state; validation; literal input; keyboard focus; reduced motion; no-JS content; blocked storage.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });

