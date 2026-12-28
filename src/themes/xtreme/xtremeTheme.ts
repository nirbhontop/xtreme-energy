import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

/**
 * Xtreme: neutral's structure, repainted for the royal-blue night stage.
 * The page's full art direction lives in src/styles/tokens.css; this theme
 * carries Astryx components (Button, TabList, Link, Text) onto the same stage.
 */
export const xtremeTheme = defineTheme({
  name: 'xtreme',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {
      family: 'Instrument Sans Variable',
      fallbacks: 'system-ui, -apple-system, "Segoe UI", sans-serif',
      weight: 'normal',
    },
    heading: {
      family: 'Barlow Condensed',
      fallbacks: '"Arial Narrow", system-ui, sans-serif',
      weight: 'bold',
      weights: {1: 'bold', 2: 'bold', 3: 'bold', 4: 'bold', 5: 'bold', 6: 'bold'},
    },
    code: {
      family: 'JetBrains Mono Variable',
      fallbacks: '"SF Mono", ui-monospace, monospace',
      weight: 'normal',
    },
  },
  radius: {base: 4, multiplier: 1},
  tokens: {
    '--color-accent': '#FF5A1F',
    '--color-accent-muted': '#FF5A1F2E',
    '--color-on-accent': '#1B0C06',
    '--color-background-body': '#07112A',
    '--color-background-surface': '#0A1836',
    '--color-background-card': '#0E2452',
    '--color-background-popover': '#0E2452',
    '--color-background-muted': '#0A1836',
    '--color-background-inverted': '#F4EFE4',
    '--color-text-primary': '#F4EFE4',
    '--color-text-secondary': '#C9D0DD',
    '--color-text-disabled': '#7C8AA8',
    '--color-text-accent': '#FF8A57',
    '--color-on-dark': '#F4EFE4',
    '--color-on-light': '#07112A',
    '--color-icon-accent': '#FF7A45',
    '--color-icon-primary': '#F4EFE4',
    '--color-icon-secondary': '#B7C2D8',
    '--color-border': '#F4EFE429',
    '--color-border-emphasized': '#F4EFE452',
    '--color-border-control': '#7083A8',
    '--color-tint-hover': '#F4EFE4',
    '--color-overlay-hover': '#F4EFE414',
    '--color-overlay-pressed': '#F4EFE424',
    '--focus-outline-color': '#FF8A57',
    '--size-element-sm': '44px',
    '--size-element-md': '48px',
    '--size-element-lg': '52px',
  },
});

export const colorModes = ['dark'];
