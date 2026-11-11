import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

// [EN] Shared inline styles for the 2D center intersection button
// [KO] 2D 중앙 교차점(+) 균등 정렬 버튼을 위한 인라인 스타일
const HINT_BTN_STYLE = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-accent-teal)',
} as const;

const ALIGN_LEFT_STYLE = { textAlign: 'left' } as const;
const ROW_START_STYLE = { display: 'flex', justifyContent: 'flex-start' } as const;

/**
 * [EN] Bottom-Left [SW] quadrant panel ('quad-view-sw') pointing toward the 2D intersection (↗).
 * [KO] 좌하단 [SW] 사분면 패널('quad-view-sw'): 2D 중앙 교차점(↗) 균등 정렬 및 실시간 크기 표시.
 */
export default function QuadSwPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  // [EN] Equalize root row and both left/right columns back to 50:50
  // [KO] 루트 가로 분할과 좌·우 세로 컬럼을 모두 50:50 정중앙으로 균등 정렬
  const equalizeAll = () => {
    controller.equalizeSplit('quad-root');
    controller.equalizeSplit('quad-left-col');
    controller.equalizeSplit('quad-right-col');
  };

  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div style={ROW_START_STYLE}>
        <button type="button" onClick={equalizeAll} style={HINT_BTN_STYLE}>
          <span>2D Center (+) ↗</span>
        </button>
      </div>
      <div style={ALIGN_LEFT_STYLE}>
        <div>
          <span className="rd-panel-badge">QUADRANT SW</span>
        </div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}
