import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step09LayoutSchema } from '../../layoutSchema';
import { step09ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';

const TOP_ACTIONS_STYLE = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginRight: 6,
} as const;

const TOP_BTN_STYLE = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
} as const;

/**
 * [EN] Mounts the full workbench shell with TopBar, StatusBar, and custom right slots in React.
 * [KO] React 환경에서 내장 TopBar·StatusBar 및 우측 커스텀 액션 슬롯(`renderTopBarRight`, `renderStatusBarRight`)을 갖춘 풀 워크벤치 쉘을 렌더링합니다.
 */
export function Step09ShellChromeExample() {
  const [deploys, setDeploys] = useState(1);

  return (
    <RedDokia
      views={step09ViewsSchema}
      defaultLayout={step09LayoutSchema}
      showTopBar={true}
      showStatusBar={true}
      title="RedDokia Cloud Studio"
      logoText="CS"
      // [EN] Custom actions injected into the right side of the TopBar
      // [KO] 상단 TopBar 우측 끝에 주입되는 커스텀 액션 버튼
      renderTopBarRight={({ controller }) => (
        <div style={TOP_ACTIONS_STYLE}>
          <button
            type="button"
            className="rd-panel-btn"
            style={TOP_BTN_STYLE}
            onClick={() => controller.toggleMaximizeGroup('chrome-center')}
          >
            Zen
          </button>
          <button
            type="button"
            className="rd-panel-btn rd-panel-btn--primary"
            style={TOP_BTN_STYLE}
            onClick={() => setDeploys((n) => n + 1)}
          >
            Deploy #{deploys}
          </button>
        </div>
      )}
      // [EN] Custom status indicator injected into the right side of the StatusBar
      // [KO] 하단 StatusBar 우측 끝에 주입되는 커스텀 상태 배지
      renderStatusBarRight={() => (
        <span className="rd-panel-badge rd-panel-badge--teal">
          FPS: 120 · Branch: main
        </span>
      )}
    />
  );
}

export default Step09ShellChromeExample;
