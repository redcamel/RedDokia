/**
 * [EN] Bottom-Left [SW] quadrant panel ('bottom-left').
 * [KO] 4분할 그리드의 좌하단(SW) 패널입니다.
 */
export default function BottomLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Left (SW)</h3>
      <p>Double-click any divider to equalize its two sides.</p>
    </div>
  `;
}
