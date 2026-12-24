// @ts-check

const STORAGE_KEY = 'sds-theme';
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

/** @returns {'light' | 'dark'} */
export function getActiveTheme() {
  const attr = root.getAttribute('data-sds-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return media.matches ? 'dark' : 'light';
}

/** @param {'light' | 'dark'} theme */
function syncThemeButton(theme) {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.textContent = `theme: ${theme}`;
  btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}

export function toggleSdsTheme() {
  const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-sds-theme', next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted environments
  }
  syncThemeButton(next);
  return next;
}

function initTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-sds-theme', saved);
    }
  } catch {
    // Ignore storage errors
  }

  syncThemeButton(getActiveTheme());

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', toggleSdsTheme);
  }

  media.addEventListener('change', () => {
    if (!root.hasAttribute('data-sds-theme')) {
      syncThemeButton(getActiveTheme());
    }
  });
}

initTheme();
