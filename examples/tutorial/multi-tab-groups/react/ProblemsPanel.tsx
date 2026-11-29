import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function ProblemsPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title || viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Selected initially via <code>{`activeViewId: 'problems'`}</code> in{' '}
        <code>{`{ children: ['console', 'problems'], activeViewId: 'problems' }`}</code>.
        Without <code>activeViewId</code>, the first view in{' '}
        <code>children</code> is selected by default.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try closing this tab with × — Console remains open in the same group.
      </p>
    </div>
  );
}
