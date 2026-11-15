import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaProps,
  type RedDokiaViewSchema,
} from 'reddokia/react';
import type { PlaygroundFramework } from '../components/CodeInspectorDrawer';

const layoutModules = import.meta.glob<Record<string, RedDokiaLayoutSchema>>(
  '../../tutorial/*/layoutSchema.ts',
  { eager: true }
);

const reactViewsModules = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/react/viewsSchema.ts',
  { eager: true }
);

const vueViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/vue/viewsSchema.ts'
);

const svelteViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/svelte/viewsSchema.ts'
);

const vanillaViewsLoaders = import.meta.glob<Record<string, RedDokiaViewSchema[]>>(
  '../../tutorial/*/vanilla/viewsSchema.ts'
);

function extractExport<T>(mod: Record<string, T> | undefined): T | undefined {
  if (!mod) return undefined;
  const keys = Object.keys(mod);
  for (let i = 0; i < keys.length; i++) {
    const val = mod[keys[i]];
    if (val !== undefined) return val;
  }
  return undefined;
}

const HOST_STAGE_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
};

export interface StandardStepStageHostProps extends Partial<RedDokiaProps> {
  framework?: PlaygroundFramework;
}

export function createStandardStepStageHost(
  stepDirName: string,
  staticProps?: Partial<RedDokiaProps>
): React.FC<StandardStepStageHostProps> {
  const layoutKey = `../../tutorial/${stepDirName}/layoutSchema.ts`;
  const reactViewsKey = `../../tutorial/${stepDirName}/react/viewsSchema.ts`;
  const vueViewsKey = `../../tutorial/${stepDirName}/vue/viewsSchema.ts`;
  const svelteViewsKey = `../../tutorial/${stepDirName}/svelte/viewsSchema.ts`;
  const vanillaViewsKey = `../../tutorial/${stepDirName}/vanilla/viewsSchema.ts`;

  const layoutSchema = extractExport(layoutModules[layoutKey])!;
  const reactViewsSchema = extractExport(reactViewsModules[reactViewsKey]) ?? [];

  const StepHost: React.FC<StandardStepStageHostProps> = ({
    framework = 'react',
    ...props
  }) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef(props);
    propsRef.current = props;
    const controllerRef = useRef<RedDokiaController | null>(null);
    const [, setTick] = useState(0);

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
        layout: layoutSchema,
        ...staticProps,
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
        const loader = vueViewsLoaders[vueViewsKey];
        if (loader) {
          void Promise.all([
            import('vue'),
            import('reddokia/vue'),
            loader(),
          ]).then(([{ createApp }, { RedDokia: RedDokiaVue }, viewsMod]) => {
            if (cancelled) return;
            const views = extractExport(viewsMod) ?? [];
            const app = createApp(RedDokiaVue, {
              views,
              ...getBridgedOptions(),
            });
            app.mount(el);
            cleanup = () => app.unmount();
          });
        }
      } else if (framework === 'svelte') {
        const loader = svelteViewsLoaders[svelteViewsKey];
        if (loader) {
          void Promise.all([import('reddokia/svelte'), loader()]).then(
            ([{ RedDokia: RedDokiaSvelte }, viewsMod]) => {
              if (cancelled) return;
              const views = extractExport(viewsMod) ?? [];
              const inst = new RedDokiaSvelte({
                target: el,
                props: {
                  views,
                  ...getBridgedOptions(),
                },
              });
              cleanup = () => inst.$destroy();
            }
          );
        }
      } else {
        const loader = vanillaViewsLoaders[vanillaViewsKey];
        if (loader) {
          void Promise.all([import('reddokia'), loader()]).then(
            ([{ RedDokia: RedDokiaVanilla }, viewsMod]) => {
              if (cancelled) return;
              const views = extractExport(viewsMod) ?? [];
              const inst = new RedDokiaVanilla(el, {
                views,
                ...getBridgedOptions(),
              });
              cleanup = () => inst.destroy();
            }
          );
        }
      }

      setTick(t => t + 1);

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
        views={reactViewsSchema}
        layout={layoutSchema}
        {...staticProps}
        {...props}
      />
    );
  };

  return StepHost;
}
