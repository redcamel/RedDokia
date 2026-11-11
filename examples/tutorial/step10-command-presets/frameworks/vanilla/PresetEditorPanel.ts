import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the main code editor ('preset-editor').
 * [KO] 메인 코드 에디터 패널('preset-editor')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PresetEditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span class="rd-panel-badge rd-panel-badge--teal">COMMAND PALETTE &amp; LAYOUT PRESETS</span>
        </div>
        <h4 class="rd-panel-title rd-panel-title--spaced" data-title>
          EngineLoop.ts (${Math.round(width)} × ${Math.round(height)}px)
        </h4>
        <p class="rd-panel-body">
          Press <code class="rd-panel-inline-code">Ctrl+K</code> (or TopBar Layout menu) to switch between Coding, Debug Triage, and Deep Focus presets.
        </p>
      </div>
      <div>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-cmd>
          Open Command Palette (Ctrl+K)
        </button>
      </div>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  // [EN] Programmatically open the Command Palette overlay
  // [KO] 프로그래밍 방식으로 커맨드 팔레트 오버레이 열기
  container.querySelector('[data-cmd]')!.addEventListener('click', () => {
    controller.openCommandPalette();
  });

  return {
    // [EN] Update dimensions when resized or when a layout preset is applied
    // [KO] 분할선 드래그 리사이즈 또는 레이아웃 프리셋 적용 시 크기 갱신
    update: ({ width: w, height: h }) => {
      titleEl.textContent = `EngineLoop.ts (${Math.round(w)} × ${Math.round(h)}px)`;
    },
  };
};

export default PresetEditorPanel;
