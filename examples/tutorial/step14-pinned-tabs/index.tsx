import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step14LayoutSchema } from './layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

export function Step14PinnedTabsExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step14ViewsSchema}
        defaultLayout={props.defaultLayout ?? step14LayoutSchema}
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

export default Step14PinnedTabsExample;
