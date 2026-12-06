# Personal site

Source for Venkataraman Natarajan Iyer's personal research site, built with [Astro](https://astro.build).
All content lives in plain text files. You never have to touch the layout to update the site.

## Where everything lives

| To change… | Edit |
| --- | --- |
| Name, photo, links (email, CV, Scholar, GitHub…), placeholder marking | `src/config.ts` |
| News on the home page | `src/content/news.yaml` (newest first) |
| Projects and papers | one file each in `src/content/work/` |
| Journey timeline | `src/content/journey.yaml` |
| Quotes from recognition letters | `src/content/recognition.yaml` |
| Beliefs page | `src/content/beliefs.yaml` |
| Blog posts | one file each in `src/content/writing/` |
| Bio paragraphs on the home page | `src/pages/index.astro` (the two `<p>` blocks under "I work on…") |
| Colours | top of `src/styles/global.css` |
| Images, GIFs, CV PDF | drop them into `public/` (e.g. `public/media/port.gif`, `public/cv.pdf`) |

### Add a project or paper

Copy any file in `src/content/work/`, rename it (the file name becomes the URL, e.g. `my-project.md` → `/work/my-project/`) and edit the top section:

```yaml
---
title: My project
kind: system            # system, paper or project
summary: One or two sentences shown in the list.
period: 2026
org: Venti Technologies # optional
status: Deployed        # optional
authors: Venkataraman Natarajan Iyer, Co Author   # papers; your name is bolded
venue: CVPR 2027        # papers
image: /media/my-project.gif   # optional, file in public/media/
links:
  - label: arXiv
    url: https://arxiv.org/abs/xxxx.xxxxx
featured: true          # show on the home page
order: 3                # smaller comes first
hasPage: true           # false = list row only, no case-study page
---

The case study goes here in Markdown.
```

### Placeholders

Anything with `placeholder: true` gets a dashed orange outline and a "Placeholder" tag, so you can see at a glance what still needs real content.
Remove the flag item by item as you confirm things. Before you share the site, set `showPlaceholders: false` in `src/config.ts`:
that hides the tags and any links you haven't filled in yet.

### Writing

Posts in `src/content/writing/` with `draft: true` are never published. The Writing link appears in the menu automatically once at least one post is published.

## Run it on your computer

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # production build into dist/
```

## Put it online (free, GitHub Pages)

1. Create a GitHub repository, e.g. `<your-username>.github.io`, and push this folder to its `main` branch.
2. In the repository: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Every push to `main` now rebuilds and publishes the site (see `.github/workflows/deploy.yml`).
   You can also edit files straight on github.com; saving a change there redeploys too.

### Use your own domain

1. Buy the domain (Cloudflare Registrar or Porkbun are cheap and simple).
2. In the repository: Settings → Pages → Custom domain → enter it, and tick "Enforce HTTPS" once it's available.
3. At your registrar, add the DNS records GitHub shows you (four `A` records for the root domain, or a `CNAME` to `<your-username>.github.io` for `www`).
4. Set `site:` in `astro.config.mjs` to your domain.

## Before you share it

- Check every Venti description with Venti before publishing, especially anything close to the patent filing. Keep case studies at the level of ideas.
- Only quote recognition letters with the writer's permission.
- Replace the placeholder beliefs with your own words.
