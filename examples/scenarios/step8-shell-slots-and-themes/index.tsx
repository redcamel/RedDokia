import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP8_CUSTOM_THEMES, STEP8_VIEWS } from './views';
import { STEP8_LAYOUT } from './layout';

export function Step8ShellSlotsAndThemesExample() {
  return (
    <RedDokiaWorkbench
      title="Step 8: Custom Shell Slots & Theme Engine"
      logoText="S8"
      showTopBar={true}
      showEdgeBars={false}
      showStatusBar={true}
      themes={STEP8_CUSTOM_THEMES}
      defaultThemeId="cyber-crimson"
      storageKey="reddokia-step8-v2"
      views={STEP8_VIEWS}
      defaultLayout={STEP8_LAYOUT}
      renderTopBarRight={({ controller }) => (
        <button
          type="button"
          onClick={() => controller.openCommandPalette()}
          className="px-2.5 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 font-mono text-[11px]"
        >
          ⚡ Custom TopBar Slot (Deploy)
        </button>
      )}
      renderStatusBarRight={() => (
        <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-300">
          <span>● git: main*</span>
          <span>|</span>
          <span>WebGPU: 120Hz</span>
        </div>
      )}
    />
  );
}

export default Step8ShellSlotsAndThemesExample;
