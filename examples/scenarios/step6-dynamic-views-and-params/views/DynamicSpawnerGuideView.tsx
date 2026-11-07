import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const VIRTUAL_FILES = [
  {
    id: 'file-camera-rig',
    title: 'CameraRig.ts',
    badge: 'TS',
    filePath: 'src/camera/CameraRig.ts',
    language: 'TypeScript',
    code: 'export class CameraRig {\n  fov = 60;\n  near = 0.1;\n  far = 2000;\n}'
  },
  {
    id: 'file-pbr-shader',
    title: 'PBRSurface.wgsl',
    badge: 'WGSL',
    filePath: 'assets/shaders/PBRSurface.wgsl',
    language: 'WGSL',
    code: '@fragment fn fs_main() -> @location(0) vec4f {\n  return vec4f(0.9, 0.7, 0.2, 1.0);\n}'
  },
  {
    id: 'file-level-json',
    title: 'Stage01.scene.json',
    badge: 'JSON',
    filePath: 'assets/scenes/Stage01.scene.json',
    language: 'JSON',
    code: '{\n  "sceneName": "Cyberpunk Plaza",\n  "maxEntities": 4096\n}'
  }
];

export function DynamicSpawnerGuideView({ controller }: RedDokiaViewRenderProps) {
  const [counter, setCounter] = useState(1);

  return (
    <div className="p-5 h-full overflow-auto space-y-4 bg-[#1E1F22] text-xs">
      <div className="flex items-center justify-between border-b border-[#393B40] pb-3">
        <div>
          <span className="px-2 py-0.5 rounded bg-[#00CDD7]/20 text-[#00CDD7] font-mono text-[10px] font-bold">
            STEP 6 · DYNAMIC VIEWS & PARAMS (SPEC 01)
          </span>
          <h2 className="text-base font-bold text-white mt-1">
            단 하나의 템플릿 뷰로 무제한 동적 탭 생성 & params 주입
          </h2>
        </div>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="px-2.5 py-1 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-white font-medium"
        >
          초기화
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-[#25262A] border border-[#393B40] space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white">
            가상 파일 트리 (클릭 시 <code className="text-cyan-300">templateId: 'template-code-editor'</code> 복제 오픈)
          </span>
          <button
            type="button"
            onClick={() => {
              const id = `untitled-${counter}`;
              setCounter(c => c + 1);
              controller.openView(id, {
                templateId: 'template-code-editor',
                title: `Untitled-${counter}.ts`,
                badge: 'NEW',
                params: {
                  filePath: `scratch/Untitled-${counter}.ts`,
                  language: 'TypeScript',
                  code: `// 런타임 동적 생성 인스턴스 #${counter}\nexport const instanceId = '${id}';`
                }
              });
            }}
            className="px-2.5 py-1 rounded bg-[#3574F0] hover:bg-[#3574F0]/90 text-white font-semibold"
          >
            + 새 무제한 탭 생성
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {VIRTUAL_FILES.map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() =>
                controller.openView(f.id, {
                  templateId: 'template-code-editor',
                  title: f.title,
                  badge: f.badge,
                  params: {
                    filePath: f.filePath,
                    language: f.language,
                    code: f.code
                  }
                })
              }
              className="p-2.5 rounded-lg bg-[#141619] hover:bg-[#3574F0]/20 border border-[#393B40] hover:border-[#3574F0] text-left transition-all"
            >
              <div className="font-mono font-bold text-white">{f.title}</div>
              <div className="text-[10px] text-[#868A91] truncate mt-0.5">
                {f.filePath}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-emerald-400 font-semibold mb-1">// 1. views.ts (템플릿 1개만 등록)</div>
          <pre className="text-slate-300">{`export const STEP6_VIEWS = [
  { id: 'dynamic-spawner-guide', title: '파일 탐색기', component: DynamicSpawnerGuideView },
  {
    id: 'template-code-editor',
    title: 'PlayerController.ts',
    component: ParameterizedEditorView,
    params: { filePath: 'src/gameplay/PlayerController.ts', language: 'TypeScript' }
  }
];`}</pre>
        </div>

        <div className="rounded-xl bg-[#141619] border border-[#393B40] p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-cyan-400 font-semibold mb-1">// 2. 런타임 동적 오픈 & 메타데이터 패치 API</div>
          <pre className="text-slate-300">{`controller.openView('file-camera-rig', {
  templateId: 'template-code-editor',
  title: 'CameraRig.ts',
  params: { filePath: 'src/camera/CameraRig.ts', code: '...' }
});

// 열려 있는 탭의 제목/배지/파라미터 실시간 변경:
controller.updateView(viewId, { title: 'Renamed.ts', badge: 'MOD' });`}</pre>
        </div>
      </div>
    </div>
  );
}
