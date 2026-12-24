#!/usr/bin/env node
// @ts-check
/**
 * Unified build-time Markdown -> SDS static site & blog compiler.
 *
 * Copies static assets from `portfolio/` into `dist/`, then compiles:
 *   - content/pages/*.md   -> dist/<output> (index.html, experience.html, projects.html, ...)
 *   - content/posts/*.md   -> dist/blog/index.html, dist/blog/<slug>/index.html,
 *                             dist/blog/posts.json, dist/rss.xml
 *
 * Usage:
 *   node scripts/build.mjs [--drafts]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { Marked } from 'marked';
import { createHighlighter } from 'shiki';
import { SITE, escapeHtml, renderSdsShell } from './shell.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PAGES_DIR = path.join(ROOT, 'content', 'pages');
const POSTS_DIR = path.join(ROOT, 'content', 'posts');
const STATIC_DIR = path.join(ROOT, 'portfolio');
const OUT_DIR = path.join(ROOT, 'dist');
const BLOG_OUT_DIR = path.join(OUT_DIR, 'blog');
const RSS_OUT_FILE = path.join(OUT_DIR, 'rss.xml');

const includeDrafts = process.argv.includes('--drafts') || process.env.INCLUDE_DRAFTS === '1';

const CALLOUT_MAP = {
  NOTE: { tone: 'info', heading: 'note' },
  TIP: { tone: 'ok', heading: 'tip' },
  IMPORTANT: { tone: 'info', heading: 'important' },
  WARNING: { tone: 'warn', heading: 'warning' },
  CAUTION: { tone: 'err', heading: 'caution' },
};

/** @param {string} text */
function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** @param {string} rawText */
function estimateReadMinutes(rawText) {
  const words = rawText
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

/** @param {Date | string} dateInput */
function normalizeDate(dateInput) {
  if (dateInput instanceof Date && !Number.isNaN(dateInput.getTime())) {
    return dateInput.toISOString().slice(0, 10);
  }
  const str = String(dateInput || '').trim();
  const match = str.match(/^(\d{4}-\d{2}-\d{2})/);
  if (match) return match[1];
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return '1970-01-01';
}

/** @param {string} isoDate */
function formatRfc822(isoDate) {
  return new Date(`${isoDate}T12:00:00Z`).toUTCString();
}

/** @param {string} xml */
function escapeXml(xml) {
  return String(xml)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Split a Markdown document on headings of a specific depth (e.g. `## ` or `### `),
 * ignoring lines inside fenced code blocks.
 *
 * @param {string} markdown
 * @param {number} level
 * @returns {{ intro: string; sections: Array<{ title: string; body: string }> }}
 */
function splitByHeading(markdown, level) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const headingRe = new RegExp(`^#{${level}}\\s+(.+?)\\s*$`);
  let inFence = false;
  let currentTitle = null;
  /** @type {string[]} */
  const introLines = [];
  /** @type {Array<{ title: string; lines: string[] }>} */
  const sections = [];

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
    }

    if (!inFence) {
      const m = line.match(headingRe);
      if (m) {
        currentTitle = m[1];
        sections.push({ title: currentTitle, lines: [] });
        continue;
      }
    }

    if (currentTitle === null) {
      introLines.push(line);
    } else {
      sections[sections.length - 1].lines.push(line);
    }
  }

  return {
    intro: introLines.join('\n').trim(),
    sections: sections.map((s) => ({ title: s.title, body: s.lines.join('\n').trim() })),
  };
}

/**
 * Create a Markdown renderer with build-time Shiki highlighting,
 * responsive `.sds-table-wrap` tables, heading IDs, and GFM alerts -> `<sds-callout>`.
 *
 * @param {import('shiki').Highlighter} highlighter
 */
function createMarkdownRenderer(highlighter) {
  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const id = slugify(inner);
        return `<h${depth} id="${escapeHtml(id)}">${inner}</h${depth}>\n`;
      },

      code({ text, lang }) {
        const rawLang = (lang || '').trim().split(/\s+/)[0].toLowerCase();
        if (rawLang) {
          try {
            return highlighter.codeToHtml(text, {
              lang: rawLang,
              themes: { light: 'github-light', dark: 'github-dark' },
              defaultColor: false,
            });
          } catch {
            // Fall through to plain code block for unsupported languages
          }
        }

        return `<pre><code>${escapeHtml(text)}</code></pre>\n`;
      },

      table(token) {
        const headerCells = token.header
          .map((cell, idx) => {
            const align = token.align[idx] ? ` style="text-align: ${token.align[idx]};"` : '';
            return `<th${align}>${this.parser.parseInline(cell.tokens)}</th>`;
          })
          .join('');

        const bodyRows = token.rows
          .map((row) => {
            const cells = row
              .map((cell, idx) => {
                const align = token.align[idx] ? ` style="text-align: ${token.align[idx]};"` : '';
                return `<td${align}>${this.parser.parseInline(cell.tokens)}</td>`;
              })
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('\n');

        return `<div class="sds-table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
      },

      blockquote({ tokens }) {
        const rendered = this.parser.parse(tokens);
        const alertMatch = rendered.match(
          /^<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:<br\s*\/?>|\s+)([\s\S]*?)<\/p>([\s\S]*)$/
        );
        if (alertMatch) {
          const kind = /** @type {keyof typeof CALLOUT_MAP} */ (alertMatch[1]);
          const cfg = CALLOUT_MAP[kind];
          const firstParagraph = alertMatch[2].trim();
          const rest = alertMatch[3].trim();
          const inner = rest ? `<p>${firstParagraph}</p>\n${rest}` : firstParagraph;
          return `<sds-callout tone="${cfg.tone}" heading="${cfg.heading}">${inner}</sds-callout>\n`;
        }
        return `<blockquote>\n${rendered}</blockquote>\n`;
      },
    },
  });

  return marked;
}

/**
 * Render an array of `<sds-badge>` entries (strings or `{ label, tone, bracketed, dot }`).
 * @param {Array<string | { label: string; tone?: string; bracketed?: boolean; dot?: boolean }>} badges
 */
function renderBadges(badges) {
  if (!Array.isArray(badges) || badges.length === 0) return '';
  const items = badges.map((item) => {
    const cfg = typeof item === 'string' ? { label: item } : item;
    const attrs = [
      cfg.tone ? `tone="${escapeHtml(cfg.tone)}"` : '',
      cfg.bracketed ? 'bracketed' : '',
      cfg.dot ? 'dot' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `<sds-badge${attrs ? ` ${attrs}` : ''}>${escapeHtml(cfg.label)}</sds-badge>`;
  });
  return `<div class="sds-row">\n            ${items.join('\n            ')}\n          </div>`;
}

/**
 * Render an array of `<sds-button>` action links.
 * @param {Array<{ label: string; href: string; variant?: string }>} actions
 */
function renderActions(actions) {
  if (!Array.isArray(actions) || actions.length === 0) return '';
  const items = actions.map((a) => {
    const variant = a.variant ? ` variant="${escapeHtml(a.variant)}"` : '';
    return `<sds-button${variant} href="${escapeHtml(a.href)}">${escapeHtml(a.label)}</sds-button>`;
  });
  return `<div class="sds-row">\n            ${items.join('\n            ')}\n          </div>`;
}

/**
 * Render an array of `<sds-stat>` blocks.
 * @param {Array<{ label: string; value: string; delta?: string; tone?: string }>} stats
 */
function renderStats(stats) {
  if (!Array.isArray(stats) || stats.length === 0) return '';
  const items = stats.map((s) => {
    const delta = s.delta ? ` delta="${escapeHtml(s.delta)}"` : '';
    const tone = s.tone ? ` tone="${escapeHtml(s.tone)}"` : '';
    return `<sds-stat label="${escapeHtml(s.label)}" value="${escapeHtml(s.value)}"${delta}${tone}></sds-stat>`;
  });
  return `<div class="site-stat-grid">\n            ${items.join('\n            ')}\n          </div>`;
}

/**
 * Render a links panel (`contact.index`).
 * @param {{ heading?: string; meta?: string; items?: Array<{ label: string; text: string; href: string }> }} panel
 */
function renderLinksPanel(panel) {
  if (!panel || !Array.isArray(panel.items) || panel.items.length === 0) return '';
  const rows = panel.items
    .map((item) => {
      const isExternal = /^https?:\/\//i.test(item.href);
      const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `          <li class="entry-item">
            <span class="sds-mono">${escapeHtml(item.label)}</span>
            <a href="${escapeHtml(item.href)}"${target}>${escapeHtml(item.text || item.href)}</a>
          </li>`;
    })
    .join('\n');

  const heading = escapeHtml(panel.heading || 'links.index');
  const metaAttr = panel.meta ? ` meta="${escapeHtml(panel.meta)}"` : '';

  return `      <sds-panel heading="${heading}"${metaAttr}>
        <ul class="entry-list">
${rows}
        </ul>
      </sds-panel>`;
}

/**
 * Render a Markdown page using `layout: panels` (default).
 *
 * @param {Record<string, any>} data
 * @param {string} content
 * @param {Marked} marked
 */
function renderPanelsPage(data, content, marked) {
  const { intro, sections } = splitByHeading(content, 2);
  const panels = [];

  // 1. Intro panel
  const introBlocks = [];
  if (data.eyebrow || data.headline || data.title) {
    const eyebrowHtml = data.eyebrow
      ? `<div class="sds-eyebrow">${escapeHtml(data.eyebrow)}</div>\n            `
      : '';
    const headline = escapeHtml(data.headline || data.title);
    introBlocks.push(`<div>\n            ${eyebrowHtml}<h1 style="margin-top: 0.25rem;">${headline}</h1>\n          </div>`);
  }

  if (intro) {
    const introHtml = /** @type {string} */ (marked.parse(intro)).trim();
    introBlocks.push(`<div class="sds-prose">\n${introHtml}\n          </div>`);
  }

  const badgesHtml = renderBadges(data.badges);
  if (badgesHtml) introBlocks.push(badgesHtml);

  const statsHtml = renderStats(data.stats);
  if (statsHtml) {
    introBlocks.push('<hr class="sds-divider" style="margin: 0;" />');
    introBlocks.push(statsHtml);
  }

  const introActionsHtml = renderActions(data.actions);
  if (introActionsHtml) {
    introBlocks.push('<hr class="sds-divider" style="margin: 0;" />');
    introBlocks.push(introActionsHtml);
  }

  const introHeading = escapeHtml(data.heading || `${slugify(data.title || 'page')}.md`);
  const introMeta = data.meta ? ` meta="${escapeHtml(data.meta)}"` : '';
  panels.push(`      <sds-panel heading="${introHeading}"${introMeta}>
        <div class="sds-stack">
          ${introBlocks.join('\n\n          ')}
        </div>
      </sds-panel>`);

  // 2. Section panels (each `## Heading`)
  const sectionConfigMap = data.sections || {};
  for (const section of sections) {
    const cfg = sectionConfigMap[section.title] || {};
    const heading = escapeHtml(cfg.heading || `${slugify(section.title)}.md`);
    const metaAttr = cfg.meta ? ` meta="${escapeHtml(cfg.meta)}"` : '';
    const bodyHtml = /** @type {string} */ (marked.parse(section.body)).trim();
    const actionsHtml = renderActions(cfg.actions);

    const innerParts = [`<div class="sds-prose">\n${bodyHtml}\n          </div>`];
    if (actionsHtml) {
      innerParts.push('<hr class="sds-divider" style="margin: 0;" />');
      innerParts.push(actionsHtml);
    }

    panels.push(`      <sds-panel heading="${heading}"${metaAttr}>
        <div class="sds-stack" style="gap: var(--sds-space-3);">
          ${innerParts.join('\n\n          ')}
        </div>
      </sds-panel>`);
  }

  // 3. Optional links panel
  if (data.linksPanel) {
    panels.push(renderLinksPanel(data.linksPanel));
  }

  return panels.join('\n\n');
}

/**
 * Pick an SDS badge tone for bracketed card metadata tags.
 * @param {string} label
 */
function inferCardBadgeTone(label) {
  const lower = label.toLowerCase();
  if (lower === 'active') return 'ok';
  if (lower.includes('capstone')) return 'accent';
  return '';
}

/**
 * Render a Markdown page using `layout: tabs` (e.g., Projects catalog).
 * Each `## Section` becomes an `<sds-tab>` and each `### Item` becomes a `.project-card`.
 *
 * @param {Record<string, any>} data
 * @param {string} content
 * @param {Marked} marked
 */
function renderTabsPage(data, content, marked) {
  const { intro, sections } = splitByHeading(content, 2);
  const panels = [];

  // 1. Intro panel
  const introHeading = escapeHtml(data.heading || `${slugify(data.title || 'page')}.index`);
  const introMeta = data.meta ? ` meta="${escapeHtml(data.meta)}"` : '';
  const introProse = intro
    ? `<div class="sds-prose">\n${/** @type {string} */ (marked.parse(intro)).trim()}\n          </div>`
    : '';

  panels.push(`      <sds-panel heading="${introHeading}"${introMeta}>
        <div class="sds-stack" style="gap: var(--sds-space-2);">
          ${data.eyebrow ? `<div class="sds-eyebrow">${escapeHtml(data.eyebrow)}</div>` : ''}
          <h1>${escapeHtml(data.headline || data.title)}</h1>
          ${introProse}
        </div>
      </sds-panel>`);

  // 2. Tabbed catalog panel
  const parsedTabs = sections.map((section) => {
    const tabSlug = slugify(section.title);
    const { intro: tabIntro, sections: cards } = splitByHeading(section.body, 3);
    return { title: section.title, slug: tabSlug, intro: tabIntro, cards };
  });

  if (parsedTabs.length > 0) {
    const activeSlug = parsedTabs[0].slug;
    const tabButtons = parsedTabs
      .map(
        (t) =>
          `          <sds-tab slot="tab" name="${escapeHtml(t.slug)}">${escapeHtml(t.title.toLowerCase())} (${t.cards.length})</sds-tab>`
      )
      .join('\n');

    const tabPanels = parsedTabs
      .map((t) => {
        const tabIntroHtml = t.intro
          ? `<p class="sds-muted" style="margin: 0; font-size: var(--sds-text-sm);">${escapeHtml(t.intro)}</p>`
          : '';

        const cardsHtml = t.cards
          .map((card) => {
            // Extract optional trailing `[badge]` from `### Title `[badge]``
            let cardTitle = card.title;
            let bracketLabel = '';
            const badgeMatch = cardTitle.match(/^(.*?)\s+`\[([^\]]+)\]`\s*$/);
            if (badgeMatch) {
              cardTitle = badgeMatch[1].trim();
              bracketLabel = badgeMatch[2].trim();
            }

            // Extract optional trailing line of backtick-only tags: `` `C++` `OpenGL` ``
            const bodyLines = card.body.split('\n');
            while (bodyLines.length && bodyLines[bodyLines.length - 1].trim() === '') {
              bodyLines.pop();
            }
            /** @type {string[]} */
            let techTags = [];
            if (bodyLines.length > 0) {
              const lastLine = bodyLines[bodyLines.length - 1].trim();
              if (/^(?:`[^`]+`(?:\s+|$))+$/.test(lastLine)) {
                techTags = [...lastLine.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
                bodyLines.pop();
              }
            }

            const cardBodyHtml = /** @type {string} */ (marked.parse(bodyLines.join('\n').trim())).trim();
            const tone = bracketLabel ? inferCardBadgeTone(bracketLabel) : '';
            const bracketHtml = bracketLabel
              ? `<sds-badge bracketed${tone ? ` tone="${tone}"` : ''}>${escapeHtml(bracketLabel)}</sds-badge>`
              : '';
            const tagBadgesHtml = techTags.length
              ? renderBadges(
                  techTags.map((tag, idx) => (idx === 0 ? { label: tag, tone: 'accent' } : tag))
                )
              : '';

            return `                <article class="project-card">
                  <div class="entry-header">
                    <h3>${escapeHtml(cardTitle)}</h3>
                    ${bracketHtml}
                  </div>
                  <div class="sds-prose project-card-prose">
${cardBodyHtml}
                  </div>
                  ${tagBadgesHtml}
                </article>`;
          })
          .join('\n\n');

        return `          <sds-tab-panel name="${escapeHtml(t.slug)}">
            <div class="sds-stack" style="gap: var(--sds-space-3);">
              ${tabIntroHtml}

              <div class="project-list">
${cardsHtml}
              </div>
            </div>
          </sds-tab-panel>`;
      })
      .join('\n\n');

    const tabsCfg = data.tabsPanel || {};
    const tabsHeading = escapeHtml(tabsCfg.heading || 'catalog');
    const tabsMeta = tabsCfg.meta ? ` meta="${escapeHtml(tabsCfg.meta)}"` : '';

    panels.push(`      <sds-panel heading="${tabsHeading}"${tabsMeta}>
        <sds-tabs active="${escapeHtml(activeSlug)}">
${tabButtons}

${tabPanels}
        </sds-tabs>
      </sds-panel>`);
  }

  return panels.join('\n\n');
}

/**
 * Build all Markdown pages in `content/pages/*.md`.
 * @param {Marked} marked
 */
function buildPages(marked) {
  if (!fs.existsSync(PAGES_DIR)) return [];

  const files = fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .sort();

  /** @type {string[]} */
  const built = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
    const { data, content } = matter(raw);

    const baseName = file.replace(/\.md$/i, '');
    const outputRel = String(data.output || `${baseName}.html`).replace(/^\/+/, '');
    const outPath = path.join(OUT_DIR, outputRel);
    const depth = outputRel.split('/').length - 1;
    const basePath = depth === 0 ? './' : '../'.repeat(depth);

    const layout = String(data.layout || 'panels').toLowerCase();
    const bodyHtml =
      layout === 'tabs'
        ? renderTabsPage(data, content, marked)
        : renderPanelsPage(data, content, marked);

    const html = renderSdsShell({
      title: String(data.title || baseName),
      description: String(data.description || SITE.description),
      activeNav: /** @type {'about' | 'experience' | 'projects' | 'blog'} */ (data.nav || baseName),
      basePath,
      canonicalPath: data.canonical || `/${outputRel}`,
      bodyHtml,
    });

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    built.push(`dist/${outputRel}`);
  }

  return built;
}

/**
 * Load and parse all Markdown posts from `content/posts/`.
 * @param {Marked} marked
 */
function loadPosts(marked) {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .sort();

  /** @type {Array<{
   *   slug: string;
   *   sourceFile: string;
   *   title: string;
   *   date: string;
   *   summary: string;
   *   tags: string[];
   *   draft: boolean;
   *   readMinutes: number;
   *   html: string;
   * }>} */
  const posts = [];

  for (const file of files) {
    const fullPath = path.join(POSTS_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(raw);

    const isDraft = Boolean(data.draft);
    if (isDraft && !includeDrafts) continue;

    const baseName = file.replace(/\.md$/i, '');
    const strippedName = baseName.replace(/^\d{4}-\d{2}-\d{2}-/, '');
    const slug = slugify(data.slug || strippedName || baseName);

    const fileDateMatch = baseName.match(/^(\d{4}-\d{2}-\d{2})/);
    const date = normalizeDate(data.date || (fileDateMatch ? fileDateMatch[1] : '1970-01-01'));
    const title = String(data.title || strippedName).trim();
    const summary = String(data.summary || data.description || '').trim();
    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
      : [];

    const readMinutes = estimateReadMinutes(content);
    const html = /** @type {string} */ (marked.parse(content));

    posts.push({
      slug,
      sourceFile: file,
      title,
      date,
      summary,
      tags,
      draft: isDraft,
      readMinutes,
      html,
    });
  }

  posts.sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
  return posts;
}

/**
 * Render `portfolio/blog/index.html`.
 * @param {ReturnType<typeof loadPosts>} posts
 */
function renderBlogIndex(posts) {
  const headerPanel = `      <sds-panel heading="blog.index" meta="${posts.length} ${posts.length === 1 ? 'post' : 'posts'} · rss">
        <sds-button slot="header-actions" size="sm" href="../rss.xml">rss.xml</sds-button>
        <div class="sds-stack" style="gap: var(--sds-space-2);">
          <div class="sds-eyebrow">// notes &amp; dev log</div>
          <h1>Blog</h1>
          <p class="sds-muted" style="margin: 0;">
            Short technical writeups, architecture notes, and experiments authored in plain Markdown.
          </p>
        </div>
      </sds-panel>`;

  if (posts.length === 0) {
    const emptyPanel = `      <sds-panel heading="posts.log" meta="empty">
        <div class="sds-prose">
          <p class="sds-muted">No posts published yet — check back soon.</p>
        </div>
      </sds-panel>`;

    return renderSdsShell({
      title: 'Blog',
      description: 'Technical notes, build logs, and experiments by Seth Braddock.',
      activeNav: 'blog',
      basePath: '../',
      canonicalPath: '/blog/',
      bodyHtml: `${headerPanel}\n\n${emptyPanel}`,
    });
  }

  const tagCounts = new Map();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }
  const sortedTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const tagButtonsHtml = sortedTags.length
    ? `<div class="sds-row" role="group" aria-label="Filter posts by tag">
            <button type="button" class="tag-filter-btn" data-tag="" aria-pressed="true">all (${posts.length})</button>
${sortedTags
  .map(
    ([tag, count]) =>
      `            <button type="button" class="tag-filter-btn" data-tag="${escapeHtml(tag)}" aria-pressed="false">${escapeHtml(tag)} (${count})</button>`
  )
  .join('\n')}
          </div>`
    : '';

  const listItemsHtml = posts
    .map((post) => {
      const searchBlob = `${post.title} ${post.summary} ${post.tags.join(' ')} ${post.date}`.toLowerCase();
      const badges = post.tags.map((t) => `<sds-badge>${escapeHtml(t)}</sds-badge>`).join('');
      const draftBadge = post.draft ? '<sds-badge tone="warn" bracketed>draft</sds-badge>' : '';
      return `          <li class="entry-item blog-entry-item" data-post-item data-tags="${escapeHtml(post.tags.join(','))}" data-search="${escapeHtml(searchBlob)}">
            <div class="blog-entry-main">
              <div class="entry-header">
                <a class="blog-entry-title sds-mono" href="./${encodeURIComponent(post.slug)}/">${escapeHtml(post.title)}</a>
                <span class="entry-meta">${escapeHtml(post.date)} · ${post.readMinutes} min</span>
              </div>
              ${post.summary ? `<p class="blog-entry-summary">${escapeHtml(post.summary)}</p>` : ''}
              ${badges || draftBadge ? `<div class="sds-row">${draftBadge}${badges}</div>` : ''}
            </div>
          </li>`;
    })
    .join('\n');

  const bodyHtml = `${headerPanel}

      <sds-panel heading="posts.log" meta="filterable">
        <div class="sds-stack" style="gap: var(--sds-space-3);">
          <sds-input
            id="blog-search"
            prefix="grep:"
            placeholder="title, tag, or keyword..."
            clearable
          ></sds-input>
${tagButtonsHtml ? `          ${tagButtonsHtml}\n` : ''}          <hr class="sds-divider" style="margin: 0;" />

          <ul class="entry-list" id="blog-post-list">
${listItemsHtml}
          </ul>

          <sds-callout id="blog-empty" tone="info" heading="no matches" hidden>
            No posts match the current filter. Clear the search query or switch back to <code>all</code>.
          </sds-callout>
        </div>
        <span slot="footer" class="sds-mono sds-muted" id="blog-count" style="font-size: var(--sds-text-xs);">
          showing ${posts.length} of ${posts.length} ${posts.length === 1 ? 'post' : 'posts'}
        </span>
      </sds-panel>`;

  return renderSdsShell({
    title: 'Blog',
    description: 'Technical notes, build logs, and experiments by Seth Braddock.',
    activeNav: 'blog',
    basePath: '../',
    canonicalPath: '/blog/',
    extraScripts: ['../js/blog-filter.js'],
    bodyHtml,
  });
}

/**
 * Render `portfolio/blog/<slug>/index.html`.
 * @param {ReturnType<typeof loadPosts>[number]} post
 * @param {ReturnType<typeof loadPosts>[number] | null} newerPost
 * @param {ReturnType<typeof loadPosts>[number] | null} olderPost
 */
function renderPostPage(post, newerPost, olderPost) {
  const tagLinks = post.tags
    .map(
      (tag) =>
        `<a class="tag-badge-link" href="../?tag=${encodeURIComponent(tag)}"><sds-badge>${escapeHtml(tag)}</sds-badge></a>`
    )
    .join('\n            ');

  const draftCallout = post.draft
    ? `          <sds-callout tone="warn" heading="draft">This post is marked <code>draft: true</code> and is excluded from production builds.</sds-callout>\n`
    : '';

  const pagerHtml =
    newerPost || olderPost
      ? `      <nav class="post-pager" aria-label="Post navigation">
        <div class="post-pager-slot">
          ${
            newerPost
              ? `<span class="sds-eyebrow">← newer</span><a href="../${encodeURIComponent(newerPost.slug)}/">${escapeHtml(newerPost.title)}</a>`
              : ''
          }
        </div>
        <div class="post-pager-slot post-pager-slot--end">
          ${
            olderPost
              ? `<span class="sds-eyebrow">older →</span><a href="../${encodeURIComponent(olderPost.slug)}/">${escapeHtml(olderPost.title)}</a>`
              : ''
          }
        </div>
      </nav>`
      : '';

  const bodyHtml = `      <sds-panel heading="${escapeHtml(post.slug)}.md" meta="${escapeHtml(post.date)} · ${post.readMinutes} min read">
        <sds-button slot="header-actions" size="sm" href="../">← all posts</sds-button>
        <article class="sds-stack">
          <header class="sds-stack" style="gap: var(--sds-space-2);">
            <div class="sds-eyebrow">// ${escapeHtml(post.date)} · ${post.readMinutes} min read</div>
            <h1>${escapeHtml(post.title)}</h1>
            ${post.summary ? `<p class="sds-muted" style="margin: 0;">${escapeHtml(post.summary)}</p>` : ''}
            ${tagLinks ? `<div class="sds-row" style="margin-top: var(--sds-space-1);">\n            ${tagLinks}\n            </div>` : ''}
          </header>

${draftCallout}          <hr class="sds-divider" style="margin: 0;" />

          <div class="sds-prose">
${post.html.trim()}
          </div>
        </article>
        <span slot="footer" class="sds-mono sds-muted" style="font-size: var(--sds-text-xs);">
          source: content/posts/${escapeHtml(post.sourceFile)}
        </span>
        <a slot="footer" class="sds-mono" style="font-size: var(--sds-text-xs);" href="../">index</a>
      </sds-panel>
${pagerHtml ? `\n${pagerHtml}` : ''}`;

  return renderSdsShell({
    title: post.title,
    description: post.summary || `${post.title} — ${SITE.author}`,
    activeNav: 'blog',
    basePath: '../../',
    canonicalPath: `/blog/${post.slug}/`,
    ogType: 'article',
    publishedTime: `${post.date}T12:00:00Z`,
    bodyHtml,
  });
}

/**
 * Render `portfolio/rss.xml`.
 * @param {ReturnType<typeof loadPosts>} posts
 */
function renderRss(posts) {
  const lastBuildDate = posts.length ? formatRfc822(posts[0].date) : new Date().toUTCString();
  const itemsXml = posts
    .map((post) => {
      const link = `${SITE.url}/blog/${post.slug}/`;
      const categories = post.tags
        .map((t) => `      <category>${escapeXml(t)}</category>`)
        .join('\n');
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(formatRfc822(post.date))}</pubDate>
      <description>${escapeXml(post.summary || post.title)}</description>${categories ? `\n${categories}` : ''}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.author)} — Blog</title>
    <link>${escapeXml(`${SITE.url}/blog/`)}</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE.url}/rss.xml`)}" rel="self" type="application/rss+xml" />${itemsXml ? `\n${itemsXml}` : ''}
  </channel>
</rss>
`;
}

async function main() {
  const highlighter = await createHighlighter({
    themes: ['github-light', 'github-dark'],
    langs: [
      'bash',
      'c',
      'cpp',
      'css',
      'diff',
      'dockerfile',
      'html',
      'javascript',
      'json',
      'markdown',
      'powershell',
      'python',
      'sql',
      'typescript',
      'yaml',
    ],
  });

  const marked = createMarkdownRenderer(highlighter);

  // 0. Clean dist/ and copy static assets from portfolio/ (assets/, css/, js/, etc.)
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });
  if (fs.existsSync(STATIC_DIR)) {
    fs.cpSync(STATIC_DIR, OUT_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

  // 1. Build site pages from content/pages/*.md
  const builtPages = buildPages(marked);

  // 2. Build blog from content/posts/*.md
  const posts = loadPosts(marked);
  fs.mkdirSync(BLOG_OUT_DIR, { recursive: true });

  fs.writeFileSync(path.join(BLOG_OUT_DIR, 'index.html'), renderBlogIndex(posts), 'utf8');

  for (let i = 0; i < posts.length; i += 1) {
    const post = posts[i];
    const newerPost = i > 0 ? posts[i - 1] : null;
    const olderPost = i < posts.length - 1 ? posts[i + 1] : null;
    const postDir = path.join(BLOG_OUT_DIR, post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    fs.writeFileSync(
      path.join(postDir, 'index.html'),
      renderPostPage(post, newerPost, olderPost),
      'utf8'
    );
  }

  const manifest = posts.map(({ html: _html, ...meta }) => ({
    ...meta,
    url: `/blog/${meta.slug}/`,
  }));
  fs.writeFileSync(
    path.join(BLOG_OUT_DIR, 'posts.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  fs.writeFileSync(RSS_OUT_FILE, renderRss(posts), 'utf8');

  highlighter.dispose();

  console.log(
    `Built dist/ (${builtPages.length} pages, ${posts.length} ${posts.length === 1 ? 'post' : 'posts'}${includeDrafts ? ', including drafts' : ''}):`
  );
  for (const page of builtPages) console.log(`  - ${page}`);
  console.log(`  - dist/blog/index.html`);
  for (const post of posts) console.log(`  - dist/blog/${post.slug}/index.html`);
  console.log(`  - dist/blog/posts.json`);
  console.log(`  - dist/rss.xml`);
}

await main();
