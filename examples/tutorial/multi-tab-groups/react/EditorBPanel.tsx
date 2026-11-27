import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function EditorBPanel({ viewId, viewSchema }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title || viewId}</h3>
      <ul>
        <li>
          Props: <code>viewId: {viewId}</code> · <code>closable: {String(viewSchema?.closable !== false)}</code>
        </li>
        <li>
          Stacked with <code>Editor A</code> in{' '}
          <code>{`['editor-a', 'editor-b']`}</code>
        </li>
        <li>
          Uses a built-in icon constant (
          <code>icon: RedDokiaIcons.Sparkles</code>)
        </li>
        <li>
          Drag this tab header onto another panel or edge to split into a new
          group
        </li>
      </ul>
    </div>
  );
}
