# annguyen.work

An's site: the portfolio, the creator page with its blog and media kit, and the proposal for brands.

All three share one design: blue, white and pastel, big type that stretches (Archivo), stacked rounded sheets and soft 3D objects. The games keep their own look.

## Run Locally

```bash
npm install
npm run dev
```

`npm run lint` checks the types, `npm run build` makes the site in `dist/`.

## Where Things Are

| Page | Text and numbers | Layout |
|---|---|---|
| `/` | `src/components/home/data.ts` | `src/components/home/` |
| `/kol/` | `src/components/kol/data.ts` | `src/components/kol/` |
| `/kol/series/<slug>/` | `public/kol/series/<slug>/article.md` | `src/components/kol/blog/` |
| `/proposal/` | `src/components/proposal/data.ts` | `src/components/proposal/` |

- **Follower counts** on all pages: `src/components/channels.ts`. Change the numbers and the date there, nowhere else.
- **Browser title, description and share picture** of `/` and `/proposal/`: `src/pages.ts`.
- **Colours and type**: `src/index.css`.
- **Shared pieces** (bar, phone menu, sheets, slanted panels, contact, motion, 3D objects): `src/components/kol/`.

## Publishing

A push to `main` publishes the site with GitHub Pages (`.github/workflows/deploy.yml`). The workflow also adds parts from other repos:

- `/saigon-drive/` and `/saigon-race/` from `saigon-drive` and `saigon-race`
- the older files of the proposal (`/proposal/design-system/`, `/proposal/downloads/`) from `kol-proposal`. The proposal page itself is in this repo.

## Adding Projects

A case study on the home page needs two things:

1. A folder `public/projects/<slug>/` with `cover.webp` (1400 px wide). To show PDFs, put them there too and list them in `manifest.json`, with the names for the tabs:

```json
{
  "files": ["part-1.pdf", "part-2.pdf"],
  "names": ["Report", "Presentation"]
}
```

2. One entry in the list `projects` in `src/components/home/data.ts`. With `action.href` the button opens that page. Without it, the button opens the PDFs.

A PDF may also end in `.bin`: download managers then leave it alone, and it still opens.

## Adding a KOL Post

A post at `/kol/series/<slug>/` needs two things:

1. A folder `public/kol/series/<slug>/` with `article.md` and its pictures (1200 px wide, `cover.jpg` at 1200 × 630).
2. One entry at the top of the list in `src/components/kol/posts.ts`. It makes the page, the card on `/kol`, the search result and the link preview.

`article.md` is plain markdown, plus a few blocks fenced with three backticks:

- `prompt`: text with a copy button. A `### 1. Name` line above it becomes the card's title.
- `compare`: before and after to drag. Three lines: picture before, picture after, caption.
- `file name.md`: a whole file to save or copy.
- `gate <slug>` or `gate-page <slug> <what it opens>`: the email box. The text inside is the free sample. The gift itself stays on the server, never in this repo.

`[[Label]](/link)` on its own line makes a big button.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- TailwindCSS 4
- Motion
- Lucide Icons
