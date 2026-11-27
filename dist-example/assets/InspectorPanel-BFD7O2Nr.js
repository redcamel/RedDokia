var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Right-top EdgeBar tool window ('inspector') registered in \`rightTopEdgeBar\` with \`collapsed: true\`.
 * [KO] \`rightTopEdgeBar\`에 초기 접힘 상태(\`collapsed: true\`)로 등록되어 우측 아이콘 레일과 연동되는 인스펙터 툴 윈도우 핸들러입니다.
 */
const InspectorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li>Slot: <code>rightTopEdgeBar: { children: ['inspector'], collapsed: true }</code></li>
        <li>Starts collapsed into the right EdgeBar rail until clicked</li>
        <li data-size>Size: \${Math.round(width)} × \${Math.round(height)}px</li>
      </ul>
    </div>
  \`;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = \`Size: \${Math.round(w)} × \${Math.round(h)}px\`;
    },
  };
};

export default InspectorPanel;
`;export{e as default};