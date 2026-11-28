import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokiaIcons,
  RedDokia,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaProps,
  type RedDokiaViewSchema,
} from 'reddokia/react';
import ReactGlobalActions from '../../tutorial/group-header-actions/react/GlobalActions';
import VanillaGlobalActions from '../../tutorial/group-header-actions/vanilla/GlobalActions';
import { popoutFavicon as floatingStepPopoutFavicon } from '../../tutorial/floating-and-state-keepalive/layoutSchema';
import type { PlaygroundFramework } from '../components/CodeInspectorDrawer';

const layoutModules = import.meta.glob<Record<string, RedDokiaLayoutSchema | unknown>>(
  [
    '../../tutorial/**/layoutSchema.ts',
    '../../showcase/**/layoutSchema.ts',
  ],
  { eager: true }
);

const reactViewsModules = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  [
    '../../tutorial/*/react/viewsSchema.ts',
    '../../showcase/*/react/viewsSchema.ts',
  ],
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
    const lowerSuffix = suffix.toLowerCase();
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase().endsWith(lowerSuffix) && mod[keys[i]] !== undefined) {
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

export interface StandardStepStageHostProps extends Partial<RedDokiaProps> {
  framework?: PlaygroundFramework;
}

export function createStandardStepStageHost(
  stepRelPath: string,
  staticProps?: Partial<RedDokiaProps>
): React.FC<StandardStepStageHostProps> {
  const normalizedBase = stepRelPath.includes('/')
    ? stepRelPath
    : `tutorial/${stepRelPath}`;
  const stepDirName = normalizedBase.split('/').pop()!;
  const rootLayoutKey = `../../${normalizedBase}/layoutSchema.ts`;
  const reactViewsKey = `../../${normalizedBase}/react/viewsSchema.ts`;
  const vueViewsKey = `../../${normalizedBase}/vue/viewsSchema.ts`;
  const svelteViewsKey = `../../${normalizedBase}/svelte/viewsSchema.ts`;
  const vanillaViewsKey = `../../${normalizedBase}/vanilla/viewsSchema.ts`;

  const resolveLayoutSchema = (
    fw: PlaygroundFramework
  ): RedDokiaLayoutSchema => {
    const fwLayoutKey = `../../${normalizedBase}/${fw}/layoutSchema.ts`;
    return (
      (extractExport(layoutModules[fwLayoutKey], 'LayoutSchema') as
        | RedDokiaLayoutSchema
        | undefined) ??
      (extractExport(
        layoutModules[rootLayoutKey],
        'LayoutSchema'
      ) as RedDokiaLayoutSchema)
    );
  };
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
    const [pendingClose, setPendingClose] = useState<{
      viewId: string;
      title: string;
      resolve: (allow: boolean) => void;
    } | null>(null);
    const [nextItemIndex, setNextItemIndex] = useState(2);
    const [simWidth, setSimWidth] = useState<number | null>(null);
    const resizeEventsElRef = useRef<HTMLPreElement | null>(null);

    const handleBeforeCloseView = async (
      viewId: string,
      viewSchema?: RedDokiaViewSchema
    ) => {
      if (!viewSchema?.dirty) return true;
      return new Promise<boolean>((resolve) => {
        setPendingClose({
          viewId,
          title: viewSchema.title || viewId,
          resolve,
        });
      });
    };

    const getStepSpecificDomOptions = (): Record<string, unknown> => {
      if (stepDirName === 'close-guard') {
        return {
          onBeforeCloseView: handleBeforeCloseView,
        };
      }
      if (stepDirName === 'group-header-actions') {
        return {
          groupActions: VanillaGlobalActions,
        };
      }
      if (stepDirName === 'floating-and-state-keepalive') {
        return {
          popoutFavicon: floatingStepPopoutFavicon,
        };
      }
      if (stepDirName === 'tab-context-menus') {
        return {
          tabContextMenu: ({
            viewId,
            viewSchema,
            controller,
          }: {
            viewId: string;
            viewSchema?: RedDokiaViewSchema;
            controller: RedDokiaController;
          }) => {
            const currentTitle = viewSchema?.title || viewId;
            const baseTitle =
              (viewSchema?.params?.baseTitle as string) || currentTitle;
            const baseIcon =
              (viewSchema?.params?.baseIcon as string) || RedDokiaIcons.Activity;
            const isVerified = currentTitle.startsWith('[VERIFIED] ');
            const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
            const isModified = isVerified || isHighlighted;

            return [
              {
                id: 'toggle-verified-tag',
                label: isVerified
                  ? 'Remove [VERIFIED] Tag'
                  : 'Add [VERIFIED] Tag',
                icon: RedDokiaIcons.CheckCircle2,
                dividerBefore: true,
                action: () => {
                  const nextTitle = isVerified
                    ? currentTitle.replace('[VERIFIED] ', '')
                    : `[VERIFIED] ${currentTitle}`;
                  controller.updateView(viewId, {
                    title: nextTitle,
                    params: {
                      ...viewSchema?.params,
                      lastAction: isVerified
                        ? 'Removed [VERIFIED] tag'
                        : 'Added [VERIFIED] tag',
                    },
                  });
                },
              },
              {
                id: 'highlight-tab-icon',
                label: isHighlighted
                  ? 'Restore Default Icon'
                  : 'Highlight Tab Icon',
                icon: RedDokiaIcons.Sparkles,
                action: () => {
                  controller.updateView(viewId, {
                    icon: isHighlighted ? baseIcon : RedDokiaIcons.Sparkles,
                    params: {
                      ...viewSchema?.params,
                      lastAction: isHighlighted
                        ? 'Restored default tab icon'
                        : 'Highlighted tab icon (Sparkles)',
                    },
                  });
                },
              },
              {
                id: 'reset-tab-metadata',
                label: 'Reset Tab Metadata',
                icon: RedDokiaIcons.RotateCcw,
                disabled: !isModified,
                action: () => {
                  controller.updateView(viewId, {
                    title: baseTitle,
                    icon: baseIcon,
                    params: {
                      ...viewSchema?.params,
                      lastAction: 'Reset tab title & icon to defaults',
                    },
                  });
                },
              },
            ];
          },
        };
      }
      if (stepDirName === 'themes-and-tokens') {
        return {
          themeTokens: {
            islandRadius: '10px',
          },
          themes: {
            dark: { accent: '#818cf8' },
            light: { accent: '#4f46e5' },
            ocean: {
              base: 'dark' as const,
              islandRadius: '16px',
              shellBg: '#07131f',
              panelBg: '#0c1f33',
              contentsBg: '#0a1929',
              groupHeaderBg: '#102840',
              accent: '#38bdf8',
              border: '#1e3a5f',
            },
            warmPaper: {
              base: 'light' as const,
              islandRadius: '6px',
              shellBg: '#f5efe6',
              panelBg: '#fbf8f3',
              contentsBg: '#fffdf9',
              groupHeaderBg: '#efe7da',
              accent: '#b45309',
              border: '#dfd3c3',
            },
          },
        };
      }
      if (stepDirName === 'i18n-and-locale') {
        return {
          locale: 'ko' as const,
          localeStrings: {
            ko: { closeTabTooltip: '탭 닫기 (Custom)' },
            en: { closeTabTooltip: 'Close Tab (Custom)' },
            ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
          },
        };
      }
      if (stepDirName === 'native-file-drop') {
        return {
          onExternalNativeDrop: ({
            files,
            dataTransfer,
          }: {
            files: File[];
            dataTransfer: DataTransfer | null;
          }) => {
            const n = Date.now() % 10000;
            if (files.length > 0) {
              return files.map((file, idx) => ({
                viewId: `native-file-${n}-${idx}`,
                templateId: 'dropped-file',
                title: file.name,
                params: {
                  source: 'OS File Drop',
                  mimeType: file.type || 'application/octet-stream',
                  fileName: file.name,
                  sizeKb: Math.max(1, Math.round(file.size / 1024)),
                },
              }));
            }
            const fileName =
              dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
            return {
              viewId: `native-asset-${n}`,
              templateId: 'dropped-file',
              title: `${fileName} #${n}`,
              params: {
                source: 'HTML5 Drag & Drop',
                mimeType: 'model/gltf-binary',
                fileName,
              },
            };
          },
        };
      }
      return {};
    };

    useEffect(() => {
      if (framework === 'react') return;
      const el = hostRef.current;
      if (!el) return;

      let cancelled = false;
      let cleanup: (() => void) | undefined;

      const getBridgedOptions = () => ({
        layout: resolveLayoutSchema(framework),
        ...staticProps,
        ...propsRef.current,
        ...getStepSpecificDomOptions(),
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
          events: Parameters<NonNullable<RedDokiaProps['onViewResize']>>[0]
        ) => {
          if (resizeEventsElRef.current) {
            resizeEventsElRef.current.textContent = `{\n${Object.entries(events)
              .map(
                ([vid, evt]) =>
                  `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)}, element: ${evt.element ? `<${evt.element.tagName.toLowerCase()}.${evt.element.className}>` : 'null'} }`
              )
              .join(',\n')}\n}`;
          }
          propsRef.current.onViewResize?.(events);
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

      if (stepDirName === 'close-guard') {
        extraReactProps.onBeforeCloseView = handleBeforeCloseView;
      } else if (stepDirName === 'group-header-actions') {
        extraReactProps.groupActions = ReactGlobalActions;
      } else if (stepDirName === 'tab-context-menus') {
        extraReactProps.tabContextMenu = ({
          viewId,
          viewSchema,
          controller,
        }) => {
          const currentTitle = viewSchema?.title || viewId;
          const baseTitle =
            (viewSchema?.params?.baseTitle as string) || currentTitle;
          const baseIcon =
            (viewSchema?.params?.baseIcon as string) || RedDokiaIcons.Activity;
          const isVerified = currentTitle.startsWith('[VERIFIED] ');
          const isHighlighted = viewSchema?.icon === RedDokiaIcons.Sparkles;
          const isModified = isVerified || isHighlighted;

          return [
            {
              id: 'toggle-verified-tag',
              label: isVerified
                ? 'Remove [VERIFIED] Tag'
                : 'Add [VERIFIED] Tag',
              icon: RedDokiaIcons.CheckCircle2,
              dividerBefore: true,
              action: () => {
                const nextTitle = isVerified
                  ? currentTitle.replace('[VERIFIED] ', '')
                  : `[VERIFIED] ${currentTitle}`;
                controller.updateView(viewId, {
                  title: nextTitle,
                  params: {
                    ...viewSchema?.params,
                    lastAction: isVerified
                      ? 'Removed [VERIFIED] tag'
                      : 'Added [VERIFIED] tag',
                  },
                });
              },
            },
            {
              id: 'highlight-tab-icon',
              label: isHighlighted
                ? 'Restore Default Icon'
                : 'Highlight Tab Icon',
              icon: RedDokiaIcons.Sparkles,
              action: () => {
                controller.updateView(viewId, {
                  icon: isHighlighted ? baseIcon : RedDokiaIcons.Sparkles,
                  params: {
                    ...viewSchema?.params,
                    lastAction: isHighlighted
                      ? 'Restored default tab icon'
                      : 'Highlighted tab icon (Sparkles)',
                  },
                });
              },
            },
            {
              id: 'reset-tab-metadata',
              label: 'Reset Tab Metadata',
              icon: RedDokiaIcons.RotateCcw,
              disabled: !isModified,
              action: () => {
                controller.updateView(viewId, {
                  title: baseTitle,
                  icon: baseIcon,
                  params: {
                    ...viewSchema?.params,
                    lastAction: 'Reset tab title & icon to defaults',
                  },
                });
              },
            },
          ];
        };
      } else if (stepDirName === 'themes-and-tokens') {
        extraReactProps.themeTokens = {
          islandRadius: '10px',
        };
        extraReactProps.themes = {
          dark: { accent: '#818cf8' },
          light: { accent: '#4f46e5' },
          ocean: {
            base: 'dark',
            islandRadius: '16px',
            shellBg: '#07131f',
            panelBg: '#0c1f33',
            contentsBg: '#0a1929',
            groupHeaderBg: '#102840',
            accent: '#38bdf8',
            border: '#1e3a5f',
          },
          warmPaper: {
            base: 'light',
            islandRadius: '6px',
            shellBg: '#f5efe6',
            panelBg: '#fbf8f3',
            contentsBg: '#fffdf9',
            groupHeaderBg: '#efe7da',
            accent: '#b45309',
            border: '#dfd3c3',
          },
        };
      } else if (stepDirName === 'floating-and-state-keepalive') {
        extraReactProps.popoutFavicon = floatingStepPopoutFavicon;
      } else if (stepDirName === 'i18n-and-locale') {
        extraReactProps.locale = 'ko';
        extraReactProps.localeStrings = {
          ko: { closeTabTooltip: '탭 닫기 (Custom)' },
          en: { closeTabTooltip: 'Close Tab (Custom)' },
          ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
        };
      } else if (stepDirName === 'native-file-drop') {
        extraReactProps.onExternalNativeDrop = ({ files, dataTransfer }) => {
          const n = Date.now() % 10000;
          if (files.length > 0) {
            return files.map((file, idx) => ({
              viewId: `native-file-${n}-${idx}`,
              templateId: 'dropped-file',
              title: file.name,
              params: {
                source: 'OS File Drop',
                mimeType: file.type || 'application/octet-stream',
                fileName: file.name,
                sizeKb: Math.max(1, Math.round(file.size / 1024)),
              },
            }));
          }
          const fileName =
            dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
          return {
            viewId: `native-asset-${n}`,
            templateId: 'dropped-file',
            title: `${fileName} #${n}`,
            params: {
              source: 'HTML5 Drag & Drop',
              mimeType: 'model/gltf-binary',
              fileName,
            },
          };
        };
      }

      return (
        <RedDokia
          views={reactViewsSchema}
          layout={resolveLayoutSchema('react')}
          {...staticProps}
          {...props}
          {...extraReactProps}
          onReady={(ctrl) => {
            controllerRef.current = ctrl;
            props.onReady?.(ctrl);
          }}
          onViewResize={(events) => {
            if (resizeEventsElRef.current) {
              resizeEventsElRef.current.textContent = `{\n${Object.entries(events)
                .map(
                  ([vid, evt]) =>
                    `  "${vid}": { viewId: "${evt.viewId}", groupId: "${evt.groupId}", left: ${Math.round(evt.left)}, top: ${Math.round(evt.top)}, width: ${Math.round(evt.width)}, height: ${Math.round(evt.height)}, element: ${evt.element ? `<${evt.element.tagName.toLowerCase()}.${evt.element.className}>` : 'null'} }`
                )
                .join(',\n')}\n}`;
            }
            props.onViewResize?.(events);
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

    if (stepDirName === 'close-guard') {
      return (
        <div style={{ ...HOST_STAGE_STYLE, position: 'relative' }}>
          {coreStage}
          {pendingClose && (
            <div
              className="pg-stage-host-modal"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 999,
                background: 'rgba(10, 14, 24, 0.65)',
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
                  background: '#161b26',
                  border: '1px solid #2b3245',
                  color: '#e6e9f0',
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
                    color: '#9ba6bc',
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
                    onClick={() => {
                      pendingClose.resolve(false);
                      setPendingClose(null);
                    }}
                  >
                    Cancel (Keep Open)
                  </button>
                  <button
                    type="button"
                    className="pg-btn-primary"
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

    if (stepDirName === 'controller-and-dynamic-views') {
      return (
        <div className="pg-stage-host-shell">
          <header className="pg-stage-host-bar">
            <span className="pg-stage-host-label">
              <span className="pg-stage-host-dot" aria-hidden="true" />
              External Host
            </span>
            <span className="pg-stage-host-divider" aria-hidden="true" />
            <button
              type="button"
              className="pg-btn-primary"
              onClick={() => {
                const itemIndex = nextItemIndex;
                setNextItemIndex(itemIndex + 1);
                controllerRef.current?.openView(`entity-ext-${itemIndex}`, {
                  templateId: 'entity-template',
                  targetGroupId: 'contents',
                  title: `Entity Detail #${itemIndex}`,
                  params: {
                    entityName: `TurretUnit_${itemIndex}`,
                    hp: 100 + itemIndex * 50,
                  },
                });
              }}
            >
              + Spawn Tab
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.toggleEdgeBar('left')}
            >
              Toggle Sidebar
            </button>
            <button
              type="button"
              onClick={() => controllerRef.current?.resetLayout()}
            >
              Reset
            </button>
          </header>
          <div className="pg-stage-host-canvas">{coreStage}</div>
        </div>
      );
    }

    if (stepDirName === 'external-drag-and-drop') {
      return (
        <div className="pg-stage-host-shell">
          <header className="pg-stage-host-bar">
            <span className="pg-stage-host-label">
              <span className="pg-stage-host-dot" aria-hidden="true" />
              External Palette
            </span>
            <span className="pg-stage-host-divider" aria-hidden="true" />
            <div className="pg-drag-api-group">
              <code className="pg-drag-api-name">startExternalDrag</code>
              <div
                role="button"
                tabIndex={0}
                className="pg-drag-chip"
                data-testid="external-drag-widget-chip"
                title="Pointer drag with RedDokia docking ghost & zone guides"
                onPointerDown={(e) => {
                  const itemIndex = nextItemIndex;
                  setNextItemIndex(itemIndex + 1);
                  controllerRef.current?.startExternalDrag(e, {
                    viewId: `widget-drag-${itemIndex}`,
                    templateId: 'dropped-widget',
                    title: `Chart Widget #${itemIndex}`,
                    params: {
                      source: 'startExternalDrag',
                      kind: 'Chart',
                      label: `AnalyticsChart_${itemIndex}`,
                    },
                  });
                }}
              >
                <span className="pg-drag-chip-grip" aria-hidden="true">
                  ⋮⋮
                </span>
                <span>Chart Widget</span>
                <span className="pg-drag-chip-hint">drag ↓</span>
              </div>
            </div>
          </header>
          <div className="pg-stage-host-canvas">{coreStage}</div>
        </div>
      );
    }

    if (stepDirName === 'native-file-drop') {
      return (
        <div className="pg-stage-host-shell">
          <header className="pg-stage-host-bar">
            <span className="pg-stage-host-label">
              <span className="pg-stage-host-dot" aria-hidden="true" />
              Native File Drop
            </span>
            <span className="pg-stage-host-divider" aria-hidden="true" />
            <div className="pg-drag-api-group">
              <code className="pg-drag-api-name">onExternalNativeDrop</code>
              <div
                draggable
                className="pg-drag-chip pg-drag-chip--native"
                data-testid="native-drag-file-chip"
                title="Browser HTML5 drag or real OS file drop"
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', 'Asset_Scene.glb');
                }}
              >
                <span>📄 Asset_Scene.glb</span>
                <span className="pg-drag-chip-hint">HTML5 ↓</span>
              </div>
            </div>
            <span className="pg-stage-host-meta">
              or drop any <strong>OS file</strong> ↓
            </span>
          </header>
          <div className="pg-stage-host-canvas">{coreStage}</div>
        </div>
      );
    }

    if (stepDirName === 'view-resize-and-geometry') {
      return (
        <div className="pg-stage-host-shell">
          <header
            className="pg-stage-host-bar"
            style={{
              flexDirection: 'column',
              alignItems: 'stretch',
              gap: 8,
              padding: '10px 14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="pg-stage-host-label">
                <span className="pg-stage-host-dot" aria-hidden="true" />
                External Host
              </span>
              <span className="pg-stage-host-divider" aria-hidden="true" />
              <span style={{ color: '#94a3b8', fontSize: 14 }}>
                <code>onViewResize(events)</code> — 1-frame batched payload delivered outside RedDokia
              </span>
            </div>
            <pre
              ref={resizeEventsElRef}
              style={{
                margin: 0,
                padding: '8px 12px',
                borderRadius: 6,
                background: 'rgba(9, 12, 18, 0.78)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                color: '#e2e8f0',
                fontFamily: 'var(--rd-font-mono, monospace)',
                fontSize: 13,
                lineHeight: 1.5,
                whiteSpace: 'pre',
                overflowX: 'auto',
              }}
            >
              Drag the center sash to inspect the batched onViewResize payload
            </pre>
          </header>
          <div className="pg-stage-host-canvas">{coreStage}</div>
        </div>
      );
    }

    if (stepDirName === 'size-constraints') {
      return (
        <div className="pg-stage-host-shell">
          <div className="pg-stage-host-bar">
            <span className="pg-stage-host-label">
              <span
                className="pg-stage-host-dot pg-stage-host-dot--simulator"
                aria-hidden="true"
              />
              Viewport Simulator
            </span>
            <span className="pg-stage-host-divider" aria-hidden="true" />
            <div className="pg-segmented" role="group" aria-label="Viewport width presets">
              <button
                type="button"
                className={simWidth === null ? 'is-active' : undefined}
                onClick={() => setSimWidth(null)}
              >
                100%
              </button>
              <button
                type="button"
                className={simWidth === 840 ? 'is-active' : undefined}
                onClick={() => setSimWidth(840)}
              >
                840px
              </button>
              <button
                type="button"
                className={simWidth === 620 ? 'is-active' : undefined}
                onClick={() => setSimWidth(620)}
              >
                620px
              </button>
            </div>
            <span className="pg-stage-host-meta">
              Container:{' '}
              <strong>{simWidth === null ? 'Full (100%)' : `${simWidth}px`}</strong>
            </span>
          </div>
          <div className="pg-stage-host-sim-viewport">
            <div
              className="pg-stage-host-sim-frame"
              style={{ width: simWidth === null ? '100%' : simWidth }}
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
