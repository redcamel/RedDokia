import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';

export function EdgeToolSlotView({
  viewId,
  params,
  controller
}: RedDokiaViewRenderProps) {
  const slotName = (params?.slotName as EdgeSlot) || 'left-top';
  const desc = (params?.desc as string) || '';

  return (
    <div className="p-3.5 h-full bg-[#181A20] text-xs flex flex-col justify-between">
      <div>
        <span className="px-1.5 py-0.5 rounded bg-[#00CDD7]/15 text-[#00CDD7] font-mono text-[10px] font-bold">
          edgeSlot: '{slotName}'
        </span>
        <div className="font-bold text-white mt-1.5">{desc}</div>
        <p className="text-[11px] text-[#868A91] mt-1 leading-relaxed">
          좌/우 외곽 스트립 바 또는 하단 상태바의 아이콘을 클릭하거나 우측 상단 <code className="text-amber-300">-</code> 버튼으로 접을 수 있습니다.
        </p>
      </div>

      <div className="flex flex-wrap gap-1 pt-2 border-t border-[#2B2D30]">
        {(['left-top', 'right-top', 'bottom'] as EdgeSlot[]).map(target => (
          <button
            key={target}
            type="button"
            onClick={() => controller.dockViewToEdge(viewId, target)}
            className="px-2 py-0.5 rounded bg-[#25262A] hover:bg-[#3574F0] text-[10px] font-mono text-[#DFE1E5] hover:text-white"
          >
            → {target}
          </button>
        ))}
      </div>
    </div>
  );
}
