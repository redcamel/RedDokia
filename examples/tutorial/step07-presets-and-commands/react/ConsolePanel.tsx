import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const CONSOLE_OK_STYLE = {
  color: 'var(--rd-color-success)',
  fontWeight: 600,
} as const;

const CARD_META_STYLE = {
  marginTop: 4,
  color: 'var(--rd-text-muted)',
} as const;

/**
 * [EN] Bottom build console panel ('console') displaying live solver status and viewport bounds.
 * [KO] 실시간 빌드 상태와 뷰포트 크기를 표시하는 하단 빌드 콘솔 패널('console')입니다.
 */
export default function ConsolePanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-mono-card">
        <div style={CONSOLE_OK_STYLE}>
          [build] 0 errors · 120fps solver active
        </div>
        <div style={CARD_META_STYLE}>
          Console viewport: {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}
