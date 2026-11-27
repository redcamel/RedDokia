var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right-top EdgeBar tool window ('inspector') registered in \`rightTopEdgeBar\` with \`collapsed: true\`.
 * [KO] \`rightTopEdgeBar\`에 초기 접힘 상태(\`collapsed: true\`)로 등록되어 우측 아이콘 레일과 연동되는 인스펙터 툴 윈도우입니다.
 */
export default function InspectorPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Inspector</h3>
      <ul>
        <li>
          Slot:{' '}
          <code>{\`rightTopEdgeBar: { children: ['inspector'], collapsed: true }\`}</code>
        </li>
        <li>
          Starts collapsed into the right EdgeBar rail until clicked
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};