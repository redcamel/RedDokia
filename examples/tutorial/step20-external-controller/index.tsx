import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step20LayoutSchema } from './layoutSchema';
import { step20ViewsSchema as step20ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step20TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step20ExternalControllerProps extends Partial<RedDokiaProps> {
  framework?: Step20TargetFramework;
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
  padding: '4px 14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: 8,
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  flexShrink: 0,
};

const HOST_CONTROLS_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  flexWrap: 'wrap',
};

const HOST_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 24,
  boxSizing: 'border-box',
  padding: '3px 9px',
  borderRadius: 999,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  fontWeight: 700,
  marginRight: 2,
};

const TOOLBAR_BTN_STYLE: React.CSSProperties = {
  minHeight: 28,
  padding: '4px 10px',
  borderRadius: 7,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 12.5,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
};

const ZEN_ACTIVE_BTN_STYLE: React.CSSProperties = {
  ...TOOLBAR_BTN_STYLE,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
};

const READOUT_STYLE: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-muted)',
};

const READOUT_VALUE_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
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

export function Step20ExternalControllerExample({
  framework = 'react',
  ...props
}: Step20ExternalControllerProps = {}) {
  const [controller, setController] = useState<RedDokiaController | null>(null);
  const [activeGroupId, setActiveGroupId] = useState<string>('ext-center');
  const [isZen, setIsZen] = useState<boolean>(false);
  const [themeId, setThemeId] = useState<string>(
    props.defaultThemeId ?? 'dark'
  );

  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);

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
      defaultLayout: step20LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      ...propsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        setController(ctrl);
        propsRef.current.onReady?.(ctrl);
      },
      onLayoutChange: (
        state: Parameters<NonNullable<RedDokiaProps['onLayoutChange']>>[0]
      ) => {
        setActiveGroupId(state.activeGroupId);
        setIsZen(Boolean(state.maximizedGroupId));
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step20ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step20ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step20ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step20ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step20ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step20ViewsSchema,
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
        <div style={HOST_CONTROLS_STYLE}>
          <span style={HOST_BADGE_STYLE}>HOST APP BAR</span>
          <button
            type="button"
            onClick={() => controller?.focusAdjacentGroup('left')}
            style={TOOLBAR_BTN_STYLE}
          >
            ← Focus Left
          </button>
          <button
            type="button"
            onClick={() => controller?.focusAdjacentGroup('right')}
            style={TOOLBAR_BTN_STYLE}
          >
            Focus Right →
          </button>
          <button
            type="button"
            onClick={() => controller?.moveActiveViewToAdjacentGroup('right')}
            style={TOOLBAR_BTN_STYLE}
          >
            Move Tab Right ⇥
          </button>
          <button
            type="button"
            onClick={() => controller?.toggleMaximizeGroup()}
            style={isZen ? ZEN_ACTIVE_BTN_STYLE : TOOLBAR_BTN_STYLE}
          >
            {isZen ? 'Exit Zen Mode' : 'Zen Mode'}
          </button>
          <button
            type="button"
            onClick={() => controller?.resetLayout()}
            style={TOOLBAR_BTN_STYLE}
          >
            Reset
          </button>
        </div>
        <span style={READOUT_STYLE}>
          activeGroup: <span style={READOUT_VALUE_STYLE}>{activeGroupId}</span>
        </span>
      </div>

      <div style={STAGE_WRAP_STYLE}>
        {framework === 'react' ? (
          <RedDokia
            views={step20ReactViewsSchema}
            defaultLayout={step20LayoutSchema}
            showTopBar={false}
            showStatusBar={false}
            showEdgeBars={false}
            {...props}
            onReady={(ctrl) => {
              setController(ctrl);
              props.onReady?.(ctrl);
            }}
            onLayoutChange={(state) => {
              setActiveGroupId(state.activeGroupId);
              setIsZen(Boolean(state.maximizedGroupId));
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

export default Step20ExternalControllerExample;
