import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Minimal panel comparing global `tabContextMenu` (append) against per-view `viewSchema.tabContextMenu` (`mode: 'replace'`).
 * [KO] 전역 `tabContextMenu`(append)와 개별 뷰 `viewSchema.tabContextMenu`(`mode: 'replace'`) 동작을 비교하는 패널입니다.
 */
export default function ContextMenuTabPanel({
  viewId,
  viewSchema,
}: RedDokiaViewRenderProps) {
  const hasViewMenu = Boolean(viewSchema?.tabContextMenu);
  const lastAction = (viewSchema?.params?.lastAction as string) || 'None yet';

  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title ?? viewId}</h3>
      <ul>
        <li>
          {hasViewMenu ? (
            <>
              Uses <code>viewSchema.tabContextMenu</code> (<code>mode: &apos;replace&apos;</code>) — replaces built-in items with custom items only.
            </>
          ) : (
            <>
              Uses global <code>tabContextMenu</code> (<code>append</code>) — adds custom items below the built-in menu.
            </>
          )}
        </li>
        <li>Right-click the tab header above to test this menu.</li>
        <li>
          <strong>Last action:</strong> <code>{lastAction}</code>
        </li>
      </ul>
    </div>
  );
}
