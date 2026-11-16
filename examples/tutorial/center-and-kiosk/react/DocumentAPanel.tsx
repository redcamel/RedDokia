/**
 * [EN] First document panel in `contents` (`main-doc`).
 * [KO] `contents` 영역의 첫 번째 문서 패널(`main-doc`)입니다.
 */
export default function DocumentAPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Document A</h3>
      <ul>
        <li>
          Protected <code>contents</code> document stage
        </li>
        <li>
          Close both document tabs using their tab (<code>×</code>) buttons —{' '}
          <code>contents</code> stays open and renders{' '}
          <code>renderEmptyContents</code>
        </li>
      </ul>
    </div>
  );
}
