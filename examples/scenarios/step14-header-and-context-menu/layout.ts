import type { RedDokiaLayoutSchema } from '../../../src';

/**
 * Step 14: 그룹 헤더 우측 액션 슬롯 (renderGroupHeaderActions) & 우클릭 메뉴 확장 (getExtraTabContextMenuItems)
 */
export const step14Layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-ext-left',
      size: 560,
      centerStage: true,
      views: ['ext-editor-1', 'ext-editor-2'],
      activeView: 'ext-editor-1'
    },
    {
      id: 'group-ext-right',
      size: 440,
      views: ['ext-log']
    }
  ]
};
