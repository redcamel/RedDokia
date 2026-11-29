/**
 * [EN] Left pane in the right horizontal (`row`) split.
 * [KO] 우측 수평 분할(`row`)의 좌측 패널입니다.
 */
export default function RightAPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Left-Right A (row)</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Placed side-by-side inside the right <code>type: &apos;row&apos;</code>{' '}
        branch (horizontal is the default when <code>type</code> is omitted).
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Drag the vertical divider to adjust widths, or double-click any divider
        to equalize split ratios to 50:50.
      </p>
    </div>
  );
}
