import React from 'react';
import { Columns, Rows } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export function createStep01Views(
  mode: 'row' | 'col',
  onToggleMode: (next: 'row' | 'col') => void
): RedDokiaViewSchema[] {
  return [
    {
      id: 'pane-a',
      title: 'Pane A (Primary)',
      icon: Columns,
      closable: false,
      render: () => (
        <div className="p-5 h-full overflow-auto">
          <StepMissionCard
            stepNumber="STEP 01"
            title="기초 2분할 선언 (row / col) & 미니멀 쉘"
            atomicFeature="type: 'row' | 'col'"
            description="RedDokia의 가장 작은 시작점입니다. 불필요한 ID나 내부 속성을 적을 필요 없이 type: 'row'(좌/우) 또는 type: 'col'(상/하)과 views 배열만 선언하면 즉시 120fps 분할 그리드가 생성됩니다."
            apiTags={["type: 'row' | 'col'", 'views: string[]', 'showTopBar={false}']}
            missions={[
              '두 패널 사이의 분할선(Sash)을 드래그하여 비율을 조절해 보세요.',
              '분할선을 더블클릭하면 즉시 50 : 50 균등 비율(equalizeSplit)로 정렬됩니다.',
              '아래 버튼을 눌러 가로 분할(row)과 세로 분할(col)을 즉시 전환해 보세요.'
            ]}
          >
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onToggleMode('row')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                  mode === 'row'
                    ? 'bg-[#3574F0] border-[#3574F0] text-white'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>type: 'row' (좌/우 가로 분할)</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleMode('col')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                  mode === 'col'
                    ? 'bg-[#3574F0] border-[#3574F0] text-white'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <Rows className="w-3.5 h-3.5" />
                <span>type: 'col' (상/하 세로 분할)</span>
              </button>
            </div>
          </StepMissionCard>
        </div>
      )
    },
    {
      id: 'pane-b',
      title: 'Pane B (Secondary)',
      icon: Rows,
      closable: false,
      render: ({ controller }) => (
        <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3">
          <div className="text-xs font-mono px-2.5 py-1 rounded bg-[#00CDD7]/15 text-[#00CDD7] border border-[#00CDD7]/30">
            현재 방향: type = &apos;{mode}&apos;
          </div>
          <p className="text-xs opacity-75 max-w-sm leading-relaxed">
            상단 툴바·하단 상태바·좌우 엣지 스트립을 모두 끈 순수 그리드 모드입니다. 어떤 웹 앱 내부에도 가벼운 스플릿 뷰로 즉시 임베딩할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={() => controller.resetLayout()}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15"
          >
            50 : 50 기본 비율로 초기화
          </button>
        </div>
      )
    }
  ];
}
