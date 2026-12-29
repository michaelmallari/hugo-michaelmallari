# Hugo Theme: michaelmallari

Hugo theme for computer science & data science blogs. Supports Julia, Python, R, C++, and query languages.

## Features:

* Responsive web design
* Custom CSS (native CSS, bundled by Hugo `css.Build`)
* Custom TypeScript (bundled by Hugo `js.Build`; type-checked with `just typecheck`, which needs Node. Hugo itself needs no Node.)
* Font Awesome iconography
* RSS feed from external source(s)
* Requires Hugo 0.158.0 or above (`css.Build`)
* **Requires customization**; not tested against [https://github.com/gohugoio/HugoBasicExample](https://github.com/gohugoio/HugoBasicExample)

## Media query breakpoints:

Widths are in px. Each breakpoint is a pair: `max-width: N` and `min-width: N+1`. The minimum supported width is 320 (`body { min-width: 320px }` in `base.css`); styles outside a media query apply at every width.

| Breakpoint | Notes |
|---|---|
| 374 / 375 | iPhone 4, 5, SE (≤374) and iPhone 6/7/8, X (375+) |
| 389 / 390 | iPhone 12 Pro (390+) |
| 413 / 414 | iPhone 6+/7+/8+, XR (414+) |
| 429 / 430 | iPhone 14 Pro Max (430+) |
| 506 / 507 | Post cards: natural height up to 506, square from 507 (also in `assets/js/`) |
| 550 / 551 | Tablet-range steps |
| 677 / 678 | Tablet-range steps; scroll banner threshold in JS |
| 767 / 768 | Tablet-range steps |
| 819 / 820 | Tablet-range steps |
| 980 / 981 | Narrow to wide layout; the aside is sized from 981 (also in `assets/js/`) |
| 1023 / 1024 | Desktop |
| 1111 / 1112 | Off-canvas menu up to 1111, regular navigation from 1112 (also in `assets/js/`) |

The root font size steps with width across these breakpoints (`base.css`). Some breakpoints have empty placeholder rules.

Single `max-width` queries: 600 and 991 (`head.html`).

Large screens (`min-width`, root font size scales up): 1200, 1366, 1400, 1600, 1800, 1920, 2000, 2200, 2400, 2600, 2800, 3000.

Also: `prefers-reduced-motion: reduce`.

The JavaScript hard-codes some of these widths (506/507, 677, 980/981, 1111/1112 in `assets/js/`). Keep the CSS and JS in step when changing them.

## Theme used for the following blogs:

* <sub>WHERE IT ALL STARTS: MATH, CODE, FAST CHIPS</sub><br>
  [**Applied Computing by Michael Mallari, MS, MBA** (michaelmallari.github.io)](https://michaelmallari.github.io)
* <sub>BUILT ON FAST CODE: COMPUTERS THAT LEARN</sub><br>
  [**Applied Machine Learning by Michael Mallari, MS, MBA** (www.columbia.edu/~mm5470)](https://www.columbia.edu/~mm5470)
* <sub>BUILT ON LEARNING MACHINES: AI THAT HOLDS UP</sub><br>
  [**Applied AI Engineering by Michael Mallari, MS, MBA** (www.michaelmallari.com)](https://www.michaelmallari.com)
* <sub>BUILT ON WORKING AI: PRODUCTS PEOPLE WANT</sub><br>
  [**AI-First Technical Product Management by Michael Mallari, MS, MBA** (michaelmallari.bitbucket.io)](https://michaelmallari.bitbucket.io)

## Warm-up ping

For a site whose web apps call a server that sleeps when idle, set `params.warmUp` to a cheap GET URL. Every page then requests it in the background, at most once every four minutes per reader. The URL must allow the site's origin (CORS).

## Material Design 3 in web apps

Forms and components use Google's [Material Web](https://github.com/material-components/material-web) components, never imitations. The bundle (every stable component) is built from `vendor/md-web.js` with `npm install && npm run vendor:md` into `static/js/md-web.min.js`, which is committed. Material Web is in maintenance mode, so the version is pinned.

## D3 for data visualization

`static/js/d3.min.js` is the official D3 7.9.0 build, committed so sites never install it. A page that draws a chart loads it with a `<script>` tag and uses the global `d3`.

Charts fill their container on phones and tablets, and their text stays 12px there. Draw each as an `<svg viewBox>` inside a `<figure>`, and leave margins wide enough for that text on a 320px screen.

## Material Symbols

Every icon ships with the theme as the Outlined font from [Google Fonts](https://fonts.google.com/icons), `static/fonts/material-symbols-outlined.woff2` (Apache 2.0). Load `js/md-web.min.js` and write `<md-icon>play_arrow</md-icon>`.

## UTM tags

Tags come from `[params.utm]`; nothing is tagged under `hugo server`. In posts use `{{< utm-link url="…" placement="post-body" text="…" >}}`; `utm_content` gets the post's name. A web app gets its tagged link from `link="…"` on the `webapp` shortcode. `params.footer.architectureLink` (`text`, `url`, `content`) links words in the footer sentence.
