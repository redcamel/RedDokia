/**
 * [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
 * [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const GeometryMonitorPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Geometry Monitor</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Inspect solved rects from <code>geometry.viewRects</code> alongside
        <code>RedDokiaViewRenderProps</code> (<code>width</code>, <code>height</code>, <code>active</code>, <code>visible</code>) — this panel is <strong data-self-size></strong>.
      </p>
      <ul data-list style="margin: 0 0 10px; padding-left: 18px"></ul>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dragging the center sash or switching tabs to watch <code>geometry.viewRects</code> and the external <code>onViewResize</code> bar update in sync.
      </p>
    </div>
  `;

  const selfSizeEl = container.querySelector<HTMLElement>('[data-self-size]')!;
  const listEl = container.querySelector<HTMLUListElement>('[data-list]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    selfSizeEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)}px`;
    const entries = Object.entries(props.geometry.viewRects);
    let html = '';
    for (let i = 0; i < entries.length; i++) {
      const [viewId, viewRect] = entries[i];
      html += `<li><code>${viewId}</code>: ${Math.round(viewRect.width)} × ${Math.round(viewRect.height)}px (${viewRect.visible ? 'visible' : 'hidden'})</li>`;
    }
    listEl.innerHTML = html;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default GeometryMonitorPanel;
