# sethbrad.github.io

Personal portfolio, about page, and project log built with the **Seth Design System (SDS)** — zero-build static HTML/CSS and pre-bundled Lit 3 Web Components.

## Structure

- `portfolio/` — Active SDS site (`index.html`, `experience.html`, `projects.html`, shared styles/scripts, and bundled `assets/sds/` files).
- `old/` — Original 2022 static HTML + `98.css` site, archived for posterity.

## Local Preview

Because `assets/sds/sds.js` loads as an ES module, serve `portfolio/` over HTTP:

```bash
python -m http.server 8000 --directory portfolio
# or
npx serve portfolio
```
