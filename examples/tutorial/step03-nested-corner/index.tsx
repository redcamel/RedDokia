import { useEffect, useRef } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema as step03ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step03TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step03NestedCornerProps extends Partial<RedDokiaProps> {
  framework?: Step03TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

export function Step03NestedCornerExample({
  framework = 'react',
  ...props
}: Step03NestedCornerProps = {}) {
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
      defaultLayout: step03LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step03ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step03ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step03ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step03ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step03ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step03ViewsSchema,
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
        views={step03ReactViewsSchema}
        defaultLayout={step03LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step03NestedCornerExample;
