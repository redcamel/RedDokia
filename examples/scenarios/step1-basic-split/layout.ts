import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP1_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { views: ['schema-guide'], size: 520 },
    { views: ['live-canvas'], size: 480 }
  ]
};
