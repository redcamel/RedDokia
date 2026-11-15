import { RedDokia } from 'reddokia/react';
import { step05LayoutSchema } from '../layoutSchema';
import { step05ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts an IDE workspace combining EdgeBar push sidebars (`left`, `bottom`) and a Slide-Over Drawer (`right-top`) in React.
 * [KO] React 환경에서 EdgeBar 화면 분할 사이드바(`left`, `bottom`)와 오버레이 슬라이드 드로어(`right-top`)를 함께 사용하는 워크스페이스를 렌더링합니다.
 */
export function Step05SidebarsAndDrawersExample() {
  return (
    <RedDokia
      views={step05ViewsSchema}
      layout={step05LayoutSchema}
      showEdgeBars={true}
      edgeDrawerSlots={['right-top']}
    />
  );
}

export default Step05SidebarsAndDrawersExample;
