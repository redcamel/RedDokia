import React from 'react';
import { History, Layers, RotateCcw, RotateCw } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step18Views: RedDokiaViewSchema[] = [
  {
    id: 'tm-guide-main',
    title: 'Layout Time-Machine (Alt+Z)',
    icon: History,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 18"
          specBadge="SPEC 29 · Layout Time-Machine"
          title="30단계 링 버퍼 레이아웃 타임머신 (Alt+Z Undo / Alt+Shift+Z Redo)"
          atomicFeature="undoLayout · redoLayout · canUndoLayout · canRedoLayout"
          description="사용자가 탭을 분할하거나 패널을 접거나 플로팅 창을 띄우는 모든 구조적 레이아웃 변경은 30단계 Ring Buffer에 자동 스냅샷으로 기록되어 Alt+Z(Undo) 및 Alt+Shift+Z(Redo)로 언제든 되돌릴 수 있습니다."
          apiTags={[
            'undoLayout() / Alt+Z',
            'redoLayout() / Alt+Shift+Z',
            'canUndoLayout()',
            'canRedoLayout()'
          ]}
          telemetry={
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
              <span className="text-[#00CDD7]">
                ● canUndoLayout(): {String(controller.canUndoLayout())} · canRedoLayout():{' '}
                {String(controller.canRedoLayout())}
              </span>
              <span className="text-emerald-400">
                단축키: Alt+Z / Alt+Shift+Z
              </span>
            </div>
          }
          missions={[
            '아래 "좌측 패널 토글" 또는 "우측으로 탭 분할" 버튼을 클릭해 레이아웃을 변경해 보세요.',
            '"Undo Layout (Alt+Z)"와 "Redo Layout (Alt+Shift+Z)" 버튼을 눌러 레이아웃 타임트래블을 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.toggleLeftColumn()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              1. 좌측 패널 토글 (히스토리 생성)
            </button>
            <button
              type="button"
              onClick={() => controller.splitGroup('tm-center-stage', 'horizontal')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              2. 우측으로 탭 분할 (히스토리 생성)
            </button>
            <button
              type="button"
              disabled={!controller.canUndoLayout()}
              onClick={() => controller.undoLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] disabled:opacity-40 border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Undo Layout (Alt+Z)</span>
            </button>
            <button
              type="button"
              disabled={!controller.canRedoLayout()}
              onClick={() => controller.redoLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 disabled:opacity-40 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Redo Layout (Alt+Shift+Z)</span>
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'tm-draggable-doc',
    title: 'Draggable_History_Doc.ts',
    icon: Layers,
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        이 탭을 드래그해 분할한 뒤 <code>Alt+Z</code>를 눌러 분할 전 상태로 되돌려 보세요!
      </div>
    )
  },
  {
    id: 'tm-side-panel',
    title: 'History Sidebar',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)]">
        사이드바 접기/펼치기 상태도 레이아웃 타임머신 히스토리에 기록됩니다.
      </div>
    )
  }
];
