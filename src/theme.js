import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

const sans = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

// Neutral, recoloured for Mavrino: white and cream grounds, orange for accents.
export const mavrinoTheme = defineTheme({
  name: 'mavrino',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.3},
    body: {family: 'Inter', fallbacks: sans},
    heading: {family: 'Space Grotesk', fallbacks: sans, weights: {1: 'semibold', 2: 'semibold', 3: 'semibold'}},
    code: {family: 'ui-monospace', fallbacks: '"SF Mono", Monaco, Consolas, monospace'},
  },
  // One look in light and dark: white, cream and orange, with a muted grey for the photographic hero. Small text uses a deeper cut of the orange to stay readable.
  tokens: {
    '--color-accent': ['#e8572a', '#e8572a'],
    '--color-accent-muted': ['#fde9dc', '#fde9dc'],
    '--color-text-accent': ['#b93c12', '#b93c12'],
    '--color-icon-accent': ['#e8572a', '#e8572a'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-text-primary': ['#b93c12', '#b93c12'],
    '--color-text-secondary': ['#c9582f', '#c9582f'],
    '--color-text-placeholder': ['#e59a78', '#e59a78'],
    '--color-border': ['#f7c4a0', '#f7c4a0'],
    '--color-border-control': ['#f7c4a0', '#f7c4a0'],
    '--color-background-body': ['#ffffff', '#ffffff'],
    '--color-background-surface': ['#ffffff', '#ffffff'],
  },
  localTokens: {
    '--brand-orange': '#e8572a',
    '--brand-cream': '#f7c4a0',
    '--brand-white': '#ffffff',
    '--brand-grey': '#3a3a3a',
  },
});
