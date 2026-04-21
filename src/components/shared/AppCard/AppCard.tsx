import { cx } from 'class-variance-authority';
import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { SeverityBanner } from '../SeverityBanner';
import { StatusIndicator } from '../StatusIndicator';
import {
  IconAppCardAndroidLogo,
  IconAppCardAppleLogo,
  IconAppCardChipCancel,
  IconAppCardChipCheck,
  IconAppCardInProgress,
  IconAppCardRight,
  IconAppCardSettings,
  IconAppCardUpload,
} from './AppCard.icons';
import type { AppCardProps, AppCardStatusItem, AppCardVariant } from './AppCard.types';

const DEFAULT_STATUSES: AppCardStatusItem[] = [
  { active: true, label: 'Assessed' },
  { active: false, label: 'Protected' },
  { active: false, label: 'Monitored' },
];

type FooterChipTone = 'success' | 'info' | 'error';

function AppCardFooterChip({
  tone,
  icon,
  children,
}: {
  tone: FooterChipTone;
  icon: 'check' | 'spinner' | 'cancel';
  children: ReactNode;
}) {
  const toneClass =
    tone === 'success'
      ? 'bg-[var(--ds-tag-success-bg)] text-[var(--ds-tag-success-fg)]'
      : tone === 'info'
        ? 'bg-[var(--ds-tag-info-bg)] text-[var(--ds-tag-info-fg)]'
        : 'bg-[var(--ds-tag-error-bg)] text-[var(--ds-tag-error-fg)]';

  return (
    <div
      className={cx(
        'inline-flex max-w-full items-center gap-ds-xs rounded-sm px-ds-sm py-ds-xxs font-button text-sm leading-5 tracking-body',
        toneClass,
      )}
    >
      <span className="inline-flex size-4 shrink-0 items-center justify-center">
        {icon === 'check' && <IconAppCardChipCheck className="size-4" />}
        {icon === 'spinner' && (
          <IconAppCardInProgress className="size-4 animate-spin text-current" />
        )}
        {icon === 'cancel' && <IconAppCardChipCancel className="size-4" />}
      </span>
      <span className="min-w-0 truncate whitespace-nowrap">{children}</span>
    </div>
  );
}

function footerActionsMuted(
  variant: AppCardVariant,
  selectable: boolean,
  selected: boolean,
): boolean {
  if (selectable && selected) return true;
  return (
    variant === 'processing' ||
    variant === 'firstProcessing' ||
    variant === 'firstProcessingFailed'
  );
}

type ChipDef = {
  tone: FooterChipTone;
  icon: 'check' | 'spinner' | 'cancel';
  label: string;
};

function getFooterChip(
  variant: AppCardVariant,
  l: {
    newBuildLabel: string;
    processingLabel: string;
    firstProcessingLabel: string;
    processingFailedLabel: string;
  },
): ChipDef | null {
  switch (variant) {
    case 'default':
      return null;
    case 'newBuildUploaded':
      return { tone: 'success', icon: 'check', label: l.newBuildLabel };
    case 'processing':
      return { tone: 'info', icon: 'spinner', label: l.processingLabel };
    case 'processingFailed':
      return { tone: 'error', icon: 'cancel', label: l.processingFailedLabel };
    case 'firstProcessing':
      return { tone: 'info', icon: 'spinner', label: l.firstProcessingLabel };
    case 'firstProcessingFailed':
      return { tone: 'error', icon: 'cancel', label: l.processingFailedLabel };
    default:
      return null;
  }
}

/**
 * MAPS **App Card** — Figma `4342:21284` (`Type` × `Selectable` × `State`).
 * Icons: Logo Library `4141:14096`, Icon Library `3867:5024` (see `AppCard.icons.tsx`).
 */
export function AppCard({
  className,
  title,
  variant = 'default',
  logo,
  severityLevel = 'critical',
  severityLabel,
  severityMessage,
  banner,
  statuses = DEFAULT_STATUSES,
  monitoredDetails = false,
  totalDevicesLabel = 'Total Devices:',
  totalDevicesValue = '150k',
  criticalThreatsLabel = 'Critical Threats:',
  criticalThreatsValue = '1%',
  version = 'v1.0.0',
  buildCountLabel = '1 Build',
  processingLabel = 'Processing...',
  newBuildLabel = 'New Build',
  firstProcessingLabel = 'Processing New App...',
  processingFailedLabel = 'Processing failed',
  platform = 'apple',
  platformIcon,
  selectable = false,
  selected: selectedProp,
  defaultSelected = false,
  onSelectedChange,
  showChevron = true,
  onChevronClick,
  onSettingsClick,
  onUploadClick,
}: AppCardProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultSelected);
  const isControlled = selectedProp !== undefined;
  const selected = isControlled ? selectedProp : uncontrolled;

  const setSelected = useCallback(
    (v: boolean) => {
      if (!isControlled) setUncontrolled(v);
      onSelectedChange?.(v);
    },
    [isControlled, onSelectedChange],
  );

  const isSkeletonVariant =
    variant === 'firstProcessing' || variant === 'firstProcessingFailed';
  const showMiddleBlock = !isSkeletonVariant;

  const showVersionInFooter =
    variant === 'default' ||
    variant === 'newBuildUploaded' ||
    variant === 'processingFailed';

  const showBuildCount = variant === 'default';

  const chipDef = getFooterChip(variant, {
    newBuildLabel,
    processingLabel,
    firstProcessingLabel,
    processingFailedLabel,
  });

  const mutedFooter = footerActionsMuted(variant, selectable, selected);

  const actionBtnClass = mutedFooter
    ? 'border-[color:var(--ds-action-disabled-container)] text-ds-icon-muted'
    : undefined;

  const defaultPlatformIcon =
    platform === 'android' ? (
      <IconAppCardAndroidLogo className="size-5" />
    ) : (
      <IconAppCardAppleLogo className="size-5" />
    );

  return (
    <article
      className={cx(
        'flex min-w-[min(100%,343px)] w-full max-w-[402px] flex-col gap-ds-lg rounded-xl border border-solid bg-background px-ds-lg pb-ds-lg pt-5 text-foreground transition-shadow',
        isSkeletonVariant && 'overflow-hidden',
        selectable && selected && 'border-[color:var(--ds-color-primary)] shadow-sm',
        !(selectable && selected) && 'border-border',
        !selectable && variant === 'default' && 'hover:shadow-md',
        className,
      )}
    >
      <div className="flex w-full flex-col gap-ds-lg">
        <div className="flex w-full items-center gap-ds-lg">
          <div className="flex min-w-0 flex-1 items-center gap-ds-sm">
            <div className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-sm">
              {logo ?? (
                <span className="flex size-6 items-center justify-center rounded-sm bg-neutral-200 text-[10px] font-medium text-ink dark:bg-neutral-700">
                  App
                </span>
              )}
            </div>
            <h2 className="min-w-0 flex-1 font-button text-xl font-normal uppercase leading-6 tracking-title text-ink">
              {title}
            </h2>
          </div>
          {selectable ? (
            <Checkbox
              checked={selected}
              onChange={(e) => setSelected(e.target.checked)}
              aria-label={`Select ${title}`}
              className="shrink-0"
            />
          ) : (
            showChevron && (
              <button
                type="button"
                className={cx(
                  '-m-1 shrink-0 rounded-sm p-1 text-ink',
                  'hover:bg-[var(--ds-icon-button-bg-hover)] active:bg-[var(--ds-icon-button-bg-pressed)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ds-color-focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                )}
                aria-label="Open app details"
                onClick={onChevronClick}
              >
                <IconAppCardRight className="h-5 w-5" />
              </button>
            )
          )}
        </div>

        {isSkeletonVariant && (
          <div className="flex w-full flex-col gap-ds-lg" aria-busy aria-label="Loading">
            <div className="h-7 w-full animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800" />
            <div className="h-7 w-full animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800" />
          </div>
        )}

        {showMiddleBlock &&
          (banner ?? (
            <>
              <SeverityBanner
                level={severityLevel}
                label={severityLabel}
                message={severityMessage}
                className="max-w-none"
              />
              <div className="flex w-full flex-col gap-ds-sm">
                <div className="flex flex-wrap items-center gap-ds-md">
                  {statuses.map((s) => (
                    <StatusIndicator key={s.label} active={s.active}>
                      {s.label}
                    </StatusIndicator>
                  ))}
                </div>
                {monitoredDetails && (
                  <div className="flex flex-wrap items-center gap-ds-md text-sm leading-5 tracking-[0.5px]">
                    <div className="flex items-baseline gap-ds-sm whitespace-nowrap">
                      <span className="text-ds-status-inactive">{totalDevicesLabel}</span>
                      <span className="font-button text-ink">{totalDevicesValue}</span>
                    </div>
                    <span className="inline-block h-4 w-px shrink-0 bg-border" aria-hidden />
                    <div className="flex items-baseline gap-ds-sm whitespace-nowrap">
                      <span className="text-ds-status-inactive">{criticalThreatsLabel}</span>
                      <span className="font-button font-medium text-ds-error-emphasis">
                        {criticalThreatsValue}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </>
          ))}
      </div>

      <div className="flex w-full flex-col gap-ds-lg">
        <div className="h-px w-full border-t border-dashed border-border" aria-hidden />
        <div className="flex w-full items-center gap-ds-lg">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-ds-md">
            <div className="flex size-6 shrink-0 items-center justify-center text-ds-status-inactive">
              {platformIcon ?? defaultPlatformIcon}
            </div>
            <span className="inline-block h-4 w-px shrink-0 bg-border" aria-hidden />

            {showVersionInFooter && (
              <>
                <p className="whitespace-nowrap font-button text-base leading-6 tracking-body text-ds-status-inactive">
                  {version}
                </p>
                {(showBuildCount || chipDef) && (
                  <span className="inline-block h-4 w-px shrink-0 bg-border" aria-hidden />
                )}
              </>
            )}

            {showBuildCount && (
              <p className="whitespace-nowrap font-button text-base leading-6 tracking-body text-ds-status-inactive">
                {buildCountLabel}
              </p>
            )}

            {chipDef && (
              <AppCardFooterChip tone={chipDef.tone} icon={chipDef.icon}>
                {chipDef.label}
              </AppCardFooterChip>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <IconButton
              type="button"
              size="small"
              aria-label="Settings"
              className={actionBtnClass}
              onClick={onSettingsClick}
            >
              <IconAppCardSettings className="h-5 w-5" />
            </IconButton>
            <IconButton
              type="button"
              size="small"
              aria-label="Upload build"
              className={actionBtnClass}
              onClick={onUploadClick}
            >
              <IconAppCardUpload className="h-5 w-5" />
            </IconButton>
          </div>
        </div>
      </div>
    </article>
  );
}
