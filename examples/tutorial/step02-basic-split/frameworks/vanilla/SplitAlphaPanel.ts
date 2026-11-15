/**
 * [EN] Left panel ('split-alpha') inside the horizontal root row split.
 * [KO] 좌우 가로 분할(`type: 'row'`)의 왼쪽 패널입니다.
 */
export default function SplitAlphaPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Left Panel (Row · 45%)</h3>
      <p>Drag the vertical divider or double-click it to equalize 50:50.</p>
    </div>
  `;
}
