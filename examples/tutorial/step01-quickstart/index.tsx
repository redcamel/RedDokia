import { useEffect, useRef } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema as step01ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step01TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step01QuickstartProps extends Partial<RedDokiaProps> {
  framework?: Step01TargetFramework;
}
const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

export function Step01QuickstartExample({
  framework = 'react',
  ...props
}: Step01QuickstartProps = {}) {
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
      defaultLayout: step01LayoutSchema,
      showTopBar: false,
      showStatusBar: false,
      showEdgeBars: false,
      ...propsRef.current,
      onReady: (ctrl: RedDokiaController) => {
        controllerRef.current = ctrl;
        propsRef.current.onReady?.(ctrl);
      },
      onLayoutChange: (state: Parameters<NonNullable<RedDokiaProps['onLayoutChange']>>[0]) => {
        propsRef.current.onLayoutChange?.(state);
      },
      onViewResize: (evt: Parameters<NonNullable<RedDokiaProps['onViewResize']>>[0]) => {
        propsRef.current.onViewResize?.(evt);
      },
    });

    if (framework === 'vue') {
      void Promise.all([
        import('vue'),
        import('reddokia/vue'),
        import('./frameworks/vue/viewsSchema'),
      ]).then(([{ createApp }, { RedDokia: RedDokiaVue }, { step01ViewsSchema }]) => {
        if (cancelled) return;
        const app = createApp(RedDokiaVue, {
          views: step01ViewsSchema,
          ...getBridgedOptions(),
        });
        app.mount(el);
        cleanup = () => app.unmount();
      });
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('./frameworks/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step01ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step01ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step01ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step01ViewsSchema,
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

  if (framework !== 'react') {
    return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
  }

  return (
    <RedDokia
      views={step01ReactViewsSchema}
      defaultLayout={step01LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step01QuickstartExample;
