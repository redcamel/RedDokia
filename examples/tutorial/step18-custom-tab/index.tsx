import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step18LayoutSchema } from './layoutSchema';
import { step18ViewsSchema } from './viewsSchema';

function getStatusColor(status?: string): string {
  if (status === 'critical') return 'var(--rd-color-danger, #fb7185)';
  if (status === 'warning') return 'var(--rd-color-warning, #fbbf24)';
  return 'var(--rd-color-success, #34d399)';
}

export function Step18CustomTabExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step18ViewsSchema}
        defaultLayout={props.defaultLayout ?? step18LayoutSchema}
        renderTab={
          props.renderTab ??
          (({ viewSpec, isActive, defaultTab }) => {
            const status = viewSpec?.params?.status as string | undefined;
            const latency = viewSpec?.params?.latency as string | undefined;
            const dotColor = getStatusColor(status);

            return (
              <>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: dotColor,
                    flexShrink: 0
                  }}
                />
                {defaultTab}
                {latency && (
                  <span
                    style={{
                      padding: '1px 6px',
                      borderRadius: 5,
                      border: '1px solid var(--rd-border)',
                      background: 'var(--rd-panel-bg)',
                      color: 'var(--rd-text-muted)',
                      fontFamily: 'var(--rd-font-mono)',
                      fontVariantNumeric: 'tabular-nums',
                      fontSize: 12,
                      fontWeight: 600,
                      lineHeight: 1.3
                    }}
                  >
                    {latency}
                  </span>
                )}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      left: 8,
                      right: 8,
                      bottom: 0,
                      height: 2,
                      borderRadius: 2,
                      background:
                        'linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal))',
                      pointerEvents: 'none'
                    }}
                  />
                )}
              </>
            );
          })
        }
        onReady={ctrl => {
          props.onReady?.(ctrl);
        }}
        onLayoutChange={state => {
          props.onLayoutChange?.(state);
        }}
        onViewResize={event => {
          props.onViewResize?.(event);
        }}
      />
    </div>
  );
}

export default Step18CustomTabExample;
