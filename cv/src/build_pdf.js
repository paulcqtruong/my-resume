// Render cv/src/PaulTruong_teachingCV.html to cv/PaulTruong_teachingCV.pdf.
// Requires Playwright with Chromium: npm i -g playwright && npx playwright install chromium
// Run from anywhere: node cv/src/build_pdf.js
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const src = path.join(__dirname, 'PaulTruong_teachingCV.html');
const out = path.join(__dirname, '..', 'PaulTruong_teachingCV.pdf');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(pathToFileURL(src).href);
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log(`Wrote ${out}`);
})();
