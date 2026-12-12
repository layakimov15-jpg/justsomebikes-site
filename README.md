# justsomebikes-site

Astro static site for JUSTSOMEBIKES (web companion to @justsomebikes).

- Content lives in `src/content/{explained,news,guides,gear}/*.md`. Publishing = commit a Markdown file.
- `npm run build` → static site in `dist/`. Deploy: Cloudflare Pages (build command `npm run build`, output `dist`).
- Hero illustration cards: add an entry to `scripts/heroes.json`, run `node scripts/hero.mjs`. Replace with official, credited press photos when available (`/public/img/<slug>/`, WebP, ≤1600px).
- Set the real domain in `astro.config.mjs` and `public/robots.txt`. Set the newsletter form action in `src/site.ts`.
- Rules: see `JUSTSOMEBIKES_blog_agent_brief.md` (brand, sourcing, affiliate disclosure) and `docs/JSB_content_playbook.md` (BLUF TL;DR first, honest curiosity hooks, one look, premium positioning). The playbook wins on conflicts.
