// Render the HTML CV sources in cv/src to PDFs in cv/.
// Requires Playwright with Chromium: npm i -g playwright && npx playwright install chromium
// Run from anywhere: node cv/src/build_pdf.js            (builds every CV)
//                    node cv/src/build_pdf.js resume     (builds only names containing "resume")
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const CVS = ['PaulTruong_resume', 'PaulTruong_teachingCV'];
const filter = process.argv[2];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const name of CVS.filter((n) => !filter || n.includes(filter))) {
    const src = path.join(__dirname, `${name}.html`);
    const out = path.join(__dirname, '..', `${name}.pdf`);
    await page.goto(pathToFileURL(src).href);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    console.log(`Wrote ${out}`);
  }
  await browser.close();
})();
