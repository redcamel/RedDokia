export default function ExplorerPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Slot: <code>leftTopEdgeBar</code></li>
        <li><code>closable: false</code> hides the tab close (<code>×</code>) button</li>
        <li><code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon</li>
        <li><code>icon: '/favicon.svg'</code> (on <code>Editor A</code>) loads an external SVG path directly</li>
      </ul>
    </div>
  `;
}
