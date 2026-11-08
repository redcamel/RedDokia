import React from 'react';
import { Compass, Grid, Layers, Maximize2 } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step01Views: RedDokiaViewSchema[] = [
  {
    id: 'quad-guide-tl',
    title: 'Quad A · Declarative Grid Guide',
    icon: Grid,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 01"
          specBadge="SPEC 01 · 02 · 26"
          title="선언적 중첩 그리드 (row/col) & 2D 십자(+) 코너 리사이즈"
          atomicFeature="type: 'row' | 'col' · 2D Corner Sash"
          description="RedDokia의 레이아웃은 직관적인 row(가로 분할)와 col(세로 분할) JSON 트리로 선언됩니다. 수직·수평 분할선이 교차하는 중앙 지점에는 2D 십자(+) 코너 핸들이 자동 생성되어 4개 패널을 대각선으로 동시에 리사이즈할 수 있습니다."
          apiTags={[
            "type: 'row' | 'col'",
            '2D Corner Sash (+)',
            'Double-Click Equalize',
            '120ms Hover Intent'
          ]}
          missions={[
            '4개 패널이 만나는 정중앙 교차점(+)에 마우스를 올리고 대각선으로 드래그해 4분면을 동시에 리사이즈해 보세요.',
            '임의의 분할선(Sash)을 더블클릭하여 인접한 두 패널을 즉시 50:50 비율로 균등 정렬(Equalize)해 보세요.',
            '분할선 위에 마우스를 120ms 이상 머물렀을 때 부드럽게 점등되는 하이라이트(SPEC 26)를 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
            >
              초기 2×2 비율로 리셋
            </button>
          </div>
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
          Top-Right Quadrant (weight: 45)
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          좌하단 모서리의 2D 교차점(+)을 잡고 움직이면 가로·세로 축이 120fps Direct-DOM 방식으로 동시에 계산됩니다.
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
          Bottom-Left Quadrant (weight: 45)
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          상단 분할선(Sash)을 더블클릭하면 상/하 패널의 높이가 즉시 50:50으로 균등 분배됩니다.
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
          Bottom-Right Quadrant (weight: 55)
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          리사이즈 도중에는 React 리렌더링이 발생하지 않으며 CSS 변수와 인라인 좌표만 Zero-GC로 갱신됩니다.
        </p>
      </div>
    )
  }
];
