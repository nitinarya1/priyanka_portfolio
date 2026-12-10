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

### Theme: Harry Potter–inspired wizarding portfolio
Parchment, candlelight, gold leaf and old-book typography, themed on the four Hogwarts houses. All artwork (shields, hat, Snitch, owl) is drawn in SVG for this site; no official logos, crests or film imagery are used.

### Four house themes × light / dark = 8 looks
Chosen from the **Sorting Hat** button in the header (it announces the house when you pick one), remembered per visitor (`localStorage`), and applied before first paint so there is no flash.

| House | Colours | Virtue |
| --- | --- | --- |
| **Gryffindor** (default) | Scarlet & gold | Bravery |
| **Slytherin** | Emerald & silver | Ambition |
| **Ravenclaw** | Blue & bronze | Wisdom |
| **Hufflepuff** | Yellow & black | Loyalty |

- **Light — "Parchment":** aged-paper background, sepia ink, wax-seal accents.
- **Dark — "Candlelit night":** deep night sky with twinkling stars and floating candles, gold-on-ink text.
- The day/night button is labelled **Lumos** / **Nox**.
- Follows the OS light/dark setting on the first visit.

All colours are CSS custom properties on `<html data-theme="day|night" data-house="gryffindor|slytherin|ravenclaw|hufflepuff">`, the same pattern as `nitin_portfolio`'s `data-theme` / `data-ink`.

### Typography
- **Cinzel Decorative** — the name and section titles (engraved, storybook capitals)
- **Cinzel** — small caps labels, nav, buttons
- **Crimson Pro** — body text (bookish serif that stays readable)
- **IM Fell English** (italic) — "handwritten" accents, the quill letter

### Sections (mirrors nitin_portfolio's flow)
| # | Section | Wizarding label | Content |
| --- | --- | --- | --- |
| — | Hero | *Your letter has arrived* | Name with gold shimmer, typed rotating roles, mini moving portrait (photo) with an "of House …" plaque, self-writing quill letter, wax-seal stats, walking footprints |
| I | Experience | **The Chronicles** | Tabs for Pazcare, Organic Delight, Kanga Travel, Glammint Media; bullets, tags and a wax-seal metric |
| II | Career goal | **The Next Chapter** | Marketing, brand and growth strategy as the next step |
| III | Projects | **Enchantments & Research** | Churn & risk analysis (Power BI), published research paper, leadership |
| IV | Skills | **The Spellbook** | Six skill groups as book pages |
| V | Education | **The Academy** | MBA, BBA, certifications |
| VI | Contact | **Owl Post** | An owl flies in with a sealed letter; email (copy button), LinkedIn, résumé |

### Animation & interaction
- Scroll reveal ("ink appears") on every block — `RevealObserver`, same as nitin_portfolio
- Typed rotating role with a quill caret
- Quill letter in the hero writes itself line by line
- Count-up numbers inside wax seals
- Gold shimmer sweep across the name
- Dark mode: floating candles + twinkling stars; light mode: drifting gold dust
- Wand sparkle trail following the pointer (desktop only)
- **Golden Snitch** flutters across the screen every 20–30 s; catch it for 150 points to your house
- Moving portrait: the photo breathes gently with a magical sheen and orbiting sparkles
- Sorting Hat announcement when you change house
- Everything switches off under `prefers-reduced-motion`

### Accessibility & responsiveness
- Phone-first layout, 16px gutters, no horizontal scroll
- Theme menu is keyboard operable (Esc closes, `menuitemradio` roles), tabs use `tablist` / `tab` roles
- Colour pairs chosen for readable contrast in all 8 looks
