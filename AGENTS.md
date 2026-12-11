# AGENTS.md

Guide for coding agents in `sjdco`, the personal website at www.sjd.co.

## Snapshot

- Astro, fully static output (`output: "static"`), TypeScript strict.
- Plain CSS: CSS modules (`*.module.css`) next to each component, plus `src/styles/global.css` for the reset, design tokens and light/dark themes. No Tailwind.
- Content is in the repo, not a CMS: `src/data/site.ts` and the `projects` and `jobs` content collections (`src/content.config.ts`).
- Pinned GitHub repos (`repos` collection) are fetched at build time and need `GITHUB_TOKEN`; without it the section is skipped. Locally: `GITHUB_TOKEN=$(gh auth token) pnpm dev`.
- pnpm (pinned in `package.json`); Node from `.node-version`.
- oxlint (type-aware) and oxfmt.
- Deployed as an assets-only Cloudflare Worker (`wrangler.jsonc`). No server code.

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build: `pnpm build` (outputs `dist/`)
- Preview as Cloudflare serves it: `pnpm build && pnpm preview` (`wrangler dev`, http://localhost:8787)
- Lint: `pnpm lint`
- Format: `pnpm format` / `pnpm format:check`
- Typecheck: `pnpm check`
- Deploy: CI only. Pushes to `main` deploy production; each PR gets a Worker Preview named `pr-<number>` (URL in a PR comment), deleted when the PR closes. Never run `wrangler deploy`, `wrangler preview` or `wrangler login` locally.

## CI contract

On pull requests: `pnpm lint`, `pnpm format:check`, `pnpm check`, `pnpm build`. Run them before handing off.

## Conventions

- Theme: dark by default. `Layout.astro` applies a saved light preference before first paint (`localStorage` key `theme`); `.dark` on `<html>` switches the tokens in `global.css`.
- URLs have no trailing slash (`trailingSlash: "never"`, `build.format: "file"`).
- Short links and other redirects go in `public/_redirects`.
- Import with the `@/` alias for anything under `src/`.
- 4-space indent, width 100, double quotes; let oxfmt sort imports.
- Styles: one `Component.module.css` per component, imported as `styles` and used as `class={styles.name}`. Use the custom properties in `global.css` for colours and type sizes instead of hard-coding values.
- No runtime analytics scripts.
- Conventional commits.
