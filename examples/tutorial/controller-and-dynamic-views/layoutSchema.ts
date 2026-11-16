import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Spawner sidebar (`left`) + Editor stage (`center`) + Inspector (`right`) controlled via external `ref`/`onReady` and parameterized `openView(id, { templateId, params })`.
 * [KO] 외부 컨트롤러(`ref`/`onReady`)와 런타임 동적 탭 생성(`openView(id, { templateId, params })`)을 함께 시연하는 3컬럼 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    views: ['spawner'],
    size: 250,
  },
  contents: ['entity-template'],
  rightTopEdgeBar: {
    views: ['inspector'],
    size: 240,
  },
};
