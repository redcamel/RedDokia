import React, { useState } from 'react';
import { Box } from 'lucide-react';

const SCENE_ENTITIES = [
  'MainCamera',
  'DirectionalLight_01',
  'CyberMech_Mesh',
  'PostProcessVolume',
  'Skybox_HDRI'
];

export function SceneTreeView() {
  const [selectedEntity, setSelectedEntity] = useState('DirectionalLight_01');

  return (
    <div className="h-full p-2.5 bg-[var(--rd-editor-bg)] text-[var(--rd-text-main)] text-[12.5px] space-y-1 overflow-y-auto select-none">
      <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--rd-text-muted)] px-2 py-1">
        Scene Graph Entities
      </div>
      {SCENE_ENTITIES.map(ent => {
        const isSelected = selectedEntity === ent;
        return (
          <button
            key={ent}
            type="button"
            onClick={() => setSelectedEntity(ent)}
            className={`w-full h-8 px-2.5 rounded-[6px] flex items-center gap-2 text-left transition-colors ${
              isSelected
                ? 'bg-[var(--rd-accent)]/18 text-[var(--rd-text-main)] border border-[var(--rd-accent)]/40 font-medium'
                : 'border border-transparent text-[var(--rd-text-muted)] hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-group-header-bg)]/60'
            }`}
          >
            <Box className="w-3.5 h-3.5 text-[var(--rd-accent-teal)] shrink-0" />
            <span className="truncate font-mono text-[12px]">{ent}</span>
          </button>
        );
      })}
    </div>
  );
}
