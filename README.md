# my-resume

CVs (`cv/`) and the source of my profile site (`site/`), published to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`. The workflow copies the PDFs from `cv/` into the site, so updating a CV updates the download link too.

Site: https://paulcqtruong.github.io/my-resume/

Both CVs are built from HTML sources in `cv/src` (`PaulTruong_resume.html`, `PaulTruong_teachingCV.html`). Edit the HTML, then run `node cv/src/build_pdf.js` (or `node cv/src/build_pdf.js resume` for one) to regenerate the PDFs. Needs Playwright with Chromium.
