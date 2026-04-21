import type { HTMLAttributes, ReactNode } from 'react';

/**
 * Figma component property `Function` on `Tag` (3094:5787).
 * Maps to design tokens `--ds-tag-*` in `design-tokens.css`.
 */
export type TagTone =
  | 'neutral'
  | 'disabled'
  | 'critical'
  | 'high'
  | 'medium'
  | 'best-practice'
  | 'low'
  | 'info'
  | 'error'
  | 'warning'
  | 'success';

/** Figma `Size`: Regular = body1, Small = body2. */
export type TagSize = 'regular' | 'small';

export type TagProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  tone?: TagTone;
  size?: TagSize;
  /** Optional leading icon (Figma “In progress” glyph per variant). */
  icon?: boolean;
  children?: ReactNode;
};
