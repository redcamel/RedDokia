export default function EditorAPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Editor A</h3>
      <ul>
        <li>Multi-tab array shorthand: <code>['editor-a', 'editor-b']</code></li>
        <li>Uses a custom SVG path (<code>icon: '/favicon.svg'</code>) for the tab icon</li>
        <li>Click tab headers to switch tabs, or drag any tab header to reorder or split groups</li>
      </ul>
    </div>
  `;
}
