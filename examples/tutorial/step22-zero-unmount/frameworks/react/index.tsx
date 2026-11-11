import { RedDokia } from 'reddokia/react';
import { step22LayoutSchema } from '../../layoutSchema';
import { step22ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Zero-Unmount Keep-Alive & Eager/Lazy Mount workspace in React.
 * [KO] React 환경에서 무언마운트(Zero-Unmount) 호스트 보존 및 Eager/Lazy 마운트 워크스페이스를 렌더링합니다.
 */
export function Step22ZeroUnmountExample() {
  return (
    <RedDokia
      views={step22ViewsSchema}
      defaultLayout={step22LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step22ZeroUnmountExample;
