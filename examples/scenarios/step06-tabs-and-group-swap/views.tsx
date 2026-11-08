import React from 'react';
import { ArrowLeftRight, FileCode2, Layers, Move } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step06Views: RedDokiaViewSchema[] = [
  {
    id: 'alpha-1',
    title: 'Alpha 1 · Drag Guide',
    icon: ArrowLeftRight,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 06"
          title="다중 탭 드래그, 5-Zone 나침반(W×H HUD) & 그룹 통째 1:1 스왑"
          atomicFeature="Tab Drag vs Group Header Swap"
          description="개별 탭을 드래그하면 같은 그룹 내 순서 변경이나 5-Zone 분할 도킹(예상 픽셀 크기 HUD 포함)이 일어납니다. 반면 탭 바 우측의 빈 배경 공간을 잡고 다른 그룹 중앙(CENTER)에 놓으면 두 그룹의 전체 탭 묶음이 1:1로 맞바뀝니다(swapGroups)."
          apiTags={[
            'views: string[]',
            'activeView?: string',
            'controller.swapGroups(a, b)'
          ]}
          missions={[
            '개별 탭(Alpha 2, Alpha 3)을 좌/우로 드래그해 탭 순서를 바꿔보세요.',
            '탭을 우측 패널로 드래그할 때 뜨는 5-Zone 도킹 나침반과 실시간 픽셀 치수(예: 450 × 620 px)를 확인하세요.',
            '탭이 아닌 탭 바의 빈 배경 영역을 잡고 우측 그룹 중앙에 드롭하거나 아래 버튼을 눌러 두 그룹을 통째로 맞바꿔 보세요!'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => controller.swapGroups('group-alpha', 'group-beta')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Group Alpha ↔ Group Beta 통째 스왑 (swapGroups)</span>
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              초기 탭 배치 복원
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'alpha-2',
    title: 'Alpha 2 · Module.ts',
    icon: FileCode2,
    render: () => (
      <div className="p-5 text-[13px] space-y-2">
        <div className="font-mono font-semibold text-[#00CDD7]">Alpha 2 탭</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">이 탭을 잡고 우측 그룹의 TOP / BOTTOM / LEFT / RIGHT 존에 드롭해 보세요.</p>
      </div>
    )
  },
  {
    id: 'alpha-3',
    title: 'Alpha 3 · Styles.css',
    icon: Layers,
    render: () => (
      <div className="p-5 text-[13px] space-y-2">
        <div className="font-mono font-semibold text-[#00CDD7]">Alpha 3 탭</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">같은 탭 바 안에서 드래그하면 실시간 파란색 삽입 인디케이터와 함께 순서가 변경됩니다.</p>
      </div>
    )
  },
  {
    id: 'beta-1',
    title: 'Beta 1 · Preview',
    icon: Move,
    closable: false,
    render: ({ controller }) => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
        <div className="px-2.5 py-1 rounded-[6px] bg-[#E5A00D]/15 border border-[#E5A00D]/30 text-[#E5A00D] text-[12px] font-mono">
          Group Beta (beta-1, beta-2)
        </div>
        <p className="text-[13px] text-[var(--rd-text-muted)] max-w-xs leading-[1.65]">
          상단 탭 바에서 탭 오른쪽의 <strong className="text-[var(--rd-text-main)]">빈 헤더 공간</strong>을 드래그하여 좌측 그룹 중앙에 드롭하면 두 그룹의 모든 탭이 한 번에 맞바뀝니다.
        </p>
        <button
          type="button"
          onClick={() => controller.swapGroups('group-alpha', 'group-beta')}
          className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
        >
          좌측 그룹과 즉시 맞바꾸기
        </button>
      </div>
    )
  },
  {
    id: 'beta-2',
    title: 'Beta 2 · Output',
    icon: Layers,
    render: () => (
      <div className="p-5 text-[13px] space-y-2">
        <div className="font-mono font-semibold text-[#E5A00D]">Beta 2 탭</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">Group Beta에 속한 두 번째 탭입니다.</p>
      </div>
    )
  }
];
