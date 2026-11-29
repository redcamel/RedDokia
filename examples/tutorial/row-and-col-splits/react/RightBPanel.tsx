/**
 * [EN] Right pane in the right horizontal (`row`) split.
 * [KO] 우측 수평 분할(`row`)의 우측 패널입니다.
 */
export default function RightBPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Left-Right B (row)</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Rightmost pane in the nested <code>type: &apos;row&apos;</code> branch.
        Each split branch independently manages its own divider ratios.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Double-click any divider to equalize its split ratios back to 50:50.
      </p>
    </div>
  );
}
