import React from 'react';
import { AppWindow, Layers, Maximize2, Move, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step14Views: RedDokiaViewSchema[] = [
  {
    id: 'tearoff-guide',
    title: 'Tear-Off & Floating Lab',
    icon: AppWindow,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 14"
          specBadge="SPEC 14 · 36 · Tear-Off Float"
          title="Tear-Off 드래그 플로팅 (Alt 스냅 우회 & 외부 드롭) · 8방향 리사이즈"
          atomicFeature="'tear-off-float' · Alt Snap-Bypass · floatView"
          description="탭을 드래그하던 중 Alt 키를 누르고 있으면 그리드 도킹 나침반이 즉시 숨겨지고 마우스 커서 위치에 플로팅 프리뷰 박스가 나타나 원하는 좌표에 바로 플로팅 창으로 떼어낼(Tear-Off) 수 있습니다."
          apiTags={[
            'Hold Alt while Dragging',
            'Out-of-Stage Drop',
            'floatView(id, rect)',
            '8-Way Resize'
          ]}
          missions={[
            '상단의 "Tear-Off Panel A" 탭을 드래그하면서 Alt 키를 누른 채 놓아 즉시 플로팅 창으로 분리해 보세요.',
            '플로팅 창의 8방향 테두리/모서리를 드래그해 리사이즈하거나 다른 플로팅 창과 병합해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                controller.floatView('tearoff-floating-candidate-a', {
                  left: 120,
                  top: 90,
                  width: 420,
                  height: 270
                })
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Panel A 플로팅 창 띄우기</span>
            </button>
            <button
              type="button"
              onClick={() =>
                controller.floatView('tearoff-floating-candidate-b', {
                  left: 340,
                  top: 160,
                  width: 420,
                  height: 270
                })
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Panel B 플로팅 창 띄우기</span>
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              그리드로 재도킹 (Reset)
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'tearoff-floating-candidate-a',
    title: 'Tear-Off Panel A (Alt+Drag)',
    icon: Move,
    badge: 'ALT+DRAG',
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        드래그 중 <kbd className="px-1.5 py-0.5 rounded bg-[#222634] text-[#00CDD7] font-mono">Alt</kbd> 키를 누르면 즉시 플로팅 창으로 분리됩니다.
      </div>
    )
  },
  {
    id: 'tearoff-floating-candidate-b',
    title: 'Tear-Off Panel B',
    icon: Sparkles,
    badge: 'FLOAT',
    render: () => (
      <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
        플로팅 창끼리 탭을 드래그해 병합할 수 있습니다.
      </div>
    )
  },
  {
    id: 'tearoff-inspector',
    title: 'Grid Dock Target',
    icon: Layers,
    render: () => (
      <div className="p-4 text-[12.5px] text-[var(--rd-text-muted)]">
        플로팅 탭을 다시 이곳으로 드래그해 재도킹해 보세요.
      </div>
    )
  }
];
