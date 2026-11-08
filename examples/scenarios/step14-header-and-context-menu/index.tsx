import React, { useCallback, useMemo, useState } from 'react';
import { Columns, Copy, Play, RefreshCw } from 'lucide-react';
import { RedDokiaWorkbench } from '../../../src';
import { step14Layout } from './layout';
import { createStep14Views } from './views';

export function Step14HeaderAndContextMenuExample() {
  const [logs, setLogs] = useState<string[]>([
    '[Ready] 그룹 우측 헤더 버튼이나 탭 우클릭 메뉴를 클릭해 보세요.'
  ]);

  const appendLog = useCallback((msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 14)]);
  }, []);

  const views = useMemo(() => createStep14Views(logs), [logs]);

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step14Layout}
      renderGroupHeaderActions={({ group, activeViewId, controller }) => (
        <div className="flex items-center gap-1 pr-1">
          <button
            type="button"
            onClick={() =>
              appendLog(`Header Action [Refresh] clicked on group "${group.id}"`)
            }
            className="h-6 px-2 rounded-[5px] bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/70 border border-[var(--rd-border)] text-[11px] font-mono flex items-center gap-1 transition-colors"
            title="그룹 새로고침 액션"
          >
            <RefreshCw className="w-3 h-3 text-[#00CDD7]" />
            <span>Refresh</span>
          </button>
          {activeViewId && group.views.length > 1 && (
            <button
              type="button"
              onClick={() => {
                controller.dockViewToTarget(activeViewId, group.id, 'right');
                appendLog(`Header Action [Split Right] executed for "${activeViewId}"`);
              }}
              className="h-6 px-2 rounded-[5px] bg-[#3574F0]/20 hover:bg-[#3574F0] text-[#70A7FF] hover:text-white text-[11px] font-mono flex items-center gap-1 transition-colors"
              title="활성 탭 우측 분할"
            >
              <Columns className="w-3 h-3" />
              <span>Split Right</span>
            </button>
          )}
        </div>
      )}
      getExtraTabContextMenuItems={({ viewId, groupId }) => [
        {
          id: 'copy-path',
          label: `Copy Virtual File Path (/src/${viewId})`,
          icon: Copy,
          onClick: () =>
            appendLog(`Context Menu [Copy Path] on view="${viewId}" (group="${groupId}")`)
        },
        {
          id: 'run-test',
          label: `Run Unit Test for ${viewId}`,
          icon: Play,
          onClick: () =>
            appendLog(`Context Menu [Run Unit Test] executed for "${viewId}"`)
        }
      ]}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
