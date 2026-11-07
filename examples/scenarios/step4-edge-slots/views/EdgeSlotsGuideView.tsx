import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';

const SLOTS: EdgeSlot[] = [
  'left-top',
  'left-bottom',
  'right-top',
  'right-bottom',
  'bottom'
];

export function EdgeSlotsGuideView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5] font-mono text-[10px] font-bold">
            STEP 4 · 5-CORNER EDGE SLOTS
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            좌/우 사이드 스트립 바 및 하단 상태바와 연동되는 5대 EdgeSlot
          </h2>
        </div>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-medium"
        >
          초기화
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40] space-y-2">
        <div className="font-semibold text-white">
          컨트롤러 API로 5개 EdgeSlot 즉시 접기/펴기 (<code className="text-cyan-300">controller.toggleEdgeSlot(slot)</code>)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SLOTS.map(slot => (
            <button
              key={slot}
              type="button"
              onClick={() => controller.toggleEdgeSlot(slot)}
              className="px-2.5 py-1 rounded bg-[#141619] hover:bg-[#3574F0] text-[#DFE1E5] hover:text-white border border-[#393B40] font-mono text-[11px] transition-colors"
            >
              Toggle [{slot}]
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// views.ts</div>
          <pre className="text-slate-300">{`export const STEP4_VIEWS = [
  { id: 'edge-guide', title: '가이드', component: EdgeSlotsGuideView },
  { id: 'tool-left-top', title: 'Project (L-TOP)', component: EdgeToolSlotView },
  { id: 'tool-left-bottom', title: 'Outline (L-BTM)', component: EdgeToolSlotView },
  { id: 'tool-right-top', title: 'Inspector (R-TOP)', component: EdgeToolSlotView },
  { id: 'tool-right-bottom', title: 'Preview (R-BTM)', component: EdgeToolSlotView },
  { id: 'tool-bottom', title: 'Console (Bottom)', component: EdgeToolSlotView }
];`}</pre>
        </div>

        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-cyan-400 font-semibold mb-1">// layout.ts</div>
          <pre className="text-slate-300">{`export const STEP4_LAYOUT = {
  type: 'row',
  children: [
    {
      type: 'col', size: 230,
      children: [
        { edgeSlot: 'left-top', views: ['tool-left-top'] },
        { edgeSlot: 'left-bottom', views: ['tool-left-bottom'] }
      ]
    },
    {
      type: 'col', size: 540,
      children: [
        { views: ['edge-guide'], size: 720 },
        { edgeSlot: 'bottom', views: ['tool-bottom'], size: 280 }
      ]
    },
    {
      type: 'col', size: 230,
      children: [
        { edgeSlot: 'right-top', views: ['tool-right-top'] },
        { edgeSlot: 'right-bottom', views: ['tool-right-bottom'] }
      ]
    }
  ]
};`}</pre>
        </div>
      </div>
    </div>
  );
}
