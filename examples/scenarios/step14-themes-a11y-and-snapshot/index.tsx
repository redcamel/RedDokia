import React, { useMemo, useRef } from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step14Layout } from './layout';
import { createStep14Views } from './views';

export function Step14ThemesA11yAndSnapshotExample() {
  const lastResizeTextRef = useRef<HTMLSpanElement | null>(null);
  const resizeCallCountRef = useRef(0);

  const views = useMemo(
    () =>
      createStep14Views({
        lastResizeTextRef
      }),
    []
  );

  return (
    <RedDokiaWorkbench
      defaultThemeId="ws-islands"
      views={views}
      defaultLayout={step14Layout}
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

export default Step14ThemesA11yAndSnapshotExample;
