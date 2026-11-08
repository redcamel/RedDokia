import React, { useCallback, useMemo, useState } from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step10Layout } from './layout';
import { createStep10Views, type LifecycleRecord } from './views';

export function Step10ZeroUnmountAndLazyExample() {
  const [records, setRecords] = useState<Record<string, LifecycleRecord>>({});

  const handleLifecycleUpdate = useCallback((viewId: string, mounted: boolean) => {
    setRecords(prev => {
      const cur = prev[viewId] || { mounted: false, mountCount: 0, unmountCount: 0 };
      return {
        ...prev,
        [viewId]: {
          mounted,
          mountCount: mounted ? cur.mountCount + 1 : cur.mountCount,
          unmountCount: !mounted ? cur.unmountCount + 1 : cur.unmountCount
        }
      };
    });
  }, []);

  const views = useMemo(
    () => createStep10Views(records, handleLifecycleUpdate),
    [records, handleLifecycleUpdate]
  );

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step10Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
