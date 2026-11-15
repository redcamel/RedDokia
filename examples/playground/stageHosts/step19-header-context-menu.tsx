import React, { useEffect, useRef } from 'react';
import type { RedDokiaGroupHeaderActionsMountHandler } from 'reddokia';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step19LayoutSchema } from '../../tutorial/step19-header-context-menu/layoutSchema';
import { step19ViewsSchema as step19ReactViewsSchema } from '../../tutorial/step19-header-context-menu/react/viewsSchema';

export type Step19TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step19HeaderContextMenuProps extends Partial<RedDokiaProps> {
  framework?: Step19TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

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

export function Step19HeaderContextMenuExample({
  framework = 'react',
  ...props
}: Step19HeaderContextMenuProps = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);
  const seqRef = useRef(2);

  useEffect(() => {
    if (framework === 'react') return;
    if (props.locale && controllerRef.current) {
      controllerRef.current.setLocale(props.locale);
    }
  }, [framework, props.locale]);

  useEffect(() => {
    if (framework === 'react') return;
    const el = hostRef.current;
    if (!el) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const renderGroupHeaderActionsDom: RedDokiaGroupHeaderActionsMountHandler = (
      slotEl,
      initialProps
    ) => {
      let currentProps = initialProps;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = '+ New Tab';
      btn.style.cssText =
        'height:26px;padding:0 10px;display:inline-flex;align-items:center;border-radius:6px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-accent-teal);font-family:var(--rd-font-mono);font-size:12px;font-weight:600;cursor:pointer;';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        seqRef.current += 1;
        const nextNum = seqRef.current;
        currentProps.controller.openView(`hcm-dynamic-${nextNum}`, {
          templateId: 'hcm-task-1',
          targetGroupId: currentProps.group.id,
          title: `Task #${nextNum}`,
          icon: 'Sparkles',
          closable: true,
        });
      });
      slotEl.appendChild(btn);
      return {
        update: (next) => {
          currentProps = next;
        },
      };
    };

    const getBridgedOptions = () => ({
      layout: step19LayoutSchema,
      renderGroupHeaderActions: renderGroupHeaderActionsDom,
      ...propsRef.current,
      getTabContextMenuItems: (
        ctx: Parameters<NonNullable<RedDokiaProps['getTabContextMenuItems']>>[0]
      ) => {
        const externalItems =
          propsRef.current.getTabContextMenuItems?.(ctx) ?? [];
        const { viewId, viewSpec, groupId, controller } = ctx;
        return [
          ...externalItems,
          {
            id: 'toggle-verified-tag',
            label: '[VERIFIED] Tag',
            icon: 'CheckCircle2' as const,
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
            icon: 'Columns' as const,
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
      },
      onDuplicateView: (
        sourceViewId: string,
        groupId: string,
        direction: 'horizontal' | 'vertical'
      ) => {
        if (propsRef.current.onDuplicateView) {
          return propsRef.current.onDuplicateView(
            sourceViewId,
            groupId,
            direction
          );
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
          icon: 'Terminal' as const,
          closable: true,
        };
      },
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        propsRef.current.onReady?.(ctrl);
      },
      onLayoutChange: (
        state: Parameters<NonNullable<RedDokiaProps['onLayoutChange']>>[0]
      ) => {
        propsRef.current.onLayoutChange?.(state);
      },
      onViewResize: (
        evt: Parameters<NonNullable<RedDokiaProps['onViewResize']>>[0]
      ) => {
        propsRef.current.onViewResize?.(evt);
      },
    });

    if (framework === 'vue') {
      void Promise.all([
        import('vue'),
        import('reddokia/vue'),
        import('../../tutorial/step19-header-context-menu/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step19ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step19ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('../../tutorial/step19-header-context-menu/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step19ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step19ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('../../tutorial/step19-header-context-menu/vanilla/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaVanilla }, { step19ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaVanilla(el, {
          views: step19ViewsSchema,
          ...getBridgedOptions(),
        });
        cleanup = () => inst.destroy();
      });
    }

    return () => {
      cancelled = true;
      controllerRef.current = null;
      cleanup?.();
      el.innerHTML = '';
    };
  }, [framework]);

  if (framework === 'react') {
    return (
      <RedDokia
        views={step19ReactViewsSchema}
        layout={step19LayoutSchema}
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
        {...props}
        getTabContextMenuItems={(ctx) => {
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

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step19HeaderContextMenuExample;
