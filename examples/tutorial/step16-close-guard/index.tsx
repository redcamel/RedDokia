import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
  type RedDokiaViewSchema,
} from 'reddokia/react';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema as step16ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step16TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step16CloseGuardProps extends Partial<RedDokiaProps> {
  framework?: Step16TargetFramework;
}

interface PendingCloseRequest {
  viewId: string;
  title: string;
  resolve: (allow: boolean) => void;
}

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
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

const MODAL_BACKDROP_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 999,
  background: 'var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
};

const MODAL_CARD_STYLE: React.CSSProperties = {
  width: '100%',
  maxWidth: 400,
  padding: 20,
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  boxShadow: 'var(--rd-shadow-modal)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const MODAL_TITLE_STYLE: React.CSSProperties = {
  fontSize: 17,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const MODAL_BODY_STYLE: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--rd-text-muted)',
  lineHeight: 1.6,
};

const MODAL_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 10,
};

const CANCEL_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const DISCARD_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

export function Step16CloseGuardExample({
  framework = 'react',
  ...props
}: Step16CloseGuardProps = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);

  const [pending, setPending] = useState<PendingCloseRequest | null>(null);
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

  const handleBeforeCloseView = async (
    viewId: string,
    viewSpec?: RedDokiaViewSchema
  ) => {
    if (propsRef.current.onBeforeCloseView) {
      const external = await propsRef.current.onBeforeCloseView(viewId, viewSpec);
      if (external === false) return false;
    }
    if (!viewSpec?.dirty) return true;
    return new Promise<boolean>(resolve => {
      setPending({
        viewId,
        title: viewSpec.title || viewId,
        resolve,
      });
    });
  };

  useEffect(() => {
    if (framework === 'react') return;
    const el = hostRef.current;
    if (!el) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const getBridgedOptions = () => ({
      defaultLayout: step16LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      ...propsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        propsRef.current.onReady?.(ctrl);
      },
      onBeforeCloseView: handleBeforeCloseView,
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step16ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step16ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step16ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step16ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step16ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step16ViewsSchema,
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

  const resolveModal = (allow: boolean) => {
    if (pending) {
      pending.resolve(allow);
      setPending(null);
    }
  };

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      {framework === 'react' ? (
        <RedDokia
          views={step16ReactViewsSchema}
          defaultLayout={step16LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...props}
          onBeforeCloseView={handleBeforeCloseView}
          onLayoutChange={state => {
            setThemeId(state.themeId);
            props.onLayoutChange?.(state);
          }}
        />
      ) : (
        <div ref={hostRef} style={HOST_STAGE_STYLE} />
      )}

      {pending && (
        <div style={MODAL_BACKDROP_STYLE}>
          <div style={MODAL_CARD_STYLE}>
            <div style={MODAL_TITLE_STYLE}>
              Unsaved Changes in &ldquo;{pending.title}&rdquo;
            </div>
            <div style={MODAL_BODY_STYLE}>
              Closing this tab will discard unsaved edits. Do you want to proceed?
            </div>
            <div style={MODAL_ACTIONS_STYLE}>
              <button
                type="button"
                onClick={() => resolveModal(false)}
                style={CANCEL_BTN_STYLE}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => resolveModal(true)}
                style={DISCARD_BTN_STYLE}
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

export default Step16CloseGuardExample;
