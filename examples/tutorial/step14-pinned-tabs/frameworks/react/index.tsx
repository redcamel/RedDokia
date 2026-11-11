import { RedDokia } from 'reddokia/react';
import { step14LayoutSchema } from '../../layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Pinned Tabs & Horizontal Wheel-Scroll Tab Strip workspace in React.
 * [KO] React 환경에서 고정 탭(Pinned Tabs) 및 가로 휠 스크롤 탭바 워크스페이스를 렌더링합니다.
 */
export function Step14PinnedTabsExample() {
  return (
    <RedDokia
      // [EN] 8 registered tabs (2 pinned + 6 standard)
      // [KO] 등록된 8개 탭 (고정 탭 2개 + 일반 탭 6개)
      views={step14ViewsSchema}
      defaultLayout={step14LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step14PinnedTabsExample;
