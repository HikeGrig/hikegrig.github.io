# hikegrig.github.io

My portfolio site: [hikegrig.github.io](https://hikegrig.github.io) (English) and [/ru/](https://hikegrig.github.io/ru/) (Russian).

One static page, built with the stack I use at work:

- **Next.js 15** (App Router, `output: "export"`), **React 19**, **TypeScript**
- **Tailwind CSS 4** with CSS variables for the light and dark themes
- Two root layouts, one per language, so each page gets its own `<html lang>`, title and canonical URL
- Fonts self-hosted through `next/font` (Onest + JetBrains Mono, Latin and Cyrillic)
- No cookies, no analytics, no trackers
- GitHub Actions builds `out/` and deploys it to GitHub Pages on every push to `main`

## Run it

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

Text for both languages lives in `components/content.ts`; the page itself is `components/Page.tsx`.
