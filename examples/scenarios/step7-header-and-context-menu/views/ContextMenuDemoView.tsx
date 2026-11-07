import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export function ContextMenuDemoView({
  viewId,
  params
}: RedDokiaViewRenderProps) {
  const scriptName = (params?.scriptName as string) || viewId;
  const lastAction = (params?.lastAction as string) || '아직 실행된 커스텀 액션이 없습니다.';

  return (
    <div className="p-5 h-full flex flex-col justify-between bg-[#15171C] text-xs">
      <div className="space-y-3">
        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
          RIGHT-CLICK THIS TAB OR USE HEADER BUTTONS
        </span>
        <h3 className="text-base font-bold text-white">{scriptName}</h3>
        <p className="text-[#868A91] leading-relaxed">
          1) 이 패널의 <strong>탭 바 우측 상단</strong>에 있는 초록색 <code className="text-emerald-300">Run</code> 버튼이나 <code className="text-cyan-300">+ 복제</code> 버튼을 눌러보세요.<br />
          2) 상단 탭 제목을 <strong>마우스 우클릭</strong>하여 하단에 추가된 커스텀 컨텍스트 메뉴를 실행해 보세요.
        </p>

        <div className="p-4 rounded-xl bg-[#0E1014] border border-[#2B2D30] font-mono">
          <div className="text-[10px] text-[#868A91] uppercase">Last Triggered Custom Action</div>
          <div className="text-sm text-[#00CDD7] font-bold mt-1">{lastAction}</div>
        </div>
      </div>

      <div className="text-[11px] text-[#868A91]">
        우측 모든 탭을 닫으면 <code className="text-cyan-300">renderEmptyCenter</code> 커스텀 빈 화면이 나타납니다.
      </div>
    </div>
  );
}
