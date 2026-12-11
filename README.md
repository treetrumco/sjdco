# sjd.co

My personal website, [www.sjd.co](https://www.sjd.co). A static [Astro](https://astro.build/) site deployed as an assets-only Cloudflare Worker.

## Run locally

- `pnpm install`
- `pnpm dev`, then open http://localhost:4321

To preview it as Cloudflare serves it: `pnpm build && pnpm preview` (http://localhost:8787).

## Editing content

There's no CMS; content lives in the repo:

- `src/data/site.ts`: name, subtitle, byline, technical skills, and which home page sections are shown
- `src/content/intro.md`: the intro paragraphs
- `src/content/projects/*.md` and `src/content/jobs/*.md`: one file per project or job, sorted by `order`
- `public/_redirects`: short links (`/sweather`, `/leatherbound`)

## Deployment

Pushes to `main` deploy to Cloudflare Workers. Each pull request gets a Worker Preview, with its URL in a PR comment.

The 2024 Next.js + Payload version of the site is tagged `v2024`.
