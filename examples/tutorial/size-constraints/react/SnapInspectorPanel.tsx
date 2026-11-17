/**
 * [EN] Third group in `contents` configured with `snap: true`, `size: 240`, `minSize: 180`, and `maxSize: 360`.
 * [KO] `contents` 내에서 `snap: true`, `size: 240`, `minSize: 180`, `maxSize: 360`이 설정된 스냅 접기 그룹입니다.
 */
export default function SnapInspectorPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Snap Collapse Group</h3>
      <ul>
        <li>
          <code>snap: true</code> — Drag the divider past 90px (half of{' '}
          <code>minSize: 180</code>) to snap this group shut
        </li>
        <li>
          <code>minSize: 180</code> · <code>maxSize: 360</code>
        </li>
      </ul>
    </div>
  );
}
