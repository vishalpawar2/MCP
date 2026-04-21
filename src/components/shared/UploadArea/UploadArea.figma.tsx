import figma from '@figma/code-connect/react';
import { UploadArea } from './UploadArea';

const uploadAreaUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=3909-10832';

/**
 * Figma `Upload Area` / `UploadFile` (3909:10832) — `State`: Rest / File Hover (drag-over in code).
 */
figma.connect(UploadArea, uploadAreaUrl, {
  example: () => <UploadArea />,
});
