/**
 * [EN] Second document panel in `['main-doc', 'readme-doc']`.
 * [KO] `['main-doc', 'readme-doc']` 그룹의 두 번째 문서 패널(`readme-doc`)입니다.
 */
export default function DocumentBPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Document B</h3>
      <ul>
        <li>
          Stacked with <code>Document A</code> in{' '}
          <code>{`['main-doc', 'readme-doc']`}</code>
        </li>
        <li>
          Close all unlocked tabs in any order to reveal{' '}
          <code>renderEmptyContents</code> while <code>Locked Preview</code>{' '}
          remains intact
        </li>
      </ul>
    </div>
  );
}
