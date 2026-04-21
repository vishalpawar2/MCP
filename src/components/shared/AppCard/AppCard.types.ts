import type { ReactNode } from 'react';
import type { SeverityLevel } from '../SeverityBanner';

/**
 * Figma `4342:21284` **Type** column — maps to footer tag + middle content.
 * `State` (Rest/Hover/…) is expressed with CSS on the card; `Selectable` via `selectable` + `selected`.
 */
export type AppCardVariant =
  | 'default'
  | 'newBuildUploaded'
  | 'processing'
  | 'processingFailed'
  | 'firstProcessing'
  | 'firstProcessingFailed';

export type AppCardStatusItem = {
  active: boolean;
  label: string;
};

export type AppCardProps = {
  className?: string;
  title: string;
  /** Figma `Type` — drives footer tag, skeleton, and which middle blocks render. */
  variant?: AppCardVariant;
  /** 24×24 slot — app mark (image or SVG). */
  logo?: ReactNode;
  severityLevel?: SeverityLevel;
  severityLabel?: ReactNode;
  severityMessage?: ReactNode;
  banner?: ReactNode;
  statuses?: AppCardStatusItem[];
  monitoredDetails?: boolean;
  totalDevicesLabel?: string;
  totalDevicesValue?: string;
  criticalThreatsLabel?: string;
  criticalThreatsValue?: string;
  version?: string;
  buildCountLabel?: string;
  /** Footer status chip copy (defaults match Figma per `variant`). */
  processingLabel?: string;
  newBuildLabel?: string;
  firstProcessingLabel?: string;
  processingFailedLabel?: string;
  /** Footer platform glyph — `4141:14096` Logo Library (`apple` | `android`); override with `platformIcon`. */
  platform?: 'apple' | 'android';
  platformIcon?: ReactNode;
  selectable?: boolean;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  showChevron?: boolean;
  onChevronClick?: () => void;
  onSettingsClick?: () => void;
  onUploadClick?: () => void;
};
