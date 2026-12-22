# Men Space Africa – Website + light CMS

React (Vite + TypeScript + Tailwind v4) front-end with a tiny Express API that powers the admin CMS.
No database – content lives in `server/data/content.json`, messages in `server/data/messages.json`, uploads in `server/data/uploads/`.

## Run it

```bash
npm install
npm run dev        # website → http://localhost:5173   API → http://localhost:4000
```

Admin panel: **http://localhost:5173/admin** (password defaults to `menspace2026`).

## Before going live

```bash
# PowerShell
$env:ADMIN_PASSWORD = "a-long-private-password"
npm run build
npm start          # serves the built site + API on http://localhost:4000
```

Set `ADMIN_PASSWORD` (and optionally `JWT_SECRET`, `PORT`) as environment variables on the host.
Back up the `server/data/` folder – it *is* the database.

## What the CMS can edit

| Tab | Controls |
| --- | --- |
| Site & text | Hero headline/picture, about, vision, mission, quote banner, contact details |
| Focus areas | The 7 programme cards (title, icon, text, order) |
| Core values | The 5 values |
| Get involved | The 4 support cards (each pre-selects a topic in the contact form) |
| Stories | News posts (draft / published, cover image) |
| Events | Upcoming events (past ones hide automatically; section hidden when empty) |
| Team | Team members (section hidden when empty) |
| Messages | Contact-form submissions, with reply-by-email |
| Images | Upload / delete pictures |

## Brand

Sampled from the logo and organisation-profile letterhead (see `src/index.css`):

| Token | Hex | Use |
| --- | --- | --- |
| `brand-500` | `#FF6B35` | Letterhead orange – buttons, rules, headings accents |
| `brand-400` | `#FF8A57` | Logo coral – map, highlights on dark |
| `charcoal` | `#484848` | Logo wordmark grey – body text, dark sections |
| `cream` / `sand` | `#FFF9F4` / `#F6EADF` | Warm page backgrounds |
| `mist` | `#F2F2F2` | Letterhead info panel |

Fonts: **Barlow Condensed** (display, echoes the logo lettering) + **Inter** (body).

## Images

`npm run assets` regenerates `public/images/*` from the raw files in the parent folder
(logo with transparent background, logo mark, optimised WebP photos).
Photos on the page are rendered through the `<Photo>` component (`src/components/ui.tsx`) so they share
one look: orange colour wash, arch/blob masks and an offset outline.

## Structure

```
server/index.ts        Express API (auth, content, uploads, messages)
src/content/default.json   Starter content (also the offline fallback)
src/pages/Home.tsx     All homepage sections
src/components/        Layout, AfricaMap (d3-geo), ContactForm, ui kit
src/admin/             Admin CMS (lazy-loaded at /admin)
```
