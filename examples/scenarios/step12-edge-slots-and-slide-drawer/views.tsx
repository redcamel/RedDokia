import React, { useEffect, useRef, useState } from 'react';
import {
  FolderTree,
  Layers,
  ListChecks,
  PanelBottom,
  Sliders,
  Sparkles
} from 'lucide-react';
import type { EdgeSlot, RedDokiaController, RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const ALL_SLOTS: { slot: EdgeSlot; label: string }[] = [
  { slot: 'left-top', label: 'left-top (Alt+1)' },
  { slot: 'left-bottom', label: 'left-bottom' },
  { slot: 'bottom', label: 'bottom (Alt+4)' },
  { slot: 'right-top', label: 'right-top (Alt+2)' },
  { slot: 'right-bottom', label: 'right-bottom' }
];

const DrawerCenterLab: React.FC<{ controller: RedDokiaController }> = ({
  controller
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => setStageWidth(Math.round(el.getBoundingClientRect().width));
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="p-4 h-full overflow-auto">
      <StepMissionCard
        stepNumber="STEP 12"
        specBadge="SPEC 05 · 34 · 37 · Slide-Over Drawer"
        title="5-Corner EdgeSlot & Slide-Over 오버레이 드로어 (120fps 드로어 리사이즈)"
        atomicFeature="edgeDrawerSlots · toggleEdgeSlotDrawer · 120fps Drawer Resize"
        description="5개 엣지 슬롯(left-top, left-bottom, right-top, right-bottom, bottom)은 기본 Pinned 모드(그리드를 밀어냄)와 Slide-Over Drawer 모드(메인 그리드 위로 슬라이드 오버되어 CenterStage를 0px도 리사이즈시키지 않음)를 언제든 전환할 수 있습니다."
        apiTags={[
          'edgeDrawerSlots',
          'toggleEdgeSlotDrawer(slot)',
          'isEdgeSlotDrawer(slot)',
          '120fps Drawer Resize'
        ]}
        telemetry={
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
            <span className="text-emerald-400 font-semibold tabular-nums">
              ● Live CenterStage Width: {stageWidth}px (드로어 열기/리사이즈 시 변동 0px!)
            </span>
            <span className="text-[#00CDD7]">
              Active Drawers:{' '}
              {ALL_SLOTS.filter(s => controller.isEdgeSlotDrawer(s.slot))
                .map(s => s.slot)
                .join(', ') || 'None (All Pinned)'}
            </span>
          </div>
        }
        missions={[
          '우측 상단(right-top)과 우측 하단(right-bottom)은 현재 Slide-Over Drawer 모드입니다. 두 드로어의 왼쪽 외곽 테두리를 드래그해 120fps로 크기를 조절하면서 위의 "Live CenterStage Width"가 단 1px도 변하지 않는지 확인해 보세요.',
          '이 중앙 카드 아무 곳이나 클릭하면 열려 있던 Slide-Over 드로어들이 자동으로 부드럽게 접힙니다(Auto-Dismiss). 좌/우 끝 엣지 스트립 바에서 다시 열어보세요.',
          '아래 버튼으로 각 슬롯의 Pinned(그리드 밀어내기) ↔ Slide-Over Drawer 모드를 실시간 전환해 보세요.'
        ]}
      >
        <div className="space-y-2.5">
          <div className="text-[11.5px] font-mono text-[var(--rd-text-muted)]">
            슬롯별 Slide-Over Drawer 모드 토글:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ALL_SLOTS.map(({ slot, label }) => {
              const isDrawer = controller.isEdgeSlotDrawer(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => controller.toggleEdgeSlotDrawer(slot)}
                  className={`h-7 px-2.5 rounded-[6px] text-[11.5px] font-mono border transition-colors ${
                    isDrawer
                      ? 'bg-[#00CDD7]/20 border-[#00CDD7]/50 text-[#00CDD7] font-semibold'
                      : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] text-[var(--rd-text-muted)]'
                  }`}
                >
                  {label}: {isDrawer ? 'DRAWER' : 'PINNED'}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {ALL_SLOTS.map(({ slot }) => (
              <button
                key={slot}
                type="button"
                onClick={() => controller.toggleEdgeSlot(slot)}
                className="h-7 px-2.5 rounded-[6px] text-[11.5px] font-mono bg-[#3574F0]/15 hover:bg-[#3574F0]/30 border border-[#3574F0]/35 text-[#70A7FF]"
              >
                열기/닫기 ({slot})
              </button>
            ))}
          </div>
        </div>
      </StepMissionCard>
    </div>
  );
};

export const step12Views: RedDokiaViewSchema[] = [
  {
    id: 'drawer-guide-center',
    title: 'EdgeSlot & Slide-Over Drawer Lab',
    icon: Sparkles,
    closable: false,
    render: ({ controller }) => <DrawerCenterLab controller={controller} />
  },
  {
    id: 'slot-view-lt',
    title: 'Project (left-top)',
    icon: FolderTree,
    render: ({ controller }) => (
      <div className="p-3.5 text-[12.5px] space-y-2">
        <div className="font-mono text-[#00CDD7] font-semibold">
          left-top ({controller.isEdgeSlotDrawer('left-top') ? 'Drawer' : 'Pinned'})
        </div>
        <p className="text-[var(--rd-text-muted)]">그룹 헤더 우측의 드로어 토글 아이콘으로도 즉시 모드를 전환할 수 있습니다.</p>
      </div>
    )
  },
  {
    id: 'slot-view-lb',
    title: 'Structure (left-bottom)',
    icon: Layers,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)]">
        좌측 하단(<code>left-bottom</code>) 엣지 슬롯입니다.
      </div>
    )
  },
  {
    id: 'slot-view-rt',
    title: 'Inspector Drawer (right-top)',
    icon: Sliders,
    badge: 'DRAWER',
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[#00CDD7] font-semibold">
          Slide-Over Drawer (right-top)
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          왼쪽 테두리를 잡고 드래그해 120fps로 드로어 폭을 조절해 보세요. 중앙 스테이지가 전혀 밀리지 않습니다!
        </p>
      </div>
    )
  },
  {
    id: 'slot-view-rb',
    title: 'Tasks Drawer (right-bottom)',
    icon: ListChecks,
    badge: 'DRAWER',
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-1.5">
        <div className="font-mono text-[#00CDD7] font-semibold">
          Slide-Over Drawer (right-bottom)
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          상단/하단 드로어가 동시에 열리면 수직 공간을 깔끔하게 분할합니다(SPEC 37).
        </p>
      </div>
    )
  },
  {
    id: 'slot-view-bottom',
    title: 'Console (bottom)',
    icon: PanelBottom,
    render: () => (
      <div className="p-3.5 text-[12.5px] text-[var(--rd-text-muted)]">
        하단(<code>bottom</code>, Alt+4) 엣지 슬롯입니다.
      </div>
    )
  }
];
