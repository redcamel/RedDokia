import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step28LayoutSchema } from '../../tutorial/step28-responsive-collapse/layoutSchema';
import { step28ViewsSchema as step28ReactViewsSchema } from '../../tutorial/step28-responsive-collapse/react/viewsSchema';

export type Step28TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step28ResponsiveCollapseProps extends Partial<RedDokiaProps> {
  framework?: Step28TargetFramework;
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

const RANGE_INPUT_STYLE: React.CSSProperties = {
  width: 140,
  cursor: 'pointer',
  accentColor: 'var(--rd-accent-teal)',
};

const READOUT_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12.5,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
};

const VIEWPORT_SCROLL_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
  overflow: 'auto',
  display: 'flex',
  justifyContent: 'center',
};

const STAGE_FULL_STYLE: React.CSSProperties = {
  width: '100%',
  maxWidth: '100%',
  height: '100%',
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

export function Step28ResponsiveCollapseExample({
  framework = 'react',
  ...props
}: Step28ResponsiveCollapseProps = {}) {
  const [simWidth, setSimWidth] = useState<number | null>(null);
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');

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
      layout: step28LayoutSchema,
      showEdgeBars: true,
      responsiveCollapse: true,
      ...propsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        propsRef.current.onReady?.(ctrl);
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
        import('../../tutorial/step28-responsive-collapse/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step28ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step28ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('../../tutorial/step28-responsive-collapse/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step28ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step28ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('../../tutorial/step28-responsive-collapse/vanilla/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaVanilla }, { step28ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaVanilla(el, {
          views: step28ViewsSchema,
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

  const stageStyle = useMemo<React.CSSProperties>(() => {
    if (simWidth === null) return STAGE_FULL_STYLE;
    return {
      width: simWidth,
      maxWidth: '100%',
      height: '100%',
      display: 'flex',
      borderLeft: '1px dashed var(--rd-border)',
      borderRight: '1px dashed var(--rd-border)',
    };
  }, [simWidth]);

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={HOST_BAR_STYLE}>
        <button
          type="button"
          style={simWidth === null ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSimWidth(null)}
        >
          Full 100%
        </button>
        <button
          type="button"
          style={simWidth === 840 ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSimWidth(840)}
        >
          840px (&lt;920 Hide Right)
        </button>
        <button
          type="button"
          style={simWidth === 620 ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSimWidth(620)}
        >
          620px (&lt;680 Hide Left+Right)
        </button>
        <input
          type="range"
          min={520}
          max={1200}
          value={simWidth ?? 1040}
          onChange={e => setSimWidth(Number(e.target.value))}
          style={RANGE_INPUT_STYLE}
        />
        <span style={READOUT_BADGE_STYLE}>
          {simWidth === null ? '100%' : `${simWidth}px`}
        </span>
      </div>
      <div style={VIEWPORT_SCROLL_STYLE}>
        <div style={stageStyle}>
          {framework === 'react' ? (
            <RedDokia
              views={step28ReactViewsSchema}
              layout={step28LayoutSchema}
              showEdgeBars={true}
              responsiveCollapse
              {...props}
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
    </div>
  );
}

export default Step28ResponsiveCollapseExample;
