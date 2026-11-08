import React from 'react';
import { Code2, PlusCircle, Sparkles, Terminal } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

let spawnSeq = 1;

export const step11Views: RedDokiaViewSchema[] = [
  {
    id: 'dynamic-spawner-guide',
    title: 'Dynamic View Factory',
    icon: Sparkles,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 11"
          specBadge="SPEC 13 · Dynamic View & params"
          title="런타임 무제한 동적 뷰 생성 (templateId · registerView · ctx.params)"
          atomicFeature="openView(id, { templateId, params })"
          description="사전에 정적 배열로 모든 탭을 정의할 필요 없이, 단일 뷰 템플릿(templateId)이나 런타임 registerView() 호출만으로 서로 다른 params 페이로드를 가진 에디터·터미널·차트 탭을 무제한 동적 생성할 수 있습니다."
          apiTags={[
            'templateId',
            'params: Record<string, unknown>',
            'registerView(schema)'
          ]}
          missions={[
            '아래 버튼들을 클릭해 동일한 템플릿("dynamic-instance-template")에 서로 다른 params 데이터를 주입한 새 탭들을 연속으로 생성해 보세요.',
            '생성된 동적 탭들을 드래그하여 화면을 분할하거나 F2 키로 이름을 바꾸어 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            {[
              { lang: 'WGSL', env: 'WebGPU Compute Kernel', badge: 'GPU' },
              { lang: 'TypeScript', env: 'Docking Geometry Worker', badge: 'TS' },
              { lang: 'Rust/WASM', env: 'Physics RigidBody Sim', badge: 'WASM' }
            ].map(preset => (
              <button
                key={preset.lang}
                type="button"
                onClick={() => {
                  const idx = spawnSeq++;
                  controller.openView(`dyn-tab-${idx}`, {
                    templateId: 'dynamic-instance-template',
                    title: `${preset.lang}_Instance_${idx}`,
                    badge: preset.badge,
                    renamable: true,
                    targetGroupId: 'dynamic-spawner-stage',
                    params: {
                      instanceId: idx,
                      language: preset.lang,
                      environment: preset.env,
                      createdAt: new Date().toLocaleTimeString()
                    }
                  });
                }}
                className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ Spawn {preset.lang} Tab</span>
              </button>
            ))}
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'dynamic-instance-template',
    title: 'Dynamic Template',
    icon: Code2,
    renamable: true,
    render: ({ viewId, viewSpec, params }) => {
      const title = viewSpec?.title || viewId;
      return (
        <div className="p-4 font-mono text-[12.5px] space-y-2.5">
          <div className="text-[#00CDD7] font-semibold">
            Dynamic Instance: {title} (id: {viewId})
          </div>
          <pre className="p-3 rounded-lg bg-[#0B0D13] border border-[var(--rd-border)] text-[#D5DBE6] leading-[1.65]">
            {JSON.stringify(params ?? {}, null, 2)}
          </pre>
        </div>
      );
    }
  }
];
