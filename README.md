# URL Shortener (React + Vite)

A simple, client-side URL shortener built with React 19, Vite 7, Material UI, and React Router. It lets you create short codes for URLs with a validity period, view simple statistics, and handle redirects by short code.

## Tech Stack

- React 19 + Vite 7
- React Router
- Material UI (MUI)
- UUID for ID generation

## Features

- Create a shortened URL with:
  - Original URL (must be `http://` or `https://`)
  - Validity period in minutes (positive integer)
  - Optional custom short code (alphanumeric)
- Prevent duplicates: custom codes must be unique
- Limit: up to 5 active shortened URLs at once
- View basic statistics page (list of shortened URLs and click counts)
- Redirect by visiting `/:shortCode`, incrementing click count if not expired

Note: Data is kept in-memory during a single browser session (no backend). Refreshing the page clears the list.

## Getting Started

Prerequisites:
- Node.js >= 20.19.0 (Vite 7 requires this). If you are on Node 20.17.0 you may see engine warnings.

Install dependencies:

```bash
npm ci
```

Start the dev server (defaults to port 3000):

```bash
npm run dev
```

Open the app at `http://localhost:3000`.

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Usage

1. Go to the Shortener page (`/`).
2. Enter a valid URL (starting with `http://` or `https://`).
3. Set validity in minutes (positive integer).
4. Optionally provide a custom alphanumeric short code.
5. Create the short URL and share the displayed short code/URL.
6. Visiting `/:shortCode` will redirect to the original URL if not expired; otherwise it will show an error.

## Routes

- `/` — Shortener page
- `/statistics` — Statistics page
- `/:shortCode` — Redirect handler

## Project Structure

```
url-shortener/
  src/
    App.jsx                # App shell, routing, state management
    components/
      URLShortenerPage.jsx # Form to create short URLs + list
      StatisticsPage.jsx   # Simple stats for created URLs
      RedirectHandler.jsx  # Handles visiting /:shortCode
    index.css
    main.jsx               # App bootstrap (React + Router)
  vite.config.js           # Vite configuration (port 3000)
  package.json             # Scripts and deps
  README.md                # This file
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Troubleshooting

- Engine warning for Vite 7: upgrade Node to >= 20.19.0.
- If the dev server doesn’t open automatically, navigate to `http://localhost:3000`.
- If redirects don’t work, ensure you’re visiting the correct `/:shortCode` and the link hasn’t expired.

## Notes

- This project is front-end only; shortening happens in-memory and is not meant for production use without a backend.
