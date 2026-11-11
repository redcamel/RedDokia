import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Main code editor panel ('preset-editor') with a button to open the Command Palette (`Ctrl+K`).
 * [KO] 커맨드 팔레트(`Ctrl+K`) 실행 버튼을 제공하는 메인 코드 에디터 패널('preset-editor')입니다.
 */
export default function PresetEditorPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            COMMAND PALETTE &amp; LAYOUT PRESETS
          </span>
        </div>
        {/*
          [EN] Live pixel dimensions of the center editor stage
          [KO] 중앙 에디터 영역의 실시간 픽셀 크기
        */}
        <h4 className="rd-panel-title rd-panel-title--spaced">
          EngineLoop.ts ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Press <code className="rd-panel-inline-code">Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
        </p>
      </div>
      <div>
        {/*
          [EN] Programmatically open the Command Palette overlay
          [KO] 프로그래밍 방식으로 커맨드 팔레트 오버레이 열기
        */}
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--primary"
          onClick={() => controller.openCommandPalette()}
        >
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  );
}
