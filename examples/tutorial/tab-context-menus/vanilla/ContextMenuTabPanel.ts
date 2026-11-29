import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Minimal DOM panel comparing global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: 'replace'`).
 * [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: 'replace'`) 동작을 비교하는 순수 DOM 패널입니다.
 */
const ContextMenuTabPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-desc></li>
        <li>Right-click the tab header above to test this menu.</li>
        <li><strong>Last action:</strong> <code data-last-action></code></li>
      </ul>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const descEl = container.querySelector('[data-desc]')!;
  const lastActionEl = container.querySelector('[data-last-action]')!;

  const syncDOM = (props: RedDokiaViewRenderProps) => {
    const hasViewMenu = Boolean(props.viewSchema?.tabContextMenu);
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    descEl.innerHTML = hasViewMenu
      ? "Uses <code>viewSchema.tabContextMenu</code> (<code>mode: 'replace'</code>) — replaces built-in items with custom items only."
      : 'Uses global <code>tabContextMenu</code> (<code>append</code>) — adds custom items below the built-in menu.';
    lastActionEl.textContent =
      (props.viewSchema?.params?.lastAction as string) || 'None yet';
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default ContextMenuTabPanel;
