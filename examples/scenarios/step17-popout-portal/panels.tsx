import React, { useState } from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const PopoutGuideMainPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="p-4 h-full overflow-auto">
    <StepMissionCard
      stepNumber="STEP 17"
      specBadge="SPEC 15 · 63 · 65 · OS Pop-out Portal"
      title="멀티 모니터 OS 브라우저 창 팝아웃 (popoutView & 멀티탭 popoutGroup)"
      atomicFeature="popoutView · popoutGroup · Per-Tab Recall"
      description="브라우저 네이티브 window.open 창으로 단일 탭(popoutView) 또는 멀티탭 그룹 전체(popoutGroup)를 분리하고 스타일시트와 테마를 실시간 동기화합니다. 멀티탭 팝아웃 창에서 개별 탭의 × 버튼을 누르면 해당 탭만 본체로 복귀합니다."
      apiTags={[
        'popoutView(viewId, rect)',
        'popoutGroup(groupId, rect)',
        'Per-Tab Return (×)'
      ]}
      missions={[
        '아래 버튼으로 단일 탭 또는 우측 그룹 전체(2개 탭)를 별도 OS 브라우저 창으로 팝아웃해 보세요.',
        '멀티탭 팝아웃 창 상단에서 탭을 전환하거나 개별 탭의 × 버튼을 눌러 본체로 복귀시켜 보세요.'
      ]}
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            controller.popoutView('popout-second-monitor-view', {
              width: 560,
              height: 400
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>단일 탭 OS 팝아웃 (popoutView)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.popoutGroup('popout-side-group', {
              width: 620,
              height: 420
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>우측 그룹 멀티탭 OS 팝아웃 (popoutGroup)</span>
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const PopoutSecondMonitorPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  controller
}) => {
  const [counter, setCounter] = useState(1);
  return (
    <div className="p-4 space-y-3 text-[13px]">
      <div className="font-mono font-semibold text-[#00CDD7]">
        Multi-Monitor Portal Target · Counter: {counter}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCounter(c => c + 1)}
          className="h-7 px-3 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[12px]"
        >
          상태 카운터 +1 ({counter})
        </button>
        <button
          type="button"
          onClick={() =>
            controller.popoutView(viewId, {
              width: 540,
              height: 380
            })
          }
          className="h-7 px-3 rounded bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#70A7FF] text-[12px]"
        >
          네이티브 창으로 팝아웃
        </button>
      </div>
    </div>
  );
};

export const PopoutCompanionPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">
    <code>popoutGroup</code> 실행 시 첫 번째 탭과 함께 하나의 OS 브라우저 창 안에서 멀티탭으로 동작합니다.
  </div>
);
