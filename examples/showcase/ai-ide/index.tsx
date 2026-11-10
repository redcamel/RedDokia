import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import 'reddokia/style.css';
import { aiIdeLayoutSchema } from './layoutSchema';
import { aiIdeViewsSchema } from './viewsSchema';

export function ShowcaseAiIdeExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia Next-Gen AI Code IDE"
      logoText="AI"
      storageKey="reddokia-showcase-ai-ide-v1"
      responsiveCollapse
      edgeDrawerSlots={['right-top']}
      views={aiIdeViewsSchema}
      defaultLayout={aiIdeLayoutSchema}
      renderTab={({ group, isActive, defaultTab }) => (
        <div className="relative flex items-center h-full">
          {defaultTab}
          {isActive && group?.role === 'document' && (
            <span className="pointer-events-none absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-[#00CDD7]" />
          )}
        </div>
      )}
    />
  );
}

export default ShowcaseAiIdeExample;
