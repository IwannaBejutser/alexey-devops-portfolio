# Alexey — DevOps Portfolio

![Alexey DevOps Portfolio](public/og-image.png)

A bilingual DevOps portfolio focused on Linux infrastructure, networking,
monitoring, containers and automation. The project combines a systems-inspired
visual language with accessible interactions, responsive layouts and automated
quality checks.

**Live website:** [alexey-devops-portfolio.vercel.app](https://alexey-devops-portfolio.vercel.app/)

> Персональное DevOps-портфолио на русском и английском языках. В проекте
> представлены карта знаний, Linux Homelab, интерактивный терминал, резюме и
> контактная информация.

## Features

- English and Russian interface
- Dark and light themes
- Responsive layout for desktop and mobile devices
- Animated data routes with `prefers-reduced-motion` support
- Interactive Knowledge System with filters and keyboard navigation
- DevOps terminal with safe commands, history and Tab completion
- Scroll-driven Linux Homelab case study
- Interactive infrastructure topology
- Printable resume and downloadable RU/EN PDF versions
- Accessible navigation, focus states and semantic headings
- Local WOFF2 fonts and optimized SVG icons
- SEO, Open Graph, Twitter Card and Schema.org metadata
- PWA manifest, favicon, app icons, `robots.txt` and sitemap
- Custom 404 page and production caching/security headers
- TypeScript, ESLint, Prettier and Vitest quality pipeline

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Vitest
- Testing Library
- ESLint and Prettier

## Getting started

Requirements:

- Node.js 20 or newer
- npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Quality checks

Run the complete quality pipeline:

```bash
npm run check
```

Individual commands:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

The test suite covers the primary sections, mobile navigation, theme and
language switching, Contact visibility, scroll state synchronization,
Knowledge System controls, terminal commands and resume links.

## Lighthouse

Mobile audit with simulated 1.6 Mbps networking, 150 ms RTT and 4× CPU
slowdown:

| Category       | Score |
| -------------- | ----: |
| Performance    |    96 |
| Accessibility  |   100 |
| Best Practices |    96 |
| SEO            |   100 |

Core measurements:

- LCP: 2.4 s
- CLS: 0
- TBT: 70 ms

## Project structure

September 2026 quality updates:

- `/ru/` and `/en/` have build-generated language metadata and canonical links.
- Scroll progress is isolated inside each story and uses the rendered sticky height.
- Screens at or below 600 CSS pixels in height and reduced-motion users get a complete reading layout.
- `npm run build && npm run test:e2e` checks keyboard access, language/filter state and mobile story bounds in Chromium and WebKit.
- Locally, Chromium tests use installed Google Chrome. Run `npx playwright install webkit` for the Safari-engine tests. CI installs both engines.
- Earlier Lighthouse scores above are historical measurements, not results for the current revision.

```text
src/
├── app/
│   ├── components/portfolio/   Portfolio sections and visual components
│   ├── content/                English and Russian content
│   └── App.tsx                 Application state and section composition
├── assets/fonts/               Local WOFF2 font subsets
├── styles/                     Fonts, themes and global styles
└── test/                       Vitest smoke and interaction tests

public/
├── resume/                     Russian and English PDF resumes
├── favicon.svg                 Browser icon
├── og-image.png                Social sharing preview
├── site.webmanifest            PWA metadata
├── robots.txt                  Search crawler rules
├── sitemap.xml                 Search sitemap
└── 404.html                    Static-hosting fallback page
```

## Deployment

The application can be deployed to Vercel, Netlify, Cloudflare Pages or GitHub
Pages.

Recommended build settings:

```text
Build command: npm run build
Output directory: dist
```

Current production deployment:

```text
https://alexey-devops-portfolio.vercel.app/
```

If the project moves to a custom domain, update the URLs in `index.html`,
`public/sitemap.xml`, `public/robots.txt` and `src/app/content/seo.ts` before release.

## Contact

- GitHub: [IwannaBejutser](https://github.com/IwannaBejutser)
- Telegram: [@pouuop](https://t.me/pouuop)
- Email: [jutserjutserov@gmail.com](mailto:jutserjutserov@gmail.com)

## Design source

The initial visual direction was created with Figma AI and then substantially
refined in code: responsive behavior, animations, accessibility, performance,
content structure, testing and production metadata were implemented manually.

Third-party notices are listed in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
