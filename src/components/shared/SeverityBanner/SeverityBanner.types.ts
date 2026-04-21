import type { ReactNode } from 'react';

export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';

export type SeverityBannerProps = {
  level: SeverityLevel;
  label?: ReactNode;
  message?: ReactNode;
  className?: string;
};
