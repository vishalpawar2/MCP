import { cva, cx } from 'class-variance-authority';
import type { SeverityBannerProps, SeverityLevel } from './SeverityBanner.types';

/**
 * Figma 4133:13873 — frame is open on the right: left stroke + top/bottom strokes
 * fade to transparent (no vertical right border). Only left corners are rounded.
 */
const rootVariants = cva(
  'relative max-w-[370px] overflow-hidden rounded-l-lg border-l border-solid font-button text-sm leading-5 tracking-body text-ink',
  {
    variants: {
      level: {
        critical:
          'border-[color:var(--ds-severity-banner-critical-stroke)] [background-image:var(--ds-severity-banner-critical-bg)]',
        high:
          'border-[color:var(--ds-severity-banner-high-border)] bg-gradient-to-r from-[var(--ds-severity-banner-high-from)] to-transparent',
        medium:
          'border-[color:var(--ds-severity-banner-medium-border)] bg-gradient-to-r from-[var(--ds-severity-banner-medium-from)] to-transparent',
        low:
          'border-[color:var(--ds-severity-banner-low-border)] bg-gradient-to-r from-[var(--ds-severity-banner-low-from)] to-transparent',
      },
    },
  },
);

const STROKE: Record<SeverityLevel, string> = {
  critical: 'var(--ds-severity-banner-critical-stroke)',
  high: 'var(--ds-severity-banner-high-border)',
  medium: 'var(--ds-severity-banner-medium-border)',
  low: 'var(--ds-severity-banner-low-border)',
};

const DEFAULT_LABEL: Record<SeverityLevel, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

const DEFAULT_MESSAGE: Record<SeverityLevel, string> = {
  critical: '7 Findings Need Attention',
  high: '7 Findings Need Attention',
  medium: 'No Critical or High Findings',
  low: 'No Critical or High Findings',
};

export function SeverityBanner({
  level,
  label,
  message,
  className,
}: SeverityBannerProps) {
  const labelContent = label ?? DEFAULT_LABEL[level];
  const messageContent = message ?? DEFAULT_MESSAGE[level];
  const stroke = STROKE[level];
  const fadeStroke = {
    background: `linear-gradient(to right, ${stroke}, transparent)`,
  } as const;

  return (
    <div className={cx(rootVariants({ level }), className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px"
        style={fadeStroke}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-px"
        style={fadeStroke}
      />
      <div className="relative z-[1] flex items-center gap-ds-sm px-ds-lg py-ds-sm">
        <span className="shrink-0">{labelContent}</span>
        <span
          className="inline-block h-4 w-px shrink-0 bg-border"
          aria-hidden
        />
        <span className="min-w-0 flex-1">{messageContent}</span>
      </div>
    </div>
  );
}
