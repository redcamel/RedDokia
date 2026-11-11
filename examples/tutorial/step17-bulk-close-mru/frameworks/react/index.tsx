import { RedDokia } from 'reddokia/react';
import { step17LayoutSchema } from '../../layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Bulk Close & MRU Tab Activation workspace in React.
 * [KO] React 환경에서 일괄 탭 닫기 및 MRU 포커스 복원 워크스페이스를 렌더링합니다.
 */
export function Step17BulkCloseMruExample() {
  return (
    <RedDokia
      // [EN] Registered panel metadata & React components
      // [KO] 등록된 패널 메타데이터 및 React 컴포넌트 목록
      views={step17ViewsSchema}
      // [EN] Single group layout with 5 tabs (pinned, dirty, and saved)
      // [KO] 고정·미저장·일반 탭 5개가 배치된 단일 그룹 레이아웃
      defaultLayout={step17LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step17BulkCloseMruExample;
