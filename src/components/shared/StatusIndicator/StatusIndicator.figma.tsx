import figma from '@figma/code-connect/react';
import { StatusIndicator } from './StatusIndicator';

const statusIndicatorUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=4133-13767';

/**
 * Figma `Status Indicator` (4133:13767) — `Active` (check vs cancel) + label.
 */
figma.connect(StatusIndicator, statusIndicatorUrl, {
  props: {
    active: figma.boolean('Active'),
  },
  example: ({ active }) => (
    <StatusIndicator active={active}>Label</StatusIndicator>
  ),
});
