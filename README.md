# ToolSathi – Starter Website

A responsive bilingual (English + Hindi) static website using HTML, CSS and JavaScript.

## Included working tools
- PDF to JPG (one selected page)
- JPG/PNG/WebP images to PDF
- Merge PDF
- Extract selected PDF pages
- Image compressor
- Image resizer
- Image format converter (JPG/PNG/WebP)
- Image cropper (pixel coordinates)
- Age calculator
- Percentage calculator
- EMI calculator
- Word counter

## Run locally
1. Extract this ZIP.
2. Open `index.html` in Chrome.
3. Internet is needed for PDF libraries and Google Fonts loaded from CDN. Most image and calculator tools run locally in your browser.

For best local testing, use VS Code + Live Server, or publish to GitHub Pages.

## Publish with GitHub Pages
1. Sign in at https://github.com and create a new **public** repository named `toolsathi`.
2. Upload all files from this folder (`index.html`, `style.css`, `app.js`, `privacy.html`, `terms.html`) to the repository root.
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait a few minutes. GitHub will show the website URL, usually `https://YOUR-USERNAME.github.io/toolsathi/`.

## Before public launch
- Replace `contact@example.com` and the placeholder contact text with your own contact email.
- Review privacy and terms pages for your real operation.
- Test tools on desktop and mobile with non-sensitive sample files.
- Add a custom domain only if you later want one; it is not required.
- AdSense approval is not guaranteed. Add original helpful content, clear contact/about information, and a complete privacy policy before applying.

## Important limitations
- PDF libraries load from a CDN, so PDF tools need an internet connection.
- PDF to JPG currently exports one page at a time.
- PDF compression is intentionally not advertised: simply re-saving a PDF does not reliably compress it.
- Image cropper uses pixel coordinates rather than a drag-to-select crop box.
- ToolSathi does not upload selected files to its own server; browser memory/device performance still matters.
