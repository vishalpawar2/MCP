import { cx } from 'class-variance-authority';
import { useTheme } from '../../../theme/ThemeProvider';

type ThemeToggleProps = {
  className?: string;
};

/**
 * MAPS Toggle — Figma `40000224:6268` (interactive; design grid shows Rest/Hover/Pressed/Focus/Disabled).
 * Theme switching uses Tailwind `darkMode: 'class'` + CSS variables in `design-tokens.css`.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cx(
        'group/toggle inline-flex items-center gap-ds-sm rounded-md font-button text-base leading-6 tracking-body text-ink',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      <span
        className={cx(
          'relative inline-flex h-6 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ease-out',
          isDark
            ? 'bg-[var(--ds-toggle-on-track)] hover:bg-[var(--ds-toggle-on-track-hover)] active:bg-[var(--ds-toggle-on-track-active)]'
            : 'bg-[var(--ds-toggle-off-track)]',
        )}
      >
        <span
          className={cx(
            'pointer-events-none block h-5 w-5 rounded-full shadow-sm ring-1 ring-black/10 transition duration-200 ease-out will-change-transform',
            isDark
              ? 'translate-x-6 bg-[var(--ds-toggle-on-thumb)] group-hover/toggle:bg-[var(--ds-toggle-on-thumb-hover)]'
              : [
                  'translate-x-0 bg-[var(--ds-toggle-off-thumb)]',
                  'group-hover/toggle:bg-[var(--ds-toggle-off-thumb-hover)]',
                  'group-active/toggle:bg-[var(--ds-toggle-off-thumb-active)]',
                ].join(' '),
          )}
        />
      </span>
      <span className={cx('whitespace-nowrap', isDark ? 'font-medium' : 'font-normal')}>
        Dark mode
      </span>
    </button>
  );
}
