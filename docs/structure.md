# Site Structure — pashlya.com

URL structure with subpages per project. No builder, hand-written pages.

## Sitemap

```
/                  — landing: project list (hero + cards)
/savior/           — Savior page (hidden, delisted from App Store; content kept)
/timple/           — Timple (Simple Timer) page
/happened/         — Happened page
/privacy/          — Privacy Policy
/404.html          — not found (later, with deploy)
```

Every page shares: header (logo → /, nav links) and footer (privacy, contact).

## / — landing

Minimal: brand hero + a nicely designed list of the listed projects (currently Timple and Happened).
One card per app: name, one-line tagline, App Store badge, maybe a screenshot teaser.

- Savior *(hidden — delisted from App Store)* — budget tracker. "The key to saving money is simple: spend less than you earn."
- Timple — "The most overdesigned timer. Count your intervals and stay healthy, mindful, and happy!"
- Happened — event logging. "Log events happening in your life with one simple tap."

Contact: keep as a section at the bottom of the landing (form via Formspree),
plus a link in the footer. No separate /contact page — YAGNI.

## Project page template (/savior/, /timple/, /happened/)

Shared layout per app:

- Hero: app name + tagline + App Store badge (App Store link per app, see AGENTS.md)
- Screenshots: gallery from `sources/assets/images/galleryNN/`; Happened instead has three labelled strips (iPhone, iPad, Mac) in `assets/happened/`
- Features: bullet list, copied/rewritten from `sources/index.html`
- "All apps" link back to /

All three pages built. App Store links in AGENTS.md.

## /privacy/

Text from the current site's Privacy section (sources/index.html):
no third-party tracking, CloudKit storage, Apple-provided analytics only.

## Notes

- All copy currently lives in `sources/index.html` — extract per-section when
  building each page.
- Current site's contact form posts to a server endpoint — ignore it, use Formspree.
