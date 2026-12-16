import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

const sans = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

// Neutral, recoloured for Mavrino from a desert dusk: violet and apricot are the two main colours, ember the accent.
export const mavrinoTheme = defineTheme({
  name: 'mavrino',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.3},
    body: {family: 'Inter', fallbacks: sans},
    heading: {family: 'Space Grotesk', fallbacks: sans, weights: {1: 'semibold', 2: 'semibold', 3: 'semibold'}},
    code: {family: 'ui-monospace', fallbacks: '"SF Mono", Monaco, Consolas, monospace'},
  },
  tokens: {
    '--color-accent': ['#241e3a', '#f7c4a0'],
    '--color-accent-muted': ['#efe6e0', '#2c2545'],
    '--color-text-accent': ['#241e3a', '#f7c4a0'],
    '--color-icon-accent': ['#241e3a', '#f7c4a0'],
    '--color-on-accent': ['#f8f4ef', '#17132a'],
    '--color-text-primary': ['#241e3a', '#f8f4ef'],
    '--color-text-secondary': ['#6b6478', '#b9b0c4'],
    '--color-border': ['#e6ddd6', '#342d4a'],
    '--color-background-body': ['#f8f4ef', '#17132a'],
  },
  localTokens: {
    '--brand-dusk': '#241e3a',
    '--brand-apricot': '#f7c4a0',
    '--brand-ember': '#e8572a',
    '--brand-paper': '#f8f4ef',
  },
});
