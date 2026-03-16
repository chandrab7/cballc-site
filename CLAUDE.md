# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static personal/company website for CBA LLC (Chandra Balasubramanian). No build tools, bundler, or package manager — pure HTML/CSS/JS served directly.

## Development

Open `index.html` in a browser or use any static file server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

No build step, no tests, no linting configured.

## Architecture

Three files make up the entire site:

- **`index.html`** — Single-page layout with 7 sections: Hero, About, Expertise (pillars), Patents, Ventures, Timeline, Contact. Uses anchor-based navigation.
- **`styles.css`** — "The Ledger" dark theme design system. CSS custom properties defined in `:root` (color palette, gradients, fonts, spacing). Responsive breakpoints at 1024px, 768px, and 480px. Scroll-reveal animation classes (`.reveal` / `.visible`).
- **`main.js`** — Four IIFE modules: network canvas animation (particle/node background), scroll-reveal (IntersectionObserver-based), navigation (scroll state + mobile menu toggle), and patent domain bar animations.

## Key Conventions

- Fonts: Inter (sans) + JetBrains Mono (mono) via Google Fonts. Font Awesome 6.5 for icons.
- CSS class `.mono` applies the monospace font family.
- Color scheme uses CSS variables: `--cyan`, `--blue`, `--purple`, `--green`, `--amber`, `--red` as accents on dark backgrounds (`--bg`, `--surface`, `--card`).
- Deployed to GitHub Pages (previously had CNAME for chandrab.com, currently removed for github.io preview).
