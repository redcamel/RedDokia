import { useRef } from 'react';
import { RedDokiaGrid, type RedDokiaController } from 'reddokia/react';
import { step20LayoutSchema } from '../../layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

/**
 * [EN] Controls the workspace from external toolbar buttons using a `ref` handle.
 * [KO] `ref`로 컨트롤러를 연결해 외부 헤더 버튼에서 포커스 이동·탭 이동·최대화를 직접 호출합니다.
 */
export function Step20ExternalControllerExample() {
  const dockRef = useRef<RedDokiaController>(null);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ display: 'flex', gap: 8, padding: 8 }}>
        <button onClick={() => dockRef.current?.focusAdjacentGroup('left')}>← Focus Left</button>
        <button onClick={() => dockRef.current?.focusAdjacentGroup('right')}>Focus Right →</button>
        <button onClick={() => dockRef.current?.moveActiveViewToAdjacentGroup('right')}>Move Tab ⇥</button>
        <button onClick={() => dockRef.current?.toggleMaximizeGroup()}>Zen Maximize</button>
        <button onClick={() => dockRef.current?.resetLayout()}>Reset</button>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokiaGrid
          ref={dockRef}
          views={step20ViewsSchema}
          defaultLayout={step20LayoutSchema}
        />
      </div>
    </div>
  );
}

export default Step20ExternalControllerExample;
