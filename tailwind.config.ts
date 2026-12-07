import type { Config } from 'tailwindcss';
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: {
  "colors": {
    "surface-container-low": "var(--surface-container-low)",
    "on-primary-fixed": "var(--on-primary-fixed)",
    "surface-dim": "var(--surface-dim)",
    "secondary-fixed": "var(--secondary-fixed)",
    "on-error-container": "#93000a",
    "surface-container-lowest": "var(--surface-container-lowest)",
    "tertiary": "var(--tertiary)",
    "on-primary": "var(--on-primary)",
    "surface-container": "var(--surface-container)",
    "surface-tint": "#2e4edc",
    "outline": "var(--outline)",
    "surface-container-high": "var(--surface-container-high)",
    "inverse-primary": "#bac3ff",
    "on-secondary": "#ffffff",
    "on-tertiary": "#ffffff",
    "on-error": "#ffffff",
    "primary-fixed-dim": "#bac3ff",
    "on-surface-variant": "var(--on-surface-variant)",
    "surface-variant": "var(--surface-variant)",
    "secondary-container": "#9f8eff",
    "inverse-surface": "var(--inverse-surface)",
    "on-background": "var(--on-background)",
    "outline-variant": "var(--outline-variant)",
    "secondary": "var(--secondary)",
    "error": "var(--error)",
    "error-container": "#ffdad6",
    "on-secondary-fixed-variant": "#4733a1",
    "primary": "var(--primary)",
    "on-tertiary-fixed": "#001f28",
    "on-secondary-fixed": "#1a0063",
    "on-tertiary-fixed-variant": "#004e61",
    "on-tertiary-container": "#e4f6ff",
    "on-primary-fixed-variant": "#0031c4",
    "surface-container-highest": "var(--surface-container-highest)",
    "primary-fixed": "var(--primary-fixed)",
    "tertiary-fixed": "var(--tertiary-fixed)",
    "on-surface": "var(--on-surface)",
    "surface-bright": "var(--surface-bright)",
    "inverse-on-surface": "var(--inverse-on-surface)",
    "primary-container": "var(--primary-container)",
    "background": "var(--surface)",
    "surface": "var(--surface)",
    "tertiary-fixed-dim": "var(--tertiary-fixed-dim)",
    "secondary-fixed-dim": "#c9bfff",
    "on-primary-container": "#f4f2ff",
    "on-secondary-container": "#341d8e",
    "tertiary-container": "var(--tertiary-container)"
  },
  "borderRadius": {
    "DEFAULT": "0.125rem",
    "lg": "0.25rem",
    "xl": "0.5rem",
    "full": "0.75rem"
  },
  "spacing": {
    "gutter": "1.5rem",
    "space-2xl": "6rem",
    "space-xl": "3.5rem",
    "space-sm": "0.5rem",
    "margin": "1.25rem",
    "gutter-desktop": "2.5rem",
    "margin-desktop": "3.5rem",
    "space-lg": "2rem",
    "space-md": "1rem",
    "space-xs": "0.25rem"
  },
  "fontFamily": {
    "display-xl-mobile": [
      "Space Grotesk"
    ],
    "headline-md": [
      "Space Grotesk"
    ],
    "headline-lg-mobile": [
      "Space Grotesk"
    ],
    "label-code": [
      "JetBrains Mono"
    ],
    "body-sm": [
      "Plus Jakarta Sans"
    ],
    "headline-sm": [
      "Plus Jakarta Sans"
    ],
    "display-xl": [
      "Space Grotesk"
    ],
    "headline-lg": [
      "Space Grotesk"
    ],
    "body-md": [
      "Plus Jakarta Sans"
    ],
    "body-lg": [
      "Plus Jakarta Sans"
    ],
    "label-technical": [
      "JetBrains Mono"
    ]
  },
  "fontSize": {
    "display-xl-mobile": [
      "2.75rem",
      {
        "lineHeight": "1.1",
        "letterSpacing": "-0.02em",
        "fontWeight": "800"
      }
    ],
    "headline-md": [
      "2rem",
      {
        "lineHeight": "1.25",
        "letterSpacing": "-0.01em",
        "fontWeight": "600"
      }
    ],
    "headline-lg-mobile": [
      "2rem",
      {
        "lineHeight": "1.2",
        "letterSpacing": "-0.015em",
        "fontWeight": "700"
      }
    ],
    "label-code": [
      "0.75rem",
      {
        "lineHeight": "1.4",
        "letterSpacing": "0.02em",
        "fontWeight": "400"
      }
    ],
    "body-sm": [
      "0.875rem",
      {
        "lineHeight": "1.5",
        "letterSpacing": "0",
        "fontWeight": "400"
      }
    ],
    "headline-sm": [
      "1.375rem",
      {
        "lineHeight": "1.35",
        "letterSpacing": "-0.005em",
        "fontWeight": "600"
      }
    ],
    "display-xl": [
      "4.5rem",
      {
        "lineHeight": "1.05",
        "letterSpacing": "-0.03em",
        "fontWeight": "800"
      }
    ],
    "headline-lg": [
      "3rem",
      {
        "lineHeight": "1.15",
        "letterSpacing": "-0.02em",
        "fontWeight": "700"
      }
    ],
    "body-md": [
      "1rem",
      {
        "lineHeight": "1.55",
        "letterSpacing": "0",
        "fontWeight": "400"
      }
    ],
    "body-lg": [
      "1.125rem",
      {
        "lineHeight": "1.6",
        "letterSpacing": "0",
        "fontWeight": "400"
      }
    ],
    "label-technical": [
      "0.8125rem",
      {
        "lineHeight": "1.4",
        "letterSpacing": "0.04em",
        "fontWeight": "500"
      }
    ]
  }
} },
  plugins: [],
};
export default config;
