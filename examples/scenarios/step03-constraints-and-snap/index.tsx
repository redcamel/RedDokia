import React, { useCallback, useMemo, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaResizeEvent } from '../../../src';
import { step03Layout } from './layout';
import { createStep03Views } from './views';

export function Step03ConstraintsAndSnapExample() {
  const [widths, setWidths] = useState<Record<string, number>>({});

  const handleViewResize = useCallback((evt: RedDokiaResizeEvent) => {
    setWidths(prev => {
      if (Math.abs((prev[evt.viewId] || 0) - evt.width) < 1) return prev;
      return { ...prev, [evt.viewId]: evt.width };
    });
  }, []);

  const views = useMemo(() => createStep03Views(widths), [widths]);

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step03Layout}
      onViewResize={handleViewResize}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
