# Project Files

One folder for each case study on the home page, and `cv/` for the CV.

```
<slug>/
├── cover.webp        # Picture on the card, 1400 px wide
├── manifest.json     # Lists the PDFs and the names of their tabs (only if there are PDFs)
└── *.pdf, *.bin      # The PDFs. `.bin` is a PDF that download managers leave alone
```

The text of each card is in `src/components/home/data.ts`. How to add one: see "Adding Projects" in the main README.
