import figma from '@figma/code-connect/react';
import { AppCard } from './AppCard';

const appCardUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=4342-21284';

/**
 * Figma `App Card` (4342:21284) — `Type` × `Selectable` × `State`.
 * Icons: Logo Library `4141:14096` (platform), Icon Library `3867:5024` (Right, Settings, Upload, chips).
 */
figma.connect(AppCard, appCardUrl, {
  props: {
    variant: figma.enum('Type', {
      Default: 'default',
      'New Build Uploaded': 'newBuildUploaded',
      Processing: 'processing',
      'Processing Failed': 'processingFailed',
      '1st Processing': 'firstProcessing',
      '1st Processing Failed': 'firstProcessingFailed',
    }),
  },
  example: ({ variant }) => (
    <AppCard
      title="Chase Mobile US"
      variant={variant}
      selectable
      defaultSelected
      monitoredDetails
    />
  ),
});
