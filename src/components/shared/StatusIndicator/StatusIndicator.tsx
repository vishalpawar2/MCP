import { cx } from 'class-variance-authority';
import type { StatusIndicatorProps } from './StatusIndicator.types';

/**
 * Inline SVGs — `currentColor` + tokens (`text-ds-status-*`) so light/dark match Figma; avoid raster MCP URLs.
 */
function IconStatusCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle
        cx="10"
        cy="10"
        r="8.25"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6.25 10.25 8.5 12.5 13.75 7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconStatusInactive({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle
        cx="10"
        cy="10"
        r="8.25"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M7 7 13 13 M13 7 7 13"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * MAPS **Status Indicator** — Figma `4133:13767` (`Active` × icon + label).
 * Spacing: gap-rg (8px), row height 20px, body2 + tracking body.
 */
export function StatusIndicator({
  active = true,
  children = 'Label',
  className,
}: StatusIndicatorProps) {
  return (
    <div
      className={cx(
        'inline-flex h-5 items-center gap-ds-sm font-button text-sm leading-5 tracking-body',
        /* Direct token refs + ! so `text-foreground` (later in Tailwind’s CSS) can’t override. */
        active
          ? '!text-[color:var(--ds-status-indicator-success-text)]'
          : '!text-[color:var(--ds-status-indicator-inactive-text)]',
        className,
      )}
    >
      <span className="inline-flex size-5 shrink-0 items-center justify-center text-inherit">
        {active ? (
          <IconStatusCheck className="size-5 shrink-0 text-inherit" />
        ) : (
          <IconStatusInactive className="size-5 shrink-0 text-inherit" />
        )}
      </span>
      <span className="shrink-0 whitespace-nowrap">{children}</span>
    </div>
  );
}
