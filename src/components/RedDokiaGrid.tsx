import React, { forwardRef } from 'react';
import { RedDokiaController, RedDokiaWorkbenchProps } from '../types';
import { RedDokiaWorkbench } from './RedDokiaWorkbench';

export type RedDokiaGridProps = Omit<
  RedDokiaWorkbenchProps,
  'showTopBar' | 'showEdgeBars' | 'showStatusBar'
> & {
  showTopBar?: boolean;
  showEdgeBars?: boolean;
  showStatusBar?: boolean;
};

/**
 * Headless-by-default Docking Grid Canvas (`SPEC 54`).
 * Renders only the Pure Docking Canvas (Grid Groups, Sash Layer, Floating Windows,
 * Dock Compass Overlay, and Context Menus) with IDE Shell Chrome (`TopBar`, `EdgeBars`, `StatusBar`)
 * disabled by default for embedding inside existing app shells or dashboards.
 */
export const RedDokiaGrid = forwardRef<RedDokiaController, RedDokiaGridProps>(
  function RedDokiaGrid(
    {
      showTopBar = false,
      showEdgeBars = false,
      showStatusBar = false,
      ...restProps
    },
    ref
  ) {
    return (
      <RedDokiaWorkbench
        ref={ref}
        showTopBar={showTopBar}
        showEdgeBars={showEdgeBars}
        showStatusBar={showStatusBar}
        {...restProps}
      />
    );
  }
);
