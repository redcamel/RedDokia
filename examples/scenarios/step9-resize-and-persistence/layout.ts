import type { RedDokiaLayoutSchema } from 'reddokia';

export const STEP9_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { views: ['persistence-guide'], size: 520 },
    { views: ['json-inspector'], size: 480 }
  ]
};
