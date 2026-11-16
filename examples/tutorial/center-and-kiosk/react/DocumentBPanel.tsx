/**
 * [EN] Second document panel in `contents` (`readme-doc`).
 * [KO] `contents` 영역의 두 번째 문서 패널(`readme-doc`)입니다.
 */
export default function DocumentBPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Document B</h3>
      <ul>
        <li>
          Stacked with <code>Document A</code> in{' '}
          <code>{`contents: ['main-doc', 'readme-doc']`}</code>
        </li>
        <li>
          Close both document tabs using their tab (<code>×</code>) buttons to
          reveal <code>renderEmptyContents</code>
        </li>
      </ul>
    </div>
  );
}
