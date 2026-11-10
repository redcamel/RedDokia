import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step19LayoutSchema } from './layoutSchema';
import { step19ViewsSchema } from './viewsSchema';

const BASE_TEMPLATE_IDS = new Set(['hcm-task-1', 'hcm-task-2', 'hcm-logs']);

export function Step19HeaderContextMenuExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  const seqRef = React.useRef(2);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step19ViewsSchema}
        defaultLayout={props.defaultLayout ?? step19LayoutSchema}
        renderGroupHeaderActions={
          props.renderGroupHeaderActions ??
          (({ group, controller }) => (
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
                  closable: true
                });
              }}
              style={{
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
                cursor: 'pointer'
              }}
            >
              + New Tab
            </button>
          ))
        }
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
              }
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
                    closable: true
                  },
                  { open: false }
                );
                controller.dockViewToGroup(dupId, groupId, 'right');
              }
            }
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
            closable: true
          };
        }}
        onReady={ctrl => {
          props.onReady?.(ctrl);
        }}
        onLayoutChange={state => {
          props.onLayoutChange?.(state);
        }}
        onViewResize={event => {
          props.onViewResize?.(event);
        }}
      />
    </div>
  );
}

export default Step19HeaderContextMenuExample;
