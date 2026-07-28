# Dr. Aromal & Dr. Parvathy — Wedding Invitation Site

A premium, interactive wedding invitation microsite built from the project plan:
React + Vite, Tailwind CSS, Framer Motion, deployed to GitHub Pages, with RSVP
collected silently through a Google Form into Google Sheets.

## What's built

- **Sealed Envelope Intro** — tap the wax seal to open the invitation
- **Hero** — full-screen couple names with an ornamental gopuram-inspired divider
- **Ceremony** — Guruvayoor Sree Krishna Temple, 13 September 2026
- **Reception** — Aromal's Residence, 15 September 2026
- **Interactive Gallery** — placeholder tiles ready for real photos
- **Embedded Map** — centered on the venue coordinates (9.0404430, 76.7031980)
- **RSVP Form** — posts silently to Google Forms → Google Sheets, no backend
- **Thank You animation** — plays after RSVP submission
- **Footer**

Design direction: a Kerala kasavu palette (ivory, temple gold, kumkum maroon,
palm green), `Marcellus` display type with `Cormorant SC` for the couple's
signature line, and `Jost` for body text. A recurring gopuram-silhouette motif
ties the sections together instead of generic dividers.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build       # production build → dist/
npm run preview     # preview the production build locally
```

## Before you deploy — your checklist

These match the "Current Status" items from the project plan that still need
real information:

1. **Connect the Google Form.**
   - Create a Google Form with fields: Name, Attending, Number of Guests, Message.
   - Open the *live* form → right-click → Inspect → find the `<form>` tag's
     `action` URL (ends in `/formResponse`) and each field's
     `name="entry.##########"`.
   - Paste these into `src/components/RSVP.jsx` at the top
     (`GOOGLE_FORM_ACTION` and `ENTRY_IDS`).
   - In the Form's Settings, link a Google Sheet under **Responses → Link to Sheets**.

2. **Replace placeholder images.**
   - Add photos to `public/gallery/` (or `src/assets/`) and swap them into
     `src/components/Gallery.jsx` (each tile currently shows "Photo coming soon").

3. **Fine-tune animations** if you want the envelope timing, scroll reveals,
   or petal-fall in `ThankYou.jsx` adjusted.

4. **Set the GitHub Pages base path.**
   - In `vite.config.js`, set `base: '/<your-repo-name>/'` to match your repo,
     or `base: '/'` if deploying to a custom domain or a `username.github.io` repo.

## Deploying to GitHub Pages

**Option A — GitHub Actions (recommended, included):**
1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main` — `.github/workflows/deploy.yml` will build and deploy automatically.

**Option B — manual, with `gh-pages`:**
```bash
npm run build
npm run deploy
```
This pushes `dist/` to a `gh-pages` branch, which you then select as the Pages source.

## Project structure

```
src/
  App.jsx                 orchestrates the envelope intro + page sections
  components/
    EnvelopeIntro.jsx      signature open-the-invitation moment
    Hero.jsx
    Events.jsx              ceremony + reception cards
    Gallery.jsx
    MapSection.jsx
    RSVP.jsx
    ThankYou.jsx
    Footer.jsx
    Ornament.jsx            recurring gopuram-silhouette motif
```

##thank you
