---
name: favicon-html-inject
description: Add or update favicon and apple-touch-icon link tags in HTML. Use when the user asks to add favicon links, insert favicon in HTML, or wire up favicon/apple-touch-icon in the head.
---

# Favicon HTML inject skill

## When to use

- User says "add favicon links", "add favicon to HTML", "insert favicon link tags", "add apple-touch-icon to my page", or similar.

## Instructions

1. **Locate the main HTML file.** Common paths:
   - `index.html` at project root (Vite, CRA, static sites).
   - `app/layout.tsx` or `app/layout.js` (Next.js App Router) — favicon can be in `app/` or linked from `public/`.
   - `pages/_document.tsx` or `_app.tsx` (Next.js Pages).
   - Any single entry HTML that contains `<head>`.

2. **Determine where favicon files are served from.** Usually the project's static root (e.g. `public/`, `static/`) so paths like `/favicon.ico` and `/apple-touch-icon.png` resolve. If the user already generated favicons, use the same base path.

3. **Add or update `<link>` tags inside `<head>`.** Insert (or merge) the following, adjusting paths if the project uses a base path:
   - Favicon ICO: `<link rel="icon" href="/favicon.ico" sizes="any">`
   - Favicon 32×32: `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">`
   - Apple touch: `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">`
   If the app uses a base URL (e.g. `BASE_URL`), prefix hrefs accordingly. Prefer root-relative paths (`/favicon.ico`) when the app is served from root.

4. **Avoid duplicates.** If the file already has `rel="icon"` or `rel="apple-touch-icon"`, update those elements instead of adding a second set.

5. **Confirm.** After editing, list the added or updated links so the user can verify.
