/**
 * [EN] Center workspace that absorbs window resize deltas above `minSize: 260`.
 * [KO] `minSize: 260` 이상에서 창 크기 변화를 탄력적으로 흡수하는 중앙 영역입니다.
 */
export default function ElasticCenterPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Elastic Center</h3>
      <ul>
        <li>
          <code>minSize: 260</code> — Minimum width floor
        </li>
        <li>
          Absorbs window resize changes while the <code>fixed: true</code> left
          sidebar stays locked
        </li>
      </ul>
    </div>
  );
}
