var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Main editor panel ('editor') demonstrating declarative \`topBar\` (\`title\`, \`logoText\`, \`renderRight\`) and \`statusBar\` (\`renderRight\`) in \`layoutSchema\`.
 * [KO] 메인 에디터 패널('editor')의 순수 DOM 마운트 핸들러입니다.
 */
const EditorPanel: RedDokiaViewMountHandler = (
  container,
  { width, height, layoutState }
) => {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title>Editor (\${Math.round(width)} × \${Math.round(height)}px)</h3>
      <ul>
        <li><code>topBar: { logoText: 'RD', title: 'RedDokia Studio', menus: topBarMenus, renderRight: TopBarRight }</code></li>
        <li><code>statusBar: { renderRight: StatusBarRight }</code> (active theme: <code data-theme-label>Theme: \${layoutState.themeId}</code>)</li>
      </ul>
    </div>
  \`;

  const titleEl = container.querySelector('[data-title]')!;
  const themeLabelEl = container.querySelector('[data-theme-label]')!;

  return {
    update: ({ width: w, height: h, layoutState: nextState }) => {
      titleEl.textContent = \`Editor (\${Math.round(w)} × \${Math.round(h)}px)\`;
      themeLabelEl.textContent = \`Theme: \${nextState.themeId}\`;
    },
  };
};

export default EditorPanel;
`;export{e as default};