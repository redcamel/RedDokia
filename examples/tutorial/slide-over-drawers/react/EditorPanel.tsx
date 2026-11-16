import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') comparing a docked push sidebar (`left-top`) against a slide-over drawer (`right-top`).
 * [KO] 고정 도킹 사이드바(`left-top`)와 슬라이드 오버 드로어(`right-top`)의 동작 차이를 비교·제어하는 중앙 에디터 패널입니다.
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
          <strong>toggleEdgeSlotDrawer()</strong>: switches a slot between
          Pinned Grid Dock and Slide-Over Drawer mode at runtime
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Open / Close Right Copilot Drawer
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
        >
          Switch Right Mode (Drawer ↔ Docked)
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('left-top')}
        >
          Toggle Left Docked Sidebar
        </button>
      </div>
    </div>
  );
}
