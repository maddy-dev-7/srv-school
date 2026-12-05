# Sri Raam Vidyalaya Public School — homepage

Single-page homepage redesign for Sri Raam Vidyalaya Public School (CBSE, Affiliation No. 1931310),
Sri Raam Nagar, Pottaneri, Mettur Dam. Content and photographs come from the official site http://www.srvedu.in/.

Stack: Vite + React 19 + TypeScript, Motion (animation), Lucide icons, Tailwind v4 (preflight) with a
hand-written design system in `src/styles.css`.

```
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run images     # regenerate WebP images from assets-source/school (originals, not committed)
```

## Landing pages
Two React landing pages are built alongside the homepage (multi-page Vite build, see `vite.config.ts`):
- `/lp1/` — `lp1/index.html` → `src-lp1/` (SRV Group of Institutions, Sivakasi; images in `public/images/`)
- `/lp2/` — `lp2/index.html` → `src/` (this Sri Raam Vidyalaya homepage)

## Structure
- `src/data.ts` — every piece of school content (facts, stages, programmes, calendar, news, gallery). Edit here.
- `src/sections/` — the 17 homepage sections, in page order in `src/main.tsx`.
- `src/components/` — responsive `Img`, scroll `Reveal`, `Lightbox`.
- `public/img/` — optimised WebP photographs (+ `-sm` variants for small screens).

## Enquiry form
Set `VITE_ENQUIRY_ENDPOINT` (in `.env`) to a URL that accepts a JSON POST to submit enquiries to a server.
Success is shown only when that server answers 2xx. Without it, the form opens the visitor's email app
(addressed to sriraamcbse@gmail.com) with a WhatsApp alternative, and says plainly that nothing is sent
until they press Send.

## News & events
The "Coming up" list is generated from the 2026–27 academic calendar in `data.ts` and always shows the
next six dates. News cards are a plain array ready to be replaced by a CMS feed.
