import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function TopLeftView({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div className="p-4 h-full bg-[#191B20] text-xs flex flex-col justify-between">
      <div>
        <div className="font-mono text-[10px] text-amber-300 font-bold">
          LEFT COLUMN · snap: true
        </div>
        <h3 className="text-sm font-bold text-white mt-1">좌측 전체 높이 패널</h3>
        <p className="text-[#868A91] mt-2 leading-relaxed">
          오른쪽 경계선(Sash)을 왼쪽 끝까지 강하게 밀면 <code className="text-amber-300">snap: true</code>에 의해 자동으로 접힙니다.
        </p>
      </div>
      <div className="p-2.5 rounded bg-[#25262A] font-mono text-[11px] text-[#00CDD7]">
        Size: {width} × {height}px
      </div>
    </div>
  );
}

export function TopRightView({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div className="p-4 h-full bg-[#191B20] text-xs flex flex-col justify-between">
      <div>
        <div className="font-mono text-[10px] text-cyan-300 font-bold">
          NESTED ROW CHILD
        </div>
        <h3 className="text-sm font-bold text-white mt-1">우측 상단 중첩 셀</h3>
        <p className="text-[#868A91] mt-2 leading-relaxed">
          이 탭을 드래그하여 워크벤치 <strong>가장 오른쪽 끝 테두리(8px 이내)</strong>에 놓으면 하단 셀까지 포함한 전체 높이 우측 패널로 승격됩니다.
        </p>
      </div>
      <div className="p-2.5 rounded bg-[#25262A] font-mono text-[11px] text-cyan-300">
        Size: {width} × {height}px
      </div>
    </div>
  );
}

export function BottomSpanView({ width, height }: RedDokiaViewRenderProps) {
  return (
    <div className="p-4 h-full bg-[#15171C] text-xs flex items-center justify-between">
      <div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">
          NESTED COL BOTTOM · minSize: 130
        </span>
        <h3 className="text-sm font-bold text-white mt-0.5">
          우측 컬럼 하단 패널 (탭을 맨 아래 끝 테두리로 드래그하면 전체 폭 하단 패널이 됩니다)
        </h3>
      </div>
      <div className="px-3 py-1.5 rounded bg-[#25262A] font-mono text-[11px] text-emerald-300 shrink-0">
        {width} × {height}px
      </div>
    </div>
  );
}
