import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column split layout demonstrating Zero-Unmount Keep-Alive reparenting (`safeMoveElement`), `eagerMount: false`, and `eagerMount: true`.
 * [KO] 무언마운트(Zero-Unmount) DOM 호스트 보존(`safeMoveElement`)과 지연 마운트(`eagerMount: false`)·즉시 마운트(`eagerMount: true`)를 비교하는 2열 레이아웃입니다.
 */
export const step22LayoutSchema: RedDokiaLayoutSchema = {
  id: 'zu-root',
  type: 'row',
  children: [
    {
      id: 'zu-left-group',
      centerStage: true,
      // [EN] Active keep-alive canvas tab alongside lazy (`eagerMount: false`) and eager (`eagerMount: true`) background tabs
      // [KO] 활성 Keep-Alive 캔버스 탭과 백그라운드 Lazy(`eagerMount: false`) / Eager(`eagerMount: true`) 프로브 탭
      views: ['zu-keepalive-canvas', 'zu-lazy-probe', 'zu-eager-probe'],
      activeView: 'zu-keepalive-canvas',
      weight: 58,
    },
    {
      id: 'zu-right-group',
      // [EN] Right drop target group where `zu-keepalive-canvas` can be moved without unmounting
      // [KO] `zu-keepalive-canvas` 탭을 언마운트 없이 이동시켜 볼 수 있는 우측 드롭 타깃 그룹
      views: ['zu-drop-target'],
      weight: 42,
    },
  ],
};
