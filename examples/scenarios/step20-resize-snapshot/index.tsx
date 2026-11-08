import React, { useMemo, useRef } from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step20Layout } from './layout';
import { createStep20Views } from './views';

export function Step20ResizeSnapshotExample() {
  const lastResizeTextRef = useRef<HTMLSpanElement | null>(null);
  const resizeCallCountRef = useRef(0);

  const views = useMemo(
    () =>
      createStep20Views({
        lastResizeTextRef
      }),
    []
  );

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step20Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
      onViewResize={payload => {
        resizeCallCountRef.current += 1;
        if (lastResizeTextRef.current) {
          lastResizeTextRef.current.textContent = `[Event #${resizeCallCountRef.current}] view="${payload.viewId}" → ${Math.round(payload.width)}px × ${Math.round(payload.height)}px`;
        }
      }}
    />
  );
}

export default Step20ResizeSnapshotExample;
