import { cx } from 'class-variance-authority';
import { forwardRef, useId } from 'react';
import type { RadioProps } from './Radio.types';

/**
 * MAPS **Radio** — Figma `3909:10831` / `3909:10833` (radio + label; selected label uses medium weight).
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, label, children, disabled, id: idProp, ...props },
  ref,
) {
  const uid = useId();
  const id = idProp ?? uid;
  const labelContent = children ?? (label != null && label !== '' ? label : null);

  return (
    <label
      className={cx(
        'inline-flex cursor-pointer items-start gap-ds-sm font-button text-base font-normal leading-6 tracking-body text-ink',
        'group/radio has-[:disabled]:cursor-not-allowed',
        disabled && 'cursor-not-allowed',
        className,
      )}
    >
      <input
        ref={ref}
        id={id}
        type="radio"
        disabled={disabled}
        className={cx('peer sr-only', disabled && 'pointer-events-none')}
        {...props}
      />
      <span
        className={cx(
          'relative mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center',
          'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--ds-color-focus-ring)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
          'peer-disabled:[&_.radio-dot]:border-[color:var(--ds-icon-button-border-disabled)]',
          'peer-checked:peer-disabled:[&_.radio-dot]:border-[var(--ds-action-disabled-container)] peer-checked:peer-disabled:[&_.radio-dot]:bg-[var(--ds-action-disabled-container)]',
          'peer-checked:peer-disabled:[&_.radio-inner]:bg-[var(--ds-action-disabled-on-container)]',
          'peer-checked:[&_.radio-dot]:border-[color:var(--ds-color-primary)] peer-checked:[&_.radio-dot]:bg-[color:var(--ds-color-primary)]',
          'peer-checked:[&_.radio-inner]:opacity-100',
        )}
      >
        <span
          aria-hidden
          className={cx(
            'radio-ripple pointer-events-none absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ds-checkbox-hover-ripple)] opacity-0 transition-opacity',
            !disabled && 'group-hover/radio:opacity-100 group-active/radio:bg-[var(--ds-checkbox-pressed-ripple)] group-active/radio:opacity-100',
            disabled && 'opacity-0',
          )}
        />
        <span className="radio-dot relative z-[1] flex size-4 items-center justify-center rounded-full border-2 border-[color:var(--ds-color-primary)] bg-transparent transition-colors">
          <span className="radio-inner size-2 rounded-full bg-[color:var(--ds-color-primary-fg)] opacity-0 transition-opacity" />
        </span>
      </span>
      {labelContent != null && (
        <span
          className={cx(
            'select-none peer-checked:font-medium',
            disabled && 'text-[var(--ds-action-disabled-on-container)]',
          )}
        >
          {labelContent}
        </span>
      )}
    </label>
  );
});
