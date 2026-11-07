import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { STEP8_CUSTOM_THEMES } from '../views';

export function ThemePreviewCardView({ controller }: RedDokiaViewRenderProps) {
  const themeId = controller.getLayoutState().wsTheme;
  const theme = STEP8_CUSTOM_THEMES[themeId] || STEP8_CUSTOM_THEMES['ws-islands'];

  return (
    <div className="p-5 h-full flex flex-col justify-between text-xs">
      <div className="space-y-2">
        <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[10px] font-bold">
          ACTIVE THEME TOKENS
        </span>
        <h3 className="text-base font-bold text-white">{theme.label}</h3>
        <p className=" opacity-75 leading-relaxed">
          상단 헤더 바 우측과 하단 상태바 우측에 추가된 커스텀 배지(<code className="text-amber-300">renderTopBarRight</code>, <code className="text-amber-300">renderStatusBarRight</code>)도 함께 확인해 보세요.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-4 font-mono text-[11px]">
        <div className="p-3 rounded-xl bg-black/30 border border-white/10">
          <div className="opacity-60">islandGap (패널 간격)</div>
          <div className="text-lg font-bold text-white mt-0.5">{theme.islandGap}px</div>
        </div>
        <div className="p-3 rounded-xl bg-black/30 border border-white/10">
          <div className="opacity-60">--rd-island-radius (곡률)</div>
          <div className="text-lg font-bold text-white mt-0.5">{theme.islandRadius || 'var(--rd-island-radius)'}</div>
        </div>
        <div className="p-3 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between">
          <span>--rd-accent</span>
          <span className="px-2 py-0.5 rounded text-white" style={{ backgroundColor: 'var(--rd-accent)' }}>
            {theme.accent || 'CSS Token'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-black/30 border border-white/10 flex items-center justify-between">
          <span>--rd-accent-teal</span>
          <span className="px-2 py-0.5 rounded text-black font-bold" style={{ backgroundColor: 'var(--rd-accent-teal)' }}>
            {theme.accentTeal || 'CSS Token'}
          </span>
        </div>
      </div>

      <div className="text-[11px] opacity-70">
        독립 서브컴포넌트(<code className="text-cyan-300">WorkbenchTopBar</code>, <code className="text-cyan-300">WorkbenchStatusBar</code> 등)도 패키지 루트에서 직접 import 가능합니다.
      </div>
    </div>
  );
}
