/**
 * [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
 * [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
 */
export default function LockedPreviewPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Locked &amp; Headerless Preview</h3>
      <ul>
        <li>
          <code>showHeader: false</code> — Hides the tab bar for chromeless
          kiosk or live preview areas.
        </li>
        <li>
          <code>locked: true</code> — Blocks incoming tab drops, tab drags, and
          accidental closes.
        </li>
      </ul>
    </div>
  );
}
