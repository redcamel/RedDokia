import { RedDokia } from 'reddokia/react';
import { step08LayoutSchema } from '../../layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Headerless (`showHeader: false`) & Locked (`locked: true`) Kiosk group workspace in React.
 * [KO] React 환경에서 헤더리스(`showHeader: false`) 및 잠금(`locked: true`) 그룹 옵션을 시연하는 워크스페이스를 렌더링합니다.
 */
export function Step08HeaderlessLockedExample() {
  return (
    <RedDokia
      views={step08ViewsSchema}
      defaultLayout={step08LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step08HeaderlessLockedExample;
