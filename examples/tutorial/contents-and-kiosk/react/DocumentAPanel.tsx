/**
 * [EN] First document panel in the protected `contentsStage: true` group (`main-doc`).
 * [KO] 보호된 `contentsStage: true` 그룹의 첫 번째 문서 패널(`main-doc`)입니다.
 */
export default function DocumentAPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Document A</h3>
      <ul>
        <li>
          Protected via <code>contentsStage: true</code>
        </li>
        <li>
          Close both document tabs using their tab (<code>×</code>) buttons —{' '}
          this group stays open and renders <code>renderEmptyContents</code>
        </li>
      </ul>
    </div>
  );
}
