import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const DEBUG_WARN_STYLE: React.CSSProperties = {
  color: 'var(--rd-color-warning)',
  fontWeight: 600,
};

const CARD_META_STYLE: React.CSSProperties = {
  marginTop: 4,
  color: 'var(--rd-text-muted)',
};

/**
 * [EN] Debugger & watch inspector panel ('preset-debugger') showing frame timing and panel bounds.
 * [KO] 프레임 타이밍 및 패널 영역 크기를 표시하는 디버거 워치 인스펙터 패널('preset-debugger')입니다.
 */
export default function PresetDebuggerPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-mono-card">
        <div style={DEBUG_WARN_STYLE}>● Watch Inspector</div>
        {/*
          [EN] Live debugger panel bounds updated on preset switch
          [KO] 프리셋 전환 시 실시간으로 갱신되는 디버거 패널 크기
        */}
        <div style={CARD_META_STYLE}>
          frameDelta: 8.33ms · bounds: {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}
