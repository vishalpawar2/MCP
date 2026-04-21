import { cx } from 'class-variance-authority';
import { forwardRef, useId } from 'react';
import type { CheckboxProps } from './Checkbox.types';

function CheckMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M2.5 6.2 5 8.7 9.5 3.3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * MAPS **Checkbox** — Figma `2808:5653` (`Selected` × `Rest` / `Hover` / `Pressed` / `Focus` / `Disabled`).
 * Hover / pressed: circular ripple (`--ds-checkbox-*-ripple`); focus: ring aligned with Button / ThemeToggle.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, label, children, disabled, id: idProp, ...props },
  ref,
) {
  const uid = useId();
  const id = idProp ?? uid;
  const labelContent = children ?? (label != null && label !== '' ? label : null);

  return (
    <label
      className={cx(
        'inline-flex cursor-pointer items-center gap-ds-sm font-button text-base font-normal leading-6 tracking-body text-ink',
        'group/checkbox has-[:disabled]:cursor-not-allowed',
        disabled && 'cursor-not-allowed',
        className,
      )}
    >
      <input
        ref={ref}
        id={id}
        type="checkbox"
        disabled={disabled}
        className={cx(
          'peer sr-only',
          disabled && 'pointer-events-none',
        )}
        {...props}
      />
      <span
        className={cx(
          'relative inline-flex h-4 w-4 shrink-0 items-center justify-center',
          'peer-checked:[&_.checkbox-box]:border-transparent peer-checked:[&_.checkbox-box]:bg-[var(--ds-color-primary)]',
          'peer-disabled:[&_.checkbox-box]:border-[color:var(--ds-icon-button-border-disabled)]',
          'peer-checked:peer-disabled:[&_.checkbox-box]:border-transparent peer-checked:peer-disabled:[&_.checkbox-box]:bg-[var(--ds-action-disabled-container)]',
          'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--ds-color-focus-ring)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
          'peer-checked:[&_.checkbox-check]:opacity-100',
          'peer-checked:peer-disabled:[&_.checkbox-check]:text-[var(--ds-action-disabled-on-container)]',
        )}
      >
        <span
          aria-hidden
          className={cx(
            'checkbox-ripple pointer-events-none absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ds-checkbox-hover-ripple)] opacity-0 transition-opacity',
            !disabled && 'group-hover/checkbox:opacity-100 group-active/checkbox:bg-[var(--ds-checkbox-pressed-ripple)] group-active/checkbox:opacity-100',
            disabled && 'opacity-0',
          )}
        />
        <span className="checkbox-box relative z-[1] flex size-4 items-center justify-center rounded-sm border-2 border-[color:var(--ds-color-primary)] bg-transparent transition-colors" />
        <CheckMark className="checkbox-check pointer-events-none absolute left-1/2 top-1/2 z-[2] size-3 -translate-x-1/2 -translate-y-1/2 text-[var(--ds-color-primary-fg)] opacity-0 transition-opacity" />
      </span>
      {labelContent != null && (
        <span
          className={cx(
            'select-none',
            disabled && 'text-[var(--ds-action-disabled-on-container)]',
          )}
        >
          {labelContent}
        </span>
      )}
    </label>
  );
});
