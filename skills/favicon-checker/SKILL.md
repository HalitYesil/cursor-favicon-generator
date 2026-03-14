---
name: favicon-checker
description: Check existing favicon setup — find favicon files, verify HTML link tags, and report missing sizes or references. Use when the user asks to check favicon, audit favicon, verify favicon setup, or find missing favicon sizes.
---

# Favicon checker skill

## When to use

- User says "check my favicon", "check favicon setup", "do I have all favicon sizes?", "audit favicon", "verify favicon links", or similar.

## Instructions

1. **Search for favicon files in the project.** Look for:
   - `favicon.ico`
   - `favicon-*.png`, `apple-touch-icon.png`, `icon-192x192.png`, `icon-512x512.png`
   - Common locations: `public/`, `static/`, `app/`, root.

2. **List what you found.** For each file found, note path and implied size (from filename or dimensions if you can infer). Note standard expected sizes: 16, 32, 48, 180 (apple-touch), 192, 512 (PWA).

3. **Check HTML for favicon and apple-touch-icon links.** Open the main entry (e.g. `index.html`, `app/layout.tsx`, `pages/_document.tsx`) and search for `rel="icon"`, `rel="apple-touch-icon"`. Report:
   - Which links exist and their `href` and `sizes` (if present).
   - Whether hrefs point to existing files (paths match the files you found).
   - Missing links (e.g. no apple-touch-icon, no 32x32 PNG).

4. **Optional: Web App Manifest.** If the project has `manifest.json` or `site.webmanifest`, check the `icons` array for 192 and 512 entries and whether those files exist.

5. **Summarize.** Give a short report: what's present, what's missing, and a suggestion (e.g. "Run the favicon generator script" or "Add link tags using the favicon-html-inject skill").
