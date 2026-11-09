import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step13LayoutSchema } from './layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

export function Step13CustomTabExample() {
  return (
    <RedDokiaWorkbench
      views={step13ViewsSchema}
      defaultLayout={step13LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
      renderTab={({ isActive, defaultTab }) => (
        <div className="relative flex items-center h-full">
          <span
            className={`mr-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
              isActive ? 'bg-[#00CDD7] shadow-[0_0_6px_#00CDD7]' : 'bg-emerald-500/60'
            }`}
          />
          {defaultTab}
          {isActive && (
            <span className="pointer-events-none absolute bottom-0 left-1 right-1 h-[2px] rounded-full bg-gradient-to-r from-[#3574F0] to-[#00CDD7]" />
          )}
        </div>
      )}
      renderGroupHeaderActions={({ group, controller }) => (
        <button
          type="button"
          onClick={() => {
            const tag = Date.now().toString(36).slice(-2).toUpperCase();
            controller.openView(`task-${tag}`, {
              templateId: 'custom-build-pipeline',
              title: `Task_${tag}.yml`,
              badge: 'NEW',
              targetGroupId: group.id
            });
          }}
          className="h-6 px-2 rounded-[5px] bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[11px] font-mono text-[#00CDD7]"
        >
          + Quick Task
        </button>
      )}
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
        {
          id: 'custom-ctx-verified',
          label: '✨ 탭 제목에 [VERIFIED] 태그 붙이기',
          icon: 'Sparkles',
          action: () => {
            const base = (viewSpec?.title || viewId).replace(/\s*\[VERIFIED\]$/, '');
            controller.renameView(viewId, `${base} [VERIFIED]`);
          }
        }
      ]}
    />
  );
}

export default Step13CustomTabExample;
