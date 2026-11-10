import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step19LayoutSchema } from './layoutSchema';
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

export function Step19HeaderContextMenuExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const seqRef = useRef(2);

  return (
    <RedDokiaWorkbench
      views={step19ViewsSchema}
      defaultLayout={step19LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      renderGroupHeaderActions={({ group, controller }) => (
        <button
          type="button"
          onClick={e => {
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
      {...props}
      getTabContextMenuItems={ctx => {
        const externalItems = props.getTabContextMenuItems?.(ctx) ?? [];
        const { viewId, viewSpec, groupId, controller } = ctx;
        return [
          ...externalItems,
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
        ];
      }}
      onDuplicateView={(sourceViewId, groupId, direction) => {
        if (props.onDuplicateView) {
          return props.onDuplicateView(sourceViewId, groupId, direction);
        }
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
