import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 26 layout schema: JSON Snapshot Studio on the left (58%) and interactive Sandbox tabs on the right (42%).
 * [KO] Step 26 레이아웃 스키마: 좌측 JSON 스냅샷 스튜디오(58%)와 우측 인터랙티브 샌드박스 탭 그룹(42%)으로 구성됩니다.
 */
export const step26LayoutSchema: RedDokiaLayoutSchema = {
  id: 'snap-root',
  // [EN] Horizontal root split between serializer studio and sandbox group
  // [KO] 직렬화 스튜디오와 샌드박스 그룹 간의 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'snap-left',
      // [EN] Protected primary stage hosting the JSON export/import studio
      // [KO] JSON 내보내기/가져오기 스튜디오를 호스팅하는 보호된 중심 스테이지
      centerStage: true,
      views: ['snap-serializer'],
      weight: 58,
    },
    {
      id: 'snap-right',
      // [EN] Sandbox group for testing splits and resizing before restoring snapshots
      // [KO] 스냅샷 복원 전 분할 및 리사이즈를 테스트할 수 있는 샌드박스 그룹
      views: ['snap-sandbox-a', 'snap-sandbox-b'],
      weight: 42,
    },
  ],
};
