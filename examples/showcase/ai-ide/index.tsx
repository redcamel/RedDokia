import React from 'react';
import {
  RedDokiaWorkbench,
  type EdgeSlot,
  type RedDokiaWorkbenchProps
} from 'reddokia';
import { aiIdeLayoutSchema } from './layoutSchema';
import { aiIdeViewsSchema } from './viewsSchema';

const AI_IDE_EDGE_DRAWER_SLOTS: EdgeSlot[] = ['right-top'];

const TAB_WRAPPER_STYLE: React.CSSProperties = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  height: '100%'
};

const ACTIVE_DOC_TAB_UNDERLINE_STYLE: React.CSSProperties = {
  pointerEvents: 'none',
  position: 'absolute',
  bottom: 0,
  left: 8,
  right: 8,
  height: 2,
  borderRadius: 999,
  backgroundColor: 'var(--rd-accent-teal)'
};

export function ShowcaseAiIdeExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  return (
    <RedDokiaWorkbench
      title="RedDokia Next-Gen AI Code IDE"
      logoText="AI"
      storageKey="reddokia-showcase-ai-ide-v1"
      responsiveCollapse
      edgeDrawerSlots={AI_IDE_EDGE_DRAWER_SLOTS}
      views={aiIdeViewsSchema}
      defaultLayout={aiIdeLayoutSchema}
      renderTab={({ group, isActive, defaultTab }) => (
        <div style={TAB_WRAPPER_STYLE}>
          {defaultTab}
          {isActive && group?.role === 'document' && (
            <span style={ACTIVE_DOC_TAB_UNDERLINE_STYLE} />
          )}
        </div>
      )}
      {...props}
    />
  );
}

export default ShowcaseAiIdeExample;
