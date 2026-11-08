import React from 'react';
import { Columns, SplitSquareHorizontal } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step01Views: RedDokiaViewSchema[] = [
  {
    id: 'basic-split-guide',
    title: 'Left Panel · Basic Split Guide',
    icon: Columns,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 01"
          specBadge="SPEC 01 · 26"
          title="기초 2분할 (row / col) & Sash 더블클릭 균등 분할"
          atomicFeature="type: 'row' | 'col' · Equalize"
          description="가장 단순한 선언적 레이아웃 스키마입니다. type: 'row'(좌우 분할) 또는 'col'(상하 분할)과 자식 그룹의 weight(또는 size)만 선언하면 즉시 120fps Direct-DOM 분할 레이아웃이 구동됩니다."
          apiTags={["type: 'row' | 'col'", 'weight / size', 'Double-Click Equalize']}
          missions={[
            '중앙 수직 분할선(Sash)을 좌우로 드래그하여 120fps 리사이즈를 체험해 보세요.',
            '분할선(Sash)을 더블클릭하여 좌/우 패널을 즉시 50:50 균등 비율(Equalize)로 맞추어 보세요.',
            '우측 상단 그룹 헤더의 분할 아이콘을 클릭해 런타임에 패널을 추가 분할해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.equalizeSplit('root-split')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
            >
              50:50 균등 분할 (equalizeSplit)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              초기 비율 리셋
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'basic-split-preview',
    title: 'Right Panel · Live Area',
    icon: SplitSquareHorizontal,
    closable: false,
    render: ({ width, height }) => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-2">
        <div className="text-[13px] font-mono font-semibold text-[#00CDD7]">
          Right Panel ({Math.round(width)}px × {Math.round(height)}px)
        </div>
        <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          상단/하단 쉘 바를 모두 숨긴 순수 미니멀 도킹 컨테이너 모드(<code>showTopBar=false</code>)입니다.
        </p>
      </div>
    )
  }
];
