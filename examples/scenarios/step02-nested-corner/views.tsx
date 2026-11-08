import React from 'react';
import { Compass, Grid, Layers, Maximize2 } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step02Views: RedDokiaViewSchema[] = [
  {
    id: 'quad-guide-tl',
    title: 'Quad A · 2D Corner Guide',
    icon: Grid,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 02"
          specBadge="SPEC 02 · 2D Corner Sash"
          title="중첩 그리드 (2×2) & 2D 십자(+) 코너 동시 리사이즈"
          atomicFeature="Nested Grid · 2D Corner Sash (+)"
          description="row와 col을 중첩해 2×2 쿼드 뷰포트를 구성하면, 가로·세로 분할선이 만나는 중앙 교차점에 14×14px 크기의 2D 십자(+) 코너 리사이즈 핸들이 자동 생성되어 4개 뷰포트를 대각선으로 동시에 조절할 수 있습니다."
          apiTags={['Nested row/col', '2D Corner Sash (+)', '120fps Direct-DOM']}
          missions={[
            '4개 패널이 만나는 정중앙 교차점(+)을 마우스로 잡고 대각선으로 드래그해 4분면을 동시에 리사이즈해 보세요.',
            '각 분할선을 더블클릭하여 인접 패널을 50:50으로 정렬해 보세요.'
          ]}
        >
          <button
            type="button"
            onClick={() => controller.resetLayout()}
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
          >
            초기 2×2 쿼드 비율로 리셋
          </button>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'quad-panel-tr',
    title: 'Quad B · Top Right',
    icon: Compass,
    closable: false,
    render: () => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-2">
        <div className="text-[13px] font-mono font-semibold text-[#00CDD7]">
          Top-Right Quadrant
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs">
          좌하단 모서리의 교차점(+)을 드래그하면 가로·세로 분할 축이 동시에 갱신됩니다.
        </p>
      </div>
    )
  },
  {
    id: 'quad-panel-bl',
    title: 'Quad C · Bottom Left',
    icon: Layers,
    closable: false,
    render: () => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-2">
        <div className="text-[13px] font-mono font-semibold text-[#70A7FF]">
          Bottom-Left Quadrant
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs">
          3D 모델링 도구나 CAD의 4분할 뷰포트(Top / Front / Side / Perspective) 구현에 최적화되어 있습니다.
        </p>
      </div>
    )
  },
  {
    id: 'quad-panel-br',
    title: 'Quad D · Bottom Right',
    icon: Maximize2,
    closable: false,
    render: () => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-2">
        <div className="text-[13px] font-mono font-semibold text-emerald-400">
          Bottom-Right Quadrant
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs">
          드래그 중 React 리렌더링 0회로 120fps 응답성을 유지합니다.
        </p>
      </div>
    )
  }
];
