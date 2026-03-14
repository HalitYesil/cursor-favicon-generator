# Contributing to Cursor Favicon Generator

Thank you for considering contributing. Here’s how to get started.

## How to contribute

- **Bug reports and feature requests** — Open an issue using the GitHub issue templates (Bug report / Feature request).
- **Code and docs** — Open a pull request from a branch; we’ll review and merge.

## Development setup

1. Fork and clone the repo:
   ```bash
   git clone https://github.com/HalitYesil/cursor-favicon-generator.git
   cd cursor-favicon-generator
   ```

2. Install script dependencies (for favicon generation):
   ```bash
   cd scripts && npm install && cd ..
   ```

3. In Cursor: **Settings → Plugins → Add local plugin** and select the cloned folder. This loads the plugin so you can test rules, skills, and commands.

## Branch naming

- `feature/short-description` — New features (e.g. `feature/emoji-favicon`).
- `fix/short-description` — Bug fixes (e.g. `fix/ico-generation`).

## Pull request process

1. Create a branch from `main` (or default branch).
2. Make your changes. Keep rules and skills in sync: ensure `.mdc` and `SKILL.md` files have valid YAML frontmatter (`name`, `description`, etc.).
3. Update [CHANGELOG.md](CHANGELOG.md) under **Unreleased** (or a new version) with Added / Changed / Fixed as needed.
4. If you changed user-facing behavior or script usage, update [README.md](README.md).
5. Test locally: add the plugin in Cursor and run through the relevant flow (e.g. “generate favicon set”, “check favicon setup”).
6. Open a PR with a clear title and description. The PR template checklist will remind you about CHANGELOG and docs.

## Code and consistency

- **Node.js** — Scripts target Node 18+. Avoid breaking changes for supported versions.
- **Rules and skills** — Keep frontmatter complete (`description`, `name` where required). Use kebab-case for `name` and `description` fields.
- **Changelog** — Every user-facing change should be reflected in CHANGELOG.md (Added / Changed / Fixed / Security).

If you have questions, open an issue and we’ll help.
