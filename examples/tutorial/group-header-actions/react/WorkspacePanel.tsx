import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function WorkspacePanel({
  viewId,
  viewSchema,
  groupId,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 16, fontSize: 13, lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title || viewId}</h3>
      <p style={{ margin: 0, opacity: 0.8 }}>
        Use the custom <strong>+</strong> and <strong>◫</strong> buttons in the
        group header bar (<code>groupId: {groupId}</code>) injected via{' '}
        <code>renderGroupActions</code>.
      </p>
    </div>
  );
}
