/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaEmptyContentsRenderProps } from 'reddokia';

export default function EmptyContents({
  controller,
}: RedDokiaEmptyContentsRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65, textAlign: 'center' }}>
      <h3 style={{ margin: '0 0 8px' }}>Contents Stage Stays Open</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        When all tabs in <code>contents</code> are closed, the workspace keeps
        the stage open and renders <code>contents.emptyContents</code>.
      </p>
      <div
        style={{
          display: 'flex',
          gap: 8,
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: 10,
        }}
      >
        <button type="button" onClick={() => controller.openView('main-doc')}>
          Reopen Document A
        </button>
        <button type="button" onClick={() => controller.openView('readme-doc')}>
          Reopen README.md
        </button>
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Reopen a document using either button above via{' '}
        <code>controller.openView()</code>.
      </p>
    </div>
  );
}
