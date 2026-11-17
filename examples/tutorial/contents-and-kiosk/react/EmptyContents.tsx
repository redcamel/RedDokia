import type { RedDokiaEmptyContentsRenderProps } from 'reddokia';

/**
 * [EN] Custom empty-state component rendered inside `contents` when all closable tabs are closed.
 * [KO] `contents` 영역의 닫을 수 있는 탭이 모두 닫혔을 때 표시되는 커스텀 빈 화면 컴포넌트입니다.
 */
export default function EmptyContents({
  controller,
}: RedDokiaEmptyContentsRenderProps) {
  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h3>Contents Stage Stays Open</h3>
      <p>
        When all closable tabs in <code>contents</code> are closed, the
        workspace stays open and renders <code>renderEmptyContents</code>.
      </p>
      <button
        type="button"
        onClick={() => controller.openView('main-doc')}
      >
        Reopen Document A
      </button>
    </div>
  );
}
