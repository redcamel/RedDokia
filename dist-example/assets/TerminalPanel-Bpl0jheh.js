var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Bottom tool panel ('terminal') docked in \`bottomLeftEdgeBar\`.
 * [KO] \`bottomLeftEdgeBar\` 슬롯에 배치된 하단 터미널 패널 DOM 마운트 핸들러입니다.
 */
const TerminalPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Terminal</h3>
      <ul>
        <li>Slot: <code>bottomLeftEdgeBar</code></li>
        <li data-size>Viewport: \${Math.round(width)} × \${Math.round(height)}px</li>
      </ul>
    </div>
  \`;

  const sizeEl = container.querySelector('[data-size]')!;

  return {
    update: ({ width: w, height: h }) => {
      sizeEl.textContent = \`Viewport: \${Math.round(w)} × \${Math.round(h)}px\`;
    },
  };
};

export default TerminalPanel;
`;export{e as default};