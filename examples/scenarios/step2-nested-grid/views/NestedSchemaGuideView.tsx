import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function NestedSchemaGuideView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5] font-mono text-[10px] font-bold">
            STEP 2 · NESTED GRID & ROOT-EDGE DROP
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            row 안에 col을 중첩하는 다중 분할 & 최외곽 전체 분할 (SPEC 04)
          </h2>
        </div>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-medium transition-colors"
        >
          레이아웃 초기화
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="font-semibold text-amber-300 mb-1">
            1. Auto-Snap Collapse (자동 스냅 접힘)
          </div>
          <p className="text-[11px] text-[#A8ADBD] leading-relaxed">
            노드에 <code className="text-cyan-300">minSize: 150, snap: true</code>를 지정하면, Sash를 최소 크기 너머로 강하게 밀었을 때 패널이 0px로 부드럽게 접힙니다.
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#00CDD7]/40">
          <div className="font-semibold text-[#00CDD7] mb-1">
            2. 최외곽 테두리(Root-Edge 8px) 드롭
          </div>
          <p className="text-[11px] text-[#A8ADBD] leading-relaxed">
            아무 탭이나 잡고 워크벤치 <strong>맨 위/맨 아래/맨 좌측/맨 우측 끝 테두리(8px 이내)</strong>로 가져가면 전체 폭/높이를 가로지르는 루트 분할 가이드가 나타납니다!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// views.ts</div>
          <pre className="text-slate-300">{`export const STEP2_VIEWS = [
  {
    id: 'nested-guide',
    title: '1. 중첩 그리드 가이드',
    component: NestedSchemaGuideView
  },
  {
    id: 'cell-top-left',
    title: '좌측 패널 (snap: true)',
    component: TopLeftView
  },
  {
    id: 'cell-top-right',
    title: '우측 상단 셀',
    component: TopRightView
  },
  {
    id: 'cell-bottom',
    title: '하단 가로지르기 셀',
    component: BottomSpanView
  }
];`}</pre>
        </div>

        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-cyan-400 font-semibold mb-1">// layout.ts</div>
          <pre className="text-slate-300">{`export const STEP2_LAYOUT = {
  type: 'row',
  children: [
    { views: ['cell-top-left'], size: 240, minSize: 150, snap: true },
    {
      type: 'col',
      size: 760,
      children: [
        {
          type: 'row',
          size: 650,
          children: [
            { views: ['nested-guide'], size: 620 },
            { views: ['cell-top-right'], size: 380, snap: true }
          ]
        },
        { views: ['cell-bottom'], size: 350, minSize: 130, snap: true }
      ]
    }
  ]
};`}</pre>
        </div>
      </div>
    </div>
  );
}
