import figma from '@figma/code-connect/react';
import Button, { ButtonCloseIcon } from './Button';

/**
 * Primary/Secondary default button (`2808:6654`) is often mapped in **Code Connect UI** first.
 * Publishing the same node from the CLI fails with “mapping already exists” — keep UI mapping for that set,
 * or run `npx figma connect unpublish` for that node before re-publishing from code.
 *
 * This file publishes the **pill + close** variant only (`4449:52572`).
 */
const buttonPillCloseUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=4449-52572';

/**
 * Figma `Button` (4449:52572) — Secondary outline, pill, label + close (`gap-rg` 8px, icon 20×20).
 * Dark frame: wrap in dark surface + `pillSurface="chrome"`; light Dev Mode: `pillSurface` omitted (blue stroke).
 */
figma.connect(Button, buttonPillCloseUrl, {
  example: () => (
    <div className="inline-flex rounded-lg bg-[#0f172a] p-4">
      <Button variant="secondary" shape="pill" pillSurface="chrome" endIcon={<ButtonCloseIcon />}>
        Label
      </Button>
    </div>
  ),
});
