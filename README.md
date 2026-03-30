# Makor Hebrew Foundation — website

Static site for [Makor Hebrew Foundation](https://makorhebrew.org/), designed for [GitHub Pages](https://pages.github.com/) on `IHBMR/Makor-Website`.

## Local preview

Open `index.html` in a browser, or from this directory:

```bash
python3 -m http.server 8080
```

Then visit http://127.0.0.1:8080/

## GitHub Pages

1. Push this folder’s contents to the default branch of `git@github.com:IHBMR/Makor-Website.git`.
2. In the repo: **Settings → Pages → Build and deployment → Source**: **Deploy from a branch**, folder **`/` (root)** or **`/docs`** if you move files into `docs/`.
3. If the site should live at a custom domain, add a `CNAME` file (one line: your domain) and configure DNS at your registrar per GitHub’s docs.

## Contact form

The Contact section uses a **simple HTML form**. On submit, `js/main.js` opens the visitor’s email app with a **`mailto:`** link to the address in `data-contact-email` on the `<form>` (default `contact@makorhebrew.org`). Change that attribute to the inbox you want.

For a hosted form (no mail client), replace the form markup with a Bloomerang embed, [Formspree](https://formspree.io/), or similar.

## Images (`assets/images/`)

These files were copied from the current [makorhebrew.org](https://makorhebrew.org/) WordPress media library for visual continuity:

- `background-makor.jpg` — full-page background texture
- `aleppo-codex.jpg` — Aleppo Codex manuscript (hero; same asset as the site’s Open Graph image)
- `logo-makor.png` — header mark used with the site title

## Files

- `index.html` — page structure and content (from public copy on makorhebrew.org)
- `css/styles.css` — layout and typography
- `js/main.js` — mobile navigation and contact form `mailto` handler
