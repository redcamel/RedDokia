import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function CustomSlotsGuideView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#3574F0]/20 text-[#56A8F5] font-mono text-[10px] font-bold">
            STEP 7 · HEADER ACTIONS & CONTEXT MENU (SPEC 02)
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            그룹 헤더 우측 액션 슬롯 & 탭 우클릭 컨텍스트 메뉴 커스텀 확장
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

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="font-semibold text-emerald-300 mb-1">
            1. renderGroupHeaderActions
          </div>
          <p className="text-[11px] text-[#A8ADBD] leading-relaxed">
            각 탭 그룹의 우측 상단(최대화 버튼 왼쪽)에 현재 활성 탭(<code className="text-cyan-300">activeViewId</code>)에 맞춘 실행/복제 버튼을 직접 삽입합니다.
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[#25262A] border border-[#393B40]">
          <div className="font-semibold text-amber-300 mb-1">
            2. getTabContextMenuItems
          </div>
          <p className="text-[11px] text-[#A8ADBD] leading-relaxed">
            상단 탭을 <strong>마우스 우클릭</strong>해 보세요! 기본 메뉴 하단에 <strong>탭 복제</strong>, <strong>배지 토글</strong>, <strong>파일 경로 복사</strong> 등 커스텀 항목이 추가됩니다.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// index.tsx (슬롯 확장 사용법)</div>
          <pre className="text-slate-300">{`<RedDokiaWorkbench
  views={STEP7_VIEWS}
  defaultLayout={STEP7_LAYOUT}
  renderGroupHeaderActions={({ group, activeViewId, controller }) => (
    <button onClick={() => controller.splitGroup(group.id, 'horizontal')}>
      + 우측 분할
    </button>
  )}
  getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
    {
      id: 'duplicate-tab',
      label: '동적 탭 복제 (Duplicate)',
      icon: 'Copy',
      dividerBefore: true,
      action: () => controller.openView(\`\${viewId}-copy\`, { templateId: viewId })
    }
  ]}
/>`}</pre>
        </div>
      </div>
    </div>
  );
}
