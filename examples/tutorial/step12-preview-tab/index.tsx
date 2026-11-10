import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step12LayoutSchema } from './layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

export function Step12PreviewTabExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <RedDokiaWorkbench
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
        views={props.views ?? step12ViewsSchema}
        defaultLayout={props.defaultLayout ?? step12LayoutSchema}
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

export default Step12PreviewTabExample;
