import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step25LayoutSchema } from './layoutSchema';
import { step25ViewsSchema as step25ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step25TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step25AutoPersistenceProps extends Partial<RedDokiaProps> {
  framework?: Step25TargetFramework;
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
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '6px 14px',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  flexWrap: 'wrap',
  flexShrink: 0,
};

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
};

const CHIP_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
};

const CHIP_BTN_ACTIVE_STYLE: React.CSSProperties = {
  ...CHIP_BTN_STYLE,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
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

export function Step25AutoPersistenceExample({
  framework = 'react',
  ...props
}: Step25AutoPersistenceProps = {}) {
  const [schemaVer, setSchemaVer] = useState<'v1' | 'v2'>('v1');
  const [mountSeq, setMountSeq] = useState(1);
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');
  const { storageKey, storageVersion, ...restProps } = props;

  const hostRef = useRef<HTMLDivElement | null>(null);
  const restPropsRef = useRef(restProps);
  restPropsRef.current = restProps;
  const controllerRef = useRef<RedDokiaController | null>(null);

  const resolvedStorageKey = storageKey ?? 'reddokia-tutorial-step25';
  const resolvedStorageVersion = storageVersion ?? schemaVer;

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  useEffect(() => {
    if (framework === 'react') return;
    if (restProps.locale && controllerRef.current) {
      controllerRef.current.setLocale(restProps.locale);
    }
  }, [framework, restProps.locale]);

  useEffect(() => {
    if (framework === 'react') return;
    const el = hostRef.current;
    if (!el) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const getBridgedOptions = () => ({
      defaultLayout: step25LayoutSchema,
      storageKey: resolvedStorageKey,
      storageVersion: resolvedStorageVersion,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      ...restPropsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        restPropsRef.current.onReady?.(ctrl);
      },
      onLayoutChange: (
        state: Parameters<NonNullable<RedDokiaProps['onLayoutChange']>>[0]
      ) => {
        setThemeId(state.themeId);
        restPropsRef.current.onLayoutChange?.(state);
      },
      onViewResize: (
        evt: Parameters<NonNullable<RedDokiaProps['onViewResize']>>[0]
      ) => {
        restPropsRef.current.onViewResize?.(evt);
      },
    });

    if (framework === 'vue') {
      void Promise.all([
        import('vue'),
        import('reddokia/vue'),
        import('./frameworks/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step25ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step25ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step25ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step25ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step25ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step25ViewsSchema,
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
  }, [framework, resolvedStorageKey, resolvedStorageVersion, mountSeq]);

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={HOST_BAR_STYLE}>
        <strong style={LABEL_STYLE}>storageVersion:</strong>
        <button
          type="button"
          style={schemaVer === 'v1' ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSchemaVer('v1')}
        >
          v1
        </button>
        <button
          type="button"
          style={schemaVer === 'v2' ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSchemaVer('v2')}
        >
          v2
        </button>
        <button
          type="button"
          style={CHIP_BTN_STYLE}
          onClick={() => setMountSeq(s => s + 1)}
        >
          Remount (Simulate Page Reload #{mountSeq})
        </button>
      </div>
      <div style={STAGE_WRAP_STYLE}>
        {framework === 'react' ? (
          <RedDokia
            key={`${schemaVer}-${mountSeq}`}
            views={step25ReactViewsSchema}
            defaultLayout={step25LayoutSchema}
            storageKey={resolvedStorageKey}
            storageVersion={resolvedStorageVersion}
            showTopBar={false}
            showStatusBar={false}
            showEdgeBars={false}
            {...restProps}
            onLayoutChange={state => {
              setThemeId(state.themeId);
              restProps.onLayoutChange?.(state);
            }}
          />
        ) : (
          <div ref={hostRef} style={HOST_STAGE_STYLE} />
        )}
      </div>
    </div>
  );
}

export default Step25AutoPersistenceExample;
