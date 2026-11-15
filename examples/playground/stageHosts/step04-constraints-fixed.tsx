import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step04LayoutSchema } from '../../tutorial/step04-constraints-fixed/layoutSchema';
import { step04ViewsSchema as step04ReactViewsSchema } from '../../tutorial/step04-constraints-fixed/react/viewsSchema';

export type Step04TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step04ConstraintsFixedProps extends Partial<RedDokiaProps> {
  framework?: Step04TargetFramework;
}

const WIDTH_OPTIONS = ['100%', '860px', '720px'] as const;
type WidthOption = (typeof WIDTH_OPTIONS)[number];

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'hidden',
};

const SIM_BAR_STYLE: React.CSSProperties = {
  minHeight: 40,
  padding: '6px 14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-toolbar-bg)',
  borderBottom: '1px solid var(--rd-border)',
  fontSize: 13,
  flexShrink: 0,
};

const SIM_LABEL_STYLE: React.CSSProperties = {
  fontSize: 13,
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
};

const SIM_STRONG_STYLE: React.CSSProperties = {
  color: 'var(--rd-text-main)',
};

const SIM_BTN_GROUP_STYLE: React.CSSProperties = {
  display: 'flex',
  gap: 6,
};

const SIM_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
};

const SIM_BTN_ACTIVE_STYLE: React.CSSProperties = {
  ...SIM_BTN_STYLE,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
};

const STAGE_BASE_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
  maxWidth: '100%',
  margin: '0 auto',
  display: 'flex',
  transition: 'width 180ms ease',
};

const STAGE_STYLE_BY_WIDTH: Record<WidthOption, React.CSSProperties> = {
  '100%': {
    ...STAGE_BASE_STYLE,
    width: '100%',
  },
  '860px': {
    ...STAGE_BASE_STYLE,
    width: '860px',
    borderLeft: '1px dashed var(--rd-border)',
    borderRight: '1px dashed var(--rd-border)',
  },
  '720px': {
    ...STAGE_BASE_STYLE,
    width: '720px',
    borderLeft: '1px dashed var(--rd-border)',
    borderRight: '1px dashed var(--rd-border)',
  },
};

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

export function Step04ConstraintsFixedExample({
  framework = 'react',
  ...props
}: Step04ConstraintsFixedProps = {}) {
  const [containerWidth, setContainerWidth] = useState<WidthOption>('100%');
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
      layout: step04LayoutSchema,
      showEdgeBars: true,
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
        import('../../tutorial/step04-constraints-fixed/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step04ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step04ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('../../tutorial/step04-constraints-fixed/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step04ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step04ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('../../tutorial/step04-constraints-fixed/vanilla/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaVanilla }, { step04ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaVanilla(el, {
          views: step04ViewsSchema,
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
      <div style={SIM_BAR_STYLE}>
        <span style={SIM_LABEL_STYLE}>
          Outer Container Width:{' '}
          <strong style={SIM_STRONG_STYLE}>{containerWidth}</strong>
        </span>
        <div style={SIM_BTN_GROUP_STYLE}>
          {WIDTH_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setContainerWidth(w)}
              style={
                containerWidth === w ? SIM_BTN_ACTIVE_STYLE : SIM_BTN_STYLE
              }
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      <div style={STAGE_STYLE_BY_WIDTH[containerWidth]}>
        {framework === 'react' ? (
          <RedDokia
            views={step04ReactViewsSchema}
            layout={step04LayoutSchema}
            showEdgeBars={true}
            {...props}
            onLayoutChange={(state) => {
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

export default Step04ConstraintsFixedExample;
