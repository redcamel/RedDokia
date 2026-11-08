import React from 'react';
import { Compass, Grid, Maximize2, Move } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step02Views: RedDokiaViewSchema[] = [
  {
    id: 'quad-tl',
    title: 'Quad 1 · Top-Left (Guide)',
    icon: Grid,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 02"
          title="중첩 그리드 & 2D 십자(+) 코너 4방향 동시 리사이즈"
          atomicFeature="Nested row/col & 2D Corner Sash"
          description="row와 col을 재귀적으로 중첩하면 CAD/3D 툴 스타일의 다중 뷰포트가 만들어집니다. 가로·세로 분할선이 만나는 교차점(Corner Sash)을 잡고 대각선으로 움직이면 4개 패널이 Zero-Allocation으로 동시에 리사이즈됩니다."
          apiTags={['Nested children', '2D Corner Sash (+)', 'dockViewToRootEdge']}
          missions={[
            '4개 패널이 만나는 정중앙 십자(+) 교차점에 마우스를 올리고 대각선으로 드래그해 보세요.',
            '아무 탭이나 잡고 화면 맨 바깥쪽 테두리(상/하/좌/우 끝 18px)로 드래그하면 전체 폭을 가로지르는 Root-Edge 분할이 일어납니다.',
            '아래 버튼을 눌러 Quad 4 뷰를 화면 최우측 Root-Edge로 즉시 분할해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => controller.dockViewToRootEdge('quad-br', 'right')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white transition-colors"
            >
              Quad 4를 최우측 Root-Edge로 분할
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              2×2 쿼드 뷰 원상 복구
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'quad-tr',
    title: 'Quad 2 · Top-Right (Perspective)',
    icon: Compass,
    render: () => (
      <div className="p-5 h-full flex flex-col items-center justify-center text-center space-y-2.5">
        <Compass className="w-7 h-7 text-[#00CDD7]" />
        <div className="text-[14px] font-semibold tracking-tight">Top-Right Viewport</div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          좌하단 교차점을 드래그하면 이 뷰포트의 폭과 높이가 동시에 조절됩니다.
        </p>
      </div>
    )
  },
  {
    id: 'quad-bl',
    title: 'Quad 3 · Bottom-Left (Front Ortho)',
    icon: Move,
    render: () => (
      <div className="p-5 h-full flex flex-col items-center justify-center text-center space-y-2.5">
        <Move className="w-7 h-7 text-[#E5A00D]" />
        <div className="text-[14px] font-semibold tracking-tight">Bottom-Left Viewport</div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          우상단 교차점을 드래그하여 4개 뷰의 비율을 한 번에 바꿔 보세요.
        </p>
      </div>
    )
  },
  {
    id: 'quad-br',
    title: 'Quad 4 · Bottom-Right (Right Ortho)',
    icon: Maximize2,
    render: () => (
      <div className="p-5 h-full flex flex-col items-center justify-center text-center space-y-2.5">
        <Maximize2 className="w-7 h-7 text-[#57965C]" />
        <div className="text-[14px] font-semibold tracking-tight">Bottom-Right Viewport</div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          이 탭을 화면 맨 오른쪽 끝 테두리로 드래그하면 전체 높이를 차지하는 Root-Edge 컬럼으로 분리됩니다.
        </p>
      </div>
    )
  }
];
