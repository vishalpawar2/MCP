import type { Config } from 'tailwindcss'

/**
 * Tailwind theme: maps utilities to CSS variables (`var(--ds-*)`).
 * Actual colors, radii, fonts, and shadows are defined in `src/styles/design-tokens.css`
 * (imported by `src/index.css`). Do not remove that file — the config does not embed hex values.
 */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './apps/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './packages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--ds-color-primary)',
          hover: 'var(--ds-color-primary-hover)',
          active: 'var(--ds-color-primary-active)',
          disabled: 'var(--ds-color-primary-disabled)',
          foreground: 'var(--ds-color-primary-fg)',
        },
        secondary: {
          DEFAULT: 'var(--ds-color-secondary)',
          hover: 'var(--ds-color-secondary-hover)',
          active: 'var(--ds-color-secondary-active)',
          disabled: 'var(--ds-color-secondary-disabled)',
          foreground: 'var(--ds-color-secondary-fg)',
        },
        success: {
          DEFAULT: 'var(--ds-color-success)',
          hover: 'var(--ds-color-success-hover)',
          foreground: 'var(--ds-color-success-fg)',
        },
        warning: {
          DEFAULT: 'var(--ds-color-warning)',
          hover: 'var(--ds-color-warning-hover)',
          foreground: 'var(--ds-color-warning-fg)',
        },
        error: {
          DEFAULT: 'var(--ds-color-error)',
          hover: 'var(--ds-color-error-hover)',
          foreground: 'var(--ds-color-error-fg)',
        },
        neutral: {
          50: 'var(--ds-color-neutral-50)',
          100: 'var(--ds-color-neutral-100)',
          200: 'var(--ds-color-neutral-200)',
          300: 'var(--ds-color-neutral-300)',
          400: 'var(--ds-color-neutral-400)',
          500: 'var(--ds-color-neutral-500)',
          600: 'var(--ds-color-neutral-600)',
          700: 'var(--ds-color-neutral-700)',
          800: 'var(--ds-color-neutral-800)',
          900: 'var(--ds-color-neutral-900)',
          1000: 'var(--ds-color-neutral-1000)',
        },
        background: 'var(--ds-color-background)',
        foreground: 'var(--ds-color-foreground)',
        muted: 'var(--ds-color-muted)',
        border: 'var(--ds-color-border)',
        ring: 'var(--ds-color-ring)',
        /** Figma `colors/neutral/primary-text` — body labels (Toggle, etc.). */
        ink: 'var(--ds-color-text-primary)',
        /** Status Indicator (4133:13767) — active / inactive label + icon stroke. */
        'ds-status-success': 'var(--ds-status-indicator-success-text)',
        'ds-status-inactive': 'var(--ds-status-indicator-inactive-text)',
        /** App Card (4342:21284) — “Critical Threats” value */
        'ds-error-emphasis': 'var(--ds-semantic-error-text)',
        /** Icon Button (3170:9882) default arrow — use with `text-ds-icon` / `text-ds-icon-muted`. */
        'ds-icon': 'var(--ds-icon-button-icon)',
        'ds-icon-muted': 'var(--ds-icon-button-icon-disabled)',
        /** Upload Area (3909:10832) — Figma `colors/neutral/area-bg-2` */
        'ds-area-bg-subtle': 'var(--ds-area-bg-subtle)',
        /** Dark dashed border + icon tint — Figma `colors/action/secondary-*` */
        'ds-action-secondary-fg': 'var(--ds-action-secondary-fg)',
        /** Figma `colors/neutral/stroke-2` — Input Field rest stroke */
        'ds-field-border': 'var(--ds-color-neutral-stroke-2)',
        'ds-field-bg': 'var(--ds-field-rest-bg)',
      },
      fontFamily: {
        sans: ['var(--ds-font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        /** Figma `font/family/Roboto` — Button (2808:6654). */
        button: ['var(--ds-font-button)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--ds-font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['var(--ds-text-xs)', { lineHeight: 'var(--ds-leading-xs)' }],
        sm: ['var(--ds-text-sm)', { lineHeight: 'var(--ds-leading-sm)' }],
        base: ['var(--ds-text-base)', { lineHeight: 'var(--ds-leading-base)' }],
        md: ['var(--ds-text-md)', { lineHeight: 'var(--ds-leading-md)' }],
        lg: ['var(--ds-text-lg)', { lineHeight: 'var(--ds-leading-lg)' }],
        xl: ['var(--ds-text-xl)', { lineHeight: 'var(--ds-leading-xl)' }],
        '2xl': ['var(--ds-text-2xl)', { lineHeight: 'var(--ds-leading-2xl)' }],
        '3xl': ['var(--ds-text-3xl)', { lineHeight: 'var(--ds-leading-3xl)' }],
      },
      fontWeight: {
        normal: 'var(--ds-font-normal)',
        medium: 'var(--ds-font-medium)',
        semibold: 'var(--ds-font-semibold)',
        bold: 'var(--ds-font-bold)',
      },
      letterSpacing: {
        body: 'var(--ds-tracking-body)',
        /** Figma `font/letter-spacing/title` — App Card title (h3 uppercase). */
        title: 'var(--ds-tracking-title)',
        /** Figma `3909:10818` — “Upload a New App” (2px @ 24px) */
        'page-title': 'var(--ds-page-title-tracking)',
      },
      spacing: {
        4.5: '1.125rem' /* 18px */,
        5.5: '1.375rem' /* 22px */,
        /** Figma `component/spacing/gap-*` */
        'ds-xxs': 'var(--ds-space-xxs)',
        'ds-xs': 'var(--ds-space-xs)',
        'ds-sm': 'var(--ds-space-sm)',
        'ds-md': 'var(--ds-space-md)',
        'ds-lg': 'var(--ds-space-lg)',
        'ds-xl': 'var(--ds-space-xl)',
        'ds-2xl': 'var(--ds-space-2xl)',
        /** Figma `3909:10810` — stepper ↔ form block */
        'ds-3xl': 'var(--ds-space-3xl)',
        /** Back control ↔ main column */
        'ds-page-gap': 'var(--ds-page-back-to-content-gap)',
        /** Cancel / Upload row */
        'ds-footer-actions': 'var(--ds-space-footer-actions)',
      },
      borderRadius: {
        sm: 'var(--ds-radius-sm)',
        md: 'var(--ds-radius-md)',
        lg: 'var(--ds-radius-lg)',
        xl: 'var(--ds-radius-xl)',
        '2xl': 'var(--ds-radius-2xl)',
        full: 'var(--ds-radius-full)',
      },
      borderWidth: {
        /** Figma `component/stroke/line-rg` — Input Field */
        'ds-stroke-sm': 'var(--ds-stroke-sm)',
        /** Figma `component/stroke/line-md` — Upload Area dashed frame */
        'ds-stroke-md': 'var(--ds-stroke-md)',
      },
      minHeight: {
        'ds-upload-area': 'var(--ds-upload-area-min-height)',
      },
      maxWidth: {
        'ds-upload-area': 'var(--ds-upload-area-max-width)',
        'ds-upload-page': 'var(--ds-upload-page-max-width)',
      },
      boxShadow: {
        sm: 'var(--ds-shadow-sm)',
        DEFAULT: 'var(--ds-shadow-md)',
        md: 'var(--ds-shadow-md)',
        lg: 'var(--ds-shadow-lg)',
        xl: 'var(--ds-shadow-xl)',
      },
      zIndex: {
        dropdown: 'var(--ds-z-dropdown)',
        sticky: 'var(--ds-z-sticky)',
        modal: 'var(--ds-z-modal)',
        popover: 'var(--ds-z-popover)',
        tooltip: 'var(--ds-z-tooltip)',
      },
      keyframes: {
        'ds-fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ds-fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'ds-slide-in-up': {
          from: { transform: 'translateY(0.5rem)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'ds-slide-in-down': {
          from: { transform: 'translateY(-0.5rem)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'ds-scale-in': {
          from: { transform: 'scale(0.96)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'ds-fade-in 0.2s ease-out forwards',
        'fade-out': 'ds-fade-out 0.15s ease-in forwards',
        'slide-in-up': 'ds-slide-in-up 0.25s ease-out forwards',
        'slide-in-down': 'ds-slide-in-down 0.25s ease-out forwards',
        'scale-in': 'ds-scale-in 0.2s ease-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config
