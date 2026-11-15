/**
 * [EN] Bottom-Right [SE] quadrant panel ('quad-view-se').
 * [KO] 4분할 그리드의 우하단(SE) 패널입니다.
 */
export default function QuadSePanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Right (SE)</h3>
      <p>Drag tabs between quadrants to rearrange views.</p>
    </div>
  `;
}
