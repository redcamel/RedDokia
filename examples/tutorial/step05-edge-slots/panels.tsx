import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const SLOTS: { slot: EdgeSlot; label: string }[] = [
  { slot: 'left-top', label: 'left-top (Alt+1)' },
  { slot: 'left-bottom', label: 'left-bottom' },
  { slot: 'bottom', label: 'bottom (Alt+4)' },
  { slot: 'right-top', label: 'right-top (Alt+2)' },
  { slot: 'right-bottom', label: 'right-bottom' }
];

export const EdgeGuideCenterPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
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
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-2">
          {SLOTS.map(item => (
            <button
              key={item.slot}
              type="button"
              onClick={() => controller.toggleEdgeSlot(item.slot)}
              className="font-mono bg-[#3574F0]/15 hover:bg-[#3574F0]/30 border border-[#3574F0]/35 text-[#70A7FF]"
            >
              Toggle {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => controller.toggleLeftColumn()}
            className="bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
          >
            좌측 컬럼 일괄 토글
          </button>
          <button
            type="button"
            onClick={() => controller.toggleRightColumn()}
            className="bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
          >
            우측 컬럼 일괄 토글
          </button>
        </div>
      </div>
    </StepMissionCard>
  </div>
);

export const SlotLeftTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">left-top · Alt+1</span>
    <p className="lab-surface-text">좌측 상단 사이드바 슬롯입니다.</p>
  </div>
);

export const SlotLeftBottomPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">left-bottom</span>
    <p className="lab-surface-text">좌측 하단 보조 슬롯입니다.</p>
  </div>
);

export const SlotRightTopPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">right-top · Alt+2</span>
    <p className="lab-surface-text">우측 상단 인스펙터 슬롯입니다.</p>
  </div>
);

export const SlotRightBottomPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">right-bottom</span>
    <p className="lab-surface-text">우측 하단 보조 슬롯입니다.</p>
  </div>
);

export const SlotBottomPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">bottom · Alt+4</span>
    <p className="lab-surface-text">하단 콘솔/터미널 독 슬롯입니다.</p>
  </div>
);
