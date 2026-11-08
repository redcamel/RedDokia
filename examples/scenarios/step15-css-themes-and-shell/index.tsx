import React, { useMemo, useState } from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step15Layout } from './layout';
import { createStep15Views } from './views';

export function Step15CssThemesAndShellExample() {
  const [accentOverride, setAccentOverride] = useState('#3574F0');
  const [islandGapOverride, setIslandGapOverride] = useState(6);

  const views = useMemo(
    () =>
      createStep15Views(
        accentOverride,
        setAccentOverride,
        islandGapOverride,
        setIslandGapOverride
      ),
    [accentOverride, islandGapOverride]
  );

  return (
    <RedDokiaWorkbench
      views={views}
      defaultLayout={step15Layout}
      title="STEP 15 · CSS-First Theme Shell"
      customTheme={{
        accentColor: accentOverride,
        islandGap: islandGapOverride
      }}
      topBarCenterSlot={
        <span className="px-2.5 py-0.5 rounded-full bg-black/20 border border-white/10 text-[10px] font-mono">
          Custom topBarCenterSlot Injected
        </span>
      }
      statusBarRightSlot={
        <span className="text-[10px] font-mono opacity-80">
          Accent: {accentOverride} · Gap: {islandGapOverride}px
        </span>
      }
      showTopBar={true}
      showStatusBar={true}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}
