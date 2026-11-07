import React, { useRef, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';
import { STEP5_VIEWS } from './views';
import { STEP5_LAYOUT } from './layout';

export function Step5TabStatesAndGuardsExample() {
  const dockRef = useRef<RedDokiaController>(null);
  const [pendingCloseViewId, setPendingCloseViewId] = useState<string | null>(null);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden relative">
      {pendingCloseViewId && (
        <div className="h-9 px-4 bg-amber-500/20 border-b border-amber-400/40 flex items-center justify-between text-xs z-30 shrink-0">
          <span className="text-amber-200">
            <strong>[onBeforeCloseView 가드 작동]</strong>{' '}
            <code className="text-white font-mono">{pendingCloseViewId}</code> 탭에 저장되지 않은 변경사항(
            <code className="text-amber-300">dirty: true</code>)이 있습니다. 저장 후 닫을까요?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                dockRef.current?.setViewDirty(pendingCloseViewId, false);
                setTimeout(() => {
                  dockRef.current?.closeView(pendingCloseViewId);
                  setPendingCloseViewId(null);
                }, 0);
              }}
              className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
            >
              저장 후 닫기
            </button>
            <button
              type="button"
              onClick={() => setPendingCloseViewId(null)}
              className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#393B40] text-white"
            >
              취소
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 min-h-0">
        <RedDokiaWorkbench
          ref={dockRef}
          title="Step 5: Tab States (dirty / pinned) & Close Guard"
          logoText="S5"
          showTopBar={false}
          showEdgeBars={false}
          showStatusBar={false}
          storageKey="reddokia-step5-v2"
          views={STEP5_VIEWS}
          defaultLayout={STEP5_LAYOUT}
          onBeforeCloseView={(viewId, spec) => {
            if (spec?.dirty) {
              setPendingCloseViewId(viewId);
              return false;
            }
          }}
        />
      </div>
    </div>
  );
}

export default Step5TabStatesAndGuardsExample;
