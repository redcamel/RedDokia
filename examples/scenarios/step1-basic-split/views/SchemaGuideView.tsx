import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function SchemaGuideView({ width, height, controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5] font-mono text-[10px] font-bold">
            STEP 1 · MINIMAL SCHEMA
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            단 10줄의 선언형 JSON으로 시작하는 도킹 그리드
          </h2>
        </div>
        <span className="font-mono text-[11px] px-2 py-1 rounded bg-[#2B2D30] text-[#00CDD7]">
          {width} × {height}px
        </span>
      </div>

      <p className="text-[#A8ADBD] leading-relaxed">
        RedDokia은 내부 엔진 상태(<code className="text-amber-300">id</code>,{' '}
        <code className="text-amber-300">cachedSize</code>,{' '}
        <code className="text-amber-300">constraints</code>)를 사용자에게 강요하지 않습니다.{' '}
        <code className="text-cyan-300">type: 'row' | 'col'</code>과{' '}
        <code className="text-cyan-300">{'{ views: [...] }'}</code>만 선언하면 엔진이 자동으로 정규화 트리로 컴파일합니다.
      </p>

      <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3.5 font-mono text-[11px] leading-relaxed overflow-x-auto">
        <div className="text-[#6F737A] mb-1">// 1. 뷰 컴포넌트 등록 (RedDokiaViewSpec[])</div>
        <div className="text-slate-300">
          <span className="text-purple-400">const</span> VIEWS = [
        </div>
        <div className="pl-4 text-emerald-300">
          {"{ id: 'schema-guide', title: '1. 스키마 정의법', component: SchemaGuideView },"}
        </div>
        <div className="pl-4 text-emerald-300">
          {"{ id: 'live-canvas', title: '2. 실시간 리사이즈 캔버스', component: LiveCanvasView }"}
        </div>
        <div className="text-slate-300 mb-3">];</div>

        <div className="text-[#6F737A] mb-1">// 2. 선언형 레이아웃 스키마 (RedDokiaLayoutSchema)</div>
        <div className="text-slate-300">
          <span className="text-purple-400">const</span> LAYOUT = {'{'}
        </div>
        <div className="pl-4 text-cyan-300">{"type: 'row',"}</div>
        <div className="pl-4 text-slate-300">{'children: ['}</div>
        <div className="pl-8 text-amber-300">{"{ views: ['schema-guide'], size: 500 },"}</div>
        <div className="pl-8 text-amber-300">{"{ views: ['live-canvas'], size: 500 }"}</div>
        <div className="pl-4 text-slate-300">{']'}</div>
        <div className="text-slate-300">{'};'}</div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#2B2D30]/60 border border-[#393B40] flex items-center justify-between gap-2">
        <div className="text-[#DFE1E5]">
          <div className="font-semibold">직접 체험해 보세요</div>
          <div className="text-[11px] text-[#868A91] mt-0.5">
            가운데 구분선(Sash)을 좌우로 드래그하거나 더블클릭하여 균등 분할(50:50)을 테스트해 보세요.
          </div>
        </div>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="px-3 py-1.5 rounded-lg bg-[#3574F0] hover:bg-[#3574F0]/90 text-white font-medium shrink-0"
        >
          초기 비율 복원
        </button>
      </div>
    </div>
  );
}
