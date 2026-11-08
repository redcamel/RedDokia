import React from 'react';
import { Layers, Maximize2 } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const TearoffGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="p-4 h-full overflow-auto">
    <StepMissionCard
      stepNumber="STEP 16"
      specBadge="SPEC 14 · 36 · 61 · Tear-Off & Multi-Tab Float"
      title="플로팅 윈도우 (단일 탭 floatView & 멀티탭 그룹 floatGroup · Alt 스냅 우회)"
      atomicFeature="floatView · floatGroup · Alt Snap-Bypass"
      description="탭을 드래그하던 중 Alt 키를 누르면 그리드 스냅을 우회해 즉시 플로팅 창으로 분리(Tear-Off)됩니다. 또한 단일 탭(floatView)뿐만 아니라 여러 탭이 담긴 그룹 전체(floatGroup)를 통째로 플로팅 윈도우로 띄울 수 있습니다."
      apiTags={[
        'floatView(viewId, rect)',
        'floatGroup(groupId, rect)',
        'Hold Alt while Dragging',
        '8-Way Resize'
      ]}
      missions={[
        '우측 탭을 드래그하면서 Alt 키를 누른 채 놓아 즉시 플로팅 창으로 분리해 보세요.',
        '"우측 그룹 전체 멀티탭 플로팅(floatGroup)" 버튼을 눌러 2개 탭을 한 번에 플로팅 창으로 띄워 보세요.'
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
          <span>단일 탭 플로팅 (floatView)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.floatGroup('tearoff-side-dock', {
              left: 200,
              top: 110,
              width: 460,
              height: 300
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>우측 그룹 멀티탭 플로팅 (floatGroup)</span>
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
);

export const TearoffCandidateAPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
    드래그 중 <kbd className="px-1.5 py-0.5 rounded bg-[#222634] text-[#00CDD7] font-mono">Alt</kbd> 키를 누르거나 탭을 우클릭해 플로팅 창으로 분리해 보세요.
  </div>
);

export const TearoffCandidateBPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
    <code>floatGroup</code>을 사용하면 Panel A와 Panel B가 하나의 멀티탭 플로팅 윈도우로 함께 분리됩니다.
  </div>
);
