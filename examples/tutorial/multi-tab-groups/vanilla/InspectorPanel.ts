export default function InspectorPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li>Slot: <code>right</code></li>
        <li>Configured via <code>right: { views: ['inspector'], size: 220 }</code></li>
      </ul>
    </div>
  `;
}
