import { cva, cx } from 'class-variance-authority';
import { forwardRef } from 'react';
import type { IconButtonProps } from './IconButton.types';

/**
 * Default “back” arrow as SVG so **stroke follows `currentColor`** and theme tokens
 * (`--ds-icon-button-icon*` in `design-tokens.css`). Figma MCP **raster** exports are fixed color
 * and do not update when `html.dark` toggles — avoid `<img src={figmaAsset}>` for themeable icons.
 */
function IconBackArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const iconButtonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center border border-solid',
    'border-[color:var(--ds-icon-button-border)] bg-transparent',
    'text-ds-icon transition-colors',
    'hover:bg-[var(--ds-icon-button-bg-hover)] active:bg-[var(--ds-icon-button-bg-pressed)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)]',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:border-[color:var(--ds-icon-button-border-disabled)] disabled:bg-transparent',
    'disabled:text-ds-icon-muted',
  ].join(' '),
  {
    variants: {
      size: {
        large: 'min-h-12 min-w-12 rounded-sm p-ds-md [&_svg]:h-6 [&_svg]:w-6',
        small: 'min-h-9 min-w-9 rounded-sm p-ds-sm [&_svg]:h-5 [&_svg]:w-5',
      },
    },
    defaultVariants: { size: 'large' },
  },
);

/**
 * MAPS **Icon Button** — Figma `3170:9882` (`Size` × interactive states).
 * Tokens: `--ds-icon-button-*`, Tailwind `text-ds-icon` / `text-ds-icon-muted`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, size = 'large', children, disabled, type = 'button', ...props },
  ref,
) {
  const showDefault = children === undefined || children === null;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cx(iconButtonVariants({ size }), className)}
      data-name="Icon Button"
      {...props}
    >
      {showDefault ? <IconBackArrow /> : children}
    </button>
  );
});
