import { RedDokia } from 'reddokia/react';
import { step03LayoutSchema } from '../../layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the 2×2 quad grid with 2D corner intersection resize in React.
 * [KO] React 환경에서 2D 교차점(+) 동시 리사이즈를 지원하는 2×2 4분할 워크스페이스를 렌더링합니다.
 */
export function Step03NestedCornerExample() {
  return (
    <RedDokia
      // [EN] Registered quadrant metadata & React components
      // [KO] 등록된 4사분면 패널 메타데이터 및 React 컴포넌트 목록
      views={step03ViewsSchema}
      // [EN] 2×2 nested quad layout tree
      // [KO] 2×2 중첩 4분할 레이아웃 트리
      defaultLayout={step03LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step03NestedCornerExample;
