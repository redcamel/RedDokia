import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function Viewport3DView({ width, height, controller }: RedDokiaViewRenderProps) {
  const [rotationY, setRotationY] = useState(35);

  return (
    <div className="h-full flex flex-col bg-[#14161A] text-[#DFE1E5] text-[12.5px] overflow-hidden select-none">
      <div className="h-9 px-3 bg-[#1B1D23] border-b border-[#2B2E37] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-5 px-2 rounded-[5px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] font-semibold flex items-center">
            WebGPU Stage
          </span>
          <span className="text-[#00CDD7] font-mono text-[11.5px] tabular-nums">
            {width}×{height}px
          </span>
          <span className="text-[#8E939E] font-mono text-[11.5px] tabular-nums">
            RotY: {rotationY}°
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setRotationY(r => (r + 15) % 360)}
            className="h-6 px-2.5 rounded-[5px] bg-[#3574F0] hover:bg-[#2E65D8] text-white text-[11.5px] font-medium transition-colors"
          >
            회전 +15°
          </button>
          <button
            type="button"
            onClick={() => controller.toggleMaximizeGroup()}
            className="h-6 px-2.5 rounded-[5px] bg-[#262932] hover:bg-[#313540] border border-[#363A45] text-[#DFE1E5] text-[11.5px] font-medium transition-colors"
          >
            최대화 토글
          </button>
        </div>
      </div>
      <div
        className="flex-1 flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(53,116,240,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,116,240,0.07) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      >
        <div
          style={{ transform: `rotate(${rotationY}deg)` }}
          className="w-36 h-36 rounded-2xl bg-gradient-to-tr from-[#3574F0] via-indigo-500 to-[#00CDD7] shadow-2xl border border-white/25 flex flex-col items-center justify-center transition-transform duration-200"
        >
          <Sparkles className="w-7 h-7 text-white mb-1.5" />
          <span className="font-mono font-semibold text-white text-[12px] tabular-nums">
            Mesh #{rotationY}°
          </span>
        </div>
        <div className="mt-4 text-[12.5px] text-[#9BA1B0] text-center max-w-md px-4 leading-[1.6]">
          탭을 다른 영역으로 드래그하여 분할 도킹해도 WebGPU 컨텍스트와 회전 각도(<span className="font-mono text-white tabular-nums">{rotationY}°</span>) 상태가 언마운트 없이 그대로 보존됩니다.
        </div>
      </div>
    </div>
  );
}
