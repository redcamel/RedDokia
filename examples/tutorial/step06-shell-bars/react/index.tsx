import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step06LayoutSchema } from '../layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the workbench shell with TopBar, StatusBar, and custom right slots in React.
 * [KO] React 환경에서 내장 TopBar·StatusBar 및 우측 커스텀 액션 슬롯(`renderTopBarRight`, `renderStatusBarRight`)을 갖춘 워크벤치 쉘을 렌더링합니다.
 */
export function Step06ShellBarsExample() {
  const [deploys, setDeploys] = useState(1);

  return (
    <RedDokia
      views={step06ViewsSchema}
      layout={step06LayoutSchema}
      showTopBar={true}
      showStatusBar={true}
      title="RedDokia Studio"
      logoText="RD"
      renderTopBarRight={({ controller }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => controller.toggleMaximizeGroup('center')}
          >
            Zen
          </button>
          <button type="button" onClick={() => setDeploys((n) => n + 1)}>
            Deploy #{deploys}
          </button>
        </div>
      )}
      renderStatusBarRight={() => <span>FPS: 120 · Branch: main</span>}
    />
  );
}

export default Step06ShellBarsExample;
