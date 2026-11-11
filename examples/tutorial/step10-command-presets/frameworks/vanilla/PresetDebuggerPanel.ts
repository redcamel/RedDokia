import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the watch inspector ('preset-debugger').
 * [KO] 디버거 워치 인스펙터 패널('preset-debugger')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PresetDebuggerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-mono-card">
        <div style="color: var(--rd-color-warning); font-weight: 600">● Watch Inspector</div>
        <div style="margin-top: 4px; color: var(--rd-text-muted)" data-size>
          frameDelta: 8.33ms · bounds: ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    // [EN] Update debugger dimensions on resize or preset switch
    // [KO] 리사이즈 및 프리셋 전환 시 디버거 크기 텍스트 갱신
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `frameDelta: 8.33ms · bounds: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default PresetDebuggerPanel;
