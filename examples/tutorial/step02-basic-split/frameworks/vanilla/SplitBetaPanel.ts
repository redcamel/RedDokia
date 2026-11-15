/**
 * [EN] Top-right panel ('split-beta') inside the nested vertical column split.
 * [KO] 우측 상하 세로 분할(`type: 'col'`)의 위쪽 패널입니다.
 */
export default function SplitBetaPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Top-Right Panel (Col · 55%)</h3>
      <p>Nested inside the right column split.</p>
    </div>
  `;
}
