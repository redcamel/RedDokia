import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const DEBUG_WARN_STYLE = {
  color: 'var(--rd-color-warning)',
  fontWeight: 600,
} as const;

const CARD_META_STYLE = {
  marginTop: 4,
  color: 'var(--rd-text-muted)',
} as const;

/**
 * [EN] Debugger & watch inspector panel ('debugger') showing frame timing and panel bounds.
 * [KO] 프레임 타이밍 및 패널 영역 크기를 표시하는 디버거 워치 인스펙터 패널('debugger')입니다.
 */
export default function DebuggerPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-mono-card">
        <div style={DEBUG_WARN_STYLE}>● Watch Inspector</div>
        <div style={CARD_META_STYLE}>
          frameDelta: 8.33ms · bounds: {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}
