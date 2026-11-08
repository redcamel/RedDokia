import React from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step07Layout } from './layout';
import { step07Views } from './views';

export function Step07PinnedAndClosableExample() {
  return (
    <RedDokiaWorkbench
      views={step07Views}
      defaultLayout={step07Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
