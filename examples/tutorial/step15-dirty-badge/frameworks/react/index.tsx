import { RedDokia } from 'reddokia/react';
import { step15LayoutSchema } from '../../layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Dirty Indicator (`●`) & Dynamic Tab Badges workspace in React.
 * [KO] React 환경에서 탭 미저장 표시(`●`) 및 동적 알림 배지 워크스페이스를 렌더링합니다.
 */
export function Step15DirtyBadgeExample() {
  return (
    <RedDokia
      // [EN] Registered views with `dirty` and `badge` metadata
      // [KO] `dirty` 및 `badge` 메타데이터가 설정된 뷰 목록
      views={step15ViewsSchema}
      defaultLayout={step15LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step15DirtyBadgeExample;
