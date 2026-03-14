# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-03-14

### Added

- Initial release.
- Plugin manifest and structure (rules, skills, commands, scripts, assets).
- **Favicon generator skill** — Generate favicon set from a source image (PNG/ICO, multiple sizes).
- **Favicon HTML inject skill** — Add or update `<link rel="icon">` and `rel="apple-touch-icon"` in HTML.
- **Favicon checker skill** — Audit existing favicon files and HTML references.
- **PWA favicon skill** — Help with 192×192 / 512×512 icons and Web App Manifest.
- **Commands:** `generate-favicon-set`, `pwa-icons`.
- **Rules:** Favicon best practices, project conventions (e.g. `public/`, `static/`).
- **Script:** `scripts/generate-favicons.js` (Node + Sharp) for 16/32/48/180/192/512 PNG and ICO.
- README, CONTRIBUTING, SECURITY, LICENSE, .gitignore.
- GitHub issue and PR templates.
