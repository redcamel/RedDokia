var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Interactive panel controlling \`pinned\`, \`dirty\`, \`badge\`, and bulk tab close (\`closeSavedViews\`, \`closeOtherViews\`).
 * [KO] \`pinned\`, \`dirty\`, \`badge\` 상태 변경 및 일괄 닫기(\`closeSavedViews\`, \`closeOtherViews\`)를 제어하는 패널입니다.
 */
export default function TabStateControlPanel({
  viewId,
  groupId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isPinned = Boolean(viewSpec?.pinned);
  const isDirty = Boolean(viewSpec?.dirty);
  const badge = viewSpec?.badge;
  const targetGroupId = groupId ?? 'contents';

  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSpec?.title ?? viewId}</h3>
      <ul>
        <li>
          <code>pinned: {String(isPinned)}</code> — Anchors the tab on the left of the tab bar
        </li>
        <li>
          <code>dirty: {String(isDirty)}</code> — Displays an unsaved indicator dot (<code>●</code>)
          {badge !== undefined && (
            <>
              {' '}· <code>badge: {String(badge)}</code>
            </>
          )}
        </li>
        <li>
          <code>closeSavedViews(groupId)</code> — Closes clean tabs while protecting <code>pinned</code> and <code>dirty</code> tabs
        </li>
      </ul>

      <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>
        1. Tab Metadata State
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <button
          type="button"
          onClick={() => controller.togglePinView(viewId)}
        >
          Toggle Pin ({viewId})
        </button>
        <button
          type="button"
          onClick={() => controller.setViewDirty(viewId, !isDirty)}
        >
          Toggle Dirty ({viewId})
        </button>
        <button
          type="button"
          onClick={() =>
            controller.updateView(viewId, { badge: Number(badge ?? 0) + 1 })
          }
        >
          +1 Badge ({viewId})
        </button>
      </div>

      <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>
        2. Bulk Close Actions
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.closeSavedViews(targetGroupId)}
        >
          Close Saved Tabs (closeSavedViews)
        </button>
        <button
          type="button"
          onClick={() => controller.closeOtherViews(targetGroupId, viewId)}
        >
          Close Others (closeOtherViews)
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
        >
          Reopen All Tabs
        </button>
      </div>
    </div>
  );
}
`;export{e as default};