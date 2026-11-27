import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-tab layout contrasting global `getTabContextMenuItems` (`global-menu-tab`) vs per-view `viewSchema.contextMenuItems` (`per-view-menu-tab`).
 * [KO] 전역 `getTabContextMenuItems`(`global-menu-tab`)와 개별 `viewSchema.contextMenuItems`(`per-view-menu-tab`)를 1:1로 비교하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['global-menu-tab', 'per-view-menu-tab'],
};
