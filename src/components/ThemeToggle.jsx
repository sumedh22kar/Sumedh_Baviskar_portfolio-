import { useSyncExternalStore } from 'react';

// Follows the visitor's system setting until they pick a theme.
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)');

const currentTheme = () =>
  document.documentElement.dataset.theme || (systemDark().matches ? 'dark' : 'light');

// Pre-built HTML cannot know the visitor's theme; React corrects it on load.
const prebuiltTheme = () => null;

function subscribe(update) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const media = systemDark();
  media.addEventListener('change', update);
  return () => {
    observer.disconnect();
    media.removeEventListener('change', update);
  };
}

function choose(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, currentTheme, prebuiltTheme);
  return (
    <div className="theme-toggle" role="group" aria-label="Colour theme">
      {['light', 'dark'].map((name) => (
        <button key={name} type="button" aria-pressed={theme === name} onClick={() => choose(name)}>
          {name === 'light' ? 'Light' : 'Dark'}
        </button>
      ))}
    </div>
  );
}
