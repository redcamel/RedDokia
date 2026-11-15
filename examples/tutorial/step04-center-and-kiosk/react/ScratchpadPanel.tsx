import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Normal tool panel in `left` that collapses automatically when its last tab is closed.
 * [KO] 마지막 탭을 닫으면 `left` 그룹이 자동으로 접히는 일반 도구 패널입니다.
 */
export default function ScratchpadPanel({
  viewId,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Scratchpad</h3>
      <p>
        Closing this tab collapses the <code>left</code> group automatically so
        the center workspace expands.
      </p>
      <button type="button" onClick={() => controller.closeView(viewId)}>
        Close Scratchpad Tab
      </button>
    </div>
  );
}
