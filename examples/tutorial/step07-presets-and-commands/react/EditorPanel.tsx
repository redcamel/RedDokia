import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Main code editor panel ('editor') with buttons to switch presets via `applyPreset()` and open the Command Palette (`Ctrl+K`).
 * [KO] `applyPreset()`으로 레이아웃 프리셋을 전환하고 커맨드 팔레트(`Ctrl+K`)를 여는 메인 코드 에디터 패널('editor')입니다.
 */
export default function EditorPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            LAYOUT PRESETS &amp; COMMAND PALETTE
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          EngineLoop.ts ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Switch workspace presets from the TopBar <strong>Layout</strong> menu or{' '}
          <code className="rd-panel-inline-code">Ctrl+K</code> Command Palette.
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() => controller.openCommandPalette()}
        >
          Open Command Palette (Ctrl+K)
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.activateView('debugger')}
        >
          Focus Debugger
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.activateView('console')}
        >
          Focus Console
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.resetLayout()}
        >
          Reset Layout
        </button>
      </div>
    </div>
  );
}
