import React from 'react';
import { AppWindow, Layers, Maximize2, Move } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step12Views: RedDokiaViewSchema[] = [
  {
    id: 'float-guide',
    title: 'Floating Window Control',
    icon: AppWindow,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 12"
          title="플로팅 윈도우 (8방향 리사이즈 & 플로팅 다중 탭 드래그 병합)"
          atomicFeature="controller.floatView(id, rect)"
          description="패널을 그리드 밖으로 분리해 플로팅 윈도우로 띄울 수 있습니다(SPEC 14). 플로팅 창 역시 단일 평면 뷰 포털 위에서 동작하므로 Zero-Unmount가 보장되며, 상/하/좌/우 및 4개 대각선 모서리(8방향) 리사이즈와 다른 탭을 플로팅 창 위로 드래그하여 다중 탭으로 병합하는 기능을 완벽히 지원합니다."
          apiTags={[
            'controller.floatView(id, rect)',
            '8-Way Resize (n/s/e/w/nw/ne/sw/se)',
            'Floating Multi-Tab Merge'
          ]}
          missions={[
            '아래 [Preview A 플로팅 창으로 띄우기] 버튼을 누른 뒤, 플로팅 창의 8방향 테두리와 모서리를 잡고 크기를 조절해 보세요.',
            '그리드에 남아 있는 [Preview B] 탭을 마우스로 잡고, 떠 있는 플로팅 창 내부로 드래그 앤 드롭하여 하나의 플로팅 창에 2개 탭으로 병합해 보세요!',
            '플로팅 창의 탭을 다시 잡고 메인 그리드로 드래그하면 언제든 재도킹됩니다.'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() =>
                controller.floatView('float-candidate-1', {
                  x: 160,
                  y: 120,
                  width: 440,
                  height: 300
                })
              }
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <AppWindow className="w-3.5 h-3.5" />
              <span>Preview A 플로팅 창으로 띄우기</span>
            </button>
            <button
              type="button"
              onClick={() =>
                controller.floatView('float-candidate-2', {
                  x: 240,
                  y: 180,
                  width: 420,
                  height: 280
                })
              }
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              Preview B 플로팅 창으로 띄우기
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              모두 그리드로 재도킹 (초기화)
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'float-candidate-1',
    title: 'Preview A (Float Me!)',
    icon: Maximize2,
    badge: 'FLOAT',
    render: ({ controller }) => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
        <Maximize2 className="w-8 h-8 text-[#00CDD7]" />
        <div className="text-[14px] font-semibold">Preview A — 플로팅 & 8방향 리사이즈 테스트</div>
        <p className="text-[13px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          플로팅 상태일 때 상/하/좌/우 및 대각선 모서리 8방향으로 크기를 조절할 수 있고, 다른 탭을 이 창 위로 드롭해 병합할 수 있습니다.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              controller.floatView('float-candidate-1', {
                x: 160,
                y: 120,
                width: 440,
                height: 300
              })
            }
            className="h-8 px-3 rounded-[7px] bg-[#3574F0] hover:bg-[#2E65D8] text-white text-[12.5px] font-medium transition-colors"
          >
            플로팅 창으로 분리
          </button>
          <button
            type="button"
            onClick={() =>
              controller.dockViewToTarget('float-candidate-1', 'group-float-guide', 'center')
            }
            className="h-8 px-3 rounded-[7px] bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] text-[12.5px] font-medium transition-colors"
          >
            메인 그리드로 복귀
          </button>
        </div>
      </div>
    )
  },
  {
    id: 'float-candidate-2',
    title: 'Preview B (Merge into Float)',
    icon: Layers,
    render: () => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3">
        <Layers className="w-8 h-8 text-[#E5A00D]" />
        <div className="text-[14px] font-semibold">Preview B — 플로팅 창으로 드래그해 병합해 보세요!</div>
        <p className="text-[13px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          Preview A가 플로팅 창으로 떠 있을 때, 이 탭을 마우스로 잡고 플로팅 창 위로 드롭하면 하나의 플로팅 창 안에 멀티 탭으로 합쳐집니다.
        </p>
      </div>
    )
  },
  {
    id: 'float-inspector',
    title: 'Auxiliary Grid Panel',
    icon: Move,
    closable: false,
    render: () => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-2.5">
        <Move className="w-7 h-7 text-[#57965C]" />
        <div className="text-[14px] font-semibold">그리드 도킹 타겟 영역</div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          플로팅 창의 탭을 다시 잡고 이 패널의 상/하/좌/우/중앙으로 드래그하면 언제든 그리드로 재도킹됩니다.
        </p>
      </div>
    )
  }
];
