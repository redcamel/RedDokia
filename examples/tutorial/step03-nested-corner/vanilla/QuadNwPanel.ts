/**
 * [EN] Top-Left [NW] quadrant panel ('quad-view-nw').
 * [KO] 4분할 그리드의 좌상단(NW) 패널입니다.
 */
export default function QuadNwPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Left (NW)</h3>
      <p>Drag the center (+) intersection to resize all 4 panels at once.</p>
    </div>
  `;
}
