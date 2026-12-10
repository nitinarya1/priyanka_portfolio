# Priyanka Garg — Portfolio

A wizarding-school themed personal portfolio for **Priyanka Garg** (Placement & Retention at Pazcare, MBA in Operations & Marketing, heading toward marketing and brand strategy).

Built with the same stack and structure as `nitin_portfolio`: **Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript · lucide-react**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Editing content

All text lives in [`src/app/data.ts`](src/app/data.ts): profile, rotating roles, stats, experience, projects, skills, education. Update that one file and every section follows.
The downloadable résumé is `public/resume.pdf` (a web copy without the phone number).

---

## Design plan

### Theme: a wizarding-school portfolio
Parchment, candlelight, gold leaf and old-book typography. The look borrows the *feel* of a magical school story, using original names and artwork only (no official logos, crests, character names or fonts).

### Four house themes × light / dark = 8 looks
Chosen from the wand button in the header and remembered per visitor (`localStorage`), applied before first paint so there is no flash.

| Theme | Colours | Virtue |
| --- | --- | --- |
| **Lion** (default) | Scarlet & gold | Courage |
| **Serpent** | Emerald & silver | Ambition |
| **Raven** | Sapphire & bronze | Wisdom |
| **Badger** | Amber & ebony | Loyalty |

- **Light — "Parchment":** aged-paper background, sepia ink, wax-seal accents.
- **Dark — "Candlelit night":** deep night sky with twinkling stars and floating candles, gold-on-ink text.
- Follows the OS light/dark setting on the first visit.

All colours are CSS custom properties on `<html data-theme="day|night" data-house="lion|serpent|raven|badger">`, the same pattern as `nitin_portfolio`'s `data-theme` / `data-ink`.

### Typography
- **Cinzel Decorative** — the name and section titles (engraved, storybook capitals)
- **Cinzel** — small caps labels, nav, buttons
- **Crimson Pro** — body text (bookish serif that stays readable)
- **IM Fell English** (italic) — "handwritten" accents, the quill letter

### Sections (mirrors nitin_portfolio's flow)
| # | Section | Wizarding label | Content |
| --- | --- | --- | --- |
| — | Hero | *A letter from Bangalore* | Name with gold shimmer, typed rotating roles, tagline scroll, self-writing quill letter, wax-seal stats with count-up |
| I | Experience | **The Chronicles** | Tabs for Pazcare, Organic Delight, Kanga Travel, Glammint Media; bullets, tags and a wax-seal metric |
| II | Career goal | **The Next Chapter** | Marketing, brand and growth strategy as the next step |
| III | Projects | **Enchantments & Research** | Churn & risk analysis (Power BI), published research paper, leadership |
| IV | Skills | **The Spellbook** | Six skill groups as book pages |
| V | Education | **The Academy** | MBA, BBA, certifications |
| VI | Contact | **Owl Post** | Email (copy button), LinkedIn, résumé |

### Animation & interaction
- Scroll reveal ("ink appears") on every block — `RevealObserver`, same as nitin_portfolio
- Typed rotating role with a quill caret
- Quill letter in the hero writes itself line by line
- Count-up numbers inside wax seals
- Gold shimmer sweep across the name
- Dark mode: floating candles + twinkling stars; light mode: drifting gold dust
- Wand sparkle trail following the pointer (desktop only)
- Everything switches off under `prefers-reduced-motion`

### Accessibility & responsiveness
- Phone-first layout, 16px gutters, no horizontal scroll
- Theme menu is keyboard operable (Esc closes, `menuitemradio` roles), tabs use `tablist` / `tab` roles
- Colour pairs chosen for readable contrast in all 8 looks
