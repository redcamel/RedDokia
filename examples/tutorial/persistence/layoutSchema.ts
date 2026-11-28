import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-panel Persistence Studio layout pairing `persistence-studio` (left EdgeBar) with a single `sandbox` pane (`contents`).
 * [KO] 좌측 EdgeBar의 `persistence-studio`와 우측 단일 `sandbox` 패널로 구성된 영속성·스냅샷 테스트 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['persistence-studio'],
    size: 360,
  },
  contents: ['sandbox'],
};
