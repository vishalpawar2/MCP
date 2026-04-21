import { cva, cx } from 'class-variance-authority';
import { forwardRef, useMemo } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** Figma `Close` in `Icon Component` — 20×20 slot (`4449:52572`). */
export function ButtonCloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Figma `2808:6654` (default) + `4449:52572` (pill + trailing icon).
 * Pill metrics: `gap-rg` (8px), `px` gap-md (12px), `py` gap-rg (8px), `rad-full`, `line-rg` (1px).
 * Light surface: `colors/action/secondary-rest` (#3054b1) border + label; hover/pressed fills per MCP.
 * Dark chrome: `pillSurface="chrome"` — matches MAPS strip / dark-frame preview (light stroke + white label).
 */
const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center',
    'text-base font-normal leading-6 tracking-body',
    'transition-colors',
    'font-button',
    'focus-visible:outline-none',
    'disabled:pointer-events-none disabled:cursor-not-allowed',
  ].join(' '),
  {
    variants: {
      variant: {
        primary: [
          'bg-[var(--ds-action-primary-rest)] text-[var(--ds-action-on-primary)]',
          'hover:bg-[var(--ds-action-primary-hover)] active:bg-[var(--ds-action-primary-pressed)]',
          'disabled:bg-[var(--ds-action-disabled-container)] disabled:text-[var(--ds-action-disabled-on-container)]',
          'focus-visible:ring-2 focus-visible:ring-[color:var(--ds-action-focus-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        ].join(' '),
        secondary: '',
      },
      shape: {
        default:
          'min-h-12 min-w-[6.25rem] rounded-md px-4 py-3 focus-visible:ring-2 focus-visible:ring-[color:var(--ds-action-focus-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        pill:
          'relative min-h-10 min-w-0 gap-ds-sm rounded-full px-ds-md py-ds-sm',
      },
      /** Only applies to `variant="secondary"` + `shape="pill"`. */
      pillSurface: {
        default: '',
        chrome: '',
      },
    },
    compoundVariants: [
      {
        variant: 'secondary',
        shape: 'default',
        class: [
          'border border-[var(--ds-action-secondary-fg)] bg-transparent text-[var(--ds-action-secondary-fg)]',
          'hover:bg-[var(--ds-action-secondary-hover-bg)] active:bg-[var(--ds-action-secondary-pressed-bg)]',
          'disabled:border-[var(--ds-action-disabled-on-container)] disabled:bg-transparent disabled:text-[var(--ds-action-disabled-on-container)]',
          'focus-visible:ring-2 focus-visible:ring-[color:var(--ds-action-focus-border)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        ].join(' '),
      },
      {
        variant: 'secondary',
        shape: 'pill',
        pillSurface: 'default',
        class: [
          'border border-solid border-[color:var(--ds-color-primary)] bg-transparent text-[color:var(--ds-color-primary)]',
          'hover:bg-[var(--ds-button-secondary-outline-hover-bg)] active:bg-[var(--ds-button-secondary-outline-pressed-bg)]',
          'disabled:border-[color:var(--ds-action-disabled-outline-border)] disabled:bg-transparent disabled:text-[color:var(--ds-action-disabled-outline-fg)]',
          'dark:border-[color:var(--ds-action-secondary-fg)] dark:text-[color:var(--ds-color-foreground)]',
          'dark:hover:bg-[var(--ds-action-secondary-hover-bg)] dark:active:bg-[var(--ds-action-secondary-pressed-bg)]',
          'focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)] focus-visible:ring-offset-[3px] focus-visible:ring-offset-background',
        ].join(' '),
      },
      {
        variant: 'secondary',
        shape: 'pill',
        pillSurface: 'chrome',
        class: [
          'border border-solid border-[color:var(--ds-button-pill-chrome-border)] bg-transparent text-white',
          'hover:border-[color:var(--ds-button-pill-chrome-border-hover)] hover:bg-[var(--ds-button-pill-chrome-hover-bg)]',
          'active:bg-[var(--ds-button-pill-chrome-pressed-bg)]',
          'disabled:border-[color:var(--ds-button-pill-chrome-disabled-border)] disabled:text-[color:var(--ds-button-pill-chrome-disabled-fg)]',
          'focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)] focus-visible:ring-offset-[3px] focus-visible:ring-offset-[#0f172a]',
        ].join(' '),
      },
    ],
    defaultVariants: { variant: 'primary', shape: 'default', pillSurface: 'default' },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  /** Figma `4449:52572` — full radius + `gap-rg` between label and icon. */
  shape?: 'default' | 'pill';
  /**
   * `default` — Dev Mode tokens (secondary-rest #3054b1 on light paper).
   * `chrome` — pill on MAPS dark strip / charcoal frame (light stroke + white label), per `4449:52572` previews.
   */
  pillSurface?: 'default' | 'chrome';
  /** Trailing slot (e.g. `<ButtonCloseIcon />` — 20×20). */
  endIcon?: ReactNode;
};

/**
 * MAPS **Button** — Figma `2808:6654`; pill + close `4449:52572` (`shape="pill"`, optional `pillSurface`, `endIcon`).
 * Dismiss: use `onClick` on the `<button>` (single control; invalid to nest buttons for the icon).
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = 'primary',
    shape = 'default',
    pillSurface: pillSurfaceProp,
    type = 'button',
    endIcon,
    children,
    ...props
  },
  ref,
) {
  const pillSurface = useMemo(() => {
    if (shape !== 'pill' || variant !== 'secondary') return 'default' as const;
    return pillSurfaceProp ?? 'default';
  }, [shape, variant, pillSurfaceProp]);

  return (
    <button
      ref={ref}
      type={type}
      className={cx(buttonVariants({ variant, shape, pillSurface }), className)}
      {...props}
    >
      {children}
      {endIcon ? (
        <span
          className="pointer-events-none inline-flex size-5 shrink-0 items-center justify-center [&>svg]:size-full"
          aria-hidden
        >
          {endIcon}
        </span>
      ) : null}
    </button>
  );
});

export default Button;
