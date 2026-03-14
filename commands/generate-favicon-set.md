---
name: generate-favicon-set
description: Generate a full favicon set for the project from a source image (PNG/ICO and multiple sizes).
---

# Generate favicon set

This command creates a complete favicon set from a single source image.

## Steps

1. **Confirm source image.** Identify the project's logo or icon file (e.g. `logo.png`, `assets/icon.png`). If not specified, ask the user for the path.

2. **Confirm output directory.** Use the project's static asset folder (usually `public/` or `static/`). If the project has a different convention, use that.

3. **Install script dependencies (if needed).** In the Cursor Favicon Generator plugin directory, run:
   ```bash
   cd scripts && npm install && cd ..
   ```

4. **Run the generator.** From the **user's project root**, run the plugin script with the source image and output dir:
   ```bash
   node <path-to-plugin>/scripts/generate-favicons.js <source-image> [output-dir]
   ```
   Example:
   ```bash
   node ./scripts/generate-favicons.js ./logo.png ./public
   ```
   (Use the actual path to the plugin's `scripts/generate-favicons.js` if the plugin is installed elsewhere.)

5. **Verify output.** Check that the output directory contains:
   - `favicon.ico`
   - `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`
   - `apple-touch-icon.png`
   - `icon-192x192.png`, `icon-512x512.png`

6. **Optional.** Offer to add favicon `<link>` tags to the project's HTML (favicon-html-inject skill) or to run a favicon check (favicon-checker skill).
