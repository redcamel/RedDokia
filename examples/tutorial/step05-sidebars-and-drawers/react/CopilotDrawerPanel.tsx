import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right slide-over drawer panel ('copilot-drawer') configured via `edgeDrawerSlots: ['right-top']`.
 * [KO] `edgeDrawerSlots: ['right-top']` 설정으로 중앙 뷰포트를 리사이즈하지 않고 서랍처럼 열리는 오버레이 드로어 패널입니다.
 */
export default function CopilotDrawerPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Copilot Drawer</h3>
      <ul>
        <li>
          Slot: <code>right-top</code> in <code>edgeDrawerSlots</code>
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Slides over the workspace without resizing the center editor</li>
      </ul>
      <button
        type="button"
        onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
      >
        Close Drawer
      </button>
    </div>
  );
}
