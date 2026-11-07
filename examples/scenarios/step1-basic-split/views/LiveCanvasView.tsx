import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function LiveCanvasView({ width, height }: RedDokiaViewRenderProps) {
  const aspect = height > 0 ? (width / height).toFixed(2) : '1.00';

  return (
    <div className="p-5 h-full flex flex-col justify-between bg-gradient-to-br from-[#16181D] via-[#1B1E26] to-[#121318] text-xs">
      <div className="space-y-2">
        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
          120FPS DIRECT-DOM SASH
        </span>
        <h3 className="text-base font-bold text-white">
          Zero-Allocation 실시간 뷰포트 측정
        </h3>
        <p className="text-[#868A91] leading-relaxed">
          가운데 Sash를 드래그하는 동안 React 전체 트리를 리렌더링하지 않고 Direct-DOM 스타일 갱신으로 120fps를 유지하며, 모든 뷰 컴포넌트에 정확한 픽셀 해상도(<code className="text-cyan-300">width</code>, <code className="text-cyan-300">height</code>)를 주입합니다.
        </p>
      </div>

      <div className="my-4 flex-1 rounded-2xl border border-[#3574F0]/30 bg-[#0F1115]/80 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(#3574F0 1px, transparent 1px)',
            backgroundSize: '18px 18px'
          }}
        />
        <div className="relative z-10 text-center space-y-2">
          <div className="text-[11px] font-mono text-[#868A91] uppercase tracking-wider">
            Live Viewport Resolution
          </div>
          <div className="text-3xl font-black font-mono text-white tracking-tight">
            {width} <span className="text-[#00CDD7]">×</span> {height}
            <span className="text-sm font-normal text-[#868A91] ml-1">px</span>
          </div>
          <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#56A8F5] font-mono text-[11px]">
            Aspect Ratio {aspect} : 1
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
        <div className="p-2.5 rounded-lg bg-[#25262A] border border-[#393B40]">
          <div className="text-[#868A91]">Embedded Mode</div>
          <div className="text-white font-semibold mt-0.5">
            showTopBar={'{false}'} 지원
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#25262A] border border-[#393B40]">
          <div className="text-[#868A91]">Tab Drag & Drop</div>
          <div className="text-white font-semibold mt-0.5">
            탭을 상/하/좌/우로 드래그 가능
          </div>
        </div>
      </div>
    </div>
  );
}
