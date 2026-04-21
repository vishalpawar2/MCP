import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type IconButtonSize = 'large' | 'small';

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  size?: IconButtonSize;
  /** Custom icon (use `currentColor` / `text-ds-icon` for theme). Raster `<img>` won’t track `.dark`. */
  children?: ReactNode;
  /** Required for icon-only controls (WCAG). */
  'aria-label': string;
};
