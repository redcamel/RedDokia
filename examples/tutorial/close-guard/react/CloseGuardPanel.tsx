import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Minimal panel comparing global `onBeforeCloseView` against per-view `viewSchema.onBeforeClose`.
 * [KO] 전역 `onBeforeCloseView`와 개별 뷰 `viewSchema.onBeforeClose` 동작을 비교하는 패널입니다.
 */
export default function CloseGuardPanel({
  viewId,
  viewSchema,
}: RedDokiaViewRenderProps) {
  const hasViewGuard = typeof viewSchema?.onBeforeClose === 'function';

  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title ?? viewId}</h3>
      <ul>
        <li>
          {hasViewGuard ? (
            <>
              Protected by <code>viewSchema.onBeforeClose</code> (overrides global guard)
            </>
          ) : (
            <>
              Protected by global <code>onBeforeCloseView</code> (async <code>Promise&lt;boolean&gt;</code> modal)
            </>
          )}
        </li>
        <li>
          Click the tab close button (<code>×</code>) above to test this guard.
        </li>
      </ul>
    </div>
  );
}
