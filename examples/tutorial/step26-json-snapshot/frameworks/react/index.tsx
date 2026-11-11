import { RedDokia } from 'reddokia/react';
import { step26LayoutSchema } from '../../layoutSchema';
import { step26ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 26 Lossless JSON Snapshot workspace in React.
 * [KO] React 환경에서 Step 26 무손실 JSON 스냅샷 워크스페이스를 렌더링합니다.
 */
export function Step26JsonSnapshotExample() {
  return (
    <RedDokia
      // [EN] Registered JSON serializer & sandbox views
      // [KO] 등록된 JSON 직렬화 스튜디오 및 샌드박스 뷰 목록
      views={step26ViewsSchema}
      // [EN] Two-column layout with serializer studio and sandbox group
      // [KO] 직렬화 스튜디오와 샌드박스 그룹으로 구성된 2단 레이아웃
      defaultLayout={step26LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step26JsonSnapshotExample;
