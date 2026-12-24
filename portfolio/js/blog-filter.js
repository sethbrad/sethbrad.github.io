// @ts-check
/**
 * Client-side grep + tag filtering for /blog/index.html.
 */

const searchInput = /** @type {(HTMLElement & { value: string }) | null} */ (
  document.getElementById('blog-search')
);
const items = Array.from(document.querySelectorAll('[data-post-item]'));
const tagButtons = Array.from(document.querySelectorAll('.tag-filter-btn'));
const countEl = document.getElementById('blog-count');
const emptyEl = document.getElementById('blog-empty');

let query = '';
let activeTag = '';

function syncTagButtons() {
  for (const btn of tagButtons) {
    const tag = btn.getAttribute('data-tag') || '';
    btn.setAttribute('aria-pressed', String(tag === activeTag));
  }
}

function applyFilters() {
  const q = query.trim().toLowerCase();
  let visible = 0;

  for (const item of items) {
    const el = /** @type {HTMLElement} */ (item);
    const haystack = el.dataset.search || '';
    const tags = (el.dataset.tags || '').split(',').filter(Boolean);

    const matchesQuery = !q || haystack.includes(q);
    const matchesTag = !activeTag || tags.includes(activeTag);
    const show = matchesQuery && matchesTag;

    el.hidden = !show;
    if (show) visible += 1;
  }

  if (countEl) {
    const total = items.length;
    const noun = total === 1 ? 'post' : 'posts';
    countEl.textContent = `showing ${visible} of ${total} ${noun}`;
  }

  if (emptyEl) {
    emptyEl.hidden = visible > 0 || items.length === 0;
  }
}

if (searchInput) {
  searchInput.addEventListener('sds-input', (event) => {
    const custom = /** @type {CustomEvent<{ value: string }>} */ (event);
    query = custom.detail?.value ?? '';
    applyFilters();
  });
}

for (const btn of tagButtons) {
  btn.addEventListener('click', () => {
    activeTag = btn.getAttribute('data-tag') || '';
    syncTagButtons();
    applyFilters();

    const url = new URL(window.location.href);
    if (activeTag) url.searchParams.set('tag', activeTag);
    else url.searchParams.delete('tag');
    window.history.replaceState({}, '', url);
  });
}

// Hydrate initial tag filter from `?tag=...`
const initialTag = new URLSearchParams(window.location.search).get('tag');
if (initialTag && tagButtons.some((b) => b.getAttribute('data-tag') === initialTag)) {
  activeTag = initialTag;
  syncTagButtons();
  applyFilters();
}
