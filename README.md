# biyury.me

Personal portfolio and weekly blog archive for **biyury** — a static, dark-mode minimal blog built with [Astro](https://astro.build) (`IBM Plex Sans` + `IBM Plex Mono`) and deployed to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Build the production site:

```bash
npm run build
npm run preview
```

## Personalizing Your Site

1. **Links & Email:** Edit `src/config/site.ts`.
2. **Homepage Bio & Lists:** Edit `src/pages/index.astro`.
3. **Logo:** Replace `public/logo.svg` (or update the image path in `src/layouts/BaseLayout.astro` if you use a `.png`).

## Publishing a Weekly Article

Create a new Markdown file in `src/content/writing/` (for example `src/content/writing/my-post.md`):

```markdown
---
title: "your article title"
subtitle: "optional subtitle"
description: "1-2 sentence summary shown on the Writing page"
date: 2026-12-16
category: "AI & Society" # "AI & Society" | "Deep Dives" | "Projects"
---

Write your post here with a footnote[^1], inline math $x^2$, or an image:

![Alt text](/images/my-image.png)
*Optional image caption*

[^1]: Citation text here.
```

To link directly to an external post (such as Substack) from the Writing list, add `externalUrl: "https://..."` to the frontmatter.

## Deploying to `biyury.me` on GitHub Pages

1. Push this repo to GitHub on the `main` branch.
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Under **Custom domain**, enter `biyury.me` (already saved in `public/CNAME`) and enable **Enforce HTTPS** once DNS propagates.
4. At your domain registrar for `biyury.me`, configure GitHub Pages DNS records:
   - Four `A` records for `@` pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optional `CNAME` record for `www` pointing to `<your-github-username>.github.io`.
