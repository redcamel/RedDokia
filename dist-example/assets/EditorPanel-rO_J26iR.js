var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') inside an EdgeBar workspace (\`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`).
 * [KO] \`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`와 함께 동작하는 중앙 에디터 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height }
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title>Editor (\${Math.round(width)} × \${Math.round(height)}px)</h3>
      <ul>
        <li><strong><code>leftTopEdgeBar: ['explorer', 'search']</code></strong>: pins Explorer &amp; Search to the top-left icon rail</li>
        <li><strong><code>leftBottomEdgeBar: ['git']</code></strong>: pins Source Control to the bottom-left icon rail</li>
        <li><strong><code>rightTopEdgeBar: { children: ['inspector'], collapsed: true }</code></strong>: pins Inspector to the right icon rail in a collapsed state (click the right rail icon to expand)</li>
        <li><strong><code>bottomLeftEdgeBar: { children: ['terminal'], size: 160 }</code></strong>: docks Terminal along the bottom edge with initial height <code>160px</code></li>
      </ul>
    </div>
  \`;

  const titleEl = container.querySelector('[data-title]')!;

  return {
    update: ({ width: w, height: h }) => {
      titleEl.textContent = \`Editor (\${Math.round(w)} × \${Math.round(h)}px)\`;
    },
  };
};

export default EditorPanel;
`;export{e as default};