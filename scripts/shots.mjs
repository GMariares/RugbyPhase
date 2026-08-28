import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:4173';
const OUT = '.impeccable/review';
mkdirSync(OUT, { recursive: true });

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

/* The app is a fixed shell whose lists scroll internally, so a fullPage
   capture of it paints a large blank band below the scroller. Only the pitch
   sheet is a document-flow page, so only it is captured full page. */
async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(260);
}

async function seed(page) {
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const seedButton = page.getByRole('button', { name: 'Load an example week' });
  if (await seedButton.count()) await seedButton.click();
  await page.waitForSelector('.row', { timeout: 5000 });
}

async function run(name, viewport, fn) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await seed(page);
  await fn(page);
  await context.close();
  console.log(`captured ${name}`);
}

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
});

/* ---- desktop ---- */
await run('desktop', DESKTOP, async (page) => {
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop-index.png` });

  await page.locator('.row__hit').first().click();
  await page.waitForSelector('.block');
  await settle(page);
  await page.locator('.block').nth(3).click();
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop.png` });

  await page.getByRole('button', { name: /Drills/ }).click();
  await page.waitForSelector('.library');
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop-library.png` });

  await page.goto(`${BASE}/drills`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop-drills.png` });
});

/* ---- the snap, caught mid-flight: a still cannot show motion, so this
     frame is taken while both halves of the moment are running ---- */
await run('motion', DESKTOP, async (page) => {
  await page.locator('.row__hit').first().click();
  await page.waitForSelector('.block');
  await settle(page);
  const block = page.locator('.block').nth(3);
  await block.click();
  await settle(page);
  await block.getByTitle('5 minutes longer').click();
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${OUT}/desktop-motion.png`, animations: 'allow' });
});

/* ---- desktop: the pitch sheet ---- */
await run('plan', DESKTOP, async (page) => {
  await page.locator('.row__hit').first().click();
  await page.waitForSelector('.block');
  await page.getByRole('link', { name: /Pitch sheet/ }).click();
  await page.waitForSelector('.sheetRow');
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop-plan.png`, fullPage: true });
});

/* ---- desktop: first run, nothing stored ---- */
await run('empty', DESKTOP, async (page) => {
  await page.evaluate(() => localStorage.clear());
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: `${OUT}/desktop-empty.png` });
});

/* ---- mobile ---- */
await run('mobile', MOBILE, async (page) => {
  await settle(page);
  await page.screenshot({ path: `${OUT}/mobile-index.png` });

  await page.locator('.row__hit').first().click();
  await page.waitForSelector('.block');
  await page.locator('.block').nth(3).click();
  await settle(page);
  await page.screenshot({ path: `${OUT}/mobile.png` });

  await page.getByRole('link', { name: /Pitch sheet/ }).click();
  await page.waitForSelector('.sheetRow');
  await settle(page);
  await page.screenshot({ path: `${OUT}/mobile-plan.png`, fullPage: true });

  await page.goto(`${BASE}/drills`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: `${OUT}/mobile-drills.png` });

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: `${OUT}/mobile-empty.png` });
});

await browser.close();
console.log('done');
