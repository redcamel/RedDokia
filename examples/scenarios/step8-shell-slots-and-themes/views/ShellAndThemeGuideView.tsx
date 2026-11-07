import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { STEP8_CUSTOM_THEMES } from '../views';

export function ShellAndThemeGuideView({ controller }: RedDokiaViewRenderProps) {
  const currentThemeId = controller.getLayoutState().wsTheme;

  return (
    <div className="p-5 h-full overflow-auto space-y-4 text-xs">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold">
            STEP 8 · SHELL SLOTS & CUSTOM THEMES (SPEC 03)
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            renderTopBarRight / renderStatusBarRight 슬롯 및 커스텀 테마 주입
          </h2>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-black/25 border border-white/10 space-y-2">
        <div className="font-semibold text-white">
          실시간 테마 전환 (<code className="text-cyan-300">controller.setTheme(themeId)</code>)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.values(STEP8_CUSTOM_THEMES).map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => controller.setTheme(t.id)}
              className={`px-2.5 py-1 rounded font-mono text-[11px] border transition-all ${
                currentThemeId === t.id
                  ? 'bg-rose-500 text-white border-rose-400 font-bold'
                  : 'bg-black/30 text-slate-300 border-white/10 hover:border-white/30'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-black/40 border border-white/10 p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
        <div className="text-emerald-400 font-semibold mb-1">// index.tsx (상단/하단 쉘 슬롯 & 커스텀 테마)</div>
        <pre className="text-slate-300">{`<RedDokiaWorkbench
  themes={STEP8_CUSTOM_THEMES}
  defaultThemeId="cyber-crimson"
  renderTopBarRight={({ controller }) => (
    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
      ⚡ GPU Build: Ready
    </span>
  )}
  renderStatusBarRight={() => (
    <span className="text-emerald-300">branch: main* · 0 errors</span>
  )}
/>`}</pre>
      </div>
    </div>
  );
}
