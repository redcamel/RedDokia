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
        <span className="h-6 px-2.5 rounded-[6px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[11.5px] font-mono flex items-center">
          Custom topBarCenterSlot Injected
        </span>
      }
      statusBarRightSlot={
        <span className="text-[11px] font-mono tabular-nums opacity-85">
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
