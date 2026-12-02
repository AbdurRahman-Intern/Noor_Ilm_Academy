# Nur Al-Ilm Academy: website (frontend v1)

Multilingual (Dari, Pashto, Arabic, Urdu, English) website for an online Islamic academy.
React + Vite + TypeScript + Tailwind CSS v4, React Router, i18next, React Hook Form + Zod, Framer Motion.
Frontend only: no backend, no fake classroom, no fake login.

## Run

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck + production build into dist/
npm run preview      # serve the production build
npm run check:i18n   # confirm all 5 locale files have identical keys
```

## Before launch: replace placeholders

| What | Where |
|---|---|
| WhatsApp number, email, phone | `src/config/contact.ts` (WhatsApp number: digits only, with country code) |
| Academy name, tagline, description (per language) | `brand.*` in `src/locales/<lang>/translation.json` |
| Logo | put a file in `public/`, set `logoSrc` in `src/config/academy.ts` |
| Social links | `socialLinks` in `src/config/academy.ts` (empty = hidden) |
| Social sharing image | `ogImage` in `src/config/academy.ts` |
| Real teachers | `src/data/teachers.ts` + `teachers.items.*` in each locale (set `isDemo: false`) |
| Real testimonials | `src/data/testimonials.ts` + `testimonials.items.*` (set `isDemo: false`) |
| Course durations / pricing | add to the course text in the locale files when the academy decides them |

Sample teachers, testimonials and course outlines are badged or noted as sample content on the site.

## Adding a course

1. Add an entry to `src/data/courses.ts`.
2. Add `courses.items.<id>` (title, short, description, objectives o1-o3, topics t1-t4, prerequisites) to all five locale files.
3. Run `npm run check:i18n`.

## Translations

All five languages are complete and share the same keys. **Have native speakers review them before launch**,
especially Pashto and Urdu religious terminology. The Pashto and Dari files in particular were written
without a native reviewer.

## How it works

- **Language and direction**: `src/i18n` loads English up front and other languages on demand; the choice is saved in
  localStorage (`academy:v1:language`) and `<html lang dir>` updates on change. The UI uses CSS logical
  properties (`ms-`, `pe-`, `start-`, `end-`), so layouts mirror without per-component hacks.
- **WhatsApp**: `src/utils/whatsapp.ts` builds `wa.me` links; message templates are in the locale files (`whatsapp.*`),
  so messages are written in the selected language. The number lives only in `config/contact.ts`.
- **Contact form**: opens WhatsApp with a prefilled message (or offers email). Nothing is stored or sent by the site,
  and the UI says so.
- **Data layer**: UI calls `src/services/*` only. They are async, so swapping in `fetch()` for a Laravel API
  is a change to those two files. See `src/features/_future/README.md`.
- **Storage**: `src/utils/storage.ts` is namespaced, versioned and failure-safe. Only the language is stored.

## Deploying

It is a single-page app with clean URLs, so the host must fall back to `index.html`.
Included: `public/_redirects` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel).
For cPanel/Apache add a rewrite rule sending unknown paths to `/index.html`.
