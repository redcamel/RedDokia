/**
 * [EN] First panel in `contents: { children: [['explorer'], ['preview']] }`.
 * [KO] `contents: { children: [['explorer'], ['preview']] }`의 첫 번째 패널입니다.
 */
export default function ExplorerPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Explorer</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        Placed via <code>contents: { children: [['explorer'], ['preview']] }</code> (defaults to a horizontal <code>'row'</code> split; use <code>contents: ['explorer', 'preview']</code> for a single unsplit group). Omitting <code>title</code> in <code>views</code> auto-formats <code>id</code> into the tab title (<code>'explorer'</code> → <code>'Explorer'</code>).
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dragging the center divider to resize, or drag any tab header to rearrange.
      </p>
    </div>
  `;
}
