/**
 * [EN] First document panel in `['main-doc', 'readme-doc']`.
 * [KO] `['main-doc', 'readme-doc']` 그룹의 첫 번째 문서 패널(`main-doc`)입니다.
 */
export default function DocumentAPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Document A</h3>
      <ul>
        <li>
          Grouped with <code>Document B</code> in{' '}
          <code>{`['main-doc', 'readme-doc']`}</code>
        </li>
        <li>
          Close all unlocked tabs (<code>Scratchpad</code>,{' '}
          <code>Document A</code>, <code>Document B</code>) —{' '}
          <code>contents</code> stays open and renders{' '}
          <code>renderEmptyContents</code>
        </li>
      </ul>
    </div>
  );
}
