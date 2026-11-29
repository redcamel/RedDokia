/**
 * [EN] Bottom tool panel ('terminal') docked in `bottomLeftEdgeBar`.
 * [KO] `bottomLeftEdgeBar` 슬롯에 배치된 하단 터미널 패널입니다.
 */
export default function TerminalPanel() {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Terminal</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        Docked in <code>bottomLeftEdgeBar</code> with an initial height of{' '}
        <code>160px</code>.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Drag the top divider to resize, or click the Terminal icon on the left
        rail to toggle collapse.
      </p>
    </div>
  );
}
