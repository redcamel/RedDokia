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
      <div className="h-9 px-3.5 bg-[#15171D] border-b border-[#262930] flex items-center justify-between text-[12px] shrink-0">
        <span className="text-[#9BA1B0]">
          탭을 닫은 뒤 다시 테스트하려면 우측 버튼을 클릭하세요:
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('unsaved-doc')}
            className="h-6 px-2.5 rounded-[5px] bg-[#3574F0] hover:bg-[#2E65D8] text-white font-medium transition-colors"
          >
            + unsaved-config.json 열기
          </button>
          <button
            type="button"
            onClick={() => controllerRef.current?.openView('clean-doc')}
            className="h-6 px-2.5 rounded-[5px] bg-[#22252E] hover:bg-[#2B2F3A] border border-[#2F333F] text-[#DFE1E5] font-medium transition-colors"
          >
            + clean-notes.md 열기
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
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-50">
          <div className="w-[400px] rounded-xl bg-[#191B22] border border-[#2E323D] p-5 shadow-2xl space-y-4">
            <div className="text-[14.5px] font-semibold text-white tracking-tight">
              미저장 변경사항 확인 (onBeforeCloseView)
            </div>
            <p className="text-[13px] text-[#A8ADBD] leading-[1.6]">
              <code className="text-[#00CDD7]">{pendingViewId}</code> 탭에 저장되지 않은 수정 사항이 있습니다. 정말 닫으시겠습니까?
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => decideClose(false)}
                className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#252833] hover:bg-[#2E3240] border border-[#343846] text-white transition-colors"
              >
                취소 (탭 유지)
              </button>
              <button
                type="button"
                onClick={() => decideClose(true)}
                className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#E5534B] hover:bg-[#D0453E] text-white transition-colors"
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
