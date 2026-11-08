import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from '../../../src';
import { step04Layout } from './layout';
import { step04Views } from './views';

export function Step04CenterStageExample() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      <div className="h-8 px-3 bg-[#181A1F] border-b border-[#2B2D30] flex items-center justify-between text-[11px] shrink-0">
        <span className="text-[#A8ADBD]">
          모든 탭을 닫아 빈 CenterStage가 되었을 때 아래 버튼으로 즉시 탭을 다시 열 수 있습니다:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('doc-main')}
            className="px-2 py-0.5 rounded bg-[#3574F0] text-white font-semibold"
          >
            + main.ts 다시 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('doc-sub')}
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/15"
          >
            + readme.md 다시 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.resetLayout()}
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/15"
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
