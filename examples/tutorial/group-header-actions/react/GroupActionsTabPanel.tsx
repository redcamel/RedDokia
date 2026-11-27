import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function GroupActionsTabPanel({
  viewId,
  viewSchema,
  groupId,
}: RedDokiaViewRenderProps) {
  const isPerView = viewId === 'per-view-actions-tab';

  return (
    <div style={{ padding: 18, fontSize: 13, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title || viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        {isPerView ? (
          <>
            This tab declares its own <code>viewSchema.groupActions</code>.
            When active, the group header buttons switch to{' '}
            <strong>● (Toggle Dirty)</strong> and{' '}
            <strong>★ (Highlight Icon)</strong>.
          </>
        ) : (
          <>
            This tab uses the global <code>groupActions</code> prop on{' '}
            <code>&lt;RedDokia /&gt;</code>. When active, the group header shows{' '}
            <strong>+ (Add Tab)</strong> and <strong>◫ (Split Right)</strong>.
          </>
        )}
      </p>
      <p style={{ margin: 0, fontSize: 12, opacity: 0.65 }}>
        Switch between the two tabs to watch the right side of the header bar (
        <code>{groupId}</code>) update automatically.
      </p>
    </div>
  );
}
