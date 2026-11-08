import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 15: CSS-First 테마 아키텍처 (themes.css & data-reddokia-theme) 및 TopBar / StatusBar 슬롯
 */
export const step15Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      size: 620,
      centerStage: true,
      views: ['theme-studio']
    },
    {
      size: 380,
      views: ['theme-preview-card']
    }
  ]
};
