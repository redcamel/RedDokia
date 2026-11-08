import React from 'react';
import { FileCode2, Lock, Pin } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step08Views: RedDokiaViewSchema[] = [
  {
    id: 'pinned-home-tab',
    title: 'Pinned Home',
    icon: Lock,
    pinned: true,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 08"
          specBadge="SPEC 09 · 26 · Pinned & Scroll"
          title="고정 탭 (pinned: true) 좌측 격리 & 탭 오버플로우 휠 스크롤"
          atomicFeature="pinned · closable · togglePinView · Wheel Scroll"
          description="pinned: true로 지정된 탭은 항상 그룹의 좌측 고정 구역에 모아지며 닫기(×) 버튼이 숨겨집니다. 또한 탭 개수가 많아져 탭바 폭을 넘어가면 좌/우 그라데이션 페이드 마스크와 마우스 휠 가로 스크롤(SPEC 26)이 자동 활성화됩니다."
          apiTags={['pinned: true', 'closable: false', 'togglePinView(id)']}
          missions={[
            '상단 탭바에서 핀(📌) 아이콘이 표시된 고정 탭들이 좌측에 정렬되어 있는지 확인해 보세요.',
            '탭바 위에서 마우스 휠을 굴려 부드러운 가로 스크롤을 체험해 보세요.',
            '아래 버튼으로 일반 탭(Normal Tab #1)을 고정 탭으로 전환해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.togglePinView('normal-closable-tab-1')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
            >
              <Pin className="w-3.5 h-3.5" />
              <span>Normal Tab #1 고정(Pin) 토글</span>
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'pinned-config-tab',
    title: 'tsconfig.json',
    icon: Pin,
    pinned: true,
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">핀 아이콘을 클릭하면 고정이 해제됩니다.</div>
  },
  {
    id: 'normal-closable-tab-1',
    title: 'Normal_Tab_1.ts',
    icon: FileCode2,
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">일반 탭 #1 (우클릭 메뉴로도 Pin 고정 가능)</div>
  },
  {
    id: 'normal-closable-tab-2',
    title: 'Normal_Tab_2.ts',
    icon: FileCode2,
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">일반 탭 #2</div>
  },
  {
    id: 'normal-closable-tab-3',
    title: 'Normal_Tab_3.ts',
    icon: FileCode2,
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">일반 탭 #3</div>
  },
  {
    id: 'normal-closable-tab-4',
    title: 'Normal_Tab_4.ts',
    icon: FileCode2,
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">일반 탭 #4</div>
  }
];
