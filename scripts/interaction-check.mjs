/* Proves the signature interactions actually work in a browser:
   resize by dragging an edge, reorder by dragging a block, and the
   keyboard equivalents for both. Run against `npm run preview`. */
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4173';
const PPM = 7;

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

const results = [];
const check = (name, pass, detail) => {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
const seedButton = page.getByRole('button', { name: 'Load an example week' });
if (await seedButton.count()) await seedButton.click();
await page.locator('.row__hit').first().click();
await page.waitForSelector('.block');
await page.evaluate(() => document.fonts.ready);

const names = () => page.locator('.block .block__name').allTextContents();
const mins = () => page.locator('.block .block__mins').allTextContents();

/* ---- 1. drag the bottom edge to resize ---- */
const before = (await mins())[0];
const handle = page.locator('.block .block__resize').first();
const box = await handle.boundingBox();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 5 * PPM, { steps: 8 });
await page.mouse.up();
await page.waitForTimeout(200);
const after = (await mins())[0];
check(
  'drag the bottom edge resizes in 5-minute steps',
  before === '10m' && after === '15m',
  `${before} -> ${after}`,
);

/* ---- 2. the resize persisted to storage ---- */
await page.reload({ waitUntil: 'networkidle' });
await page.waitForSelector('.block');
check('the resize survives a reload', (await mins())[0] === '15m', (await mins())[0]);

/* ---- 3. drag a block to reorder it ---- */
const orderBefore = await names();
const grip = page.locator('.block .block__grip').first();
const gripBox = await grip.boundingBox();
await page.mouse.move(gripBox.x + gripBox.width / 2, gripBox.y + gripBox.height / 2);
await page.mouse.down();
await page.mouse.move(
  gripBox.x + gripBox.width / 2,
  gripBox.y + gripBox.height / 2 + 30 * PPM,
  { steps: 14 },
);
await page.waitForTimeout(150);
const dropShown = (await page.locator('.plot__drop').count()) > 0;
await page.mouse.up();
await page.waitForTimeout(220);
const orderAfter = await names();
check('dragging shows a drop indicator', dropShown);
check(
  'dragging a block reorders it',
  orderBefore[0] !== orderAfter[0] && orderAfter.includes(orderBefore[0]),
  `${orderBefore[0]} moved; head is now ${orderAfter[0]}`,
);

/* ---- 4. keyboard: + and - change the duration ---- */
const target = page.locator('.block').first();
await target.focus();
const kbBefore = (await mins())[0];
await page.keyboard.press('+');
await page.waitForTimeout(120);
const kbAfter = (await mins())[0];
check('the + key lengthens a block', kbBefore !== kbAfter, `${kbBefore} -> ${kbAfter}`);
await page.keyboard.press('-');
await page.waitForTimeout(120);
check('the - key shortens it back', (await mins())[0] === kbBefore);

/* ---- 5. keyboard: Alt+Arrow moves a block ---- */
const moveBefore = await names();
await page.locator('.block').first().focus();
await page.keyboard.press('Alt+ArrowDown');
await page.waitForTimeout(160);
const moveAfter = await names();
check(
  'Alt with an arrow key moves a block',
  moveBefore[0] !== moveAfter[0],
  `${moveBefore[0]} -> position ${moveAfter.indexOf(moveBefore[0])}`,
);

/* ---- 6. the running total tracks the plot ---- */
const readout = await page.locator('.readout__value').textContent();
const sum = (await mins()).reduce((total, text) => total + parseInt(text, 10), 0);
const expected = sum >= 60 ? `${Math.floor(sum / 60)}h${sum % 60 ? ` ${sum % 60}m` : ''}` : `${sum}m`;
check('the running total matches the blocks', readout.trim() === expected, `${readout} vs ${expected}`);

/* ---- 7. adding from the library lands in the chosen zone ---- */
await page.getByRole('button', { name: /Drills/ }).click();
await page.waitForSelector('.library');
const countBefore = await page.locator('.block').count();
await page.locator('.drill').first().click();
await page.waitForTimeout(200);
check(
  'a library drill lands in the session',
  (await page.locator('.block').count()) === countBefore + 1,
);

/* ---- 8. going over the limit is announced ---- */
await page.locator('input[type="number"]').fill('30');
await page.waitForTimeout(200);
const note = await page.locator('.readout__note').textContent();
check('going over the limit is stated in words', /over/i.test(note), note.trim());

await browser.close();
const failed = results.filter((entry) => !entry.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
