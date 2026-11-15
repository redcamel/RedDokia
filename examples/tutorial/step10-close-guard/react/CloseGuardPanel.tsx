import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Panel demonstrating async tab close interception (`onBeforeCloseView`) when `dirty: true`.
 * [KO] `dirty: true` 상태일 때 비동기 탭 닫기 가드(`onBeforeCloseView`) 동작을 시연하는 패널입니다.
 */
export default function CloseGuardPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span
          className={`rd-panel-badge rd-panel-pill ${
            isDirty ? 'rd-panel-badge--teal' : ''
          }`}
        >
          {isDirty
            ? 'dirty: true (Protected)'
            : 'dirty: false (Immediate Close)'}
        </span>
      </div>

      <ul className="rd-panel-list">
        <li>
          Click the tab close button (● / ×), middle-click the tab, or click{' '}
          <strong>Attempt Close Tab</strong> below
        </li>
        <li>
          Unsaved (<code className="rd-panel-inline-code">dirty: true</code>)
          tabs intercept closure via an async{' '}
          <code className="rd-panel-inline-code">Promise&lt;boolean&gt;</code>{' '}
          in <code className="rd-panel-inline-code">onBeforeCloseView</code>
        </li>
      </ul>

      <div className="rd-panel-row">
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
          className="rd-panel-btn"
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          className="rd-panel-btn rd-panel-btn--primary"
        >
          Attempt Close Tab
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="rd-panel-btn"
        >
          Reopen All
        </button>
      </div>
    </div>
  );
}
