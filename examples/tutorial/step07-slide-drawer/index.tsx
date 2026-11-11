import { useEffect, useRef } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step07LayoutSchema } from './layoutSchema';
import { step07ViewsSchema as step07ReactViewsSchema } from './frameworks/react/viewsSchema';

export type Step07TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step07SlideDrawerProps extends Partial<RedDokiaProps> {
  framework?: Step07TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

export function Step07SlideDrawerExample({
  framework = 'react',
  ...props
}: Step07SlideDrawerProps = {}) {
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
      defaultLayout: step07LayoutSchema,
      edgeDrawerSlots: ['left-top', 'right-top'] as ('left-top' | 'right-top')[],
      showTopBar: false,
      showStatusBar: false,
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
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step07ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step07ViewsSchema,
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
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step07ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step07ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('./frameworks/vanilla/viewsSchema'),
      ]).then(([{ createRedDokia }, { step07ViewsSchema }]) => {
        if (cancelled) return;
        const inst = createRedDokia(el, {
          views: step07ViewsSchema,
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
        views={step07ReactViewsSchema}
        defaultLayout={step07LayoutSchema}
        edgeDrawerSlots={['left-top', 'right-top']}
        showTopBar={false}
        showStatusBar={false}
        {...props}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step07SlideDrawerExample;
