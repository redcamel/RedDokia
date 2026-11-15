export default function SplitAlphaPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Left Panel (Row)</h3>
      <p>Drag the vertical divider or double-click it to equalize 50:50.</p>
    </div>
  `;
}
