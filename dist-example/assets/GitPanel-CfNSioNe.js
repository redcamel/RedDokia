var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left-bottom EdgeBar tool window ('git') with \`badge: 3\` registered in \`leftBottomEdgeBar\`.
 * [KO] \`leftBottomEdgeBar\`(\`badge: 3\`)에 등록된 소스 컨트롤 툴 윈도우입니다.
 */
export default function GitPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Source Control</h3>
      <ul>
        <li>
          Slot: <code>leftBottomEdgeBar</code> (badge: <code>3</code>)
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Clicking the active icon on the left EdgeBar rail collapses the panel</li>
      </ul>
    </div>
  );
}
`;export{e as default};