import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function ExplorerPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title || viewId}</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Placed via single-tab shorthand <code>{`['explorer']`}</code> with{' '}
        <code>closable: false</code> to hide the tab close (<code>×</code>)
        button. Its tab icon uses an inline SVG string (
        <code>icon: folderTreeIcon</code>), alongside built-in{' '}
        <code>RedDokiaIcons.Terminal</code> (on <code>Console</code>) and URL
        paths like <code>&apos;../favicon.svg&apos;</code> (on{' '}
        <code>Editor A</code>).
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Notice there is no close (×) button on this tab — compare with the
        other closable tabs.
      </p>
    </div>
  );
}
