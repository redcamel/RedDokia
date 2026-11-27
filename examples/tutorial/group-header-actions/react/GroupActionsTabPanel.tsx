/**
 * [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
 * [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
 */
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
        Compare the header buttons on the left and right panels (
        <code>{groupId}</code>), or drag both tabs into one group to watch them
        swap automatically.
      </p>
    </div>
  );
}
