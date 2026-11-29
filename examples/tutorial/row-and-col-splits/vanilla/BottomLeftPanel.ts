/**
 * [EN] Lower pane in the left vertical (`col`) split.
 * [KO] 좌측 수직 분할(`col`)의 하단 패널입니다.
 */
export default function BottomLeftPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Bottom-Left (col)</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Lower pane of the left <code>type: 'col'</code> branch. Nesting <code>'col'</code> inside a <code>'row'</code> root builds multi-axis split layouts.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Drag this tab onto another pane to rearrange, or double-click any divider to equalize split ratios to 50:50.
      </p>
    </div>
  `;
}
