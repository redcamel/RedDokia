import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function Viewport3DView({ width, height, controller }: RedDokiaViewRenderProps) {
  const [rotationY, setRotationY] = useState(35);

  return (
    <div className="h-full flex flex-col bg-[#141619] text-[#DFE1E5] text-xs overflow-hidden">
      <div className="px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-semibold">
            WebGPU Stage (Zero-Unmount)
          </span>
          <span className="text-[#00CDD7] font-mono">
            {width}×{height}px
          </span>
          <span className="text-[#868A91] font-mono">RotY: {rotationY}°</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRotationY(r => (r + 15) % 360)}
            className="px-2 py-0.5 rounded bg-[#3574F0] text-white"
          >
            회전 +15°
          </button>
          <button
            type="button"
            onClick={() => controller.toggleMaximizeGroup()}
            className="px-2 py-0.5 rounded bg-[#393B40] hover:bg-[#4E5157] text-[#DFE1E5]"
          >
            뷰포트 최대화 토글
          </button>
        </div>
      </div>
      <div
        className="flex-1 flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(53,116,240,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,116,240,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      >
        <div
          style={{ transform: `rotate(${rotationY}deg)` }}
          className="w-36 h-36 rounded-2xl bg-gradient-to-tr from-[#3574F0] via-indigo-500 to-[#00CDD7] shadow-2xl border-2 border-white/30 flex flex-col items-center justify-center transition-transform duration-200"
        >
          <Sparkles className="w-8 h-8 text-white mb-1" />
          <span className="font-mono font-bold text-white text-xs">Mesh #{rotationY}°</span>
        </div>
        <div className="mt-4 text-[#868A91] text-center max-w-sm px-4">
          탭을 다른 영역으로 드래그하여 분할 도킹해도 WebGPU 컨텍스트와 회전 각도({rotationY}°) 상태가 언마운트 없이 그대로 보존됩니다.
        </div>
      </div>
    </div>
  );
}
