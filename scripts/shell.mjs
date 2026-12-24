// @ts-check
/**
 * Shared SDS HTML shell for generated pages.
 * Keeps presentation/chrome strictly separated from Markdown content in `content/`.
 */

export const SITE = {
  brand: 'seth.braddock',
  author: 'Seth Braddock',
  url: 'https://sethbrad.github.io',
  description: 'Personal portfolio, project log, and technical notes by Seth Braddock.',
  links: {
    github: 'https://github.com/sethbrad',
    linkedin: 'https://www.linkedin.com/in/seth-braddock099/',
    status: 'https://www.seth-minecraft-server.com',
  },
};

/** @param {string} value */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Render a full SDS document wrapping arbitrary `<main>` HTML.
 *
 * @param {{
 *   title: string;
 *   description?: string;
 *   activeNav: 'about' | 'experience' | 'projects' | 'blog';
 *   basePath: string;
 *   canonicalPath?: string;
 *   ogType?: 'website' | 'article';
 *   publishedTime?: string;
 *   extraScripts?: string[];
 *   bodyHtml: string;
 * }} opts
 */
export function renderSdsShell(opts) {
  const {
    title,
    description = SITE.description,
    activeNav,
    basePath,
    canonicalPath = '',
    ogType = 'website',
    publishedTime,
    extraScripts = [],
    bodyHtml,
  } = opts;

  const fullTitle = `${title} — ${SITE.author}`;
  const canonicalUrl = canonicalPath
    ? `${SITE.url}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
    : '';

  const navItems = [
    { key: 'about', label: 'about', href: `${basePath}index.html` },
    { key: 'experience', label: 'experience', href: `${basePath}experience.html` },
    { key: 'projects', label: 'projects', href: `${basePath}projects.html` },
    { key: 'blog', label: 'blog', href: `${basePath}blog/` },
  ];

  const navHtml = navItems
    .map((item) => {
      const current = item.key === activeNav ? ' aria-current="page"' : '';
      return `      <a href="${item.href}"${current}>${item.label}</a>`;
    })
    .join('\n');

  const extraScriptTags = extraScripts
    .map((src) => `  <script type="module" src="${src}"></script>`)
    .join('\n');

  const metaTags = [
    `  <meta name="description" content="${escapeHtml(description)}" />`,
    `  <meta property="og:site_name" content="${escapeHtml(SITE.author)}" />`,
    `  <meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `  <meta property="og:title" content="${escapeHtml(fullTitle)}" />`,
    `  <meta property="og:description" content="${escapeHtml(description)}" />`,
    canonicalUrl ? `  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />` : '',
    canonicalUrl ? `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />` : '',
    publishedTime
      ? `  <meta property="article:published_time" content="${escapeHtml(publishedTime)}" />`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(fullTitle)}</title>
${metaTags}
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE.author)} — Blog RSS" href="${basePath}rss.xml" />
  <script>
    try {
      var t = localStorage.getItem('sds-theme');
      if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-sds-theme', t);
    } catch (e) {}
  </script>
  <link rel="stylesheet" href="${basePath}assets/sds/sds.css" />
  <link rel="stylesheet" href="${basePath}css/site.css" />
  <script type="module" src="${basePath}assets/sds/sds.js"></script>
  <script type="module" src="${basePath}js/site.js"></script>${extraScriptTags ? `\n${extraScriptTags}` : ''}
</head>
<body>
  <div class="sds-container sds-container--narrow site-shell">
    <sds-nav brand="${escapeHtml(SITE.brand)}" href="${basePath}index.html">
${navHtml}
      <sds-button slot="actions" size="sm" id="theme-toggle">theme</sds-button>
    </sds-nav>

    <main class="site-main">
${bodyHtml}
    </main>

    <footer class="site-footer">
      <span>${escapeHtml(SITE.author)} · built with SDS</span>
      <div class="site-footer-links">
        <a href="${basePath}rss.xml">RSS</a>
        <a href="${SITE.links.status}" target="_blank" rel="noopener noreferrer">Status</a>
        <a href="${SITE.links.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${SITE.links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </footer>
  </div>
</body>
</html>
`;
}
