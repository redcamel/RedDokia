/**
 * [EN] Top-Right [NE] quadrant panel ('quad-view-ne').
 * [KO] 4분할 그리드의 우상단(NE) 패널입니다.
 */
export default function QuadNePanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right (NE)</h3>
      <p>Drag the center (+) intersection diagonally.</p>
    </div>
  `;
}
