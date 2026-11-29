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
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Pointer Drag Guide</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        The top bar triggers <code>controller.startExternalDrag()</code> on pointer down to dock new tabs into <code>layoutState.runtimeViews</code>. Dropped tabs: <strong data-count>0</strong>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try grabbing <strong>Chart Widget</strong> in the top bar and dropping onto any docking zone preview (center, left, right, top, or bottom).
      </p>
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
