import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Spawner sidebar (`leftTopEdgeBar`) + dynamic stage (`contents`) controlled via external `ref`/`onReady` and `openView(id, { templateId, params })`.
 * [KO] 외부 컨트롤러(`ref`/`onReady`)와 런타임 동적 탭 생성(`openView(id, { templateId, params })`)을 시연하는 2패널 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Collapsible left sidebar toggled via external `toggleEdgeBar('left')`
  // [KO] 외부 `toggleEdgeBar('left')`로 접고 펼치는 좌측 스포너 사이드바
  leftTopEdgeBar: {
    children: ['spawner'],
    size: 250,
  },
  // [EN] Target document stage where dynamic tabs open via `openView(..., { targetGroupId: 'contents' })`
  // [KO] `openView(..., { targetGroupId: 'contents' })`로 동적 탭이 열리는 중앙 본문 영역
  contents: ['entity-template'],
};
