import React, { useCallback, useMemo, useState } from 'react';
import {
  RedDokiaWorkbench,
  type Rect,
  type RedDokiaResizeEvent
} from '../../../src';
import { step16Layout } from './layout';
import { createStep16Views } from './views';

export function Step16ResizeA11yAndSnapshotExample() {
  const [rects, setRects] = useState<Record<string, Rect>>({});
  const [callbackCount, setCallbackCount] = useState(0);

  const handleViewResize = useCallback((evt: RedDokiaResizeEvent) => {
    setRects(prev => ({
      ...prev,
      [evt.viewId]: {
        top: evt.top,
        left: evt.left,
        width: evt.width,
        height: evt.height
      }
    }));
    setCallbackCount(c => c + 1);
  }, []);

  const views = useMemo(
    () => createStep16Views(rects, callbackCount),
    [rects, callbackCount]
  );

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step16Layout}
      onViewResize={handleViewResize}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
