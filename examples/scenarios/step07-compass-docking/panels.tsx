import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const CompassMainGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
    <StepMissionCard
      stepNumber="STEP 07"
      specBadge="SPEC 07 · 08 · 32 · 43"
      title="Visual 5-Zone 도킹 나침반 HUD · 탭 삽입 핀 · 그룹 1:1 스왑"
      atomicFeature="DockCompassOverlay · Tab Pin · swapGroups · Escape Cancel"
      description="탭을 드래그하면 타깃 그룹 정중앙에 5-Zone 도킹 나침반(상/하/좌/우 분할 및 중앙 병합)과 화면 최외곽 4방향 Root Edge 독 버튼이 나타납니다. 탭바 위로 드래그할 때는 전용 수직 삽입 핀(#3574F0)이 정확한 삽입 인덱스를 표시하며, Escape 키로 드래그를 즉시 취소할 수 있습니다."
      apiTags={[
        '5-Zone Compass HUD',
        'Tab Insertion Pin',
        'swapGroups(a, b)',
        'Escape Cancel'
      ]}
      missions={[
        '상단 탭("Draggable Tab #2")을 잡고 우측 그룹 본문 위로 드래그하여 중앙 5-Zone 도킹 나침반을 확인해 보세요.',
        '우측 그룹의 탭바(Target A / Target B 사이) 위로 드래그하여 파란색 수직 탭 삽입 핀(#3574F0)을 확인해 보세요.',
        '그룹 헤더의 빈 여백을 잡고 반대편 그룹에 드롭하거나 아래 버튼으로 두 그룹 전체를 1:1 스왑해 보세요.'
      ]}
    >
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() =>
            controller.swapGroups('compass-group-alpha', 'compass-group-beta')
          }
          className="bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
        >
          <ArrowLeftRight className="w-4 h-4" />
          <span>좌/우 그룹 통째 1:1 스왑 (swapGroups)</span>
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const CompassTab2Panel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Drag Source Tab #2</span>
    <div className="lab-surface-title">Draggable Tab #2</div>
    <p className="lab-surface-text">
      이 탭을 드래그하여 우측 그룹의 5-Zone 나침반이나 화면 최외곽 4방향 Root Edge 구역에 드롭해 보세요.
    </p>
  </div>
);

export const CompassTab3Panel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Drag Source Tab #3</span>
    <div className="lab-surface-title">Draggable Tab #3</div>
    <p className="lab-surface-text">
      탭바 위에서 좌우로 드래그하면 전용 수직 삽입 핀(#3574F0)이 표시됩니다.
    </p>
  </div>
);

export const CompassTargetAPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-center">
    <span className="lab-surface-badge">5-Zone Drop Target</span>
    <div className="lab-surface-title">Target Group A</div>
    <p className="lab-surface-text">
      좌측 그룹에서 탭을 이곳으로 드래그하면 정중앙에 5-Zone 도킹 나침반 HUD가 렌더링됩니다.
    </p>
  </div>
);

export const CompassTargetBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Target Group B</span>
    <div className="lab-surface-title">Secondary Target Tab</div>
    <p className="lab-surface-text">우측 그룹의 보조 타깃 탭입니다.</p>
  </div>
);
