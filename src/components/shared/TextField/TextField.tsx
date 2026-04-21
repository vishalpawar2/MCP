import { cx } from 'class-variance-authority';
import { forwardRef } from 'react';
import type { TextFieldProps } from './TextField.types';

/**
 * Single-line **Input Field** — Figma `3909:10835` (`component/stroke/line-rg`, `gap-md`, `rad-xs`, body1).
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { className, type = 'text', ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cx(
        'w-full min-w-0 rounded-sm border-solid border-ds-stroke-sm border-ds-field-border bg-ds-field-bg',
        'px-ds-md py-ds-md font-button text-base font-normal tracking-body text-ink',
        'placeholder:text-ds-status-inactive',
        'transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
});
