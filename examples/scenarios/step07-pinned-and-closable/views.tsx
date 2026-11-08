import React from 'react';
import { FileText, Lock, Pin } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step07Views: RedDokiaViewSchema[] = [
  {
    id: 'pin-home',
    title: 'Dashboard (Pinned)',
    icon: Pin,
    pinned: true,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 07"
          title="고정 탭 (pinned: true) 좌측 격리 & 닫기 방지 (closable: false)"
          atomicFeature="pinned · closable · togglePinView"
          description="pinned: true로 설정된 탭은 핀 아이콘이 표시되고 항상 탭 바의 좌측 고정 구역에 모여 있으며, 실수로 닫히지 않도록 X 닫기 버튼이 숨겨집니다. closable: false는 핀 없이도 영구적으로 닫기를 금지하는 시스템 탭 옵션입니다."
          apiTags={[
            'pinned?: boolean',
            'closable?: boolean',
            'controller.togglePinView(id)'
          ]}
          missions={[
            '이 Dashboard 탭(Pinned)을 일반 탭(Note 1, Note 2) 오른쪽으로 드래그해 보세요 -> 좌측 고정 구역 밖으로 벗어나지 않도록 자동 클램핑됩니다.',
            '탭을 우클릭하여 [탭 고정 해제 / 탭 고정] 메뉴를 눌러보거나 아래 버튼으로 핀 상태를 토글해 보세요.',
            '일반 탭을 우클릭해 [다른 탭 모두 닫기]를 실행해도 Pinned 탭과 closable: false 탭은 안전하게 보호됩니다!'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => controller.togglePinView('pin-home')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <Pin className="w-3.5 h-3.5" />
              <span>Dashboard 핀 고정 토글 (togglePinView)</span>
            </button>
            <button
              type="button"
              onClick={() => controller.togglePinView('normal-tab-1')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              Note 1 탭 핀 고정 토글
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              모든 탭 복원
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'sys-locked',
    title: 'System Core (closable: false)',
    icon: Lock,
    closable: false,
    render: () => (
      <div className="p-5 text-[13px] space-y-2">
        <div className="font-mono font-semibold text-[#E5A00D]">closable: false</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          이 탭은 <code>closable: false</code>가 선언되어 있어 X 버튼이나 <code>Ctrl+W</code> 단축키, <code>Close Others</code>로도 절대 닫히지 않습니다.
        </p>
      </div>
    )
  },
  {
    id: 'normal-tab-1',
    title: 'Note 1 (일반 탭)',
    icon: FileText,
    render: ({ controller }) => (
      <div className="p-5 text-[13px] space-y-3">
        <div className="font-mono font-semibold text-[#00CDD7]">일반 탭 (closable: true)</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          일반 탭은 우측 X 버튼으로 자유롭게 닫을 수 있으며, 핀 고정 시 좌측 고정 영역으로 즉시 이동합니다.
        </p>
        <button
          type="button"
          onClick={() => controller.togglePinView('normal-tab-1')}
          className="h-8 px-3.5 rounded-[7px] text-[12.5px] bg-[#3574F0] hover:bg-[#2E65D8] text-white font-medium transition-colors"
        >
          이 탭 핀 고정 / 해제
        </button>
      </div>
    )
  },
  {
    id: 'normal-tab-2',
    title: 'Note 2 (일반 탭)',
    icon: FileText,
    render: () => (
      <div className="p-5 text-[13px] space-y-2">
        <div className="font-mono font-semibold text-[#00CDD7]">Note 2 (일반 탭)</div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">이 탭을 우클릭하여 [다른 탭 모두 닫기]를 테스트해 보세요.</p>
      </div>
    )
  }
];
