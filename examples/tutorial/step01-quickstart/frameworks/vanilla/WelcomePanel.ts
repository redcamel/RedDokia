import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler receiving `(container, props)` and returning `{ update?, destroy? }`.
 * [KO] `(container, props)`를 전달받아 DOM을 초기화하고 `{ update?, destroy? }` 생명주기 훅을 반환하는 핸들러입니다.
 */
const WelcomePanel: RedDokiaViewMountHandler = (
  container,
  { width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">STEP 01 · QUICKSTART</span></div>
        <h3 class="rd-panel-title">Declarative 2-Pane Workbench</h3>
        <p class="rd-panel-body">Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.</p>
      </div>
      <div class="rd-panel-row-between">
        <code class="rd-panel-code-readout" data-size>${Math.round(width)} × ${Math.round(height)}px</code>
        <button type="button" class="rd-panel-btn" data-eq>Equalize 50:50</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  // [EN] Equalize split to 50:50 via controller
  // [KO] 컨트롤러 API로 루트 분할 비율을 50:50 균등 정렬
  container.querySelector('[data-eq]')!.addEventListener('click', () => {
    controller.equalizeSplit('qs-root');
  });

  return {
    // [EN] Called at 120fps whenever panel dimensions change
    // [KO] 패널 리사이즈 시 120fps로 호출되는 업데이트 훅
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
    },
  };
};

export default WelcomePanel;
