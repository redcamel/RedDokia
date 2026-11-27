/**
 * [EN] Declares `layout.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `layout.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function DocumentPanel({
  viewId,
  viewSchema,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSchema?.title ?? viewId}</h3>
      <p>
        Close all tabs in this <code>contents</code> group to trigger{' '}
        <code>emptyContents</code>.
      </p>
      <button type="button" onClick={() => controller.closeAllViews()}>
        Close All Tabs
      </button>
    </div>
  );
}
