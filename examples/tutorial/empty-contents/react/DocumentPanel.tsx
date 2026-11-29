/**
 * [EN] Declares `contents.emptyContents` so closing all tabs shows a custom welcome screen instead of collapsing the stage.
 * [KO] `contents.emptyContents`를 선언해 본문 탭을 모두 닫아도 커스텀 시작 화면을 표시합니다.
 */
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function DocumentPanel({
  viewId,
  viewSchema,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Close all tabs in this <code>contents</code> group to trigger the custom{' '}
        <code>contents.emptyContents</code> welcome screen instead of collapsing
        the stage.
      </p>
      <div style={{ marginBottom: 10 }}>
        <button type="button" onClick={() => controller.closeAllViews()}>
          Close All Tabs
        </button>
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Click Close All Tabs (or close each tab with ×) to see{' '}
        <code>emptyContents</code> appear, then reopen any document from it.
      </p>
    </div>
  );
}
