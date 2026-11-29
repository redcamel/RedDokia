/**
 * [EN] Upper pane in the left vertical (`col`) split.
 * [KO] 좌측 수직 분할(`col`)의 상단 패널입니다.
 */
export default function TopLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Top-Left (col)</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Stacked vertically inside the left <code>type: 'col'</code> branch alongside <code>Bottom-Left</code>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Drag the horizontal divider between Top-Left and Bottom-Left to resize, or double-click any divider to equalize split ratios to 50:50.
      </p>
    </div>
  `;
}
