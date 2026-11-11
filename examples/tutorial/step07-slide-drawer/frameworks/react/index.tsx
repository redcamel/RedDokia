import { RedDokia } from 'reddokia/react';
import { step07LayoutSchema } from '../../layoutSchema';
import { step07ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Slide-Over Overlay Drawer workspace (`edgeDrawerSlots: ['left-top', 'right-top']`) in React.
 * [KO] React 환경에서 `left-top`, `right-top` 슬롯을 오버레이 드로어(`edgeDrawerSlots`)로 구성한 워크스페이스를 렌더링합니다.
 */
export function Step07SlideDrawerExample() {
  return (
    <RedDokia
      views={step07ViewsSchema}
      defaultLayout={step07LayoutSchema}
      // [EN] Configure `left-top` and `right-top` to open as Slide-Over Drawers instead of pushing the grid
      // [KO] `left-top`과 `right-top` 슬롯이 그리드를 밀어내지 않고 오버레이 드로어로 열리도록 설정
      edgeDrawerSlots={['left-top', 'right-top']}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step07SlideDrawerExample;
