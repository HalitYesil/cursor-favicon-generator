---
name: favicon-generator
description: Generate favicon sets from a source image. Use when the user asks to create a favicon, add a favicon, generate a favicon set, or produce multiple icon sizes from a logo or image.
---

# Favicon Generator Skill

## When to use

- User says "create a favicon", "add a favicon", "generate favicon set", "create favicons from logo", or similar.
- User wants multiple favicon sizes (16, 32, 48, 180, 192, 512) from a single source image.

## Instructions

1. **Identify the source image.** Ask the user for the path to the logo or image (e.g. `logo.png`, `assets/logo.png`). If the project has an obvious logo (e.g. in `assets/`, `public/`, or root), suggest it and confirm.

2. **Choose the output directory.** Based on project structure, pick the right folder:
   - `public/` for most apps (Vite, CRA, Next.js static assets).
   - `static/` for static site generators.
   - Confirm with the user if unclear.

3. **Run the favicon generation script.** The plugin provides a Node script that uses Sharp and to-ico. From the **project root** (the repo where the user is working), run:
   - If the plugin is installed (e.g. from Marketplace), the script may live in the plugin directory. In that case, use the path to the plugin's `scripts/generate-favicons.js`, or instruct the user to run it from the plugin clone.
   - **Typical usage when plugin is used as local clone:**
     ```bash
     node path/to/cursor-favicon-generator/scripts/generate-favicons.js <source-image> [output-dir]
     ```
   - **Example:**
     ```bash
     node scripts/generate-favicons.js ./logo.png ./public
     ```
   - Ensure `scripts/` has dependencies installed: `cd scripts && npm install` (in the plugin repo). When the user runs from their project, they may need to run the script with the full path to the plugin's `scripts/generate-favicons.js` and ensure the plugin's `scripts/node_modules` exists (npm install in plugin's scripts folder).

4. **Summarize output.** After the script runs, list the created files:
   - `favicon.ico` (16, 32, 48)
   - `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`
   - `apple-touch-icon.png` (180×180)
   - `icon-192x192.png`, `icon-512x512.png` (PWA)

5. **Optional next step.** Suggest adding `<link>` tags to HTML (use the favicon-html-inject skill) or checking the setup (favicon-checker skill) if the user wants.
