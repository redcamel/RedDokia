import React, { useEffect, useRef } from 'react';
import type { RedDokiaOptions } from 'reddokia';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step18LayoutSchema } from './layoutSchema';
import { step18ViewsSchema as step18ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step18TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step18CustomTabProps extends Partial<RedDokiaProps> {
  framework?: Step18TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

const DOT_BASE_STYLE: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
};

const DOT_CRITICAL_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-danger, #fb7185)',
};

const DOT_WARNING_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-warning, #fbbf24)',
};

const DOT_SUCCESS_STYLE: React.CSSProperties = {
  ...DOT_BASE_STYLE,
  background: 'var(--rd-color-success, #34d399)',
};

const LATENCY_BADGE_STYLE: React.CSSProperties = {
  padding: '1px 6px',
  borderRadius: 5,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 12,
  fontWeight: 600,
  lineHeight: 1.3,
};

const ACTIVE_BAR_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: 8,
  right: 8,
  bottom: 0,
  height: 2,
  borderRadius: 2,
  background: 'linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal))',
  pointerEvents: 'none',
};

function getStatusDotStyle(status?: string): React.CSSProperties {
  if (status === 'critical') return DOT_CRITICAL_STYLE;
  if (status === 'warning') return DOT_WARNING_STYLE;
  return DOT_SUCCESS_STYLE;
}

const bridgedMountTab: NonNullable<RedDokiaOptions['mountTab']> = (
  tabEl,
  { viewId, viewSpec, isActive, close }
) => {
  const status = String(viewSpec?.params?.status ?? 'healthy');
  const latency = String(viewSpec?.params?.latency ?? '');
  const dotColor =
    status === 'critical'
      ? 'var(--rd-color-danger, #fb7185)'
      : status === 'warning'
        ? 'var(--rd-color-warning, #fbbf24)'
        : 'var(--rd-color-success, #34d399)';

  tabEl.innerHTML = `
    <span style="width:8px;height:8px;border-radius:50%;flex-shrink:0;background:${dotColor};"></span>
    <span class="rd-tab-title rd-tab__title">${viewSpec?.title ?? viewId}</span>
    ${latency ? `<span style="padding:1px 6px;border-radius:5px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-muted);font-family:var(--rd-font-mono);font-variant-numeric:tabular-nums;font-size:12px;font-weight:600;line-height:1.3;">${latency}</span>` : ''}
    <button type="button" class="rd-tab-close rd-tab__btn rd-tab__btn--close" data-close>×</button>
    ${isActive ? '<span style="position:absolute;left:8px;right:8px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal));pointer-events:none;"></span>' : ''}
  `;
  tabEl.querySelector('[data-close]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    close();
  });
};

export function Step18CustomTabExample({
  framework = 'react',
  ...props
}: Step18CustomTabProps = {}) {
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
      defaultLayout: step18LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      mountTab: bridgedMountTab,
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step18ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step18ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step18ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step18ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step18ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step18ViewsSchema,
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
        views={step18ReactViewsSchema}
        defaultLayout={step18LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        renderTab={({ viewSpec, isActive, defaultTab }) => {
          const status = viewSpec?.params?.status as string | undefined;
          const latency = viewSpec?.params?.latency as string | undefined;

          return (
            <>
              <span style={getStatusDotStyle(status)} />
              {defaultTab}
              {latency && <span style={LATENCY_BADGE_STYLE}>{latency}</span>}
              {isActive && <span style={ACTIVE_BAR_STYLE} />}
            </>
          );
        }}
        {...props}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step18CustomTabExample;
