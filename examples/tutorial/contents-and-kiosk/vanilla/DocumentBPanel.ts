/**
 * [EN] Second document panel in the protected `contentsStage: true` group (`readme-doc`).
 * [KO] 보호된 `contentsStage: true` 그룹의 두 번째 문서 패널(`readme-doc`)입니다.
 */
export default function DocumentBPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Document B</h3>
      <ul>
        <li>Stacked with <code>Document A</code> in <code>{ children: ['main-doc', 'readme-doc'], contentsStage: true }</code></li>
        <li>Close both document tabs using their tab (<code>×</code>) buttons to reveal <code>renderEmptyContents</code></li>
      </ul>
    </div>
  `;
}
