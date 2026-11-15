export default function SplitBetaPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right Panel (Col)</h3>
      <p>Nested inside the right column split.</p>
    </div>
  `;
}
