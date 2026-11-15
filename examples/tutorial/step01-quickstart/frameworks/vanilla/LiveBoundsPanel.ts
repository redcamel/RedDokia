/**
 * [EN] Second panel placed in the center area.
 * [KO] 중앙 영역에 배치되는 두 번째 기본 패널입니다.
 */
export default function LiveBoundsPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Preview Panel ✨</h3>
      <p>Drop any tab here to split or merge tabs.</p>
    </div>
  `;
}
