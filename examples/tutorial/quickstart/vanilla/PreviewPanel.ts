/**
 * [EN] Second panel in `contents: { children: [['explorer'], ['preview']] }`.
 * [KO] `contents: { children: [['explorer'], ['preview']] }`의 두 번째 패널입니다.
 */
export default function PreviewPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Preview</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Each <code>['view-id']</code> entry in <code>children</code> creates a tab group inside <code>contents</code>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Drag a tab onto the 5-zone drop guide (top, bottom, left, right, center) to split or merge groups.
      </p>
    </div>
  `;
}
