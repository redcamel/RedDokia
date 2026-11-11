import { RedDokia } from 'reddokia/react';
import { step23LayoutSchema } from '../../layoutSchema';
import { step23ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Floating Windows (`floatView`, `floatGroup`, `redockFloatingGroup`) workspace in React.
 * [KO] React 환경에서 플로팅 윈도우 분리 및 재도킹 워크스페이스를 렌더링합니다.
 */
export function Step23FloatingWindowsExample() {
  return (
    <RedDokia
      views={step23ViewsSchema}
      defaultLayout={step23LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step23FloatingWindowsExample;
