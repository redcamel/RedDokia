import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step11LayoutSchema } from './layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

export function Step11CompassDockingExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step11ViewsSchema}
        defaultLayout={props.defaultLayout ?? step11LayoutSchema}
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

export default Step11CompassDockingExample;
