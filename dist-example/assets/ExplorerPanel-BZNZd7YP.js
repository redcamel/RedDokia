var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Left-top EdgeBar tool window ('explorer') registered in \`leftTopEdgeBar\`.
 * [KO] \`leftTopEdgeBar\`에 등록되어 좌측 상단 아이콘 레일과 연동되는 탐색기 툴 윈도우 핸들러입니다.
 */
const ExplorerPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Slot: <code>leftTopEdgeBar</code></li>
        <li data-size>Size: \${Math.round(width)} × \${Math.round(height)}px</li>
        <li>Click the left EdgeBar icon or header minus button to collapse</li>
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

export default ExplorerPanel;
`;export{e as default};