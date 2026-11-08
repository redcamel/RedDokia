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
    <div className="h-full flex flex-col bg-[var(--rd-editor-bg)] text-[var(--rd-text-main)]">
      <div className="h-9 px-3 border-b border-[var(--rd-border)] bg-[var(--rd-group-header-bg)]/50 flex items-center justify-between text-[11.5px] font-mono shrink-0">
        <span className="text-[var(--rd-text-muted)]">
          {viewSpec?.dirty ? (
            <span className="text-[var(--rd-accent-teal)] font-medium">● Modified (Not Compiled)</span>
          ) : (
            <span className="text-emerald-400 font-medium">✓ {compiledAt}</span>
          )}
        </span>
        <button
          type="button"
          onClick={handleCompile}
          className="h-6 px-2.5 rounded-[5px] bg-[var(--rd-accent)]/20 hover:bg-[var(--rd-accent)] text-[var(--rd-accent)] hover:text-white font-sans text-[11.5px] font-medium transition-colors"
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
        className="flex-1 w-full bg-transparent p-3.5 font-mono text-[12.5px] focus:outline-none resize-none leading-[1.65] text-cyan-200"
      />
    </div>
  );
}
