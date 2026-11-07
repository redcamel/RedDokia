import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function TabStatesGuideView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
            STEP 5 · TAB STATES & CLOSE GUARD (SPEC 02)
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            dirty(●) 인디케이터, pinned(📌) 4중 보호, onBeforeCloseView 닫기 가드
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

      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="font-semibold text-amber-300 mb-1">📌 Pinned 4중 보호</div>
          <ul className="text-[11px] text-[#A8ADBD] space-y-1 list-disc pl-4">
            <li>고정 시 항상 그룹 좌측 고정 영역으로 정렬</li>
            <li>닫기(X) 버튼 숨김 & 마우스 휠 클릭 차단</li>
            <li>'다른 탭 모두 닫기' 시에도 닫히지 않음</li>
            <li>일반 탭이 고정 영역 왼쪽으로 침범 불가</li>
          </ul>
        </div>
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="font-semibold text-[#00CDD7] mb-1">● Dirty & 닫기 가드</div>
          <p className="text-[11px] text-[#A8ADBD] leading-relaxed">
            우측 <code className="text-amber-300">UnsavedShader.wgsl</code> 탭의 <code className="text-amber-300">●</code> 버튼을 눌러 닫기를 시도해 보세요. <code className="text-cyan-300">onBeforeCloseView</code>가 실행되어 상단에 저장 확인 배너를 띄웁니다.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// views.ts</div>
          <pre className="text-slate-300">{`export const STEP5_VIEWS = [
  { id: 'tab-states-guide', title: '1. 가이드', closable: false, component: TabStatesGuideView },
  { id: 'doc-pinned', title: 'MainConfig.json', pinned: true, component: EditableDocView },
  { id: 'doc-dirty', title: 'UnsavedShader.wgsl', dirty: true, component: EditableDocView },
  { id: 'doc-normal', title: 'Scratchpad.md', component: EditableDocView }
];`}</pre>
        </div>

        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-cyan-400 font-semibold mb-1">// layout.ts</div>
          <pre className="text-slate-300">{`export const STEP5_LAYOUT = {
  type: 'row',
  children: [
    { views: ['tab-states-guide'], size: 460 },
    {
      id: 'group-editor-tabs',
      views: ['doc-pinned', 'doc-dirty', 'doc-normal'],
      activeView: 'doc-dirty',
      size: 540
    }
  ]
};`}</pre>
        </div>
      </div>
    </div>
  );
}
