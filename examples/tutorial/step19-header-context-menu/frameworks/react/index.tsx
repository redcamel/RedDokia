import React, { useRef } from 'react';
import { RedDokia } from 'reddokia/react';
import { step19LayoutSchema } from '../../layoutSchema';
import { step19ViewsSchema } from './viewsSchema';

const BASE_TEMPLATE_IDS = new Set(['hcm-task-1', 'hcm-task-2', 'hcm-logs']);

const NEW_TAB_BTN_STYLE: React.CSSProperties = {
  height: 26,
  padding: '0 10px',
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-accent-teal)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
};

/**
 * [EN] Mounts the Group Header Actions & Tab Context Menu workspace in React.
 * [KO] React 환경에서 그룹 헤더 액션 슬롯과 탭 우클릭 메뉴 확장이 적용된 워크스페이스를 렌더링합니다.
 */
export function Step19HeaderContextMenuExample() {
  const seqRef = useRef(2);

  return (
    <RedDokia
      views={step19ViewsSchema}
      defaultLayout={step19LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      // [EN] Inject a `+ New Tab` button into every group header action bar
      // [KO] 모든 그룹 헤더 우측 액션 바에 `+ New Tab` 버튼을 주입
      renderGroupHeaderActions={({ group, controller }) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            seqRef.current += 1;
            const nextNum = seqRef.current;
            controller.openView(`hcm-dynamic-${nextNum}`, {
              templateId: 'hcm-task-1',
              targetGroupId: group.id,
              title: `Task #${nextNum}`,
              icon: 'Sparkles',
              closable: true,
            });
          }}
          style={NEW_TAB_BTN_STYLE}
        >
          + New Tab
        </button>
      )}
      // [EN] Append custom items (`[VERIFIED] Tag` and `Duplicate Right`) to the tab right-click menu
      // [KO] 탭 우클릭 컨텍스트 메뉴에 커스텀 항목(`[VERIFIED] Tag`, `Duplicate Right`) 추가
      getTabContextMenuItems={({ viewId, viewSpec, groupId, controller }) => [
        {
          id: 'toggle-verified-tag',
          label: '[VERIFIED] Tag',
          icon: 'CheckCircle2',
          dividerBefore: true,
          action: () => {
            const current = viewSpec?.title || viewId;
            const nextTitle = current.startsWith('[VERIFIED] ')
              ? current.replace('[VERIFIED] ', '')
              : `[VERIFIED] ${current}`;
            controller.renameView(viewId, nextTitle);
          },
        },
        {
          id: 'duplicate-tab-right',
          label: 'Duplicate Right',
          icon: 'Columns',
          action: () => {
            seqRef.current += 1;
            const dupId = `${viewId}-copy-${seqRef.current}`;
            const templateId =
              viewSpec?.templateId ||
              (BASE_TEMPLATE_IDS.has(viewId) ? viewId : 'hcm-task-1');
            controller.registerView(
              {
                id: dupId,
                templateId,
                title: `${viewSpec?.title || viewId} (Copy)`,
                icon: viewSpec?.icon || 'Layers',
                closable: true,
              },
              { open: false }
            );
            controller.dockViewToGroup(dupId, groupId, 'right');
          },
        },
      ]}
      // [EN] Called when splitting a group that only has 1 tab open
      // [KO] 탭이 1개만 열린 그룹을 분할할 때 복제할 뷰 스키마를 반환
      onDuplicateView={(sourceViewId) => {
        seqRef.current += 1;
        const dupNum = seqRef.current;
        const templateId = BASE_TEMPLATE_IDS.has(sourceViewId)
          ? sourceViewId
          : 'hcm-logs';
        return {
          id: `${sourceViewId}-dup-${dupNum}`,
          templateId,
          title: `Replica #${dupNum}`,
          icon: 'Terminal',
          closable: true,
        };
      }}
    />
  );
}

export default Step19HeaderContextMenuExample;
