/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function ExplorerPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Single-tab group shorthand: <code>['explorer']</code></li>
        <li><code>closable: false</code> hides the tab close (<code>×</code>) button</li>
        <li><code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon</li>
        <li><code>icon: '/favicon.svg'</code> (on <code>Editor A</code>) loads an external SVG path directly</li>
      </ul>
    </div>
  `;
}
