import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP8_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { views: ['shell-theme-guide'], size: 520 },
    { views: ['theme-preview-card'], size: 480 }
  ]
};
