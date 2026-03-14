# Cursor Favicon Generator

A **Cursor Plugin** that generates favicon sets from a source image, injects HTML link tags, and helps with PWA icon setup.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) [![Cursor Plugin](https://img.shields.io/badge/Cursor-Plugin-green.svg)](https://cursor.com/docs/plugins)

## Features

- **Favicon set generation** — Produce 16×16, 32×32, 48×48, 180×180 (Apple touch), 192×192, and 512×512 PNGs plus optional ICO from one source image.
- **Favicon generator skill** — Agent creates favicons when you say e.g. "Create a favicon from logo.png" or "Generate favicon set."
- **HTML link injection** — Skill to add or update `<link rel="icon">` and `rel="apple-touch-icon"` in your HTML.
- **Favicon checker** — Skill to audit existing favicon files and `<link>` tags and report missing sizes or references.
- **PWA icons** — Skill/command to ensure 192×192 and 512×512 icons and Web App Manifest `icons` are set up.

## Requirements

- **Cursor IDE** — The plugin runs inside Cursor.
- **Node.js 18+** — Required only if you use the favicon generation script (e.g. when the Agent runs it). Install dependencies with `npm install` in the plugin's `scripts/` directory (or as documented in [Script usage](#script-usage)).

## Installation

### From Cursor Marketplace

1. Open Cursor and go to the Plugins / Marketplace.
2. Search for **Cursor Favicon Generator** (or "favicon generator").
3. Click **Install**.

### Local / development

1. Clone the repository:

   ```bash
   git clone https://github.com/HalitYesil/cursor-favicon-generator.git
   cd cursor-favicon-generator
   ```

2. In Cursor, add the plugin locally: **Settings → Plugins → Add local plugin**, then select the `cursor-favicon-generator` folder.

3. To use the generation script, install dependencies:

   ```bash
   cd scripts && npm install && cd ..
   ```

## Usage

Tell the Cursor Agent what you want in natural language. Examples:

- **Create favicon set:**  
  *"Create a favicon from logo.png"* or *"Generate a favicon set from assets/logo.png and put it in public/"*
- **Check existing setup:**  
  *"Check my favicon setup"* or *"Do I have all favicon sizes and HTML links?"*
- **Add HTML links:**  
  *"Add favicon links to my HTML"* or *"Insert favicon and apple-touch-icon link tags in index.html"*
- **PWA icons:**  
  *"Generate PWA icons"* or *"Add 192 and 512 icons to my web app manifest"*

The Agent uses the plugin's skills and, when needed, runs the script in `scripts/` to generate image files.

## Script usage

You can run the favicon generator script yourself from the project that uses this plugin (or from the plugin repo).

**Signature:**

```bash
node path/to/cursor-favicon-generator/scripts/generate-favicons.js <source-image> [output-dir]
```

**Examples:**

```bash
# Output to ./public (default)
node scripts/generate-favicons.js ./logo.png

# Output to a specific directory
node scripts/generate-favicons.js ./assets/logo.png ./public
```

**Output files** (in `output-dir`):

- `favicon.ico` (multi-size: 16, 32, 48)
- `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`
- `apple-touch-icon.png` (180×180)
- `icon-192x192.png`, `icon-512x512.png` (PWA)

Ensure `scripts/node_modules` exists (run `npm install` inside `scripts/`) before running the script.

## Project structure

| Path | Description |
|------|-------------|
| `.cursor-plugin/` | Plugin manifest (`plugin.json`). |
| `rules/` | Cursor rules (e.g. favicon best practices, project conventions). |
| `skills/` | Agent skills: favicon generator, HTML inject, favicon checker, PWA. |
| `commands/` | Agent-executable commands (e.g. generate favicon set, PWA icons). |
| `scripts/` | Node script and `package.json` for generating favicon files. |
| `assets/` | Plugin logo and static assets. |

## Configuration

No configuration is required. The Agent uses the plugin's rules and skills automatically. The script only needs a source image path and an optional output directory.

## Troubleshooting

- **"Script not found" or path errors**  
  Run the script from the correct working directory. Use the full path to `scripts/generate-favicons.js` if you're not in the plugin root. The Agent should use the path relative to the project or plugin root.

- **Sharp / native module errors**  
  Ensure Node.js is 18+ and run `npm install` (and if needed `npm rebuild`) inside `scripts/`. On some systems, build tools are required for native addons.

- **Favicon not showing in browser**  
  Check that HTML `<link>` hrefs point to the actual file paths (e.g. `/favicon.ico` or `./favicon.ico`). Hard-refresh or clear cache; some browsers cache favicons aggressively.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to open issues, branch naming, and pull request process.

## License

This project is licensed under the [MIT License](LICENSE).

## Links

- [Cursor Plugins](https://cursor.com/docs/plugins)
- [Building Cursor Plugins](https://cursor.com/docs/plugins/building)
- [Publish a plugin](https://cursor.com/marketplace/publish)
- [Repository](https://github.com/HalitYesil/cursor-favicon-generator)
