
export const THEMES = [
  { id: 'blush-ivory', label: 'Blush Ivory' },
  { id: 'classic-monochrome', label: 'Classic Monochrome' },
  { id: 'sage-romance', label: 'Sage Romance' },
];

export const DEFAULT_THEME = 'blush-ivory';

export function applyTheme(themeId) {
  document.documentElement.setAttribute('data-theme', themeId);
}
