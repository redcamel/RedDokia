import React, { useState } from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step06Layout } from './layout';
import { step06Views } from './views';

export function Step06PinDirtyAndCloseGuardExample() {
  const [pendingClose, setPendingClose] = useState<{
    viewId: string;
    title: string;
    resolve: (allow: boolean) => void;
  } | null>(null);

  return (
    <div className="relative w-full h-full">
      <RedDokiaWorkbench
        views={step06Views}
        defaultLayout={step06Layout}
        showTopBar={false}
        showStatusBar={false}
        showLeftEdgeBar={false}
        showRightEdgeBar={false}
        onBeforeCloseView={({ viewId, viewSpec }) => {
          if (!viewSpec?.dirty) return true;
          return new Promise<boolean>(resolve => {
            setPendingClose({
              viewId,
              title: viewSpec.title,
              resolve
            });
          });
        }}
      />

      {pendingClose && (
        <div className="absolute inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl bg-[#161922] border border-[#2E3446] p-5 shadow-2xl space-y-4">
            <div className="text-[15px] font-semibold text-white">
              미저장 변경사항 보호 (onBeforeCloseView)
            </div>
            <p className="text-[13px] text-[#B0B7C6] leading-[1.6]">
              <code className="text-amber-300 font-mono">{pendingClose.title}</code> 탭에 저장되지 않은 변경사항(<code>dirty: true</code>)이 있습니다. 정말 닫으시겠습니까?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  pendingClose.resolve(false);
                  setPendingClose(null);
                }}
                className="h-8 px-3.5 rounded-lg bg-[#232734] hover:bg-[#2C3140] text-[12.5px] text-white"
              >
                취소 (열린 상태 유지)
              </button>
              <button
                type="button"
                onClick={() => {
                  pendingClose.resolve(true);
                  setPendingClose(null);
                }}
                className="h-8 px-3.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-[12.5px] font-semibold text-white"
              >
                저장 안 함 및 닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Step06PinDirtyAndCloseGuardExample;
