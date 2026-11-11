import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step13LayoutSchema } from './layoutSchema';
import { step13ViewsSchema as step13ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step13TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step13InlineRenameProps extends Partial<RedDokiaProps> {
  framework?: Step13TargetFramework;
}

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
};

const HOST_BAR_STYLE: React.CSSProperties = {
  minHeight: 40,
  padding: '6px 16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  flexWrap: 'wrap',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  flexShrink: 0,
};

const HOST_LABEL_STYLE: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 12.5,
  fontWeight: 600,
};

const HOST_VALUE_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  fontSize: 13,
  fontWeight: 600,
};

const STAGE_WRAP_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
  display: 'flex',
};

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

export function Step13InlineRenameExample({
  framework = 'react',
  ...props
}: Step13InlineRenameProps = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);

  const [lastRenamed, setLastRenamed] = useState<string>(
    'None yet — double-click a shader tab or press F2'
  );
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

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
      defaultLayout: step13LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      ...propsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        propsRef.current.onReady?.(ctrl);
      },
      onRenameView: (viewId: string, newTitle: string) => {
        setLastRenamed(`${viewId} -> ${newTitle}`);
        propsRef.current.onRenameView?.(viewId, newTitle);
      },
      onLayoutChange: (
        state: Parameters<NonNullable<RedDokiaProps['onLayoutChange']>>[0]
      ) => {
        setThemeId(state.themeId);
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step13ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step13ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step13ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step13ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step13ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step13ViewsSchema,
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

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={HOST_BAR_STYLE}>
        <span style={HOST_LABEL_STYLE}>onRenameView payload:</span>
        <span style={HOST_VALUE_STYLE}>{lastRenamed}</span>
      </div>
      <div style={STAGE_WRAP_STYLE}>
        {framework === 'react' ? (
          <RedDokia
            views={step13ReactViewsSchema}
            defaultLayout={step13LayoutSchema}
            showTopBar={false}
            showStatusBar={false}
            showEdgeBars={false}
            {...props}
            onRenameView={(viewId, newTitle) => {
              setLastRenamed(`${viewId} -> ${newTitle}`);
              props.onRenameView?.(viewId, newTitle);
            }}
            onLayoutChange={state => {
              setThemeId(state.themeId);
              props.onLayoutChange?.(state);
            }}
          />
        ) : (
          <div ref={hostRef} style={HOST_STAGE_STYLE} />
        )}
      </div>
    </div>
  );
}

export default Step13InlineRenameExample;
