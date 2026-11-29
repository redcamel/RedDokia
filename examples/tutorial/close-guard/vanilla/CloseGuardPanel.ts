import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Minimal panel comparing global `onBeforeCloseView` against per-view `viewSchema.onBeforeClose`.
 * [KO] 전역 `onBeforeCloseView`와 개별 뷰 `viewSchema.onBeforeClose` 동작을 비교하는 패널입니다.
 */
export const mountCloseGuardPanel: RedDokiaViewMountHandler = (
  container,
  props
) => {
  const hasViewGuard = typeof props.viewSchema?.onBeforeClose === 'function';
  container.innerHTML = `
    <div style="padding:20px;">
      <h3>${props.viewSchema?.title ?? props.viewId}</h3>
      <ul>
        <li>${
          hasViewGuard
            ? 'Protected by <code>viewSchema.onBeforeClose</code> (overrides global guard)'
            : 'Protected by global <code>onBeforeCloseView</code> (async <code>Promise&lt;boolean&gt;</code> modal)'
        }</li>
        <li>Click the tab close button (<code>×</code>) above to test this guard.</li>
      </ul>
    </div>
  `;
};

export default mountCloseGuardPanel;
