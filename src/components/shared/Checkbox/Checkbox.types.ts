import type { InputHTMLAttributes, ReactNode } from 'react';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /**
   * Visible label text (Figma `Label` string). Ignored when `children` is set.
   */
  label?: string;
  children?: ReactNode;
};
