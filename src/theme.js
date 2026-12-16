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
  // One look in light and dark: white, cream and orange, with warm near-black text for reading.
  tokens: {
    '--color-accent': ['#e8572a', '#e8572a'],
    '--color-accent-muted': ['#fbe4d4', '#fbe4d4'],
    '--color-text-accent': ['#c2410c', '#c2410c'],
    '--color-icon-accent': ['#e8572a', '#e8572a'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-text-primary': ['#2b160d', '#2b160d'],
    '--color-text-secondary': ['#7a5a4a', '#7a5a4a'],
    '--color-border': ['#f2d3bd', '#f2d3bd'],
    '--color-background-body': ['#ffffff', '#ffffff'],
  },
  localTokens: {
    '--brand-orange': '#e8572a',
    '--brand-cream': '#f7c4a0',
    '--brand-white': '#ffffff',
  },
});
