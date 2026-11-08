import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from '../../../src';
import { step04Layout } from './layout';
import { step04Views } from './views';

export function Step04CenterStageExample() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <div className="h-9 px-3.5 bg-[#15171D] border-b border-[#262930] flex items-center justify-between text-[12px] shrink-0">
        <span className="text-[#9BA1B0]">
          모든 탭을 닫아 빈 CenterStage가 되었을 때 아래 버튼으로 즉시 탭을 다시 열 수 있습니다:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('doc-main')}
            className="h-6 px-2.5 rounded-[5px] bg-[#3574F0] hover:bg-[#2E65D8] text-white font-medium transition-colors"
          >
            + main.ts 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('doc-sub')}
            className="h-6 px-2.5 rounded-[5px] bg-[#22252E] hover:bg-[#2B2F3A] border border-[#2F333F] text-[#DFE1E5] font-medium transition-colors"
          >
            + readme.md 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.resetLayout()}
            className="h-6 px-2.5 rounded-[5px] bg-[#22252E] hover:bg-[#2B2F3A] border border-[#2F333F] text-[#DFE1E5] font-medium transition-colors"
          >
            레이아웃 초기화
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <RedDokiaWorkbench
          views={step04Views}
          defaultLayout={step04Layout}
          onReady={ctrl => {
            controllerRef.current = ctrl;
          }}
          showTopBar={false}
          showStatusBar={false}
          showLeftEdgeBar={false}
          showRightEdgeBar={false}
        />
      </div>
    </div>
  );
}
