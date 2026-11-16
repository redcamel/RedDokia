import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') with buttons to switch or toggle peripheral EdgeBar tool windows.
 * [KO] 좌측 3개 `leftEdgeBar` 뷰(`explorer`, `search`, `git`) 전환 및 슬롯 토글을 테스트하는 중앙 에디터 패널입니다.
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
          <strong>leftEdgeBar: [&apos;explorer&apos;, &apos;search&apos;, &apos;git&apos;]</strong>:
          pins 3 tool windows to the left icon rail
        </li>
        <li>
          Click any icon on the left rail to switch tool windows, or click the
          active icon again to collapse the sidebar
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => controller.activateView('explorer')}
        >
          Open Explorer
        </button>
        <button
          type="button"
          onClick={() => controller.activateView('search')}
        >
          Open Search
        </button>
        <button
          type="button"
          onClick={() => controller.activateView('git')}
        >
          Open Source Control
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('left-top')}
        >
          Toggle Left Slot
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Toggle Right Inspector
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('bottom')}
        >
          Toggle Bottom Terminal
        </button>
      </div>
    </div>
  );
}
