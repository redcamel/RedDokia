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
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        {hasViewMenu ? (
          <>
            This tab declares its own <code>viewSchema.tabContextMenu</code> (
            <code>&#123; mode: &apos;replace&apos; &#125;</code>).
            Right-clicking the tab replaces the built-in menu with custom items
            only.
          </>
        ) : (
          <>
            This tab uses the global <code>tabContextMenu</code> prop on{' '}
            <code>&lt;RedDokia /&gt;</code> (<code>append</code> mode).
            Right-clicking the tab appends custom items below the built-in menu.
          </>
        )}
      </p>
      <p style={{ margin: '0 0 8px', fontSize: 14, opacity: 0.65 }}>
        Right-click the left and right tab headers above to compare the menus.
      </p>
      <p style={{ margin: 0, fontSize: 13, opacity: 0.75 }}>
        <strong>Last action:</strong> <code>{lastAction}</code>
      </p>
    </div>
  );
}
