# sethbrad.github.io

Personal portfolio, project log, and mini blog built with the **Seth Design System (SDS)** — static HTML/CSS and pre-bundled Lit 3 Web Components generated from plain Markdown so all site & blog content stays cleanly separated from the SDS shell.

## Structure

- `content/pages/` — Markdown sources for the main site pages (`about.md`, `experience.md`, `projects.md`).
- `content/posts/` — Plain Markdown blog posts (`*.md`) with YAML frontmatter (`title`, `date`, `summary`, `tags`, `draft`).
- `portfolio/` — Static source assets (`assets/sds/`, `css/`, `js/`).
- `scripts/` — Reusable SDS page shell (`shell.mjs`) and unified Markdown -> HTML/RSS compiler (`build.mjs`).
- `dist/` — Build output (gitignored) deployed to GitHub Pages.
- `old/` — Original 2022 static HTML + `98.css` site, archived for posterity.

## Writing a Post

Create a Markdown file in `content/posts/` (for example `content/posts/2026-12-25-my-note.md`):

```markdown
---
title: My Post Title
date: 2026-12-25
summary: Short description shown in the blog index, RSS feed, and link previews.
tags: [notes, engineering]
draft: false
---

Write standard Markdown here. Fenced code blocks are highlighted at build time,
and GitHub-style alerts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`)
compile into `<sds-callout>` components automatically.
```

Posts with `draft: true` are kept in Git but excluded from production builds.

## Local Build & Preview

```bash
pnpm install
pnpm run lint:md      # lints content/**/*.md and README.md
pnpm run lint:md:fix  # auto-fixes safe Markdown lint issues
pnpm run build        # compiles content/ + portfolio/ assets -> dist/
pnpm run serve        # serves dist/ on http://localhost:8000
```

Use `pnpm run build:drafts` locally to preview posts marked `draft: true`. Pushing to `master` automatically runs `pnpm run build` and deploys `dist/` via GitHub Actions.
