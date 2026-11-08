import React from 'react';
import { FileCode2, Layers, ShieldAlert, Trash2 } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step04Views: RedDokiaViewSchema[] = [
  {
    id: 'stage-doc-main',
    title: 'CenterStage_Guide.tsx',
    icon: ShieldAlert,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 04"
          specBadge="SPEC 04 · CenterStage"
          title="보호된 메인 작업 영역 (centerStage: true 불변성 & Auto-Prune)"
          atomicFeature="centerStage: true vs Auto-Prune"
          description="일반 그룹은 마지막 탭이 닫히면 트리에서 즉시 자동 정리(Auto-Prune)되지만, centerStage: true가 선언된 메인 스테이지는 모든 탭을 닫아도 그룹 노드가 절대 파괴되지 않습니다."
          apiTags={['centerStage: true', 'emptyBehavior: keep | prune']}
          missions={[
            '좌측 그룹의 탭 2개(Tool A, Tool B)를 모두 닫아 좌측 그룹이 트리에서 즉시 소멸(Auto-Prune)되는 것을 확인해 보세요.',
            '아래 "CenterStage 모든 탭 닫기" 버튼을 클릭해 모든 문서 탭이 닫혀도 중앙 영역은 유지됨을 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                controller.closeView('stage-doc-sub');
                controller.closeView('stage-doc-main');
              }}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>CenterStage 모든 탭 닫기</span>
            </button>
            <button
              type="button"
              onClick={() => {
                controller.closeView('ephemeral-tool-1');
                controller.closeView('ephemeral-tool-2');
              }}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300"
            >
              좌측 일반 그룹 탭 모두 닫기 (Auto-Prune)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
            >
              레이아웃 복원
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'stage-doc-sub',
    title: 'Secondary_Doc.ts',
    icon: FileCode2,
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        보조 문서 탭입니다.
      </div>
    )
  },
  {
    id: 'ephemeral-tool-1',
    title: 'Tool A (Auto-Prune)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)]">
        Tool A와 Tool B를 모두 닫으면 이 좌측 그룹은 자동으로 트리에서 제거됩니다.
      </div>
    )
  },
  {
    id: 'ephemeral-tool-2',
    title: 'Tool B (Auto-Prune)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)]">
        × 버튼을 눌러 탭을 닫아보세요.
      </div>
    )
  }
];
