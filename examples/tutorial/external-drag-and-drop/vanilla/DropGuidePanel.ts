/**
 * [EN] Sidebar guide summarizing pointer-based `startExternalDrag()` docking and active dropped tab count.
 * [KO] 포인터 기반 `startExternalDrag()` 도킹 방법과 생성된 탭 개수를 표시하는 사이드바 패널입니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DropGuidePanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Pointer Drag Guide</h3>
      <p>Grab <strong>Chart Widget</strong> in the top bar and drop onto any docking zone preview (center, left, right, top, or bottom).</p>
      <p>Dropped tabs: <strong data-count>0</strong></p>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    countEl.textContent = String(
      Object.keys(props.layoutState.runtimeViews ?? {}).length
    );
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DropGuidePanel;
