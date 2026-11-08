import React from 'react';
import {
  FolderTree,
  Layers,
  ListChecks,
  PanelBottom,
  Sliders,
  Sparkles
} from 'lucide-react';
import type { EdgeSlot, RedDokiaViewSchema } from '../../../src';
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
    title: 'EdgeSlot Control Center',
    icon: Sparkles,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 05"
          title="5-Corner EdgeSlot 사이드바 & 하단 독 자동 매핑"
          atomicFeature="edgeSlot: EdgeSlot"
          description="그룹에 edgeSlot('left-top' | 'left-bottom' | 'right-top' | 'right-bottom' | 'bottom') 속성 하나만 부여하면 좌/우 엣지 스트립 바 아이콘, 단축키(Alt+1, Alt+2, Alt+4), 탭 우클릭 이동 메뉴에 자동으로 연결됩니다."
          apiTags={[
            "edgeSlot: 'left-top' | ...",
            'toggleEdgeSlot(slot)',
            'toggleLeftColumn()'
          ]}
          missions={[
            '화면 양끝의 세로 엣지 스트립 바 아이콘을 클릭해 각 슬롯을 접고 펼쳐 보세요.',
            '키보드 단축키 Alt+1(좌상단), Alt+2(우상단), Alt+4(하단)를 눌러보세요.',
            '아래 원클릭 버튼들로 개별 슬롯 또는 좌/우 컬럼 전체를 일괄 토글해 보세요.'
          ]}
        >
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {SLOTS.map(item => (
                <button
                  key={item.slot}
                  type="button"
                  onClick={() => controller.toggleEdgeSlot(item.slot)}
                  className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-mono bg-[#3574F0]/15 hover:bg-[#3574F0]/30 border border-[#3574F0]/35 text-[#70A7FF] transition-colors"
                >
                  Toggle {item.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => controller.toggleLeftColumn()}
                className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
              >
                좌측 컬럼 전체 토글
              </button>
              <button
                type="button"
                onClick={() => controller.toggleRightColumn()}
                className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
              >
                우측 컬럼 전체 토글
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
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[12px] text-[#00CDD7] font-semibold">edgeSlot: &apos;left-top&apos;</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">Alt+1 단축키 또는 좌측 상단 스트립 아이콘으로 즉시 토글됩니다.</p>
      </div>
    )
  },
  {
    id: 'slot-left-bottom',
    title: 'Structure (left-bottom)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[12px] text-[#00CDD7] font-semibold">edgeSlot: &apos;left-bottom&apos;</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">좌측 하단 아웃라인/스트럭처 전용 엣지 슬롯입니다.</p>
      </div>
    )
  },
  {
    id: 'slot-right-top',
    title: 'Inspector (right-top)',
    icon: Sliders,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[12px] text-[#E5A00D] font-semibold">edgeSlot: &apos;right-top&apos;</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">Alt+2 단축키 또는 우측 상단 스트립 아이콘과 연결됩니다.</p>
      </div>
    )
  },
  {
    id: 'slot-right-bottom',
    title: 'Tasks (right-bottom)',
    icon: ListChecks,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[12px] text-[#E5A00D] font-semibold">edgeSlot: &apos;right-bottom&apos;</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">우측 하단 보조 인스펙터/히스토리 슬롯입니다.</p>
      </div>
    )
  },
  {
    id: 'slot-bottom',
    title: 'Console (bottom)',
    icon: PanelBottom,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[12px] text-[#57965C] font-semibold">edgeSlot: &apos;bottom&apos;</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">Alt+4 단축키로 언제든 열고 닫을 수 있는 하단 콘솔/터미널 슬롯입니다.</p>
      </div>
    )
  }
];
