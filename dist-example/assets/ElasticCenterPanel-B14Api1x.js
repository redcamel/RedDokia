var e=`/**
 * [EN] Middle group in \`contents\` that absorbs window resize deltas above \`minSize: 260\`.
 * [KO] \`minSize: 260\` 이상에서 창 크기 변화를 탄력적으로 흡수하는 \`contents\` 내 가변 폭 그룹입니다.
 */
export default function ElasticCenterPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Elastic Group</h3>
      <ul>
        <li>
          <code>minSize: 260</code> — Enforces a 260px minimum width floor
        </li>
        <li>
          Flexibly absorbs browser window resize changes while the{' '}
          <code>fixed: true</code> group stays locked at 220px
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};