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
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <p data-desc style="margin: 0 0 10px; opacity: 0.85"></p>
      <p style="margin: 0 0 8px; font-size: 14px; opacity: 0.65">
        Right-click the left and right tab headers above to compare the menus.
      </p>
      <p style="margin: 0; font-size: 13px; opacity: 0.75">
        <strong>Last action:</strong> <code data-last-action></code>
      </p>
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const descEl = container.querySelector('[data-desc]')!;
  const lastActionEl = container.querySelector('[data-last-action]')!;

  const syncDOM = (props: RedDokiaViewRenderProps) => {
    const hasViewMenu = Boolean(props.viewSchema?.tabContextMenu);
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    descEl.innerHTML = hasViewMenu
      ? "This tab declares its own <code>viewSchema.tabContextMenu</code> (<code>{ mode: 'replace' }</code>). Right-clicking the tab replaces the built-in menu with custom items only."
      : 'This tab uses the global <code>tabContextMenu</code> prop on <code>new RedDokia(...)</code> (<code>append</code> mode). Right-clicking the tab appends custom items below the built-in menu.';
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
