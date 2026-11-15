export default function TopRightPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right Panel</h3>
      <p>Placed in the top-right slot via right: ['top-right'].</p>
    </div>
  `;
}
