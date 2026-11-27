import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function ExplorerPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title || viewId}</h3>
      <ul>
        <li>
          Props: <code>viewId: {viewId}</code> · <code>closable: {String(viewSchema?.closable !== false)}</code>
        </li>
        <li>
          Single-tab group shorthand: <code>{`['explorer']`}</code>
        </li>
        <li>
          <code>closable: false</code> hides the tab close (<code>×</code>)
          button
        </li>
        <li>
          <code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon
        </li>
        <li>
          <code>icon: &apos;/favicon.svg&apos;</code> (on <code>Editor A</code>)
          loads an external SVG path directly
        </li>
      </ul>
    </div>
  );
}
