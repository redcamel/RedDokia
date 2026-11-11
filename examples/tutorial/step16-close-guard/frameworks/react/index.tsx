import { RedDokia } from 'reddokia/react';
import { step16LayoutSchema } from '../../layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace in React.
 * [KO] React 환경에서 비동기 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 렌더링합니다.
 */
export function Step16CloseGuardExample() {
  return (
    <RedDokia
      views={step16ViewsSchema}
      defaultLayout={step16LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      // [EN] Intercept tab closure with an async boolean or Promise<boolean> guard
      // [KO] 탭이 닫히기 직전 boolean 또는 Promise<boolean>을 반환하여 닫기 여부를 결정
      onBeforeCloseView={async (viewId, viewSpec) => {
        if (!viewSpec?.dirty) return true;
        return window.confirm(
          `Discard unsaved changes in "${viewSpec.title || viewId}"?`
        );
      }}
    />
  );
}

export default Step16CloseGuardExample;
