import figma from '@figma/code-connect/react';
import { Tag } from './Tag';

const tagUrl =
  'https://www.figma.com/design/VuFjMLBDrFeYhOhcqfGJtE/MAPS?node-id=3094-5787';

figma.connect(Tag, tagUrl, {
  props: {
    tone: figma.enum('Function', {
      Neutral: 'neutral',
      Disabled: 'disabled',
      Critical: 'critical',
      High: 'high',
      Medium: 'medium',
      'Best Practice': 'best-practice',
      Low: 'low',
      Info: 'info',
      Error: 'error',
      Warning: 'warning',
      Success: 'success',
    }),
    size: figma.enum('Size', {
      Regular: 'regular',
      Small: 'small',
    }),
  },
  example: ({ tone, size }) => (
    <Tag tone={tone} size={size}>
      Label
    </Tag>
  ),
});
