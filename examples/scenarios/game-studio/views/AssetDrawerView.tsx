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
    <div className="h-full p-3 bg-[var(--rd-editor-bg)] text-[var(--rd-text-main)] text-[12.5px] flex items-center gap-2.5 overflow-x-auto select-none">
      {STUDIO_ASSETS.map(asset => (
        <div
          key={asset}
          onClick={() => controller.openView('shader-wgsl')}
          className="px-3.5 py-2.5 rounded-lg bg-[var(--rd-group-header-bg)]/60 border border-[var(--rd-border)] hover:border-[var(--rd-accent-teal)] cursor-pointer shrink-0 space-y-1 transition-colors"
        >
          <div className="font-mono text-[12px] text-[var(--rd-text-main)] font-medium">
            {asset}
          </div>
          <div className="text-[11px] text-[var(--rd-text-muted)]">
            클릭 시 WGSL 에디터 열기
          </div>
        </div>
      ))}
    </div>
  );
}
