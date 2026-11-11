import { RedDokia } from 'reddokia/react';
import { step11LayoutSchema } from '../../layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the 5-Zone Compass Docking & Root-Edge Split workspace in React.
 * [KO] React 환경에서 5-Zone 나침반 도킹 및 루트 외곽 분할 워크스페이스를 렌더링합니다.
 */
export function Step11CompassDockingExample() {
  return (
    <RedDokia
      // [EN] Registered panel metadata & React components
      // [KO] 등록된 패널 메타데이터 및 React 컴포넌트 목록
      views={step11ViewsSchema}
      // [EN] Initial 2-group horizontal layout
      // [KO] 초기 2그룹 수평 분할 레이아웃
      defaultLayout={step11LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step11CompassDockingExample;
