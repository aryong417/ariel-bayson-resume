# Ariel Bayson: Web Résumé

An animated, responsive web version of my one-page résumé.

**Live:** https://aryong417.github.io/ariel-bayson-resume/

## What's inside
- **Load sequence:** preloader, a handwritten reveal of *Ariel*, a staggered rise for **Bayson**, a twinkling star over the *i*, and the intro text appearing word by word.
- **Scroll:** a gold progress bar, section rules that draw in, pills that pop in, a career timeline bar for each role, count-up stats, and a "Clear purpose." tagline that fills in as you scroll.
- **Portrait:** stays in place beside the experience section and comes to rest on the tagline. It sways slightly with the cursor.
- **Details:** a sparkle burst on click or tap, a custom cursor (mouse only), magnetic buttons, and a marquee.
- **Responsive** from 320px phones to wide desktops. Respects `prefers-reduced-motion`. Has a print stylesheet.

## Stack
HTML, CSS, vanilla JS, Tailwind CSS (compiled), and self-hosted fonts (Fraunces, Instrument Serif, Inter, Inter Tight, DM Mono, Newsreader; all SIL OFL).

## Edit
```bash
npm install
npm run build   # rebuilds css/tailwind.css after changing classes in index.html
```
Custom styles and animations are in `css/style.css`. Interactions are in `js/main.js`.
