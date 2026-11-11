import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const CONSOLE_OK_STYLE: React.CSSProperties = {
  color: 'var(--rd-color-success)',
  fontWeight: 600,
};

const CARD_META_STYLE: React.CSSProperties = {
  marginTop: 4,
  color: 'var(--rd-text-muted)',
};

/**
 * [EN] Bottom build console panel ('preset-console') displaying live solver status and viewport bounds.
 * [KO] 실시간 빌드 상태와 뷰포트 크기를 표시하는 하단 빌드 콘솔 패널('preset-console')입니다.
 */
export default function PresetConsolePanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-mono-card">
        <div style={CONSOLE_OK_STYLE}>
          [build] 0 errors · 120fps solver active
        </div>
        {/*
          [EN] Live console viewport size updated on split resize or preset switch
          [KO] 분할 리사이즈 및 프리셋 전환 시 갱신되는 콘솔 뷰포트 크기
        */}
        <div style={CARD_META_STYLE}>
          Console viewport: {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}
