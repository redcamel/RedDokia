import React, { useEffect, useRef, useState } from 'react';
import {
  RedDokia,
  type RedDokiaController,
  type RedDokiaProps,
} from 'reddokia/react';
import { step09LayoutSchema } from '../../tutorial/step09-shell-chrome/layoutSchema';
import { step09ViewsSchema as step09ReactViewsSchema } from '../../tutorial/step09-shell-chrome/react/viewsSchema';

export type Step09TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';

export interface Step09ShellChromeProps extends Partial<RedDokiaProps> {
  framework?: Step09TargetFramework;
}

const HOST_STAGE_STYLE = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flex: '1 1 0%',
  minWidth: 0,
  minHeight: 0,
} as const;

const TOP_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginRight: 6,
};

const ZEN_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
};

const DEPLOY_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
  cursor: 'pointer',
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent)',
};

const STATUS_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const renderTopBarRightDom = (
  slotEl: HTMLElement,
  controller: RedDokiaController
) => {
  let deploys = 1;
  slotEl.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px;">
      <button type="button" class="rd-panel-btn" style="min-height: 30px; padding: 5px 12px;" data-zen>Zen</button>
      <button type="button" class="rd-panel-btn rd-panel-btn--primary" style="min-height: 30px; padding: 5px 12px;" data-deploy>Deploy #1</button>
    </div>
  `;
  const deployBtn = slotEl.querySelector('[data-deploy]')!;
  slotEl.querySelector('[data-zen]')!.addEventListener('click', () => {
    controller.toggleMaximizeGroup('center');
  });
  deployBtn.addEventListener('click', () => {
    deploys += 1;
    deployBtn.textContent = `Deploy #${deploys}`;
  });
};

const renderStatusBarRightDom = (slotEl: HTMLElement) => {
  slotEl.innerHTML = `<span class="rd-panel-badge rd-panel-badge--teal" style="min-height: 22px; padding: 2px 10px;">FPS: 120 · Branch: main</span>`;
};

export function Step09ShellChromeExample({
  framework = 'react',
  ...props
}: Step09ShellChromeProps = {}) {
  const [deploys, setDeploys] = useState(1);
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
      layout: step09LayoutSchema,
      showEdgeBars: true,
      showTopBar: true,
      showStatusBar: true,
      title: 'RedDokia Cloud Studio',
      logoText: 'CS',
      renderTopBarRight: renderTopBarRightDom,
      renderStatusBarRight: renderStatusBarRightDom,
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
        import('../../tutorial/step09-shell-chrome/vue/viewsSchema'),
      ]).then(
        ([{ createApp }, { RedDokia: RedDokiaVue }, { step09ViewsSchema }]) => {
          if (cancelled) return;
          const app = createApp(RedDokiaVue, {
            views: step09ViewsSchema,
            ...getBridgedOptions(),
          });
          app.mount(el);
          cleanup = () => app.unmount();
        }
      );
    } else if (framework === 'svelte') {
      void Promise.all([
        import('reddokia/svelte'),
        import('../../tutorial/step09-shell-chrome/svelte/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaSvelte }, { step09ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaSvelte({
          target: el,
          props: {
            views: step09ViewsSchema,
            ...getBridgedOptions(),
          },
        });
        cleanup = () => inst.$destroy();
      });
    } else {
      void Promise.all([
        import('reddokia'),
        import('../../tutorial/step09-shell-chrome/vanilla/viewsSchema'),
      ]).then(([{ RedDokia: RedDokiaVanilla }, { step09ViewsSchema }]) => {
        if (cancelled) return;
        const inst = new RedDokiaVanilla(el, {
          views: step09ViewsSchema,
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
        views={step09ReactViewsSchema}
        layout={step09LayoutSchema}
        showEdgeBars={true}
        showTopBar={true}
        showStatusBar={true}
        title="RedDokia Cloud Studio"
        logoText="CS"
        renderTopBarRight={({ controller }) => (
          <div style={TOP_ACTIONS_STYLE}>
            <button
              type="button"
              onClick={() => controller.toggleMaximizeGroup('center')}
              style={ZEN_BTN_STYLE}
            >
              Zen
            </button>
            <button
              type="button"
              onClick={() => setDeploys((n) => n + 1)}
              style={DEPLOY_BTN_STYLE}
            >
              Deploy #{deploys}
            </button>
          </div>
        )}
        renderStatusBarRight={() => (
          <span style={STATUS_BADGE_STYLE}>FPS: 120 · Branch: main</span>
        )}
        {...props}
      />
    );
  }

  return <div ref={hostRef} style={HOST_STAGE_STYLE} />;
}

export default Step09ShellChromeExample;
