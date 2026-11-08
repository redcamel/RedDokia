import React from 'react';
import { History, Layers, RotateCcw, RotateCw, Smartphone } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step13Views: RedDokiaViewSchema[] = [
  {
    id: 'resp-guide-center',
    title: 'Responsive & Time-Machine Lab',
    icon: History,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 13"
          specBadge="SPEC 28 · 29 · Auto-Collapse & Undo/Redo"
          title="반응형 자동 축소 엔진 (Responsive Collapse) & 레이아웃 타임머신 (Alt+Z)"
          atomicFeature="responsiveCollapse · undoLayout (Alt+Z) · redoLayout"
          description="컨테이너 폭이 좁아지면 우선순위(우측 < 920px → 좌측 < 680px → 하단 < 480px)에 따라 사이드바가 자동 축소되며, 폭이 다시 넓어지면 +32px 히스테리시스 버퍼를 거쳐 자동 복원됩니다. 또한 모든 레이아웃 조작은 30단계 링 버퍼에 기록되어 Alt+Z / Alt+Shift+Z로 즉시 되돌릴 수 있습니다."
          apiTags={[
            'responsiveCollapse',
            'undoLayout() / Alt+Z',
            'redoLayout() / Alt+Shift+Z',
            'canUndo / canRedo'
          ]}
          telemetry={
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
              <span className="text-[#00CDD7]">
                ● Time-Machine 상태 — canUndo: {String(controller.canUndoLayout())} · canRedo:{' '}
                {String(controller.canRedoLayout())}
              </span>
              <span className="text-emerald-400">
                단축키: Alt+Z (Undo) / Alt+Shift+Z (Redo)
              </span>
            </div>
          }
          missions={[
            '상단 바의 "컨테이너 폭 시뮬레이터 슬라이더"를 850px → 620px → 450px로 줄여 우측 → 좌측 → 하단 독이 차례대로 자동 접히고, 다시 늘렸을 때 자동 복원되는지 확인해 보세요.',
            '패널을 토글하거나 탭을 드래그해 분할한 뒤, 아래의 Undo(Alt+Z) / Redo(Alt+Shift+Z) 버튼을 눌러 이전 레이아웃으로 즉시 타임트래블해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!controller.canUndoLayout()}
              onClick={() => controller.undoLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] disabled:opacity-40 border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Undo Layout (Alt+Z)</span>
            </button>
            <button
              type="button"
              disabled={!controller.canRedoLayout()}
              onClick={() => controller.redoLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 disabled:opacity-40 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5 transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Redo Layout (Alt+Shift+Z)</span>
            </button>
            <button
              type="button"
              onClick={() => controller.toggleLeftColumn()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              좌측 패널 수동 토글 (히스토리 기록됨)
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'resp-extra-doc',
    title: 'Draggable_History_Test.ts',
    icon: Layers,
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        이 탭을 드래그해 분할한 뒤 <code>Alt+Z</code>를 눌러 즉시 분할 전 상태로 되돌려 보세요!
      </div>
    )
  },
  {
    id: 'resp-view-left',
    title: 'Left (< 680px Auto-Hide)',
    icon: Smartphone,
    render: () => (
      <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">
        컨테이너 폭이 <b>680px 미만</b>이 되면 자동으로 접히고, <b>712px 이상</b>이 되면 자동 복원됩니다.
      </div>
    )
  },
  {
    id: 'resp-view-right',
    title: 'Right (< 920px Auto-Hide)',
    icon: Smartphone,
    render: () => (
      <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">
        컨테이너 폭이 <b>920px 미만</b>이 되면 1순위로 자동 접히고, <b>952px 이상</b>이 되면 자동 복원됩니다.
      </div>
    )
  },
  {
    id: 'resp-view-bottom',
    title: 'Bottom (< 480px Auto-Hide)',
    icon: Smartphone,
    render: () => (
      <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">
        컨테이너 높이가 <b>480px 미만</b>일 때 자동 접힙니다.
      </div>
    )
  }
];
