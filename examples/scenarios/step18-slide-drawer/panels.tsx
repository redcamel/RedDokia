import React, { useEffect, useRef, useState } from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const DRAWER_SLOTS: EdgeSlot[] = ['left-top', 'bottom', 'right-top', 'right-bottom'];

export const DrawerCenterLabPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () =>
      setStageWidth(Math.round(el.getBoundingClientRect().width));
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="lab-scroll-container">
      <StepMissionCard
        stepNumber="STEP 18"
        specBadge="SPEC 34 · 37 · Slide-Over Drawer"
        title="Slide-Over 오버레이 드로어 (0px CenterStage 리사이즈 & 120fps 드로어 리사이즈)"
        atomicFeature="edgeDrawerSlots · toggleEdgeSlotDrawer · 120fps Drawer Resize"
        description="Slide-Over Drawer 모드로 지정된 엣지 슬롯은 메인 그리드 위로 슬라이드 오버되어 열리고 닫히거나 120fps로 드로어 크기를 조절해도 중앙 작업 영역(CenterStage)을 단 1px도 리사이즈시키지 않습니다."
        apiTags={[
          'edgeDrawerSlots',
          'toggleEdgeSlotDrawer(slot)',
          'isEdgeSlotDrawer(slot)'
        ]}
        telemetry={
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-mono">
            <span className="text-emerald-400 font-semibold tabular-nums">
              ● Live CenterStage Width: {stageWidth}px (드로어 열기/리사이즈 시 변동 0px!)
            </span>
            <span className="text-[#00CDD7]">
              Active Drawers:{' '}
              {DRAWER_SLOTS.filter(s => controller.isEdgeSlotDrawer(s)).join(', ') ||
                'None'}
            </span>
          </div>
        }
        missions={[
          '우측 상/하단 Slide-Over 드로어의 왼쪽 외곽 테두리를 드래그해 120fps로 폭을 조절하면서 위의 "Live CenterStage Width"가 0px 변동임을 확인해 보세요.',
          '이 중앙 카드 영역을 클릭하면 열려 있던 Slide-Over 드로어가 자동으로 접힙니다(Auto-Dismiss).'
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {DRAWER_SLOTS.map(slot => {
            const isDrawer = controller.isEdgeSlotDrawer(slot);
            return (
              <button
                key={slot}
                type="button"
                onClick={() => controller.toggleEdgeSlotDrawer(slot)}
                className={`font-mono border transition-colors ${
                  isDrawer
                    ? 'bg-[#00CDD7]/20 border-[#00CDD7]/50 text-[#00CDD7] font-semibold'
                    : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] text-[var(--rd-text-muted)]'
                }`}
              >
                {slot}: {isDrawer ? 'DRAWER' : 'PINNED'}
              </button>
            );
          })}
        </div>
      </StepMissionCard>
    </div>
  );
};

export const DrawerSlotLtPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">left-top Slot</span>
    <p className="lab-surface-text">
      헤더 우측 드로어 아이콘으로 모드를 전환해 보세요.
    </p>
  </div>
);

export const DrawerSlotRtPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">right-top Slide-Over Drawer</span>
    <p className="lab-surface-text">
      좌측 외곽 테두리를 드래그해 120fps로 드로어 폭을 조절해 보세요!
    </p>
  </div>
);

export const DrawerSlotRbPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">right-bottom Slide-Over Drawer</span>
    <p className="lab-surface-text">
      상단/하단 드로어가 동시에 열리면 수직 공간을 자동 분할합니다(SPEC 37).
    </p>
  </div>
);

export const DrawerSlotBottomPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">bottom Slot</span>
    <p className="lab-surface-text">하단 콘솔/터미널 슬롯입니다.</p>
  </div>
);
