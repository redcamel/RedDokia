import React, { useState } from 'react';

export function EntityInspectorView() {
  const [roughness, setRoughness] = useState(0.24);
  const [metallic, setMetallic] = useState(0.85);

  return (
    <div className="h-full p-3.5 bg-[var(--rd-editor-bg)] text-[var(--rd-text-main)] text-[12.5px] space-y-3.5 select-none">
      <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--rd-accent-teal)] border-b border-[var(--rd-border)] pb-2">
        Transform & Material Properties
      </div>
      <div className="space-y-3">
        <label className="block space-y-1.5">
          <span className="text-[var(--rd-text-muted)] flex justify-between text-[12px]">
            <span>Roughness</span>
            <span className="font-mono tabular-nums text-[var(--rd-text-main)] font-medium">
              {roughness.toFixed(2)}
            </span>
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={roughness}
            onChange={e => setRoughness(Number(e.target.value))}
            className="w-full accent-[var(--rd-accent)]"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-[var(--rd-text-muted)] flex justify-between text-[12px]">
            <span>Metallic</span>
            <span className="font-mono tabular-nums text-[var(--rd-text-main)] font-medium">
              {metallic.toFixed(2)}
            </span>
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={metallic}
            onChange={e => setMetallic(Number(e.target.value))}
            className="w-full accent-[var(--rd-accent)]"
          />
        </label>
      </div>
    </div>
  );
}
