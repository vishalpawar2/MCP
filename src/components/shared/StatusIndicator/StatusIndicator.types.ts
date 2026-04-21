import type { ReactNode } from 'react';

export type StatusIndicatorProps = {
  /** When true, show check icon + success color; when false, cancel icon + tertiary/inactive color. */
  active?: boolean;
  children?: ReactNode;
  className?: string;
};
