import { RedDokia } from 'reddokia/react';
import { step14LayoutSchema } from '../layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 14 Multi-Monitor OS Browser Window Popout workspace in React.
 * [KO] 탭 또는 그룹을 독립 OS 브라우저 창(`window.open`)으로 분리(`popoutView`, `popoutGroup`)하고 본체로 복귀(`dockBackPopoutView`)합니다.
 */
export function Step14PopoutWindowExample() {
  return (
    <RedDokia
      views={step14ViewsSchema}
      layout={step14LayoutSchema}
    />
  );
}

export default Step14PopoutWindowExample;
