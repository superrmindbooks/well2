# Wellnaq website

A static (no build step) website: 4 pages, shared CSS/JS, no framework.

## Brand system
- Colors and fonts are defined once at the top of `assets/css/style.css` as CSS variables: `--accent` (#2F41DD, Wellnaq Blue), `--accent-bright` (#CCF179, Wellnaq Lime), `--ink` (#1E1E1E charcoal), `--bg-warm` (#F3F4F7 soft grey), plus the `--grad-a/b/c` digital gradient used on the CTA bands.
- Typeface is Lora throughout (loaded from Google Fonts in each page's `<head>`).
- The real Wellnaq logo (`assets/images/wellnaq-logo.png`) is used in every header and footer; `assets/images/wellnaq-icon.png` is the favicon.
- Small lime "organic blob" SVGs appear behind the homepage hero and CTA bands — this is the brand's flowing/organic motif, kept subtle and low-opacity so it doesn't compete with content.

## Files
- `index.html`, `what-we-do.html`, `our-vision.html`, `contact.html` — the four pages
- `assets/css/style.css` — all styling
- `assets/js/main.js` — mobile nav, contact modal, scroll reveals, form submission
- `assets/js/ecosystem.js` — draws the "wellness universe, connected" diagram with particles flowing inward (blue = travel & hospitality, lime = wellness)
- `assets/images/` — your logo, icon, and the photos you provided, already resized and compressed for web
- `robots.txt`, `sitemap.xml` — SEO basics

## Before you go live
1. **Connect the contact form.** Every form on the site posts to `https://formspree.io/f/YOUR_FORM_ID`.
   Create a free account at formspree.io, create a form, and replace `YOUR_FORM_ID` in:
   - `index.html` (1 form)
   - `what-we-do.html` (1 form)
   - `our-vision.html` (1 form)
   - `contact.html` (2 forms)
   Set the Formspree recipient email in your Formspree dashboard — that address stays private; it's never in this code.

2. **The homepage "Meet Wellnaq" section** now shows three static UI mockups (Home, Matching, Journey) built in the brand's blue/lime style — these are illustrative, not real screenshots. Swap them for actual app screenshots once you have a real product to show; the `.phone` / `.app-screen` markup in `index.html` is reusable for that.

3. **One extra photo wasn't used**: `assets/images/coworking-table-overhead.jpg` — feel free to drop it into any section you like.

4. **Update the domain** in the `<link rel="canonical">` and `<meta property="og:*">` tags once you know your live URL.

## Local preview
No installation needed. Just open `index.html` in a browser, or, if you have Python installed, run:
```
python3 -m http.server 8000
```
and visit http://localhost:8000
