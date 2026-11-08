import React from 'react';
import {
  FolderTree,
  Layers,
  ListChecks,
  PanelBottom,
  Sliders,
  Sparkles
} from 'lucide-react';
import type { EdgeSlot, RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const SLOTS: { slot: EdgeSlot; label: string }[] = [
  { slot: 'left-top', label: 'left-top (Alt+1)' },
  { slot: 'left-bottom', label: 'left-bottom' },
  { slot: 'bottom', label: 'bottom (Alt+4)' },
  { slot: 'right-top', label: 'right-top (Alt+2)' },
  { slot: 'right-bottom', label: 'right-bottom' }
];

export const step05Views: RedDokiaViewSchema[] = [
  {
    id: 'edge-guide-center',
    title: '5-Corner EdgeSlot Hub',
    icon: Sparkles,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 05"
          specBadge="SPEC 05 · 5-Corner EdgeSlot"
          title="5-Corner EdgeSlot 사이드바 & 하단 독 자동 매핑"
          atomicFeature="edgeSlot: EdgeSlot"
          description="그룹에 edgeSlot('left-top' | 'left-bottom' | 'right-top' | 'right-bottom' | 'bottom') 속성만 부여하면 좌/우 외곽 EdgeBar 스트립 아이콘, 단축키(Alt+1, Alt+2, Alt+4), 우클릭 슬롯 이동 메뉴에 자동으로 연결됩니다."
          apiTags={[
            "edgeSlot: 'left-top' | ...",
            'toggleEdgeSlot(slot)',
            'toggleLeftColumn()'
          ]}
          missions={[
            '화면 양끝의 세로 EdgeBar 아이콘을 클릭해 각 슬롯을 접고 펼쳐 보세요.',
            '아래 버튼으로 개별 슬롯 또는 좌/우 컬럼 전체를 일괄 토글해 보세요.'
          ]}
        >
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {SLOTS.map(item => (
                <button
                  key={item.slot}
                  type="button"
                  onClick={() => controller.toggleEdgeSlot(item.slot)}
                  className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-mono bg-[#3574F0]/15 hover:bg-[#3574F0]/30 border border-[#3574F0]/35 text-[#70A7FF]"
                >
                  Toggle {item.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => controller.toggleLeftColumn()}
                className="h-7 px-3 rounded-[6px] text-[12px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
              >
                좌측 컬럼 일괄 토글
              </button>
              <button
                type="button"
                onClick={() => controller.toggleRightColumn()}
                className="h-7 px-3 rounded-[6px] text-[12px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
              >
                우측 컬럼 일괄 토글
              </button>
            </div>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'slot-left-top',
    title: 'Project (left-top)',
    icon: FolderTree,
    render: () => <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">edgeSlot: &apos;left-top&apos; (Alt+1)</div>
  },
  {
    id: 'slot-left-bottom',
    title: 'Structure (left-bottom)',
    icon: Layers,
    render: () => <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">edgeSlot: &apos;left-bottom&apos;</div>
  },
  {
    id: 'slot-right-top',
    title: 'Inspector (right-top)',
    icon: Sliders,
    render: () => <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">edgeSlot: &apos;right-top&apos; (Alt+2)</div>
  },
  {
    id: 'slot-right-bottom',
    title: 'Tasks (right-bottom)',
    icon: ListChecks,
    render: () => <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">edgeSlot: &apos;right-bottom&apos;</div>
  },
  {
    id: 'slot-bottom',
    title: 'Console (bottom)',
    icon: PanelBottom,
    render: () => <div className="p-3 text-[12px] text-[var(--rd-text-muted)]">edgeSlot: &apos;bottom&apos; (Alt+4)</div>
  }
];
