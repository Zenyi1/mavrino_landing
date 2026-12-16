import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

const sans = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

// Neutral, recoloured for Mavrino: cobalt and ink are the two main colours, signal vermilion the accent.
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
    '--color-accent': ['#1a3cff', '#8ea0ff'],
    '--color-accent-muted': ['#e8edff', '#121a45'],
    '--color-text-accent': ['#1a3cff', '#8ea0ff'],
    '--color-icon-accent': ['#1a3cff', '#8ea0ff'],
    '--color-on-accent': ['#ffffff', '#070a1c'],
    '--color-background-body': ['#ffffff', '#070a1c'],
  },
  localTokens: {
    '--brand-cobalt': '#1a3cff',
    '--brand-ink': '#0b0d14',
    '--brand-signal': '#ff4a1c',
    '--brand-paper': '#ffffff',
    '--brand-tint': ['#e8edff', '#111a47'],
    '--brand-steam': ['#dde2ef', '#262e55'],
  },
});
