import figma from '@figma/code-connect/react';
import { ProgressIndicator, ProgressIndicatorStage } from './ProgressIndicator';

const progressIndicatorUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=3107-7135';
const progressIndicatorStageUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=3107-5710';

/** Figma "Progress Indicator" (3107:7135) — no component properties on the frame. */
figma.connect(ProgressIndicator, progressIndicatorUrl, {
  example: () => <ProgressIndicator />,
});

/**
 * Figma "Progress Indicator Stage" (3107:5710).
 * Maps: `Text`, `State`, `Position` (nested `Icon Component` props are not surfaced on this component).
 */
figma.connect(ProgressIndicatorStage, progressIndicatorStageUrl, {
  props: {
    Text: figma.string('Text'),
    State: figma.enum('State', {
      Current: 'Current',
      Pending: 'Pending',
      Complete: 'Complete',
    }),
    Position: figma.enum('Position', {
      First: 'First',
      Middle: 'Middle',
      Last: 'Last',
    }),
  },
  example: ({ Text, State, Position }) => (
    <ProgressIndicatorStage Text={Text} State={State} Position={Position} />
  ),
});
