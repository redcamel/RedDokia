import React from 'react';
import { FileCode2, Layers, ShieldAlert, Trash2 } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step03Views: RedDokiaViewSchema[] = [
  {
    id: 'stage-doc-main',
    title: 'CenterStage_Guide.tsx',
    icon: ShieldAlert,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 03"
          specBadge="SPEC 04 · CenterStage Invariance"
          title="보호된 메인 작업 영역 (centerStage: true 불변성 & Auto-Prune)"
          atomicFeature="centerStage: true vs Auto-Prune"
          description="일반 도구 그룹은 마지막 탭이 닫히는 순간 빈 껍데기가 남지 않도록 레이아웃 트리에서 자동 제거(Auto-Prune)됩니다. 반면 centerStage: true로 지정된 메인 문서 영역은 모든 탭을 닫아도 그룹 노드가 절대 파괴되지 않고 워크벤치 중심을 지킵니다."
          apiTags={['centerStage: true', 'Auto-Prune Empty Groups', 'closeView(id)']}
          missions={[
            '좌측 도구 그룹의 탭 2개(Tool A, Tool B)를 모두 닫아 좌측 그룹 자체가 트리에서 즉시 사라지는(Auto-Prune) 것을 확인해 보세요.',
            '아래 "CenterStage 모든 탭 닫기" 버튼을 클릭해 모든 문서 탭이 닫혀도 중앙 스테이지 컨테이너는 파괴되지 않고 유지됨을 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                controller.closeView('stage-doc-sub');
                controller.closeView('stage-doc-main');
              }}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300 flex items-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>CenterStage 모든 탭 닫기 테스트</span>
            </button>
            <button
              type="button"
              onClick={() => {
                controller.closeView('ephemeral-tool-1');
                controller.closeView('ephemeral-tool-2');
              }}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 transition-colors"
            >
              좌측 일반 그룹 탭 모두 닫기 (Auto-Prune)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
            >
              모든 탭 & 레이아웃 복원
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
    render: ({ controller }) => (
      <div className="p-4 text-[13px] space-y-3">
        <p className="text-[var(--rd-text-muted)]">
          이 탭과 옆의 가이드 탭을 모두 닫아도 <code>centerStage: true</code> 그룹은 사라지지 않습니다.
        </p>
        <button
          type="button"
          onClick={() => controller.activateView('stage-doc-main')}
          className="h-7 px-3 rounded bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#70A7FF] text-[12px]"
        >
          가이드 탭으로 돌아가기
        </button>
      </div>
    )
  },
  {
    id: 'ephemeral-tool-1',
    title: 'Tool A (Auto-Prune)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)] leading-[1.6]">
        일반 그룹(<code>centerStage</code> 미지정)에 속한 탭입니다. Tool A와 Tool B를 모두 닫으면 이 좌측 그룹은 즉시 소멸하고 우측 CenterStage가 전체 너비를 차지합니다.
      </div>
    )
  },
  {
    id: 'ephemeral-tool-2',
    title: 'Tool B (Auto-Prune)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)] leading-[1.6]">
        × 버튼을 눌러 탭을 닫아보세요.
      </div>
    )
  }
];
