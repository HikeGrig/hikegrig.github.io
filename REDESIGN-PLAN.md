# Portfolio v4 redesign: plan (user chose "Full redesign", 2026-12-15)

The context ran out in the session that did the audit, so this file carries the plan. Start here.

## Why (measured 2026-12-15 on the live v3 site)
- taste-skill `inspect.mjs`: **11 FAIL / 9 WARN** (report: `.taste-skill/before/`). Failures: eyebrows ("Demo 01 · payments"), monospace outside code (31% of the text), 01/02 numbering, 13 tiny uppercase labels, 22 hairlines, 15 outlined boxes, 67 text blocks under 13px, 0 real pictures, weak first screen (biggest type 36px = 2.5vw), the name pinned for 12 screens, the page off-centre.
- taste-skill `lint.mjs components app`: 39 FAIL.
- impeccable `detect`: side stripe and pulsing dot (both fixed in f0ee6ab), 10px labels, nested cards.
- How to run: `CHROME_PATH=<wrapper that adds --no-sandbox>` (this laptop's chromium crashes without it):
  `printf '#!/bin/sh\nexec ~/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome --no-sandbox "$@"\n' > /tmp/chrome-ns; chmod +x /tmp/chrome-ns`

## Direction (taste-skill draw, saved in `.taste-skill/direction.json`, reprint: `node ~/.claude/skills/taste-skill/scripts/draw.mjs --show`)
**type-only-statement**, seed 2095196054. Palette "Post red, mustard": bg #e2dccf, surface #d7d0c1, ink #2a1110, muted #6b524c, button #4a6f84, red field #dc1928 (hero + footer), mustard #e0a912.
- **Redraws and reasons:**
  1. Type: Red Hat Display/Text have NO Cyrillic (RU page), so keep **Onest** (one family: display 800–900, text 400/500). Code uses the system mono, only inside `<pre>`.
  2. Hero: the dealt "controls on the sentence" (variable-font chips) is dropped for the direction's own composition. The 5-second recruiter facts must lead.
- Dark mode (design it): bg #1a1211, surface #241a18, ink #efe7da, muted #b5a49c, button #8fb3c8 with ink #10202a, red field #c41422.
- One radius: **0** (square), one button shape. No 1px boxes outside `data-ui` fragments (demos and code panels get `data-ui`). Code blocks: one dark Shiki theme (github-dark) on #1d1413 in both modes.

## Idea
On this page, **the charge counter that must never pass 1** and **2M lots vs ~20 rows in the DOM** become **the giant compared figures** (the "Two giant words compared" blueprint). The live things are the existing demos.

## Sections (keep all content, demos, EN/RU, dark, ⌘K, copy email; drop ActiveNav sticky column + timeline bar)
1. **Hero**, full red field, ~92svh: top-left wordmark, top-right links (Work, Demos, Contact, RU, theme, ⌘K). h1 on two lines at ~9.6–10vw: "Hayk Grigoryan" / "Laravel + React" (RU "Айк Григорян" / "Laravel + React"). One sentence bottom-left: EN "Full-stack developer in Yerevan. Six years of Laravel backends with React or Vue on top, mostly payments and large data. Open to remote roles." RU: «Full-stack разработчик из Еревана. Шесть лет делаю бэкенды на Laravel с React или Vue, в основном платежи и большие данные. Открыт к удалённой работе.» Bottom-right: the "Email me" button + "Download CV" link. Motion: masked line reveal of the h1 (900ms, the second line +110ms).
2. **Experience as a lineless table** ("Six years, four teams" / «Шесть лет, четыре команды»): dates | company + role | what I did | proof + links (itender.am, chessmasterpro.ru, pusk.ru). Alternate row tone, no rules. On phone: 2-line blocks. pusk.live = one small line under it.
3. **Payments**, compare: heading "Charged once. Always." / «Списано один раз. Всегда.» + a short problem/did paragraph; giant specimens "×2" (caption "Double click without an idempotency key") and "×1" ("Same click, with the key"), cut at ~60% height. Then the Pipeline demo, the result line and the code tabs.
4. **iTender scale**, compare: "Fast on 2 million lots" / «Быстро на 2 млн лотов»; specimens "OFFSET" vs "CURSOR" with honest captions (no invented timings). The points as a plain list, the result, the code.
5. **Frontend**, "headline you can type": h2 "Search 100,000 lots"; LotTable's search input set giant (clamp 48–132px, data-ui), 3 example buttons refill it ("laptops yerevan", "school roofs gyumri", "diesel"), the table under it, then the points and the code.
6. **AI agents**: statement paragraph (28–32px, right half), then the Pipeline demo, the code, the repo link.
7. **Projects ledger with side preview** ("Things you can open"): itender.am, chessmasterpro.ru, HikeGrig/ai-dev-team, HikeGrig/pixel-studio, this site. Hover shows the screenshot from `public/work/*.webp` (already captured, 960x720). On phone, the first 3 show their image above the row.
8. **Two-ended rows list**: stack groups, languages (Armenian native, Russian fluent, English B2), education.
9. **Contact, one field**: "Hiring for a Laravel or full-stack role?" + a field "Company and role" → mailto with that subject; email (copy), phone +374 96 336628, LinkedIn, GitHub; the portrait `public/hayk-portrait.webp` on the right half.
10. **Footer** on a red field: the name at full width (crop at the BOTTOM edge, not the top), email + phone large, link columns, legal line + back-to-top.
- Section entrances: parts stagger 60–90ms, rise 16–32px (IntersectionObserver, content visible without JS), reduced-motion fallback. ≥ 8 moving elements (inspector).
- All text ≥ 13px (demo labels: 11px → 13px, the ids/prices in the lot table in the text face with tabular-nums). No 01/02 in Pipeline nodes.

## Done when
inspect.mjs 0 FAIL at 1440/768/390 (after screenshots read); lint clean (or `taste-skill-ignore` with a reason); impeccable detect clean; Playwright 390/1440 light/dark EN/RU overflow 0, errors 0, all 3 demos work; Lighthouse ≥ 94 / 100 / 100 / 100, CLS 0; humanizer pass on the new copy; deploy + commit + QA handoff + TG before/after.
