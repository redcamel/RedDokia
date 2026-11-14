import React, { useEffect, useRef } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step05LayoutSchema } from './layoutSchema';
import { step05ViewsSchema as step05ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step05TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step05CenterStageProps extends Partial<RedDokiaProps> {
  framework?: Step05TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

const EMPTY_STAGE_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 24,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 14,
  textAlign: 'center',
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
};

const EMPTY_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const EMPTY_TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const EMPTY_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  maxWidth: 420,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
};

const INLINE_CODE_STYLE: React.CSSProperties = {
  fontSize: 13,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
};

const EMPTY_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap',
  justifyContent: 'center',
};

const PRIMARY_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
};

const SECONDARY_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

const renderEmptyCenterDom = (
  emptyContainer: HTMLElement,
  controller: RedDokiaController
) => {
  emptyContainer.innerHTML = `
    <div style="height: 100%; padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center; background: var(--rd-editor-bg); color: var(--rd-text-main);">
      <span class="rd-panel-badge rd-panel-badge--teal rd-panel-pill">CENTER STAGE PROTECTED</span>
      <h3 class="rd-panel-title">No Open Documents</h3>
      <p class="rd-panel-body" style="max-width: 420px;">
        Even with zero tabs, <code class="rd-panel-inline-code">centerStage: true</code> preserves the workspace frame.
      </p>
      <div class="rd-panel-row" style="justify-content: center;">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-reopen>Reopen SceneGraph.tsx</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset All</button>
      </div>
    </div>
  `;
  emptyContainer
    .querySelector('[data-reopen]')!
    .addEventListener('click', () => {
      controller.openView('cs-doc-1', 'cs-main-stage');
    });
  emptyContainer
    .querySelector('[data-reset]')!
    .addEventListener('click', () => {
      controller.resetLayout();
    });
};

export function Step05CenterStageExample({
  framework = 'react',
  ...props
}: Step05CenterStageProps = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);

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
      defaultLayout: step05LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      renderEmptyCenter: renderEmptyCenterDom,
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
        propsRef.current.onViewResize?.(evt);
      },
    });

    if (framework === 'vue') {
      void Promise.all([
        import('vue'),
        import('reddokia/vue'),
        import('./frameworks/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step05ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step05ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('./frameworks/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step05ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step05ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step05ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step05ViewsSchema,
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
        views={step05ReactViewsSchema}
        defaultLayout={step05LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        renderEmptyCenter={({ controller }) => (
          <div style={EMPTY_STAGE_STYLE}>
            <span style={EMPTY_BADGE_STYLE}>CENTER STAGE PROTECTED</span>
            <h3 style={EMPTY_TITLE_STYLE}>No Open Documents</h3>
            <p style={EMPTY_BODY_STYLE}>
              Even with zero tabs,{' '}
              <code style={INLINE_CODE_STYLE}>centerStage: true</code> preserves
              the workspace frame.
            </p>
            <div style={EMPTY_ACTIONS_STYLE}>
              <button
                type="button"
                onClick={() => controller.openView('cs-doc-1', 'cs-main-stage')}
                style={PRIMARY_BTN_STYLE}
              >
                Reopen SceneGraph.tsx
              </button>
              <button
                type="button"
                onClick={() => controller.resetLayout()}
                style={SECONDARY_BTN_STYLE}
              >
                Reset All
              </button>
            </div>
          </div>
        )}
        {...props}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step05CenterStageExample;
