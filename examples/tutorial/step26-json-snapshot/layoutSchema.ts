import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` layout with the JSON Snapshot Studio in `center` and interactive Sandbox tabs in `right`.
 * [KO] 중앙 JSON 스냅샷 스튜디오(`center`)와 레이아웃 변형 테스트용 우측 샌드박스 그룹(`right`)으로 구성됩니다.
 */
export const step26LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Primary stage hosting the JSON export/import studio
  // [KO] JSON 내보내기/가져오기 스튜디오를 호스팅하는 중앙 영역
  center: ['snap-serializer'],

  // [EN] Right sandbox group for testing splits, resizing, and floating before restoring snapshots
  // [KO] 스냅샷 복원 전 분할·리사이즈·플로팅을 테스트할 수 있는 우측 샌드박스 그룹
  right: {
    views: ['snap-sandbox-a', 'snap-sandbox-b'],
    size: 360,
  },
};
