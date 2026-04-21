import figma from '@figma/code-connect/react';
import { SeverityBanner } from './SeverityBanner';

const severityBannerUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=4133-13873';

/**
 * Figma `Severity Banner` (4133:13873) — `Level` variants (gradients + border from design tokens).
 */
figma.connect(SeverityBanner, severityBannerUrl, {
  props: {
    level: figma.enum('Level', {
      Critical: 'critical',
      High: 'high',
      Medium: 'medium',
      Low: 'low',
    }),
  },
  example: ({ level }) => <SeverityBanner level={level} />,
});
