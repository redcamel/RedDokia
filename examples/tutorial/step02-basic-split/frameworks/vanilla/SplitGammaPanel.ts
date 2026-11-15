/**
 * [EN] Bottom-right panel ('split-gamma') inside the nested vertical column split.
 * [KO] 우측 상하 세로 분할(`type: 'col'`)의 아래쪽 패널입니다.
 */
export default function SplitGammaPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Bottom-Right Panel (Col · 45%)</h3>
      <p>Drag the horizontal divider to resize top and bottom panels.</p>
    </div>
  `;
}
