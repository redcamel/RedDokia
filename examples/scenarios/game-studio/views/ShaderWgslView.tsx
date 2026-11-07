import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const INITIAL_WGSL = `@vertex
fn vs_main(@location(0) pos: vec3<f32>) -> @builtin(position) vec4<f32> {
  return vec4<f32>(pos, 1.0);
}

@fragment
fn fs_main() -> @location(0) vec4<f32> {
  return vec4<f32>(0.0, 0.8, 0.85, 1.0);
}`;

export function ShaderWgslView({
  viewId,
  viewSpec,
  params,
  controller
}: RedDokiaViewRenderProps<{ entryPoint?: string }>) {
  const [shaderCode, setShaderCode] = useState(() =>
    params?.entryPoint
      ? `// Dynamic WGSL Shader (${params.entryPoint})\n${INITIAL_WGSL}`
      : INITIAL_WGSL
  );
  const [compiledAt, setCompiledAt] = useState<string>('Ready');

  const handleCompile = () => {
    controller.setViewDirty(viewId, false);
    setCompiledAt(`Compiled @ ${new Date().toLocaleTimeString()}`);
  };

  return (
    <div className="h-full flex flex-col bg-[#1E1F22] text-[#DFE1E5]">
      <div className="h-8 px-3 border-b border-[#2B2D30] bg-[#16181C] flex items-center justify-between text-[11px] font-mono shrink-0">
        <span className="text-[#868A91]">
          {viewSpec?.dirty ? (
            <span className="text-[#00CDD7]">● Modified (Not Compiled)</span>
          ) : (
            <span className="text-emerald-400">✓ {compiledAt}</span>
          )}
        </span>
        <button
          type="button"
          onClick={handleCompile}
          className="px-2 py-0.5 rounded bg-[#3574F0]/25 hover:bg-[#3574F0]/40 text-[#56A8F5]"
        >
          Compile & Save (Ctrl+S)
        </button>
      </div>
      <textarea
        value={shaderCode}
        onChange={e => {
          setShaderCode(e.target.value);
          if (!viewSpec?.dirty) {
            controller.setViewDirty(viewId, true);
          }
        }}
        onKeyDown={e => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            handleCompile();
          }
        }}
        spellCheck={false}
        className="flex-1 w-full bg-transparent p-3 font-mono text-xs focus:outline-none resize-none leading-relaxed text-cyan-200"
      />
    </div>
  );
}
