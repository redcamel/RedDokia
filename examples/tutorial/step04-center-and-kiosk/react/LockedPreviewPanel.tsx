/**
 * [EN] Kiosk preview panel in `right` configured with `showHeader: false` and `locked: true`.
 * [KO] `showHeader: false`와 `locked: true`가 설정된 우측 고정 키오스크 프리뷰 패널입니다.
 */
export default function LockedPreviewPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Live Preview (Kiosk)</h3>
      <ul>
        <li>
          <code>showHeader: false</code> — Hides the 36px tab bar for 100%
          canvas height
        </li>
        <li>
          <code>locked: true</code> — Blocks external tab drops and splits
        </li>
      </ul>
    </div>
  );
}
