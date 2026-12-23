# Benedicte Twite Ndeze · Portfolio

Static personal site: plain HTML, CSS and JavaScript, no build step, no tracking.
Design brief and direction: [DESIGN.md](DESIGN.md).

## Run locally

    python -m http.server 8642

then open http://127.0.0.1:8642.

## Edit

- **Text (English):** `index.html`. **French:** the `FR` dictionary in `assets/js/site.js`, same `data-i18n` keys.
- **Demo and LinkedIn links:** `CONFIG` at the top of `assets/js/site.js` (buttons stay hidden while empty).
- **New project:** copy the commented `<article class="project">` template in `index.html` into
  `<div class="projects">`, remove `hidden` from that container, put the image in `assets/img/projects/`.
- **CV:** replace `assets/cv/Benedicte_Twite_Ndeze_CV_2026.pdf`.
- **Link preview:** `assets/img/og-v1.jpg` (1200×630). Give a new version a new file name, and set
  `og:image` to the absolute URL once the site has its domain.

## Deploy

Any static host works (Cloudflare Pages, GitHub Pages, Netlify): publish the repository root.
