import figma from '@figma/code-connect/react';
import { IconButton } from './IconButton';

const iconButtonUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=3170-9882';

figma.connect(IconButton, iconButtonUrl, {
  props: {
    size: figma.enum('Size', {
      Large: 'large',
      Small: 'small',
    }),
  },
  example: ({ size }) => (
    <IconButton size={size} aria-label="Back" type="button" />
  ),
});
