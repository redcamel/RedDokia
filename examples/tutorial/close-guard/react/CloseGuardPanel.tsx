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
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        {hasViewGuard ? (
          <>
            This tab declares its own <code>viewSchema.onBeforeClose</code>{' '}
            guard. Clicking close (<code>×</code>) overrides the global modal
            with a per-view confirm prompt.
          </>
        ) : (
          <>
            This tab uses the global <code>onBeforeCloseView</code> prop on{' '}
            <code>&lt;RedDokia /&gt;</code>. Clicking close (<code>×</code>)
            opens an async <code>Promise&lt;boolean&gt;</code> confirmation
            modal.
          </>
        )}
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Both tabs start dirty (●). Click the close button (<code>×</code>) on
        the left and right tabs to compare both guards.
      </p>
    </div>
  );
}
