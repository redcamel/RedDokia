import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single-group layout with a dirty-tracked JSON config tab and a badge-counter diagnostics tab.
 * [KO] 미저장 점(Dirty Dot) 상태를 추적하는 JSON 설정 탭과 배지 카운터를 표시하는 진단 탭으로 구성된 레이아웃입니다.
 */
export const step15LayoutSchema: RedDokiaLayoutSchema = {
  id: 'dirty-root',
  type: 'row',
  children: [
    {
      id: 'dirty-editor-group',
      centerStage: true,
      // [EN] 'dirty-doc' starts with dirty: true; 'dirty-problems' starts with badge: 3
      // [KO] 'dirty-doc'은 dirty: true 상태, 'dirty-problems'는 badge: 3 상태로 시작
      views: ['dirty-doc', 'dirty-problems'],
      weight: 100,
    },
  ],
};
