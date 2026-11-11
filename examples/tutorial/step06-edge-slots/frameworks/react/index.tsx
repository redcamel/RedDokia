import { RedDokia } from 'reddokia/react';
import { step06LayoutSchema } from '../../layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the 5-Corner peripheral EdgeSlot IDE shell in React.
 * [KO] React 환경에서 좌·우 EdgeBar 레일 및 하단 상태바와 연동되는 5-Corner 외곽 슬롯 워크스페이스를 렌더링합니다.
 */
export function Step06EdgeSlotsExample() {
  return (
    <RedDokia
      views={step06ViewsSchema}
      defaultLayout={step06LayoutSchema}
      showTopBar={false}
      showStatusBar={true}
    />
  );
}

export default Step06EdgeSlotsExample;
