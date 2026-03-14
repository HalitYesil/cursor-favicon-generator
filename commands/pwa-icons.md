---
name: pwa-icons
description: Generate and wire up PWA icons (192×192, 512×512) and Web App Manifest icons array.
---

# PWA icons command

This command ensures the project has PWA-ready icons and that the Web App Manifest references them.

## Steps

1. **Generate or confirm 192×192 and 512×512 icons.** If the project does not yet have `icon-192x192.png` and `icon-512x512.png` in the static output folder (e.g. `public/`), run the favicon generator script with a source image and that output dir so these files are created (see generate-favicon-set command or favicon-generator skill).

2. **Find or create the Web App Manifest.** Look for `manifest.json` or `site.webmanifest` in the project (often in `public/` or root). If none exists, create one with at least `name`, `short_name`, and `icons`; place it where the app serves static files.

3. **Set the `icons` array.** Ensure the manifest contains:
   - `src`: path to the icon (e.g. `/icon-192x192.png`, `/icon-512x512.png`).
   - `sizes`: `"192x192"` and `"512x512"`.
   - `type`: `"image/png"`.
   - `purpose`: `"any"` (and optionally `"maskable"` if the user has maskable assets).

4. **Link the manifest in HTML.** In the main entry (e.g. `index.html`, or layout that renders `<head>`), add or verify:
   ```html
   <link rel="manifest" href="/manifest.json">
   ```

5. **Summarize.** Report where the icons and manifest live and that the manifest link is present.
