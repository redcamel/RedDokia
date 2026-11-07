import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function ZeroUnmountGuideView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#00CDD7]/20 text-[#00CDD7] font-mono text-[10px] font-bold">
            STEP 3 · MULTI-TABS & ZERO-UNMOUNT
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            탭을 전환하거나 다른 그룹으로 쪼개도 언마운트되지 않는 뷰 포털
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

      <p className="text-[#A8ADBD] leading-relaxed">
        하나의 그룹에 <code className="text-amber-300">views: ['state-tab-a', 'state-tab-b', 'state-tab-c']</code>처럼 여러 뷰 ID를 넣으면 탭 그룹이 됩니다. RedDokia은 모든 활성 뷰를 <strong>단일 평면 뷰 포털 레이어</strong>에서 관리하므로, 탭을 다른 그룹으로 드래그하여 분할 이동해도 React 컴포넌트가 절대 언마운트되지 않습니다.
      </p>

      <div className="space-y-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// views.ts</div>
          <pre className="text-slate-300">{`export const STEP3_VIEWS = [
  { id: 'zero-unmount-guide', title: '1. 원리 가이드', component: ZeroUnmountGuideView },
  { id: 'state-tab-a', title: '실험실 탭 A', component: StatefulLabView },
  { id: 'state-tab-b', title: '실험실 탭 B', component: StatefulLabView },
  { id: 'state-tab-c', title: '실험실 탭 C', component: StatefulLabView }
];`}</pre>
        </div>

        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-cyan-400 font-semibold mb-1">// layout.ts</div>
          <pre className="text-slate-300">{`export const STEP3_LAYOUT = {
  type: 'row',
  children: [
    { views: ['zero-unmount-guide'], size: 460 },
    {
      id: 'group-multi-tabs',
      views: ['state-tab-a', 'state-tab-b', 'state-tab-c'],
      activeView: 'state-tab-a',
      size: 540
    }
  ]
};`}</pre>
        </div>
      </div>
    </div>
  );
}
