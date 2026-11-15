import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` split layout demonstrating Zero-Unmount state preservation when moving or floating tabs.
 * [KO] 탭을 다른 그룹(`right`)이나 플로팅 창으로 옮겨도 컴포넌트 상태가 초기화되지 않는 Zero-Unmount 보존을 시연합니다.
 */
export const step22LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Center group with Keep-Alive canvas tab alongside lazy (`eagerMount: false`) and eager (`eagerMount: true`) tabs
  // [KO] 활성 Keep-Alive 캔버스 탭과 백그라운드 Lazy / Eager 프로브 탭을 담은 중앙 그룹
  center: {
    views: ['zu-keepalive-canvas', 'zu-lazy-probe', 'zu-eager-probe'],
    activeViewId: 'zu-keepalive-canvas',
  },

  // [EN] Right drop target group where `zu-keepalive-canvas` can be moved without unmounting
  // [KO] `zu-keepalive-canvas` 탭을 언마운트 없이 이동시켜 볼 수 있는 우측 그룹
  right: ['zu-drop-target'],
};
