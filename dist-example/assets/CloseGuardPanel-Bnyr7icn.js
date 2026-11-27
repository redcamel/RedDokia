var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Panel demonstrating async tab close interception (\`onBeforeCloseView\`) when \`dirty: true\`.
 * [KO] \`dirty: true\` 상태일 때 비동기 탭 닫기 가드(\`onBeforeCloseView\`) 동작을 시연하는 패널입니다.
 */
export default function CloseGuardPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSpec?.title ?? viewId}</h3>
      <ul>
        <li>
          <code>dirty: {String(isDirty)}</code> —{' '}
          {isDirty ? 'Protected by async close modal' : 'Closes immediately'}
        </li>
        <li>
          <code>onBeforeCloseView</code> returns a <code>Promise&lt;boolean&gt;</code> before closing the tab
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
        >
          Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
        </button>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
        >
          Attempt Close Tab
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
        >
          Reopen All
        </button>
      </div>
    </div>
  );
}
`;export{e as default};