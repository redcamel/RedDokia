import React from 'react';
import { Trash2 } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const StageDocMainPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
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
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => {
            controller.closeView('stage-doc-sub');
            controller.closeView('stage-doc-main');
          }}
          className="bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300"
        >
          <Trash2 className="w-4 h-4" />
          <span>CenterStage 모든 탭 닫기</span>
        </button>
        <button
          type="button"
          onClick={() => {
            controller.closeView('ephemeral-tool-1');
            controller.closeView('ephemeral-tool-2');
          }}
          className="bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300"
        >
          좌측 일반 그룹 탭 모두 닫기 (Auto-Prune)
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
        >
          레이아웃 복원
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const StageDocSubPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">CenterStage Document #2</span>
    <div className="lab-surface-title">Secondary_Doc.ts</div>
    <p className="lab-surface-text">
      중앙 메인 스테이지에 배치된 보조 문서 탭입니다.
    </p>
  </div>
);

export const EphemeralTool1Panel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Auto-Prune Group</span>
    <div className="lab-surface-title">Ephemeral Tool A</div>
    <p className="lab-surface-text">
      Tool A와 Tool B를 모두 닫으면 이 좌측 그룹은 자동으로 트리에서 제거됩니다.
    </p>
  </div>
);

export const EphemeralTool2Panel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Auto-Prune Group</span>
    <div className="lab-surface-title">Ephemeral Tool B</div>
    <p className="lab-surface-text">
      상단 탭의 × 버튼을 눌러 탭을 닫아보세요.
    </p>
  </div>
);
