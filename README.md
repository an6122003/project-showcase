# An's Portfolio — Personal Project Showcase

A neo-brutalist portfolio website showcasing projects and case studies.

## Run Locally

```bash
npm install
npm run dev
```

## Adding Projects

Each project has a folder in `public/projects/<slug>/`.  
To add PDF case study files:

1. Drop your PDF(s) into the relevant folder
2. Create a `manifest.json` listing them:

```json
{
  "files": ["part-1.pdf", "part-2.pdf"]
}
```

The portfolio will automatically pick up the files and display them in a PDF viewer modal.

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

## Project Structure

```
├── public/
│   └── projects/           # Project files (PDFs, images)
│       ├── zalopay-case-study/
│       ├── retrolab/
│       ├── ecommerce-auction/
│       └── rbac-system-design/
├── src/
│   ├── components/         # React components
│   ├── App.tsx             # Root component
│   ├── index.css           # Tailwind + design tokens
│   └── main.tsx            # Entry point
├── index.html
└── vite.config.ts
```

## Tech Stack

- React 19 + TypeScript
- Vite 6
- TailwindCSS 4
- Framer Motion
- Lucide Icons
