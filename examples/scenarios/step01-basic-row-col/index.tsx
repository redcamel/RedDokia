import React, { useMemo, useState } from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step01ColLayout, step01RowLayout } from './layout';
import { createStep01Views } from './views';

export function Step01BasicRowColExample() {
  const [mode, setMode] = useState<'row' | 'col'>('row');
  const views = useMemo(() => createStep01Views(mode, setMode), [mode]);

  return (
    <RedDokiaWorkbench
      key={mode}
      views={views}
      defaultLayout={mode === 'row' ? step01RowLayout : step01ColLayout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
