import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP7_VIEWS } from './views';
import { STEP7_LAYOUT } from './layout';

export function Step7HeaderAndContextMenuExample() {
  return (
    <RedDokiaWorkbench
      title="Step 7: Group Header Actions & Custom Tab Context Menu"
      logoText="S7"
      showTopBar={false}
      showEdgeBars={false}
      showStatusBar={false}
      storageKey="reddokia-step7-v2"
      views={STEP7_VIEWS}
      defaultLayout={STEP7_LAYOUT}
      renderGroupHeaderActions={({ activeViewId, activeViewSpec, controller }) => {
        if (!activeViewId || activeViewId === 'custom-slots-guide') return null;
        return (
          <div className="flex items-center gap-1 mr-1">
            <button
              type="button"
              onClick={() =>
                controller.updateView(activeViewId, {
                  badge: 'RAN',
                  params: {
                    lastAction: `[Header Run 버튼] ${activeViewSpec?.title} 실행됨 (${new Date().toLocaleTimeString()})`
                  }
                })
              }
              className="px-2 py-0.5 rounded bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 hover:text-white font-mono text-[10px] transition-colors"
            >
              ▶ Run
            </button>
            <button
              type="button"
              onClick={() => {
                const cloneId = `${activeViewId}-copy-${Date.now().toString(36).slice(-2)}`;
                controller.openView(cloneId, {
                  templateId: activeViewSpec?.templateId || activeViewId,
                  title: `${activeViewSpec?.title} (Copy)`,
                  badge: 'COPY',
                  params: {
                    ...(activeViewSpec?.params || {}),
                    lastAction: `[Header 복제 버튼] ${cloneId} 생성됨`
                  }
                });
              }}
              className="px-2 py-0.5 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-[#DFE1E5] hover:text-white font-mono text-[10px] transition-colors"
            >
              + 복제
            </button>
          </div>
        );
      }}
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
        {
          id: 'ctx-duplicate',
          label: '현재 탭 동적 복제 (Duplicate Tab)',
          icon: 'Copy',
          dividerBefore: true,
          action: () => {
            const cloneId = `${viewId}-dup-${Date.now().toString(36).slice(-2)}`;
            controller.openView(cloneId, {
              templateId: viewSpec?.templateId || viewId,
              title: `${viewSpec?.title || viewId} (Dup)`,
              badge: 'DUP',
              params: {
                ...(viewSpec?.params || {}),
                lastAction: `[우클릭 메뉴] '${viewId}'로부터 복제됨`
              }
            });
          }
        },
        {
          id: 'ctx-star-badge',
          label: '★ 중요 배지 토글 (Toggle Star Badge)',
          icon: 'Sparkles',
          action: () => {
            const nextBadge = viewSpec?.badge === '★ STAR' ? 'TS' : '★ STAR';
            controller.updateView(viewId, {
              badge: nextBadge,
              params: {
                lastAction: `[우클릭 메뉴] 배지가 '${nextBadge}'로 변경됨`
              }
            });
          }
        },
        {
          id: 'ctx-mark-dirty',
          label: '강제 미저장(dirty) 상태 전환',
          icon: 'Flame',
          danger: true,
          action: () => {
            controller.setViewDirty(viewId, !viewSpec?.dirty);
          }
        }
      ]}
      renderEmptyCenter={({ controller }) => (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-[#14161A]">
          <div className="text-sm font-bold text-white">
            커스텀 빈 화면 슬롯 (renderEmptyCenter)
          </div>
          <p className="text-xs text-[#868A91] mt-1 mb-3">
            모든 탭이 닫혔을 때 원하는 시작 화면이나 단축키 안내를 자유롭게 렌더링할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={() => controller.openView('demo-script-1')}
            className="px-3 py-1.5 rounded-lg bg-[#3574F0] text-white text-xs font-semibold"
          >
            RenderPipeline.ts 다시 열기
          </button>
        </div>
      )}
    />
  );
}

export default Step7HeaderAndContextMenuExample;
