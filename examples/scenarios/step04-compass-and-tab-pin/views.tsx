import React from 'react';
import { ArrowLeftRight, Compass, Layers, Move, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step04Views: RedDokiaViewSchema[] = [
  {
    id: 'compass-main-guide',
    title: '5-Zone Compass & Pin Lab',
    icon: Compass,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 04"
          specBadge="SPEC 07 · 08 · 32"
          title="Visual 5-Zone 도킹 나침반 HUD · 탭 삽입 핀 · 그룹 1:1 스왑"
          atomicFeature="DockCompassOverlay · Tab Insertion Pin · swapGroups"
          description="탭을 드래그하면 타깃 그룹 정중앙에 5-Zone 도킹 나침반(상/하/좌/우 분할 및 중앙 병합)과 화면 최외곽 4방향 Root Edge 독 버튼이 나타납니다. 또한 탭바 위로 드래그할 때는 전용 수직 삽입 핀(#3574F0)이 정확한 삽입 인덱스를 안내합니다."
          apiTags={[
            '5-Zone Compass HUD',
            '4 Root Edge Split',
            'Tab Insertion Pin',
            'swapGroups(a, b)'
          ]}
          missions={[
            '상단 탭("Draggable Tab #2")을 잡고 우측 그룹 본문 위로 드래그하여 중앙 5-Zone 도킹 나침반과 스프링 드롭 프리뷰를 확인해 보세요.',
            '탭을 잡고 우측 그룹의 탭바(Target A / Target B 사이) 위로 움직여 파란색 수직 탭 삽입 핀(#3574F0)을 확인해 보세요.',
            '탭이 아닌 "그룹 헤더의 빈 여백"을 잡고 반대편 그룹에 드롭하거나 아래 버튼을 눌러 두 그룹 전체를 1:1 스왑해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                controller.swapGroups('compass-group-alpha', 'compass-group-beta')
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>좌/우 그룹 통째 1:1 스왑 (swapGroups)</span>
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              초기 배치로 복원
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'compass-tab-2',
    title: 'Draggable Tab #2',
    icon: Move,
    badge: 'DRAG ME',
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)] leading-[1.65]">
        이 탭을 드래그하여 우측 그룹의 5-Zone 나침반이나 화면 최외곽(상/하/좌/우 끝단) Root Edge 구역에 드롭해 보세요.
      </div>
    )
  },
  {
    id: 'compass-tab-3',
    title: 'Draggable Tab #3',
    icon: Sparkles,
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        탭바 위에서 좌우로 드래그하면 전용 수직 삽입 핀이 표시됩니다.
      </div>
    )
  },
  {
    id: 'compass-target-a',
    title: 'Target Group A',
    icon: Layers,
    render: () => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-2">
        <div className="text-[13px] font-mono font-semibold text-[#00CDD7]">
          Drop Target Group (compass-group-beta)
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          좌측 그룹에서 탭을 이곳으로 드래그하면 정중앙에 5-Zone 도킹 나침반 HUD가 렌더링됩니다.
        </p>
      </div>
    )
  },
  {
    id: 'compass-target-b',
    title: 'Target Group B',
    icon: Layers,
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        보조 타깃 탭입니다.
      </div>
    )
  }
];
