import React, { useMemo, useState } from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step13Layout } from './layout';
import { createStep13Views } from './views';

export function Step13PopoutWindowPortalExample() {
  const [sharedCount, setSharedCount] = useState(10);

  const views = useMemo(
    () => createStep13Views(sharedCount, () => setSharedCount(c => c + 1)),
    [sharedCount]
  );

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step13Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
