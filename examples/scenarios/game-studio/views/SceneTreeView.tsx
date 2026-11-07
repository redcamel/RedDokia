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
    <div className="h-full p-2.5 bg-[#1E1F22] text-[#DFE1E5] text-xs space-y-1.5 overflow-y-auto">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#868A91] px-1">
        Scene Graph Entities
      </div>
      {SCENE_ENTITIES.map(ent => (
        <button
          key={ent}
          type="button"
          onClick={() => setSelectedEntity(ent)}
          className={`w-full px-2.5 py-1.5 rounded flex items-center gap-2 text-left transition-colors ${
            selectedEntity === ent
              ? 'bg-[#3574F0]/25 text-[#56A8F5] border border-[#3574F0]/40'
              : 'bg-[#2B2D30]/70 hover:bg-[#393B40] text-[#DFE1E5]'
          }`}
        >
          <Box className="w-3.5 h-3.5 text-[#00CDD7]" />
          <span className="truncate font-mono">{ent}</span>
        </button>
      ))}
    </div>
  );
}
