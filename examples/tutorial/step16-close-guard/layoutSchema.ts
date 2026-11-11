import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single-group layout with one unsaved protected tab and one clean immediately-closable tab.
 * [KO] 미저장 닫기 보호 탭 1개와 즉시 닫기가 가능한 저장 완료 탭 1개로 구성된 단일 그룹 레이아웃입니다.
 */
export const step16LayoutSchema: RedDokiaLayoutSchema = {
  id: 'guard-root',
  type: 'row',
  children: [
    {
      id: 'guard-stage',
      centerStage: true,
      // [EN] 'guard-unsaved-doc' triggers the async close guard; 'guard-clean-doc' closes immediately
      // [KO] 'guard-unsaved-doc'은 비동기 닫기 가드를 트리거하며, 'guard-clean-doc'은 즉시 닫힘
      views: ['guard-unsaved-doc', 'guard-clean-doc'],
      weight: 100,
    },
  ],
};
