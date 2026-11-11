import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the bottom build console ('preset-console').
 * [KO] 하단 빌드 콘솔 패널('preset-console')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PresetConsolePanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-mono-card">
        <div style="color: var(--rd-color-success); font-weight: 600">
          [build] 0 errors · 120fps solver active
        </div>
        <div style="margin-top: 4px; color: var(--rd-text-muted)" data-size>
          Console viewport: ${Math.round(width)} × ${Math.round(height)}px
        </div>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    // [EN] Update console dimensions on resize or preset switch
    // [KO] 리사이즈 및 프리셋 전환 시 콘솔 크기 텍스트 갱신
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `Console viewport: ${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default PresetConsolePanel;
