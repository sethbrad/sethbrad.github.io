---
title: Building a Zero-Framework Mini Blog with SDS
date: 2026-12-24
summary: Keeping Markdown writing decoupled from the Seth Design System shell with a tiny build-time compiler and GitHub Actions.
tags: [sds, web, tooling]
draft: true
---

Most personal blogs don't need a full application framework. What they actually need is a clean split between **writing** (plain Markdown files with frontmatter) and **presentation** (the shared site shell, typography, and theme tokens).

## How this setup works

Every post lives under `content/posts/` as a standalone `.md` file with zero HTML or `<sds-*>` chrome inside it. At build time, `scripts/build-blog.mjs` compiles those files into static HTML wrapped in the shared SDS shell (`scripts/shell.mjs`):

```bash
# Build dist/ (pages, blog, and rss.xml)
pnpm run build

# Include draft: true posts locally
pnpm run build:drafts
```

> [!NOTE]
> Standard GitHub-style Markdown alerts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`) compile directly into native `<sds-callout>` components so the Markdown stays portable.

### What gets generated

| Output | Purpose |
| :--- | :--- |
| `dist/blog/index.html` | Chronological post index with client-side `grep:` and tag filtering |
| `dist/blog/<slug>/index.html` | Static post pages with per-post OpenGraph metadata and prev/next links |
| `dist/blog/posts.json` | Lightweight post metadata manifest |
| `dist/rss.xml` | Standard RSS 2.0 feed |

## Build-time syntax highlighting

Fenced code blocks are highlighted during the build with Shiki using dual light/dark CSS variables, which means zero runtime syntax-highlighting JavaScript and automatic theme switching when toggling between Glacier Slate light and dark modes:

```ts
export function estimateReadMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / 220));
}
```

> Writing in plain Markdown in Git keeps the publishing loop fast: add a file, run a one-second build, and push to `master`.
