import React from 'react';
import { RotateCcw, XCircle } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const MruBulkGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="p-4 h-full overflow-auto">
    <StepMissionCard
      stepNumber="STEP 12"
      specBadge="SPEC 41 · MRU & Bulk Close"
      title="탭 일괄 닫기 (closeOtherViews / closeSavedViews) & MRU 포커스 복귀"
      atomicFeature="MRU Focus Stack · closeOtherViews · closeViewsToRight · closeSavedViews"
      description="탭을 닫을 때 단순히 옆 탭으로 이동하지 않고, 사용자가 직전에 보던 탭(MRU: Most Recently Used)으로 정확히 포커스를 복원합니다. 또한 우클릭 메뉴나 컨트롤러 API로 다른 탭 닫기, 우측 탭 닫기, 저장된 탭만 닫기를 즉시 실행할 수 있습니다."
      apiTags={[
        'closeOtherViews(groupId, keepId)',
        'closeViewsToRight(groupId, pivotId)',
        'closeSavedViews(groupId)',
        'closeAllViews(groupId)'
      ]}
      missions={[
        '여러 탭을 순서대로 클릭해 본 뒤 마지막 탭을 닫아 직전 활성 탭(MRU)으로 포커스가 돌아오는지 확인해 보세요.',
        '"저장된 탭만 닫기(closeSavedViews)"를 눌러 미저장(●) 탭은 보호되고 저장된 탭들만 닫히는지 확인해 보세요.',
        '상단 탭을 우클릭하여 컨텍스트 메뉴에서도 동일한 일괄 닫기 액션을 실행해 보세요.'
      ]}
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => controller.closeSavedViews('mru-bulk-group')}
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>저장된 탭만 닫기 (closeSavedViews)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.closeViewsToRight('mru-bulk-group', 'mru-dirty-doc-2')
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
        >
          Doc #2 우측 탭 닫기 (closeViewsToRight)
        </button>
        <button
          type="button"
          onClick={() =>
            controller.closeOtherViews('mru-bulk-group', 'mru-bulk-guide')
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300"
        >
          다른 탭 모두 닫기 (closeOtherViews)
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>전체 탭 복원 (Reset)</span>
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const MruSampleDocPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => (
  <div className="p-4 space-y-2.5 text-[13px]">
    <div className="font-mono font-semibold text-[#00CDD7]">
      {viewSpec?.title} ({viewSpec?.dirty ? '● 미저장 상태 — closeSavedViews 시 보호됨' : '저장됨'})
    </div>
    <p className="text-[var(--rd-text-muted)]">
      이 탭을 닫으면 직전에 활성화했던 탭(MRU)으로 포커스가 즉시 복귀합니다.
    </p>
    <button
      type="button"
      onClick={() => controller.closeView(viewId)}
      className="h-7 px-3 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[12px]"
    >
      현재 탭 닫기 (MRU 복귀 확인)
    </button>
  </div>
);
