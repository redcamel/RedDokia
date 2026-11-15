import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Compare a normal `left` group (collapses away when all tabs close) against the protected `center` workspace.
 * [KO] 모든 탭을 닫으면 자동으로 접혀 사라지는 `left` 그룹과 빈 화면에서도 유지되는 `center` 영역을 비교합니다.
 */
export const step05LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left tool group (collapses away when all its tabs are closed)
  // [KO] 좌측 도구 그룹 (탭을 모두 닫으면 화면에서 자동으로 접혀 사라짐)
  left: {
    views: ['cs-tool-a', 'cs-tool-b'],
    size: 280,
  },

  // [EN] Protected center workspace (persists when empty and displays `renderEmptyCenter`)
  // [KO] 보호된 중앙 작업 영역 (모든 탭을 닫아도 유지되며 커스텀 시작 화면을 표시함)
  center: ['cs-doc-1', 'cs-doc-2'],
};
