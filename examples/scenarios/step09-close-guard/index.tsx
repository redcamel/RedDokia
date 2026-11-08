import React, { useCallback, useRef, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from '../../../src';
import { step09Layout } from './layout';
import { step09Views } from './views';

export function Step09CloseGuardExample() {
  const controllerRef = useRef<RedDokiaController | null>(null);
  const [pendingViewId, setPendingViewId] = useState<string | null>(null);
  const resolverRef = useRef<((allow: boolean) => void) | null>(null);

  const handleBeforeCloseView = useCallback((viewId: string) => {
    if (viewId !== 'unsaved-doc') {
      return true;
    }
    return new Promise<boolean>(resolve => {
      resolverRef.current = resolve;
      setPendingViewId(viewId);
    });
  }, []);

  const decideClose = (allow: boolean) => {
    if (resolverRef.current) {
      resolverRef.current(allow);
      resolverRef.current = null;
    }
    setPendingViewId(null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col relative overflow-hidden">
      <div className="h-8 px-3 bg-[#181A1F] border-b border-[#2B2D30] flex items-center justify-between text-[11px] shrink-0">
        <span className="text-[#A8ADBD]">
          탭을 닫은 뒤 다시 테스트하려면 우측 버튼을 클릭하세요:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('unsaved-doc')}
            className="px-2 py-0.5 rounded bg-[#3574F0] text-white font-semibold"
          >
            + unsaved-config.json 다시 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('clean-doc')}
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/15"
          >
            + clean-notes.md 다시 열기
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <RedDokiaWorkbench
          views={step09Views}
          defaultLayout={step09Layout}
          onBeforeCloseView={handleBeforeCloseView}
          onReady={ctrl => {
            controllerRef.current = ctrl;
          }}
          showTopBar={false}
          showStatusBar={false}
          showLeftEdgeBar={false}
          showRightEdgeBar={false}
        />
      </div>

      {pendingViewId && (
        <div className="absolute inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50">
          <div className="w-[380px] rounded-xl bg-[#1E1F22] border border-[#393B40] p-5 shadow-2xl space-y-4">
            <div className="text-sm font-bold text-white">
              미저장 변경사항 확인 (onBeforeCloseView)
            </div>
            <p className="text-xs text-[#A8ADBD] leading-relaxed">
              <code>{pendingViewId}</code> 탭에 저장되지 않은 수정 사항이 있습니다. 정말 닫으시겠습니까?
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => decideClose(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-white"
              >
                취소 (탭 유지)
              </button>
              <button
                type="button"
                onClick={() => decideClose(true)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E5534B] hover:bg-[#D0453E] text-white"
              >
                저장하지 않고 닫기 (true 반환)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
