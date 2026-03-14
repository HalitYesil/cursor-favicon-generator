---
name: pwa-favicon
description: Set up PWA icons (192×192, 512×512) and Web App Manifest. Use when the user asks for PWA icons, manifest icons, or to add 192/512 icons to the web app manifest.
---

# PWA favicon skill

## When to use

- User says "generate PWA icons", "add PWA icons", "manifest icons", "add 192 and 512 icons to manifest", or similar.

## Instructions

1. **Ensure 192×192 and 512×512 images exist.** If the user already ran the favicon generator script, `icon-192x192.png` and `icon-512x512.png` may already be in the output folder (e.g. `public/`). If not, run the favicon generator with a source image and the same output dir so these files are created.

2. **Locate or create the Web App Manifest.** Look for:
   - `manifest.json` or `site.webmanifest` in `public/`, root, or next to `index.html`.
   - Next.js: sometimes in `app/manifest.ts` or `app/manifest.js`, or a static file in `public/`.

3. **Add or update the `icons` array in the manifest.** The manifest should include at least:
   ```json
   "icons": [
     { "src": "/icon-192x192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
     { "src": "/icon-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" }
   ]
   ```
   Use paths that match where the files are served (e.g. root-relative `/icon-192x192.png` if they live in `public/`). For maskable icons, add a second entry with `"purpose": "maskable"` and the same or dedicated maskable assets if the user has them.

4. **Link the manifest in HTML.** Ensure the main HTML has:
   ```html
   <link rel="manifest" href="/manifest.json">
   ```
   (or `/site.webmanifest`). Add or fix this if missing.

5. **Confirm.** List the manifest path, the icons added, and that the link in HTML is correct.
