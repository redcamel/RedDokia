import React, { useState } from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step13Layout } from './layout';
import { step13Views } from './views';

export function Step13ResponsiveAndTimeMachineExample() {
  const [simWidthPx, setSimWidthPx] = useState<number | null>(null);

  return (
    <div className="w-full h-full flex flex-col bg-[#0A0C10] overflow-hidden">
      {/* Responsive Container Width Simulator Bar */}
      <div className="h-10 px-4 bg-[#141720] border-b border-[#262A36] flex flex-wrap items-center justify-between gap-3 shrink-0 text-[12px]">
        <div className="flex items-center gap-2 font-mono">
          <span className="text-[#00CDD7] font-semibold">
            Responsive Width Simulator:
          </span>
          <span className="px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#70A7FF] tabular-nums">
            {simWidthPx ? `${simWidthPx}px` : '100% (Full Width)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="range"
            min={520}
            max={1200}
            step={10}
            value={simWidthPx ?? 1100}
            onChange={e => setSimWidthPx(Number(e.target.value))}
            className="w-40 accent-[#00CDD7] cursor-pointer"
          />
          {[
            { label: 'Full (100%)', val: null },
            { label: '840px (Hide Right)', val: 840 },
            { label: '620px (Hide Right+Left)', val: 620 }
          ].map(preset => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSimWidthPx(preset.val)}
              className={`h-6 px-2 rounded text-[11px] font-mono border transition-colors ${
                simWidthPx === preset.val
                  ? 'bg-[#3574F0] border-[#3574F0] text-white'
                  : 'bg-[#1D212D] border-[#2E3446] text-[#B8C0D0]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulated Workbench Container */}
      <div className="flex-1 min-h-0 flex justify-center overflow-hidden bg-[#08090D]">
        <div
          className="h-full border-x border-[#262A36] transition-[width] duration-150 overflow-hidden"
          style={{ width: simWidthPx ? `${simWidthPx}px` : '100%' }}
        >
          <RedDokiaWorkbench
            views={step13Views}
            defaultLayout={step13Layout}
            responsiveCollapse
            showTopBar={false}
            showStatusBar={false}
          />
        </div>
      </div>
    </div>
  );
}

export default Step13ResponsiveAndTimeMachineExample;
