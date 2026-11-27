/**
 * [EN] Declares `layout.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `layout.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaEmptyContentsRenderProps } from 'reddokia';

export default function EmptyContents({
  controller,
}: RedDokiaEmptyContentsRenderProps) {
  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h3>Contents Stage Stays Open</h3>
      <p>
        When all tabs in <code>contents</code> are closed, the workspace stays
        open and renders <code>emptyContents</code>.
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button type="button" onClick={() => controller.openView('main-doc')}>
          Reopen Document A
        </button>
        <button type="button" onClick={() => controller.openView('readme-doc')}>
          Reopen README.md
        </button>
      </div>
    </div>
  );
}
