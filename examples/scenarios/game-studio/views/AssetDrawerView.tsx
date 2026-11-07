import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const STUDIO_ASSETS = [
  'CyberMech.glb',
  'PBRSurface.wgsl',
  'StudioHDRI.hdr',
  'NormalMap_4K.ktx2'
];

export function AssetDrawerView({ controller }: RedDokiaViewRenderProps) {
  return (
    <div className="h-full p-3 bg-[#1E1F22] text-[#DFE1E5] text-xs flex items-center gap-3 overflow-x-auto">
      {STUDIO_ASSETS.map(asset => (
        <div
          key={asset}
          onClick={() => controller.openView('shader-wgsl')}
          className="px-3 py-2 rounded-lg bg-[#2B2D30] border border-[#393B40] hover:border-[#00CDD7] cursor-pointer shrink-0 space-y-1"
        >
          <div className="font-mono text-white font-medium">{asset}</div>
          <div className="text-[10px] text-[#868A91]">클릭 시 WGSL 에디터 열기</div>
        </div>
      ))}
    </div>
  );
}
