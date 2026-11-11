import { useState } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { step20LayoutSchema } from '../../layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts an external host toolbar above `<RedDokia />` and controls it via `onReady(controller)`.
 * [KO] `<RedDokia />` 상단에 외부 호스트 툴바를 배치하고 `onReady(controller)` 핸들로 명령형 제어를 수행합니다.
 */
export function Step20ExternalControllerExample() {
  const [controller, setController] = useState<RedDokiaController | null>(null);
  const [activeGroupId, setActiveGroupId] = useState<string>('ext-center');
  const [isZen, setIsZen] = useState<boolean>(false);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/*
        [EN] External Host Application Toolbar driving `controller` methods
        [KO] `controller` 메서드를 호출하는 외부 호스트 애플리케이션 툴바
      */}
      <div>
        <button type="button" onClick={() => controller?.focusAdjacentGroup('left')}>
          ← Focus Left
        </button>
        <button type="button" onClick={() => controller?.focusAdjacentGroup('right')}>
          Focus Right →
        </button>
        <button type="button" onClick={() => controller?.moveActiveViewToAdjacentGroup('right')}>
          Move Tab Right ⇥
        </button>
        <button type="button" onClick={() => controller?.toggleMaximizeGroup()}>
          {isZen ? 'Exit Zen Mode' : 'Zen Mode'}
        </button>
        <button type="button" onClick={() => controller?.resetLayout()}>
          Reset
        </button>
        <span>activeGroup: {activeGroupId}</span>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={step20ViewsSchema}
          defaultLayout={step20LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          // [EN] Capture the controller handle once mounted
          // [KO] 워크벤치 마운트 시 컨트롤러 핸들을 저장
          onReady={(ctrl) => setController(ctrl)}
          // [EN] Synchronize external UI state whenever layout changes
          // [KO] 레이아웃 변경 시 외부 UI 상태(활성 그룹, Zen 모드) 동기화
          onLayoutChange={(state) => {
            setActiveGroupId(state.activeGroupId);
            setIsZen(Boolean(state.maximizedGroupId));
          }}
        />
      </div>
    </div>
  );
}

export default Step20ExternalControllerExample;
