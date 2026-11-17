/**
 * [EN] First panel in `contents: { children: [['explorer'], ['preview']] }`.
 * [KO] `contents: { children: [['explorer'], ['preview']] }`의 첫 번째 패널입니다.
 */
export default function ExplorerPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Explorer 👋</h3>
      <ul>
        <li>
          Placed via <code>{`contents: { children: [['explorer'], ['preview']] }`}</code>
        </li>
        <li>
          <code>type</code> defaults to <code>&apos;row&apos;</code> (horizontal
          left-to-right split) when omitted
        </li>
        <li>
          Drag the center divider to resize, or drag any tab header to rearrange
        </li>
      </ul>
    </div>
  );
}
