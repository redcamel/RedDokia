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
                className={`h-8 px-3 rounded-[7px] text-[12.5px] font-medium flex items-center gap-1.5 border transition-all ${
                  mode === 'row'
                    ? 'bg-[#3574F0] border-[#3574F0] text-white shadow-xs'
                    : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] hover:border-[var(--rd-accent)]/50'
                }`}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>type: &apos;row&apos; (좌/우 가로 분할)</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleMode('col')}
                className={`h-8 px-3 rounded-[7px] text-[12.5px] font-medium flex items-center gap-1.5 border transition-all ${
                  mode === 'col'
                    ? 'bg-[#3574F0] border-[#3574F0] text-white shadow-xs'
                    : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] hover:border-[var(--rd-accent)]/50'
                }`}
              >
                <Rows className="w-3.5 h-3.5" />
                <span>type: &apos;col&apos; (상/하 세로 분할)</span>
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
        <div className="p-6 h-full flex flex-col justify-center items-center text-center space-y-3.5">
          <div className="text-[12px] font-mono px-2.5 py-1 rounded-[6px] bg-[#00CDD7]/12 text-[#00CDD7] border border-[#00CDD7]/30">
            현재 방향: type = &apos;{mode}&apos;
          </div>
          <p className="text-[13px] text-[var(--rd-text-muted)] max-w-sm leading-[1.65]">
            상단 툴바·하단 상태바·좌우 엣지 스트립을 모두 끈 순수 그리드 모드입니다. 어떤 웹 앱 내부에도 가벼운 스플릿 뷰로 즉시 임베딩할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={() => controller.resetLayout()}
            className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
          >
            50 : 50 기본 비율로 초기화
          </button>
        </div>
      )
    }
  ];
}
