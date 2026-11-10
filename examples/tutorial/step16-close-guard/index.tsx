import React, { useEffect, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

interface PendingCloseRequest {
  viewId: string;
  title: string;
  resolve: (allow: boolean) => void;
}

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
};

const MODAL_BACKDROP_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 999,
  background: 'var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
};

const MODAL_CARD_STYLE: React.CSSProperties = {
  width: '100%',
  maxWidth: 400,
  padding: 20,
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  boxShadow: 'var(--rd-shadow-modal)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const MODAL_TITLE_STYLE: React.CSSProperties = {
  fontSize: 17,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
};

const MODAL_BODY_STYLE: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--rd-text-muted)',
  lineHeight: 1.6,
};

const MODAL_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 10,
};

const CANCEL_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const DISCARD_BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

export function Step16CloseGuardExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [pending, setPending] = useState<PendingCloseRequest | null>(null);
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  const resolveModal = (allow: boolean) => {
    if (pending) {
      pending.resolve(allow);
      setPending(null);
    }
  };

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <RedDokiaWorkbench
        views={step16ViewsSchema}
        defaultLayout={step16LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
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
              resolve,
            });
          });
        }}
        onLayoutChange={state => {
          setThemeId(state.themeId);
          props.onLayoutChange?.(state);
        }}
      />

      {pending && (
        <div style={MODAL_BACKDROP_STYLE}>
          <div style={MODAL_CARD_STYLE}>
            <div style={MODAL_TITLE_STYLE}>
              Unsaved Changes in &ldquo;{pending.title}&rdquo;
            </div>
            <div style={MODAL_BODY_STYLE}>
              Closing this tab will discard unsaved edits. Do you want to proceed?
            </div>
            <div style={MODAL_ACTIONS_STYLE}>
              <button
                type="button"
                onClick={() => resolveModal(false)}
                style={CANCEL_BTN_STYLE}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => resolveModal(true)}
                style={DISCARD_BTN_STYLE}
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
