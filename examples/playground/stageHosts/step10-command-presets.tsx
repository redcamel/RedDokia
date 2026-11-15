import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaCommandItem,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step10LayoutSchema, step10Presets } from '../../tutorial/step10-command-presets/layoutSchema';
import { step10ViewsSchema as step10ReactViewsSchema } from '../../tutorial/step10-command-presets/react/viewsSchema';

export type Step10TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step10CommandPresetsProps extends Partial<RedDokiaProps> {
  framework?: Step10TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

const STATUS_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

export function Step10CommandPresetsExample({
  framework = 'react',
  ...props
}: Step10CommandPresetsProps = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const controllerRef = useRef<RedDokiaController | null>(null);
  const [lastCmd, setLastCmd] = useState<string>('Ready');

  const customCommands = useMemo<RedDokiaCommandItem[]>(
    () => [
      {
        id: 'cmd-run-profiler',
        label: 'Run Frame Profiler Capture',
        category: 'Diagnostics',
        shortcut: 'Alt+P',
        icon: 'Zap',
        action: () => {
          controllerRef.current?.activateView('preset-debugger');
          setLastCmd('Profiler Captured');
        },
      },
      {
        id: 'cmd-clear-build-log',
        label: 'Focus Build Console',
        category: 'Build',
        icon: 'Terminal',
        action: () => {
          controllerRef.current?.activateView('preset-console');
          setLastCmd('Console Focused');
        },
      },
    ],
    []
  );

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
      layout: step10LayoutSchema,
      showEdgeBars: true,
      presets: step10Presets,
      commands: customCommands,
      showTopBar: true,
      showStatusBar: true,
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
        import('../../tutorial/step10-command-presets/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step10ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step10ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('../../tutorial/step10-command-presets/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step10ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step10ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('../../tutorial/step10-command-presets/vanilla/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaVanilla }, { step10ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaVanilla(el, {
          views: step10ViewsSchema,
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
  }, [framework, customCommands]);

  if (framework === 'react') {
    return (
      <RedDokia
        views={step10ReactViewsSchema}
        layout={step10LayoutSchema}
        presets={step10Presets}
        commands={customCommands}
        showEdgeBars={true}
        showTopBar={true}
        showStatusBar={true}
        renderStatusBarRight={() => (
          <span style={STATUS_BADGE_STYLE}>
            Last Action: {lastCmd}
          </span>
        )}
        {...props}
        onReady={ctrl => {
          controllerRef.current = ctrl;
          props.onReady?.(ctrl);
        }}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step10CommandPresetsExample;
