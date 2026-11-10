import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

interface PendingCloseRequest {
  viewId: string;
  title: string;
  resolve: (allow: boolean) => void;
}

export function Step16CloseGuardExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  const [pending, setPending] = React.useState<PendingCloseRequest | null>(null);
  const [themeId, setThemeId] = React.useState<string>(props.defaultThemeId ?? 'dark');

  React.useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  const resolveModal = (allow: boolean) => {
    if (pending) {
      pending.resolve(allow);
      setPending(null);
    }
  };

  return (
    <div
      data-reddokia-theme={themeId}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step16ViewsSchema}
        defaultLayout={props.defaultLayout ?? step16LayoutSchema}
        onBeforeCloseView={async (viewId, viewSpec) => {
          if (props.onBeforeCloseView) {
            const external = await props.onBeforeCloseView(viewId, viewSpec);
            if (external === false) return false;
          }
          if (!viewSpec?.dirty) return true;
          return new Promise<boolean>(resolve => {
            setPending({
              viewId,
              title: viewSpec.title || viewId,
              resolve
            });
          });
        }}
        onReady={ctrl => {
          props.onReady?.(ctrl);
        }}
        onLayoutChange={state => {
          setThemeId(state.themeId);
          props.onLayoutChange?.(state);
        }}
        onViewResize={event => {
          props.onViewResize?.(event);
        }}
      />

      {pending && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 999,
            background: 'rgba(10, 14, 24, 0.58)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 360,
              padding: 18,
              borderRadius: 10,
              background: 'var(--rd-panel-bg)',
              border: '1px solid var(--rd-border)',
              color: 'var(--rd-text-main)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 700 }}>
              Unsaved Changes in &ldquo;{pending.title}&rdquo;
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
              Closing this tab will discard unsaved edits. Do you want to proceed?
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                onClick={() => resolveModal(false)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: '1px solid var(--rd-border)',
                  background: 'var(--rd-group-header-bg)',
                  color: 'var(--rd-text-main)',
                  fontSize: 12,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => resolveModal(true)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: '1px solid var(--rd-accent)',
                  background: 'var(--rd-accent)',
                  color: '#ffffff',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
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
