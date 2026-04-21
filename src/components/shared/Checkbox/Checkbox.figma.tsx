import figma from '@figma/code-connect/react';
import { Checkbox } from './Checkbox';

const checkboxUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=2808-5653';

/**
 * Figma `Checkbox` (2808:5653) — `Selected` × interactive `State` (rest/hover/pressed/focus/disabled via CSS).
 */
figma.connect(Checkbox, checkboxUrl, {
  props: {
    defaultChecked: figma.boolean('Selected'),
    label: figma.string('Label'),
  },
  example: ({ defaultChecked, label }) => (
    <Checkbox defaultChecked={defaultChecked} label={label} />
  ),
});
