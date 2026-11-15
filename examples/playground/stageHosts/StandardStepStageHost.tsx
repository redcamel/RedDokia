import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaCommandItem,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaProps,
  type RedDokiaViewSchema,
} from 'reddokia/react';
import { step07Presets } from '../../tutorial/step07-presets-and-commands/layoutSchema';
import { writeResizeStreamDom as writeReactResizeStreamDom } from '../../tutorial/step16-responsive-and-resize/react/ResizeStreamPanel';
import { writeResizeStreamDom as writeVanillaResizeStreamDom } from '../../tutorial/step16-responsive-and-resize/vanilla/ResizeStreamPanel';
import type { PlaygroundFramework } from '../components/CodeInspectorDrawer';

const layoutModules = import.meta.glob<Record<string, RedDokiaLayoutSchema>>(
  '../../tutorial/*/layoutSchema.ts',
  { eager: true }
);

const reactViewsModules = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/react/viewsSchema.ts',
  { eager: true }
);

const vueViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/vue/viewsSchema.ts'
);

const svelteViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/svelte/viewsSchema.ts'
);

const vanillaViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/vanilla/viewsSchema.ts'
);

function extractExport<T>(
  mod: Record<string, T> | undefined,
  suffix?: string
): T | undefined {
  if (!mod) return undefined;
  const keys = Object.keys(mod);
  if (suffix) {
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].endsWith(suffix) && mod[keys[i]] !== undefined) {
        return mod[keys[i]];
      }
    }
  }
  for (let i = 0; i < keys.length; i++) {
    const val = mod[keys[i]];
    if (val !== undefined) return val;
  }
  return undefined;
}

const HOST_STAGE_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
};

const HOST_SHELL_COL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'hidden',
};

const HOST_BAR_STYLE: React.CSSProperties = {
  minHeight: 38,
  padding: '6px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  flexWrap: 'wrap',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  fontSize: 13,
  flexShrink: 0,
};

const renderEmptyCenterDom = (
  emptyContainer: HTMLElement,
  controller: RedDokiaController
) => {
  emptyContainer.innerHTML = `
    <div style="height: 100%; padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center;">
      <h3 style="margin: 0;">Center Stage Stays Open</h3>
      <p style="margin: 0; max-width: 420px; color: var(--rd-text-muted);">
        Unlike sidebars, <code>center</code> remains open when all document tabs are closed and renders <code>renderEmptyCenter</code>.
      </p>
      <div style="display: flex; gap: 8px; justify-content: center;">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-reopen>Reopen MainScene.tsx</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  `;
  emptyContainer
    .querySelector('[data-reopen]')
    ?.addEventListener('click', () => controller.openView('main-doc', 'center'));
  emptyContainer
    .querySelector('[data-reset]')
    ?.addEventListener('click', () => controller.resetLayout());
};

const renderStep06TopBarRightDom = (
  slotEl: HTMLElement,
  controller: RedDokiaController
) => {
  let deploys = 1;
  slotEl.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px;">
      <button type="button" class="rd-panel-btn" style="min-height: 28px; padding: 4px 10px;" data-zen>Zen</button>
      <button type="button" class="rd-panel-btn rd-panel-btn--primary" style="min-height: 28px; padding: 4px 10px;" data-deploy>Deploy #1</button>
    </div>
  `;
  const deployBtn = slotEl.querySelector('[data-deploy]')!;
  slotEl
    .querySelector('[data-zen]')
    ?.addEventListener('click', () => controller.toggleMaximizeGroup('center'));
  deployBtn.addEventListener('click', () => {
    deploys += 1;
    deployBtn.textContent = `Deploy #${deploys}`;
  });
};

const renderStep06StatusBarRightDom = (slotEl: HTMLElement) => {
  slotEl.innerHTML = `<span class="rd-panel-badge rd-panel-badge--teal">FPS: 120 · Branch: main</span>`;
};

const renderStep11TabDom = ({
  viewSpec,
  defaultTab,
}: {
  viewSpec?: RedDokiaViewSchema;
  defaultTab: HTMLElement;
}) => {
  const wrap = document.createElement('span');
  wrap.style.display = 'inline-flex';
  wrap.style.alignItems = 'center';
  wrap.style.gap = '6px';

  const dot = document.createElement('span');
  dot.style.width = '8px';
  dot.style.height = '8px';
  dot.style.borderRadius = '50%';
  const status = viewSpec?.params?.status as string | undefined;
  dot.style.background =
    status === 'critical'
      ? 'var(--rd-color-danger, #fb7185)'
      : status === 'warning'
        ? 'var(--rd-color-warning, #fbbf24)'
        : 'var(--rd-color-success, #34d399)';

  wrap.appendChild(dot);
  wrap.appendChild(defaultTab);

  const latency = viewSpec?.params?.latency as string | undefined;
  if (latency) {
    const badge = document.createElement('span');
    badge.textContent = latency;
    badge.style.padding = '1px 6px';
    badge.style.borderRadius = '5px';
    badge.style.border = '1px solid var(--rd-border)';
    badge.style.fontFamily = 'var(--rd-font-mono)';
    badge.style.fontSize = '11px';
    wrap.appendChild(badge);
  }
  return wrap;
};

let step11DomSeq = 1;
const renderStep11HeaderActionsDom = (
  slotEl: HTMLElement,
  group: { id: string },
  controller: RedDokiaController
) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rd-panel-btn';
  btn.style.height = '24px';
  btn.style.padding = '0 8px';
  btn.style.fontSize = '11px';
  btn.textContent = '+ New Tab';
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    step11DomSeq += 1;
    const n = step11DomSeq;
    controller.openView(`service-node-${n}`, {
      templateId: 'api-gateway',
      targetGroupId: group.id,
      title: `Worker #${n}`,
      icon: 'Activity',
      params: { status: 'healthy', latency: '8ms' },
    });
  });
  slotEl.appendChild(btn);
};

export interface StandardStepStageHostProps extends Partial<RedDokiaProps> {
  framework?: PlaygroundFramework;
}

export function createStandardStepStageHost(
  stepDirName: string,
  staticProps?: Partial<RedDokiaProps>
): React.FC<StandardStepStageHostProps> {
  const layoutKey = `../../tutorial/${stepDirName}/layoutSchema.ts`;
  const reactViewsKey = `../../tutorial/${stepDirName}/react/viewsSchema.ts`;
  const vueViewsKey = `../../tutorial/${stepDirName}/vue/viewsSchema.ts`;
  const svelteViewsKey = `../../tutorial/${stepDirName}/svelte/viewsSchema.ts`;
  const vanillaViewsKey = `../../tutorial/${stepDirName}/vanilla/viewsSchema.ts`;

  const layoutSchema = extractExport(layoutModules[layoutKey], 'LayoutSchema')!;
  const reactViewsSchema =
    extractExport(reactViewsModules[reactViewsKey], 'ViewsSchema') ?? [];

  const StepHost: React.FC<StandardStepStageHostProps> = ({
    framework = 'react',
    ...props
  }) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef(props);
    propsRef.current = props;
    const controllerRef = useRef<RedDokiaController | null>(null);
    const [, setTick] = useState(0);

    // Step-specific interactive states
    const [deploys, setDeploys] = useState(1);
    const [lastCmd, setLastCmd] = useState('Ready');
    const [lastRenamed, setLastRenamed] = useState(
      'Press F2 on a focused tab or click Rename below'
    );
    const [pendingClose, setPendingClose] = useState<{
      viewId: string;
      title: string;
      resolve: (allow: boolean) => void;
    } | null>(null);
    const [extSeq, setExtSeq] = useState(2);
    const [simWidth, setSimWidth] = useState<number | null>(null);
    const step11SeqRef = useRef(1);

    const step07Commands = useMemo<RedDokiaCommandItem[]>(
      () => [
        {
          id: 'cmd-run-profiler',
          label: 'Run Frame Profiler Capture',
          category: 'Diagnostics',
          shortcut: 'Alt+P',
          icon: 'Zap',
          action: () => {
            controllerRef.current?.activateView('debugger');
            setLastCmd('Profiler Captured');
          },
        },
        {
          id: 'cmd-clear-build-log',
          label: 'Focus Build Console',
          category: 'Build',
          icon: 'Terminal',
          action: () => {
            controllerRef.current?.activateView('console');
            setLastCmd('Console Focused');
          },
        },
      ],
      []
    );

    const handleBeforeCloseView = async (
      viewId: string,
      viewSpec?: RedDokiaViewSchema
    ) => {
      if (!viewSpec?.dirty) return true;
      return new Promise<boolean>((resolve) => {
        setPendingClose({
          viewId,
          title: viewSpec.title || viewId,
          resolve,
        });
      });
    };

    const getStepSpecificDomOptions = (): Record<string, unknown> => {
      if (stepDirName === 'step04-center-and-kiosk') {
        return { renderEmptyCenter: renderEmptyCenterDom };
      }
      if (stepDirName === 'step06-shell-bars') {
        return {
          showTopBar: true,
          showStatusBar: true,
          title: 'RedDokia Studio',
          logoText: 'RD',
          renderTopBarRight: renderStep06TopBarRightDom,
          renderStatusBarRight: renderStep06StatusBarRightDom,
        };
      }
      if (stepDirName === 'step07-presets-and-commands') {
        return {
          presets: step07Presets,
          commands: step07Commands,
          showTopBar: true,
          showStatusBar: true,
        };
      }
      if (stepDirName === 'step08-preview-and-rename') {
        return {
          onRenameView: (viewId: string, newTitle: string) => {
            setLastRenamed(`${viewId} -> ${newTitle}`);
          },
        };
      }
      if (stepDirName === 'step10-close-guard') {
        return {
          onBeforeCloseView: handleBeforeCloseView,
        };
      }
      if (stepDirName === 'step11-custom-tab-and-menus') {
        return {
          showGroupHeaderActions: true,
          onDuplicateView: (sourceViewId: string) => {
            step11DomSeq += 1;
            const n = step11DomSeq;
            return {
              id: `${sourceViewId}-clone-${n}`,
              title: `Gateway Clone #${n}`,
              params: { status: 'healthy', latency: '9ms' },
            };
          },
          renderTab: renderStep11TabDom,
          renderGroupHeaderActions: renderStep11HeaderActionsDom,
          getTabContextMenuItems: ({
            viewId,
            viewSpec,
            controller,
          }: {
            viewId: string;
            viewSpec?: RedDokiaViewSchema;
            controller: RedDokiaController;
          }) => [
            {
              id: 'toggle-verified-tag',
              label: 'Toggle [VERIFIED] Tag',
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
          ],
        };
      }
      if (stepDirName === 'step17-themes-and-i18n') {
        return {
          showTopBar: true,
          showStatusBar: true,
          customTheme: {
            accent: '#6366f1',
            islandRadius: '10px',
          },
          localeStrings: {
            searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...',
          },
        };
      }
      return {};
    };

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

      const getBridgedOptions = () => ({
        layout: layoutSchema,
        ...staticProps,
        ...getStepSpecificDomOptions(),
        ...propsRef.current,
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
          if (stepDirName === 'step16-responsive-and-resize') {
            writeVanillaResizeStreamDom(evt.viewId, evt.width, evt.height);
          }
          propsRef.current.onViewResize?.(evt);
        },
      });

      if (framework === 'vue') {
        const loader = vueViewsLoaders[vueViewsKey];
        if (loader) {
          void Promise.all([
            import('vue'),
            import('reddokia/vue'),
            loader(),
          ]).then(([{ createApp }, { RedDokia: RedDokiaVue }, viewsMod]) => {
            if (cancelled) return;
            const views = extractExport(viewsMod, 'ViewsSchema') ?? [];
            const app = createApp(RedDokiaVue, {
              views,
              ...getBridgedOptions(),
            });
            app.mount(el);
            cleanup = () => app.unmount();
          });
        }
      } else if (framework === 'svelte') {
        const loader = svelteViewsLoaders[svelteViewsKey];
        if (loader) {
          void Promise.all([import('reddokia/svelte'), loader()]).then(
            ([{ RedDokia: RedDokiaSvelte }, viewsMod]) => {
              if (cancelled) return;
              const views = extractExport(viewsMod, 'ViewsSchema') ?? [];
              const inst = new RedDokiaSvelte({
                target: el,
                props: {
                  views,
                  ...getBridgedOptions(),
                },
              });
              cleanup = () => inst.$destroy();
            }
          );
        }
      } else {
        const loader = vanillaViewsLoaders[vanillaViewsKey];
        if (loader) {
          void Promise.all([import('reddokia'), loader()]).then(
            ([{ RedDokia: RedDokiaVanilla }, viewsMod]) => {
              if (cancelled) return;
              const views = extractExport(viewsMod, 'ViewsSchema') ?? [];
              const inst = new RedDokiaVanilla(el, {
                views,
                ...getBridgedOptions(),
              });
              cleanup = () => inst.destroy();
            }
          );
        }
      }

      setTick((t) => t + 1);

      return () => {
        cancelled = true;
        controllerRef.current = null;
        cleanup?.();
        el.innerHTML = '';
      };
    }, [framework]);

    const renderReactCore = () => {
      const extraReactProps: Partial<RedDokiaProps> = {};

      if (stepDirName === 'step04-center-and-kiosk') {
        extraReactProps.renderEmptyCenter = ({ controller }) => (
          <div style={{ padding: 24, textAlign: 'center' }}>
            <h3>Center Stage Stays Open</h3>
            <p>
              Unlike sidebars, <code>center</code> remains open when all
              document tabs are closed and renders{' '}
              <code>renderEmptyCenter</code>.
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <button
                type="button"
                className="rd-panel-btn rd-panel-btn--primary"
                onClick={() => controller.openView('main-doc', 'center')}
              >
                Reopen MainScene.tsx
              </button>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => controller.resetLayout()}
              >
                Reset Layout
              </button>
            </div>
          </div>
        );
      } else if (stepDirName === 'step06-shell-bars') {
        extraReactProps.showTopBar = true;
        extraReactProps.showStatusBar = true;
        extraReactProps.title = 'RedDokia Studio';
        extraReactProps.logoText = 'RD';
        extraReactProps.renderTopBarRight = ({ controller }) => (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginRight: 6,
            }}
          >
            <button
              type="button"
              className="rd-panel-btn"
              style={{ minHeight: 28, padding: '4px 10px' }}
              onClick={() => controller.toggleMaximizeGroup('center')}
            >
              Zen
            </button>
            <button
              type="button"
              className="rd-panel-btn rd-panel-btn--primary"
              style={{ minHeight: 28, padding: '4px 10px' }}
              onClick={() => setDeploys((n) => n + 1)}
            >
              Deploy #{deploys}
            </button>
          </div>
        );
        extraReactProps.renderStatusBarRight = () => (
          <span className="rd-panel-badge rd-panel-badge--teal">
            FPS: 120 · Branch: main
          </span>
        );
      } else if (stepDirName === 'step07-presets-and-commands') {
        extraReactProps.presets = step07Presets;
        extraReactProps.commands = step07Commands;
        extraReactProps.showTopBar = true;
        extraReactProps.showStatusBar = true;
        extraReactProps.renderStatusBarRight = () => (
          <span>Last Action: {lastCmd}</span>
        );
      } else if (stepDirName === 'step08-preview-and-rename') {
        extraReactProps.onRenameView = (viewId, newTitle) => {
          setLastRenamed(`${viewId} -> ${newTitle}`);
        };
      } else if (stepDirName === 'step10-close-guard') {
        extraReactProps.onBeforeCloseView = handleBeforeCloseView;
      } else if (stepDirName === 'step11-custom-tab-and-menus') {
        extraReactProps.showGroupHeaderActions = true;
        extraReactProps.onDuplicateView = (sourceViewId) => {
          step11SeqRef.current += 1;
          const n = step11SeqRef.current;
          return {
            id: `${sourceViewId}-clone-${n}`,
            title: `Gateway Clone #${n}`,
            params: { status: 'healthy', latency: '9ms' },
          };
        };
        extraReactProps.renderTab = ({ viewSpec, defaultTab }) => {
          const status = viewSpec?.params?.status as string | undefined;
          const latency = viewSpec?.params?.latency as string | undefined;
          const dotColor =
            status === 'critical'
              ? 'var(--rd-color-danger, #fb7185)'
              : status === 'warning'
                ? 'var(--rd-color-warning, #fbbf24)'
                : 'var(--rd-color-success, #34d399)';
          return (
            <>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  flexShrink: 0,
                  background: dotColor,
                }}
              />
              {defaultTab}
              {latency && (
                <span
                  style={{
                    padding: '1px 6px',
                    borderRadius: 5,
                    border: '1px solid var(--rd-border)',
                    fontFamily: 'var(--rd-font-mono)',
                    fontSize: 11,
                  }}
                >
                  {latency}
                </span>
              )}
            </>
          );
        };
        extraReactProps.renderGroupHeaderActions = ({ group, controller }) => (
          <button
            type="button"
            className="rd-panel-btn"
            style={{ height: 24, padding: '0 8px', fontSize: 11 }}
            onClick={(e) => {
              e.stopPropagation();
              step11SeqRef.current += 1;
              const n = step11SeqRef.current;
              controller.openView(`service-node-${n}`, {
                templateId: 'api-gateway',
                targetGroupId: group.id,
                title: `Worker #${n}`,
                icon: 'Activity',
                params: { status: 'healthy', latency: '8ms' },
              });
            }}
          >
            + New Tab
          </button>
        );
        extraReactProps.getTabContextMenuItems = ({
          viewId,
          viewSpec,
          controller,
        }) => [
          {
            id: 'toggle-verified-tag',
            label: 'Toggle [VERIFIED] Tag',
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
        ];
      } else if (stepDirName === 'step17-themes-and-i18n') {
        extraReactProps.showTopBar = true;
        extraReactProps.showStatusBar = true;
        extraReactProps.customTheme = {
          accent: '#6366f1',
          islandRadius: '10px',
        };
        extraReactProps.localeStrings = {
          searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...',
        };
      }

      return (
        <RedDokia
          views={reactViewsSchema}
          layout={layoutSchema}
          {...staticProps}
          {...extraReactProps}
          {...props}
          onReady={(ctrl) => {
            controllerRef.current = ctrl;
            props.onReady?.(ctrl);
          }}
          onViewResize={(evt) => {
            if (stepDirName === 'step16-responsive-and-resize') {
              writeReactResizeStreamDom(evt.viewId, evt.width, evt.height);
            }
            props.onViewResize?.(evt);
          }}
        />
      );
    };

    const coreStage =
      framework === 'react' ? (
        renderReactCore()
      ) : (
        <div ref={hostRef} style={HOST_STAGE_STYLE} />
      );

    if (stepDirName === 'step08-preview-and-rename') {
      return (
        <div style={HOST_SHELL_COL_STYLE}>
          <div style={HOST_BAR_STYLE}>
            <span style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 12.5 }}>
              onRenameView: <strong>{lastRenamed}</strong>
            </span>
          </div>
          <div style={HOST_STAGE_STYLE}>{coreStage}</div>
        </div>
      );
    }

    if (stepDirName === 'step10-close-guard') {
      return (
        <div style={{ ...HOST_STAGE_STYLE, position: 'relative' }}>
          {coreStage}
          {pendingClose && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 999,
                background: 'var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  maxWidth: 400,
                  padding: 20,
                  borderRadius: 10,
                  background: 'var(--rd-panel-bg)',
                  border: '1px solid var(--rd-border)',
                  color: 'var(--rd-text-main)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <strong>
                  Unsaved Changes in &ldquo;{pendingClose.title}&rdquo;
                </strong>
                <p
                  style={{
                    margin: 0,
                    color: 'var(--rd-text-muted)',
                    fontSize: 14,
                  }}
                >
                  This tab has unsaved edits (<code>dirty: true</code>). Discard
                  changes and close?
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 10,
                  }}
                >
                  <button
                    type="button"
                    className="rd-panel-btn"
                    onClick={() => {
                      pendingClose.resolve(false);
                      setPendingClose(null);
                    }}
                  >
                    Cancel (Keep Open)
                  </button>
                  <button
                    type="button"
                    className="rd-panel-btn rd-panel-btn--primary"
                    onClick={() => {
                      pendingClose.resolve(true);
                      setPendingClose(null);
                    }}
                  >
                    Discard &amp; Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (stepDirName === 'step12-controller-and-dynamic-views') {
      return (
        <div style={HOST_SHELL_COL_STYLE}>
          <header style={HOST_BAR_STYLE}>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() => controllerRef.current?.focusAdjacentGroup('left')}
            >
              ← Focus Left
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() => controllerRef.current?.focusAdjacentGroup('right')}
            >
              Focus Right →
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() =>
                controllerRef.current?.splitActiveGroup('horizontal')
              }
            >
              Split Right
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() =>
                controllerRef.current?.moveActiveViewToAdjacentGroup('right')
              }
            >
              Move Tab ⇥
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() => controllerRef.current?.toggleMaximizeGroup()}
            >
              Zen Maximize
            </button>
            <button
              type="button"
              className="rd-panel-btn rd-panel-btn--primary"
              onClick={() => {
                const n = extSeq;
                setExtSeq(n + 1);
                controllerRef.current?.openView(`entity-ext-${n}`, {
                  templateId: 'entity-template',
                  targetGroupId: 'center',
                  title: `Entity #${n} (Toolbar)`,
                  params: { entityName: `TurretUnit_${n}`, hp: 100 + n * 50 },
                });
              }}
            >
              + Spawn Tab from Toolbar
            </button>
            <button
              type="button"
              className="rd-panel-btn"
              onClick={() => controllerRef.current?.resetLayout()}
            >
              Reset
            </button>
          </header>
          <div style={HOST_STAGE_STYLE}>{coreStage}</div>
        </div>
      );
    }

    if (
      stepDirName === 'step03-size-constraints' ||
      stepDirName === 'step16-responsive-and-resize'
    ) {
      return (
        <div style={HOST_SHELL_COL_STYLE}>
          <div style={HOST_BAR_STYLE}>
            <span style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 12.5 }}>
              Viewport Width:{' '}
              <strong>{simWidth === null ? '100%' : `${simWidth}px`}</strong>
            </span>
            <button
              type="button"
              className={
                simWidth === null
                  ? 'rd-panel-btn rd-panel-btn--primary'
                  : 'rd-panel-btn'
              }
              onClick={() => setSimWidth(null)}
            >
              100%
            </button>
            <button
              type="button"
              className={
                simWidth === 840
                  ? 'rd-panel-btn rd-panel-btn--primary'
                  : 'rd-panel-btn'
              }
              onClick={() => setSimWidth(840)}
            >
              840px (&lt;920px)
            </button>
            <button
              type="button"
              className={
                simWidth === 620
                  ? 'rd-panel-btn rd-panel-btn--primary'
                  : 'rd-panel-btn'
              }
              onClick={() => setSimWidth(620)}
            >
              620px (&lt;680px)
            </button>
          </div>
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: 'flex',
              justifyContent: 'center',
              overflow: 'auto',
            }}
          >
            <div
              style={{
                width: simWidth === null ? '100%' : simWidth,
                maxWidth: '100%',
                height: '100%',
                display: 'flex',
                borderLeft:
                  simWidth === null ? undefined : '1px dashed var(--rd-border)',
                borderRight:
                  simWidth === null ? undefined : '1px dashed var(--rd-border)',
              }}
            >
              {coreStage}
            </div>
          </div>
        </div>
      );
    }

    return coreStage;
  };

  return StepHost;
}
