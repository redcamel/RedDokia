import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Split layout comparing an auto-pruning normal group ('cs-ephemeral-group') against a protected `centerStage: true` document group ('cs-main-stage').
 * [KO] 마지막 탭이 닫히면 자동 제거(Auto-Prune)되는 일반 그룹('cs-ephemeral-group')과 빈 상태에서도 보존되는 `centerStage: true` 중앙 그룹('cs-main-stage')을 비교하는 스키마입니다.
 */
export const step05LayoutSchema: RedDokiaLayoutSchema = {
  id: 'cs-root',
  type: 'row',
  children: [
    {
      id: 'cs-ephemeral-group',
      // [EN] Normal tool group (`emptyBehavior: 'prune'` by default — vanishes when all tabs close)
      // [KO] 일반 도구 그룹 (기본 `emptyBehavior: 'prune'` — 모든 탭을 닫으면 트리에서 자동 정리됨)
      views: ['cs-tool-a', 'cs-tool-b'],
      size: 280,
    },
    {
      id: 'cs-main-stage',
      // [EN] Protected primary stage (`centerStage: true` — persists when empty and shows `renderEmptyCenter` / `mountEmptyCenter`)
      // [KO] 보호된 중앙 작업 영역 (`centerStage: true` — 모든 탭을 닫아도 유지되며 커스텀 빈 화면 표시)
      centerStage: true,
      views: ['cs-doc-1', 'cs-doc-2'],
      weight: 720,
    },
  ],
};
