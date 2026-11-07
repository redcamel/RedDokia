import React, { useState } from 'react';

export function EntityInspectorView() {
  const [roughness, setRoughness] = useState(0.24);
  const [metallic, setMetallic] = useState(0.85);

  return (
    <div className="h-full p-3 bg-[#1E1F22] text-[#DFE1E5] text-xs space-y-3">
      <div className="font-mono text-[#00CDD7] font-semibold border-b border-[#393B40] pb-1.5">
        Transform & Material Properties
      </div>
      <div className="space-y-2">
        <label className="block">
          <span className="text-[#868A91] flex justify-between mb-1">
            <span>Roughness</span>
            <span className="font-mono text-white">{roughness.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={roughness}
            onChange={e => setRoughness(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="block">
          <span className="text-[#868A91] flex justify-between mb-1">
            <span>Metallic</span>
            <span className="font-mono text-white">{metallic.toFixed(2)}</span>
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={metallic}
            onChange={e => setMetallic(Number(e.target.value))}
            className="w-full"
          />
        </label>
      </div>
    </div>
  );
}
