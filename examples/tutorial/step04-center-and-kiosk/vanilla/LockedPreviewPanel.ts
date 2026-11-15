/**
 * [EN] Kiosk preview panel in `right` configured with `showHeader: false` and `locked: true`.
 * [KO] `showHeader: false`와 `locked: true`가 설정된 우측 고정 키오스크 프리뷰 패널입니다.
 */
export default function LockedPreviewPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Live Preview (Kiosk)</h3>
      <p>
        The <code>right</code> group sets <code>showHeader: false</code> (hides
        the 36px tab bar for 100% canvas height) and <code>locked: true</code>
        (blocks external tab drops and splits).
      </p>
    </div>
  `;
}
