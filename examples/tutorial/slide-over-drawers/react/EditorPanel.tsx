import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing a docked push sidebar (`leftTopEdgeBar`) against a slide-over drawer (`rightTopEdgeBar`).
 * [KO] 고정 도킹 사이드바(`leftTopEdgeBar`)와 슬라이드 오버 드로어(`rightTopEdgeBar`)의 동작 차이를 비교하는 중앙 에디터 패널입니다.
 */
export default function EditorPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        Editor ({Math.round(width)} × {Math.round(height)}px)
      </h3>
      <ul>
        <li>
          <strong>Slide-Over Drawer</strong> (<code>drawer: true</code>): floats
          over the workspace without changing the editor width above
        </li>
        <li>
          Use the right EdgeBar icon, the header Drawer mode button, or the
          controller actions below to open, collapse, or switch between Drawer
          and Pinned Grid Dock modes
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Toggle Right Drawer (toggleEdgeSlot)
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
        >
          Switch Drawer / Pinned Mode (toggleEdgeSlotDrawer)
        </button>
      </div>
    </div>
  );
}
