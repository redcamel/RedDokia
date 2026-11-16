import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Center editor panel ('editor') inside an EdgeBar workspace (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`).
 * [KO] `leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`와 함께 동작하는 중앙 에디터 패널입니다.
 */
export default function EditorPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>
        Editor ({Math.round(width)} × {Math.round(height)}px)
      </h3>
      <ul>
        <li>
          <strong>leftTopEdgeBar: [&apos;explorer&apos;, &apos;search&apos;]</strong>:
          pins Explorer &amp; Search to the top-left icon rail
        </li>
        <li>
          <strong>leftBottomEdgeBar: [&apos;git&apos;]</strong>: pins Source
          Control to the bottom-left icon rail
        </li>
        <li>
          Click any icon on the left/right EdgeBar rails to switch or collapse
          tool windows, or drag EdgeBar items to reorder and split slots
        </li>
      </ul>
    </div>
  );
}
