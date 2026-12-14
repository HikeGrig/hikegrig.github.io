# hikegrig.github.io

My portfolio site: [hikegrig.github.io](https://hikegrig.github.io) (English) and [/ru/](https://hikegrig.github.io/ru/) (Russian).

One static page, built with the stack I use at work. It has two working demos: a payment pipeline (idempotency, retries after a bank timeout, duplicate webhooks) and the flow of my AI agent team, each with the Laravel/Bash code behind it.


- **Next.js 15** (App Router, `output: "export"`), **React 19**, **TypeScript**
- **Tailwind CSS 4** with CSS variables for the light and dark themes
- Two root layouts, one per language, so each page gets its own `<html lang>`, title and canonical URL
- Fonts self-hosted through `next/font` (Onest + JetBrains Mono, Latin and Cyrillic)
- Code highlighted at build time with Shiki (no highlighter shipped to the browser)
- ⌘K / Ctrl+K command menu on a native `<dialog>`, active-section nav with IntersectionObserver
- No cookies, no analytics, no trackers
- `npm run deploy` builds `out/` and pushes it to the `gh-pages` branch, which GitHub Pages serves (a GitHub Actions workflow is included too, run by hand)

## Run it

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run deploy  # build + publish to the gh-pages branch
```

Text for both languages lives in `components/content.ts`; the page itself is `components/Page.tsx`.
